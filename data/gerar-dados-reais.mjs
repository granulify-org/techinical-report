// Gera evolucao/dados-reais.js a partir das séries mensais desta pasta.
// Uso: node data/gerar-dados-reais.mjs
// A página lê um arquivo .js (e não os .json) para funcionar também quando aberta direto do disco.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const sources = {
  t0: 'sim-gsm-base-metrics.json',
  t1: 'sim-gsm-real-01-metrics.json',
  t2: 'sim-gsm-real-02-metrics.json'
};

const data = Object.fromEntries(Object.entries(sources).map(([team, file]) => {
  const { schema, rows } = JSON.parse(readFileSync(join(here, file), 'utf8'));
  return [team, {
    source: `data/${file}`,
    config: schema.config,
    dimensions: Object.values(schema.dimensions).map(metrics =>
      Object.entries(metrics).map(([id, polarity]) => [id, polarity === 'positive' ? 1 : -1])),
    rows: rows.map(row => ({
      period: String(row.PERIOD).replace('-', ''),
      CNS: row.CNS,
      metrics: row.metrics
    }))
  }];
}));

// Uma linha por equipe, configuração, grupo de métricas e mês, para facilitar a revisão do diff.
const line = value => JSON.stringify(value);
const output = `// Arquivo gerado por data/gerar-dados-reais.mjs. Não edite à mão.
const GSMRealData = {
${Object.entries(data).map(([team, { source, config, dimensions, rows }]) => `  ${team}: {
    source: ${line(source)},
    config: ${line(config)},
    dimensions: [
${dimensions.map(group => `      ${line(group)}`).join(',\n')}
    ],
    rows: [
${rows.map(row => `      ${line(row)}`).join(',\n')}
    ]
  }`).join(',\n')}
};
`;
writeFileSync(join(here, '..', 'evolucao', 'dados-reais.js'), output);
console.log('evolucao/dados-reais.js atualizado.');
