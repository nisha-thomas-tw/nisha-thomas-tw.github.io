(() => {
 const filters = document.querySelector('.filters');
 if (!filters) return;
 const buttons = [...filters.querySelectorAll('button')];
 const groups = [...document.querySelectorAll('[data-category]')];
 function select(key) {
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === key)));
  groups.forEach(s => { s.hidden = key !== 'all' && s.dataset.category !== key; });
 }
 filters.hidden = false;
 const first = location.hash.slice(1);
 if (groups.some(s=>s.id===first)) select(first);
 filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  select(button.dataset.filter);
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
 });
})();