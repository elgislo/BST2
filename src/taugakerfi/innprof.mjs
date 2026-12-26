// Prófar hermunina í flipanum Inn: node src/taugakerfi/innprof.mjs
import { nyHermun, hitta, skref, komu, THRAEDIR, GERDIR, VEG, HEILD, SEINKUN, MORK, HALD, nemar } from './inn-likan.ts'
const DT = 1 / 60
let villur = 0
const ath = (ok, texti) => { if (!ok) { villur++; console.log('VILLA', texti) } }
const f = (x, n = 3) => x.toFixed(n)

// 1. Vegalengd og hraði gefa tímann, og boðin eru aldrei jafnfljót.
for (const g of GERDIR) { const k = komu(g); ath(Math.abs(k.heila - HEILD / THRAEDIR[g].hradi) < 1e-9, `komutími ${g}`); console.log(g, THRAEDIR[g].hradi, 'm/s: mæna', f(k.maenu * 1000, 0), 'ms, heili', f(k.heila * 1000, 0), 'ms') }
ath(komu('ab').heila < komu('ad').heila && komu('ad').heila < komu('c').heila, 'snerting, stingur, seiðingur í þessari röð')
ath(komu('c').heila / komu('ab').heila > 20, 'seiðingurinn er margfalt seinni en snertingin')
// Stingurinn finnst á um 0,1 s og seiðingurinn eftir sekúndu eða meira (Gu 583, 584).
ath(komu('ad').heila < 0.12 && komu('ad').heila > 0.05, 'stingur á um 0,1 s')
ath(komu('c').heila >= 1, 'seiðingur eftir 1 s eða meira')
// Hraðinn er innan bilanna í bókinni.
ath(THRAEDIR.ab.hradi >= 30 && THRAEDIR.ab.hradi <= 70, 'Aβ 30 til 70')
ath(THRAEDIR.ad.hradi >= 6 && THRAEDIR.ad.hradi <= 30, 'Aδ 6 til 30')
ath(THRAEDIR.c.hradi >= 0.5 && THRAEDIR.c.hradi <= 2, 'C 0,5 til 2')
// Boð sem fer 0,5 m/s þarf um tvær sekúndur frá stóru tánni að mænunni (Gu 563).
ath(Math.abs(VEG.fotur / 0.5 - 2) < 0.3, 'stóra táin að mænunni á um 2 s við 0,5 m/s')

// 2. Kapphlaupið: röð atburða, þrír heimsóttir, og tími á skjánum er SEINKUN sinnum lengri.
let h = nyHermun(); hitta(h)
let sk = 0
const rod = []
while (h.stig === 'hlaup' && sk < 60 * 60) { skref(h, DT, 0); sk++; for (const e of h.ev.splice(0)) if (e.k === 'heili') rod.push([e.g, h.t]) }
ath(rod.map((x) => x[0]).join() === 'ab,ad,c', `röð í heila: ${rod.map((x) => x[0])}`)
console.log('í heila', rod.map(([g, t]) => `${g} ${f(t * 1000, 0)} ms`).join(', '), '| á skjánum', f(sk * DT, 2), 's, stig', h.stig)
ath(Math.abs(sk * DT - komu('c').heila * SEINKUN) < 0.1, 'skjátími = líkamstími × seinkun')
ath(h.stig === 'nudda', 'að loknu kapphlaupi hefst nuddið')
ath(h.koma.ab !== null && h.koma.ad !== null && h.koma.c !== null, 'öll boð komin')

// 3. Verkurinn: tvær bylgjur. Skarpur toppur við stinginn, svo seiðingurinn.
h = nyHermun(); hitta(h)
let toppur = 0, daut = 1, hverf = 0, sjaldanSkarpur = 0
const ferill = []
for (let i = 0; i < 60 * 40; i++) { skref(h, DT, 0); h.ev.length = 0; ferill.push(h.verkur); if (h.koma.ad !== null && h.koma.c === null) { toppur = Math.max(toppur, h.verkur); daut = Math.min(daut, h.verkur) } }
ath(toppur > 0.3, `skarpur toppur ${f(toppur)}`)
ath(h.verkur > 0.45, `án nudds er verkurinn enn hár: ${f(h.verkur)}`)
ath(h.stig === 'nudda', 'án nudds vinnst ekkert')
console.log('verkur án nudds eftir 40 s', f(h.verkur), '| toppur við stinginn', f(toppur))

// 4. Nudd: haldið inni og verkurinn fellur undir mörkin í HALD sekúndur.
function leikur(nuddFall, max = 60 * 60) {
  const h = nyHermun(); hitta(h); let t = 0
  for (let i = 0; i < max && h.stig !== 'unnid'; i++) { skref(h, DT, nuddFall(h, t)); h.ev.length = 0; t += DT }
  return { h, t }
}
const sem = leikur((h) => (h.stig === 'hlaup' ? 0 : 1))
console.log('nuddað strax að kapphlaupi loknu: unnið á', f(sem.t, 1), 's, verkur', f(sem.h.verkur), 'hlið', f(sem.h.g), 'stig', sem.h.stig)
ath(sem.h.stig === 'unnid', 'stöðugt nudd vinnur')
const hallt = leikur((h) => (h.stig === 'hlaup' ? 0 : 0.35))
console.log('nuddað laust (0,35):', hallt.h.stig, 'verkur', f(hallt.h.verkur))
ath(hallt.h.stig !== 'unnid', 'of laust nudd vinnur ekki')
// Nudd með hléum: 2 s á, 2 s af. Verkurinn kemur aftur.
const hle = leikur((h, t) => (h.stig === 'hlaup' ? 0 : Math.floor(t / 2) % 2 === 0 ? 1 : 0), 60 * 30)
console.log('nudd með hléum 2 s / 2 s:', hle.h.stig, 'verkur', f(hle.h.verkur))
ath(hle.h.stig !== 'unnid', 'nudd með hléum vinnur ekki')

// 5. Hætt að nudda: verkurinn kemur aftur.
{ const h = nyHermun(); hitta(h); let kom = false, lag = 0, haest = 0
  for (let i = 0; i < 60 * 90; i++) { const nu = h.stig === 'hlaup' ? 0 : i < 60 * 25 ? 1 : 0; skref(h, DT, nu); h.ev.length = 0; if (i === 60 * 24) lag = h.verkur; if (i > 60 * 25) haest = Math.max(haest, h.verkur) }
  console.log('verkur eftir 24 s af nuddi', f(lag), '| hæst eftir að hætt var', f(haest))
  ath(lag < MORK && haest > 0.5, 'verkurinn kemur aftur þegar hætt er') }

// 6. Hliðið stöðvar verkjaboð en ekki snertiboð.
{ const h = nyHermun(); hitta(h); let fl = 0, ferd = { c: [0, 0], ab: [0, 0] }
  for (let i = 0; i < 60 * 30; i++) { skref(h, DT, h.stig === 'hlaup' ? 0 : 1); for (const e of h.ev.splice(0)) if (e.k === 'maena' && !e.leidtogi && (e.g === 'c' || e.g === 'ab') && h.g > 0.9) { ferd[e.g][e.fer ? 0 : 1]++ } }
  console.log('boð um hliðið þegar það er lokað: C fór/stöðvað', ferd.c, '| Aβ fór/stöðvað', ferd.ab)
  ath(ferd.c[1] > ferd.c[0] * 2, 'flest verkjaboð stöðvast'); ath(ferd.ab[1] === 0, 'snertiboð stöðvast aldrei') }
ath(nemar(0) === 1 && nemar(1000) > 0.49, 'sársaukanemar aðlagast lítið')
console.log(villur ? `${villur} villur` : 'allt í lagi', `(MORK ${MORK}, HALD ${HALD} s)`)
process.exit(villur ? 1 : 0)
