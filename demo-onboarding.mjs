const text = {
  en: {
    step: (number) => `Step ${number} of 3`,
    welcome: 'Welcome to',
    welcomeDescription: 'Give your plans a place. Start with one list and add your first task.',
    notifications: 'Allow notifications for task reminders and your daily overview.',
    skip: 'Skip', start: 'Get started', back: 'Back', next: 'Continue',
    firstList: 'Your first list.',
    listDescription: 'Pick a starting point, then choose a name, emoji and color.',
    listType: 'List type', personal: 'Personal', work: 'Work', custom: 'Custom list',
    listName: 'List name', listPlaceholder: 'e.g. Weekend',
    emoji: 'Emoji', chooseIcon: 'Choose list icon', color: 'Color', done: 'Done',
    otherEmoji: 'Enter one emoji', myList: 'My list', inbox: 'Inbox',
    firstTask: 'Your first task.',
    taskDescription: 'What would you like to remember? Add a task now or leave it for later.',
    taskIn: (name) => `Task in ${name}`,
    taskPlaceholder: 'e.g. Book train tickets', dueDate: 'Due date',
    noDate: 'No date', today: 'Today', tomorrow: 'Tomorrow',
    emptyList: 'Open empty list', addTask: 'Add task',
    saturday: 'My Saturday', examples: ['Go to the market', 'Lunch with Noor', 'Make coffee'],
    colors: ['Indigo', 'Blue', 'Cyan', 'Mint', 'Green', 'Yellow', 'Orange', 'Red', 'Pink', 'Purple'],
  },
  nl: {
    step: (number) => `Stap ${number} van 3`,
    welcome: 'Welkom bij',
    welcomeDescription: 'Geef je plannen een plek. Begin met één lijst en zet je eerste taak erin.',
    notifications: 'Sta meldingen toe voor taakherinneringen en je dagelijkse samenvatting.',
    skip: 'Sla over', start: 'Aan de slag', back: 'Terug', next: 'Verder',
    firstList: 'Je eerste lijst.',
    listDescription: 'Kies een beginpunt en geef je lijst een naam, emoji en kleur.',
    listType: 'Lijsttype', personal: 'Privé', work: 'Werk', custom: 'Eigen lijst',
    listName: 'Lijstnaam', listPlaceholder: 'Bijv. Weekend',
    emoji: 'Emoji', chooseIcon: 'Kies lijsticoon', color: 'Kleur', done: 'Gereed',
    otherEmoji: 'Voer één emoji in', myList: 'Mijn lijst', inbox: 'Inbox',
    firstTask: 'Je eerste taak.',
    taskDescription: 'Wat wil je onthouden? Voeg nu een taak toe of bewaar dat voor later.',
    taskIn: (name) => `Taak in ${name}`,
    taskPlaceholder: 'Bijv. Treinkaartjes boeken', dueDate: 'Deadline',
    noDate: 'Geen datum', today: 'Vandaag', tomorrow: 'Morgen',
    emptyList: 'Open lege lijst', addTask: 'Taak toevoegen',
    saturday: 'Mijn zaterdag', examples: ['Naar de markt', 'Lunchen met Noor', 'Koffie zetten'],
    colors: ['Indigo', 'Blauw', 'Cyaan', 'Mintgroen', 'Groen', 'Geel', 'Oranje', 'Rood', 'Roze', 'Paars'],
  },
};

const palette = {
  indigo: '#5e5ce6', blue: '#0a84ff', cyan: '#32ade6', mint: '#63e6be', green: '#30d158',
  yellow: '#ffd60a', orange: '#ff9f0a', red: '#ff453a', pink: '#ff375f', purple: '#bf5af2',
};
const emojiOptions = ['🏡', '💼', '📝', '🌿', '🎯', '☀️', '😎', '🛒', '✈️', '🎨', '⭐', '📚', '💡', '✅', '📅', '🏃'];
const setupFox = new URL('./assets/setup-fox.png', import.meta.url).href;
const symbols = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back: '<path d="m15 4-8 8 8 8"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  calendar: '<rect x="3" y="6" width="18" height="15" rx="2"/><path d="M3 11h18M8 3v5m8-5v5"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;
const isSingleEmoji = (value) => /[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]/u.test(value)
  && Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value)).length === 1;

export function createOnboarding({ lang, onFinish }) {
  const copy = text[lang] ?? text.en;
  const presets = {
    personal: { name: copy.personal, emoji: '🏡', color: 'indigo' },
    work: { name: copy.work, emoji: '💼', color: 'blue' },
    custom: { name: '', emoji: '📝', color: 'indigo' },
  };
  const makeState = () => ({
    step: 1, preset: 'personal', ...presets.personal, task: '', dueOffset: null,
  });
  const view = document.createElement('section');
  view.className = 'tobi-onboarding';
  view.setAttribute('aria-labelledby', 'tobi-setup-title');
  let state = makeState();

  function radio(name, value, label, checked) {
    return `<label class="setup-segment"><input type="radio" name="${name}" value="${value}" ${checked ? 'checked' : ''}><span>${label}</span></label>`;
  }

  function listFields() {
    return `<fieldset class="setup-segments"><legend>${copy.listType}</legend><div>
      ${Object.keys(presets).map((preset) => radio('preset', preset, copy[preset], state.preset === preset)).join('')}
    </div></fieldset>
    <label class="setup-input"><span>${copy.listName}</span><input name="listName" placeholder="${copy.listPlaceholder}" required autocomplete="off"></label>
    <div class="setup-appearance">
      <div><span class="setup-small-label">${copy.emoji}</span><button class="setup-picker setup-emoji-picker" type="button" popovertarget="tobi-setup-emoji" aria-label="${copy.chooseIcon}" data-emoji-picker></button>
        <div class="setup-popover" popover id="tobi-setup-emoji">
          <div class="setup-emoji-grid">${emojiOptions.map((emoji) => `<button type="button" data-emoji="${emoji}">${emoji}</button>`).join('')}</div>
          <div class="setup-custom-emoji"><label>${copy.otherEmoji}<input name="customEmoji" autocomplete="off"></label>
          <button type="button" data-use-emoji disabled>${copy.done}</button></div>
        </div>
      </div>
      <div><span class="setup-small-label">${copy.color}</span><button class="setup-picker" type="button" popovertarget="tobi-setup-color" aria-label="${copy.color}" data-color-picker><i></i><span></span>${icon('chevron')}</button>
        <div class="setup-popover setup-color-grid" popover id="tobi-setup-color">
          ${Object.entries(palette).map(([color, hex], index) => `<button type="button" data-color="${color}" style="--choice-color:${hex}"><i></i>${copy.colors[index]}</button>`).join('')}
        </div>
      </div>
    </div>`;
  }

  function taskFields() {
    return `<label class="setup-input"><span data-task-label></span><input name="task" placeholder="${copy.taskPlaceholder}" autocomplete="off"></label>
    <fieldset class="setup-segments"><legend>${copy.dueDate}</legend><div>
      ${[[null, copy.noDate], [0, copy.today], [1, copy.tomorrow]].map(([offset, label]) => radio('deadline', offset, label, state.dueOffset === offset)).join('')}
    </div></fieldset>`;
  }

  function render() {
    const isWelcome = state.step === 1;
    const heading = isWelcome ? `${copy.welcome}<strong>Tobi Do.</strong>` : state.step === 2 ? copy.firstList : copy.firstTask;
    const description = isWelcome ? copy.welcomeDescription : state.step === 2 ? copy.listDescription : copy.taskDescription;
    view.dataset.step = state.step;
    view.innerHTML = `<div class="setup-window" aria-hidden="true"><i></i><i></i><i></i><b>Tobi Do</b></div>
      <div class="setup-layout">
        <form class="setup-controls">
          <div class="setup-progress"><span class="setup-progress-bars" aria-hidden="true"><i></i><i></i><i></i></span>${copy.step(state.step)}</div>
          <div class="setup-content">
            <h3 id="tobi-setup-title" tabindex="-1">${heading}</h3>
            <p>${description}</p>
            ${isWelcome ? `<p class="setup-notifications">${copy.notifications}</p>` : state.step === 2 ? listFields() : taskFields()}
          </div>
          <div class="setup-actions">
            <button type="button" class="setup-previous" data-previous>${isWelcome ? copy.skip : icon('back') + copy.back}</button>
            <button type="submit" class="setup-primary" data-advance><span></span>${icon('arrow')}</button>
          </div>
        </form>
        <div class="setup-artwork" aria-hidden="true">
          <div class="setup-paper-stack">
            <div class="setup-paper setup-paper-purple"></div><div class="setup-paper setup-paper-peach"></div>
            <div class="setup-paper setup-paper-front">
              <span class="setup-preview-icon" data-preview-icon>${isWelcome ? icon('sun') : ''}</span>
              <b class="setup-preview-name"></b>
              <div class="setup-preview-rows"></div>
            </div>
            <img class="setup-fox" src="${setupFox}" alt="" width="65" height="65">
          </div>
        </div>
      </div>`;
    if (state.step === 2) view.querySelector('[name=listName]').value = state.name;
    if (state.step === 3) {
      view.querySelector('[name=task]').value = state.task;
      view.querySelector('[data-task-label]').textContent = copy.taskIn(state.name.trim());
    }
    update();
  }

  function update() {
    const isWelcome = state.step === 1;
    const colorIndex = Object.keys(palette).indexOf(state.color);
    const task = state.task.trim();
    const advance = view.querySelector('[data-advance]');
    advance.querySelector('span').textContent = isWelcome ? copy.start : state.step === 2 ? copy.next : task ? copy.addTask : copy.emptyList;
    advance.disabled = state.step === 2 && !state.name.trim();
    view.querySelector('.setup-preview-name').textContent = isWelcome ? copy.saturday : state.name.trim() || copy.myList;
    view.style.setProperty('--setup-list-color', palette[isWelcome ? 'indigo' : state.color]);
    if (!isWelcome) view.querySelector('[data-preview-icon]').textContent = state.emoji;

    const rows = view.querySelector('.setup-preview-rows');
    rows.replaceChildren();
    function addRow(name, completed = false) {
      const row = document.createElement('div');
      row.className = 'setup-preview-row';
      const check = document.createElement('i');
      const title = document.createElement(name ? 'span' : 'i');
      if (completed) {
        row.classList.add('setup-preview-completed');
        check.textContent = '✓';
      }
      if (name) title.textContent = name;
      else title.className = 'setup-preview-placeholder';
      row.append(check, title);
      rows.append(row);
    }
    if (isWelcome) copy.examples.forEach((name, index) => addRow(name, index === 2));
    else if (state.step === 3 && task) {
      addRow(task);
      if (state.dueOffset !== null) {
        const date = document.createElement('span');
        date.className = 'setup-preview-date';
        date.innerHTML = icon('calendar');
        date.append(state.dueOffset === 0 ? copy.today : copy.tomorrow);
        rows.append(date);
      }
    } else {
      addRow();
      addRow();
    }

    if (state.step === 2) {
      const emojiPicker = view.querySelector('[data-emoji-picker]');
      emojiPicker.textContent = state.emoji;
      emojiPicker.setAttribute('aria-label', `${copy.chooseIcon}: ${state.emoji}`);
      const colorPicker = view.querySelector('[data-color-picker]');
      colorPicker.querySelector('span').textContent = copy.colors[colorIndex];
      colorPicker.setAttribute('aria-label', `${copy.color}: ${copy.colors[colorIndex]}`);
      view.querySelectorAll('[data-emoji]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.emoji === state.emoji));
      });
      view.querySelectorAll('[data-color]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.color === state.color));
      });
    }
  }

  function focus() {
    view.querySelector('h3')?.focus({ preventScroll: true });
  }

  function reset() {
    state = makeState();
    render();
  }

  function changeStep(step) {
    state.step = step;
    render();
    focus();
  }

  function chooseEmoji(emoji) {
    if (!isSingleEmoji(emoji)) return;
    state.emoji = emoji;
    view.querySelector('#tobi-setup-emoji').hidePopover();
    view.querySelector('[data-emoji-picker]').focus();
    update();
  }

  view.addEventListener('input', ({ target }) => {
    if (target.name === 'listName') state.name = target.value;
    else if (target.name === 'task') state.task = target.value;
    else if (target.name === 'customEmoji') {
      view.querySelector('[data-use-emoji]').disabled = !isSingleEmoji(target.value.trim());
      return;
    } else return;
    update();
  });
  view.addEventListener('change', ({ target }) => {
    if (target.name === 'preset') {
      state.preset = target.value;
      Object.assign(state, presets[state.preset]);
      view.querySelector('[name=listName]').value = state.name;
    } else if (target.name === 'deadline') state.dueOffset = target.value === 'null' ? null : Number(target.value);
    else return;
    update();
  });
  view.addEventListener('click', ({ target }) => {
    const trigger = target.closest('button');
    if (!trigger) return;
    if ('previous' in trigger.dataset) {
      if (state.step === 1) onFinish({ name: copy.inbox, color: 'indigo', emoji: '', task: '', dueOffset: null });
      else changeStep(state.step - 1);
    } else if (trigger.dataset.emoji) chooseEmoji(trigger.dataset.emoji);
    else if ('useEmoji' in trigger.dataset) chooseEmoji(view.querySelector('[name=customEmoji]').value.trim());
    else if (trigger.dataset.color) {
      state.color = trigger.dataset.color;
      view.querySelector('#tobi-setup-color').hidePopover();
      view.querySelector('[data-color-picker]').focus();
      update();
    }
  });
  view.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.target.name !== 'customEmoji') return;
    event.preventDefault();
    chooseEmoji(event.target.value.trim());
  });
  view.addEventListener('submit', (event) => {
    event.preventDefault();
    if (state.step < 3) {
      if (state.step === 1 || state.name.trim()) changeStep(state.step + 1);
    } else {
      const name = state.name.trim();
      const task = state.task.trim();
      if (name) onFinish({ name, color: state.color, emoji: state.emoji, task, dueOffset: task ? state.dueOffset : null });
    }
  });

  render();
  return { view, reset, focus };
}
