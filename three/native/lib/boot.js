// native tales / boot: ?tale=<name> loads ./tales/<name>/tale.js. A tale module builds its world on the papercraft
// harness and hands the film to lib/director.js; this file only picks the tale and reports a failed load on the page.
const Q = new URLSearchParams(location.search);
const tale = (Q.get('tale') || 'lion_mouse').replace(/[^a-z0-9_]/gi, '');
const fail = (e) => {
  console.error(e);
  const el = document.getElementById('load');
  if (el) { el.classList.remove('off'); el.textContent = '이야기를 열지 못했어요: ' + (e && e.message ? e.message : e); }
};
addEventListener('error', (e) => fail(e.error || e.message));
addEventListener('unhandledrejection', (e) => fail(e.reason));
import(`../tales/${tale}/tale.js`).catch(fail);
