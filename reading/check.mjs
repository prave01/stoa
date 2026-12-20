// Checks reading/log.json. Usage: node reading/check.mjs [YYYY-MM-DD that must exist]
import { readFileSync } from 'node:fs';
const bad = [], need = (ok, m) => { if (!ok) bad.push(m); };
const str = (x, max) => typeof x === 'string' && x.trim().length > 0 && x.length <= max;
const log = JSON.parse(readFileSync(new URL('./log.json', import.meta.url), 'utf8'));
const DATE = /^\d{4}-\d{2}-\d{2}$/, seen = new Map();
need(log.v === 1 && Array.isArray(log.days), 'top level must be {"v":1,"days":[...]}');
need(log.days.length <= 60, 'keep at most 60 days');
log.days.forEach((d, i) => {
  const at = `day ${d.date}`;
  need(DATE.test(d.date), `${at}: bad date`);
  need(i === 0 || log.days[i - 1].date > d.date, `${at}: days must be newest first, one per date`);
  need(str(d.theme, 80), `${at}: theme`); need(str(d.why, 400), `${at}: why`);
  need(Array.isArray(d.items) && d.items.length >= 1 && d.items.length <= 4, `${at}: 1 to 4 items`);
  for (const x of d.items || []) {
    need(['read', 'watch'].includes(x.kind), `${at}: kind must be read or watch`);
    need(str(x.title, 200) && str(x.source, 80) && str(x.why, 400) && str(x.lookFor, 400), `${at}: item text missing or too long`);
    need(x.published === null || str(x.published, 20), `${at}: published must be text or null`);
    need(Number.isInteger(x.minutes) && x.minutes >= 3 && x.minutes <= 50, `${at}: item minutes`);
    let u; try { u = new URL(x.url); } catch { /* reported below */ }
    need(u?.protocol === 'https:' && !u.username, `${at}: url must be https`);
    const key = u && u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/$/, '') + (u.searchParams.get('v') || '');
    need(!seen.has(key), `${at}: ${x.url} was already used on ${seen.get(key)}`); seen.set(key, d.date);
  }
  need(str(d.practice?.task, 600) && Number.isInteger(d.practice?.minutes), `${at}: practice`);
  need(Array.isArray(d.questions) && d.questions.length >= 2 && d.questions.length <= 3 && d.questions.every(q => str(q.q, 300) && str(q.a, 800)), `${at}: 2 or 3 questions with answers`);
  const total = (d.items || []).reduce((a, x) => a + x.minutes, 0) + (d.practice?.minutes || 0);
  need(total >= 40 && total <= 60, `${at}: total is ${total} minutes, must be 40 to 60`);
});
const want = process.argv[2]; if (want) need(log.days[0]?.date === want, `newest day must be ${want}`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`ok: ${log.days.length} days`);
