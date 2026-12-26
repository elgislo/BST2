// Prófar hermunina í Þörmunum: node src/taugakerfi/tharmaprof.mjs [--tolur]
import { nyr, skref, nidur, upp, L, netHradi } from './tharma-likan.ts'
const DT = 1 / 60
let villur = 0
const krefjast = (v, t) => { if (!v) { villur++; console.log('VILLA', t) } else console.log('ok   ', t) }
/** Handahófskennt pikk: tvö pikk á sekúndu hvar sem er á þarminum. */
function slembi(fro, tidni = 4) {
  let r = fro; const rnd = () => { r = (r * 1664525 + 1013904223) >>> 0; return r / 4294967296 }
  const s = nyr(); let nast = 0
  while (!s.lok && s.t < 120) { s.stjorn = 'thu'; if (s.t >= nast) { nast = s.t + 1 / tidni; const x = (rnd() - 0.5) * L; nidur(s, 1, x); skref(s, DT); upp(s, 1, true) } skref(s, DT) }
  return s
}
/** Fingur sem eltir aftasta bitann og heldur sig bil fyrir aftan hann. hradi er mesti hraði fingursins og seinka seinkun viðbragða. */
function snjall({ hradi = 5, bil = 1.0, seinka = 0.15, fingur = 1, sleppa = 0, val = 'aftast' } = {}) {
  const s = nyr(); s.stjorn = 'thu'; let x = null, mark = null, til = 0
  while (!s.lok && s.t < 150) {
    // Fingurinn sér stöðuna með seinkun.
    if (Math.floor(s.t / seinka) !== Math.floor((s.t - DT) / seinka)) { const R = s.bitar.slice().sort((a, c) => a.x - c.x), b = val === 'aftast' ? R[0] : val === 'fremst' ? R[R.length - 1] : (s.bid.length || (R[0] && R[0].x - R[0].h < -L / 2 + 2.4)) ? R[0] : R[R.length - 1]; mark = b ? Math.max(-L / 2, b.x - b.h - bil) : null }
    if (mark === null) { if (x !== null) { upp(s, fingur, false); x = null } }
    else if (x !== null && mark < x - 0.5) { til = s.t + Math.min(1.2, 0.2 + Math.abs(mark - x) / 14); upp(s, fingur, false); x = null }
    else if (s.t >= til) { if (x === null) { x = Math.max(-L / 2, mark - 0.3); nidur(s, fingur, x) } x += Math.max(-hradi * DT, Math.min(hradi * DT, mark - x)); if (!(sleppa && s.t % 7 < sleppa)) nidur(s, fingur, x) }
    skref(s, DT)
    if (process.argv.includes('--spor') && Math.abs(s.t * 2 - Math.round(s.t * 2)) < DT) console.log(s.t.toFixed(1), 'x', x === null ? '-' : x.toFixed(1), s.bitar.map((b) => b.x.toFixed(1) + '/' + b.v.toFixed(1)).join(' '), 'q', s.bid.length, 'T', s.thensla.toFixed(2), s.sumBid.toFixed(2), s.sumTrong.toFixed(2))
  }
  return s
}
if (process.argv.includes('--spor')) { snjall({ hradi: 8, seinka: 0.15, val: 'fremst' }); process.exit(0) }
if (process.argv.includes('--rann')) { for (const val of ["aftast", "fremst", "blandad"]) for (const h of [1.2, 2.2, 4, 8]) for (const sk of [0.15, 0.6]) { const s = snjall({ hradi: h, seinka: sk, val }); process.stdout.write(val + ' '); console.log('fingur', h, 'seinkun', sk, s.lok, s.t.toFixed(0), 'komid', s.komid, s.orsok) } process.exit(0) }
const sl = [1, 2, 3, 4, 5, 6].map((f) => slembi(f)), s2 = [1, 2, 3, 4, 5, 6].map((f) => slembi(f * 7, 9))
// console.log('slembi 4/s:', sl.map((s) => `${s.lok} ${s.t.toFixed(0)}s ${s.komid}`).join(' | '))
console.log('slembi 9/s:', s2.map((s) => `${s.lok} ${s.t.toFixed(0)}s ${s.komid}`).join(' | '))
krefjast(sl.every((s) => s.lok === 'tapadi') && s2.every((s) => s.lok === 'tapadi'), 'handahófskennt pikk vinnur aldrei')
const a = snjall(), b = snjall({ hradi: 1.4 }), c = snjall({ hradi: 8, seinka: 0.5 })
for (const [n, s] of [['snjall', a], ['snjall hægur', b], ['snjall seinn að bregðast við', c]]) console.log(n, s.lok, s.t.toFixed(1), 's komid', s.komid, 'thensla', s.thensla.toFixed(2), s.orsok)
krefjast(a.lok === 'vann', 'fingur sem dregur fyrir aftan bitana vinnur')
krefjast(a.lok === 'vann' && a.t > 28 && a.t < 80, `umferðin tekur 30 til 80 sekúndur (${a.t.toFixed(0)} s)`)
krefjast(b.lok === 'tapadi', 'of hægur fingur tapar')
// Fingur sem stendur kyrr fyrir framan fyrsta bitann ýtir honum til baka og vinnur ekki.
{ const s = nyr(); s.stjorn = 'thu'; while (!s.lok && s.t < 60) { const f = s.bitar[0]; if (f) nidur(s, 1, f.x + f.h + 1.0); skref(s, DT) } krefjast(s.lok === 'tapadi' && s.komid === 0, 'kreist fyrir framan ýtir bitanum til baka') }
// Að gera ekkert tapar.
{ const s = nyr(); s.stjorn = 'thu'; while (!s.lok && s.t < 120) skref(s, DT); krefjast(s.lok === 'tapadi', `að gera ekkert tapar (${s.t.toFixed(0)} s)`) }
// Sjálfstýring
function ferd(mod) { const s = nyr(false); mod(s); s.bitar.push({ id: 99, x: -L / 2 + 0.6, h: 0.45, v: 0, mark: 0.45 }); let t = 0; while (t < 40 && !s.komid) { skref(s, DT); t += DT } return s.komid ? +t.toFixed(1) : 99 }
const hv = ferd(() => {}), kl = ferd((s) => { s.flokku = 0 }), fl = ferd((s) => { s.flokku = 2 }), dv = ferd((s) => { s.flokku = 0; s.drift = 1 }), ds = ferd((s) => { s.drift = 2 }), nn = ferd((s) => { s.net = 0 })
console.log('sekúndur fyrir einn bita í gegn: hvíld', hv, 'klippt', kl, 'flökkutaug', fl, 'driftaugar væg', dv, 'sterk', ds, 'netið burt', nn)
krefjast(kl < 40 && kl > hv, 'klippt: þarmurinn heldur áfram en hægar')
krefjast(fl < hv, 'flökkutaug herðir á')
krefjast(dv > kl, 'driftaugar hægja')
krefjast(ds === 99, 'sterk örvun driftauga stöðvar')
krefjast(nn === 99, 'án netsins hreyfist (nær) ekkert')
krefjast(netHradi(nyr()) === 1, 'hvíld er 1')
console.log(villur ? `${villur} villur` : 'allt í lagi'); process.exit(villur ? 1 : 0)
