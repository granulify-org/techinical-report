'use strict';

const { t, locale, translateCases, regime: regimeName, setLanguageParams } = GSMText;

// O checkout fictício usa uma régua única; cada mês real traz a sua (ver reais.js).
const checkoutCalibration = {
  history: Checkout.history.map(row => ({ ...row, label: t(`Período ${row.period}`, `Period ${row.period}`) })),
  eligible: Checkout.eligible,
  tau: Checkout.tau, q25: Checkout.q25, q75: Checkout.q75,
  minimum: Checkout.config.minimum_calibration_periods
};
const checkoutCases = Object.fromEntries(Object.entries(translateCases(Checkout.cases)).map(([key, scenario]) => [key, {
  ...scenario,
  source: 'checkout',
  featured: { falhas: 'falhas', cobertura: 'cobertura' },
  stableBands: false,
  calibration: checkoutCalibration
}]));
const cases = { ...checkoutCases, ...GSMReal.cases };
const lastCase = { checkout: 'favoravel', real: GSMReal.teams.t0.start };
for (const team of Object.values(GSMReal.teams)) lastCase[team.code] = team.start;
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const scenarioButtons = all('[data-case]');
const steps = all('.lesson');
const stepLinks = all('.step-nav ol a');
const stepSelect = $('#step-select');
const currentURL = () => new URL(location.href);
const requestedCase = currentURL().searchParams.get('cenario');
let caseKey = Object.hasOwn(cases, requestedCase) ? requestedCase : 'favoravel';

const decimal = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
const decimal3 = new Intl.NumberFormat(locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const signedDecimal = new Intl.NumberFormat(locale, { maximumFractionDigits: 2, signDisplay: 'exceptZero' });
const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2 });
const signedPercent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2, signDisplay: 'exceptZero' });
const sign = value => signedPercent.format(value).replace('-', '−');
const measure = (value, unit) => decimal.format(value) + (unit === '%' ? '%' : ' ' + unit);
const magnitude = value => percent.format(Math.abs(value));
const numberWords = t(
  ['nenhum', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'],
  ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
);
const countWord = n => numberWords[n] ?? String(n);
const periodsText = n => t(`${n} ${n === 1 ? 'período anterior' : 'períodos anteriores'}`, `${n} prior ${n === 1 ? 'period' : 'periods'}`);

for (const group of all('[data-scenarios]')) {
  group.innerHTML = group.dataset.scenarios.split(' ').map(key => {
    const { label } = cases[key];
    const [, choice] = label.split(' · ');
    return `<label>
      <input type="radio" name="scenario" value="${key}" aria-label="${label}">
      <span class="picker-body"><strong>${choice}</strong></span>
    </label>`;
  }).join('');
}
$('[data-teams]').innerHTML = Object.entries(GSMReal.teams).map(([key, team]) => `<label>
    <input type="radio" name="team" value="${key}" aria-label="${team.code}, ${team.name}">
    <span class="picker-body"><strong>${team.code}</strong><small>${team.short}</small></span>
  </label>`).join('');
$('[data-months]').innerHTML = Object.entries(GSMReal.months).map(([team, keys]) => `<div class="month-options" data-team-months="${team}" hidden>
    ${keys.map(key => `<label>
      <input type="radio" name="scenario" value="${key}" aria-label="${cases[key].label}">
      <span class="picker-body"><strong>${cases[key].monthLabel}</strong></span>
    </label>`).join('')}
  </div>`).join('');
const scenarioChoices = all('input[name="scenario"]');
const teamChoices = all('input[name="team"]');
const sourceButtons = all('[data-source]');
for (const link of stepLinks) stepSelect.add(new Option(link.textContent.trim().replace(/\s+/g, ' '), link.hash.slice(1)));

function makeSwitch(attribute, render) {
  const buttons = all(`[data-${attribute}]`);
  let current = buttons.find(button => button.getAttribute('aria-pressed') === 'true').dataset[attribute];

  function update() {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset[attribute] === current));
    render(cases[caseKey], current);
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      current = button.dataset[attribute];
      update();
    });
  }
  return update;
}

function measureRow(metric) {
  const { name, before, current, unit } = metric;
  return `<p><strong>${name}</strong><span>${measure(before, unit)} <span aria-hidden="true">→</span><span class="sr-only">${t(' para ', ' to ')}</span> ${measure(current, unit)}</span></p>`;
}

function measureTable(dimensions, [beforeHead, afterHead]) {
  return `
    <div class="measure-table-frame">
      <table class="measure-table" aria-describedby="measure-difference-note">
        <caption class="sr-only">${t('Medidas do cenário antes e depois', 'Scenario measurements before and after')}</caption>
        <colgroup><col class="measure-metric"><col><col><col class="measure-difference"></colgroup>
        <thead>
          <tr>
            <th scope="col">${t('Métrica', 'Metric')}</th>
            <th scope="col">${beforeHead}</th>
            <th scope="col" class="measure-current">${afterHead}</th>
            <th scope="col">${t('Diferença', 'Difference')}</th>
          </tr>
        </thead>
        ${dimensions.map(({ name, components }) => `
          <tbody>
            <tr class="measure-group"><th scope="rowgroup" colspan="4">${name}</th></tr>
            ${components.map(({ name: metric, before, current, unit }) => `
              <tr class="measure-entry">
                <th scope="row">${metric}<small>${unit}</small></th>
                <td>${decimal.format(before)}</td>
                <td class="measure-current">${decimal.format(current)}</td>
                <td class="measure-delta">${signedDecimal.format(current - before).replace('-', '−')}${unit === '%'
                  ? ` <abbr title="${t('pontos percentuais', 'percentage points')}">${t('p.p.', 'pp')}</abbr>` : ''}</td>
              </tr>`).join('')}
          </tbody>`).join('')}
      </table>
    </div>
    <p id="measure-difference-note" class="measure-note">${t(
      'A diferença é o valor de depois menos o de antes. Nas métricas em %, ela é expressa em pontos percentuais (p.p.).',
      'The difference is the after value minus the before value. For metrics reported in %, it is expressed in percentage points (pp).'
    )}</p>`;
}

function periodHeads(scenario) {
  return scenario.periods ?? [t('Antes', 'Before'), t('Depois', 'After')];
}

function renderData(scenario) {
  const [before, after] = scenario.count;
  const [beforeHead, afterHead] = periodHeads(scenario);
  $('#case-title').textContent = scenario.title;
  $('#case-story').textContent = scenario.story;
  $('#case-count').innerHTML = `
    <div><span>${beforeHead}</span><strong>${before}</strong>${t(' serviços', ' services')}</div><span aria-hidden="true">→</span>
    <div><span>${afterHead}</span><strong>${after}</strong>${t(' serviços', ' services')}</div>`;
  $('#metric-preview').innerHTML = ['falhas', 'cobertura'].map(key => measureRow(scenario.changes[scenario.featured[key]])).join('');
  $('#all-measures').innerHTML = measureTable(scenario.dimensions, periodHeads(scenario));
}

function renderVariation(scenario, key) {
  const { before, current, unit, polarity, r, protectedReference, clipped } = scenario.changes[scenario.featured[key]];
  const direction = current < before ? t('Caiu', 'Fell') : t('Subiu', 'Rose');
  const raw = current === before ? t('Ficou igual', 'Stayed the same')
    : protectedReference ? t('Partiu de zero', 'Started from zero')
    : `${direction} ${magnitude((current - before) / before)}`;
  const note = protectedReference ? t('Referência zero: o GSM usa 0', 'Zero baseline: the GSM uses 0')
    : clipped ? t('Limitado a ±150%', 'Capped at ±150%')
    : polarity === 1 ? t('Subir é favorável', 'Higher is better') : t('Cair é favorável', 'Lower is better');
  const tone = r > 0 ? 'favoravel' : r < 0 ? 'adverso' : 'neutro';

  $('#variation-view').innerHTML = `<ol class="operation-flow">
    <li><span>${t('Antes → depois', 'Before → after')}</span><strong>${measure(before, unit)} → ${measure(current, unit)}</strong></li>
    <li><span>${t('Em relação ao antes', 'Relative change')}</span><strong>${raw}</strong></li>
    <li data-tone="${tone}"><span>${t('Sinal do GSM', 'GSM signal')}</span><strong>${sign(r)}</strong><small>${note}</small></li>
  </ol>`;
}

function centralValues(items, signed) {
  const values = [...items].sort((a, b) => a.value - b.value);
  const first = Math.floor((values.length - 1) / 2);
  const last = Math.floor(values.length / 2);

  return `<ol class="ordered-values" style="--count: ${values.length}" ${t('aria-label="Valores ordenados do menor para o maior"', 'aria-label="Values from lowest to highest"')}>
    ${values.map(({ label, value }, index) => {
      const central = index >= first && index <= last;
      return `<li class="${central ? 'central' : ''}"><span>${label}</span><strong>${signed ? sign(value) : magnitude(value)}</strong>${central ? t('<small>Valor central</small>', '<small>Middle value</small>') : ''}</li>`;
    }).join('')}
  </ol>`;
}

function renderDimension(scenario, id) {
  const dimension = scenario.dimensions.find(item => item.id === id);
  const items = dimension.components.map(metric => ({ label: metric.name, value: metric.r }));
  const note = items.length === 2 ? t('O resultado vem da média dos dois valores.', 'Average the two values.')
    : items.length % 2 === 0 ? t('O resultado vem da média dos dois valores centrais.', 'Average the two middle values.')
    : t('O valor central representa o grupo.', 'The middle value represents the group.');
  $('#dimension-view').innerHTML = `${centralValues(items, true)}<p class="lesson-result"><strong>${dimension.name} · ${sign(dimension.value)}</strong><span>${note}</span></p>`;
}

function renderIndex(scenario, index) {
  const withSign = index === 'NB';
  const items = scenario.dimensions.map(item => ({ label: item.name, value: withSign ? item.value : Math.abs(item.value) }));
  $('#index-view').innerHTML = `
    ${centralValues(items, withSign)}
    <p class="lesson-result"><strong>${withSign ? t('Saldo · ', 'Net Benefit · ') + sign(scenario.NB) : t('Intensidade · ', 'Total Variation · ') + magnitude(scenario.TV)}</strong><span>${t('Média dos dois valores centrais.', 'Average of the two middle values.')}</span></p>
    <div class="score-strip"><span>${t('O saldo em relação à intensidade', 'Direction relative to magnitude')}</span><strong>SS ${decimal3.format(scenario.SS)}</strong></div>`;
  $('#score-trace').textContent = scenario.protectedMagnitude
    ? t('Neste cenário, a proteção devolve SS = 0,5.', 'The safeguard sets SS to 0.5 in this scenario.')
    : t(`Neste cenário, o saldo dividido pela intensidade dá ${decimal.format(scenario.ratio)}. Com o limite aplicado, o valor é ${decimal.format(scenario.E)} e o escore fica em ${decimal3.format(scenario.SS)}.`, `Dividing Net Benefit by Total Variation gives ${decimal.format(scenario.ratio)}. Applying the cap gives ${decimal.format(scenario.E)}, which maps to a score of ${decimal3.format(scenario.SS)}.`);
}

function historyScores({ eligible }) {
  if (!eligible.length) return t('Ainda não há escores anteriores suficientes para definir as faixas.', 'There are not enough prior scores to set the bands yet.');
  const scores = [...eligible].sort((a, b) => a.SS - b.SS).map(row => decimal3.format(row.SS));
  return t(`Os escores usados neste cálculo foram ${new Intl.ListFormat(locale).format(scores)}, do menor para o maior. Os valores exibidos estão arredondados.`, `The scores used here were ${new Intl.ListFormat(locale).format(scores)}, from lowest to highest. The displayed values are rounded.`);
}

function cycleList(history, tau) {
  const sorted = [...history].sort((a, b) => a.TV - b.TV);
  const largest = sorted.at(-1)?.TV || 1;
  return `<ol class="cycle-list" ${t('aria-label="Períodos anteriores por intensidade crescente"', 'aria-label="Prior periods in order of increasing magnitude"')}>
    ${sorted.map(row => `<li>
      <span>${row.label}</span>
      <span class="cycle-bar" aria-hidden="true"><i style="--size: ${row.TV / largest * 100}%" class="${tau !== null && row.TV < tau ? 'below' : ''}"></i></span>
      <strong>${magnitude(row.TV)}</strong><small>${tau === null ? '' : row.TV >= tau ? t('Entra nas faixas', 'Included') : t('Fica abaixo', 'Below the floor')}</small>
    </li>`).join('')}
  </ol>`;
}

function renderHistory(scenario, view) {
  const { history, eligible, tau, q25, q75, minimum } = scenario.calibration;
  $('#history-scores').textContent = historyScores(scenario.calibration);

  if (tau === null) {
    const intro = history.length
      ? t(`Antes deste mês há só ${countWord(history.length)} ${history.length === 1 ? 'período' : 'períodos'} com variação calculada. O GSM pede pelo menos ${countWord(minimum)} para montar a régua.`, `Only ${countWord(history.length)} prior ${history.length === 1 ? 'period has' : 'periods have'} a computed change. The GSM needs at least ${countWord(minimum)} to build the yardstick.`)
      : t(`Este é o primeiro mês com variação calculada. Ainda não há períodos anteriores para montar a régua, e o GSM pede pelo menos ${countWord(minimum)}.`, `This is the first month with a computed change. There are no prior periods to build the yardstick yet, and the GSM needs at least ${countWord(minimum)}.`);
    $('#history-view').innerHTML = `<p>${intro}</p>
      ${history.length ? cycleList(history, null) : ''}
      <p class="lesson-result"><strong>${view === 'piso' ? t('Piso de evidência · ainda não definido', 'Evidence floor · not set yet') : t('Faixas do escore · ainda não definidas', 'Score bands · not set yet')}</strong><span>${t('Este mês entra na régua dos próximos.', 'This month joins the yardstick for the next ones.')}</span></p>`;
    return;
  }

  if (view === 'piso') {
    $('#history-view').innerHTML = `<p>${t(`Ordene os ${countWord(history.length)} períodos anteriores pelo tamanho da mudança. O piso marca a parte baixa dessa lista.`, `Order the ${countWord(history.length)} prior periods by the size of the change. The floor marks a point near the lower end of that list.`)}</p>
      ${cycleList(history, tau)}
      <p class="lesson-result"><strong>${t('Piso de evidência · ', 'Evidence floor · ')}${magnitude(tau)}</strong><span>${t('Intensidade do cenário atual · ', 'Magnitude in this scenario · ')}${magnitude(scenario.TV)}</span></p>`;
    return;
  }

  $('#history-view').innerHTML = `<p>${t(`Use só os ${countWord(eligible.length)} períodos que chegaram ao piso. Os escores deles definem as faixas baixa, intermediária e alta.`, `Keep only the ${countWord(eligible.length)} periods that met the floor. Their scores define the low, middle, and high bands.`)}</p>
    <div class="score-bands" aria-hidden="true"><span style="flex: ${q25}"></span><span style="flex: ${q75 - q25}"></span><span style="flex: ${1 - q75}"></span></div>
    <ul class="band-legend">
      <li><strong>${t('Baixa', 'Low')}</strong> ${t('até', 'up to')} ${decimal3.format(q25)}</li>
      <li><strong>${t('Intermediária', 'Middle')}</strong> ${t('entre as marcas', 'between the cutoffs')}</li>
      <li><strong>${t('Alta', 'High')}</strong> ${t('a partir de', 'from')} ${decimal3.format(q75)}</li>
    </ul>
    <p class="lesson-result"><strong>${t('SS deste cenário · ', 'SS in this scenario · ')}${decimal3.format(scenario.SS)}</strong><span>${scenario.TV >= tau ? scenario.band : t('A intensidade abaixo do piso encerra a leitura.', 'The change is too small to continue.')}</span></p>`;
}

function renderRegime(scenario) {
  const [before, after] = scenario.count;
  const { history, tau, minimum } = scenario.calibration;
  const enoughHistory = history.length >= minimum;
  const enoughChange = enoughHistory && scenario.TV >= tau;
  const countChanged = before !== after;
  const reachesBand = enoughChange && (countChanged || scenario.stableBands);
  const countAnswer = countChanged
    ? t(`O inventário foi de ${before} para ${after} serviços.`, `The service count went from ${before} to ${after}.`)
    : scenario.stableBands
      ? t(`Não. Ficou em ${after} serviços. Nesta aplicação, a faixa do escore ainda separa ganho e perda.`, `No. It held at ${after}. In this application, the score band still separates gain from loss.`)
      : t(`Não. Ficou em ${after} serviços.`, `No. It held at ${after}.`);
  const questions = [
    [t('Há histórico suficiente?', 'Is there enough history?'), t(`${periodsText(history.length)}. O mínimo é ${minimum}.`, `${periodsText(history.length)}. The minimum is ${minimum}.`)],
    [t('A intensidade chega ao piso?', 'Does the change meet the floor?'), enoughHistory ? `${magnitude(scenario.TV)} ${enoughChange ? t('alcança o piso de', 'meets the floor of') : t('fica abaixo de', 'falls below')} ${magnitude(tau)}.` : ''],
    [t('A contagem mudou?', 'Did the service count change?'), enoughChange ? countAnswer : ''],
    [t('Onde o escore ficou?', 'Which band is the score in?'), reachesBand ? t(`${scenario.band} com SS de ${decimal3.format(scenario.SS)}.`, `${scenario.band}, with an SS of ${decimal3.format(scenario.SS)}.`) : '']
  ];
  const tone = ['DE', 'CE', 'EG'].includes(scenario.regime) ? 'favoravel' : ['SD', 'CP', 'EP'].includes(scenario.regime) ? 'adverso' : 'neutro';
  const source = scenario.source === 'real'
    ? `<p class="regime-source">${t(`O cálculo reproduz o rótulo da equipe ${scenario.teamInfo.code} na ${scenario.teamInfo.table} da tese.`, `This calculation reproduces team ${scenario.teamInfo.code}'s label in ${scenario.teamInfo.table} of the thesis.`)}</p>`
    : '';
  $('#regime-view').innerHTML = `
    <ol class="check-flow">
      ${questions.map(([question, answer]) => `<li class="${answer ? '' : 'skipped'}"><strong>${question}</strong> <span>${answer || t('A regra já parou.', 'The rule already stopped.')}</span></li>`).join('')}
    </ol>
    ${source}
    <div class="result" data-tone="${tone}">
      <div class="result-verdict"><p class="workspace-label"><span></span>${t(' Leitura do GSM', ' GSM classification')}</p><p class="result-title">${regimeName(scenario.regime, GSM.names[scenario.regime])}</p></div>
      <div class="result-next"><p class="workspace-label">${t('A pergunta para a equipe', 'A question for the team')}</p><p>${scenario.question}</p></div>
    </div>`;
}

const updateVariation = makeSwitch('metric', renderVariation);
const updateDimension = makeSwitch('dimension', renderDimension);
const updateIndex = makeSwitch('index', renderIndex);
const updateHistory = makeSwitch('history', renderHistory);

function rememberScenario() {
  const url = currentURL();
  if (caseKey === 'favoravel') url.searchParams.delete('cenario');
  else url.searchParams.set('cenario', caseKey);
  if (url.href !== location.href) window.history.replaceState(null, '', url);
}

function syncSource(scenario) {
  const { source } = scenario;
  for (const button of sourceButtons) button.setAttribute('aria-pressed', String(button.dataset.source === source));
  for (const element of all('[data-only]')) element.hidden = element.dataset.only !== source;
  for (const choice of teamChoices) choice.checked = choice.value === scenario.team;
  for (const group of all('[data-team-months]')) group.hidden = group.dataset.teamMonths !== scenario.team;
  lastCase[source] = caseKey;
  if (scenario.team) lastCase[scenario.teamInfo.code] = caseKey;
}

function showScenario(key, announce = true) {
  caseKey = key;
  for (const choice of scenarioChoices) choice.checked = choice.value === key;
  const scenario = cases[key];
  syncSource(scenario);
  renderData(scenario);
  updateVariation();
  updateDimension();
  updateIndex();
  updateHistory();
  renderRegime(scenario);
  for (const button of scenarioButtons) button.setAttribute('aria-pressed', String(button.dataset.case === key));
  setLanguageParams({ cenario: key === 'favoravel' ? '' : key });
  if (announce) $('#scenario-status').textContent = scenario.label + t('. A trilha foi atualizada.', '. The walkthrough has been updated.');
}

for (const choice of scenarioChoices) {
  choice.addEventListener('change', () => {
    showScenario(choice.value);
    rememberScenario();
  });
}
for (const button of scenarioButtons) {
  button.addEventListener('click', () => {
    showScenario(button.dataset.case);
    rememberScenario();
  });
}
for (const button of sourceButtons) {
  button.addEventListener('click', () => {
    if (cases[caseKey].source === button.dataset.source) return;
    showScenario(lastCase[button.dataset.source]);
    rememberScenario();
  });
}
for (const choice of teamChoices) {
  choice.addEventListener('change', () => {
    showScenario(lastCase[GSMReal.teams[choice.value].code]);
    rememberScenario();
  });
}

function stepIdFor(hash) {
  const id = hash.slice(1);
  return id === 'leitura' ? 'regime' : id;
}

function showStep(hash, move = false) {
  const index = steps.findIndex(step => step.id === stepIdFor(hash));
  if (index < 0) return;
  for (const [number, step] of steps.entries()) {
    step.hidden = number !== index;
    if (number === index) stepLinks[number].setAttribute('aria-current', 'step');
    else stepLinks[number].removeAttribute('aria-current');
  }

  const section = steps[index];
  stepSelect.value = section.id;
  setLanguageParams({ cenario: caseKey === 'favoravel' ? '' : caseKey });
  $('#step-progress').textContent = t(`${index + 1} de ${steps.length}`, `${index + 1} of ${steps.length}`);
  $('.progress-line').style.setProperty('--progress', `${(index + 1) / steps.length * 100}%`);

  if (move) {
    if (hash === '#leitura') {
      $(hash).scrollIntoView();
      return;
    }
    section.querySelector('h2').focus({ preventScroll: true });
    if (matchMedia('(max-width: 720px)').matches) $('#trilha').scrollIntoView();
    else section.scrollIntoView();
  }
}

function navigate(hash) {
  if (location.hash !== hash) window.history.pushState(null, '', hash);
  showStep(hash, true);
}

for (const link of all('[data-step]')) {
  link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.hash);
  });
}
stepSelect.addEventListener('change', () => navigate('#' + stepSelect.value));

function restoreStep() {
  showStep(location.hash || '#dados', Boolean(location.hash));
  rememberScenario();
}
window.addEventListener('hashchange', restoreStep);
window.addEventListener('popstate', restoreStep);

showScenario(caseKey, false);
const initialValid = steps.some(step => '#' + step.id === location.hash) || location.hash === '#leitura';
showStep(initialValid ? location.hash : '#dados');
document.documentElement.classList.add('js');
if (initialValid) requestAnimationFrame(() => showStep(location.hash, true));
