// Próf á hermuninni: node src/hormon/leikir/kalk-prof.mjs [-v]
import assert from 'node:assert/strict'
import * as L from './kalk-likan.ts'

const SJA = process.argv.includes('-v')
/** Spilari er fall sem fær stöðuna og segir hvað höndin gerir. Seinkun og klaufaskapur eru í spilaranum sjálfum. */
function spila(bot, fra) {
  const S = L.nytt(fra), R = L.teningur(fra + 7), st = { bein: 0, nyra: false, orbT: -9 }
  for (let i = 0; i < 60 * 200 && !L.lokid(S); i++) {
    const a = bot(S, R, st); let orb = false
    if (a.orb && S.t - st.orbT > 0.8) { orb = true; st.orbT = S.t }
    L.skref(S, 1 / 60, { bein: a.bein ?? 0, nyra: !!a.nyra, orb })
  }
  return S
}
const fleiri = (n, bot, krafa, fra0 = 1, fjoldi = 40) => {
  const u = {}, hlutf = { sigur: 0 }, bein = []
  for (let k = 0; k < fjoldi; k++) { const S = spila(bot, fra0 + k * 101); u[S.fasi] = (u[S.fasi] ?? 0) + 1; bein.push(S.B); if (S.fasi === 'sigur') hlutf.sigur++ }
  const m = bein.reduce((a, b) => a + b, 0) / bein.length
  console.log(n.padEnd(34), `sigur ${String(hlutf.sigur).padStart(2)}/${fjoldi}`, JSON.stringify(u), `bein ${m.toFixed(0)}`)
  krafa(hlutf.sigur / fjoldi, m, u)
}
const kl = L.klemma

// Gerir ekkert: kalkið fellur og krampi kemur.
const ekkert = () => ({})
// Blindur: nuddar bara beinið án afláts og horfir aldrei á mælinn.
const blindur = () => ({ bein: 1 })
// D-vítamín allt í einu og svo ekkert meir.
const dSprengja = (S, R, st) => ({ orb: S.orbar > 0 })
// Byrjandi: sér mælinn með seinkun, heldur nýranu þegar kalkið er orðið lágt, nuddar í stuttum lotum og sendir eina D-sameind eftir nokkrar sekúndur.
const byrjandi = (S, R, st) => {
  st.seinn ??= []; st.seinn.push(S.C); const C = st.seinn.length > 30 ? st.seinn[st.seinn.length - 30] : S.C
  st.lota = (st.lota ?? 0) - 1 / 60; if (C < 8.3 && st.lota < -1.2) st.lota = 1.3; st.d ??= 1.5 + R() * 4
  return { bein: st.lota > 0 && C < 9.2 ? 1 : 0, nyra: C < 9.3, orb: S.t > st.d && S.orbar > 3 && R() < 0.05 }
}
// Æfður: sendir D-vítamín strax (þrjár sameindir, tvær ef ostur er á næsta leiti), heldur nýranu þegar kalkið er undir 9,8 og nuddar aðeins þegar kalkið stefnir í krampa.
const aefdur = (S, R, st) => {
  const C = S.C, hratt = C - (st.fyrra ?? C); st.fyrra = C
  const orb = S.t > 0.3 && S.orbar > 2
  return { orb, nyra: C < 9.8, bein: C < 7.4 + (S.t < 14 ? 0.5 : 0) ? 1 : 0 }
}
// Beinabrjótur: nuddar um leið og kalkið er undir 9,4 og sendir engin D-vítamín.
const beinabrjotur = (S) => ({ bein: S.C < 9.5 ? 1 : 0, nyra: S.C < 9.6 })
// Of dugleg: D-vítamín strax, nýra og bein stanslaust.
const ofDugleg = (S) => ({ bein: 1, nyra: true, orb: S.orbar > 0 })

fleiri('Gerir ekkert', ekkert, (v) => assert.equal(v, 0))
fleiri('Blindur nuddar stanslaust', blindur, (v) => assert.equal(v, 0))
fleiri('D-vítamín og ekkert annað', dSprengja, (v) => assert.ok(v < 0.6))
fleiri('Beinabrjótur', beinabrjotur, (v, m) => { assert.ok(v < 0.5); assert.ok(m < 80) })
fleiri('Of dugleg', ofDugleg, (v) => assert.ok(v < 0.6))
fleiri('Byrjandi', byrjandi, (v) => assert.ok(v > 0.05 && v < 0.85))
fleiri('Æfður', aefdur, (v, m) => { assert.ok(v >= 0.9, `æfður vann ${v}`); assert.ok(m > 78) })

if (SJA) { const S = spila(aefdur, 5); console.log(S.saga.filter((_, i) => i % 8 === 0).map((x) => `${x.t.toFixed(0)}:${x.C.toFixed(1)}`).join(' ')) }
const S0 = L.nytt(3); S0.vidb = []; for (let i = 0; i < 60 * 15; i++) L.skref(S0, 1 / 60, {})
console.log('Ekkert gert í 15 s (2,5 dagur): C =', S0.C.toFixed(2)); assert.ok(S0.C > 6 && S0.C < 7.4, 'kalkið á að vera í 6 til 7 eftir 2 til 3 daga án PTH')
const S1 = L.nytt(3); S1.vidb = []; let ts = 0; for (let i = 0; i < 60 * 3; i++) { L.skref(S1, 1 / 60, { bein: 1 }); } console.log('Nudd í 3 s: C', S1.C.toFixed(2), 'OC', S1.OC.toFixed(2))
const S2 = L.nytt(3); S2.vidb = []; L.skref(S2, 1 / 60, { orb: true }); for (let i = 0; i < 60 * 11; i++) L.skref(S2, 1 / 60, {}); assert.equal(S2.send.length, 1, 'D-vítamínið kemur ekki fyrr en eftir 2 daga'); for (let i = 0; i < 60 * 2; i++) L.skref(S2, 1 / 60, {}); assert.equal(S2.send.length, 0)
console.log('Allt stóðst')
