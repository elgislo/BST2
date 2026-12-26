// Prófar hermunina í Sef: node src/taugakerfi/sefprof.mjs [--tolur]
import { nyr, skref, hjarta, yta, sleppa, draga, stod, virk, pulsvandi, rolegt, NOG, ROD } from './sefhermun.ts'
const DT = 1 / 60, tolur = process.argv.includes('--tolur')
/** Spilari. hv: viðbragð hans við hjartanu, ein: aðeins einn fingur, hik: umhugsun á hverri nýrri stöð, klaufi: gerir hverja villu einu sinni, hratt: hjartað er hamrað. */
function spila({ hv = 0.7, ein = false, hik = 1.2, klaufi = false, hamra = 0, ekkihjarta = false, ekkistod = null, lyklar = false } = {}) {
  const s = nyr(); let hj = 0.8, laus = 0, i = -1, a = 0, gerdi = {}, uppt = 0
  while (!s.lok && s.t < 240) {
    const q = stod(s); if (s.i !== i) { i = s.i; laus = s.t + hik; a = 0 }
    let hond = true
    if (!ekkihjarta && s.t >= hj) {
      if (hamra) { hjarta(s); hj = s.t + hamra; hond = !ein }
      else { const mark = q === 'ro' ? 96 : 92, spa = s.puls - s.bod.length * 20; if (spa > mark) { hjarta(s); hj = s.t + hv; if (ein) { if (s.nidri && q !== 'loka') sleppa(s); uppt = s.t + 0.35 } } }
    }
    if (ein && s.t < uppt) hond = false
    if (hond && virk(s) && s.t >= laus && q !== ekkistod) {
      if (q === 'munnur') { if (s.nidri) sleppa(s); else if (s.t - a > (klaufi && !gerdi.m && s.fr < 0.5 ? 0.12 : 0.42)) { a = s.t; yta(s, lyklar) } }
      else if (q === 'velinda') { if (!s.nidri && s.slapp <= 0) { yta(s, lyklar); a = s.t } if (!lyklar) draga(s, 0, (klaufi && !gerdi.v ? 1.6 : 0.36) * DT); if (s.slapp > 0) gerdi.v = 1; if (s.t - a > 1.1 && !lyklar) { sleppa(s); laus = s.t + 0.25 } }
      else if (q === 'loka') { if (s.fr < 1) yta(s, lyklar); else { if (!a) a = s.t; if (s.t - a > (klaufi ? 1.3 : 0.3)) sleppa(s) } }
      else if (q === 'magi') { yta(s, lyklar); if (!lyklar) draga(s, 0.35 * DT, 0.35 * DT, 5 * DT) }
      else if (q === 'skeifa') { const m = s.mauk.find((x) => !x.hitt && x.u > 0.44 + (klaufi && !gerdi.s ? 0.2 : 0) && x.u < 0.8); if (s.nidri) { if (s.t - a > 0.15) sleppa(s) } else if (m && s.kreist < 0.3 && s.t - a > 0.5) { a = s.t; yta(s, lyklar); gerdi.s = 1 } }
      else if (q === 'tharmar') { if (lyklar) { if (s.nidri) sleppa(s); else if (s.t - a > 0.6) { a = s.t; yta(s, true) } } else { yta(s); draga(s, (s.lykkjur % 2 ? -1 : 1) * 0.42 * DT, 0) } }
      else if (q === 'bladra') { if (s.st > (klaufi && !gerdi.b ? 0.8 : NOG + 0.4)) { yta(s, lyklar); if (klaufi && !gerdi.b) { gerdi.b = 1; laus = s.t + 1 } } else sleppa(s) }
    }
    const f = s.i; skref(s, DT)
    if (tolur && f !== s.i) console.log(`   ${s.t.toFixed(1).padStart(5)} ${ROD[f].padEnd(8)} ${s.lengd[ROD[f]].toFixed(1)}s puls ${s.puls.toFixed(0)} v ${s.v.toFixed(2)} adr ${s.adr.toFixed(2)} órói ${s.oroi.toFixed(2)} hundur ${s.hundur.toFixed(2)}`)
  }
  return s
}
/** Blindir spilarar sjá ekkert: þeir gera það sama aftur og aftur, sama hvað er á skjánum. */
function blindur(hjartabil, gera) { const s = nyr(); let hj = 0.5; while (!s.lok && s.t < 240) { if (s.t >= hj) { hjarta(s); hj += hjartabil } gera(s); skref(s, DT) } return s }
const smella = (bil, nidri) => { let a = 0; return (s) => { if (s.nidri && s.t - a > nidri) sleppa(s); if (!s.nidri && s.t - a > bil) { a = s.t; yta(s) } } }
const halda = (s) => yta(s), hringir = (s) => { yta(s); draga(s, Math.cos(s.t * 5) * 0.6 * DT, Math.sin(s.t * 5) * 0.6 * DT, 5 * DT) }
let villur = 0
const prof = (n, s, f, vaent) => { const ok = f(s); if (!ok) villur++; console.log(`${ok ? 'OK   ' : 'VILLA'} ${n.padEnd(36)} ${s.lok.padEnd(8)} ${s.t.toFixed(1).padStart(5)} s  ${(s.orsok ?? '').padEnd(7)} ${stod(s).padEnd(8)} rólegt ${Math.round(rolegt(s) * 100)}%  stopp ${s.stopp_n}  mistök ${Object.values(s.mistok).reduce((a, b) => a + b, 0)}  (${vaent})`) }
const vann = (a, b) => (s) => s.lok === 'vann' && s.t >= a && s.t <= b, tap = (o, a, b) => (s) => s.lok === 'tapadi' && s.orsok === o && s.t >= a && s.t <= b
prof('Tveir þumlar', spila(), vann(38, 80), 'vinnur')
prof('Einn fingur eða mús', spila({ ein: true, hv: 0.9 }), vann(38, 90), 'vinnur')
prof('Lyklaborð', spila({ lyklar: true }), vann(35, 80), 'vinnur')
prof('Í fyrsta sinn, hikar og klúðrar', spila({ ein: true, hv: 1.3, hik: 2.4, klaufi: true }), vann(50, 105), 'vinnur')
prof('Mjög hægur', spila({ ein: true, hv: 1.8, hik: 3.4, klaufi: true }), (s) => s.t > 25, 'kemst langt eða vinnur')
prof('Gerir ekkert', spila({ ekkihjarta: true, ekkistod: 'ro' }), tap('hratt', 9, 28), 'hjartað hamast áfram')
prof('Hamrar á hjartað', spila({ hamra: 0.25 }), tap('stopp', 5, 40), 'hjartað stoppar of oft')
prof('Hamrar hægar', spila({ hamra: 0.8 }), tap('stopp', 5, 60), 'hjartað stoppar of oft')
for (const q of ROD.slice(1)) prof(`Gerir ekkert á stöð: ${q}`, spila({ ekkistod: q }), tap('hundur', 20, 110), 'hundurinn klárar matinn')
for (const b of [0.7, 1.2, 1.8, 2.5, 4]) { prof(`Blindur, hjarta á ${b} s, smellir`, blindur(b, smella(0.5, 0.15)), (s) => s.lok !== 'vann', 'vinnur ekki'); prof(`Blindur, hjarta á ${b} s, heldur`, blindur(b, halda), (s) => s.lok !== 'vann', 'vinnur ekki'); prof(`Blindur, hjarta á ${b} s, hringir`, blindur(b, hringir), (s) => s.lok !== 'vann', 'vinnur ekki') }
console.log(`${villur} villur`); process.exit(villur ? 1 : 0)
