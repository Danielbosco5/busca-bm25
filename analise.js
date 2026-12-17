'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function arredondar(valor) {
  return Number(valor.toFixed(5));
}

function analisar({ consulta, k1, b, documentos }) {
  exigir(texto(consulta) && lista(documentos, 'Documentos').every(texto), 'Informe uma consulta e textos.');
  exigir(Number.isFinite(k1) && k1 > 0 && k1 <= 100 && Number.isFinite(b) && b >= 0 && b <= 1, 'Use 0 < k1 ≤ 100 e 0 ≤ b ≤ 1.');
  const termos = frase => frase.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').match(/[\p{L}\p{N}]+/gu) || [];
  const chaves = [...new Set(termos(consulta))];
  exigir(chaves.length > 0 && chaves.length <= 100, 'Use de 1 a 100 termos na consulta.');
  const indice = documentos.map(doc => {
    const palavras = termos(doc);
    const freq = new Map();
    for (const palavra of palavras) freq.set(palavra, (freq.get(palavra) || 0) + 1);
    return { freq, tamanho: palavras.length };
  });
  const n = indice.length;
  const media = indice.reduce((s, doc) => s + doc.tamanho, 0) / n || 1;
  const pesos = chaves.map(termo => {
    const df = indice.filter(doc => doc.freq.has(termo)).length;
    return [termo, Math.log1p((n - df + 0.5) / (df + 0.5))];
  });
  const linhas = indice.map(({freq, tamanho}, i) => {
    const partes = [];
    let soma = 0;
    for (const [termo, peso] of pesos) {
      const f = freq.get(termo);
      if (!f) continue;
      const valor = peso * f * (k1 + 1) / (f + k1 * (1 - b + b * tamanho / media));
      soma += valor;
      partes.push(termo + ' (' + arredondar(valor) + ')');
    }
    return ['D' + (i + 1), documentos[i], soma, partes.join(', ')];
  }).sort((a,b) => b[2] - a[2]);
  for (const linha of linhas) linha[2] = arredondar(linha[2]);
  return {
    indicadores:[['Maior escore',linhas[0][2]],['Documentos',n],['Termos',chaves.length]],
    barras:linhas.slice(0,6).map(([id, , valor]) => [id, valor]),
    colunas:['ID','Documento','BM25','Contribuições'], linhas
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
