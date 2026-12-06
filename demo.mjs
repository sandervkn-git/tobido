import { demoCopy } from './demo-copy.mjs?v=186';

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

function seed() {
  const base = (index, list, section, extra = {}) => ({
    id: `sample-task-${index + 1}`, list, section, title: copy.tasks[index], notes: '', due: '', time: '', reminder: '', priority: '',
    labels: [], attachment: false, completed: false, ...extra,
  });
  return {
    active: 'work', view: matchMedia(phoneLayout).matches ? 'list' : 'board', sort: 'manual', label: '', due: '', search: '', selecting: false,
    selected: new Set(), showCompleted: false, navOpen: false, searchOpen: false, sidebarHidden: false, nextID: 0,
    lists: [
      { id: 'work', name: copy.work, color: 'orange', folder: false, pinned: true, sections: [
        { id: 'backlog', name: copy.columns[0], dividers: [1] },
        { id: 'doing', name: copy.columns[1], dividers: [] },
        { id: 'review', name: copy.columns[2], dividers: [] },
        { id: 'work-other', name: copy.other, dividers: [] },
      ] },
      { id: 'personal', name: copy.personal, color: 'pink', folder: true, pinned: false, sections: [{ id: 'personal-tasks', name: copy.defaultSection, dividers: [] }] },
      { id: 'home', name: copy.home, color: 'green', folder: true, pinned: false, sections: [{ id: 'home-tasks', name: copy.defaultSection, dividers: [] }] },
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
    templates: [],
    permissions: new Map(),
  };
}

const phoneLayout = '(max-width: 46rem)';
let state = seed();
let opener;
let dialogMode;
let attachmentSelected;
let draggedID;
root.innerHTML = `<div class="demo-frame" aria-label="${e(copy.demo)}"></div>
  <div class="sr-only" role="status" aria-live="polite"></div>
  <dialog class="demo-dialog" aria-labelledby="dialog-title"></dialog>`;
const frame = root.querySelector('.demo-frame');
const dialog = root.querySelector('dialog');
const status = root.querySelector('[role=status]');
const listByID = (id) => state.lists.find((list) => list.id === id);
const taskByID = (id) => state.tasks.find((task) => task.id === id);
const labelByID = (id) => state.labels.find((label) => label.id === id);
const activeList = () => listByID(state.active);
const nextID = (type) => `${type}-${++state.nextID}`;
const todayTasks = () => state.tasks.filter((task) => !task.completed && task.due === localDate());
const scheduled = () => state.tasks.filter((task) => !task.completed && task.due >= localDate());
const focusTasks = () => todayTasks().filter((task) => task.labels.includes('focus'));
const listGlyph = (id) => ({ work: 'work', personal: 'personal', home: 'home' }[id] ?? 'list');
const panelTitle = (id) => ({ today: copy.today, scheduled: copy.scheduled, assigned: copy.assigned, completed: copy.completed, smart: copy.smart }[id]);
const opt = (value, label, active) => `<option value="${e(value)}"${active === value ? ' selected' : ''}>${e(label)}</option>`;
const dropdown = (items, active) => items.map(([value, name]) => opt(value, name, active)).join('');
const action = (name, label, attributes = '') => `<button type="button" data-action="${name}" ${attributes}>${label}</button>`;
const iconLabel = (name, label) => `${icon(name)}<span>${e(label)}</span>`;

function announce(text) {
  status.textContent = '';
  requestAnimationFrame(() => { status.textContent = text; });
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
  return state.tasks.filter((task) => {
    if (state.active === 'completed' ? !task.completed : (!state.showCompleted && task.completed)) return false;
    if (activeList() && task.list !== state.active) return false;
    if (state.active === 'today' && task.due !== localDate()) return false;
    if (state.active === 'scheduled' && task.due < localDate()) return false;
    if (state.active === 'assigned') return false;
    if (state.active === 'smart' && (task.due !== localDate() || !task.labels.includes('focus'))) return false;
    if (state.label && !task.labels.includes(state.label)) return false;
    if (!dateMatches(task.due, state.due)) return false;
    const searchable = [task.title, task.notes, ...task.labels.map((id) => labelByID(id)?.name)].join(' ');
    return !query || searchable.toLocaleLowerCase(lang).includes(query);
  });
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

function navItem(id, name, glyph, color, count, tile = false) {
  const image = glyph === 'personal' ? '<span aria-hidden="true">🌿</span>' : icon(glyph, 15);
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
  const notes = task.notes.split('\n')[0].replace(/\*+/g, '');
  const draggable = !showList && !state.selecting && state.sort === 'manual' && !state.search && !state.label && !state.due;
  return `<li class="task-item${task.completed ? ' completed' : ''}${selected ? ' selected' : ''}" data-task-id="${e(task.id)}"${draggable ? ' draggable="true"' : ''}>
    ${action('toggle-task', marked ? icon('check', 12) : '', `class="task-check" data-id="${e(task.id)}" aria-label="${e(label)}" aria-pressed="${marked}"`)}
    ${action('task', `<span class="task-title">${e(task.title)}</span>${notes ? `<span class="task-notes">${e(notes)}</span>` : ''}${meta.length ? `<span class="task-meta">${meta.join('')}</span>` : ''}`,
      `data-id="${e(task.id)}" class="task-open" aria-description="${e(copy.edit)}"`)}
  </li>`;
}

function taskGroup(section, tasks, grouped) {
  const inSection = sortedTasks(grouped ? tasks.filter((task) => task.section === section.id) : tasks);
  const dividers = grouped && state.sort === 'manual' && !state.search && !state.label && !state.due
    ? section.dividers.map((position) => Math.min(position, inSection.length)) : [];
  const rows = [];
  for (let index = 0; index <= inSection.length; index += 1) {
    rows.push(...dividers.filter((position) => position === index).map(() => '<li class="task-divider" aria-hidden="true"></li>'));
    if (index < inSection.length) rows.push(taskRow(inSection[index], !grouped));
  }
  const count = state.view === 'board' && grouped
    ? `${inSection.length} ${inSection.length === 1 ? copy.oneTask : copy.manyTasks}`
    : String(inSection.length);
  return `<section class="task-group" aria-labelledby="section-${e(section.id)}"${grouped ? ` data-section="${e(section.id)}"` : ''}>
    <div class="group-heading"><h4 id="section-${e(section.id)}"><span class="group-name">${e(section.name)}</span> <span class="section-count">${e(count)}</span></h4>
    ${grouped ? `<details class="action-menu section-menu"><summary aria-label="${e(`${copy.section} — ${section.name}`)}">${icon('menu')}</summary><div>
      ${action('add-divider', e(copy.divider), `data-id="${e(section.id)}"`)}
    </div></details>` : ''}</div>
    ${rows.length ? `<ul class="task-rows">${rows.join('')}</ul>` : `<p class="empty-tasks">${e(state.label || state.due || state.search ? copy.nothingFilter : copy.nothing)}</p>`}
    ${grouped ? action('add', iconLabel('plus', copy.addTask), `class="section-add" data-id="${e(section.id)}"`) : ''}
  </section>`;
}

function sidebar() {
  const count = (id) => state.tasks.filter((task) => task.list === id && !task.completed).length;
  const row = (item, tile = false) => navItem(item.id, item.name, listGlyph(item.id), item.color, count(item.id), tile);
  const folders = state.lists.filter((item) => item.folder && !item.pinned);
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
        ${navItem('smart', copy.smart, 'focus', 'pink', focusTasks().length, true)}
      </div>
      <div class="sidebar-lists">
        ${state.lists.filter((item) => !item.folder && !item.pinned).map((item) => row(item)).join('')}
        <details class="demo-folder" open><summary><span class="folder-chevron">${icon('chevron', 13)}</span><span class="nav-glyph tone-blue">${icon('folder', 15)}</span><span class="nav-name">${e(copy.folderName)}</span><span class="nav-count">${folders.reduce((sum, item) => sum + count(item.id), 0)}</span></summary>
          ${folders.map((item) => row(item)).join('')}
        </details>
      </div>
    </nav>
    <div class="sidebar-labels"><p>${e(copy.labels)}</p><div>
      ${state.labels.map((label) => action('sidebar-label', e(label.name), `class="sidebar-chip label-${label.color}" data-id="${e(label.id)}" aria-pressed="${state.label === label.id}"`)).join('')}
    </div></div>
  </aside>`;
}

function listMenu(list) {
  return `<details class="action-menu list-menu"><summary aria-label="${e(copy.more)}">${icon('gear')}</summary><div>
    <div class="view-switch" role="group" aria-label="${e(copy.mode)}">
      ${action('list-view', iconLabel('list', copy.list), `aria-pressed="${state.view === 'list'}"`)}
      ${action('board-view', iconLabel('board', copy.board), `aria-pressed="${state.view === 'board'}"`)}
    </div>
    ${action('pin', e(list.pinned ? copy.unpin : copy.pin))}
    ${action('folder', e(copy.moveFolder))}
    ${action('new-section', e(copy.newSection))}
    ${action('save-template', e(copy.template))}
    ${action('share', e(copy.share))}
    ${action('completed', e(state.showCompleted ? copy.hideCompleted : copy.showCompleted))}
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
  const list = activeList();
  const taskList = matchingTasks();
  const title = list?.name ?? panelTitle(state.active);
  const tone = list?.color ?? ({ today: 'orange', scheduled: 'blue', completed: 'green', smart: 'pink' }[state.active] ?? 'violet');
  const count = Number(Boolean(state.label)) + Number(Boolean(state.due));
  const previousScroll = frame.querySelector('.board-groups')?.scrollLeft ?? 0;
  const content = list
    ? list.sections.filter((section) => section.id !== 'work-other' || state.view === 'board' || taskList.some((task) => task.section === section.id))
      .map((section) => taskGroup(section, taskList, true)).join('')
    : taskGroup({ id: 'all', name: copy.allTasks }, taskList, false);
  frame.classList.toggle('sidebar-hidden', state.sidebarHidden);
  frame.classList.toggle('show-sidebar', state.navOpen);
  frame.classList.toggle('search-open', state.searchOpen);
  frame.innerHTML = `
    <div class="demo-body">
      ${sidebar()}
      <div class="demo-main tone-${tone}">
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
        <div class="demo-list-head"><div class="demo-list-name"><span class="list-glyph tone-${tone}">${icon(list ? listGlyph(list.id) : state.active === 'smart' ? 'focus' : 'today', 24)}</span><h3>${e(title)}</h3>${filters(count)}</div>
          <div class="list-total">${list ? action('share', icon('users', 18), `class="glass-button header-share" aria-label="${e(copy.share)}"`) : ''}<span>${taskList.length}</span></div>
        </div>
        ${state.label || state.due ? `<div class="active-filters">
          ${state.label ? action('clear-label', `${e(labelByID(state.label)?.name)} ${icon('close', 12)}`, 'class="filter-chip"') : ''}
          ${state.due ? action('clear-due', `${e({ today: copy.dueToday, upcoming: copy.upcoming, overdue: copy.overdue, none: copy.noDate }[state.due])} ${icon('close', 12)}`, 'class="filter-chip"') : ''}
        </div>` : ''}
        ${state.selected.size ? `<div class="bulk-bar"><span>${state.selected.size} ${e(copy.selected)}</span>${action('move', e(copy.move), 'class="demo-primary"')}</div>` : ''}
        <div class="task-groups${list && state.view === 'board' ? ' board-groups' : ''}">${content}</div>
      </div>
    </div>
    <div class="demo-statusbar"><span class="demo-shortcuts" aria-label="${e(copy.shortcuts)}">
      ${action('quick-add', `${icon('plus', 15)} <span>${e(copy.add)}</span> <kbd>${e(copy.addKey)}</kbd>`, 'aria-keyshortcuts="Alt+Shift+A"')}
      ${action('quick-view', `${icon('today', 15)} <span>${e(copy.view)}</span> <kbd>${e(copy.viewKey)}</kbd>`, 'aria-keyshortcuts="Alt+Shift+V"')}</span>
      ${action('reset', e(copy.reset), 'class="demo-reset"')}</div>`;
  const board = frame.querySelector('.board-groups');
  if (board) board.scrollLeft = previousScroll;
}

function rerender(trigger, fallback = '[data-action=quick-view]') {
  const { action: name, id } = trigger?.dataset ?? {};
  render();
  if (!name) return;
  const selector = `[data-action="${CSS.escape(name)}"]${id ? `[data-id="${CSS.escape(id)}"]` : ''}`;
  const replacement = frame.querySelector(selector);
  const summary = replacement?.closest('details:not([open])')?.querySelector('summary');
  const target = summary ?? replacement;
  const next = target?.getClientRects().length ? target : frame.querySelector(fallback);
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
  dialogMode = mode;
  opener = trigger;
  dialog.dataset.mode = mode.type;
  const taskForm = mode.type === 'task';
  const heading = taskForm
    ? `<div class="dialog-project"><span class="list-glyph tone-${mode.list.color}">${icon(listGlyph(mode.list.id), 21)}</span><div><b>${e(mode.list.name)}</b><h4 id="dialog-title">${e(title)}</h4></div></div>`
    : `<h4 id="dialog-title"${mode.toolbar ? ' class="sr-only"' : ''}>${mode.type === 'quick-add' ? `<span class="quick-glyph">${icon('plus')}</span>` : ''}${e(title)}</h4>`;
  const dismiss = taskForm
    ? `<button class="demo-primary editor-confirm" type="submit" form="demo-editor-form" aria-label="${e(mode.taskID ? copy.save : copy.addTask)}">${icon('check', 22)}</button>`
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

function listFields(list, section) {
  return `<div class="dialog-fields-pair">${field(copy.detailList, `<select name="list" data-dialog-change="list">
    ${dropdown(state.lists.map(({ id, name }) => [id, name]), list.id)}</select>`)}
    ${field(copy.section, `<select name="section">${sectionOptions(list, section)}</select>`)}</div>`;
}

function taskEditor(task, trigger, section) {
  const list = listByID(task?.list) ?? activeList() ?? state.lists[0];
  attachmentSelected = Boolean(task?.attachment);
  const title = task ? copy.details : copy.addTask;
  const noteTools = `<div class="format-tools" role="group" aria-label="${e(copy.notes)}">
    ${action('format', '<b>B</b>', `data-id="bold" aria-label="${e(copy.formatBold)}"`)}
    ${action('format', '<i>I</i>', `data-id="italic" aria-label="${e(copy.formatItalic)}"`)}
    ${action('format', icon('list'), `data-id="list" aria-label="${e(copy.formatList)}"`)}
  </div>`;
  modal(title, { type: 'task', taskID: task?.id, list }, `
    <div class="editor-title"><span class="editor-circle" aria-hidden="true"></span>${field(copy.task, input('title', task?.title, 'required maxlength="160" autofocus'), 'editor-title-field')}</div>
    <div class="editor-notes"><b>${icon('list', 16)} ${e(copy.notes)}</b>${noteTools}
    ${field(copy.notes, `<textarea name="notes" rows="3" maxlength="2400" aria-describedby="notes-hint">${e(task?.notes)}</textarea><small id="notes-hint">${e(copy.notesHint)}</small>`, 'notes-input')}</div>
    <details class="notes-preview"><summary>${e(copy.preview)}</summary><div>${notesHTML(task?.notes ?? '')}</div></details>
    <div class="editor-settings">${listFields(list, task?.section ?? section ?? (list.id === 'work' ? 'work-other' : undefined))}
    <div class="dialog-fields-pair">
      ${field(copy.date, input('due', task?.due, 'type="date"'))}
      ${field(copy.priority, `<select name="priority">${dropdown([['', copy.noPriority], ['low', copy.low], ['medium', copy.medium], ['high', copy.high]], task?.priority)}</select>`)}
    </div>
    ${field(copy.reminder, `<select name="reminder"${task?.due ? '' : ' disabled'}>${dropdown([['', copy.noReminder], ['atTime', copy.atTime], ['hourBefore', copy.hourBefore], ['dayBefore', copy.dayBefore]], task?.reminder)}</select>`)}
    <fieldset class="dialog-labels"><legend>${e(copy.labels)}</legend><div>${state.labels.map((label) => `<label><input name="labels" type="checkbox" value="${e(label.id)}"${task?.labels.includes(label.id) ? ' checked' : ''}>${labelChip(label)}</label>`).join('')}</div>
    ${field(copy.newLabel, input('newLabel', '', 'maxlength="32"'))}</fieldset>
    <div class="attachment-field" data-slot="attachment">${attachmentField()}</div></div>`, trigger);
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
    </div>${submit(copy.addAndClose)}`, trigger);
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

function newList(name, folder, template) {
  const id = nextID('list');
  const sections = template?.sections.map((section) => ({ ...section, id: nextID('section'), dividers: [...section.dividers] }))
    ?? [{ id: nextID('section'), name: copy.defaultSection, dividers: [] }];
  state.lists.push({ id, name, folder, pinned: false, sections, color: 'violet' });
  if (template) {
    const sectionID = new Map(template.sections.map((section, index) => [section.id, sections[index].id]));
    state.tasks.push(...template.tasks.map((task) => ({
      ...task, id: nextID('task'), list: id, section: sectionID.get(task.section), labels: [...task.labels], completed: false,
    })));
  }
  navigate(id);
}

function navigate(id) {
  if (state.active !== id) {
    state.view = listByID(id)?.view ?? (id === 'work' && !matchMedia(phoneLayout).matches ? 'board' : 'list');
  }
  Object.assign(state, { active: id, selecting: false, showCompleted: false, navOpen: false, label: '', due: '', search: '', searchOpen: false });
  state.selected.clear();
}

function taskFromForm(data, task) {
  const labels = data.getAll('labels');
  const newLabel = data.get('newLabel')?.trim();
  if (newLabel) {
    let label = state.labels.find(({ name }) => name.toLocaleLowerCase(lang) === newLabel.toLocaleLowerCase(lang));
    if (!label) {
      label = { id: nextID('label'), name: newLabel, color: 'green' };
      state.labels.push(label);
    }
    if (!labels.includes(label.id)) labels.push(label.id);
  }
  return {
    id: task?.id ?? nextID('task'), completed: task?.completed ?? false, list: data.get('list'), section: data.get('section'),
    title: data.get('title').trim(), notes: data.get('notes').trim(), due: data.get('due'), priority: data.get('priority'),
    time: task?.due === data.get('due') ? task?.time ?? '' : '', reminder: data.get('reminder') ?? '', labels, attachment: attachmentSelected,
  };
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
  switch (dialogMode.type) {
    case 'quick-add': {
      const task = taskFromForm(data);
      const list = listByID(task.list);
      state.quickList = task.list;
      task.section = list.id === 'work' ? 'work-other' : list.sections[0].id;
      state.tasks.push(task);
      if (state.active !== task.list) navigate(task.list);
      feedback = copy.taskAdded;
      break;
    }
    case 'task': {
      const current = taskByID(dialogMode.taskID);
      const task = taskFromForm(data, current);
      if (current) Object.assign(current, task);
      else state.tasks.push(task);
      feedback = current ? copy.taskSaved : copy.taskAdded;
      if (!current && task.list !== state.active) navigate(task.list);
      break;
    }
    case 'move':
      for (const id of state.selected) {
        const task = taskByID(id);
        Object.assign(task, { list: data.get('list'), section: data.get('section') });
      }
      state.selected.clear();
      state.selecting = false;
      feedback = copy.tasksMoved;
      break;
    case 'section':
      list.sections.push({ id: nextID('section'), name: data.get('title').trim(), dividers: [] });
      feedback = copy.sectionAdded;
      break;
    case 'folder':
      list.folder = data.get('folder') === 'planning';
      feedback = copy.folderSaved;
      break;
    case 'new-list':
      newList(data.get('title').trim(), data.get('folder') === 'planning', dialogMode.template);
      feedback = copy.listAdded;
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
  dialog.close();
  if (opener?.isConnected) opener.focus({ preventScroll: true });
}

dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeDialog();
});

dialog.addEventListener('change', (event) => {
  const field = event.target;
  if (field.dataset.dialogChange === 'list') {
    dialog.querySelector('[name=section]').innerHTML = sectionOptions(listByID(field.value));
  } else if (field.name === 'quickFilter') {
    updateQuickResults();
  } else if (field.name === 'due' && dialogMode.type === 'task') {
    const reminder = dialog.querySelector('[name=reminder]');
    reminder.disabled = !field.value;
    if (reminder.disabled) reminder.value = '';
  }
});

dialog.addEventListener('input', (event) => {
  if (event.target.name === 'quickSearch') updateQuickResults();
  const preview = dialog.querySelector('.notes-preview div');
  if (event.target.name === 'notes' && preview) preview.innerHTML = notesHTML(event.target.value);
});

function updateQuickResults() {
  const filter = dialog.querySelector('[name=quickFilter]').value;
  const search = dialog.querySelector('[name=quickSearch]').value;
  dialog.querySelector('.quick-results').innerHTML = quickResults(filter, search);
}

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

const folderOptions = (active) => dropdown([['', copy.noFolder], ['planning', copy.folderName]], active);
const listName = (name) => field(copy.listName, input('title', name, 'required maxlength="64" autofocus'));

function handleAction(event) {
  const trigger = event.target.closest('button[data-action]');
  if (!trigger) return;
  const { action: name, id } = trigger.dataset;
  const list = activeList();
  const originalTrigger = dialog.contains(trigger) ? opener : trigger;
  switch (name) {
    case 'close': closeDialog(); return;
    case 'add': taskEditor(null, originalTrigger, id); return;
    case 'quick-add': quickAdd(originalTrigger); return;
    case 'task': taskEditor(taskByID(id), originalTrigger); return;
    case 'quick-view': quickView(trigger); return;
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
      if (!list && state.active !== 'today') navigate('work');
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
          opener = frame.querySelector('[data-action=quick-view]') ?? opener;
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
    case 'pin': list.pinned = !list.pinned; break;
    case 'completed': state.showCompleted = !state.showCompleted; break;
    case 'folder':
      modal(copy.moveFolder, { type: 'folder' }, field(copy.folder, `<select name="folder">${folderOptions(list.folder ? 'planning' : '')}</select>`) + submit(), trigger);
      return;
    case 'new-list':
    case 'use-template': {
      const template = state.templates.find((item) => item.id === id);
      modal(copy.newList, { type: 'new-list', template }, listName(template?.name) +
        field(copy.folder, `<select name="folder">${folderOptions('')}</select>`) + submit(), originalTrigger);
      return;
    }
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
      state.templates.push({ id: nextID('template'), name: list.name, sections: structuredClone(list.sections),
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
      return;
    }
    case 'format': formatNotes(id); return;
    case 'reset': state = seed(); announce(copy.exampleRestored); break;
    default: return;
  }
  const fallback = (name === 'navigate' || name === 'sidebar-label') && trigger.closest('.demo-sidebar') ? '[data-action=nav]'
    : name === 'nav' && state.navOpen ? '.nav-tile[aria-current=true], .nav-tile'
    : name === 'toggle-task' ? '[data-action=select]' : '[data-action=quick-view]';
  rerender(trigger, fallback);
}

root.addEventListener('click', handleAction);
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
  const menu = event.key === 'Escape' && event.target.closest('.action-menu[open]');
  if (menu) {
    event.preventDefault();
    menu.open = false;
    menu.querySelector('summary')?.focus();
    return;
  }
  if (event.repeat || !event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey ||
      event.target.closest('input,textarea,select,[contenteditable]')) return;
  const trigger = frame.querySelector(event.code === 'KeyA' ? '[aria-keyshortcuts="Alt+Shift+A"]' : '[aria-keyshortcuts="Alt+Shift+V"]');
  if (event.code === 'KeyA') {
    event.preventDefault();
    quickAdd(trigger);
  } else if (event.code === 'KeyV') {
    event.preventDefault();
    quickView(trigger);
  }
});

render();
