// Próf á hermuninni: node src/hormon/leikir/fjall-prof.mjs
import assert from 'node:assert/strict'
import * as L from './fjall-likan.ts'

/** Leikmaður sem sér frumurnar á `naemi` sekúndna fresti, bjargar einni eða fleirum í stroku og ákveður hvenær er lagt af stað. */
function spila({ fra = 1, bjarga = () => true, afstad = () => false, hittni = 1, hlaup = 0.35 }) {
  const F = L.nytt(fra), R = L.teningur(fra + 99); let bid = 0
  if (!bjarga(F)) F.fasi = 'budir'
  for (let i = 0; i < 60 * 200 && !L.lokid(F); i++) {
    if ((bid -= 1 / 60) <= 0 && bjarga(F)) { const f = F.frumur.find((f) => !f.bjargad && !f.daud && f.y < 0.96); if (f) { bid = hlaup; if (R() < hittni) L.snerta(F, f.x, f.y, 0.1, 0.4, -0.4) } }
    if (F.fasi === 'budir' && afstad(F)) L.leggjaAf(F)
    L.skref(F, 1 / 60); F.atvik.length = 0
  }
  return F
}
const lysa = (n, F) => console.log(n.padEnd(34), F.fasi.padEnd(8), `dagur ${L.dagur(F).toFixed(0)}`, `${F.haed.toFixed(0)} m`, `skil ${F.hct.toFixed(1)}`, `björg ${F.bjorg.length}`, `misst ${F.misst}`, `fyrsta út ${F.fyrstaUt.toFixed(1)}`, F.hufa ? '' : 'húfulaus')
const fleiri = (n, o, krafa) => { for (const fra of [1, 2, 3, 4, 5, 6]) { const F = spila({ ...o, fra }); if (fra < 3) lysa(n, F); krafa(F) } }

const nog = (F) => F.hct >= L.tharf(F.bud + 1), spa = (F) => F.hct + L.aLeidinni(F)
fleiri('Gerir ekkert og bíður', { bjarga: () => false }, (F) => assert.equal(F.fasi, 'thunnt'))
fleiri('Gerir ekkert og gengur', { bjarga: () => false, afstad: () => true }, (F) => assert.equal(F.fasi, 'thunnt'))
fleiri('Mokar og gengur þegar nóg er', { afstad: (F) => F.bud < 3 && nog(F) }, (F) => assert.equal(F.fasi, 'sirop'))
fleiri('Mokar án afláts og gengur strax', { afstad: () => true }, (F) => assert.equal(F.fasi, 'sirop'))
fleiri('Hugsar fram í tímann', { bjarga: (F) => spa(F) < 59.5, afstad: nog, hittni: 0.8 }, (F) => { assert.equal(F.fasi, 'sigur'); assert.ok(L.dagur(F) > 20) })
fleiri('Klaufi sem hugsar', { bjarga: (F) => spa(F) < 60, afstad: nog, hittni: 0.55 }, (F) => assert.equal(F.fasi, 'sigur'))
fleiri('Horfir bara á glasið', { bjarga: (F) => F.hct < 60, afstad: nog }, (F) => assert.ok(L.lokid(F)))

const F = spila({ bjarga: (F) => spa(F) < 59.5, afstad: nog })
assert.ok(F.fyrstaUt >= 5 && F.fyrstaUt < 7.5, 'ný rauðkorn eiga að koma eftir um fimm daga')
assert.ok(Math.abs(L.burdur(60, 6096) - 1) < 0.2, 'skil um 60 vega að mestu upp loftið í 6.100 metrum')
assert.ok(L.burdur(68, 5000) < L.burdur(56, 5000), 'of mörg korn skila minna súrefni')
assert.ok(L.nytt(1).frumur.length > 0)
console.log('Allt stóðst')
