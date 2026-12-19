// Run with Node.js. The small DOM doubles exercise expression selection, not layout.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const html = fs.readFileSync(path.join(__dirname, '..', 'ShieldOS.html'), 'utf8');
const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)];
for (const [, attrs, source] of scripts) {
  if (attrs.includes('application/json')) JSON.parse(source);
  else new vm.Script(source);
}

const src = scripts.at(-1)[2];
function block(from, to) {
  const start = src.indexOf(from);
  const end = src.indexOf(to, start + 1);
  assert(start >= 0 && end > start, 'Missing block ' + from);
  return src.slice(start, end);
}
function element() {
  return {
    style: {}, hidden: true, classList: { toggle() {} },
    querySelector(tag) { return this[tag] ??= element(); },
    prepend(img) { this.img = img; },
    removeAttribute(key) { delete this[key]; }
  };
}
const nodes = new Map();
function $(id) {
  if (!nodes.has(id)) nodes.set(id, element());
  return nodes.get(id);
}
$('shieldunIcon').src = html.match(/id="shieldunIcon"[^>]+src="([^"]+)"/)[1];
const context = {
  $, window: { addEventListener() {} }, desktopPrefs: { buddy: 'on' },
  document: { createElement: element }, launcherEdit: false, performance,
  phase: 'desk', notifications: [], toastQueue: [], unread: 0,
  playNotificationSound() {}, renderNotifications() {}, toastPump() {}
};
const components = [
  block('const buddySessionChoices=', 'function buddySync('),
  block('function buddyDecorateToast(', 'function buddyAsk('),
  block('function notify(', 'function resetNotifications('),
  block('function shellFullRender(', 'function shellFullShow('),
  'Object.assign(this, { buddyLines, buddyEggs, buddyFaces });'
];
vm.runInNewContext(components.join('\n'), context);
const { buddyLines, buddyEggs, buddyFaces } = context;
assert.equal(Object.keys(buddyLines).length, 33);
assert.equal(Object.keys(buddyEggs).length, 7);
assert.deepEqual(Object.keys(buddyLines).sort(), Object.keys(buddyFaces).sort());
// Reference digest of the 0.14.44 dialogue, including the seven search replies.
const digest = crypto.createHash('sha256').update(JSON.stringify([buddyLines, buddyEggs])).digest('hex');
assert.equal(digest, '3f6f8f8159ec4ee5c57316b1e6e9ef9746b357e3259780bbb7727be218d7bbec');
for (const key of Object.keys(buddyLines)) context.notify('Shieldun', key, false, key);
assert.equal(context.toastQueue.length, 33);
for (const n of context.toastQueue) {
  assert(n.text.endsWith(buddyLines[n.detail]));
  assert(Number.isInteger(n.face) && n.face >= 0 && n.face <= 10);
  assert.equal(n.face, buddyFaces[n.detail]);
  const toast = element();
  context.buddyDecorateToast(toast, n.face);
  assert.equal(toast.img.style.objectPosition, '50% ' + n.face * 10 + '%');
}
context.shellFullRender();
assert.equal($('shellFullPortrait').style.objectPosition, '50% 20%');
assert($('shellFullText').textContent.startsWith('Pfiou…'));
const faces = { callie: 10, marie: 7, splatoon: 4, windows: 5, 'wii u': 1, 'shield-77': 5, 'ai slop': 9 };
for (const [q, index] of Object.entries(faces)) {
  context.buddySearchRender(q, 0);
  assert.equal($('buddySearch').span.textContent, buddyEggs[q]);
  assert.equal($('buddySearch').img.style.objectPosition, '50% ' + index * 10 + '%');
}
context.desktopPrefs.buddy = 'off';
context.shellFullRender();
assert($('shellFullPortrait').hidden);
context.buddySearchRender('callie', 0);
assert($('buddySearch').hidden);
console.log('PASS Shieldun — dialogue, notifications, fullscreen, search and opt-out');
