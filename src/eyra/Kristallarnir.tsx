import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './Eyra'
import { BOGAR, EYRAX, Hofud, Kupa, VM, Voelundur } from './Hofud'
import { tala } from './hljod'

type Syn = 'halli' | 'ferd' | 'flakk'
/** Kristallur úr kalsíumkarbónati: sexstrendingur með oddhvassa enda. */
const kristall = () => { const a = new THREE.CylinderGeometry(1, 1, 1.5, 6, 1, true), b = new THREE.ConeGeometry(1, 0.9, 6, 1, true).translate(0, 1.2, 0), c = new THREE.ConeGeometry(1, 0.9, 6, 1, true).rotateX(Math.PI).translate(0, -1.2, 0); return mergeGeometries([a, b, c].map((g) => g.toNonIndexed()))! }
const L = 11, B = 4.4, FR = 13, FD = 5, NK = 230
/** Bletturinn (macula): hárfrumur, hlaup og kristallar. Allt fyrir ofan frumurnar skekkist um leið og kristallarnir síga. */
function Blettur({ skekkja }: { skekkja: () => number }) {
  const n = FR * FD, g = useRef<THREE.Group>(null), fr = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), []), C = useMemo(() => ({ hvild: new THREE.Color('#8a78c8'), a: new THREE.Color('#ffc24a'), b: new THREE.Color('#33304e') }), [])
  const bolur = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.22, 0.03], [0.31, 0.25], [0.3, 0.6], [0.2, 1.0], [0.235, 1.3], [0.22, 1.36], [0, 1.37]].map(([x, y]) => new THREE.Vector2(x, y)), 24), [])
  const har = useMemo(() => { const p: THREE.BufferGeometry[] = []; for (let r = 0; r < 5; r++) for (let k = -2; k <= 2; k++) { const h = 0.28 + 0.13 * r; p.push(new THREE.CapsuleGeometry(0.014, h, 3, 6).translate(k * 0.052, h / 2, (r - 2) * 0.055 - Math.abs(k) * 0.01)) } p.push(new THREE.CapsuleGeometry(0.024, 0.98, 4, 8).translate(0, 0.49, 0.17)); return mergeGeometries(p)! }, [])
  const kr = useMemo(kristall, []), botn = useVef({ a: '#a8606a', b: '#6a3040', tid: 1.4, hryf: 0.02, gljai: 0.5 }), stada = useMemo(() => Array.from({ length: n }, (_, i) => ({ z: ((i % FR) + 0.5 - FR / 2) * (L / FR) + 0.12 * (slembi(i, 1) - 0.5), x: (Math.floor(i / FR) + 0.5 - FD / 2) * (B / FD), w: slembi(i, 2) * Math.PI * 2 })), [])
  const m4 = useMemo(() => new THREE.Matrix4(), [])
  useFrame(() => { const s = skekkja(); if (g.current) { m4.identity(); m4.elements[6] = s; g.current.matrix.copy(m4); g.current.matrixWorldNeedsUpdate = true }
    if (!fr.current) return; for (let i = 0; i < n; i++) { const q = stada[i], b = THREE.MathUtils.clamp(s * 1.7 * Math.cos(q.w), -1, 1); o.position.set(q.x, -1.37, q.z); o.updateMatrix(); fr.current.setMatrixAt(i, o.matrix); fr.current.setColorAt(i, c.copy(C.hvild).lerp(b > 0 ? C.a : C.b, Math.min(1, Math.abs(b) * 1.5))) } fr.current.instanceMatrix.needsUpdate = true; if (fr.current.instanceColor) fr.current.instanceColor.needsUpdate = true })
  return <group>
    <mesh position={[0, -1.62, 0]} material={botn} raycast={() => null}><boxGeometry args={[B + 0.3, 0.5, L + 0.3, 16, 4, 40]} /></mesh>
    <instancedMesh ref={fr} args={[bolur, undefined, n]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial roughness={0.35} clearcoat={0.8} /></instancedMesh>
    <group ref={g} matrixAutoUpdate={false}>
      <Agnir n={n} litur="#ffe2ec" ljos={0.12} f={(i, _t, o) => { const q = stada[i]; o.position.set(q.x, 0, q.z); o.rotation.y = q.w }}><primitive object={har} attach="geometry" /></Agnir>
      <mesh position={[0, 0.78, 0]} raycast={() => null} renderOrder={3}><boxGeometry args={[B + 0.1, 0.95, L + 0.1]} /><meshPhysicalMaterial color="#9fd8d0" transparent opacity={0.2} roughness={0.1} clearcoat={1} depthWrite={false} /></mesh>
      <Agnir n={NK} litur="#e8e2d4" ljos={0.05} f={(i, _t, o) => { const lag = Math.floor((i / NK) * 3); o.position.set((slembi(i, 5) - 0.5) * (B - 0.35 * lag), 1.36 + 0.2 * lag + 0.12 * slembi(i, 6), (slembi(i, 7) - 0.5) * (L - 0.5 * lag)); o.rotation.set(slembi(i, 8) * 6, slembi(i, 9) * 6, slembi(i, 10) * 6); o.scale.setScalar(0.11 + 0.08 * slembi(i, 11)) }}><primitive object={kr} attach="geometry" /></Agnir>
    </group>
  </group>
}
function Halli({ gradur }: { gradur: number }) {
  const h = useMjukt(THREE.MathUtils.degToRad(gradur), 4), g = useRef<THREE.Group>(null), s = useRef(0)
  useFrame((_, dt) => { if (g.current) g.current.rotation.x = h.current; s.current += (0.62 * Math.sin(h.current) - s.current) * Math.min(1, dt * 5) })
  return <group ref={g}><Hofud gler styrkur={0.5} /><Blettur skekkja={() => s.current} /></group>
}
const TOPPUR = 100, HROD = { afram: 0.9, bremsa: -1.25 }
export interface Bill { v: number; a: number }
function Ferd({ stig, onM }: { stig: 'afram' | 'bremsa' | 'fri'; onM: (b: Bill) => void }) {
  const S = useRef({ v: 0, a: 0, s: 0, x: 0, t: 0 }), g = useRef<THREE.Group>(null)
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05), q = S.current; q.t += dt
    const mark = stig === 'afram' && q.v < TOPPUR ? HROD.afram : stig === 'bremsa' && q.v > 0 ? HROD.bremsa : 0; q.a = mark; q.v = THREE.MathUtils.clamp(q.v + mark * 26 * dt, 0, TOPPUR); q.x += q.v * dt * 0.35; q.s += (-0.5 * mark - q.s) * Math.min(1, dt * 4.5)
    if (g.current) g.current.rotation.x += (-0.07 * mark - g.current.rotation.x) * Math.min(1, dt * 3)
    if (Math.floor(q.t * 8) !== Math.floor((q.t - dt) * 8)) onM({ v: q.v, a: q.a }) })
  return <><group ref={g}><Hofud gler styrkur={0.5} /><Blettur skekkja={() => S.current.s} /></group>
    <Agnir n={110} litur="#8fb8e8" ljos={0.7} f={(i, _t, o) => { const q = S.current, z = 60 * ((((slembi(i, 1) - q.x / 60) % 1) + 1) % 1) - 30, r = 13 + 12 * slembi(i, 2), w = slembi(i, 3) * Math.PI * 2; o.position.set(r * Math.cos(w), r * Math.sin(w) * 0.8, z); o.scale.set(1, 1, 0.6 + q.v * 0.09) }}><boxGeometry args={[0.05, 0.05, 0.6]} /></Agnir></>
}

/* ---------- Steinaflakk ---------- */
const X = (d: number) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (d * Math.PI) / 180), Y = (d: number) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (d * Math.PI) / 180)
interface Skref { t: string; h: string; x: string; q: THREE.Quaternion }
/** Stöðurnar í Epley-æfingu fyrir hægra eyra. Kristallarnir falla eingöngu undan þyngdaraflinu eftir göngunum. */
export const SKREF: Skref[] = [
  { t: 'Upprétt', h: 'Kristallar á röngum stað', x: 'Kristallar hafa losnað af blettinum í skjóðunni og lent í aftari göngunum. Meðan höfuðið er kyrrt liggja þeir á botninum og ekkert finnst.', q: Y(0) },
  { t: 'Snúa til hægri', h: 'Höfuðið 45° til hægri', x: 'Nú liggja aftari göngin í sama fleti og hreyfingin sem kemur næst.', q: Y(-45) },
  { t: 'Leggjast aftur', h: 'Heimurinn snýst', x: 'Kristallarnir falla frá biðunni og draga vökvann með sér. Cupula svignar og heilinn heldur að höfuðið snúist. Þetta gengur yfirleitt yfir á innan við mínútu.', q: X(-115).multiply(Y(-45)) },
  { t: 'Höfuð til vinstri', h: 'Áfram eftir bogann', x: 'Höfðinu er snúið 90° yfir á hina hliðina. Kristallarnir renna lengra eftir göngunum.', q: X(-115).multiply(Y(45)) },
  { t: 'Velta á hliðina', h: 'Nefið í átt að gólfi', x: 'Líkaminn veltur á vinstri hliðina og höfuðið snýst 90° í viðbót. Kristallarnir komast að sameiginlega leggnum.', q: X(-90).multiply(Y(135)) },
  { t: 'Setjast upp', h: 'Komnir heim', x: 'Kristallarnir detta úr göngunum niður í skjóðuna. Þar trufla þeir ekki lengur.', q: Y(0) },
]
const AFT = BOGAR[2], NS = 26, KS = 6, MESTA = (i: number) => 0.855 - 0.045 * slembi(i, 1)
function Flakk({ skref, onSvimi }: { skref: number; onSvimi: (x: number) => void }) {
  const g = useRef<THREE.Group>(null), S = useRef({ s: Array.from({ length: NS }, (_, i) => MESTA(i)), c: 0, t: 0, inn: Array(NS).fill(0) as number[] }), gv = useMemo(() => new THREE.Vector3(), []), q = useMemo(() => new THREE.Quaternion(), []), p = useMemo(() => AFT.ferill.getSpacedPoints(300), []), sn = useMemo(() => Array.from({ length: 301 }, (_, i) => AFT.ferill.getTangentAt(i / 300)), []), kr = useMemo(kristall, [])
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05), k = S.current; k.t += dt; if (!g.current) return; g.current.quaternion.slerp(SKREF[skref].q, 1 - Math.exp(-dt * 2.4)); gv.set(0, -1, 0).applyQuaternion(q.copy(g.current.quaternion).invert())
    let v = 0; for (let i = 0; i < NS; i++) { if (k.inn[i]) { k.inn[i] = Math.min(1, k.inn[i] + dt * 0.9); continue } const a = gv.dot(sn[Math.round(THREE.MathUtils.clamp(k.s[i], 0, 1) * 300)]), d = 0.12 * a * (0.75 + 0.5 * slembi(i, 2)) * dt, n = THREE.MathUtils.clamp(k.s[i] + d, 0, MESTA(i)); v += (n - k.s[i]) / Math.max(dt, 1e-3) / NS; k.s[i] = n; if (n <= 0.012 && skref === SKREF.length - 1) k.inn[i] = 0.01 }
    k.c += (-v * 14 - k.c / 2.2) * dt; if (Math.floor(k.t * 6) !== Math.floor((k.t - dt) * 6)) onSvimi(k.c) })
  return <group ref={g}><Hofud gler styrkur={0.42} />
    <Voelundur hlid={-1} k={KS} dofna={['hlidlaeg', 'fremri']}><Kupa b={AFT} c={() => S.current.c} />
      <Agnir n={NS} litur="#ffcf6a" ljos={0.35} f={(i, _t, o) => { const k = S.current, j = THREE.MathUtils.clamp(k.s[i], 0, 1) * 299, n = Math.floor(j), u = k.inn[i]; o.position.copy(p[n]).lerp(p[n + 1], j - n); o.position.x += 0.045 * (slembi(i, 3) - 0.5); o.position.y += 0.045 * (slembi(i, 4) - 0.5); o.position.z += 0.045 * (slembi(i, 5) - 0.5); if (u) { o.position.x += u * (0.87 + 0.16 * (slembi(i, 6) - 0.5) - o.position.x); o.position.z += u * (-0.3 + 0.18 * (slembi(i, 7) - 0.5) - o.position.z); o.position.y += u * (0.268 - o.position.y) } o.rotation.set(i, i * 2, k.s[i] * 40); o.scale.setScalar(0.015 + 0.007 * slembi(i, 8)) }}><primitive object={kr} attach="geometry" /></Agnir></Voelundur></group>
}
const HORN: Record<Syn, Horn> = { halli: { fra: MJO ? [-42, 7, 6] : [-34, 8, 5], a: [0, MJO ? -5 : -0.3, 0] }, ferd: { fra: MJO ? [-42, 7, 6] : [-34, 8, 5], a: [0, MJO ? -5 : -0.3, 0] }, flakk: { fra: [-36, 10, 13], a: [0, MJO ? -4.5 : -0.3, 0] } }
export default function Kristallarnir({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['halli', 'ferd', 'flakk'] as const, 'halli')), [gr, setGr] = useState(0), [stig, setStig] = useState<'afram' | 'bremsa' | 'fri'>('fri'), [bill, setBill] = useState<Bill>({ v: 0, a: 0 }), [skref, setSkref] = useState(0), [umferd, setU] = useState(0), [svimi, setSvimi] = useState(0)
  useEffect(() => { setStig('fri'); setBill({ v: 0, a: 0 }) }, [syn])
  const a = Math.abs(bill.a) > 0.05 ? Math.sign(bill.a) : 0, F = SKREF[skref], sv = Math.min(1, Math.abs(svimi)), hallar = Math.abs(gr) < 4 ? 0 : Math.sign(gr)
  const blad = <><Takkar merki="Sýn" kostir={[['halli', 'Halli'], ['ferd', 'Hröðun'], ['flakk', 'Steinaflakk']]} gildi={syn} velja={setSyn} />
    {syn === 'halli' ? <><h2>{hallar ? (hallar > 0 ? 'Kristallarnir síga fram' : 'Kristallarnir síga aftur') : 'Steinar í eyranu'}</h2><Mal>{hallar ? <>Þyngdin togar kristallana til og hárin svigna með. Sumar frumur örvast og aðrar þagna. Hver halli gefur sitt mynstur. <H b="Gu 675, 676" /></> : <>Þeir segja heilanum hvernig höfuðið hallar. Í skjóðunni og posanum er blettur (macula) um 2 mm í þvermál. Ofan á hárfrumunum liggur hlaup og á því kalkkristallar sem eru tvisvar til þrisvar sinnum þyngri en vökvinn. <H b="Gu 674, 675" /></>}</Mal>
        <Sledi n="Halli höfuðsins" min={-90} max={110} step={1} v={gr} set={setGr} gildi={gr ? `${Math.abs(gr)}° ${gr > 0 ? 'fram' : 'aftur'}` : 'upprétt'} /><ul className="lykill i-rod"><li><i style={{ background: '#ffc24a' }} />Fleiri boð</li><li><i style={{ background: '#8a78c8' }} />Hvíld</li><li><i style={{ background: '#33304e' }} />Færri boð</li></ul>
        <Mal className="smatt">Upprétt manneskja finnur hálfrar gráðu halla. Bletturinn í skjóðunni liggur nánast láréttur en sá í posanum lóðréttur og nýtist þegar þú liggur. <H b="Gu 674, 676" /></Mal></>
      : syn === 'ferd' ? <><h2>{a > 0 ? 'Eins og að detta aftur á bak' : a < 0 ? 'Kristallarnir kastast fram' : bill.v > 0 ? 'Jafn hraði finnst ekki' : 'Af stað'}</h2><Mal>{a > 0 ? 'Kristallarnir eru þyngri en vökvinn og verða eftir þegar bíllinn gefur í. Boðin eru þau sömu og ef þú hallaðist aftur.' : a < 0 ? 'Þegar bíllinn hægir á sér halda kristallarnir áfram. Boðin snúast við.' : bill.v > 0 ? 'Kristallarnir eru komnir á sama hraða og höfuðið og hárin standa bein. Bletturinn nemur hröðun en ekki hraða.' : 'Sömu kristallar segja þér líka hvort þú ert að fara hraðar eða hægar. Gefðu í og fylgstu með þeim.'} <H b="Gu 676" /></Mal>
        <div className="lifrarmaelar"><div><span>Hraði <b>{tala(bill.v)} km/klst.</b></span><i><u style={{ left: `calc(${(bill.v / TOPPUR) * 94}% )`, background: '#7fc4ff' }} /></i></div><div className={a ? 'illa' : ''}><span>Hröðun <b>{a > 0 ? 'fram' : a < 0 ? 'hemlun' : 'engin'}</b></span><i><u style={{ left: `calc(${50 + a * 34}% - 5px)`, background: a ? '#ffbe4a' : '#7fe0b0' }} /></i></div></div>
        <div className="takkar"><button type="button" className="adal" disabled={bill.v >= TOPPUR || stig === 'afram'} onClick={() => setStig('afram')}>Gefa í</button><button type="button" disabled={bill.v <= 0 || stig === 'bremsa'} onClick={() => setStig('bremsa')}>Bremsa</button></div><Mal className="smatt">Hlauparar halla sér fram þegar þeir leggja af stað. Þá vega hallinn og hröðunin hvort annað upp. <H b="Gu 676" /></Mal></>
        : <><p className="talning">Skref {skref + 1} af {SKREF.length}</p><h2>{F.h}</h2><Mal>{F.x} <H r={['kimzee14']} /></Mal><div className="lifrarmaelar"><div className={sv > 0.3 ? 'illa' : ''}><span>Svimi <b>{sv > 0.6 ? 'mikill' : sv > 0.2 ? 'nokkur' : 'enginn'}</b></span><i><u style={{ left: `calc(${sv * 94}%)`, background: sv > 0.3 ? '#ff8a6a' : '#7fe0b0' }} /></i></div></div>
          <div className="takkar">{skref > 0 && skref < SKREF.length - 1 && <button type="button" onClick={() => setSkref(skref - 1)}>Til baka</button>}{skref < SKREF.length - 1 ? <button type="button" className="adal" onClick={() => setSkref(skref + 1)}>{SKREF[skref + 1].t}</button> : <button type="button" className="adal" onClick={() => { setSkref(0); setU(umferd + 1); setSvimi(0) }}>Aftur frá byrjun</button>}</div>
          <Mal className="smatt">Æfingin heitir Epley og er gerð með fagfólki sem finnur fyrst í hvaða göngum kristallarnir eru. Aftari göngin eiga í hlut í 60 til 90% tilfella. Vandinn getur komið aftur. <H r={['kimzee14', 'hilton14']} /></Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${syn === 'flakk' ? skref : syn === 'ferd' ? `${a}${bill.v > 0}` : hallar}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} min={6} max={110} ljomi={0.22} lysing="Hárfrumur, hlaup og kristallar í jafnvægisskynfærinu"><Suspense fallback={null}>
      {syn === 'halli' ? <Halli gradur={gr} /> : syn === 'ferd' ? <Ferd stig={stig} onM={setBill} /> : <Flakk key={umferd} skref={skref} onSvimi={setSvimi} />}
      {!MJO && syn === 'halli' && gr === 0 && <><Merki position={[-B / 2, 1.6, 3.6]} hlid={70} texti="Kalkkristallar" flokkur="lina" /><Merki position={[-B / 2, 0.7, 4.6]} hlid={90} texti="Hlaup" flokkur="lina" /><Merki position={[-B / 2, -0.8, 4.8]} hlid={80} texti="Hárfrumur" flokkur="lina" /></>}
      {!MJO && syn === 'flakk' && skref === 0 && [['Aftari göng', 0.45, -120], ['Kristallar', 0.8, 120]].map(([t, s, h]) => { const p = AFT.ferill.getPointAt(s as number); return <Merki key={t} position={[-EYRAX + VM[0] + (p.x - VM[0]) * KS, VM[1] + (p.y - VM[1]) * KS, VM[2] + (p.z - VM[2]) * KS]} hlid={h as number} texti={t as string} flokkur="lina" /> })}
    </Suspense></Strigi>
  </Leiksvid>
}
