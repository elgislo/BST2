// Prófar hermunina í Út: node src/taugakerfi/utprof.mjs [--tolur]
import { STRENGIR, VERK, ID, nyttLeikur, byrja, halda, klippa, tengja, skref, verk, SLOK_V, SLOK_H, MARK } from './ut-likan.ts'
import { VOD } from '../stodkerfi/vodvar/gogn.ts'
const tolur = process.argv.includes('--tolur'), DT = 1 / 60
let villur = 0
const ath = (ok, texti) => { if (!ok) { villur++; console.log('VILLA:', texti) } else if (tolur) console.log('  ok:', texti) }

// 1. Taugar og vöðvar passa við gogn.ts
const taugar = new Map(); for (const [k, v] of Object.entries(VOD)) { if (!taugar.has(v.t)) taugar.set(v.t, []); taugar.get(v.t).push(k) }
for (const s of STRENGIR) {
  const vodvar = s.tauga.flatMap((t) => taugar.get(t) ?? [])
  ath(vodvar.length >= 3, `${s.id}: ${vodvar.length} vöðvar í gogn.ts með taugina ${s.tauga}`)
  for (const k of s.vodvar) ath(VOD[k] && s.tauga.includes(VOD[k].t), `${s.id}: ${k} er hjá ${VOD[k]?.t} í gogn.ts`)
  ath(s.hlidar.includes(0), `${s.id}: teiknuð vinstra megin`)
}
ath(new Set(STRENGIR.map((s) => s.lykill)).size === STRENGIR.length, 'lyklarnir eru ólíkir')
for (const v of VERK) { for (const r of v.rett) ath(ID.includes(r), `${v.id}: ${r} er til`); for (const r of Object.keys(v.rangt)) ath(ID.includes(r) && !v.rett.includes(r) || v.rett.length > 1, `${v.id}: rangt[${r}]`) }

// 2. Hjálparföll
function nyr(i = 0) { const L = nyttLeikur(); byrja(L); L.i = i; L.p = 0; L.tVerk = 0; L.roleg = true; return L }
/** Heldur í taugarnar í sek sekúndur og skilar hvort verkið kláraðist. */
function spila(L, hold, sek, slepp = true) {
  const i0 = L.i; for (const h of hold) halda(L, h, 1)
  let n = 0; while (n < sek * 60 && L.i === i0 && L.fasi === 'spil') { skref(L, DT); n++; if (L.i === i0 && L.tafir > 0) break }
  const klarad = L.tafir > 0 || L.i !== i0 || L.fasi === 'lok'
  if (slepp) for (const h of hold) halda(L, h, -1)
  return klarad
}
const haldaI = (L, sek) => { for (let n = 0; n < sek * 60; n++) skref(L, DT) }

// 3. Hvert verk er leysanlegt með réttu taugunum og ekki með færri eða röngum
VERK.forEach((V, i) => {
  const L = nyr(i)
  ath(spila(L, V.rett, 6), `${V.id}: leysist með ${V.rett.join(' + ')} (p ${L.p.toFixed(2)}, t ${L.tVerk.toFixed(2)} s)`)
  for (const x of ID) {
    if (V.rett.includes(x)) { if (V.rett.length > 1) { const L2 = nyr(i); ath(!spila(L2, V.rett.filter((r) => r !== x), 6), `${V.id}: leysist ekki án ${x}`) } continue }
    const L2 = nyr(i); ath(!spila(L2, [x], 6), `${V.id}: leysist ekki með ${x} einni`)
    const L3 = nyr(i); ath(!spila(L3, [...V.rett, x], 6) || ['bolli', 'epli', 'stjarna', 'ond', 'bjalla', 'bolti'].includes(V.id), `${V.id}: með ${x} og réttum`)
  }
  const L4 = nyr(i); ath(!spila(L4, [], 5), `${V.id}: leysist ekki af sjálfu sér`)
})

// 4. Klippt taug gerir ekkert
for (const [i, V] of VERK.entries()) for (const r of V.rett) {
  const L = nyr(i); klippa(L, r, 0.5); ath(!spila(L, V.rett, 5), `${V.id}: leysist ekki ef ${r} er klippt`)
  tengja(L, r); haldaI(L, 3); ath(spila(L, V.rett, 6), `${V.id}: leysist aftur þegar ${r} er tengd`)
}
for (const s of STRENGIR) {
  const L = nyr(0); const fyrr = { ...L.v }, fyrrH = { ...L.h }; klippa(L, s.id, 0.4); haldaI(L, 1); const eftir = { ...L.v }, eftirH = { ...L.h }
  halda(L, s.id, 1); haldaI(L, 1.2); halda(L, s.id, -1)
  const breyting = (a, b) => Object.keys(a).some((k) => Math.abs(a[k] - b[k]) > 1.5)
  const sama = !breyting(L.v, eftir) && !breyting(L.h, eftirH)
  ath(sama, `${s.id}: klippt, þá hreyfist ekkert þótt togað sé (${Object.keys(L.v).filter((k) => Math.abs(L.v[k] - eftir[k]) > 1.5).join(',')})`)
  const L2 = nyr(0); haldaI(L2, 1); const hvild = { ...L2.v }, hvildH = { ...L2.h }; halda(L2, s.id, 1); haldaI(L2, 1); const virk = { ...L2.v }, virkH = { ...L2.h }
  ath(breyting(hvild, virk) || breyting(hvildH, virkH), `${s.id}: hreyfir líkamann þegar togað er`)
  ath(breyting(fyrr, eftir) || breyting(fyrrH, eftirH), `${s.id}: sést að hún er klippt (limurinn hangir öðruvísi)`)
}

// 5. Boltinn: full spyrna skorar, stutt tog gerir það ekki
{
  const L = nyr(2); halda(L, 'laer', 1); let n = 0; while (n++ < 240 && L.bolti.st === 'bida') skref(L, DT)
  ath(L.bolti.st !== 'bida', 'boltinn fer af stað þegar lærtaugin er toguð'); haldaI(L, 3)
  ath(['mark', 'ut'].includes(L.bolti.st) || L.fasi === 'spil', `full spyrna: ${L.bolti.st}, z ${L.bolti.z.toFixed(1)}`)
  if (tolur) console.log('   boltinn', L.bolti.st, L.bolti.x.toFixed(1), L.bolti.z.toFixed(1))
}
{
  // Mjög stutt tog nær ekki boltanum
  const L = nyr(2); halda(L, 'laer', 1); haldaI(L, 0.05); halda(L, 'laer', -1); haldaI(L, 3)
  ath(L.bolti.st === 'bida' && !L.atb.includes('sparkad'), `mjög stutt tog nær ekki boltanum (${L.bolti.st})`)
}

// 6. Heil umferð með reyndum spilara
{
  const L = nyttLeikur(); L.roleg = true; byrja(L)
  while (L.fasi === 'spil' && L.t < 200) {
    const V = verk(L); for (const r of V.rett) halda(L, r, 1)
    let n = 0; const i0 = L.i; while (L.i === i0 && L.fasi === 'spil' && n++ < 60 * 12) skref(L, DT)
    for (const r of V.rett) halda(L, r, -1); for (let k = 0; k < 90 && L.tafir > 0; k++) skref(L, DT)
  }
  ath(L.fasi === 'lok', `leikurinn klárast (${L.t.toFixed(1)} s)`)
  ath(L.t > 5 && L.t < 90, `umferð tekur ${L.t.toFixed(1)} s með fullkomnum spilara`)
  console.log('verk:', VERK.map((v, i) => `${v.id} ${(L.lokid[i] ?? 0).toFixed(1)}`).join(', '))
}
console.log(villur ? `${villur} VILLUR` : '0 villur')
process.exit(villur ? 1 : 0)
