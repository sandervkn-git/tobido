import { demoCopy } from './demo-copy.mjs?v=first-run-186';
import { createOnboarding } from './demo-onboarding.mjs?v=first-run-186';

const root = document.querySelector('#tobi-demo');
const lang = document.documentElement.lang === 'nl' ? 'nl' : 'en';
const copy = demoCopy[lang];
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const e = escape;
const attachmentURL = new URL('./assets/demo-brief.txt', import.meta.url).href;
const symbols = {
  list: 'M4 6h16M4 12h16M4 18h16', board: 'M3 5h5v14H3zM11 5h5v10h-5zM19 5h2v7h-2z',
  today: 'M4 7h16v13H4zM4 10h16M8 4v5m8-5v5M8 14h3m2 0h3m-8 3h3',
  focus: 'M3 5h18l-7 8v5l-4 2v-7z', work: 'M3 8h18v12H3zM8 8V5h8v3M3 13h18',
  personal: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 5 0 0 1 14 0',
  home: 'm3 11 9-7 9 7M6 10v10h12V10', pin: 'm8 4 8 0-1 6 3 3v2H6v-2l3-3-1-6zm4 11v6',
  folder: 'M3 7h7l2 2h9v10H3z', plus: 'M12 5v14m-7-7h14', search: 'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
  menu: 'M4 12h1m6 0h1m6 0h1', check: 'm5 12 4 4 10-10', calendar: 'M4 7h16v13H4zM4 11h16M8 4v5m8-5v5',
  attachment: 'M8 14l6-6a3 3 0 0 1 4 4l-7 7a5 5 0 0 1-7-7l8-8', bell: 'M5 17h14l-2-3V9a5 5 0 1 0-10 0v5l-2 3zm5 3h4',
  users: 'M11 8a3 3 0 1 0-6 0 3 3 0 0 0 6 0zm-9 12a6 6 0 0 1 12 0m3-15a3 3 0 0 1 0 6m-1 4a5 5 0 0 1 6 4',
  close: 'm6 6 12 12M6 18 18 6', sort: 'M4 6h16M4 12h11M4 18h6',
  keyboard: 'M2 6h20v12H2zM5 10h2m2 0h2m2 0h2m2 0h2M6 14h12',
  sortArrows: 'M8 3v18m-4-4 4 4 4-4M16 21V3m-4 4 4-4 4 4',
  tag: 'M3 4h8l10 10-7 7L3 10zM7 8h.1', flag: 'M5 21V4m0 1c5-4 8 4 14 0v10c-6 4-9-4-14 0',
  chevron: 'm6 9 6 6 6-6', back: 'm15 4-8 8 8 8', docs: 'M7 3h7l4 4v13H7zM14 3v5h5M4 17V6',
  sidebar: 'M3 4h18v16H3zM10 4v16', gear: 'm10 3-1 3-3 1-3 3v4l3 3 3 1 1 3h4l1-3 3-1 3-3v-4l-3-3-3-1-1-3zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  up: 'M12 19V5m-6 6 6-6 6 6', link: 'M10 13l4-4m-6 7-2 2a4 4 0 0 1-5-5l4-4a4 4 0 0 1 5 0m4 0 2-2a4 4 0 0 1 6 5l-4 4a4 4 0 0 1-5 0',
  trash: 'M4 6h16M9 6V3h6v3m3 0-1 15H7L6 6m4 4v7m4-7v7',
  move: 'M4 8h16l-4-4m4 4-4 4M20 16H4l4-4m-4 4 4 4',
};
const icon = (name, size = 17) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbols[name] ?? symbols.list}"></path></svg>`;

function localDate(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const number = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${number(date.getMonth() + 1)}-${number(date.getDate())}`;
}

function displayDate(date, time = '') {
  const day = date === localDate() ? copy.today : new Intl.DateTimeFormat(lang, { month: 'short', day: 'numeric' }).format(new Date(`${date}T12:00:00`));
  return time ? `${day}, ${time}` : day;
}

function emptyWorkspace() {
  return {
    active: 'today', view: 'list', sort: 'manual', label: '', due: '', search: '', selecting: false,
    selected: new Set(), showCompleted: false, navOpen: false, searchOpen: false, sidebarHidden: false,
    nextID: 0, lists: [], folders: [], smartLists: [], labels: [], tasks: [], templates: [], permissions: new Map(),
    composer: null,
  };
}

function seed() {
  const base = (index, list, section, extra = {}) => ({
    id: `sample-task-${index + 1}`, list, section, title: copy.tasks[index], notes: '', due: '', time: '', reminder: '', priority: '',
    labels: [], attachment: false, completed: false, ...extra,
  });
  return {
    ...emptyWorkspace(),
    active: 'work', view: matchMedia(phoneLayout).matches ? 'list' : 'board',
    folders: [{ id: 'planning', name: copy.folderName, color: 'blue' }],
    lists: [
      { id: 'work', name: copy.work, color: 'orange', folder: '', pinned: true, sections: [
        { id: 'backlog', name: copy.columns[0], dividers: [1] },
        { id: 'doing', name: copy.columns[1], dividers: [] },
        { id: 'review', name: copy.columns[2], dividers: [] },
        { id: 'work-other', name: copy.other, dividers: [], isDefault: true },
      ] },
      { id: 'personal', name: copy.personal, color: 'purple', folder: 'planning', pinned: false, sections: [{ id: 'personal-tasks', name: copy.defaultSection, dividers: [], isDefault: true }] },
      { id: 'home', name: copy.home, color: 'green', folder: 'planning', pinned: false, sections: [{ id: 'home-tasks', name: copy.defaultSection, dividers: [], isDefault: true }] },
    ],
    labels: [{ id: 'focus', name: 'Focus', color: 'pink' }],
    tasks: [
      base(0, 'work', 'backlog', { labels: ['focus'] }),
      base(1, 'work', 'backlog', { notes: copy.roadmapNote }),
      base(2, 'work', 'doing', { due: localDate(), time: '14:30', priority: 'high', labels: ['focus'], notes: copy.presentationNote }),
      base(3, 'work', 'review', { due: localDate(1) }),
      base(4, 'personal', 'personal-tasks', { due: localDate(), time: '09:15', priority: 'medium', labels: ['focus'], notes: copy.planningNote }),
      base(5, 'personal', 'personal-tasks', { due: localDate(), time: '20:00' }),
      base(6, 'personal', 'personal-tasks', { completed: true }),
      base(7, 'home', 'home-tasks', { due: localDate(1) }),
    ],
  };
}

const phoneLayout = '(max-width: 46rem)';
const workspaces = { first: null, example: null };
let track = 'first';
let state = emptyWorkspace();
let opener;
let dialogMode;
let attachmentSelected;
let draggedID;
let autosaveTimer;
root.innerHTML = `<div class="demo-modes">
  <div class="demo-mode-options" role="group" aria-label="${e(copy.demo)}">
  <button type="button" data-action="demo-mode" data-id="first" aria-pressed="true">${e(copy.firstStart)}</button>
  <button type="button" data-action="demo-mode" data-id="example" aria-pressed="false">${e(copy.exampleWorkspace)}</button></div>
  <button type="button" data-action="reset" class="demo-reset">${e(copy.resetDemo)}</button>
  </div><div class="demo-frame" aria-label="${e(copy.demo)}" hidden></div>
  <div class="demo-extras" hidden></div>
  <div class="sr-only" role="status" aria-live="polite"></div>
  <dialog class="demo-dialog" aria-labelledby="dialog-title"></dialog>`;
const frame = root.querySelector('.demo-frame');
const extras = root.querySelector('.demo-extras');
const dialog = root.querySelector('dialog');
const status = root.querySelector('[role=status]');
const onboarding = createOnboarding({ lang, onFinish: finishOnboarding });
root.insertBefore(onboarding.view, frame);
const listByID = (id) => state.lists.find((list) => list.id === id);
const taskByID = (id) => state.tasks.find((task) => task.id === id);
const labelByID = (id) => state.labels.find((label) => label.id === id);
const activeList = () => listByID(state.active);
const nextID = (type) => `${type}-${++state.nextID}`;
const todayTasks = () => state.tasks.filter((task) => !task.completed && task.due === localDate());
const scheduled = () => state.tasks.filter((task) => !task.completed && task.due >= localDate());
const focusTasks = () => todayTasks().filter((task) => task.labels.includes('focus'));
const listGlyph = (id) => ({ work: 'work', personal: 'personal', home: 'home' }[id] ?? 'list');
const listGlyphHTML = (list, size) => list.emoji ? `<span aria-hidden="true">${e(list.emoji)}</span>` : icon(listGlyph(list.id), size);
const panelTitle = (id) => ({ today: copy.today, scheduled: copy.scheduled, assigned: copy.assigned, completed: copy.completed, smart: copy.smart }[id]);
const smartListByID = (id) => state.smartLists.find((list) => list.id === id);
const projectColors = ['indigo', 'blue', 'cyan', 'mint', 'green', 'yellow', 'orange', 'red', 'pink', 'purple'];
const opt = (value, label, active) => `<option value="${e(value)}"${active === value ? ' selected' : ''}>${e(label)}</option>`;
const dropdown = (items, active) => items.map(([value, name]) => opt(value, name, active)).join('');
const action = (name, label, attributes = '') => `<button type="button" data-action="${name}" ${attributes}>${label}</button>`;
const iconLabel = (name, label) => `${icon(name)}<span>${e(label)}</span>`;

function announce(text) {
  status.textContent = '';
  requestAnimationFrame(() => { status.textContent = text; });
}

function finishOnboarding({name, color, emoji, task, dueOffset}) {
  state = emptyWorkspace();
  workspaces.first = state;
  const list = newList(name, '', null, {color, emoji});
  if (task.trim()) {
    state.tasks.push(makeTask(task, list.id, list.sections[0].id, {
      due: dueOffset === null ? '' : localDate(dueOffset),
    }));
  }
  render();
  frame.querySelector('.demo-list-head h3').focus({preventScroll: true});
}

function switchTrack(next) {
  if (next === track) return;
  closeDialog();
  track = next;
  if (track === 'example') workspaces.example ??= seed();
  state = workspaces[track] ?? emptyWorkspace();
  render();
}

function resetTrack() {
  if (track === 'first') {
    workspaces.first = null;
    state = emptyWorkspace();
    onboarding.reset();
  } else {
    state = seed();
    workspaces.example = state;
  }
  render();
  announce(copy.exampleRestored);
}

function makeTask(title, list, section, extra = {}) {
  return {
    id: nextID('task'), list, section, title: title.trim(), notes: '', due: '', time: '', priority: '',
    reminder: '', labels: [], attachment: false, completed: false, ...extra,
  };
}

function dateMatches(date, filter) {
  switch (filter) {
    case 'today': return date === localDate();
    case 'overdue': return Boolean(date && date < localDate());
    case 'upcoming': return date > localDate();
    case 'none': return !date;
    default: return true;
  }
}

function matchingTasks() {
  const query = state.search.trim().toLocaleLowerCase(lang);
  const rule = smartListByID(state.active)?.rule;
  return state.tasks.filter((task) => {
    if (state.active === 'completed' ? !task.completed : (!state.showCompleted && task.completed)) return false;
    if (activeList() && task.list !== state.active) return false;
    if (state.active === 'today' && task.due !== localDate()) return false;
    if (state.active === 'scheduled' && task.due < localDate()) return false;
    if (state.active === 'assigned') return false;
    if (state.active === 'smart' && (task.due !== localDate() || !task.labels.includes('focus'))) return false;
    if (rule && !matchesSmartRule(task, rule)) return false;
    if (state.label && !task.labels.includes(state.label)) return false;
    if (!dateMatches(task.due, state.due)) return false;
    const searchable = [task.title, task.notes, ...task.labels.map((id) => labelByID(id)?.name)].join(' ');
    return !query || searchable.toLocaleLowerCase(lang).includes(query);
  });
}

function matchesSmartRule(task, {label, date}) {
  return !task.completed && (!label || task.labels.includes(label)) && dateMatches(task.due, date);
}

function sortedTasks(tasks) {
  const priorities = { high: 3, medium: 2, low: 1, '': 0 };
  return tasks.slice().sort((first, second) => {
    switch (state.sort) {
      case 'priority': return priorities[second.priority] - priorities[first.priority];
      case 'date': return (first.due || '9999').localeCompare(second.due || '9999');
      case 'title': return first.title.localeCompare(second.title, lang);
      case 'label': return (labelByID(first.labels[0])?.name ?? '\uffff').localeCompare(labelByID(second.labels[0])?.name ?? '\uffff', lang);
      default: return 0;
    }
  });
}

function navItem(id, name, glyph, color, count, tile = false, emoji = '') {
  const image = emoji ? `<span aria-hidden="true">${e(emoji)}</span>`
    : glyph === 'personal' ? '<span aria-hidden="true">🌿</span>' : icon(glyph, 15);
  return action('navigate', `<span class="nav-glyph tone-${color}">${image}</span><span class="nav-name">${e(name)}</span><span class="nav-count">${count}</span>`,
    `class="demo-nav-item tone-${color}${tile ? ' nav-tile' : ''}" data-id="${e(id)}" aria-current="${state.active === id ? 'true' : 'false'}"`);
}

function labelChip(label) {
  return `<span class="task-label label-${label.color}">${icon('tag', 12)} ${e(label.name)}</span>`;
}

function taskRow(task, showList = false, selecting = state.selecting) {
  const label = `${selecting ? copy.selectTask : task.completed ? copy.reopen : copy.complete} ${task.title}`;
  const selected = state.selected.has(task.id);
  const marked = selecting ? selected : task.completed;
  const overdue = task.due && !task.completed && (task.due < localDate() ||
    (task.due === localDate() && task.time && new Date(`${task.due}T${task.time}`) < new Date()));
  const muted = (glyph) => showList ? '' : `<span class="task-meta-icon">${icon(glyph, 13)}</span>`;
  const meta = [
    task.due ? `<span class="task-date${overdue ? ' overdue' : ''}">${icon('calendar', 13)} ${e(displayDate(task.due, task.time))}</span>` : muted('calendar'),
    task.priority ? `<span class="task-priority priority-${task.priority}">${icon('flag', 12)} ${e(copy[task.priority])}</span>` : muted('flag'),
    ...task.labels.map(labelByID).filter(Boolean).map(labelChip),
    !task.labels.length && muted('tag'),
    task.attachment && `<span class="task-meta-icon" title="${e(copy.attachments)}">${icon('attachment', 14)}</span>`,
    task.reminder && `<span class="task-meta-icon" title="${e(copy.reminder)}">${icon('bell', 14)}</span>`,
    showList && `<span class="task-list-name">${e(listByID(task.list)?.name)}</span>`,
  ].filter(Boolean);
  const chips = !showList && !selecting ? [
    taskChip(task, 'date', copy.date, task.due ? meta[0] : muted('calendar'), task.due && displayDate(task.due, task.time)),
    taskChip(task, 'priority', copy.priority, task.priority ? `<span class="task-priority priority-${task.priority}">${icon('flag',12)} ${e(copy[task.priority])}</span>` : muted('flag'), copy[task.priority]),
    taskChip(task, 'labels', copy.labels, task.labels.length ? task.labels.map(labelByID).filter(Boolean).map(labelChip).join('') : muted('tag'),
      task.labels.map((id) => labelByID(id)?.name).filter(Boolean).join(' ')),
    taskChip(task, 'move-task', copy.moveTask, muted('move')),
  ].join('') : meta.join('');
  const notes = task.notes.split('\n')[0].replace(/\*+/g, '');
  const draggable = !showList && !state.selecting && state.sort === 'manual' && !state.search && !state.label && !state.due;
  return `<li class="task-item${task.completed ? ' completed' : ''}${selected ? ' selected' : ''}" data-task-id="${e(task.id)}"${draggable ? ' draggable="true"' : ''}>
    ${action('toggle-task', marked ? icon('check', 12) : '', `class="task-check" data-id="${e(task.id)}" aria-label="${e(label)}" aria-pressed="${marked}"`)}
    <div class="task-card-content">${action('task', `<span class="task-title">${e(task.title)}</span>${notes ? `<span class="task-notes">${e(notes)}</span>` : ''}`,
      `data-id="${e(task.id)}" class="task-open" aria-description="${e(copy.edit)}"`)}
      ${chips ? `<div class="task-meta">${chips}</div>` : ''}</div>
  </li>`;
}

function taskChip(task, property, label, content, visible) {
  const name = [visible, label, task.title].filter(Boolean).join(' — ');
  return action('task-chip', content, `class="task-card-chip" data-id="${e(task.id)}" data-property="${property}" aria-label="${e(name)}"`);
}

function taskChipEditor(task, property, trigger) {
  if (property === 'move-task') {
    modal(copy.moveTask, { type: 'move', taskID: task.id }, listFields(listByID(task.list), task.section) + submit(copy.moveAction), trigger);
    return;
  }
  const fields = {
    date: () => field(copy.dateField, input('due', task.due, 'type="date" autofocus')),
    priority: () => field(copy.priority, `<select name="priority" autofocus>${dropdown([['',copy.noPriority], ['low',copy.low], ['medium',copy.medium], ['high',copy.high]], task.priority)}</select>`),
    labels: () => `<fieldset class="dialog-labels"><legend>${e(copy.labels)}</legend><div>
      ${state.labels.map((label) => `<label><input name="labels" type="checkbox" value="${e(label.id)}"${task.labels.includes(label.id) ? ' checked' : ''}>${labelChip(label)}</label>`).join('')}
      </div>${field(copy.newLabel, input('newLabel', '', 'maxlength="32" autofocus'))}</fieldset>`,
  };
  const title = { date: copy.dateField, priority: copy.priority, labels: copy.labels }[property];
  modal(title, { type: 'task-chip', property, taskID: task.id }, fields[property]() + submit(), trigger);
}

function inlineComposer(section) {
  if (state.composer !== section) {
    return action('inline-add', iconLabel('plus', copy.addTask), `class="section-add" data-id="${e(section)}"`);
  }
  return `<form class="inline-composer" data-compose="${e(section)}">
    <div class="composer-entry">
    <label class="sr-only" for="inline-task-title">${e(copy.task)}</label>
    <input id="inline-task-title" name="title" type="text" maxlength="160" placeholder="${e(copy.addTask)}" autocomplete="off">
    <button type="submit" class="demo-primary" aria-label="${e(copy.addTask)}">${icon('up', 17)}</button>
    ${action('cancel-inline', icon('close', 16), `data-id="${e(section)}" aria-label="${e(copy.cancel)}"`)}</div>
    <div class="composer-meta">
    ${composerChoice('calendar', copy.date, 'due', [['', copy.noDateField], [localDate(), copy.today], [localDate(1), copy.tomorrow]])}
    ${composerChoice('flag', copy.priority, 'priority', [['', copy.noPriority], ['low', copy.low], ['medium', copy.medium], ['high', copy.high]])}
    ${composerChoice('tag', copy.alphabetical, 'label', [['', copy.noLabel], ...state.labels.map(({id,name}) => [id, name])])}</div>
  </form>`;
}

function composerChoice(glyph, label, name, options) {
  return `<details class="action-menu composer-choice"><summary>${icon(glyph, 13)} <span>${e(label)}</span></summary>
    <div><label class="dialog-field"><span>${e(label)}</span><select name="${name}" data-composer-label="${e(label)}">${dropdown(options)}</select></label></div>
  </details>`;
}

function taskGroup(section, tasks, grouped, showHeading = true) {
  const board = state.view === 'board' && grouped;
  const inSection = sortedTasks(grouped ? tasks.filter((task) => task.section === section.id) : tasks);
  const dividers = grouped && state.sort === 'manual' && !state.search && !state.label && !state.due
    ? section.dividers.map((position) => Math.min(position, inSection.length)) : [];
  const rows = [];
  for (let index = 0; index <= inSection.length; index += 1) {
    rows.push(...dividers.filter((position) => position === index).map(() => '<li class="task-divider" aria-hidden="true"></li>'));
    if (index < inSection.length) rows.push(taskRow(inSection[index], !grouped));
  }
  const count = board
    ? `${inSection.length} ${inSection.length === 1 ? copy.oneTask : copy.manyTasks}`
    : String(inSection.length);
  const sectionName = showHeading ? `aria-labelledby="section-${e(section.id)}"` : `aria-label="${e(copy.allTasks)}"`;
  return `<section class="task-group" ${sectionName}${grouped ? ` data-section="${e(section.id)}"` : ''}>
    ${showHeading ? `<div class="group-heading"><h4 id="section-${e(section.id)}"><span class="group-name">${e(section.name)}</span> <span class="section-count">${e(count)}</span></h4>
    ${grouped ? `<details class="action-menu section-menu"><summary aria-label="${e(`${copy.section} — ${section.name}`)}">${icon('menu')}</summary><div>
      ${action('inline-add', iconLabel('plus', copy.addTask), `data-id="${e(section.id)}"`)}
      ${action('add-divider', e(copy.divider), `data-id="${e(section.id)}"`)}
    </div></details>` : ''}</div>` : ''}
    ${rows.length ? `<ul class="task-rows">${rows.join('')}</ul>` : `<p class="empty-tasks">${icon('list', 15)} ${e(state.label || state.due || state.search ? copy.nothingFilter : copy.nothing)}</p>`}
    ${board || (grouped && state.composer === section.id && !section.isDefault) ? inlineComposer(section.id) : ''}
  </section>`;
}

function sidebar() {
  const count = (id) => state.tasks.filter((task) => task.list === id && !task.completed).length;
  const row = (item, tile = false) => navItem(item.id, item.name, listGlyph(item.id), item.color, count(item.id), tile, item.emoji);
  const folders = state.folders.map((folder) => {
    const items = state.lists.filter((item) => item.folder === folder.id && !item.pinned);
    return `<details class="demo-folder" open><summary data-folder-id="${e(folder.id)}"><span class="folder-chevron">${icon('chevron', 13)}</span><span class="nav-glyph tone-${folder.color}">${icon('folder', 15)}</span><span class="nav-name">${e(folder.name)}</span><span class="nav-count">${items.reduce((sum, item) => sum + count(item.id), 0)}</span></summary>
      ${items.map((item) => row(item)).join('')}</details>`;
  }).join('');
  return `<aside class="demo-sidebar" id="demo-list-navigation">
    <div class="sidebar-toolbar">
      <span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <div class="glass-bar">
        ${action('new-list', icon('plus'), `aria-label="${e(copy.newList)}" class="glass-button"`)}
        ${action('templates', icon('docs'), `aria-label="${e(copy.templates)}" class="glass-button template-nav"`)}
      </div>
      ${action('sidebar', icon('sidebar'), `aria-label="${e(copy.navigation)}" class="glass-button desktop-sidebar-toggle" aria-pressed="${!state.sidebarHidden}"`)}
    </div>
    <nav aria-label="${e(copy.lists)}">
      <div class="pinned-grid">
        ${navItem('today', copy.today, 'today', 'orange', todayTasks().length, true)}
        ${navItem('scheduled', copy.scheduled, 'calendar', 'blue', scheduled().length, true)}
        ${navItem('assigned', copy.assigned, 'users', 'violet', 0, true)}
        ${navItem('completed', copy.completed, 'check', 'green', state.tasks.filter((task) => task.completed).length, true)}
        ${state.lists.filter((item) => item.pinned).map((item) => row(item, true)).join('')}
        ${track === 'example' ? navItem('smart', copy.smart, 'focus', 'pink', focusTasks().length, true) : ''}
      </div>
      <div class="sidebar-lists">
        ${state.lists.filter((item) => !item.folder && !item.pinned).map((item) => row(item)).join('')}
        ${state.smartLists.map((item) => navItem(item.id, item.name, 'focus', item.color,
          state.tasks.filter((task) => matchesSmartRule(task, item.rule)).length, false, item.emoji)).join('')}
        ${folders}
      </div>
    </nav>
    ${state.labels.length ? `<div class="sidebar-labels"><p>${e(copy.labels)}</p><div>
      ${state.labels.map((label) => action('sidebar-label', e(label.name), `class="sidebar-chip label-${label.color}" data-id="${e(label.id)}" aria-pressed="${state.label === label.id}"`)).join('')}
    </div></div>` : ''}
  </aside>`;
}

function listMenu(list) {
  return `<details class="action-menu list-menu"><summary aria-label="${e(copy.more)}">${icon('gear')}</summary><div>
    <details class="project-view-menu"><summary>${iconLabel('board', copy.viewMenu)} ${icon('chevron', 12)}</summary><div class="view-switch" role="group" aria-label="${e(copy.mode)}">
      ${action('list-view', iconLabel('list', copy.list), `aria-pressed="${state.view === 'list'}"`)}
      ${action('board-view', iconLabel('board', copy.board), `aria-pressed="${state.view === 'board'}"`)}
    </div></details>
    ${action('new-section', e(copy.newSection))}
    ${action('add-divider', e(copy.divider), `data-id="${e(defaultFor(list).id)}"`)}
    ${action('completed', e(state.showCompleted ? copy.hideCompleted : copy.showCompleted))}
    ${action('share', e(copy.share))}
    ${action('save-template', e(copy.template))}
    ${action('edit-list', e(copy.editList))}
    ${track === 'example' ? action('pin', e(list.pinned ? copy.unpin : copy.pin)) + action('folder', e(copy.moveFolder)) : ''}
  </div></details>`;
}

function filters(count) {
  return `<details class="action-menu filter-menu">
    <summary aria-label="${e(copy.filter)}">${icon('sort', 15)} ${icon('chevron', 12)}${count ? `<span aria-label="${e(`${count} ${copy.filterCount}`)}">${count}</span>` : ''}</summary>
    <div><label>${e(copy.labels)}<select data-change="label">${dropdown([['', copy.allLabels], ...state.labels.map(({ id, name }) => [id, name])], state.label)}</select></label>
    <label>${e(copy.date)}<select data-change="due">${dropdown([['', copy.allDates], ['today', copy.dueToday], ['upcoming', copy.upcoming], ['overdue', copy.overdue], ['none', copy.noDate]], state.due)}</select></label>
    ${action('clear-filters', e(copy.clearFilters))}</div>
  </details>`;
}

function render() {
  const isOnboarding = track === 'first' && !workspaces.first;
  onboarding.view.hidden = !isOnboarding;
  frame.hidden = isOnboarding;
  extras.hidden = track !== 'example';
  root.querySelectorAll('[data-action=demo-mode]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.id === track));
  });
  if (isOnboarding) return;
  const list = activeList();
  const taskList = matchingTasks();
  const smartList = smartListByID(state.active);
  const title = list?.name ?? smartList?.name ?? panelTitle(state.active);
  const tone = list?.color ?? smartList?.color ?? ({ today: 'orange', scheduled: 'blue', completed: 'green', smart: 'pink' }[state.active] ?? 'violet');
  const count = Number(Boolean(state.label)) + Number(Boolean(state.due));
  const previousScroll = frame.querySelector('.board-groups')?.scrollLeft ?? 0;
  const board = list && state.view === 'board';
  const defaultSection = list && defaultFor(list);
  const content = list
    ? list.sections.filter((section) => (section.id !== 'work-other' && !section.isDefault) || board ||
        list.sections.length === 1 || taskList.some((task) => task.section === section.id))
      .map((section) => taskGroup(section, taskList, true, board || list.sections.length !== 1 || !section.isDefault)).join('')
    : taskGroup({ id: 'all', name: copy.allTasks }, taskList, false, false);
  frame.dataset.workspace = track;
  frame.classList.toggle('sidebar-hidden', state.sidebarHidden);
  frame.classList.toggle('show-sidebar', state.navOpen);
  frame.classList.toggle('search-open', state.searchOpen);
  frame.innerHTML = `
    <div class="demo-body">
      ${sidebar()}
      <div class="demo-main tone-${tone}${board ? ' board-workspace' : ' list-workspace'}">
        <div class="workspace-toolbar">
          ${action('nav', icon('back'), `aria-label="${e(copy.navigation)}" class="glass-button demo-mobile-nav" aria-expanded="${state.navOpen}"`)}
          ${state.sidebarHidden ? action('sidebar', icon('sidebar'), `aria-label="${e(copy.navigation)}" class="glass-button desktop-sidebar-toggle" aria-pressed="false"`) : ''}
          <div class="glass-bar detail-controls">
            ${action('select', icon('list'), `aria-label="${e(state.selecting ? copy.doneSelecting : copy.select)}" class="glass-button demo-select" aria-pressed="${state.selecting}"`)}
            ${action('search', icon('search'), `aria-label="${e(copy.search)}" class="glass-button mobile-search-button" aria-expanded="${state.searchOpen}"`)}
            ${action('add', icon('plus'), `aria-label="${e(copy.addTask)}" class="glass-button"`)}
            <label class="sort-field">${icon('sortArrows')}<span class="sr-only">${e(copy.sort)}</span><select data-change="sort">${dropdown([['manual', copy.manual], ['priority', copy.priority], ['date', copy.date], ['title', copy.title], ['label', copy.alphabetical]], state.sort)}</select></label>
            ${list ? listMenu(list) : ''}
          </div>
          <label class="demo-search">${icon('search', 16)}<span class="sr-only">${e(copy.filterSearch)}</span><input type="search" data-input="search" value="${e(state.search)}" placeholder="${e(copy.search)}"></label>
        </div>
        <div class="workspace-content">
        <div class="demo-list-head"><div class="demo-list-name"><span class="list-glyph tone-${tone}">${list ? listGlyphHTML(list, 24) : icon(state.active === 'smart' ? 'focus' : 'today', 24)}</span><h3 tabindex="-1">${e(title)}</h3>${state.labels.length || count ? filters(count) : ''}</div>
          <div class="list-total">${list ? action('share', icon('users', 18), `class="glass-button header-share" aria-label="${e(copy.share)}"`) : ''}<span>${taskList.length}</span></div>
        </div>
        ${state.label || state.due ? `<div class="active-filters">
          ${state.label ? action('clear-label', `${e(labelByID(state.label)?.name)} ${icon('close', 12)}`, 'class="filter-chip"') : ''}
          ${state.due ? action('clear-due', `${e({ today: copy.dueToday, upcoming: copy.upcoming, overdue: copy.overdue, none: copy.noDate }[state.due])} ${icon('close', 12)}`, 'class="filter-chip"') : ''}
        </div>` : ''}
        ${state.selected.size ? `<div class="bulk-bar"><span>${state.selected.size} ${e(copy.selected)}</span>${action('move', e(copy.move), 'class="demo-primary"')}</div>` : ''}
        <div class="task-groups${board ? ' board-groups' : ''}">${content}</div>
        ${defaultSection && !board ? `<div class="list-composer">${inlineComposer(defaultSection.id)}</div>` : ''}
        </div>
      </div>
    </div>`;
  extras.innerHTML = `<div class="demo-statusbar"><span class="demo-shortcuts" aria-label="${e(copy.shortcuts)}">
      ${action('quick-add', `${icon('plus', 15)} <span>${e(copy.add)}</span> <kbd>${e(copy.addKey)}</kbd>`, 'aria-keyshortcuts="Alt+Shift+A"')}
      ${action('quick-view', `${icon('today', 15)} <span>${e(copy.view)}</span> <kbd>${e(copy.viewKey)}</kbd>`, 'aria-keyshortcuts="Alt+Shift+V"')}</span>
      <span class="demo-shortcut-note">${e(copy.quickOptIn)}</span></div>`;
  const boardView = frame.querySelector('.board-groups');
  if (boardView) boardView.scrollLeft = previousScroll;
}

function rerender(trigger, fallback = '[data-action=quick-view]') {
  const { action: name, id, property } = trigger?.dataset ?? {};
  render();
  if (!name) return;
  const selector = `[data-action="${CSS.escape(name)}"]${id ? `[data-id="${CSS.escape(id)}"]` : ''}${property ? `[data-property="${CSS.escape(property)}"]` : ''}`;
  const replacement = root.querySelector(selector);
  const summary = (replacement?.closest('.list-menu:not([open])') ?? replacement?.closest('details:not([open])'))?.querySelector('summary');
  const target = summary ?? replacement;
  const defaultTarget = root.querySelector(fallback);
  const next = target?.getClientRects().length ? target
    : defaultTarget?.getClientRects().length ? defaultTarget : frame.querySelector('.demo-list-head h3');
  next?.focus({ preventScroll: true });
}

function notesHTML(text) {
  const format = (line) => e(line).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
  const blocks = text.split(/\n\s*\n/).map((block) => {
    const lines = block.split('\n').filter(Boolean);
    if (!lines.length) return '';
    if (lines.every((line) => /^[-*] /.test(line))) return `<ul>${lines.map((line) => `<li>${format(line.slice(2))}</li>`).join('')}</ul>`;
    return `<p>${lines.map(format).join('<br>')}</p>`;
  });
  return blocks.join('');
}

function modal(title, mode, body, trigger, form = true) {
  clearTimeout(autosaveTimer);
  dialogMode = mode;
  opener = trigger;
  dialog.dataset.mode = mode.type;
  const taskForm = mode.type === 'task';
  const heading = taskForm
    ? `<div class="dialog-project"><span class="list-glyph tone-${mode.list.color}">${listGlyphHTML(mode.list, 21)}</span><div><b>${e(mode.list.name)}</b><h4 id="dialog-title">${e(title)}</h4></div></div>`
    : `<h4 id="dialog-title"${mode.toolbar ? ' class="sr-only"' : ''}>${mode.type === 'quick-add' ? `<span class="quick-glyph">${icon('plus')}</span>` : ''}${e(title)}</h4>`;
  const dismiss = taskForm
    ? `${!mode.taskID ? action('close', icon('close'), `class="icon-button" aria-label="${e(copy.cancel)}"`) : ''}<button class="demo-primary editor-confirm" type="submit" form="demo-editor-form" aria-label="${e(mode.taskID ? copy.done : copy.addTask)}">${icon('check', 22)}</button>`
    : action('close', icon('close'), `class="icon-button" aria-label="${e(copy.close)}"`);
  dialog.innerHTML = `<header class="dialog-heading">${heading}${mode.toolbar ?? ''}${dismiss}</header>
    ${form ? `<form class="dialog-form" id="demo-editor-form">${body}</form>` : `<div class="dialog-form">${body}</div>`}`;
  if (!dialog.open) dialog.showModal();
  (dialog.querySelector('[autofocus]') ?? dialog.querySelector('button'))?.focus();
}

const field = (label, content, extraClass = '') => `<label class="dialog-field ${extraClass}"><span>${e(label)}</span>${content}</label>`;
const input = (name, value = '', attributes = '') => `<input name="${name}" value="${e(value)}" ${attributes}>`;
const submit = (label = copy.save) => `<footer class="dialog-footer">${action('close', e(copy.cancel), 'class="demo-quiet"')}<button class="demo-primary" type="submit">${e(label)}</button></footer>`;

function sectionOptions(list, section) {
  return dropdown(list.sections.map(({ id, name }) => [id, name]), section);
}

function listFields(list, section, showSection = true) {
  return `<div class="dialog-fields-pair">${field(copy.detailList, `<select name="list" data-dialog-change="list">
    ${dropdown(state.lists.map(({ id, name }) => [id, name]), list.id)}</select>`)}
    ${showSection ? field(copy.section, `<select name="section">${sectionOptions(list, section)}</select>`) : input('section', section, 'type="hidden"')}</div>`;
}

function taskEditor(task, trigger, section, destination) {
  const list = listByID(task?.list) ?? destination ?? activeList() ?? state.lists[0];
  attachmentSelected = Boolean(task?.attachment);
  const title = task ? copy.details : copy.addTask;
  const due = task ? task.due : state.active === 'today' ? localDate() : '';
  const subtasks = structuredClone(task?.subtasks ?? []);
  const noteTools = `<div class="format-tools" role="group" aria-label="${e(copy.notes)}">
    ${action('format', '<b>B</b>', `data-id="bold" aria-label="${e(copy.formatBold)}"`)}
    ${action('format', '<i>I</i>', `data-id="italic" aria-label="${e(copy.formatItalic)}"`)}
    ${action('format', icon('list'), `data-id="list" aria-label="${e(copy.formatList)}"`)}
  </div>`;
  modal(title, { type: 'task', taskID: task?.id, list, subtasks }, `
    <div class="editor-grid"><div class="editor-main">
    <div class="editor-title">${task ? editorCompletion(task) : '<span class="editor-circle" aria-hidden="true"></span>'}${field(copy.task, input('title', task?.title, 'required maxlength="160" autofocus'), 'editor-title-field')}</div>
    <div class="editor-notes"><b>${icon('list', 16)} ${e(copy.notes)}</b>${noteTools}
    ${field(copy.notes, `<textarea name="notes" rows="5" maxlength="2400" placeholder="${e(copy.addNotes)}">${e(task?.notes)}</textarea>`, 'notes-input')}</div>
    <details class="notes-preview"><summary>${e(copy.preview)}</summary><div>${notesHTML(task?.notes ?? '')}</div></details>
    <div class="editor-subtasks"><b>${icon('list', 15)} ${e(copy.subtasks)}</b><div data-slot="subtasks">${subtaskRows(subtasks)}</div>
      <div class="subtask-entry">${icon('plus', 15)}<label class="sr-only" for="demo-subtask">${e(copy.newSubtask)}</label>
      ${input('subtaskTitle', '', `id="demo-subtask" maxlength="120" placeholder="${e(copy.newSubtask)}"`)}
      ${action('add-subtask', e(copy.addSubtask))}</div></div>
    ${field(copy.link, input('link', task?.link, `type="text" inputmode="url" maxlength="500" placeholder="${e(copy.addLink)}"`))}
    <div class="editor-attachments"><b>${icon('attachment', 14)} ${e(copy.attachments)}</b>
    <div class="attachment-field" data-slot="attachment">${attachmentField()}</div></div></div>
    <div class="editor-settings">${listFields(list, task?.section ?? section ?? defaultFor(list).id, false)}
    ${field(copy.dateField, input('due', due, 'type="date"'))}
    <div class="reminder-field"${due ? '' : ' hidden'}>${field(copy.reminder, `<select name="reminder"${due ? '' : ' disabled'}>${dropdown([['', copy.noReminder], ['atTime', copy.atTime], ['hourBefore', copy.hourBefore], ['dayBefore', copy.dayBefore]], task?.reminder)}</select>`)}</div>
    ${field(copy.priority, `<select name="priority">${dropdown([['', copy.noPriority], ['low', copy.low], ['medium', copy.medium], ['high', copy.high]], task?.priority)}</select>`)}
    <fieldset class="dialog-labels"><legend>${e(copy.labels)}</legend><div>${state.labels.map((label) => `<label><input name="labels" type="checkbox" value="${e(label.id)}"${task?.labels.includes(label.id) ? ' checked' : ''}>${labelChip(label)}</label>`).join('')}</div>
    ${field(copy.newLabel, input('newLabel', '', 'maxlength="32"'))}</fieldset></div></div>
    ${task ? `<div class="editor-delete">${action('delete-task', icon('trash', 14), `aria-label="${e(copy.deleteTask)}"`)}</div>` : ''}`, trigger);
}

function editorCompletion(task) {
  return action('editor-completion', task.completed ? icon('check', 12) : '', `class="editor-circle editor-toggle" aria-pressed="${task.completed}" aria-label="${e(task.completed ? copy.reopen : copy.complete)}"`);
}

function subtaskRows(subtasks) {
  return subtasks.map(({title, done}, index) => `<label class="editor-subtask"><input type="checkbox" name="subtaskDone" data-index="${index}"${done ? ' checked' : ''}> ${e(title)}</label>`).join('');
}

function attachmentField() {
  if (!attachmentSelected) return action('attach', iconLabel('attachment', copy.addAttachment), 'class="demo-quiet"');
  return `<a href="${e(attachmentURL)}" target="_blank" rel="noopener">${icon('attachment')} ${e(copy.attachment)}</a>
    ${action('detach', icon('close'), `class="icon-button" aria-label="${e(copy.removeAttachment)}"`)}`;
}

function quickAdd(trigger) {
  const list = listByID(state.quickList) ?? activeList() ?? state.lists[0];
  attachmentSelected = false;
  modal(copy.add, { type: 'quick-add' }, `
    ${field(copy.task, input('title', '', `required maxlength="160" placeholder="${e(copy.quickTitle)}" autofocus`), 'quick-title-field')}
    ${field(copy.notes, '<textarea name="notes" rows="2" maxlength="2400"></textarea>')}
    <div class="quick-add-fields">
      ${field(copy.detailList, `<select name="list">${dropdown(state.lists.map(({ id, name }) => [id, name]), list.id)}</select>`)}
      ${field(copy.date, input('due', '', 'type="date"'))}
      ${field(copy.priority, `<select name="priority">${dropdown([['', copy.noPriority], ['low', copy.low], ['medium', copy.medium], ['high', copy.high]])}</select>`)}
    </div><footer class="dialog-footer quick-add-footer">${action('close', e(copy.cancel), 'class="demo-quiet"')}
    <button class="demo-quiet" name="quickSubmit" value="close" type="submit">${e(copy.addAndClose)}</button>
    <button class="demo-primary" name="quickSubmit" value="next" type="submit">${e(copy.addNext)}</button></footer>`, trigger);
}

function quickMatches(filter, search) {
  const list = listByID(filter);
  const tasks = list ? state.tasks.filter((task) => task.list === list.id && !task.completed)
    : filter === 'scheduled' ? scheduled() : todayTasks();
  return tasks.filter((task) => {
    const terms = [task.title, task.notes, copy[task.priority], ...task.labels.map((id) => labelByID(id)?.name)];
    return terms.join(' ').toLocaleLowerCase(lang).includes(search.trim().toLocaleLowerCase(lang));
  });
}

function quickResults(filter, search) {
  const tasks = quickMatches(filter, search);
  if (!tasks.length) return `<p class="empty-tasks">${e(search ? copy.nothingFilter : copy.nothing)}</p>`;
  const groups = filter === 'today' && !search ? [
    [copy.morning, tasks.filter((task) => task.time < '12:00')],
    [copy.afternoon, tasks.filter((task) => task.time >= '12:00' && task.time < '18:00')],
    [copy.evening, tasks.filter((task) => task.time >= '18:00')],
  ] : [[listByID(filter)?.name ?? panelTitle(filter), tasks]];
  return groups.filter(([, items]) => items.length).map(([name, items]) =>
    `<div class="quick-group"><h5>${e(name)} <span>${items.length}</span></h5><ul class="task-rows quick-rows">${items.map((task) => taskRow(task, true, false)).join('')}</ul></div>`).join('');
}

function quickView(trigger, filter = 'today', search = '') {
  const toolbar = `<div class="quick-view-tools">
    <label class="quick-search">${icon('search')}<span class="sr-only">${e(copy.taskSearch)}</span>${input('quickSearch', search, `placeholder="${e(copy.taskSearch)}" autofocus`)}</label>
    ${field(copy.detailList, `<select name="quickFilter">${dropdown([['today', copy.today], ['scheduled', copy.scheduled], ...state.lists.map(({ id, name }) => [id, name])], filter)}</select>`)}
  </div>`;
  modal(copy.view, { type: 'view', toolbar }, `<div class="quick-results">${quickResults(filter, search)}</div>
    <div class="quick-footer"><span>${e(copy.view)}</span>${action('quick-add', iconLabel('plus', copy.add), 'class="demo-quiet"')}</div>`, trigger, false);
}

function defaultFor(list) {
  return list.sections.find((section) => section.isDefault) ?? list.sections[0];
}

function newList(name, folder, template, appearance = {}) {
  const id = nextID('list');
  const sections = template?.sections.map((section) => ({ ...section, id: nextID('section'), dividers: [...section.dividers] }))
    ?? [{ id: nextID('section'), name: copy.other, dividers: [], isDefault: true }];
  const list = { id, name, folder, pinned: false, sections, color: 'indigo', emoji: '', ...appearance };
  state.lists.push(list);
  if (template) {
    const sectionID = new Map(template.sections.map((section, index) => [section.id, sections[index].id]));
    state.tasks.push(...template.tasks.map((task) => ({
      ...task, id: nextID('task'), list: id, section: sectionID.get(task.section), labels: [...task.labels], completed: false,
      due: '', time: '', reminder: '', subtasks: task.subtasks?.map((subtask) => ({...subtask, done: false})),
    })));
  }
  navigate(id);
  return list;
}

function navigate(id) {
  if (state.active !== id) {
    state.view = listByID(id)?.view ?? (id === 'work' && !matchMedia(phoneLayout).matches ? 'board' : 'list');
  }
  Object.assign(state, { active: id, selecting: false, showCompleted: false, navOpen: false, label: '', due: '', search: '', searchOpen: false, composer: null });
  state.selected.clear();
}

function taskFromForm(data, task, registerLabel = true) {
  const labels = taskLabelsFromForm(data, registerLabel);
  return {
    id: task?.id ?? nextID('task'), completed: task?.completed ?? false, list: data.get('list'), section: data.get('section'),
    title: data.get('title').trim(), notes: data.get('notes').trim(), due: data.get('due'), priority: data.get('priority'),
    time: task?.due === data.get('due') ? task?.time ?? '' : '', reminder: data.get('reminder') ?? '', labels, attachment: attachmentSelected,
    link: data.get('link')?.trim() ?? '', subtasks: structuredClone(dialogMode.subtasks ?? []),
  };
}

function taskLabelsFromForm(data, registerLabel = true) {
  const labels = data.getAll('labels');
  const newLabel = registerLabel && data.get('newLabel')?.trim();
  if (newLabel) {
    let label = state.labels.find(({ name }) => name.toLocaleLowerCase(lang) === newLabel.toLocaleLowerCase(lang));
    if (!label) {
      label = { id: nextID('label'), name: newLabel, color: 'green' };
      state.labels.push(label);
    }
    if (!labels.includes(label.id)) labels.push(label.id);
  }
  return labels;
}

function submitDialog(event) {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const list = activeList();
  const inputName = form.elements.title;
  if (inputName && !inputName.value.trim()) {
    inputName.value = '';
    inputName.reportValidity();
    return;
  }
  let feedback;
  clearTimeout(autosaveTimer);
  switch (dialogMode.type) {
    case 'quick-add': {
      const task = taskFromForm(data);
      const list = listByID(task.list);
      state.quickList = task.list;
      task.section = defaultFor(list).id;
      state.tasks.push(task);
      feedback = copy.taskAdded;
      if (event.submitter?.value === 'next') {
        form.reset();
        form.elements.list.value = list.id;
        form.elements.title.focus({ preventScroll: true });
        render();
        announce(feedback);
        return;
      }
      break;
    }
    case 'task': {
      const current = taskByID(dialogMode.taskID);
      const task = taskFromForm(data, current);
      if (current) Object.assign(current, task);
      else state.tasks.push(task);
      feedback = current ? copy.taskSaved : copy.taskAdded;
      if (!current && task.list !== state.active && state.active !== 'today') navigate(task.list);
      break;
    }
    case 'task-chip': {
      const task = taskByID(dialogMode.taskID);
      if (dialogMode.property === 'date') {
        const due = data.get('due');
        if (due !== task.due) Object.assign(task, {due, time: '', reminder: ''});
      } else if (dialogMode.property === 'priority') task.priority = data.get('priority');
      else task.labels = taskLabelsFromForm(data);
      feedback = copy.taskSaved;
      break;
    }
    case 'move':
      for (const id of (dialogMode.taskID ? [dialogMode.taskID] : state.selected)) {
        const task = taskByID(id);
        Object.assign(task, { list: data.get('list'), section: data.get('section') });
      }
      state.selected.clear();
      state.selecting = false;
      feedback = copy.tasksMoved;
      break;
    case 'section':
      list.sections.splice(list.sections.indexOf(defaultFor(list)), 0, { id: nextID('section'), name: data.get('title').trim(), dividers: [] });
      feedback = copy.sectionAdded;
      break;
    case 'folder':
      listByID(dialogMode.projectID).folder = data.get('folder');
      feedback = copy.folderSaved;
      break;
    case 'new-list':
      writeProject(data);
      feedback = copy.listAdded;
      break;
    case 'edit-list':
      Object.assign(listByID(dialogMode.projectID), projectAppearance(data));
      feedback = copy.taskSaved;
      break;
    case 'share':
      state.permissions.set(list.id, [data.get('noor'), data.get('sam')]);
      feedback = copy.shareSaved;
      break;
    default: return;
  }
  dialog.close();
  rerender(opener);
  announce(feedback);
}

dialog.addEventListener('submit', submitDialog);
function closeDialog() {
  if (!dialog.open) return;
  clearTimeout(autosaveTimer);
  const editing = dialogMode.type === 'task' && dialogMode.taskID;
  if (editing) {
    const form = dialog.querySelector('form');
    if (!form.elements.title.value.trim()) {
      form.elements.title.value = '';
      form.reportValidity();
      return;
    }
    saveCurrentTask(true);
  }
  dialog.close();
  if (editing || dialogMode.type === 'quick-add') rerender(opener);
  else if (opener?.isConnected) opener.focus({ preventScroll: true });
}

function saveCurrentTask(registerLabel = false) {
  const task = dialogMode.type === 'task' && taskByID(dialogMode.taskID);
  const form = dialog.querySelector('form');
  if (task && form?.elements.title.value.trim()) {
    Object.assign(task, taskFromForm(new FormData(form), task, registerLabel));
  }
}

function scheduleAutosave() {
  if (dialogMode.type !== 'task' || !dialogMode.taskID) return;
  clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(saveCurrentTask, 450);
}

dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeDialog();
});

dialog.addEventListener('change', (event) => {
  const field = event.target;
  if (field.name === 'projectKind' || field.name === 'projectTemplate') {
    updateProjectFields(field.name === 'projectTemplate');
  } else if (field.dataset.dialogChange === 'list') {
    const target = listByID(field.value);
    const section = dialog.querySelector('[name=section]');
    if (section.type === 'hidden') section.value = defaultFor(target).id;
    else section.innerHTML = sectionOptions(target);
  } else if (field.name === 'quickFilter') {
    updateQuickResults();
  } else if (field.name === 'due' && dialogMode.type === 'task') {
    const reminder = dialog.querySelector('[name=reminder]');
    reminder.disabled = !field.value;
    reminder.closest('.reminder-field').hidden = !field.value;
    if (reminder.disabled) reminder.value = '';
  } else if (field.name === 'subtaskDone') {
    dialogMode.subtasks[Number(field.dataset.index)].done = field.checked;
  }
  scheduleAutosave();
});

dialog.addEventListener('input', (event) => {
  if (event.target.name === 'quickSearch') updateQuickResults();
  const preview = dialog.querySelector('.notes-preview div');
  if (event.target.name === 'notes' && preview) preview.innerHTML = notesHTML(event.target.value);
  scheduleAutosave();
});

function updateQuickResults() {
  const filter = dialog.querySelector('[name=quickFilter]').value;
  const search = dialog.querySelector('[name=quickSearch]').value;
  dialog.querySelector('.quick-results').innerHTML = quickResults(filter, search);
}

function addSubtask() {
  const field = dialog.querySelector('[name=subtaskTitle]');
  const title = field.value.trim();
  if (!title) return;
  dialogMode.subtasks.push({title, done: false});
  dialog.querySelector('[data-slot=subtasks]').innerHTML = subtaskRows(dialogMode.subtasks);
  field.value = '';
  field.focus();
  scheduleAutosave();
}

dialog.addEventListener('keydown', (event) => {
  if (dialogMode.type === 'task' && event.target.name === 'subtaskTitle' && event.key === 'Enter') {
    event.preventDefault();
    addSubtask();
  }
  if (dialogMode.type === 'quick-add' && event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    const form = dialog.querySelector('form');
    form.requestSubmit(form.querySelector(`[name=quickSubmit][value=${event.shiftKey ? 'close' : 'next'}]`));
  }
  if (dialogMode.type !== 'view' || event.target.tagName === 'SELECT') return;
  const tasks = [...dialog.querySelectorAll('.quick-results [data-action=task]')];
  if (!tasks.length) return;
  const index = tasks.indexOf(event.target);
  const isSearch = event.target.name === 'quickSearch';
  if (index < 0 && !isSearch) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const next = index + (event.key === 'ArrowDown' ? 1 : -1);
    if (next < 0) dialog.querySelector('[name=quickSearch]').focus();
    else tasks[Math.min(tasks.length - 1, next)].focus();
  } else if (event.key === 'Enter') {
    event.preventDefault();
    tasks[Math.max(index, 0)].closest('.task-item').querySelector('[data-action=toggle-task]').click();
    dialog.querySelector('[name=quickSearch]').focus();
  }
});

function formatNotes(style) {
  const notes = dialog.querySelector('[name=notes]');
  const { selectionStart: start, selectionEnd: end } = notes;
  const text = notes.value.slice(start, end);
  const marker = style === 'bold' ? '**' : style === 'italic' ? '*' : '- ';
  if (style === 'list') {
    const lineStart = start > 0 ? notes.value.lastIndexOf('\n', start - 1) + 1 : 0;
    notes.setRangeText(notes.value.slice(lineStart, end).split('\n').map((line) => '- ' + line).join('\n'), lineStart, end, 'end');
  } else {
    notes.setRangeText(marker + text + marker, start, end, 'end');
    if (!text) notes.setSelectionRange(start + marker.length, start + marker.length);
  }
  notes.focus();
  notes.dispatchEvent(new Event('input', { bubbles: true }));
}

const folderOptions = (active) => dropdown([['', copy.noFolder], ...state.folders.map(({id,name}) => [id, name])], active);
const listName = (name) => field(copy.listName, input('title', name, 'required maxlength="64" autofocus'));

function projectEditor(trigger, {project, template, folder = ''} = {}) {
  const draft = project ?? template ?? {};
  const kinds = [['regular', copy.regularList], ['smart', copy.smartList], ['folder', copy.folder], ['template', copy.templateKind]];
  const emoji = [['', copy.list], ['🏡', '🏡'], ['💼', '💼'], ['📝', '📝'], ['🌿', '🌿'], ['📚', '📚'], ['⭐', '⭐']];
  if (draft.emoji && !emoji.some(([value]) => value === draft.emoji)) emoji.push([draft.emoji, draft.emoji]);
  modal(project ? copy.editList : copy.newList, {
    type: project ? 'edit-list' : 'new-list', projectID: project?.id, folder,
  }, `
    ${project ? '' : `<fieldset class="project-kind"><legend>${e(copy.listType)}</legend><div>
      ${kinds.map(([id,label]) => `<label><input type="radio" name="projectKind" value="${id}"${id === (template ? 'template' : 'regular') ? ' checked' : ''}><span>${e(label)}</span></label>`).join('')}
    </div></fieldset>`}
    <div data-project-fields="template">${field(copy.templates, `<select name="projectTemplate">${dropdown([['',copy.chooseTemplate], ...state.templates.map(({id,name}) => [id,name])], template?.id)}</select>`)}</div>
    ${listName(draft.name)}
    <div class="dialog-fields-pair">${field(copy.projectEmoji, `<select name="emoji">${dropdown(emoji, draft.emoji)}</select>`)}
    ${field(copy.projectColor, `<select name="color">${dropdown(projectColors.map((id,index) => [id,copy.projectColors[index]]), draft.color)}</select>`)}</div>
    <div data-project-fields="smart" class="dialog-fields-pair">
    ${field(copy.labels, `<select name="smartLabel">${dropdown([['',copy.allLabels], ...state.labels.map(({id,name}) => [id,name])])}</select>`)}
    ${field(copy.dateField, `<select name="smartDate">${dropdown([['',copy.allDates], ['today',copy.today], ['upcoming',copy.upcoming], ['overdue',copy.overdue], ['none',copy.noDateField]])}</select>`)}</div>
    ${submit(project ? copy.save : copy.create)}`, trigger);
  if (!project) updateProjectFields();
  else dialog.querySelectorAll('[data-project-fields]').forEach((field) => { field.hidden = true; });
}

function updateProjectFields(templateChanged = false) {
  const form = dialog.querySelector('form');
  const kind = form.elements.projectKind.value;
  const template = state.templates.find((item) => item.id === form.elements.projectTemplate.value);
  form.querySelectorAll('[data-project-fields]').forEach((field) => { field.hidden = field.dataset.projectFields !== kind; });
  form.querySelector('button[type=submit]').disabled = kind === 'template' && !template;
  if (templateChanged && template) {
    form.elements.title.value = template.name;
    form.elements.color.value = template.color;
    if ([...form.elements.emoji.options].some((option) => option.value === template.emoji)) form.elements.emoji.value = template.emoji;
  }
}

function projectAppearance(data) {
  return { name: data.get('title').trim(), color: data.get('color'), emoji: data.get('emoji') };
}

function writeProject(data) {
  const {name, ...appearance} = projectAppearance(data);
  const kind = data.get('projectKind');
  if (kind === 'folder') {
    state.folders.push({ id: nextID('folder'), name, ...appearance });
  } else if (kind === 'smart') {
    const id = nextID('smart');
    state.smartLists.push({ id, name, ...appearance, rule: {label: data.get('smartLabel'), date: data.get('smartDate')} });
    navigate(id);
  } else {
    const template = kind === 'template' ? state.templates.find((item) => item.id === data.get('projectTemplate')) : null;
    newList(name, dialogMode.folder, template, appearance);
  }
}

function sidebarMenu(trigger) {
  const list = listByID(trigger?.dataset.id);
  const folder = state.folders.find((item) => item.id === trigger?.dataset.folderId);
  if (list) {
    const target = `class="demo-quiet" data-id="${e(list.id)}"`;
    modal(list.name, {type: 'list-context'}, action('edit-list', e(copy.editList), target) +
      action('pin', e(list.pinned ? copy.unpin : copy.pin), target) +
      action('folder', e(copy.moveFolder), target), trigger, false);
  } else if (folder) {
    modal(folder.name, {type: 'list-context'}, action('new-list-in-folder', e(copy.newList),
      `class="demo-quiet" data-id="${e(folder.id)}"`), trigger, false);
  }
  return Boolean(list || folder);
}

function handleAction(event) {
  const trigger = event.target.closest('button[data-action]');
  if (!trigger) return;
  const { action: name, id } = trigger.dataset;
  const list = activeList();
  const originalTrigger = dialog.contains(trigger) ? opener : trigger;
  switch (name) {
    case 'demo-mode': switchTrack(id); return;
    case 'reset': resetTrack(); return;
    case 'close': closeDialog(); return;
    case 'add':
      if (list) {
        state.composer = null;
        taskEditor(null, originalTrigger, id);
      } else {
        modal(copy.addTask, { type: 'choose-task-list' }, state.lists.map(({id,name}) => action('add-in-list', e(name), `class="demo-quiet" data-id="${e(id)}"`)).join(''), trigger, false);
      }
      return;
    case 'add-in-list': taskEditor(null, originalTrigger, undefined, listByID(id)); return;
    case 'inline-add':
      state.composer = id;
      render();
      frame.querySelector('[data-compose] input').focus({preventScroll: true});
      return;
    case 'cancel-inline':
      closeComposer(id);
      return;
    case 'quick-add': quickAdd(originalTrigger); return;
    case 'task': taskEditor(taskByID(id), originalTrigger); return;
    case 'quick-view': quickView(trigger); return;
    case 'task-chip': taskChipEditor(taskByID(id), trigger.dataset.property, trigger); return;
    case 'nav': state.navOpen = !state.navOpen; break;
    case 'sidebar': state.sidebarHidden = !state.sidebarHidden; break;
    case 'search':
      state.searchOpen = !state.searchOpen;
      rerender(trigger);
      if (state.searchOpen) frame.querySelector('[data-input=search]').focus();
      return;
    case 'navigate': navigate(id); break;
    case 'list-view': list.view = state.view = 'list'; break;
    case 'board-view': list.view = state.view = 'board'; break;
    case 'sidebar-label':
      if (!list && state.active !== 'today') navigate(state.lists[0].id);
      state.label = state.label === id ? '' : id;
      state.navOpen = false;
      break;
    case 'select':
      state.selecting = !state.selecting;
      state.selected.clear();
      break;
    case 'toggle-task': {
      const task = taskByID(id);
      if (state.selecting && !dialog.open) {
        if (state.selected.has(id)) state.selected.delete(id);
        else state.selected.add(id);
      } else {
        task.completed = !task.completed;
        announce(task.completed ? copy.taskCompleted : copy.taskReopened);
        if (dialog.open) {
          render();
          opener = root.querySelector('[data-action=quick-view]') ?? opener;
          updateQuickResults();
          return;
        }
      }
      break;
    }
    case 'clear-filters': Object.assign(state, { label: '', due: '', search: '' }); break;
    case 'clear-label': state.label = ''; break;
    case 'clear-due': state.due = ''; break;
    case 'move': {
      const target = list ?? state.lists[0];
      modal(copy.move, { type: 'move' }, listFields(target) + submit(copy.moveAction), trigger);
      return;
    }
    case 'pin': {
      const target = listByID(id) ?? list;
      target.pinned = !target.pinned;
      if (dialog.open) {
        dialog.close();
        rerender(originalTrigger);
        return;
      }
      break;
    }
    case 'completed': state.showCompleted = !state.showCompleted; break;
    case 'folder': {
      const target = listByID(id) ?? list;
      modal(copy.moveFolder, { type: 'folder', projectID: target.id },
        field(copy.folder, `<select name="folder">${folderOptions(target.folder)}</select>`) + submit(), originalTrigger);
      return;
    }
    case 'new-list':
    case 'use-template': {
      const template = state.templates.find((item) => item.id === id);
      projectEditor(originalTrigger, {template});
      return;
    }
    case 'edit-list': projectEditor(originalTrigger, {project: listByID(id) ?? list}); return;
    case 'new-list-in-folder': projectEditor(originalTrigger, {folder: id}); return;
    case 'new-section':
      modal(copy.newSection, { type: 'section' }, field(copy.section, input('title', '', 'required maxlength="48" autofocus')) + submit(), trigger);
      return;
    case 'add-divider': {
      const section = list.sections.find((item) => item.id === id);
      const size = state.tasks.filter((task) => task.list === list.id && task.section === id && !task.completed).length;
      section.dividers.push(Math.max(0, size - 1));
      state.sort = 'manual';
      Object.assign(state, { label: '', due: '', search: '' });
      announce(copy.dividerAdded);
      break;
    }
    case 'save-template':
      state.templates.push({ id: nextID('template'), name: list.name, color: list.color, emoji: list.emoji, sections: structuredClone(list.sections),
        tasks: structuredClone(state.tasks.filter((task) => task.list === list.id)) });
      announce(copy.templateSaved);
      break;
    case 'templates':
      modal(copy.templates, { type: 'templates' }, state.templates.length ? state.templates.map((item) =>
        action('use-template', iconLabel('plus', item.name), `class="demo-quiet" data-id="${e(item.id)}" aria-label="${e(`${copy.useTemplate} — ${item.name}`)}"`)).join('')
        : `<p>${e(copy.noTemplates)}</p>`, trigger, false);
      return;
    case 'share': {
      const [noor, sam] = state.permissions.get(list.id) ?? ['editor', 'viewer'];
      const permission = (current) => dropdown([['viewer', copy.viewer], ['editor', copy.editor]], current);
      modal(copy.share, { type: 'share' }, `<p>${e(copy.shareHelp)}</p>
        ${field('Noor', `<select name="noor">${permission(noor)}</select>`)}
        ${field('Sam', `<select name="sam">${permission(sam)}</select>`)}${submit()}`, trigger);
      return;
    }
    case 'attach':
    case 'detach': {
      attachmentSelected = name === 'attach';
      const slot = dialog.querySelector('[data-slot=attachment]');
      slot.innerHTML = attachmentField();
      slot.querySelector('button')?.focus();
      scheduleAutosave();
      return;
    }
    case 'editor-completion': {
      const task = taskByID(dialogMode.taskID);
      task.completed = !task.completed;
      trigger.outerHTML = editorCompletion(task);
      dialog.querySelector('[data-action=editor-completion]').focus({preventScroll: true});
      return;
    }
    case 'add-subtask':
      addSubtask();
      return;
    case 'delete-task':
      clearTimeout(autosaveTimer);
      state.tasks = state.tasks.filter((task) => task.id !== dialogMode.taskID);
      dialog.close();
      rerender(opener);
      announce(copy.taskDeleted);
      return;
    case 'format': formatNotes(id); return;
    default: return;
  }
  const fallback = (name === 'navigate' || name === 'sidebar-label') && trigger.closest('.demo-sidebar') ? '[data-action=nav]'
    : name === 'nav' && state.navOpen ? '.nav-tile[aria-current=true], .nav-tile'
    : name === 'toggle-task' ? '[data-action=select]' : '[data-action=quick-view]';
  rerender(trigger, fallback);
}

root.addEventListener('click', handleAction);
frame.addEventListener('contextmenu', (event) => {
  const trigger = event.target.closest('.demo-nav-item, [data-folder-id]');
  if (sidebarMenu(trigger)) event.preventDefault();
});
function closeComposer(id) {
  state.composer = null;
  render();
  const triggers = [...frame.querySelectorAll('[data-action=inline-add]')];
  (triggers.find((button) => button.dataset.id === id && button.classList.contains('section-add')) ??
    frame.querySelector('.demo-list-head h3'))?.focus({preventScroll: true});
}

frame.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.dataset.compose) return;
  event.preventDefault();
  const data = new FormData(form);
  const title = data.get('title').trim();
  const section = form.dataset.compose;
  if (!title) {
    closeComposer(section);
    return;
  }
  state.tasks.push(makeTask(title, state.active, section, {
    due: data.get('due'), priority: data.get('priority'),
    labels: data.get('label') ? [data.get('label')] : [],
  }));
  render();
  frame.querySelector('[data-compose] input').focus({preventScroll: true});
  announce(copy.taskAdded);
});

frame.addEventListener('input', (event) => {
  const input = event.target;
  if (input.dataset.input !== 'search') return;
  state.search = input.value;
  const selection = [input.selectionStart, input.selectionEnd];
  render();
  const search = frame.querySelector('[data-input=search]');
  search.focus({ preventScroll: true });
  if (selection[0] !== null) search.setSelectionRange(...selection);
});

frame.addEventListener('change', (event) => {
  const field = event.target;
  if (field.dataset.composerLabel) {
    const menu = field.closest('details');
    const summary = menu.querySelector('summary');
    summary.querySelector('span').textContent = field.value ? field.selectedOptions[0].textContent : field.dataset.composerLabel;
    menu.open = false;
    frame.querySelector('#inline-task-title')?.focus({preventScroll: true});
    return;
  }
  const change = field.dataset.change;
  if (!change) return;
  state[change] = field.value;
  render();
  const next = frame.querySelector(`[data-change="${change}"]`);
  if (change !== 'sort') next.closest('details').open = true;
  next.focus({ preventScroll: true });
});

frame.addEventListener('dragstart', (event) => {
  const task = event.target.closest('.task-item[draggable=true]');
  if (!task || !task.closest('[data-section]')) return;
  draggedID = task.dataset.taskId;
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', draggedID);
  task.classList.add('dragging');
});

frame.addEventListener('dragover', (event) => {
  const section = event.target.closest('[data-section]');
  if (!draggedID || !section) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
  const previous = frame.querySelector('.drop-target');
  if (previous !== section) {
    previous?.classList.remove('drop-target');
    section.classList.add('drop-target');
  }
});

function finishDrag() {
  draggedID = undefined;
  frame.querySelector('.dragging')?.classList.remove('dragging');
  frame.querySelector('.drop-target')?.classList.remove('drop-target');
}

frame.addEventListener('dragend', finishDrag);
frame.addEventListener('drop', (event) => {
  const section = event.target.closest('[data-section]');
  const task = taskByID(draggedID);
  if (!section || !task) return;
  event.preventDefault();
  const before = event.target.closest('[data-task-id]')?.dataset.taskId;
  finishDrag();
  if (before === task.id) return;
  state.tasks.splice(state.tasks.indexOf(task), 1);
  task.section = section.dataset.section;
  const index = state.tasks.findIndex((item) => item.id === before);
  if (index < 0) state.tasks.push(task);
  else state.tasks.splice(index, 0, task);
  render();
  announce(copy.taskMoved);
});

root.closest('#demo').addEventListener('keydown', (event) => {
  if (dialog.open || event.defaultPrevented) return;
  if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
    const trigger = event.target.closest('.demo-nav-item, [data-folder-id]');
    if (sidebarMenu(trigger)) event.preventDefault();
  }
  if (event.key === 'Escape' && event.target.closest('[data-compose]')) {
    event.preventDefault();
    closeComposer(state.composer);
    return;
  }
  const menu = event.key === 'Escape' && event.target.closest('.action-menu[open]');
  if (menu) {
    event.preventDefault();
    menu.open = false;
    menu.querySelector('summary')?.focus();
    return;
  }
  if (track !== 'example' || event.repeat || !event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey ||
      event.target.closest('input,textarea,select,[contenteditable]')) return;
  const trigger = extras.querySelector(event.code === 'KeyA' ? '[aria-keyshortcuts="Alt+Shift+A"]' : '[aria-keyshortcuts="Alt+Shift+V"]');
  if (event.code === 'KeyA') {
    event.preventDefault();
    quickAdd(trigger);
  } else if (event.code === 'KeyV') {
    event.preventDefault();
    quickView(trigger);
  }
});

render();
