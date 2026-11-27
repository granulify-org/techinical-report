// Operações de referência reaproveitadas do simulador do Apêndice C.
const GSM = (() => {
  const dimensions = [
    { id: 'I1', name: 'Eficiência da equipe', fields: ['DS', 'EV'] },
    { id: 'I2', name: 'Qualidade da entrega', fields: ['CHURN', 'CFR'] },
    { id: 'I3', name: 'Saúde técnica do código', fields: ['TC', 'CS_DENS', 'CC_DENS'] },
    { id: 'I4', name: 'Risco operacional', fields: ['KCOST', 'HRISK'] }
  ];
  const metrics = {
    DS: { name: 'Integrantes por serviço', unit: 'pessoas/serviço', polarity: -1 },
    EV: { name: 'Esforço realizado / estimado', unit: 'razão', polarity: -1 },
    CHURN: { name: 'Volume de mudanças', unit: 'eventos/mês', polarity: -1 },
    CFR: { name: 'Falhas de implantação', unit: '%', polarity: -1 },
    TC: { name: 'Cobertura de testes', unit: '%', polarity: 1 },
    CS_DENS: { name: 'Densidade de problemas de código', unit: 'problemas/KLOC', polarity: -1 },
    CC_DENS: { name: 'Densidade de complexidade ciclomática', unit: 'CC/KLOC', polarity: -1 },
    KCOST: { name: 'Custo de infraestrutura', unit: 'mil US$/mês', polarity: -1 },
    HRISK: { name: 'Mudanças de alto risco', unit: '%', polarity: -1 }
  };
  const names = { HIST: 'Histórico insuficiente', BE: 'Baixa evidência', SM: 'Sem mudança', EG: 'Estável/ganho', EP: 'Estável/perda', DE: 'Decomposição eficiente', SD: 'Sobredecomposição', CE: 'Consolidação eficiente', CP: 'Consolidação prejudicial', SAT: 'Saturação empírica' };

  function median(values) {
    if (!values.length || values.some(x => !Number.isFinite(x))) throw new Error('Mediana exige valores finitos.');
    const sorted = [...values].sort((a, b) => a - b), middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  }

  function clip(x, a, b) { return Math.max(a, Math.min(x, b)); }

  function quantileTrace(values, p) {
    if (!values.length || p < 0 || p > 1) throw new Error('Quantil exige uma lista não vazia e p entre zero e um.');
    const sorted = values.map((entry, i) => typeof entry === 'number' ? { value: entry, label: String(i) } : { ...entry }).sort((a, b) => a.value - b.value);
    if (sorted.some(x => !Number.isFinite(x.value))) throw new Error('Valor inválido no quantil.');
    const n = sorted.length, h = (n - 1) * p, j = Math.floor(h), gamma = h - j, upperIndex = Math.min(j + 1, n - 1);
    const lower = sorted[j].value, upper = sorted[upperIndex].value;
    return { sorted, n, p, h, j, gamma, upperIndex, lower, upper, lowerWeight: 1 - gamma, upperWeight: gamma, value: lower + gamma * (upper - lower) };
  }

  function metricVariation(previous, current, polarity, config) {
    const protectedReference = Math.abs(previous) < config.zero_threshold;
    const rho = protectedReference ? 0 : polarity * (current - previous) / Math.abs(previous);
    const r = clip(rho, -config.clipping_limit, config.clipping_limit);
    return { previous, current, polarity, protectedReference, rho, r, clipped: r !== rho };
  }

  function score(nb, tv, config) {
    const protectedMagnitude = tv < config.variation_threshold;
    const ratio = protectedMagnitude ? null : nb / tv;
    const E = protectedMagnitude ? 0 : clip(ratio, -config.efficiency_limit, config.efficiency_limit);
    return { E, SS: (E + 1) / 2, ratio, protectedMagnitude, clipped: !protectedMagnitude && E !== ratio };
  }

  function classify(row, config) {
    if (row.historyCount < config.minimum_calibration_periods) return 'HIST';
    if (row.TV < row.tau) return 'BE';
    if (row.delta === 0) {
      // Na reaplicação (T1/T2), a contagem constante ainda separa ganho e perda pela faixa do escore.
      if (config.stable_bands && row.SS >= row.q75) return 'EG';
      if (config.stable_bands && row.SS <= row.q25) return 'EP';
      return 'SM';
    }
    if (row.SS >= row.q75) return row.delta > 0 ? 'DE' : 'CE';
    if (row.SS <= row.q25) return row.delta > 0 ? 'SD' : 'CP';
    return 'SAT';
  }

  return { dimensions, metrics, names, median, quantileTrace, metricVariation, score, classify };
})();
