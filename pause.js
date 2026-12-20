// Runs in Safari, which can't see the home-screen app's data, so it stands alone.
const $ = id => document.getElementById(id);
let timer;
function count(ms, show, done) {
  const end = Date.now() + ms; clearInterval(timer);
  const step = () => { const s = Math.ceil((end - Date.now()) / 1000); if (s > 0) show(s); else { clearInterval(timer); done(); } };
  step(); timer = setInterval(step, 500);
}
count(30000, s => { $('t').textContent = s + ' seconds'; }, () => { $('t').textContent = 'You\u2019ve had 30 seconds to choose.'; $('o').hidden = false; });
$('u').onclick = () => {
  $('o').hidden = true;
  document.querySelector('h1').textContent = 'Put the phone down and leave the room.';
  count(600000, s => { $('t').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, () => { $('t').textContent = 'Ten minutes done. If it\u2019s still strong, go where people are.'; });
};
