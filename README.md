# Granulify · Material complementar

Material complementar à tese de Yan de Lima Justino. Abra `index.html` no navegador para ver a apresentação executiva. HTML, CSS, scripts e fontes são locais, sem instalação ou etapa de compilação.

O site é publicado pelo GitHub Pages a partir da raiz do branch `main`, em `https://granulify-org.github.io/techinical-report/`. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`. O arquivo `.nojekyll` faz o Pages servir os arquivos como estão, sem passar pelo Jekyll. Todos os caminhos entre páginas são relativos, então o site funciona tanto na subpasta do repositório quanto num domínio próprio.

- [Configurar a fonte de publicação no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

- `index.html` abre a apresentação executiva, na raiz do site.
- `calculo/index.html` abre a trilha do cálculo, no endereço `/calculo/` a partir da raiz do site.
- `gcs/index.html` abre o simulador GCS, no endereço `/gcs/` a partir da raiz do site.
- `evolucao/index.html` abre a animação de quatro trajetórias fictícias de nove ciclos e de três trajetórias reais da tese, com serviços, equipe, indicadores e sinal de saturação, no endereço `/evolucao/`. Os dados das trajetórias fictícias ficam em `evolucao/cenarios.js`. Use `?cenario=saturacao|crescimento|uniao|semefeito|t0|t1|t2` e `?ciclo=N` para abrir num ponto específico.
- `apendice-c.html` abre o exemplo empírico da tese.
- `v2/` encaminha links antigos para a apresentação na raiz.

A apresentação e a trilha usam os mesmos cinco cenários fictícios. Os links para o cálculo preservam o cenário escolhido. As medidas, os resultados e as faixas da simulação vêm de `checkout.js`, gerado já calculado.

A animação de `evolucao/` também tem três trajetórias reais, com os meses das equipes da tese: T0 (`data/sim-gsm-base-metrics.json`), T1 (`data/sim-gsm-real-01-metrics.json`) e T2 (`data/sim-gsm-real-02-metrics.json`). Cada mês é um ciclo, e os indicadores saem das métricas registradas. Os 34 rótulos coincidem com as Tabelas 28 e 31 da tese. Em T1 e T2, a contagem constante pode virar estável/ganho ou estável/perda, como na reaplicação. Na página, elas aparecem como Case 1, 2 e 3. Os textos das trajetórias ficam em `evolucao/reais.js`. Use `?cenario=t0|t1|t2` para abrir uma delas.

O material com os dados de maio e junho de 2024 da aplicação inicial (T0) está em `apendice-c.html`. As duas leituras se baseiam na Seção 5.4 da tese e usam a interpolação linear do Apêndice C. Os resultados de junho ficam em `exemplo-calculado.js`.

A versão em inglês está em `en/`, com a trilha em `en/calculation/`, a animação em `en/evolution/` e o exemplo empírico em `en/appendix-c.html`. Os dois idiomas compartilham os mesmos dados, operações e estilos.

O GCS também está disponível em `en/gcs/`. A simulação baseia-se nos sete critérios da Seção 5.2 da tese e aplica regras heurísticas explicitadas na página. O inventário é salvo no navegador.

## Resultados já calculados

As páginas não calculam nada no navegador e não publicam o código das fórmulas do GSM. Elas leem números já calculados, e `rotulos.js` traz só os nomes dos indicadores, das métricas e dos rótulos.

O código das fórmulas fica na pasta `gerador/`, que o `.gitignore` deixa fora do repositório e do site. Guarde essa pasta num repositório privado. Depois de alterar `data/`, `exemplo.js`, `evolucao/cenarios.js` ou os cenários de `gerador/checkout.js`, rode:

```
node gerador/gerar.mjs
```

O comando regrava estes arquivos, que não devem ser editados à mão:

- `checkout.js`: os cenários fictícios da apresentação e da trilha.
- `calculo/dados-reais.js`: os meses reais da trilha do cálculo.
- `evolucao/leituras.js`: as leituras de cada ciclo da animação e os indicadores dos meses reais.
- `exemplo-calculado.js`: o mês de junho do Apêndice C.
