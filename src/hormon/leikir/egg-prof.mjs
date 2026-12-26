// Próf á hermuninni: node src/hormon/leikir/egg-prof.mjs
import assert from 'node:assert/strict'
import * as L from './egg-likan.ts'

/** Leikmaður sem ákveður á `vidbragd` sekúndna fresti hvort hann heldur, hvenær hann sleppir í LH-fasanum og hvar hann strýkur. */
function spila({ fra = 1, vidbragd = 0.2, fsh, lh, strok = () => -1 }) {
  const e = L.nytt(fra), R = L.teningur(fra * 7 + 3); L.byrja(e); let bid = 0, hvild = 0, mark = 0
  for (let i = 0; i < 60 * 150 && !(e.fasi === 'lok' && e.tf > 2); i++) {
    const dt = 1 / 60
    if (e.fasi === 'fsh' && (bid -= dt) <= 0) { bid = vidbragd * (0.7 + 0.6 * R()); L.halda(e, fsh(e, R)) }
    if (e.fasi === 'lh') { if (!e.haldid) { if ((hvild -= dt) <= 0) { L.halda(e, true); mark = lh(e, R) } } else if (e.hledsla >= mark) { L.halda(e, false); hvild = 0.22 } if (!e.haldid && hvild <= 0) hvild = 0.22 }
    if (e.fasi === 'gul') e.x = strok(e, R)
    L.skref(e, dt); e.atvik.length = 0
  }
  return e
}
const lysa = (n, e) => console.log(n.padEnd(30), String(e.lok).padEnd(7), `${e.t.toFixed(0)} s`, `dagur ${e.d.toFixed(1)}`, `egglos ${e.dEgglos.toFixed(1)}`, `egg ${e.egg}`, `LH ×${e.lhTopp.toFixed(1)}`, `slíma ${e.mmEgglos.toFixed(1)}→${e.mmMest.toFixed(1)} mm`, `fyllt ${e.tilbuin.toFixed(2)}`)
const FRAE = Array.from({ length: 24 }, (_, i) => i + 1)
function hopur(n, o, sigrar) { const u = FRAE.map((fra) => spila({ ...o, fra })); lysa(n, u[0]); const s = u.filter((e) => e.lok === 'sigur').length, t = {}; u.forEach((e) => { t[e.lok] = (t[e.lok] ?? 0) + 1 }); console.log('  ', t); assert.ok(s >= sigrar[0] && s <= sigrar[1], `${n}: ${s} sigrar, átti að vera ${sigrar}`); return u }

const sopa = (h) => (e) => 0.5 + 0.48 * Math.sin(e.tf * h), belti = (skekkja, halli = 0) => (e, R) => { const [a, b] = L.beltid(e), m = b > 0.9 ? 0.82 : a + (b - a) * 0.5; return e.fsh < m + (R() - 0.5) * skekkja + halli * Math.sin(e.sudT * 0.35) }
const N = FRAE.length
hopur('Gerir ekkert', { fsh: () => false, lh: () => 9 }, [0, 0])
hopur('Heldur alltaf', { fsh: () => true, lh: () => 9, strok: sopa(1) }, [0, 0])
hopur('Heldur alltaf, góður í hinu', { fsh: () => true, lh: () => 0.78, strok: sopa(1) }, [0, 1])
hopur('Blindur', { fsh: (_e, R) => R() < 0.5, lh: (_e, R) => 0.1 + R(), strok: (_e, R) => R() }, [0, 3])
hopur('Hamrar blint', { fsh: (e) => Math.sin(e.tf * 9) > 0, lh: () => 0.15, strok: sopa(1) }, [0, 1])
hopur('Byrjandi', { vidbragd: 0.6, fsh: belti(0.4, 0.27), lh: (_e, R) => 0.78 + (R() - 0.5) * 0.75, strok: sopa(0.7) }, [4, 18])
hopur('Vanur', { vidbragd: 0.3, fsh: belti(0.12), lh: (_e, R) => 0.78 + (R() - 0.5) * 0.3, strok: sopa(1) }, [N - 3, N])
const u = hopur('Æfður', { vidbragd: 0.18, fsh: belti(0.05), lh: (_e, R) => 0.78 + (R() - 0.5) * 0.2, strok: sopa(1.2) }, [N - 1, N])
for (const c of [0.1, 0.2, 0.3, 0.45, 0.55]) hopur(`Sleppir LH of snemma, ${c}`, { vidbragd: 0.18, fsh: belti(0.05), lh: () => c, strok: sopa(1.2) }, [0, 0])
hopur('Strýkur ekki slímuna', { vidbragd: 0.18, fsh: belti(0.05), lh: () => 0.78 }, [0, 0])
for (const e of u) {
  assert.ok(e.dEgglos > 12 && e.dEgglos < 16, `egglos nálægt degi 14, var ${e.dEgglos}`)
  assert.ok(e.lhTopp >= 6 && e.lhTopp <= 10, 'LH sex- til tífaldast'); assert.ok(e.mmEgglos >= 3 && e.mmEgglos <= 5, `3–5 mm við egglos, var ${e.mmEgglos}`); assert.ok(e.mmMest >= 5 && e.mmMest <= 6, `5–6 mm viku seinna, var ${e.mmMest}`)
  assert.ok(Math.abs(e.d - e.dEgglos - 14.8) < 0.1, 'blæðingar byrja 14 dögum eftir egglos og leiknum lýkur skömmu síðar'); assert.ok(e.t > 50 && e.t < 85, `ein umferð er ${e.t} s`)
}
console.log('Allt stóðst')
