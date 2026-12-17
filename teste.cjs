const assert = require('node:assert/strict');
const test = require('node:test');
const analisar = require('./analise.js');
const exemplo = require('./exemplo.json');

test('Exemplo reproduzível e validação de entrada', () => {
  const resultado = analisar(exemplo);
  assert.equal(resultado.indicadores.length, 3);
  assert.ok(resultado.linhas.length > 0);
  assert.ok(resultado.linhas.every(linha => linha.length === resultado.colunas.length));
  assert.ok(resultado.barras.every(([, valor]) => Number.isFinite(valor) && valor >= 0));
  assert.throws(() => analisar({}));
});

test('Casos de referência e limites do cálculo', () => {
  const entrada = { consulta:'cafe', documentos:['pão','CAFÉ'], k1:1.2, b:0.75 };
  assert.equal(analisar(entrada).linhas[0][2], 0.69315);
  assert.equal(analisar(entrada).linhas[1][2], 0);
  assert.throws(() => analisar({...entrada,b:2}));
});
