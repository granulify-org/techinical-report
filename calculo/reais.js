'use strict';

// Cenários com as séries mensais reais da tese (T0, T1 e T2), no mesmo formato dos cenários do checkout.
// Cada mês avaliado tem a sua própria régua: até 12 transições anteriores, como nas Tabelas 28 e 31.
const GSMReal = (() => {
  const { t, locale } = GSMText;

  const metricText = {
    DS: ['Integrantes por serviço', 'pessoas/serviço', 'Team members per service', 'people/service'],
    EV: ['Esforço realizado / estimado', 'razão', 'Actual / estimated effort', 'ratio'],
    CHURN: ['Volume de mudanças', 'eventos/mês', 'Volume of changes', 'events/month'],
    CFR: ['Taxa de falha de implantação', '%', 'Deployment failure rate', '%'],
    TC: ['Cobertura de testes', '%', 'Test coverage', '%'],
    CS_DENS: ['Densidade de problemas de código', 'problemas/KLOC', 'Code smell density', 'issues/KLOC'],
    CC_DENS: ['Densidade de complexidade ciclomática', 'CC/KLOC', 'Cyclomatic complexity density', 'CC/KLOC'],
    KCOST: ['Custo de infraestrutura', 'mil US$/mês', 'Infrastructure cost', 'thousand US$/month'],
    HRISK: ['Mudanças de alto risco', '%', 'High-risk changes', '%'],
    DEV_TMS: ['Membros da equipe', 'pessoas', 'Team members', 'people'],
    DEV_SPD: ['Serviços por desenvolvedor', 'serviços/pessoa', 'Services per developer', 'services/person'],
    DEV_EFV: ['Eficiência de planejamento', 'razão', 'Planning efficiency', 'ratio'],
    DEP_CHURN: ['Volume de mudanças', 'eventos/mês', 'Volume of changes', 'events/month'],
    DEP_CFR: ['Taxa de falha de implantação', '%', 'Deployment failure rate', '%'],
    CODE_COV: ['Cobertura de testes', '%', 'Test coverage', '%'],
    CODE_SMK: ['Densidade de problemas de código', 'por KLOC', 'Code smell density', 'per KLOC'],
    CODE_CYC: ['Complexidade ciclomática', 'pontos', 'Cyclomatic complexity', 'points'],
    CODE_VUL: ['Densidade de vulnerabilidades', 'por KLOC', 'Vulnerability density', 'per KLOC'],
    OP_TC: ['Custo operacional', 'US$/mês', 'Operational cost', 'US$/month'],
    OP_TB: ['Defeitos registrados', 'defeitos', 'Recorded defects', 'defects']
  };

  const teams = {
    t0: {
      code: 'T0',
      name: t('Investimentos e Gestão de Ativos', 'Investments and Asset Management'),
      short: t('Renda Fixa', 'Fixed Income'),
      context: t('Produto A, Renda Fixa. Aplicação inicial, de setembro de 2023 a setembro de 2024.', 'Product A, Fixed Income. Initial application, September 2023 to September 2024.'),
      table: t('Tabela 28', 'Table 28'),
      featured: { falhas: 'CFR', cobertura: 'TC' },
      start: 't0-202406'
    },
    t1: {
      code: 'T1',
      name: t('Adesão e Cadastro de Participantes', 'Enrollment and Participant Registration'),
      short: t('Adesão', 'Enrollment'),
      context: t('Produto B, Fundos e Previdência. Reaplicação com governança em laço aberto, de julho de 2025 a maio de 2026.', 'Product B, Pension Funds. Reapplication with open-loop governance, July 2025 to May 2026.'),
      table: t('Tabela 31', 'Table 31'),
      featured: { falhas: 'DEP_CFR', cobertura: 'CODE_COV' },
      start: 't1-202602'
    },
    t2: {
      code: 'T2',
      name: t('Arrecadação e Gestão de Contribuições', 'Collections and Contribution Management'),
      short: t('Arrecadação', 'Collections'),
      context: t('Produto B, Fundos e Previdência. Reaplicação com governança em laço fechado, de julho de 2025 a maio de 2026.', 'Product B, Pension Funds. Reapplication with closed-loop governance, July 2025 to May 2026.'),
      table: t('Tabela 31', 'Table 31'),
      featured: { falhas: 'DEP_CFR', cobertura: 'CODE_COV' },
      start: 't2-202511'
    }
  };

  // Fatos registrados no Capítulo 6 da tese para alguns meses.
  const notes = {
    't0-202401': ['Primeiro mês com a base mínima de três períodos anteriores.', 'The first month with the minimum base of three prior periods.'],
    't0-202402': ['Na fase retrospectiva, fevereiro trouxe um sinal adverso logo após o crescimento do inventário.', 'In the retrospective phase, February brought an adverse signal right after the service count grew.'],
    't0-202405': ['Os registros associam o saldo negativo de maio, mesmo sem mudança na contagem, à abertura de uma investigação de causa.', 'The records link May\'s negative balance, even with an unchanged count, to the opening of a root-cause investigation.'],
    't0-202407': ['Nas revisões, a sucessão de sinais de saturação deslocou o foco de novas divisões para a revisão de fronteiras.', 'In the reviews, consecutive saturation signals shifted the focus from new splits to reviewing boundaries.'],
    't0-202408': ['Nas revisões, a sucessão de sinais de saturação deslocou o foco de novas divisões para a revisão de fronteiras.', 'In the reviews, consecutive saturation signals shifted the focus from new splits to reviewing boundaries.'],
    't0-202409': ['A plataforma reduziu a contagem de 62 para 60. Os registros relacionam parte da queda de custo à desativação de filas, funções Lambda, monitoração e bancos de dados das cargas retiradas.', 'The platform reduced the count from 62 to 60. The records link part of the cost drop to decommissioning queues, Lambda functions, monitoring, and databases of the removed workloads.'],
    't1-202602': ['Única decomposição eficiente de T1 na janela observada.', 'T1\'s only efficient decomposition in the observed window.'],
    't1-202603': ['Depois da decomposição eficiente de fevereiro, o inventário continuou crescendo durante três meses de sobredecomposição.', 'After February\'s efficient decomposition, the count kept growing through three months of over-decomposition.'],
    't1-202604': ['Segundo mês seguido de sobredecomposição. O custo operacional chegou a cerca de US$ 5,6 mil.', 'The second consecutive month of over-decomposition. Operational cost reached about US$ 5.6 thousand.'],
    't1-202605': ['Terceiro mês seguido de sobredecomposição. O custo operacional saltou para cerca de US$ 25,9 mil, e a causa não foi confirmada.', 'The third consecutive month of over-decomposition. Operational cost jumped to about US$ 25.9 thousand, and the cause was not confirmed.'],
    't2-202508': ['A maior parte da decomposição de 1 para 17 serviços ocorreu durante a formação da base.', 'Most of the decomposition from 1 to 17 services happened while the baseline was still forming.'],
    't2-202509': ['A maior parte da decomposição de 1 para 17 serviços ocorreu durante a formação da base.', 'Most of the decomposition from 1 to 17 services happened while the baseline was still forming.'],
    't2-202511': ['O 18º serviço entrou em novembro. A tese ressalva que os 127 defeitos registrados neste mês têm origem não confirmada.', 'The 18th service arrived in November. The thesis notes that the 127 defects recorded this month have an unconfirmed origin.'],
    't2-202512': ['A governança usou o sinal de dezembro para examinar as métricas e investigar se a divisão recente foi adequada.', 'Governance used the December signal to examine the metrics and investigate whether the recent split was appropriate.'],
    't2-202603': ['A equipe descreveu a redução de 18 para 17 serviços como uma consolidação.', 'The team described the reduction from 18 to 17 services as a consolidation.']
  };

  const questions = {
    HIST: ['Que períodos ainda precisamos registrar antes de ler os sinais deste sistema?', 'Which periods do we still need to record before reading this system\'s signals?'],
    BE: ['A mudança ficou pequena para o histórico. Que medidas vale continuar acompanhando?', 'The change was small by historical standards. Which measures should we keep tracking?'],
    SM: ['A contagem não mudou. O que explica o movimento das métricas neste mês?', 'The count did not change. What explains how the metrics moved this month?'],
    EG: ['Sem mudar o inventário, o que fez os indicadores melhorarem?', 'Without changing the service count, what made the indicators improve?'],
    EP: ['Sem mudar o inventário, o que fez os indicadores piorarem?', 'Without changing the service count, what made the indicators worse?'],
    DE: ['O que sustentou os ganhos depois do crescimento do inventário?', 'What sustained the gains after the service count grew?'],
    SD: ['Quais fronteiras novas trouxeram custo ou atrito que valeria revisar?', 'Which new boundaries brought cost or friction worth reviewing?'],
    CE: ['O que a união simplificou e como preservar esse ganho?', 'What did the merge simplify, and how do we preserve that gain?'],
    CP: ['O que se perdeu com a união e vale rever parte dela?', 'What was lost in the merge, and is part of it worth revisiting?'],
    SAT: ['Os ganhos de novas divisões estão se esgotando? O que investigar antes de seguir?', 'Are the gains from new splits running out? What should we investigate before continuing?']
  };

  const monthShort = t(
    ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  );
  const monthLong = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const short = period => `${monthShort[Number(period.slice(4)) - 1]}/${period.slice(2, 4)}`;
  const long = period => monthLong.format(Date.UTC(Number(period.slice(0, 4)), Number(period.slice(4)) - 1, 1));
  const services = n => t(`${n} ${n === 1 ? 'serviço' : 'serviços'}`, `${n} ${n === 1 ? 'service' : 'services'}`);

  function title(delta, after) {
    if (delta > 0) return t(`O inventário ganhou ${services(delta)}.`, `The service count grew by ${delta}.`);
    if (delta < 0) return t(`O inventário perdeu ${services(-delta)}.`, `The service count fell by ${-delta}.`);
    return t(`O inventário ficou em ${services(after)}.`, `The service count held at ${after}.`);
  }

  function summarize(values, config) {
    const NB = GSM.median(values);
    const TV = GSM.median(values.map(Math.abs));
    return { NB, TV, ...GSM.score(NB, TV, config) };
  }

  const cases = {};
  const months = {};
  for (const [teamKey, team] of Object.entries(teams)) {
    const { config: baseConfig, dimensions: groups, rows } = GSMRealData[teamKey];
    // A reaplicação (T1 e T2) separa ganho e perda quando a contagem fica constante.
    const config = { ...baseConfig, stable_bands: teamKey !== 't0' };
    const past = [];
    months[teamKey] = [];

    for (let index = 1; index < rows.length; index++) {
      const previous = rows[index - 1], current = rows[index];
      const key = `${teamKey}-${current.period}`;
      const changes = {};
      const dimensions = GSM.dimensions.map(({ id, name }, group) => {
        const components = groups[group].map(([metricId, polarity]) => {
          const [ptName, ptUnit, enName, enUnit] = metricText[metricId];
          const variation = GSM.metricVariation(previous.metrics[metricId], current.metrics[metricId], polarity, config);
          return (changes[metricId] = { id: metricId, name: t(ptName, enName), unit: t(ptUnit, enUnit), before: variation.previous, ...variation });
        });
        return { id, name: GSMText.dimension(id, name), components, value: GSM.median(components.map(metric => metric.r)) };
      });
      const values = dimensions.map(dimension => dimension.value);
      const summary = summarize(values, config);
      const delta = current.CNS - previous.CNS;

      const history = past.slice(-config.calibration_window);
      const calibration = { history, eligible: [], tau: null, q25: null, q75: null, minimum: config.minimum_calibration_periods };
      if (history.length >= config.minimum_calibration_periods) {
        calibration.tau = GSM.quantileTrace(history.map(row => row.TV), .25).value;
        calibration.eligible = history.filter(row => row.TV >= calibration.tau);
        const scores = calibration.eligible.map(row => row.SS);
        calibration.q25 = GSM.quantileTrace(scores, .25).value;
        calibration.q75 = GSM.quantileTrace(scores, .75).value;
      }
      const regime = GSM.classify({ ...summary, ...calibration, delta, historyCount: history.length }, config);
      const band = calibration.q75 === null ? null
        : summary.SS >= calibration.q75 ? t('Faixa alta', 'High band')
        : summary.SS <= calibration.q25 ? t('Faixa baixa', 'Low band')
        : t('Faixa intermediária', 'Middle band');
      const note = notes[key] ? t(...notes[key]) : '';

      cases[key] = {
        source: 'real',
        team: teamKey,
        teamInfo: team,
        label: `${team.code} · ${short(current.period)}`,
        monthLabel: short(current.period),
        periods: [short(previous.period), short(current.period)],
        title: title(delta, current.CNS),
        story: t(
          `Equipe ${team.code}, ${team.name}. Compare ${long(previous.period)} com ${long(current.period)}.`,
          `Team ${team.code}, ${team.name}. Compare ${long(previous.period)} with ${long(current.period)}.`
        ) + (note ? ' ' + note : ''),
        question: t(...questions[regime]),
        count: [previous.CNS, current.CNS],
        featured: team.featured,
        stableBands: config.stable_bands,
        config,
        calibration,
        changes, dimensions, values, ...summary, delta, regime, band
      };
      past.push({ label: short(current.period), TV: summary.TV, SS: summary.SS });
      months[teamKey].push(key);
    }
  }

  return { teams, cases, months };
})();
