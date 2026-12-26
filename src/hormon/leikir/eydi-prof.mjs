// Próf á hermuninni: node src/hormon/leikir/eydi-prof.mjs
import assert from 'node:assert/strict'
import * as L from './eydi-likan.ts'

/** Spilari með tvær hendur sem gera eitt í einu. Hann lítur á áttavitann á `naemi` sekúndna fresti og hver hreyfing tekur `tok` sekúndur. */
function spila({ fra = 1, dagur = 1, naemi = 0.6, tok = 0.5, velja, mork = 0.3 }) {
  const F = L.nytt(dagur, fra), R = L.teningur(fra + 77); L.byrja(F); let bid = 0, vind = 0
  for (let i = 0; i < 60 * 120 && !L.lokid(F); i++) {
    if (vind > 0) { L.vinda(F, 0.17); vind -= 1 / 60 }
    else if ((bid -= 1 / 60) <= 0) {
      const g = velja(F, R, mork); bid = naemi * (0.7 + 0.6 * R())
      if (g === 'upp') { for (let k = 0; k < 2; k++) L.naestaUpp(F); bid += tok }
      else if (g === 'nidur') { for (let k = 0; k < 2; k++) L.elstaNidur(F); bid += tok }
      else if (g === 'hjarta') { L.kreista(F); bid += tok * 0.4 }
      else if (g === 'kjarni') { const a = F.daelur.length; vind = 1.2; void a }
    }
    L.skref(F, 1 / 60); F.atvik.length = 0
  }
  return F
}
const VAL = ['upp', 'nidur', 'kjarni', 'hjarta']
const ekkert = () => null, blindur = (F, R) => VAL[Math.floor(R() * 4)]
const thokka = (F, R, m) => L.rad(F, m)
const adeinsAdh = (F, R, m) => (F.thett > m * 0.5 ? 'upp' : F.thett < -m * 0.5 ? 'nidur' : null)
const adeinsMagn = (F, R, m) => (F.magn > m ? 'hjarta' : F.magn < -m && F.daelur.length < 3 ? 'kjarni' : null)
const byrjandi = (F, R, m) => (R() < 0.18 ? VAL[Math.floor(R() * 4)] : L.rad(F, m))
/** Heldur um fimm göngum opnum, pantar dælur áður en þarf og losar göngin um leið og hann kemur að vininni. */
const aefdur = (F) => {
  const p = L.gong(F), e = F.rod.find((q) => q.gert < 1), nu = e && e.t - F.t < 2.5 ? e.hvad : null, vatn = nu === 'vin' ? -0.4 * (1 - e.gert) : 0, y = F.thett + F.vt * 1.5 + vatn
  if (y > 0.12 && p < 7) return 'upp'
  if (y < -0.15 && p > 1) return 'nidur'
  if (F.magn > 0.3) return 'hjarta'
  if (F.magn + F.daelur.length * 0.3 < 0.25 && F.daelur.length < 3) return 'kjarni'
  if (p < 5 && y > -0.1) return 'upp'
  return null
}
const lysa = (n, o, N = 200) => {
  const r = Array.from({ length: N }, (_, i) => spila({ ...o, fra: i * 31 + 1 })), v = r.filter((F) => F.fasi === 'sigur').length / N, or = {}
  for (const F of r) if (F.orsok) or[F.orsok] = (or[F.orsok] ?? 0) + 1
  const t = r.reduce((s, F) => s + F.t, 0) / N, g = r.reduce((s, F) => s + L.hlutfall(F), 0) / N, no = r[0].notad
  console.log(n.padEnd(36), `vinnur ${(v * 100).toFixed(0).padStart(3)}%`, `tími ${t.toFixed(0)} s`, `grænt ${g.toFixed(0)}%`, JSON.stringify(or), JSON.stringify(no)); return { v, t, r, or }
}
const a = lysa('Gerir ekkert', { velja: ekkert }); assert.equal(a.v, 0); assert.ok(a.t > 9 && a.t < 30); assert.ok(a.or.thett === 200, 'án ADH þéttist blóðið')
const b = lysa('Blindur', { velja: blindur, naemi: 0.3 }); assert.ok(b.v < 0.1)
const c = lysa('Aðeins ADH', { velja: adeinsAdh }); assert.ok(c.v < 0.05 && !c.or.thett, 'ADH eitt og sér bjargar ekki rúmmálinu')
const d = lysa('Aðeins aldósterón og ANP', { velja: adeinsMagn }); assert.ok(d.v < 0.05 && d.or.thett > 190, 'salt eitt og sér lækkar ekki þéttnina')
const e = lysa('Byrjandi dag 1', { velja: byrjandi, naemi: 0.95, tok: 0.75, mork: 0.42 }); assert.ok(e.v > 0.2 && e.v < 0.85)
lysa('Þokkalegur dag 1', { velja: thokka, naemi: 0.7, tok: 0.6 })
const f = lysa('Æfður dag 1', { velja: aefdur, naemi: 0.45, tok: 0.4 }); assert.ok(f.v > 0.95)
const g = lysa('Æfður dag 2', { velja: aefdur, dagur: 2, naemi: 0.4, tok: 0.4 }); assert.ok(g.v > 0.8)
lysa('Þokkalegur dag 2', { velja: thokka, dagur: 2, naemi: 0.7, tok: 0.6 })
lysa('Æfður dag 4', { velja: aefdur, dagur: 4, naemi: 0.35, tok: 0.35 })

// Hvert atvik ýtir í sína átt, óháð hinu.
const ahrif = (h) => { const q = L.ATBURDIR[h]; return [Math.sign(Math.abs(q.x) < 0.1 ? 0 : q.x), Math.sign(q.y)] }
assert.deepEqual(ahrif('bill'), [-1, 0]); assert.deepEqual(ahrif('supa'), [1, 0]); assert.deepEqual(ahrif('hnetur'), [1, 1]); assert.equal(ahrif('vin')[1], -1); assert.deepEqual(ahrif('brekka'), [-1, 1]); assert.deepEqual(ahrif('stormur'), [0, 1])
// Dælan kemur seint en endist, göngin koma strax og fara.
{ const F = L.nytt(1, 5); L.byrja(F); for (let i = 0; i < 60; i++) L.vinda(F, 0.2); assert.ok(F.daelur.length >= 1); assert.equal(L.daelur(F), 0); L.naestaUpp(F); for (let i = 0; i < 30; i++) L.skref(F, 1 / 60); assert.equal(L.gong(F), 1); assert.equal(L.daelur(F), 0)
  F.magn = -0.2; for (let i = 0; i < 60 * 9; i++) { L.skref(F, 1 / 60); F.thett = 0 } assert.ok(L.daelur(F) >= 1); for (let i = 0; i < 60 * 4; i++) { L.skref(F, 1 / 60); F.thett = 0; F.magn = 0 } assert.equal(L.gong(F), 0); assert.ok(L.daelur(F) >= 1) }
// Hjartað gefur ekkert þegar rúmmálið er lítið.
{ const F = L.nytt(1, 6); L.byrja(F); F.magn = -0.3; L.kreista(F); assert.equal(F.anp, 0); F.hvild = 0; F.magn = 0.6; L.kreista(F); assert.ok(F.anp > 0.4) }
// Fingurinn: strok upp með blöðrur, smellur á blöðru, strok eftir veggnum.
{ const F = L.nytt(1, 7), H = L.nyHond(), q = F.blodrur[4]; L.byrja(F); L.ytaNidur(F, H, q.u, q.v, 1.4); assert.equal(H.hvad, 'blodrur'); L.hreyfa(F, H, q.u, 0.72, 1.4); assert.ok(F.blodrur.some((b) => b.a === 'upp')); L.sleppa(F, H, 1.4)
  for (let i = 0; i < 40; i++) L.skref(F, 1 / 60, H); const n = L.gong(F); assert.ok(n >= 1); L.ytaNidur(F, H, F.blodrur[7].u, F.blodrur[7].v, 1.4); L.sleppa(F, H, 1.4); for (let i = 0; i < 40; i++) L.skref(F, 1 / 60, H); assert.ok(L.gong(F) > n || F.blodrur[7].a === 'vegg')
  L.ytaNidur(F, H, 0.02, L.VEGGUR, 1.4); L.hreyfa(F, H, 0.98, L.VEGGUR, 1.4); L.sleppa(F, H, 1.4); assert.equal(L.gong(F), 0) }
console.log('Allt stóðst')
