// Cenários fictícios compartilhados pela trilha e pela apresentação executiva.
const Checkout = (() => {
  const config = {
    zero_threshold: .001,
    clipping_limit: 1.5,
    variation_threshold: .001,
    efficiency_limit: .99,
    calibration_window: 12,
    minimum_calibration_periods: 3
  };

  const metrics = [
    { id: 'tarefa', name: 'Tempo para concluir uma tarefa', unit: 'h', before: 20, polarity: -1 },
    { id: 'coordenacao', name: 'Horas de coordenação', unit: 'h', before: 50, polarity: -1 },
    { id: 'falhas', name: 'Taxa de falha de implantação', unit: '%', before: 20, polarity: -1 },
    { id: 'implantacao', name: 'Tempo para implantar uma mudança', unit: 'h', before: 20, polarity: -1 },
    { id: 'cobertura', name: 'Cobertura de testes', unit: '%', before: 75, polarity: 1 },
    { id: 'problemas', name: 'Problemas de código', unit: 'por mil linhas', before: 25, polarity: -1 },
    { id: 'complexidade', name: 'Complexidade do código', unit: 'pontos por mil linhas', before: 10, polarity: -1 },
    { id: 'custo', name: 'Custo de infraestrutura', unit: 'mil reais', before: 100, polarity: -1 },
    { id: 'ocorrencias', name: 'Ocorrências operacionais', unit: 'ocorrências', before: 50, polarity: -1 }
  ];
  const groups = [
    ['tarefa', 'coordenacao'],
    ['falhas', 'implantacao'],
    ['cobertura', 'problemas', 'complexidade'],
    ['custo', 'ocorrencias']
  ];

  function summarize(values) {
    const NB = GSM.median(values);
    const TV = GSM.median(values.map(Math.abs));
    return { NB, TV, ...GSM.score(NB, TV, config) };
  }

  // Cinco ciclos fictícios, já resumidos por indicador na ordem I1–I4.
  const history = [
    [-.18, -.10, .06, .12],
    [-.02, .01, .02, .03],
    [-.16, -.12, -.06, .05],
    [-.06, .08, .10, .18],
    [-.13, -.04, .08, .16]
  ].slice(-config.calibration_window).map((values, index) => ({ period: index + 1, ...summarize(values) }));
  const tau = GSM.quantileTrace(history.map(row => row.TV), .25).value;
  const eligible = history.filter(row => row.TV >= tau);
  const scores = eligible.map(row => row.SS);
  const q25 = GSM.quantileTrace(scores, .25).value;
  const q75 = GSM.quantileTrace(scores, .75).value;

  const positiveMeasures = [18, 47, 15, 17, 84, 21, 9.5, 108, 51];
  const cases = {
    favoravel: {
      label: 'Divisão · Sinais favoráveis',
      title: 'A entrega ganhou fôlego.',
      story: 'Pedidos e pagamentos passam a ser implantados separadamente. A entrega melhora, mas a equipe enfrenta mais trabalho para operar os dois serviços.',
      after: positiveMeasures,
      count: [8, 9],
      question: 'O que melhorou na entrega e o que precisa mudar na operação antes da próxima divisão?'
    },
    adverso: {
      label: 'Divisão · Sinais adversos',
      title: 'A divisão trouxe atrito.',
      story: 'O código de pagamentos fica mais fácil de manter, mas a entrega perde ritmo e coordenar os dois serviços exige mais trabalho.',
      after: [22, 57, 23, 24.2, 80.25, 22, 9.6, 120, 56],
      count: [8, 9],
      question: 'A nova fronteira criou dependências que valeria investigar antes de dividir outro serviço?'
    },
    misto: {
      label: 'Divisão · Resultado misto',
      title: 'Os sinais apontam para lados diferentes.',
      story: 'A equipe ganha autonomia e entrega melhor. Ao mesmo tempo, aumentam os problemas de código e o esforço de operação.',
      after: [18, 43, 17, 19, 64.5, 29, 10.9, 110, 53],
      count: [8, 9],
      question: 'Quais ganhos queremos preservar e quais perdas precisamos entender antes de repetir a divisão?'
    },
    pequeno: {
      label: 'Divisão · Pouca variação',
      title: 'A divisão saiu. Pouca coisa mudou nas métricas.',
      story: 'As medidas se movem levemente na direção favorável. Ainda assim, a intensidade fica abaixo do que o histórico exige para classificar o ajuste.',
      after: [19.8, 49.3, 19.6, 19.2, 76.2, 24.5, 9.9, 102, 50],
      count: [8, 9],
      question: 'Em que prazo esperamos observar efeitos e quais medidas precisamos continuar acompanhando?'
    },
    consolidacao: {
      label: 'União · Sinais favoráveis',
      title: 'Desta vez, a equipe uniu serviços.',
      story: 'A equipe segue outro plano e une dois serviços existentes. As métricas exibem os mesmos sinais do primeiro cenário, mas a contagem de serviços diminui.',
      after: positiveMeasures,
      count: [8, 7],
      question: 'Que coordenação a união simplificou e quais riscos operacionais ainda pedem atenção?'
    }
  };

  function calculate({ after, ...scenario }) {
    const changes = Object.fromEntries(metrics.map((metric, index) => [
      metric.id, { ...metric, ...GSM.metricVariation(metric.before, after[index], metric.polarity, config) }
    ]));
    const dimensions = GSM.dimensions.map(({ id, name }, index) => {
      const components = groups[index].map(key => changes[key]);
      return { id, name, components, value: GSM.median(components.map(metric => metric.r)) };
    });
    const values = dimensions.map(dimension => dimension.value);
    const summary = summarize(values);
    const delta = scenario.count[1] - scenario.count[0];
    const regime = GSM.classify({ ...summary, tau, q25, q75, delta, historyCount: history.length }, config);
    const band = summary.SS >= q75 ? 'Faixa alta' : summary.SS <= q25 ? 'Faixa baixa' : 'Faixa intermediária';
    return { ...scenario, changes, dimensions, values, ...summary, delta, regime, band };
  }

  return {
    cases: Object.fromEntries(Object.entries(cases).map(([key, item]) => [key, calculate(item)])),
    history, eligible, tau, q25, q75, config
  };
})();
