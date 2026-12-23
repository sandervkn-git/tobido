const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const root = document.documentElement;
const theme = $('[data-theme-toggle]');
const system = matchMedia('(prefers-color-scheme: dark)');

function setTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
  root.classList.toggle('night', dark);
  theme.setAttribute('aria-pressed', String(dark));
  for (const link of all('.brand source, link[rel="icon"][media]')) {
    link.media = dark ? 'all' : 'not all';
  }
}
setTheme();
theme.hidden = false;
theme.onclick = () => {
  root.dataset.theme = root.classList.contains('night') ? 'light' : 'dark';
  try { sessionStorage.tobiTheme = root.dataset.theme; } catch {}
  setTheme();
};
system.addEventListener('change', setTheme);

const menu = $('[data-menu]');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('.bar').classList.toggle('open', open);
}
menu.hidden = false;
menu.onclick = event => {
  const opening = menu.getAttribute('aria-expanded') !== 'true';
  toggleMenu(opening);
  if (opening && event.detail === 0) $('#links a').focus();
};
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
$('.bar').addEventListener('focusout', event => {
  if (event.relatedTarget && !$('.bar').contains(event.relatedTarget)) toggleMenu(false);
});
const lang = $('.language');
function syncFragment() {
  lang.hash = location.hash;
}
syncFragment();
window.addEventListener('hashchange', syncFragment);

if ($('.showcase')) {
  const devices = all('[data-device]');
  const panels = all('[data-panel]');
  const dialog = $('dialog');
  const preview = $('img', dialog);
  const items = new Map();

  function chooseDevice(device) {
    for (const button of devices) button.setAttribute('aria-pressed', String(button.dataset.device === device));
    for (const panel of panels) panel.hidden = panel.dataset.panel !== device;
  }
  for (const button of devices) button.onclick = () => chooseDevice(button.dataset.device);
  for (const panel of panels) {
    const shots = all('[data-image]', panel);
    const dots = all('[data-dot]', panel);
    const stage = $('.stage', panel);
    let current = 0;
    function show(i) {
      current = (i + shots.length) % shots.length;
      shots.forEach((shot, j) => {
        shot.hidden = j !== current;
        if (j === current && !panel.hidden) $('img', shot).loading = 'eager';
      });
      dots.forEach((dot,j) => dot.setAttribute('aria-pressed', String(j === current)));
      $('[role=status]', panel).textContent = $('img', shots[current]).alt;
    }
    const change = step => show(current + step);
    items.set(panel,show);
    dots.forEach((dot,i) => { dot.onclick = () => show(i); });
    $('[data-prev]',panel).onclick = () => change(-1);
    $('[data-next]',panel).onclick = () => change(1);
    for (const el of all('.round,.controls',panel)) el.hidden = false;
    panel.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        change(e.key === 'ArrowRight' ? 1 : -1);
        if (e.target.closest('a')) shots[current].focus({preventScroll:true});
        if (dots.includes(e.target)) dots[current].focus({preventScroll:true});
      }
    });
    let point;
    stage.addEventListener('touchstart', e => { point = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
    stage.addEventListener('touchend', e => {
      if (!point) return;
      const dx = e.changedTouches[0].clientX - point.clientX;
      const dy = e.changedTouches[0].clientY - point.clientY;
      if (Math.abs(dx) > Math.max(50, Math.abs(dy)*1.6)) change(dx < 0 ? 1 : -1);
      point = null;
    });
    shots.forEach(shot => shot.addEventListener('click', event => {
      if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      preview.src = shot.href;
      preview.alt = $('img', shot).alt;
      dialog.showModal();
    }));
    show(0);
  }
  dialog.onclick = () => dialog.close();
  chooseDevice(matchMedia('(max-width: 650px)').matches ? 'phone' : 'mac');
  $('.devices').hidden = false;

  function followTheme() {
    panels.forEach(panel => {
      const images = all('[data-image]', panel);
      if (images[0].hidden && images.at(-1).hidden) return;
      items.get(panel)(root.classList.contains('night') ? -1 : 0);
    });
  }
  followTheme();
  theme.addEventListener('click', followTheme);
  system.addEventListener('change', followTheme);
  const filters = all('[data-filter]');
  function filter(group) {
    for (const btn of filters) btn.setAttribute('aria-pressed',String(btn.dataset.filter === group));
    for (const article of all('[data-group]')) article.hidden = group !== 'all' && article.dataset.group !== group;
  }
  filters.forEach(btn => { btn.onclick = () => filter(btn.dataset.filter); });
  $('.filter').hidden = false;
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('[data-group][hidden]')) {
      filter('all');
      target.scrollIntoView();
    }
  });
}
root.classList.add('ready');
