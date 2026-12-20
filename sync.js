// Encrypted sync through one file in a private GitHub repository.
const REPO = 'stoa-sync', FILE = 'stoa.json', API = 'https://api.github.com';
const ITER = 600000;
// Keys, device settings and the running timer never leave the device.
const LOCAL = ['set', 'timer'];
const IDS = { weights: 'd', urges: 't', rules: 'id' };

export const portable = s => { const c = JSON.parse(JSON.stringify(s)); LOCAL.forEach(k => delete c[k]); return c; };
const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
const canon = x => Array.isArray(x) ? `[${x.map(canon)}]` : isObj(x) ? `{${Object.keys(x).sort().map(k => JSON.stringify(k) + ':' + canon(x[k]))}}` : JSON.stringify(x) ?? 'undefined';
export const same = (a, b) => canon(a) === canon(b);

// Three-way merge: base is what both sides last agreed on. first = this device has never synced.
export function merge(base, mine, theirs, first = !base, path = []) {
  const key = path.at(-1);
  if (same(mine, theirs) || same(theirs, base)) return mine;
  if (same(mine, base)) return theirs;
  if (mine === undefined || mine === null) return theirs;
  if (theirs === undefined || theirs === null) return mine;
  if (path.length === 1 && IDS[key]) {
    const id = IDS[key], map = a => Object.fromEntries((a || []).map(x => [x[id], x]));
    return Object.values(merge(map(base), map(mine), map(theirs), first, ['list', key])).sort((a, b) => a[id] < b[id] ? -1 : 1);
  }
  if (path.length === 1 && key === 'chat') {
    const old = new Set([...(base || []), ...theirs].map(canon));
    return [...theirs, ...mine.filter(x => !old.has(canon(x)))].slice(-60);
  }
  if (isObj(mine) && isObj(theirs)) {
    const b = isObj(base) ? base : {}, out = {};
    for (const k of new Set([...Object.keys(mine), ...Object.keys(theirs)])) {
      const v = merge(b[k], mine[k], theirs[k], first, [...path, k]); if (v !== undefined) out[k] = v;
    }
    return out;
  }
  if (path[0] === 'jobs' && (path[1] === 'apps' || path[1] === 'mins')) return first ? Math.max(mine, theirs) : Math.max(0, mine + theirs - (base || 0));
  if (key === 'note' && path[0] === 'days') return mine.includes(theirs) ? mine : theirs.includes(mine) ? theirs : `${theirs}\n${mine}`;
  return first ? theirs : mine;
}

const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const un64 = s => Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0));
const enc = new TextEncoder(), dec = new TextDecoder();
let cached = {};
async function keyFor(pass, salt) {
  const id = pass + '|' + b64(salt); if (cached.id === id) return cached.key;
  const raw = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITER }, raw, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  cached = { id, key }; return key;
}
async function seal(obj, pass, salt) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await keyFor(pass, salt), enc.encode(JSON.stringify(obj)));
  return JSON.stringify({ v: 1, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data)) });
}
async function unseal(text, pass) {
  const f = JSON.parse(text); if (f.v !== 1) throw new Error('The synced file is from a newer Stoa. Reload the app on this device.');
  const salt = un64(f.salt);
  try { return { salt, obj: JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un64(f.iv) }, await keyFor(pass, salt), un64(f.data)))) }; }
  catch { throw new Error('Wrong sync passphrase. Use the same one as on your other device.'); }
}

async function gh(cfg, path, opt = {}) {
  const r = await fetch(API + path, { ...opt, cache: 'no-store', headers: { Authorization: `Bearer ${cfg.token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } });
  if (r.status === 401) throw new Error('GitHub rejected the token. It may have expired.');
  if (r.status === 403 || r.status === 429) throw new Error('GitHub refused. Check that the token has Contents: Read and write.');
  return r;
}
export async function connect(token) {
  const u = await gh({ token }, '/user'); if (!u.ok) throw new Error('Could not read your GitHub account.');
  const repo = `${(await u.json()).login}/${REPO}`, r = await gh({ token }, `/repos/${repo}`);
  if (!r.ok) throw new Error(`The token can\u2019t see ${repo}. Give it access to that repository.`);
  if (!(await r.json()).private) throw new Error(`${repo} is public. Make it private first.`);
  return repo;
}
async function pull(cfg) {
  const r = await gh(cfg, `/repos/${cfg.repo}/contents/${FILE}`);
  if (r.status === 404) {
    // A missing file and lost access both give 404. Tell them apart before writing.
    if (!(await gh(cfg, `/repos/${cfg.repo}`)).ok) throw new Error('The sync repository can\u2019t be reached with this token.');
    return null;
  }
  if (!r.ok) throw new Error(`GitHub returned error ${r.status}.`);
  let j = await r.json(); const sha = j.sha;
  if (!j.content) { const g = await gh(cfg, `/repos/${cfg.repo}/git/blobs/${sha}`); if (!g.ok) throw new Error('The synced file could not be read.'); j = await g.json(); }
  return { sha, ...await unseal(dec.decode(un64(j.content)), cfg.pass) };
}

// apply(theirs) merges into the live state with no awaits, then returns the merged copy, or null if there is nothing to send.
export async function syncOnce(cfg, apply, sent) {
  for (let i = 0; i < 4; i++) {
    const remote = await pull(cfg), out = apply(remote?.obj ?? null);
    if (!out || (remote && same(out, remote.obj))) return;
    const body = JSON.stringify({ message: 'sync', content: b64(enc.encode(await seal(out, cfg.pass, remote?.salt ?? crypto.getRandomValues(new Uint8Array(16))))), ...(remote ? { sha: remote.sha } : {}) });
    const r = await gh(cfg, `/repos/${cfg.repo}/contents/${FILE}`, { method: 'PUT', body });
    if (r.ok) return sent(out);
    if (r.status !== 409 && r.status !== 422) throw new Error(`GitHub returned error ${r.status}.`);
  }
  throw new Error('Your other device is saving right now. Sync will try again.');
}
