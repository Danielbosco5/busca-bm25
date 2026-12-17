# Busca BM25

Ordene documentos por relevância e veja quais termos da consulta pesaram no resultado.

[**Abrir demonstração**](https://danielbosco5.github.io/busca-bm25/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Edite a consulta e os textos. Ajuste k1 para saturação de frequência e b para normalização de tamanho. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Maior escore | 1.05305
Documentos | 5
Termos | 2

## Como funciona

A consulta usa termos únicos. Para cada termo, a frequência no documento é ponderada por IDF = ln(1 + (N − df + 0,5) / (df + 0,5)) e pela normalização BM25 do comprimento. A tabela inclui documentos com escore zero e a contribuição individual de cada termo encontrado.

Os escores valem para a consulta e o acervo atuais. A busca ignora caixa e acentuação.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
