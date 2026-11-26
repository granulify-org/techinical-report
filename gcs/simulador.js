'use strict';

const { t, locale } = GSMText;
const { criteria, profiles, examples, classify } = GCS;
const $ = selector => document.querySelector(selector);
const local = pair => t(...pair);
const storageKey = 'granulify-gcs-inventory';
const form = $('#unit-form');
const nameInput = $('#unit-name');
const status = $('#lab-status');
const inventoryList = $('#inventory-list');
const levels = $('#levels');
const number = new Intl.NumberFormat(locale);
const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 });
const list = new Intl.ListFormat(locale);
const exampleById = new Map(examples.map(example => [example.id, example]));
let editing = null;

function checkedValues(values) {
  return Object.fromEntries(criteria.flatMap(({ id, options }) => {
    const value = values?.[id];
    return Object.hasOwn(options, value) ? [[id, value]] : [];
  }));
}

function readInventory() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter(item => item && typeof item.id === 'string' &&
      (typeof item.name === 'string' && item.name.trim() || exampleById.has(item.id)))
      .map(item => ({ id: item.id, name: typeof item.name === 'string' ? item.name.trim() || null : null, values: checkedValues(item.values) }));
  } catch {
    return [];
  }
}

let units = readInventory();

function saveInventory() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(units));
  } catch {
    $('#storage-note').textContent = t('O inventário está disponível apenas nesta sessão.', 'The inventory is available for this session only.');
  }
}

function unitName(unit) {
  return unit.name || local(exampleById.get(unit.id).name);
}

$('#criteria').innerHTML = criteria.map(criterion => {
  const { id, label, hint, options } = criterion;
  return `<fieldset class="criterion" aria-describedby="hint-${id}">
    <legend>${local(label)}</legend>
    <p id="hint-${id}">${local(hint)}</p>
    <div class="criterion-options">
      ${Object.entries(options).map(([key, choice]) => `
        <label class="criterion-option">
          <input type="radio" name="${id}" value="${key}">
          <span class="picker-body">${local(choice)}</span>
        </label>`).join('')}
      <label class="criterion-option unspecified">
        <input type="radio" name="${id}" value="" checked>
        <span class="picker-body">${t('Não informado', 'Not specified')}</span>
      </label>
    </div>
  </fieldset>`;
}).join('');

function optionNames(criterion, keys) {
  return keys.map(key => local(criterion.options[key])).join(t(' ou ', ' or '));
}

function checksMarkup(checks) {
  return `<ul class="check-list">
    ${checks.map(({ criterion, status: state, value, expected }) => {
      const observed = value ? local(criterion.options[value]) : t('Não informado', 'Not specified');
      const explanation = {
        match: t('Compatível', 'Matches'),
        different: expected ? t('Perfil espera ', 'Profile expects ') + optionNames(criterion, expected) : '',
        missing: t('Não informado', 'Not specified'),
        neutral: t('Sem valor de referência neste nível', 'No reference value at this level')
      }[state];
      return `<li data-match="${state}">
        <span><strong>${local(criterion.label)}</strong>${state === 'missing' ? '' : `<small>${observed}</small>`}</span>
        <span>${explanation}</span>
      </li>`;
    }).join('')}
  </ul>`;
}

function resultMarkup(result, values) {
  if (result.status === 'suggested') {
    const notes = result.checks.filter(check => check.status === 'different');
    const note = notes.length
      ? t('Há características fora do perfil típico. Confira os critérios abaixo.', 'Some characteristics differ from the typical profile. Check the criteria below.')
      : local(result.profile.summary);
    return `<div class="placement ${notes.length ? 'with-notes' : ''}">
      <span class="level-chip">${result.profile.id}</span>
      <div><strong>${local(result.profile.name)}</strong><p>${note}</p></div>
    </div>
    <details class="criteria-details">
      <summary>${t('Ver os critérios da sugestão', 'See the criteria behind the suggestion')}</summary>
      ${checksMarkup(result.checks)}
    </details>`;
  }

  if (result.status === 'missing') {
    const pending = criteria.filter(criterion => result.candidates.some(candidate =>
      candidate.checks.some(check => check.criterion.id === criterion.id && check.required && check.status === 'missing')));
    const hasValues = Object.keys(values).length > 0;
    return `<div class="assessment">
      <strong>${t('Classificação pendente', 'Classification pending')}</strong>
      <p>${hasValues
        ? t('Ainda faltam critérios estruturais para sugerir um nível.', 'More structural criteria are needed before a level can be suggested.')
        : t('Edite a unidade e comece pela implantação e pelo escopo.', 'Edit the unit and start with deployment and scope.')}</p>
      ${hasValues ? `<details class="criteria-details">
        <summary>${t('Ver o que falta', 'See what is missing')}</summary>
        <ul>${pending.map(criterion => `<li>${local(criterion.label)}</li>`).join('')}</ul>
      </details>` : ''}
    </div>`;
  }

  return `<div class="assessment with-notes">
    <strong>${t('Critérios em conflito', 'Conflicting criteria')}</strong>
    <p>${t('A combinação informada diverge dos critérios estruturais dos níveis de referência.', 'This combination conflicts with the structural criteria of the reference profiles.')}</p>
    <details class="criteria-details">
      <summary>${t('Comparar com os perfis mais próximos', 'Compare with the closest profiles')}</summary>
      ${result.candidates.map(({ profile, conflicts }) => `
        <p class="conflict-profile"><strong>${profile.id} · ${local(profile.name)}</strong></p>
        ${checksMarkup(conflicts)}`).join('')}
    </details>
  </div>`;
}

let selectedLevel = 'G3';
levels.innerHTML = profiles.map(profile => `
  <button type="button" data-level="${profile.id}" aria-pressed="false">
    <strong>${profile.id}</strong><span class="spectrum-count"></span>
  </button>`).join('');
const levelButtons = [...levels.querySelectorAll('button')];

function selectLevel(id) {
  selectedLevel = id;
  const profile = profiles.find(level => level.id === id);
  for (const button of levelButtons) button.setAttribute('aria-pressed', String(button.dataset.level === id));
  $('#spectrum-profile').innerHTML = `<strong>${profile.id} · ${local(profile.name)}</strong><p>${local(profile.summary)}</p>`;
}

for (const button of levelButtons) button.addEventListener('click', () => selectLevel(button.dataset.level));
selectLevel(selectedLevel);

function editorValues() {
  return checkedValues(Object.fromEntries(new FormData(form)));
}

function updateSpectrumFromEditor() {
  const result = classify(editorValues());
  if (result.status === 'suggested' && result.profile.id !== selectedLevel) selectLevel(result.profile.id);
}

function createUnitCard(unit, result) {
  const card = document.createElement('article');
  card.className = 'unit-card';
  card.dataset.status = result.status;
  card.innerHTML = `
    <header class="unit-head">
      <div><h4></h4><p class="unit-status"></p></div>
      <div class="unit-actions">
        <button type="button" class="unit-edit">${t('Editar', 'Edit')}</button>
        <button type="button" class="unit-remove">${t('Remover', 'Remove')}</button>
      </div>
    </header>
    <details class="inventory-details">
      <summary>${t('Ver classificação', 'See classification')}</summary>
      ${resultMarkup(result, unit.values)}
    </details>`;
  const name = unitName(unit);
  card.querySelector('h4').textContent = name;
  const classification = result.status === 'suggested' ? `${result.profile.id} · ${local(result.profile.name)}`
    : result.status === 'missing' ? t('Classificação pendente', 'Classification pending')
    : t('Critérios em conflito', 'Conflicting criteria');
  card.querySelector('.unit-status').textContent = classification;
  const edit = card.querySelector('.unit-edit');
  edit.setAttribute('aria-label', t(`Editar ${name}`, `Edit ${name}`));
  edit.addEventListener('click', () => editUnit(unit));
  const remove = card.querySelector('.unit-remove');
  remove.setAttribute('aria-label', t(`Remover ${name}`, `Remove ${name}`));
  remove.addEventListener('click', () => removeUnit(unit));
  return card;
}

function renderRadar(entries, peak) {
  const canvas = $('#distribution-plot');
  const width = canvas.width / 2;
  const height = canvas.height / 2;
  const center = [width / 2, height / 2];
  const radius = 86;
  const step = Math.max(1, Math.ceil(peak / 4));
  const maximum = Math.max(step, Math.ceil(peak / step) * step);
  const axes = entries.map(([level, count], index) => {
    const angle = index * 2 * Math.PI / entries.length - Math.PI / 2;
    return { level, count, direction: [Math.cos(angle), Math.sin(angle)] };
  });
  const point = (axis, distance) => [
    center[0] + axis.direction[0] * distance,
    center[1] + axis.direction[1] * distance
  ];

  $('#distribution-labels').innerHTML = axes.map(axis => {
    const { level, count } = axis;
    const [x, y] = point(axis, radius + 27);
    return `<li class="distribution-spoke${count > 0 && count === peak ? ' is-peak' : ''}"
        style="--label-x: ${x / width * 100}%; --label-y: ${y / height * 100}%">
      <strong class="distribution-level">${level}</strong>
      <span class="distribution-count">${number.format(count)}</span>
    </li>`;
  }).join('');

  const scale = $('#distribution-scale');
  scale.hidden = !peak;
  scale.textContent = t(`Escala radial de 0 a ${number.format(maximum)}`, `Radial scale from 0 to ${number.format(maximum)}`);

  const context = canvas.getContext('2d');
  if (!context) return;
  context.setTransform(2, 0, 0, 2, 0, 0);
  context.clearRect(0, 0, width, height);
  context.lineWidth = 1;
  context.lineJoin = 'round';
  context.strokeStyle = '#c6baa8';

  function polygon(points) {
    context.beginPath();
    context.moveTo(...points[0]);
    for (const coordinates of points.slice(1)) context.lineTo(...coordinates);
    context.closePath();
  }

  for (let tick = step; tick <= maximum; tick += step) {
    polygon(axes.map(axis => point(axis, radius * tick / maximum)));
    context.stroke();
  }
  for (const axis of axes) {
    context.beginPath();
    context.moveTo(...center);
    context.lineTo(...point(axis, radius));
    context.stroke();
  }

  if (!peak) return;
  const readings = axes.map(axis => point(axis, radius * axis.count / maximum));
  polygon(readings);
  context.fillStyle = 'rgba(80, 118, 92, .22)';
  context.fill();
  context.strokeStyle = '#50765c';
  context.lineWidth = 2;
  context.stroke();

  for (const [index, axis] of axes.entries()) {
    if (!axis.count) continue;
    const leading = axis.count === peak;
    context.beginPath();
    context.arc(...readings[index], leading ? 5 : 4, 0, 2 * Math.PI);
    context.fillStyle = leading ? '#ad3619' : '#50765c';
    context.fill();
    context.strokeStyle = '#f5f0e5';
    context.stroke();
  }
}

function renderDistribution(counts) {
  const entries = Object.entries(counts);
  const classified = entries.reduce((total, [, count]) => total + count, 0);
  const peak = Math.max(...Object.values(counts));
  const leaders = entries.filter(([, count]) => count > 0 && count === peak).map(([level]) => level);
  renderRadar(entries, peak);

  let summary;
  if (!classified) {
    summary = units.length
      ? t('Ainda não há componentes com nível sugerido.', 'No components have a suggested level yet.')
      : t('Adicione componentes ou carregue exemplos para ver a distribuição.', 'Add components or load examples to see the distribution.');
  } else {
    const top = list.format(leaders);
    const count = number.format(peak);
    const total = number.format(classified);
    const share = percent.format(peak / classified);
    if (classified === 1) {
      summary = t(`O único componente classificado está em ${top}.`, `The only classified component is at ${top}.`);
    } else if (leaders.length === 1) {
      summary = t(`A maior concentração está em ${top}, com ${count} de ${total} componentes classificados (${share}).`,
        `${top} has the most components, with ${count} of ${total} classified (${share}).`);
    } else {
      summary = t(`${top} empatam na maior concentração, com ${count} de ${total} componentes classificados em cada nível (${share}).`,
        `${top} tie for the most components, with ${count} of ${total} classified at each level (${share}).`);
    }
  }
  $('#distribution-summary').textContent = summary;

  const pending = units.length - classified;
  const pendingNote = $('#distribution-pending');
  pendingNote.hidden = !pending;
  pendingNote.textContent = pending === 1
    ? t('Fora do gráfico · 1 componente sem nível sugerido.', 'Outside the chart · 1 component without a suggested level.')
    : t(`Fora do gráfico · ${number.format(pending)} componentes sem nível sugerido.`,
      `Outside the chart · ${number.format(pending)} components without a suggested level.`);
}

function renderInventory(focusId) {
  inventoryList.replaceChildren();
  const counts = Object.fromEntries(profiles.map(({ id }) => [id, 0]));
  for (const unit of units) {
    const result = classify(unit.values);
    if (result.status === 'suggested') counts[result.profile.id] += 1;
    const card = createUnitCard(unit, result);
    inventoryList.append(card);
    if (unit.id === focusId) {
      const title = card.querySelector('h4');
      title.tabIndex = -1;
      title.focus();
    }
  }
  if (!units.length) {
    const empty = document.createElement('p');
    empty.className = 'inventory-empty';
    empty.textContent = t('Adicione uma unidade ou carregue exemplos para começar.', 'Add a unit or load examples to get started.');
    inventoryList.append(empty);
  }

  for (const [index, button] of levelButtons.entries()) {
    const profile = profiles[index];
    const count = counts[profile.id];
    button.querySelector('.spectrum-count').textContent = count || '';
    button.setAttribute('aria-label', `${profile.id} · ${local(profile.name)} · ${count} ${t('no inventário', 'in the inventory')}`);
  }
  $('#inventory-count').textContent = number.format(units.length);
  renderDistribution(counts);
}

function endEdit() {
  editing = null;
  form.reset();
  $('#editor-title').textContent = t('Adicionar unidade', 'Add a unit');
  $('#submit-unit').innerHTML = t('Adicionar ao inventário', 'Add to inventory') + ' <span aria-hidden="true">+</span>';
  $('#cancel-edit').hidden = true;
}

function editUnit(unit) {
  editing = unit;
  nameInput.value = unitName(unit);
  for (const { id } of criteria) form.elements.namedItem(id).value = unit.values[id] || '';
  $('#editor-title').textContent = t('Editar unidade', 'Edit unit');
  $('#submit-unit').textContent = t('Salvar alterações', 'Save changes');
  $('#cancel-edit').hidden = false;
  updateSpectrumFromEditor();
  nameInput.focus();
}

function removeUnit(unit) {
  units = units.filter(item => item.id !== unit.id);
  if (editing?.id === unit.id) endEdit();
  saveInventory();
  renderInventory();
  status.textContent = t(`${unitName(unit)} saiu do inventário.`, `${unitName(unit)} was removed from the inventory.`);
  $('#inventory-title').focus({ preventScroll: true });
}

form.addEventListener('change', event => {
  if (event.target.matches('input[type="radio"]')) updateSpectrumFromEditor();
});
$('#cancel-edit').addEventListener('click', () => {
  endEdit();
  nameInput.focus();
});
nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.setCustomValidity(t('Informe um nome para a unidade.', 'Enter a name for the unit.'));
    nameInput.reportValidity();
    return;
  }
  const values = editorValues();
  const result = classify(values);
  const unit = {
    id: editing?.id || (globalThis.crypto?.randomUUID?.() ?? String(Date.now())),
    name: editing && !editing.name && name === unitName(editing) ? null : name,
    values
  };
  if (editing) units = units.map(item => item.id === editing.id ? unit : item);
  else units.push(unit);

  saveInventory();
  endEdit();
  renderInventory(unit.id);
  const outcome = result.status === 'suggested' ? result.profile.id : t('classificação em aberto', 'classification unresolved');
  status.textContent = t(`${name} está no inventário. Resultado: ${outcome}.`, `${name} is in the inventory. Result: ${outcome}.`);
});

$('#load-examples').addEventListener('click', () => {
  const added = examples.filter(example => !units.some(unit => unit.id === example.id));
  units.push(...added.map(({ id, values }) => ({ id, name: null, values })));
  saveInventory();
  renderInventory();
  status.textContent = added.length
    ? t('Exemplos adicionados ao inventário.', 'Examples added to the inventory.')
    : t('Os exemplos já estão no inventário.', 'The examples are already in the inventory.');
  $('#inventory-title').focus();
});

renderInventory();
document.documentElement.classList.add('js');
