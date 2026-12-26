// node src/hormon/leikir/hradi-profa.mjs : aðgerðaleysi og stöðugt kreist tapa, hvort á sinn veg, og skynsamleg spilun vinnur.
import assert from 'node:assert/strict'
import { DAGAR, framundan, hradi, ny, SALT, skref, skvetta } from './hradi-likan.ts'
const DT = 1 / 60
/** f ræður hvort er kreist. salt er töfin á að ná í saltið, í dögum. */
function spila(f, { salt = 1, sjon = 0 } = {}) { const s = ny(), biti = []; let e = 0; s.mest = 1; while (!s.lok && s.t < 200) { biti.push(f(s)); skref(s, DT, biti.at(-1 - Math.round(sjon / DT)) ?? false); e += DT; s.mest = Math.max(s.mest, s.staerd); if (!s.jod && s.t > SALT + salt && e > 0.35) { skvetta(s); e = 0 } } return s }
const lysa = (n, s) => { const X = s.saga.map((p) => p.X); console.log(n.padEnd(34), (s.lok || '-').padEnd(6), `dagur ${s.t.toFixed(0)}`.padEnd(9), `rétt ${s.rett.toFixed(0)}/${DAGAR}`.padEnd(12), `X ${Math.min(...X).toFixed(2)}..${Math.max(...X).toFixed(2)}`, `kirtill ${s.mest.toFixed(2)}`); return s }
const ekkert = lysa('Ekkert gert', spila(() => false)), stodugt = lysa('Alltaf kreist', spila(() => true))
assert.equal(ekkert.lok, 'haegt'); assert(ekkert.t < 40); assert.equal(stodugt.lok, 'hratt'); assert(stodugt.t < 35)
// Fylgir TSH eins og manneskja: byrjar þegar það hamast, hættir þegar það þagnar, með 0,3 s viðbragð.
const tsh = () => { let a = false; return (s) => { if (s.tsh > 1.15) a = true; if (s.tsh < 0.75) a = false; return a } }
const god = lysa('Hlustar á TSH', spila(tsh(), { sjon: 0.3 })); assert.equal(god.lok, 'sigur'); assert(god.rett > 48)
const sein = lysa('Hlustar á TSH, sein með saltið', spila(tsh(), { sjon: 0.4, salt: 5 })); assert.equal(sein.lok, 'sigur')
const saltlaus = lysa('Hlustar á TSH, aldrei salt', spila(tsh(), { salt: 99 })); assert.equal(saltlaus.lok, 'haegt'); assert(saltlaus.mest > 1.6)
// Fylgir bara hraðanum á líkamanum. Töfin kemur í bakið á þeim.
const hradinn = lysa('Horfir bara á hraðann', spila((s) => s.X < 0.85, { sjon: 0.4 })); assert(hradinn.lok === 'hratt' || hradinn.rett < god.rett)
const takt = lysa('Einn stuttur á 5 daga fresti', spila((s) => s.t % 5 < 0.68)); assert(takt.t > 30)
// Einn stór skammtur ofan á ekkert: engin verkun í 2 daga, hámark á 10 til 12 dögum, helmingast á um 15 dögum (Gu 910).
const e = ny(); e.X = 0; e.bid = 0; e.leid.push([2.5, 1]); const p = framundan(e, 60), topp = p.reduce((a, b) => (b.X > a.X ? b : a)), halft = p.find((q) => q.t > topp.t + 6 && q.X < p.find((z) => z.t >= topp.t + 6).X / 2)
console.log('Einn skammtur: hámark á degi', topp.t, 'helmingun eftir það um', halft.t - topp.t - 6, 'daga'); assert(p.find((q) => q.t >= 2).X === 0); assert(topp.t >= 10 && topp.t <= 12); assert(Math.abs(halft.t - topp.t - 6 - 15) < 2.5)
assert(hradi(0.45) < 0.5 && Math.abs(hradi(1) - 1) < 1e-9 && hradi(1.9) > 2)
console.log('Allt í lagi')
