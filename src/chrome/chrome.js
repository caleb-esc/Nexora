const $ = s => document.querySelector(s);
const tabsEl = $('#tabs'), url = $('#url');
let state = { tabs: [], activeId: null };

function render() {
  const { tabs, activeId } = state;
  tabsEl.replaceChildren(...tabs.map(t => {
    const el = document.createElement('div');
    el.className = 'tab' + (t.id === activeId ? ' on' : '') + (t.loading ? ' busy' : '');
    el.setAttribute('role', 'tab'); el.setAttribute('aria-selected', t.id === activeId);
    el.title = t.title;
    let icon;
    if (t.favicon && !t.loading) { icon = document.createElement('img'); icon.src = t.favicon; icon.alt = ''; icon.onerror = () => { icon.replaceWith(glyph(t)); }; }
    else icon = glyph(t);
    const title = Object.assign(document.createElement('span'), { className: 't', textContent: t.isHome ? 'Nexora' : t.title });
    const x = Object.assign(document.createElement('button'), { className: 'x', textContent: '×', title: 'Close tab (⌘W)' });
    x.setAttribute('aria-label', 'Close tab');
    x.onclick = e => { e.stopPropagation(); shell.close(t.id); };
    el.onclick = () => shell.activate(t.id);
    el.onauxclick = e => { if (e.button === 1) shell.close(t.id); };
    el.append(icon, title, x);
    return el;
  }));
  const a = tabs.find(t => t.id === activeId);
  $('#back').disabled = !a || !a.canBack;
  $('#fwd').disabled = !a || !a.canForward;
  $('#reload').textContent = a && a.loading ? '×' : '↻';
  $('#reload').title = a && a.loading ? 'Stop loading' : 'Reload (⌘R)';
  if (document.activeElement !== url) url.value = a ? a.url : '';
}
function glyph(t) {
  return Object.assign(document.createElement('span'), { className: 'ico', textContent: t.loading ? '◜' : (t.isHome ? '◆' : '◦') });
}

shell.onState(s => { state = s; render(); });
shell.onFocusUrl(() => { url.focus(); url.select(); });
$('#new').onclick = () => shell.newTab();
$('#back').onclick = () => shell.back();
$('#fwd').onclick = () => shell.forward();
$('#reload').onclick = () => shell.reload();
$('#home').onclick = () => shell.home();
url.addEventListener('keydown', e => {
  if (e.key === 'Enter') { shell.go(url.value); url.blur(); }
  else if (e.key === 'Escape') { const a = state.tabs.find(t => t.id === state.activeId); url.value = a ? a.url : ''; url.blur(); }
});
url.addEventListener('focus', () => url.select());
url.addEventListener('blur', render);
// New tab with an empty bar: focus it so you can start typing right away.
