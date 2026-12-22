// Teste pentru „Matematică – caietul meu”: băncile de întrebări (completitudine și corectitudine matematică),
// exersarea, testul, progresul salvat, date stricate în memorie, fundalul animat și pozele din caiet.
// Rulare: node --test tests/*.test.mjs   (cere depozitul `shared` alături și `npm install` făcut în el)
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import { deschide } from '../../shared/tests/pagina.mjs';

const HTML = path.resolve(import.meta.dirname, '../index.html');
const ROOT = path.resolve(import.meta.dirname, '..');
const GANCI = [
  // ceasul simulat: intervalele aplicației se rețin aici, iar testul le „declanșează” singur
  ['/* ================= FUNDALUL ANIMAT: constante (intervalul și lista de imagini) ================= */',
    'window.__timers=[];window.setInterval=(f,ms)=>{window.__timers.push({f,ms});return 0;};'
    + 'window.__later=[];const __st=window.setTimeout;window.setTimeout=(f,ms,...a)=>ms===8000?window.__later.push(f):__st(f,ms,...a);'],
  ['FUNDAL.api = { next, cur: () => cur, count: sc.length };\n})();',
    'window.__t={BANKS,FUNDAL,TEST_PER,numePereche,relatie8,pozCercuri,pozDreapta,SET};'],
];
const CONST = GANCI[0][0];
/** `cod` rulează în pagină înaintea scriptului aplicației (după modulele comune). */
const deschidePagina = (stocare, cod = '') => {
  const p = deschide(HTML, { ganci: cod ? [...GANCI, [CONST, cod]] : GANCI, stocare });
  after(() => p.w.close());
  return p;
};
const click = (p, el) => el.dispatchEvent(new p.w.MouseEvent('click', { bubbles: true }));
const text = (p, html) => { const t = p.d.createElement('template'); t.innerHTML = html; return t.content.textContent; };

/** Prinde întrebările trimise jucătorului comun, ca testul să știe răspunsurile. */
function prinde(p) {
  const prinse = [];
  const E = p.w.Exercitii, intrebare = E.intrebare, ruleaza = E.ruleaza;
  E.intrebare = (q, ...r) => { prinse.push(q); return intrebare(q, ...r); };
  E.ruleaza = (box, qs, ...r) => { prinse.push(...qs); return ruleaza(box, qs, ...r); };
  return prinse;
}
/** Răspunde la întrebarea curentă (mcq, adevărat/fals sau completare), corect sau greșit. */
function raspunde(p, root, q, corect, mod) {
  if (q.type === 'tf') {
    const val = corect ? q.answer : !q.answer;
    return click(p, [...root.querySelectorAll('.opt')].find(b => b.textContent === (val ? 'Adevărat' : 'Fals')));
  }
  if (q.type === 'fill') {
    const inp = root.querySelector('input.txt');
    inp.value = corect ? q.answers[0] : '-12345';
    if (mod === 'test') return inp.dispatchEvent(new p.w.Event('input', { bubbles: true }));
    return click(p, root.querySelector('.row .btn'));
  }
  const bun = text(p, q.options[q.answer]);
  const btns = [...root.querySelectorAll('.opt')];
  return click(p, corect ? btns.find(b => b.textContent === bun) : btns.find(b => b.textContent !== bun));
}

// ---------- matematică independentă de aplicație ----------
const g = (a, b) => b ? g(b, a % b) : a;
const l = (a, b) => a / g(a, b) * b;
const nd = n => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c; };
const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const fstr = n => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push(e > 1 ? p + sup(e) : '' + p); } return o.join(' · '); };
const set = a => a.length ? '{' + [...a].sort((x, y) => x - y).join('; ') + '}' : '∅';
const cerc2 = (r1, r2, d) => { const M = Math.max(r1, r2), m = Math.min(r1, r2); return d === 0 ? 'concentrice' : d > M + m ? 'exterioare' : d === M + m ? 'tangente exterior' : d > M - m ? 'secante' : d === M - m ? 'tangente interior' : 'interioare'; };

/** Recalculează, independent, răspunsul întrebărilor care poartă „meta” și îl compară cu cel din aplicație. */
function verifica(x) {
  const m = x.meta; if (!m) return;
  const dat = x.type === 'fill' ? x.answers[0] : x.type === 'tf' ? x.answer : x.answer;
  const eq = (calc) => assert.equal(String(dat), String(typeof calc === 'number' ? Math.round(calc * 1e6) / 1e6 : calc), `${m.k}: ${x.q}`);
  switch (m.k) {
    case 'gcd': if (x.type === 'tf') { assert.equal(x.answer, m.claim === m.nums.reduce(g)); } else eq(m.nums.reduce(g)); assert.equal(m.v, m.nums.reduce(g)); break;
    case 'lcm': eq(m.nums.reduce(l)); break;
    case 'prod': eq(m.g * m.l); break;
    case 'ndiv': eq(nd(m.n)); break;
    case 'dprop': eq(nd(m.n) - 2); break;
    case 'fact': eq(fstr(m.n)); break;
    case 'prim': { let c = 0; for (let i = 1; i <= m.v; i++) if (m.v % i === 0) c++; assert.equal(c, 2); eq(m.v); break; }
    case 'mult': assert.equal(m.v % m.d, 0); eq(m.v); break;
    case 'coprime': assert.equal(g(m.pair[0], m.pair[1]), 1); assert.equal(dat, `(${m.pair[0]}, ${m.pair[1]})`); break;
    case 'sumgcd': { let c = 0; for (let a = 1; a < m.S; a++) { const b = m.S - a; if (a < b && g(a, b) === m.d) c++; } eq(c); break; }
    case 'ndivsol': { let c = 0; for (let n = 0; n <= m.m; n++) if (m.m % (n + m.d) === 0) c++; eq(c); break; }
    case 'propcard': { let c = 0; for (let n = 0; n <= m.m; n++) if (m.a * n + m.b <= m.m) c++; eq(c); break; }
    case 'subm': eq(2 ** m.n); break;
    case 'incl': eq(m.a + m.b - m.c); break;
    case 'incl2': eq(m.a + m.b - m.u); break;
    case 'op': {
      const A = new Set(m.A), B = new Set(m.B);
      const r = { 'A ∪ B': [...new Set([...A, ...B])], 'A ∩ B': [...A].filter(v => B.has(v)), 'A \\ B': [...A].filter(v => !B.has(v)), 'B \\ A': [...B].filter(v => !A.has(v)) }[m.op];
      eq(set(r)); break;
    }
    case 'pdin': eq(m.x * m.p / 100); break;
    case 'praport': eq(m.y * 100 / m.x); break;
    case 'numar': eq(m.y * 100 / m.p); break;
    case 'cresc': eq(m.x + m.x * m.p / 100); break;
    case 'scad': eq(m.x - m.x * m.p / 100); break;
    case 'succ': eq(m.x * (1 + m.p / 100) * (1 - m.p / 100)); break;
    case 'simp': assert.equal(m.a * m.n, m.b * m.m); assert.equal(dat, `${m.m}/${m.n}`); assert.equal(g(m.m, m.n), 1); break;
    case 'scara': eq(m.d * m.S / 100000); break;
    case 'promil': eq(m.n * m.x / 1000); break;
    case 'prop': { const [a, b, c, d] = m.t; assert.equal(a * d, b * c); eq(m.t[m.pos]); break; }
    case 'propcheck': { const [a, b, c, d] = m.t; assert.equal(a * d, b * c); break; }
    case 'propcheck2': { const [a, b, c, d] = m.t; eq(a * d === b * c); break; }
    case 'extmezi': { const [a, b, c, d] = m.t; eq(m.ask === 'extremii' ? `${a} și ${d}` : `${b} și ${c}`); break; }
    case 'sir': { const s = m.r[0] + m.r[1] + m.r[2]; eq(m.r[m.j] * m.S / s); break; }
    case 'sircoef': eq(m.r[0] * m.S / (m.r[0] + 2 * m.r[1] - m.r[2])); break;
    case 'deriv': { const [a, b, c, d] = m.t; assert.equal(a * d, b * c); break; }
    case 'sumterm': { const [a, b, c, d] = m.t; assert.equal(a * d, b * c); assert.equal((a + c) * m.q, (b + d) * m.p); break; }
    case 'compl': eq(90 - m.x); break;
    case 'suppl': eq(180 - m.x); break;
    case 'vert': eq(m.x + '°'); break;
    case 'adj': eq(180 - m.x); break;
    case 'jur': eq(360 - m.a - m.b - m.c); assert.ok(m.v > 0); break;
    case 'ratio': { const S = m.tip === 'c' ? 90 : 180; assert.equal(S % (m.kk + 1), 0); eq(m.kk * S / (m.kk + 1)); break; }
    case 'bis': eq(m.x / 2); break;
    case 'bis2': eq((m.a + m.b) / 2); break;
    case 'lin': assert.equal(m.m * m.x + m.n, m.v); eq(m.x); break;
    case 'complgol': eq(false); break;
    case 'pereche': eq(m.v); break;
    case 'unghi8': eq(m.v); assert.ok(m.v > 0 && m.v < 180); break;
    case 'criteriu': eq(m.ty === 'c' ? m.x === m.y : m.x + m.y === 180); break;
    case 'med': case 'simetric': eq(`${m.v}` ); break;
    case 'mijloc': eq(m.ab / 2); break;
    case 'midseg': eq((m.ab + m.bc) / 2); break;
    case 'ratios': { const S = m.R.reduce((a, b) => a + b); assert.equal(180 % S, 0); eq(m.R[m.j] * 180 / S); break; }
    case 'diam': eq(2 * m.r); break;
    case 'raza': eq(m.d / 2); break;
    case 'punct': eq(m.om < m.r ? 'în interiorul cercului' : m.om === m.r ? 'pe cerc' : 'în exteriorul cercului'); break;
    case 'arc': eq(m.arc === 'mic' ? m.x : 360 - m.x); break;
    case 'dc': eq(m.h > m.r ? 'exterioară' : m.h === m.r ? 'tangentă' : 'secantă'); break;
    case 'c2': eq(cerc2(m.r1, m.r2, m.d)); break;
    case 'tang': eq(m.ext ? m.r1 + m.r2 : m.r1 - m.r2); break;
    default: assert.fail('meta necunoscută: ' + m.k);
  }
}

test('băncile: fiecare întrebare e completă (răspuns printre variante, fără dubluri, cu explicație), de multe ori la rând', () => {
  const { w } = deschidePagina({});
  const { BANKS } = w.__t;
  assert.equal(BANKS.length, 9);
  for (const b of BANKS) {
    for (let rep = 0; rep < 60; rep++) {
      const qs = b.make();
      assert.ok(qs.length >= 8, `${b.id}: doar ${qs.length} întrebări`);
      assert.equal(new Set(qs.map(x => x.q)).size, qs.length, `${b.id}: enunțuri identice în aceeași bancă`);
      for (const x of qs) {
        assert.ok(x.q && x.explain && x.explain.length > 3, `${b.id}: fără enunț sau explicație (${x.q})`);
        assert.doesNotMatch(x.q + (x.options || []).join() + x.explain + (x.answers || []).join(), /\*\*|undefined|\bnull\b|NaN|Infinity|\[object|\{\{/, `${b.id}: ${x.q}`);
        if (x.type === 'tf') assert.equal(typeof x.answer, 'boolean', x.q);
        else if (x.type === 'fill') { assert.ok(x.answers.length && x.answers.every(a => /^-?\d+$/.test(a)), `${b.id}: răspuns de completat neîntreg la ${x.q}`); }
        else {
          assert.ok(x.options.length >= 3, `${b.id}: puține variante la ${x.q}`);
          assert.ok(x.options.includes(x.answer), `${b.id}: răspunsul „${x.answer}” nu e printre variante (${x.q})`);
          assert.equal(new Set(x.options).size, x.options.length, `${b.id}: variante duplicate la ${x.q}`);
        }
      }
    }
  }
});

test('băncile: răspunsurile calculate sunt corecte matematic (recalculate independent), de multe ori', () => {
  const { w } = deschidePagina({});
  let verificate = 0;
  for (let rep = 0; rep < 120; rep++) for (const b of w.__t.BANKS) if (b.id !== 'all') for (const x of b.make()) { verifica(x); if (x.meta) verificate++; }
  assert.ok(verificate > 3000, 'prea puține întrebări verificate: ' + verificate);
});

test('băncile: întrebările se schimbă de la o generare la alta (numere diferite) și testul găsește destule în fiecare', () => {
  const { w } = deschidePagina({});
  const { BANKS, TEST_PER } = w.__t;
  for (const b of BANKS.filter(b => b.id !== 'all')) {
    const prime = new Set(b.make().map(x => x.q));
    const a2 = b.make().filter(x => !prime.has(x.q));
    assert.ok(a2.length >= 4, `${b.id}: aproape aceleași întrebări la a doua generare`);
    assert.ok(b.make().length >= TEST_PER[b.id], b.id);
  }
  assert.equal(Object.values(TEST_PER).reduce((s, n) => s + n, 0), 30);
  const toate = BANKS.find(b => b.id === 'all').make().length;
  assert.ok(toate > 100, 'toate: ' + toate);
});

test('cercuri, drepte și unghiuri: funcțiile din aplicație dau aceleași poziții ca recalcularea independentă', () => {
  const { w } = deschidePagina({});
  const { pozCercuri, pozDreapta, numePereche, relatie8 } = w.__t;
  for (let r1 = 1; r1 <= 8; r1++) for (let r2 = 1; r2 <= 8; r2++) for (let d = 0; d <= 18; d++) assert.equal(pozCercuri(r1, r2, d), cerc2(r1, r2, d), `${r1},${r2},${d}`);
  assert.equal(pozDreapta(3, 4), 'secantă'); assert.equal(pozDreapta(4, 4), 'tangentă'); assert.equal(pozDreapta(5, 4), 'exterioară');
  // perechile de unghiuri din tabelul din caiet (∢1–∢8)
  const pereche = t => { const o = []; for (let i = 1; i <= 8; i++) for (let j = i + 1; j <= 8; j++) if (numePereche(i, j) === t) o.push(`${i}-${j}`); return o.sort().join(); };
  assert.equal(pereche('alterne interne'), '3-5,4-6');
  assert.equal(pereche('alterne externe'), '1-7,2-8');
  assert.equal(pereche('corespondente'), '1-5,2-6,3-7,4-8');
  assert.equal(pereche('interne de aceeași parte'), '3-6,4-5');
  assert.equal(pereche('externe de aceeași parte'), '1-8,2-7');
  for (const [i, j] of [[1, 5], [3, 5], [1, 7], [1, 3]]) assert.equal(relatie8(i, j), 'congruente', `${i},${j}`);
  for (const [i, j] of [[4, 5], [3, 6], [1, 8], [1, 2]]) assert.equal(relatie8(i, j), 'suplimentare', `${i},${j}`);
});

test('teoria: toate pozele din pagină există, sunt WebP sub 150 KB și au dimensiuni și text alternativ', () => {
  const { d } = deschidePagina({});
  const imgs = [...d.querySelectorAll('.ph img')];
  assert.ok(imgs.length >= 40, 'poze: ' + imgs.length);
  for (const im of imgs) {
    const f = path.join(ROOT, im.getAttribute('src'));
    assert.ok(fs.existsSync(f), 'lipsește ' + f);
    assert.ok(fs.statSync(f).size <= 150 * 1024, f);
    assert.ok(/\.webp$/.test(f) && im.getAttribute('width') && im.getAttribute('height') && im.getAttribute('alt').length > 10, f);
  }
  const det = [...d.querySelectorAll('details.ph')];
  assert.equal(det.length, 21);
  assert.ok(det.every(x => !x.open && /Vezi pagina din caiet/.test(x.querySelector('summary').textContent)), 'pozele trebuie să fie ascunse implicit');
  const fisiere = fs.readdirSync(path.join(ROOT, 'img'));
  assert.equal(fisiere.length, new Set(imgs.map(i => i.getAttribute('src'))).size, 'poze nefolosite sau lipsă în pagină');
  // capitolele, figurile și uneltele interactive s-au desenat
  assert.equal(d.querySelectorAll('h2.cap').length, 9);
  assert.equal(d.querySelectorAll('#capnav button').length, 9);
  for (const el of d.querySelectorAll('[data-w],[data-f]')) assert.ok(el.querySelector('svg, input'), 'nerandat: ' + (el.dataset.w || el.dataset.f));
});

test('teoria: uneltele interactive răspund (Venn, factori primi, c.m.m.d.c., cercuri)', () => {
  const p = deschidePagina({});
  const { d, w } = p;
  const venn = d.querySelector('[data-w=venn]');
  click(p, venn.querySelector('[data-op="A ∩ B"]'));
  assert.equal(venn.querySelector('.res').textContent, 'A ∩ B = {1; 3}');
  click(p, venn.querySelector('[data-op="A ∪ B"]'));
  assert.equal(venn.querySelector('.res').textContent, 'A ∪ B = {1; 2; 3; 4; 5; 8}');
  const fact = d.querySelector('[data-w=fact]'), inp = fact.querySelector('input');
  inp.value = '800'; inp.dispatchEvent(new w.Event('input'));
  assert.match(fact.querySelector('.res').textContent, /800 = 2⁵ · 5² · D\(800\) = \(5 \+ 1\) · \(2 \+ 1\) = 18 divizori/);
  const cmm = d.querySelector('[data-w=cmm]'), [a, b] = cmm.querySelectorAll('input');
  a.value = '336'; b.value = '360'; a.dispatchEvent(new w.Event('input'));
  assert.match(cmm.querySelector('.res').textContent, /\(336, 360\) = 24 · \[336, 360\] = 5040/);
  const c2 = d.querySelector('[data-w=c2]');
  const set = (k, v) => { const i = c2.querySelector(`[data-k=${k}]`); i.value = v; i.dispatchEvent(new w.Event('input')); };
  set('a', 3); set('b', 5); set('d', 8);
  assert.match(c2.querySelector('.res').textContent, /tangente exterior/);
  set('d', 2);
  assert.match(c2.querySelector('.res').textContent, /tangente interior/);
  set('d', 0);
  assert.match(c2.querySelector('.res').textContent, /concentrice/);
  assert.deepEqual(p.erori, []);
});

test('exersare: răspuns corect crește scorul, greșit nu, pentru toate cele trei tipuri de întrebări', () => {
  const p = deschidePagina({});
  const prinse = prinde(p);
  const sel = p.d.querySelector('#pBank'), box = p.d.querySelector('#pBox');
  const tipuri = new Set();
  let ok = 0, tot = 0;
  for (const id of ['mult', 'div', 'rap', 'prop', 'ung', 'par', 'perp', 'cerc', 'all']) {
    sel.value = id; sel.dispatchEvent(new p.w.Event('change'));
    assert.equal(p.d.querySelector('#pScore').textContent, '0 / 0');
    ok = tot = 0;
    for (let k = 0; k < 14; k++) {
      const q = prinse.at(-1); tipuri.add(q.type || 'mcq');
      const corect = k % 3 !== 2;
      raspunde(p, box, q, corect, 'exersare');
      tot++; if (corect) ok++;
      assert.equal(p.d.querySelector('#pScore').textContent, `${ok} / ${tot}`, `${id} #${k} (${q.type}) ${q.q}`);
      assert.ok(box.querySelector(corect ? '.fb.ok' : '.fb.bad'));
      const urm = [...box.querySelectorAll('button')].find(b => /Următoarea/.test(b.textContent));
      assert.ok(urm && urm.style.display !== 'none');
      click(p, urm);
    }
  }
  assert.deepEqual([...tipuri].sort(), ['fill', 'mcq', 'tf']);
  assert.deepEqual(p.erori, []);
});

function dati(p, corect) {
  const prinse = prinde(p);
  click(p, p.d.querySelector('#tGo'));
  const box = p.d.querySelector('#tBox');
  const total = prinse.length;
  for (let k = 0; k < total; k++) {
    raspunde(p, box, prinse[k], corect, 'test');
    click(p, [...box.querySelectorAll('.row .btn')].at(-1)); // „Înainte” sau, la ultima, „Termină”
  }
  return { total, text: box.textContent };
}

test('testul: toate corecte dau nota 10, XP și zile la rând salvate, insigna după 3 teste', () => {
  const p = deschidePagina({});
  const { total, text: t } = dati(p, true);
  assert.equal(total, 30);
  assert.match(t, /30 \/ 30/);
  assert.match(t, /nota 10\.00/);
  const salvat = JSON.parse(p.w.localStorage.getItem('matcaiet-xp'));
  assert.ok(salvat.xp > 0, 'XP salvat: ' + salvat.xp);
  assert.ok(salvat.zile.serie >= 1);
  assert.ok(!salvat.insigne.mate, 'insigna nu vine după un singur test');
  for (let i = 0; i < 2; i++) dati(p, true);
  assert.ok(JSON.parse(p.w.localStorage.getItem('matcaiet-xp')).insigne.mate, 'insigna „Matematician” după 3 teste cu nota peste 9');
  assert.deepEqual(p.erori, []);
});

test('testul: toate greșite dau nota 1 și nicio insignă de test', () => {
  const p = deschidePagina({});
  const { total, text: t } = dati(p, false);
  assert.match(t, new RegExp(`0 / ${total}`));
  assert.match(t, /nota 1\.00/);
  const salvat = JSON.parse(p.w.localStorage.getItem('matcaiet-xp') || '{}');
  assert.ok(!(salvat.insigne && salvat.insigne.mate));
  assert.deepEqual(p.erori, []);
});

test('progresul salvat se păstrează la redeschiderea paginii', () => {
  const stare = { xp: 120, ok: 10, run: 0, maxRun: 0, insigne: {}, c: {}, zile: { ultima: '2026-12-01', serie: 2, max: 2 } };
  const p = deschidePagina({ 'matcaiet-xp': stare });
  assert.equal(JSON.parse(p.w.localStorage.getItem('matcaiet-xp')).xp, 120);
  assert.ok(p.d.querySelector('.rc-chip'), 'plăcuța de nivel e în antet');
  assert.match(p.d.querySelector('.rc-chip').getAttribute('aria-label'), /120 XP/);
  assert.deepEqual(p.erori, []);
});

test('date stricate în memorie nu strică pagina (progres, temă)', () => {
  for (const s of [{ 'matcaiet-xp': '{rupt' }, { 'matcaiet-xp': '[1,2' , 'matcaiet-tema': 'nimic' }, { 'matcaiet-xp': 'null' }]) {
    const p = deschidePagina(s);
    assert.ok(p.d.querySelector('#pBox .opt, #pBox input'));
    assert.equal(p.d.documentElement.dataset.theme, undefined);
    assert.deepEqual(p.erori, [], JSON.stringify(s));
  }
});

test('tema: butonul comută luminos/întunecat și alegerea se salvează', () => {
  const p = deschidePagina({ 'matcaiet-tema': 'dark' });
  assert.equal(p.d.documentElement.dataset.theme, 'dark');
  click(p, p.d.querySelector('#tema'));
  assert.equal(p.d.documentElement.dataset.theme, 'light');
  assert.equal(p.w.localStorage.getItem('matcaiet-tema'), 'light');
});

test('navigarea: filele schimbă secțiunea afișată', () => {
  const p = deschidePagina({});
  for (const t of ['exersez', 'test', 'teorie']) {
    click(p, p.d.querySelector(`#nav [data-tab="${t}"]`));
    assert.deepEqual([...p.d.querySelectorAll('main section.active')].map(s => s.id), [t]);
  }
});

// ---------- fundalul animat ----------
test('fundal: 11 scene originale, cu an și legendă, intervalul de 15 s și lista sunt într-o constantă', () => {
  const { w, d } = deschidePagina({});
  const { FUNDAL } = w.__t;
  assert.equal(FUNDAL.interval, 15000);
  assert.ok(FUNDAL.scene.length >= 10);
  assert.equal(new Set(FUNDAL.scene.map(s => s.id)).size, FUNDAL.scene.length);
  for (const s of FUNDAL.scene) {
    assert.ok(Number.isInteger(s.an) && s.an > 1800 && s.an < 2000, s.id);
    assert.ok(s.cap.length > 30 && s.cap.length < 260, s.id);
    assert.ok(s.svg.includes('<rect') && s.svg.length > 800, s.id);
  }
  assert.equal(d.querySelectorAll('#bgscenes svg').length, FUNDAL.scene.length);
  assert.equal(d.querySelectorAll('#bgscenes svg.on').length, 1);
  assert.ok(d.querySelector('#bgscenes').getAttribute('aria-hidden') === 'true');
  assert.match(d.querySelector('#bcap').textContent, /^\d{4} · /);
});

test('fundal: la fiecare 15 s se schimbă imaginea și legenda (ceas simulat), fără repetări imediate, pe toată lista', () => {
  const p = deschidePagina({});
  const { FUNDAL } = p.w.__t, d = p.d;
  const tic = p.w.__timers.filter(t => t.ms === 15000);
  assert.equal(tic.length, 1, 'exact un interval de 15 s');
  const activ = () => [...d.querySelectorAll('#bgscenes svg')].findIndex(s => s.classList.contains('on'));
  const vazute = new Set([activ()]);
  let prev = activ(), prevCap = d.querySelector('#bcap').textContent;
  for (let k = 0; k < FUNDAL.scene.length * 3; k++) {
    tic[0].f();
    const acum = activ();
    assert.notEqual(acum, prev, 'aceeași imagine de două ori la rând, la pasul ' + k);
    assert.notEqual(d.querySelector('#bcap').textContent, prevCap);
    assert.equal(d.querySelector('#bcap').textContent, `${FUNDAL.scene[acum].an} · ${FUNDAL.scene[acum].cap}`);
    assert.equal(d.querySelectorAll('#bgscenes svg.on').length, 1);
    vazute.add(acum); prev = acum; prevCap = d.querySelector('#bcap').textContent;
  }
  assert.equal(vazute.size, FUNDAL.scene.length, 'toate imaginile apar');
  assert.deepEqual(p.erori, []);
});

test('fundal: nu se schimbă cât pagina e ascunsă sau când se cere mișcare redusă', () => {
  const ascuns = deschidePagina({});
  Object.defineProperty(ascuns.d, 'hidden', { value: true, configurable: true });
  const a0 = ascuns.d.querySelector('#bcap').textContent;
  for (let k = 0; k < 5; k++) ascuns.w.__timers.find(t => t.ms === 15000).f();
  assert.equal(ascuns.d.querySelector('#bcap').textContent, a0);
  Object.defineProperty(ascuns.d, 'hidden', { value: false, configurable: true });
  ascuns.w.__timers.find(t => t.ms === 15000).f();
  assert.notEqual(ascuns.d.querySelector('#bcap').textContent, a0, 'după ce pagina redevine vizibilă, imaginea se schimbă');
});

test('fundal: cu mișcare redusă cerută, imaginea nu se schimbă', () => {
  const p = deschidePagina({}, 'window.matchMedia=q=>({matches:/reduced-motion/.test(q),media:q,addEventListener(){},removeEventListener(){}});');
  const cap = p.d.querySelector('#bcap').textContent;
  const tic = p.w.__timers.find(t => t.ms === 15000);
  for (let k = 0; k < 5; k++) tic.f();
  assert.equal(p.d.querySelector('#bcap').textContent, cap);
  assert.deepEqual(p.erori, []);
});

test('fundal: vălul și tranzițiile sunt în CSS, iar la tipărire fundalul dispare', () => {
  const html = fs.readFileSync(HTML, 'utf8');
  assert.match(html, /@media\(prefers-reduced-motion:reduce\)\{[^}]*transition:none!important/);
  assert.match(html, /@media print\{[\s\S]*?#bgscenes[^{}]*\{display:none!important\}/);
  assert.match(html, /color-mix\(in srgb,var\(--paper\) 62%,transparent\)/, 'văl peste fundal');
});

test('fundal: legenda se retrage după câteva secunde și revine la imaginea următoare', () => {
  const p = deschidePagina({});
  const cap = p.d.querySelector('#bcap');
  assert.equal(p.w.__t.FUNDAL.captionMs, 8000);
  assert.equal(cap.style.opacity, '1');
  p.w.__later.at(-1)();
  assert.equal(cap.style.opacity, '0');
  p.w.__timers.find(t => t.ms === 15000).f();
  assert.equal(cap.style.opacity, '1');
});

test('statistici: răspunsurile din exersare și test se jurnalizează pe capitolul întrebării', () => {
  const p = deschidePagina({});
  const prinse = prinde(p);
  const nume = p.w.__t.BANKS.filter(b => b.id !== 'all').map(b => b.name);
  const stat = () => JSON.parse(p.w.localStorage.getItem('stat:mate') || '{"n":0,"s":{}}');
  const sel = p.d.querySelector('#pBank');
  sel.value = 'prop'; sel.dispatchEvent(new p.w.Event('change'));
  raspunde(p, p.d.querySelector('#pBox'), prinse.at(-1), true, 'exersare');
  assert.equal(stat().n, 1);
  assert.deepEqual(Object.keys(stat().s), ['4. Proporții']);
  dati(p, true);
  assert.equal(stat().n, 31);
  const sectiuni = Object.keys(stat().s);
  assert.ok(sectiuni.length >= 8 && sectiuni.every(x => nume.includes(x)), sectiuni.join(' | '));
  assert.deepEqual(p.erori, []);
});

test('un modul comun care nu se încarcă nu oprește restul paginii', () => {
  for (const modul of ['Statistici', 'Robotel', 'Recompense', 'Exercitii']) {
    const p = deschidePagina({}, `delete window.${modul};`);
    assert.equal(p.d.querySelectorAll('#bgscenes svg').length, 11, modul + ': fără fundal');
    assert.deepEqual(p.erori, [], modul);
  }
  const p = deschidePagina({}, 'delete window.Exercitii;');
  assert.match(p.d.querySelector('#pBox').textContent, /nu s-au putut încărca/);
  assert.ok(p.d.querySelector('#tGo').disabled);
});

test('antetul: butonul de temă și plăcuța de nivel stau în același rând (nu se suprapun)', () => {
  const { d } = deschidePagina({});
  assert.deepEqual([...d.querySelector('.hbtn').children].map(c => c.id || c.className.split(' ')[0]), ['tema', 'rc-chip']);
});

test('pozele din caiet se pot mări și închide de la tastatură', () => {
  const p = deschidePagina({});
  const img = p.d.querySelector('.ph img'), lb = p.d.querySelector('#lb');
  assert.equal(img.tabIndex, 0);
  assert.equal(img.getAttribute('role'), 'button');
  const tasta = (el, key) => el.dispatchEvent(new p.w.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  for (const key of ['Enter', ' ']) {
    tasta(img, key);
    assert.ok(lb.classList.contains('on'), 'deschisă cu ' + key);
    assert.equal(lb.querySelector('img').src, img.src);
    tasta(p.d.body, 'Escape');
    assert.ok(!lb.classList.contains('on'));
  }
  click(p, img); click(p, lb.querySelector('button'));
  assert.ok(!lb.classList.contains('on'));
  assert.deepEqual(p.erori, []);
});

test('geometrie: figura folosește literele din caiet, iar corecturile se potrivesc cu ea', () => {
  const { d } = deschidePagina({});
  const fig = d.querySelector('[data-f=vert]');
  assert.match(fig.textContent, /Dreptele AD și BC .*∢AOB ≡ ∢COD .*∢AOC ≡ ∢BOD/);
  assert.match(fig.closest('.card').querySelector('.warn').textContent, /∢AOC ≡ ∢BOD/);
  assert.match(d.querySelector('#teorie').textContent, /¼∢COD = ½∢DOE .*∢DOE = 2·∢AOB/s);
});

test('conținut: nicio urmă vizibilă de „AI”, fără trimitere de date în afara site-ului', () => {
  const html = fs.readFileSync(HTML, 'utf8');
  const vizibil = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  assert.doesNotMatch(vizibil, /\bAI\b|Claude|Anthropic|inteligen[țt]ă artificială/);
  assert.doesNotMatch(html, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|navigator\.sendBeacon/);
  const externe = [...html.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)].map(m => m[1]);
  for (const u of externe) assert.match(u, /^https:\/\/talantul-in-negot\.github\.io\/shared\//, u);
});
