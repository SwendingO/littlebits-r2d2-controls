// Shared page switcher. Included by index.html and interface01-06.html.
// Pages with an element #navSlot get the menu placed there; others get it at the top of the page.
(function () {
  const pages = [
    ['index.html',       'Controller (phone)'],
    ['interface06.html', '06 - joystick'],
    ['interface05.html', '05 - joystick'],
    ['interface04.html', '04 - joystick'],
    ['interface03.html', '03 - joystick + slider'],
    ['interface02.html', '02 - joystick + slider'],
    ['interface01.html', '01 - buttons + sliders'],
  ];

  let current = location.pathname.split('/').pop() || 'index.html';

  const select = document.createElement('select');
  select.setAttribute('aria-label', 'Switch interface');
  for (const [file, label] of pages) {
    const opt = new Option(label, file, false, file === current);
    select.add(opt);
  }
  select.addEventListener('change', () => { location.href = select.value; });

  const style = document.createElement('style');
  style.textContent = `
    .r2-nav { font: 15px system-ui, sans-serif; padding: 8px 10px; border-radius: 10px;
              border: 1px solid #39424c; background: #1b2128; color: #e8edf2; max-width: 100%; }
    .r2-nav-bar { padding: 6px; background: #101418; }`;
  document.head.appendChild(style);
  select.className = 'r2-nav';

  function place() {
    const slot = document.getElementById('navSlot');
    if (slot) { slot.appendChild(select); return; }
    const bar = document.createElement('div');
    bar.className = 'r2-nav-bar';
    bar.appendChild(select);
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place);
  else place();
})();
