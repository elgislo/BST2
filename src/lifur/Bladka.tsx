import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { blodkorn } from '../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Aed, LITIR, MJO, ror, Sledi, smellur, Takkar, undirslod, type Rammi } from './efni'

type Syn = 'bladka' | 'frumur' | 'gestir' | 'bruni'
const lerp = THREE.MathUtils.lerp

/* ---------- Blaðkan ---------- */
const RH = 5, AP = RH * Math.cos(Math.PI / 6), LOG = MJO ? 3 : 5, TR = RH * 1.09, HORNIN: P3[] = Array.from({ length: 6 }, (_, i) => { const w = (i * Math.PI) / 3; return [Math.cos(w) * TR, Math.sin(w) * TR, 0] })
const NORM = Array.from({ length: 6 }, (_, i) => { const w = Math.PI / 6 + (i * Math.PI) / 3; return [Math.cos(w), Math.sin(w)] })
const adBrun = (x: number, y: number) => AP - Math.max(...NORM.map(([a, b]) => a * x + b * y))
interface Reitur { x: number; y: number; z: number; w: number; r: number; lag: number; d: number }
/** Lifrarfrumur í geislóttum plötum, einni frumu á þykkt, með sínus á milli. Plöturnar kvíslast út á við svo bilið haldist svipað. */
const PLOTUR = (r: number) => (r < 1.75 ? 12 : r < 3.45 ? 24 : 48)
const REITIR: Reitur[] = (() => {
  const u: Reitur[] = []
  for (let lag = 0; lag < LOG; lag++) for (let r = 0.86; r < RH; r += 0.355) {
    const n = PLOTUR(r)
    for (let i = 0; i < n; i++) {
      const w = ((i + 0.5) / n) * 2 * Math.PI + 0.035 * Math.sin(r * 2.2 + i * 1.7) / Math.max(1, r * 0.5), x = Math.cos(w) * r, y = Math.sin(w) * r, d = adBrun(x, y)
      if (d < 0.18 || HORNIN.some((h) => Math.hypot(h[0] - x, h[1] - y) < 0.82)) continue
      u.push({ x, y, z: (lag - (LOG - 1) / 2) * 0.46, w: ((w % 6.2832) + 6.2832) % 6.2832, r, lag, d: d / AP })
    }
  }
  return u
})()
/** Svæði 1, 2 eða 3. d er 0 við portæðargreinarnar og 1 við miðbláæðina. */
const svaedi = (d: number) => (d < 0.34 ? 1 : d < 0.64 ? 2 : 3)
const SLIT = ['', '#ff6a5c', '#f2b45c', '#5c86e6']
type Efni = 'surefni' | 'afengi' | 'para' | 'allyl'
const BRUNI: Record<Efni, { n: string; s: 1 | 3; x: string; b: string }> = {
  surefni: { n: 'Súrefnisskortur', s: 3, x: 'Frumurnar næst miðbláæðinni fá blóðið síðast, þegar mest af súrefninu er búið. Þær deyja fyrst þegar hjartað bilar eða blóðrásin hrynur.', b: 'Ro 633; Go 328' },
  afengi: { n: 'Áfengi', s: 3, x: 'Ensímin sem brjóta áfengið niður, alkóhóldehýdrógenasi og CYP2E1, eru mest í frumunum næst miðbláæðinni. Þar byrjar bandvefurinn líka að myndast.', b: 'Go 328, 330; Ro 621' },
  para: { n: 'Parasetamól í ofskammti', s: 3, x: 'Hér er mest af CYP2E1, sem býr til skaðlega milliefnið NAPQI, og minna af glútaþíoni til að gera það óvirkt.', b: 'Go 328, 330, 473' },
  allyl: { n: 'Allýlalkóhól', s: 1, x: 'Þetta iðnaðarefni skemmir frumur með súrefnisstakeindum. Skaðinn verður því þar sem súrefnið er mest, næst portæðargreinunum.', b: 'Go 328, 330' },
}
/** Blóðið rennur frá horni eftir brúninni og svo inn eftir einum af 12 aðalsínusunum, þar sem engin plata er. */
const veg = (k: number): THREE.Vector3[] => { const j = k % 12, w = (j / 12) * 2 * Math.PI, s = Math.floor(w / (Math.PI / 3) + 1e-6) % 6, h = HORNIN[s % 6], n = NORM[s % 6], rr = (AP / (Math.cos(w) * n[0] + Math.sin(w) * n[1])) * 0.985, a = new THREE.Vector3(Math.cos(w) * rr, Math.sin(w) * rr, 0); return [new THREE.Vector3(h[0], h[1], 0), a, a.clone().multiplyScalar(0.12)] }
const VEGIR = Array.from({ length: 48 }, (_, k) => veg(k))
function Bladkan({ syn, svoth, sneid, efni, blod, gall }: { syn: Syn; svoth: 'bladka' | 'blodbera'; sneid: number; efni: Efni | null; blod: boolean; gall: boolean }) {
  const F = useNet('lifrarfrumur'), T = useTimi(efni), c = useMemo(() => ({ a: new THREE.Color(), heil: new THREE.Color('#b0503e'), heil2: new THREE.Color('#8c3a30'), dautt: new THREE.Color('#2a1a24'), s: SLIT.map((x) => new THREE.Color(x || '#000')), r: new THREE.Color('#e0302c'), b: new THREE.Color('#4a3fa0') }), []), syna = useMjukt(svoth === 'blodbera' ? 1 : 0, 3), B = efni ? BRUNI[efni] : null
  const G = useMemo(() => { const z = LOG * 0.34; return {
    cv: ror([[0, 0, -z - 0.7], [0, 0, 0], [0, 0, z + 0.25]], 0.55, 30, 32),
    pv: HORNIN.map(([x, y]) => ror([[x * 1.02, y * 1.02, -z - 0.7], [x * 1.02, y * 1.02, z + 0.3]], 0.33, 16, 22)), sa: HORNIN.map(([x, y], i) => { const w = (i * Math.PI) / 3 + 1.9; return ror([[x + Math.cos(w) * 0.52, y + Math.sin(w) * 0.52, -z - 0.7], [x + Math.cos(w) * 0.52, y + Math.sin(w) * 0.52, z + 0.4]], 0.13, 16, 14) }),
    ga: HORNIN.map(([x, y], i) => { const w = (i * Math.PI) / 3 - 1.9; return ror([[x + Math.cos(w) * 0.54, y + Math.sin(w) * 0.54, -z - 0.7], [x + Math.cos(w) * 0.54, y + Math.sin(w) * 0.54, z + 0.35]], 0.17, 16, 14) }),
    br: HORNIN.map((h, i) => { const g = HORNIN[(i + 1) % 6]; return ror([[h[0], h[1], 0], [lerp(h[0], g[0], 0.5), lerp(h[1], g[1], 0.5), 0.05], [g[0], g[1], 0]], 0.09, 30, 10) }),
  } }, [])
  // Fleygur opnast framan á blöðkunni, í tröppum svo sjáist niður í lögin.
  const falid = (q: Reitur) => { const w = Math.abs(((q.w - 4.9 + 9.4248) % 6.2832) - 3.1416); return sneid > 0.01 && w < sneid * 1.35 - (LOG - 1 - q.lag) * 0.13 }
  const skadi = (q: Reitur) => { if (!B || syn !== 'bruni') return 0; const u = B.s === 3 ? 1 - q.d : q.d; return mjuk(u - 0.12, u + 0.12, Math.min(0.42, (T.current - 0.5) * 0.12)) }
  return <group rotation={[-0.55, 0.16, 0.06]}>
    <Agnir n={REITIR.length} litur="#fff" lita={(i, o) => { const q = REITIR[i]; o.copy(c.heil).lerp(c.heil2, slembi(i, 2)); if (syna.current > 0.02) { const s = svoth === 'blodbera' ? svaedi(q.d) : 0; if (s) o.lerp(c.s[s], 0.72 * syna.current) } const k = skadi(q); if (k) o.lerp(c.dautt, k * 0.92) }}
      f={(i, _t, o) => { const q = REITIR[i]; if (falid(q)) return false; const k = skadi(q); o.position.set(q.x, q.y, q.z); o.rotation.set(0, 0, q.w); o.scale.set(0.182, 0.13 + 0.01 * q.r, 0.238).multiplyScalar((1 - 0.32 * k) * (0.94 + 0.1 * slembi(i, 4))) }}><primitive object={F.hepatsma} attach="geometry" /></Agnir>
    <Aed geo={G.cv} litur={LITIR.blaaed} dokk="#22407a" puls={0.6} />
    {HORNIN.map((_, i) => <group key={i}><Aed geo={G.pv[i]} litur={LITIR.port} puls={0.5} /><Aed geo={G.sa[i]} litur={LITIR.slag} puls={0.7} /><Aed geo={G.ga[i]} litur={LITIR.gall} puls={0.5} att={-1} /><Aed geo={G.br[i]} litur={LITIR.port} puls={0.5} birta={0.85} /></group>)}
    {/* Blóðið rennur inn eftir sínusunum og dökknar á leiðinni. */}
    <Agnir n={blod ? 190 : 0} key={`b${blod}`} litur="#fff" lita={(i, o) => { o.copy(c.r).lerp(c.b, mjuk(0.35, 0.95, (slembi(i, 0) + TI.t * 0.075) % 1)) }} f={(i, t, o) => { TI.t = t; const u = (slembi(i, 0) + t * 0.075) % 1, [h, a, m] = VEGIR[i % 48], z = (slembi(i, 3) - 0.35) * LOG * 0.42; if (u < 0.28) o.position.lerpVectors(h, a, u / 0.28); else o.position.lerpVectors(a, m, (u - 0.28) / 0.72); o.position.z = z; o.rotation.set(t + i, i, 0); o.scale.setScalar(0.3 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={KORN} attach="geometry" /></Agnir>
    <Agnir n={gall ? 110 : 0} key={`g${gall}`} litur="#b4e045" r={0.062} ljos={0.75} f={(i, t, o) => { const u = (slembi(i, 6) + t * 0.05) % 1, k = (i * 5) % 48, [h, a, m] = VEGIR[k]; if (u < 0.75) o.position.lerpVectors(m, a, 0.2 + (u / 0.75) * 0.8); else o.position.lerpVectors(a, h, (u - 0.75) / 0.25); o.position.z = LOG * 0.23 + 0.12; o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }} />
    <Merki position={[0, 0, LOG * 0.34 + 0.3]} hlid={0} texti="Miðbláæð" flokkur={svoth === 'bladka' ? 'fremst' : ''} />
    <Merki position={[HORNIN[1][0], HORNIN[1][1], 1.2]} hlid={60} texti="Portæðargrein" flokkur="lina" />
    <Merki position={[HORNIN[1][0] - 0.5, HORNIN[1][1] + 0.1, 1.3]} hlid={-50} texti="Slagæðargrein" flokkur="lina" /><Merki position={[HORNIN[0][0] - 0.1, HORNIN[0][1] - 0.5, 1.2]} hlid={50} texti="Gallgangur" flokkur="lina" />
    {svoth === 'blodbera' && [[3, 1.2], [2, 2.55], [1, 3.95]].map(([s, u]) => <Merki key={s} position={[-u, -u * 0.25, 1.2]} texti={MJO ? String(s) : `Svæði ${s}`} />)}
    {B && syn === 'bruni' && <Merki position={B.s === 3 ? [0.4, -1.5, 1.2] : [0, -AP + 0.4, 1.2]} hlid={90} texti="Hér deyja frumurnar fyrst" flokkur="lina fremst" />}
  </group>
}
const TI = { t: 0 }, KORN = blodkorn()

/* ---------- Við sínusinn ---------- */
type Fr = 'hepat' | 'thel' | 'disse' | 'kupffer' | 'ito' | 'pit' | 'renna'
const FRUMUR: Record<Fr, { n: string; x: string; b: string; p: P3; hlid: number }> = {
  hepat: { n: 'Lifrarfruma', x: 'Vinnuhesturinn. Hún tekur upp næringu, geymir glýkógen, býr til prótein og gall og afeitrar. Hver plata er tvær frumur á þykkt og því nær önnur hliðin í blóð og hin í gallrennu.', b: 'Gu 837', p: [3.2, 2.75, 0.5], hlid: 70 },
  thel: { n: 'Æðaþel með götum', x: 'Sínusinn er klæddur æðaþeli með mjög stórum götum, sum nærri 1 µm í þvermál. Þess vegna komast prótein úr blóðvökvanum auðveldlega í gegn.', b: 'Gu 837', p: [4.7, -0.75, 0.3], hlid: 60 },
  disse: { n: 'Disse-bilið', x: 'Mjó rifa milli æðaþelsins og lifrarfrumnanna. Vökvinn hér tengist sogæðunum í skilrúmunum og verður að vessa.', b: 'Gu 837', p: [-2.7, 1.36, 0.35], hlid: -30 },
  kupffer: { n: 'Kupffer-fruma', x: 'Stór átfruma sem situr í sínusnum. Hún grípur bakteríur og annað aðskotaefni úr blóðinu.', b: 'Gu 837, 839; Go 327', p: [-1.4, -0.5, 0.4], hlid: -60 },
  ito: { n: 'Ito-fruma', x: 'Situr í Disse-bilinu og geymir A-vítamín í fitudropum. Ef lifrin skemmist lengi breytist hún og fer að framleiða kollagen. Þannig verður ör.', b: 'Go 327; Ro 607', p: [1.15, 1.42, 0.4], hlid: 60 },
  pit: { n: 'Pit-fruma', x: 'Náttúruleg drápsfruma lifrarinnar. Hún ræðst á krabbameinsfrumur og veirusýktar frumur.', b: 'Go 327', p: [2.55, -0.55, 0.45], hlid: 50 },
  renna: { n: 'Gallrenna', x: 'Örmjór gangur milli tveggja lifrarfrumna. Gallið rennur hér í öfuga átt við blóðið, út að gallganginum.', b: 'Gu 837', p: [-1.6, 3.62, 0.35], hlid: -40 },
}
type Gestur = 'bakteria' | 'albumin' | 'glukosi' | 'gall' | 'korn'
const SVOR: [string, string][] = [['kupffer', 'Kupffer-fruma étur hann'], ['disse', 'Fer út um götin í Disse-bilið'], ['fruma', 'Fer inn í lifrarfrumu og geymist'], ['renna', 'Fer út í gallrennuna, á móti blóðinu'], ['afram', 'Heldur áfram með blóðinu']]
const GESTIR: Record<Gestur, { n: string; s: string; x: string; b: string; l: string }> = {
  bakteria: { n: 'Baktería úr ristli', s: 'kupffer', l: LITIR.bakt, x: 'Kupffer-fruman grípur hana á innan við hundraðasta úr sekúndu eftir snertingu. Innan við 1% þeirra baktería sem koma frá þörmunum sleppur í gegnum lifrina.', b: 'Gu 839' },
  albumin: { n: 'Albúmín og vökvi', s: 'disse', l: '#ffe9b0', x: 'Götin eru svo stór að prótein og vökvi flæða út. Vessinn frá lifrinni er því nærri því jafn próteinríkur og blóðvökvinn.', b: 'Gu 837, 838' },
  glukosi: { n: 'Glúkósi eftir máltíð', s: 'fruma', l: LITIR.glu, x: 'Lifrarfruman tekur glúkósann upp og raðar honum saman í glýkógen. Þannig jafnar lifrin blóðsykurinn.', b: 'Gu 839' },
  gall: { n: 'Gallsölt', s: 'renna', l: '#b4e045', x: 'Lifrarfruman býr gallsöltin til og losar þau í gallrennuna. Þau renna út að gallganginum meðan blóðið rennur inn að miðju.', b: 'Gu 783, 837' },
  korn: { n: 'Rautt blóðkorn', s: 'afram', l: '#ff5648', x: 'Það er miklu stærra en götin í æðaþelinu og heldur því áfram að miðbláæðinni.', b: 'Gu 837' },
}
const RADIR: [number, number, boolean][] = [...[-5.25, -3.15, -1.05, 1.05, 3.15, 5.25].flatMap((x): [number, number, boolean][] => [[x, 2.64, false], [x, 4.66, true], [x, -2.64, true]])]
const ITO: P3[] = [[-0.12, 1.4, 0.12], [0.1, 1.46, 0.1], [0, 1.33, 0.2], [0.27, 1.38, 0.08], [-0.3, 1.38, 0.08], [0.16, 1.3, 0.18]]
function Sinus({ valin, velja, gestur, byrjad }: { valin: Fr | null; velja?: (f: Fr) => void; gestur: Gestur | null; byrjad: boolean }) {
  const F = useNet('lifrarfrumur'), T = useTimi(`${gestur}${byrjad}`), ku = useRef<THREE.Mesh>(null), glyk = useMjukt(gestur === 'glukosi' && byrjad ? 1 : 0.25, 0.35)
  const e = { hepat: useVef({ a: '#c07058', b: '#8a4436', tid: 1.6, hryf: 0.03, tvihlida: true }), thel: useVef({ a: '#ef9a92', b: '#c2584f', tid: 2.2, hryf: 0.02, tvihlida: true }), ku: useVef({ a: '#f2c14e', b: '#a8712a', tid: 4, hryf: 0.03 }), ito: useVef({ a: '#7cc7b4', b: '#36786a', tid: 3, hryf: 0.02 }), pit: useVef({ a: '#8fa4f5', b: '#4a58b0', tid: 5, hryf: 0.03 }) }
  const hver: Record<string, Fr> = { hepat: 'hepat', thel: 'thel', ku: 'kupffer', ito: 'ito', pit: 'pit' }, yfir = useRef<string | null>(null)
  useFrame(({ clock }, dt) => {
    for (const [k, m] of Object.entries(e)) m.emissiveIntensity += (((valin === hver[k] ? 0.24 : yfir.current === k ? 0.14 : 0) as number) - m.emissiveIntensity) * Math.min(1, dt * 6)
    if (ku.current) { const s = 1 + 0.02 * Math.sin(clock.elapsedTime * 1.3) + (gestur === 'bakteria' && byrjad ? 0.12 * mjuk(2.2, 2.8, T.current) * (1 - 0.6 * mjuk(4, 6, T.current)) : 0); ku.current.scale.setScalar(s) }
  })
  const sm = (k: string) => smellur({ onVelja: velja ? () => velja(hver[k]) : undefined, yfir: (b) => { yfir.current = b ? k : null } })
  const inn = (i: number, k: number) => slembi(i, k) - 0.5, B = byrjad && gestur
  return <group position={[0, -0.9, 0]}>
    {RADIR.map(([x, y, snu], i) => <mesh key={i} geometry={F.hepat} material={e.hepat} position={[x, y, 0]} rotation={[0, 0, snu ? Math.PI : 0]} {...sm('hepat')} />)}
    <Agnir n={RADIR.length} litur="#7a4fa8" ljos={0.2} f={(i, _t, o) => { const [x, y] = RADIR[i]; o.position.set(x + 0.2 * inn(i, 1), y + 0.15 * inn(i, 2), -0.28); o.scale.setScalar(0.4) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Agnir n={RADIR.length * 9} litur="#e8843c" ljos={0.15} f={(i, _t, o) => { const [x, y] = RADIR[Math.floor(i / 9)], w = (i % 9) * 0.698 + slembi(i, 3) * 0.4, r = 0.6 + 0.14 * slembi(i, 4); o.position.set(x + Math.cos(w) * r, y + Math.sin(w) * r * 0.92, -0.15 - 0.5 * slembi(i, 5)); o.rotation.set(0, slembi(i, 7), w + slembi(i, 6) * 2) }}><capsuleGeometry args={[0.065, 0.16, 6, 12]} /></Agnir>
    {/* Glýkógenkorn. Þeim fjölgar þegar glúkósi berst inn. */}
    <Agnir n={RADIR.length * 26} litur={LITIR.glu} r={0.045} ljos={0.3} f={(i, _t, o) => { if (slembi(i, 9) > glyk.current) return false; const [x, y] = RADIR[Math.floor(i / 26)]; o.position.set(x + 1.5 * inn(i, 11), y + 1.4 * inn(i, 12), -0.05 - 0.3 * slembi(i, 13)) }} />
    <mesh geometry={F.thel} material={e.thel} {...sm('thel')} />
    <mesh ref={ku} geometry={F.kupffer} material={e.ku} position={[-1.4, -0.8, -0.16]} rotation={[0.35, 0.3, 0]} {...sm('ku')} />
    <group position={[1.05, 0, 0]}><mesh geometry={F.ito} material={e.ito} {...sm('ito')} /><Agnir n={ITO.length} litur="#ffe25a" r={0.085} ljos={0.5} f={(i, _t, o) => { o.position.set(...ITO[i]); o.scale.setScalar(0.8 + 0.4 * slembi(i, 1)) }} /></group>
    <mesh geometry={F.pit} material={e.pit} position={[2.55, -0.72, -0.12]} scale={0.72} {...sm('pit')} />
    {/* Blóðið til hægri, gallið til vinstri */}
    <Agnir n={gestur === 'korn' && byrjad ? 15 : 9} litur="#d8302c" ljos={gestur === 'korn' ? 0.45 : 0.18} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.055) % 1; o.position.set(lerp(-7, 7, u), 0.5 * inn(i, 2) + 0.25 + 0.06 * Math.sin(t + i), -0.35 + 0.45 * inn(i, 3)); o.rotation.set(0.6 + t * 0.4 + i, i * 2, t * 0.3); o.scale.setScalar(1.05 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={KORN} attach="geometry" /></Agnir>
    <Agnir n={26} litur="#b4e045" r={0.06} ljos={0.6} f={(i, t, o) => { const u = (slembi(i, 4) + t * 0.05) % 1; o.position.set(lerp(6.4, -6.4, u), 3.64 + 0.07 * inn(i, 5), 0.04 + 0.12 * inn(i, 6)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    {B === 'bakteria' && <Agnir n={3} litur={LITIR.bakt} ljos={0.5} f={(i, _t, o) => { const t = T.current - i * 0.5, u = mjuk(0, 2.4, t); if (t < 0) return false; const e2 = mjuk(2.4, 3.4, t); if (e2 >= 1) return false; o.position.set(lerp(-6.6, -1.4 + 0.22 * (i - 1), u), lerp(0.4, -0.62, u) + 0.12 * Math.sin(t * 6 + i), 0.12); o.rotation.set(0, 0, 0.5 * Math.sin(t * 5 + i)); o.scale.setScalar(1 - e2) }}><capsuleGeometry args={[0.11, 0.3, 8, 18]} /></Agnir>}
    {B === 'albumin' && <Agnir n={46} litur="#ffe9b0" r={0.075} ljos={0.45} f={(i, t, o) => { const u = (slembi(i, 2) + t * 0.09) % 1, s = i % 2 ? 1 : -1, x0 = lerp(-6.4, 4, slembi(i, 3)), a = mjuk(0.35, 0.6, u); if (T.current < u * 4) return false; o.position.set(x0 + u * 2.4 - 1.5 * a * mjuk(0.6, 1, u), lerp(0.5 * inn(i, 5), s * 1.36, a), lerp(-0.1, 0.22, a)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />}
    {B === 'glukosi' && <Agnir n={60} litur={LITIR.glu} ljos={0.6} f={(i, t, o) => { const u = (slembi(i, 2) + t * 0.12) % 1; if (T.current < u * 4 || T.current > 9 + u * 2) return false; const [x, y] = RADIR[i % RADIR.length], q = Math.abs(y) > 4 ? 2.64 : y, a = mjuk(0.3, 0.75, u); o.position.set(lerp(x - 2.4 * (1 - a), x + inn(i, 6), a), lerp(0.4 * inn(i, 5), q + 0.9 * inn(i, 7), a), 0.15 - 0.15 * a); o.rotation.set(t + i, t, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><cylinderGeometry args={[0.11, 0.11, 0.05, 6]} /></Agnir>}
    {B === 'gall' && <Agnir n={60} litur="#d6ff5a" r={0.085} ljos={0.8} f={(i, t, o) => { const u = (slembi(i, 2) + t * 0.09) % 1; if (T.current < u * 3) return false; const [x, y0] = RADIR.filter((q) => q[1] > 0)[i % 12], a = mjuk(0, 0.32, u); o.position.set(lerp(x + 0.8 * inn(i, 3), x, a) - 5 * mjuk(0.3, 1, u), lerp(y0 + 0.7 * inn(i, 4), 3.64, a), 0.08); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />}
    <Merki position={[-4.6, 0.55, 0.4]} texti="Blóð inn" flokkur="daufur" /><Merki position={[4.7, 0.55, 0.4]} texti="Að miðbláæð" flokkur="daufur" />
    {velja && (Object.keys(FRUMUR) as Fr[]).map((k) => <Merki key={k} position={FRUMUR[k].p} hlid={FRUMUR[k].hlid} texti={FRUMUR[k].n} flokkur={`lina ${valin === k ? 'fremst' : ''}`} onSmell={() => velja(k)} />)}
    {B === 'bakteria' && <Merki position={[-1.4, -0.5, 0.5]} hlid={-60} texti="Kupffer-fruma" flokkur="lina fremst" />}{B === 'albumin' && <Merki position={[-4.2, 1.38, 0.4]} hlid={-40} texti="Disse-bilið" flokkur="lina fremst" />}{B === 'glukosi' && <Merki position={[3.2, 2.7, 0.4]} hlid={60} texti="Glýkógen safnast upp" flokkur="lina fremst" />}{B === 'gall' && <Merki position={[-3, 3.64, 0.3]} hlid={-50} texti="Gallrenna" flokkur="lina fremst" />}
  </group>
}

/* ---------- Leikirnir ---------- */
const HORN: Record<Syn, Horn> = { bladka: { fra: MJO ? [0, 0, 23] : [0.4, 0.2, 19], a: [0, 0, 0] }, bruni: { fra: MJO ? [0, 0, 23] : [0.4, 0.2, 19], a: [0, 0, 0] }, frumur: { fra: MJO ? [0.5, 0.6, 15] : [1.2, 1.4, 18.5], a: [0, 0.1, 0] }, gestir: { fra: MJO ? [0.5, 0.6, 15] : [1.2, 1.4, 18.5], a: [0, 0.1, 0] } }
export default function Bladka({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['bladka', 'frumur', 'gestir', 'bruni'] as const, 'bladka')), [svoth, setSvoth] = useState<'bladka' | 'blodbera'>('bladka'), [sneid, setSneid] = useState(0), [gall, setGall] = useState(true)
  const [fr, setFr] = useState<Fr>('hepat'), [gestur, setGestur] = useState<Gestur | null>(null), [svar, setSvar] = useState<string | null>(null), [rett, setRett] = useState<Gestur[]>([])
  const [efni, setEfni] = useState<Efni | null>(null), [agisk, setAgisk] = useState<1 | 3 | null>(null)
  const f = FRUMUR[fr], g = gestur && GESTIR[gestur], B = efni && BRUNI[efni]
  const blad = <><Takkar merki="Sýn" kostir={[['bladka', 'Blaðkan'], ['frumur', 'Frumurnar'], ['gestir', 'Sendu gest inn'], ['bruni', 'Hvar brennur fyrst?']]} gildi={syn} velja={(s) => { setSyn(s); setGestur(null); setSvar(null); setEfni(null); setAgisk(null); if (s === 'bruni') setSvoth('blodbera'); if (s === 'bladka') setSvoth('bladka') }} />
    {syn === 'bladka' ? <><Takkar merki="Hvernig er skipt" kostir={[['bladka', 'Lifrarblaðka'], ['blodbera', 'Blóðberasvæði (acinus)']]} gildi={svoth} velja={setSvoth} />
      {svoth === 'bladka' && <Mal className="smatt">Blaðkan er minnsta starfseining lifrarinnar. Hér rennur blóðið fram hjá frumunum sem hreinsa það og vinna úr því. <H b="Gu 837, 839" /></Mal>}
      <h2>{svoth === 'bladka' ? 'Lifrarblaðkan' : 'Svæðin þrjú'}</h2>
      <Mal>{svoth === 'bladka' ? <>Lifrin er gerð úr 50.000 til 100.000 blöðkum sem eru 0,8 til 2 mm í þvermál. Blóðið kemur inn við hornin og rennur milli frumuplatnanna inn í miðbláæðina. Gallið fer öfuga leið. <H b="Gu 837" /></> : <>Hér er sama blaðka lituð eftir blóðflæði. Svæði 1 fær blóðið fyrst og hefur tvöfalt meira súrefni en svæði 3. Svæði 3 hefur mest af ensímunum sem afeitra. <H b="Go 328" /></>}</Mal>
      <Sledi n="Opna blöðkuna" v={sneid} set={setSneid} />
      <div className="takkar"><button type="button" aria-pressed={gall} onClick={() => setGall(!gall)}>Sýna gallið</button></div></>
    : syn === 'frumur' ? <><h2>{f.n}</h2><Mal>{f.x} <H b={f.b} /></Mal><Mal className="smatt">Smelltu á frumurnar. Sínusinn er opnaður að framan svo sjáist inn í hann.</Mal></>
    : syn === 'gestir' ? !g ? <><h2>Sendu gest inn</h2><Mal>Veldu gest og giskaðu á hvað verður um hann í sínusnum.{rett.length ? ` Þú hefur náð ${rett.length} af 5.` : ''}</Mal><div className="valkostir">{(Object.keys(GESTIR) as Gestur[]).map((k) => <button key={k} type="button" className={rett.includes(k) ? 'svar-rett' : ''} onClick={() => { setGestur(k); setSvar(null) }}>{GESTIR[k].n}</button>)}</div></>
      : <><h2>{g.n}</h2>{!svar ? <><Mal>Hvað verður um hann?</Mal><div className="valkostir">{SVOR.map(([k, t]) => <button key={k} type="button" onClick={() => { setSvar(k); if (k === g.s && !rett.includes(gestur!)) setRett([...rett, gestur!]) }}>{t}</button>)}</div></>
        : <div aria-live="polite"><p className={`domur ${svar === g.s ? 'rett' : 'rangt'}`}>{svar === g.s ? 'Rétt' : `Ekki rétt. ${SVOR.find((s) => s[0] === g.s)![1]}.`}</p><Mal>{g.x} <H b={g.b} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setGestur(null); setSvar(null) }}>{rett.length === 5 ? 'Allir komnir' : 'Næsti gestur'}</button></div></div>}</>
    : !B ? <><h2>Hvar brennur fyrst?</h2><Mal>Frumurnar í blöðkunni eru ekki allar eins viðkvæmar. Veldu skaðvald og giskaðu hvar hann skemmir fyrst.</Mal><div className="valkostir">{(Object.keys(BRUNI) as Efni[]).map((k) => <button key={k} type="button" onClick={() => { setEfni(k); setAgisk(null) }}>{BRUNI[k].n}</button>)}</div></>
      : <><h2>{B.n}</h2>{!agisk ? <><Mal>Hvar deyja frumurnar fyrst?</Mal><div className="valkostir"><button type="button" onClick={() => setAgisk(1)}>Svæði 1, næst portæðargreinunum</button><button type="button" onClick={() => setAgisk(3)}>Svæði 3, næst miðbláæðinni</button></div></>
        : <div aria-live="polite"><p className={`domur ${agisk === B.s ? 'rett' : 'rangt'}`}>{agisk === B.s ? 'Rétt' : `Ekki rétt. Það er svæði ${B.s}.`}</p><Mal>{B.x} <H b={B.b} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setEfni(null); setAgisk(null) }}>Næsti skaðvaldur</button></div></div>}</>}</>
  const nett = syn === 'bladka' || syn === 'bruni'
  return <Leiksvid {...ramma} lykill={`${syn}${syn === 'bladka' ? svoth : syn === 'frumur' ? fr : `${gestur}${svar}${efni}${agisk}`}`} blad={blad}>
    <Strigi key={nett ? 'b' : 's'} horn={HORN[syn]} hlidrun={0.11} ljomi={0.28} min={5} max={40} lysing={nett ? 'Sexhyrnd lifrarblaðka úr hundruðum lifrarfrumna með miðbláæð og æðagreinum í hornum' : 'Lifrarsínus opnaður langsum, með götóttu æðaþeli og frumunum í kring'}><Suspense fallback={null}>
      {nett ? <Bladkan syn={syn} svoth={svoth} sneid={syn === 'bladka' ? sneid : 0} efni={agisk ? efni : null} blod gall={gall && syn === 'bladka'} /> : <Sinus valin={syn === 'frumur' ? fr : null} velja={syn === 'frumur' ? setFr : undefined} gestur={gestur} byrjad={!!svar} />}
    </Suspense></Strigi>
  </Leiksvid>
}
