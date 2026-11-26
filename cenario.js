'use strict';

const { t, locale, translateCases, regime: regimeName, setLanguageParams } = GSMText;
const { history, tau, eligible, q25, q75 } = Checkout;
const cases = translateCases(Checkout.cases);

const format = new Intl.NumberFormat(locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const chartLimit = Math.max(...Object.values(cases).flatMap(item => item.values.map(Math.abs)));
const $ = selector => document.querySelector(selector);
const calculationLinks = document.querySelectorAll('[data-calculo]');

function showScenario(key, announce = true) {
  const scenario = cases[key];
  const { NB, TV, SS, regime, band } = scenario;
  const [before, after] = scenario.count;
  const enoughChange = TV >= tau;
  const magnitude = enoughChange ? t('Alcança o piso', 'Meets the floor') : t('Abaixo do piso', 'Below the floor');
  const tone = ['DE', 'CE'].includes(regime) ? 'favoravel' : ['SD', 'CP'].includes(regime) ? 'adverso' : 'neutro';

  $('#scenario-title').textContent = scenario.title;
  $('#scenario-story').textContent = scenario.story;
  $('#dimensions').innerHTML = scenario.values.map((value, index) => {
    const className = value > 0 ? 'positive' : 'negative';
    const signal = value > 0 ? t('Favorável', 'Favorable') : t('Desfavorável', 'Unfavorable');
    return `<li>
      <span>${scenario.dimensions[index].name}</span>
      <span class="track" aria-hidden="true"><i class="movement ${className}" style="--bar: ${Math.abs(value) / chartLimit * 50}%"></i></span>
      <span class="signal ${className}" aria-hidden="true">${value > 0 ? '+' : '−'}</span>
      <span class="sr-only">${signal}</span>
    </li>`;
  }).join('');

  const reading = [
    [t('Histórico', 'History'), t(`${history.length} períodos anteriores`, `${history.length} prior periods`)],
    [t('Tamanho da mudança', 'Size of the change'), magnitude],
    [t('Inventário', 'Service count'), t(`${before} <span aria-hidden="true">→</span><span class="sr-only"> para </span> ${after} serviços`, `${before} <span aria-hidden="true">→</span><span class="sr-only"> to </span> ${after} services`)],
    [t('Escore no histórico', 'Score band'), enoughChange ? band : t('Regra parou no piso', 'Stopped at the floor')]
  ];
  $('#reading').innerHTML = reading.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');

  $('#result').dataset.tone = tone;
  $('#result-title').textContent = regimeName(regime, GSM.names[regime]);
  $('#result-question').textContent = scenario.question;
  const calculationURL = t('./calculo/index.html?cenario=', './calculation/index.html?cenario=');
  for (const link of calculationLinks) link.href = calculationURL + key + '#dados';
  setLanguageParams({ example: key === 'favoravel' ? '' : key });
  if (announce) $('#scenario-announcement').textContent = `${scenario.title} ${regimeName(regime, GSM.names[regime])}. ${scenario.question}`;

  const numbers = [
    [t('Saldo (NB)', 'Net Benefit (NB)'), NB], [t('Intensidade (TV)', 'Total Variation (TV)'), TV], [t('Escore (SS)', 'Saturation Score (SS)'), SS],
    [t('Piso de evidência', 'Evidence floor'), tau], [t('Limite da faixa baixa', 'Low-band cutoff'), q25], [t('Limite da faixa alta', 'High-band cutoff'), q75]
  ];
  const bandNote = enoughChange
    ? t(`O escore cai na ${band.toLowerCase()}. O inventário foi de ${before} para ${after} serviços.`, `The score falls in the ${band.toLowerCase()}. The service count went from ${before} to ${after}.`)
    : t(`O escore cairia na ${band.toLowerCase()}, mas o GSM encerra a classificação no piso de evidência.`, `The score would fall in the ${band.toLowerCase()}, but the GSM stops at the evidence floor.`);
  $('#scenario-numbers').innerHTML = `
    <dl class="formula-data">${numbers.map(([label, value]) => `<div><dt>${label}</dt><dd>${format.format(value)}</dd></div>`).join('')}</dl>
    <p>${t(`${eligible.length} dos ${history.length} períodos anteriores alcançam o piso e formam as faixas do escore.`, `${eligible.length} of ${history.length} prior periods meet the evidence floor and define the score bands.`)} ${bandNote}</p>`;
}

const choices = document.querySelectorAll('input[name="cenario"]');
for (const choice of choices) choice.addEventListener('change', () => showScenario(choice.value));
const example = new URLSearchParams(location.search).get('example');
const selected = [...choices].find(choice => choice.value === example) || document.querySelector('input[name="cenario"]:checked');
selected.checked = true;
showScenario(selected.value, false);
document.documentElement.classList.add('js');
