import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { pudi } from '../magi/pudi'
import { useMjukt, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { GERD } from '../tharmar/efni'
import { heilTota, RK, TH, TOPPUR, Y1 } from '../tharmar/tota'
import { Brjostid, MJO } from './Likon'

type Syn = 'motefni' | 'sykrur' | 'leidin'
const IGA = '#8ad0ff', SYKILL = '#ff5a6a', BIFIDO = '#5ad8a8', FASYKRA = '#ffb84a', LAKT = '#dff0ff', lerp = THREE.MathUtils.lerp
/** Y-laga mótefni, tvö saman hala við hala eins og í slími og mjólk. */
const iga = () => mergeGeometries([1, -1].flatMap((s) => [new THREE.CapsuleGeometry(0.04, 0.12, 4, 8).translate(0, 0.09 * s, 0), ...[-1, 1].map((k) => new THREE.CapsuleGeometry(0.036, 0.14, 4, 8).rotateZ(-0.7 * k * s).translate(0.07 * k, 0.24 * s, 0))]))!
/** Stafur með svipum. */
const stafur = () => mergeGeometries([new THREE.CapsuleGeometry(0.2, 0.55, 10, 20).toNonIndexed(), ...[-0.12, 0, 0.12].map((x, i) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 7 }, (_, j) => new THREE.Vector3(x + 0.07 * Math.sin(j * 1.7 + i), -0.42 - j * 0.12, 0.05 * Math.cos(j * 1.7 + i)))), 20, 0.015, 6).toNonIndexed())])!
/** Bifidobakteríur eru oft greinóttar eins og Y. */
const greinott = () => mergeGeometries([new THREE.CapsuleGeometry(0.11, 0.34, 8, 14).translate(0, -0.17, 0), ...[-1, 1].map((k) => new THREE.CapsuleGeometry(0.1, 0.24, 8, 14).translate(0, 0.17, 0).rotateZ(0.65 * k))])!
/** Stutt sykrukeðja með grein. */
const fasykra = () => mergeGeometries([[0, 0], [0.13, 0.05], [0.26, 0], [0.39, 0.05], [0.28, 0.14]].map(([x, y]) => new THREE.IcosahedronGeometry(0.075, 2).translate(x - 0.2, y, 0)))!
const R = RK + TH, S = 0.72, TOTA_Y = -4.6
interface Tota { x: number; z: number }
function Totur({ t, y = TOTA_Y }: { t: Tota[]; y?: number }) {
  const g = useMemo(heilTota, []), m = useVef(GERD.fruma), r = useRef<(THREE.Mesh | null)[]>([])
  useFrame(({ clock }) => r.current.forEach((e, i) => { if (e) e.rotation.z = 0.035 * Math.sin(clock.elapsedTime * 0.8 + i * 1.7) }))
  return <>{t.map(({ x, z }, i) => <mesh key={i} ref={(e) => { r.current[i] = e }} geometry={g} material={m} position={[x, y, z]} scale={S} raycast={() => null} />)}</>
}
/** Punktur á toppi totu. */
const toppur = (t: Tota, i: number, o: THREE.Vector3, ut = 0) => { const a = slembi(i, 31) * Math.PI, b = 0.25 + slembi(i, 32) * 1.1, r = (R + ut) * S; return o.set(t.x + Math.cos(a) * Math.sin(b) * r, TOTA_Y + Y1 * S + Math.cos(b) * r, t.z + Math.sin(a) * Math.sin(b) * r) }

/* ---------- Mótefnin ---------- */
const RAD: Tota[] = [-9.6, -6.4, -3.2, 0, 3.2, 6.4, 9.6].flatMap((x, i) => [{ x, z: 0 }, { x: x + 1.5, z: -2.6 + (i % 2) * 0.4 }]), NB = 22
function Motefnin({ a }: { a: boolean }) {
  const M = useMjukt(a ? 1 : 0, 0.8), st = useMemo(stafur, []), Y = useMemo(iga, []), v = useMemo(() => new THREE.Vector3(), []), w = useMemo(() => new THREE.Vector3(), []), n = useMemo(() => new THREE.Vector3(), []), q = useMemo(() => new THREE.Quaternion(), [])
  /** Með mótefnum svífa sýklarnir hjá en án þeirra setjast þeir á toturnar. */
  const syk = (i: number, t: number, p: THREE.Vector3, k: THREE.Quaternion) => {
    const T = RAD[(i * 2) % RAD.length], u = (slembi(i) + t * 0.022) % 1; toppur(T, i, w, 0.2); n.set(w.x - T.x, w.y - TOTA_Y - Y1 * S, w.z - T.z).normalize()
    p.set(lerp(-12.5, 12.5, u) + 0.2 * Math.sin(t * 0.7 + i), 0.8 + slembi(i, 1) * 2.8 + 0.2 * Math.sin(t + i * 2), 0.9 - slembi(i, 2) * 2.4)
    const f = mjuk(0, 1, Math.max(0, Math.min(1, M.current * 1.5 - slembi(i, 5) * 0.5))); p.lerpVectors(w, p, f)
    q.setFromEuler(new THREE.Euler(0, 0, 1.2 + 0.6 * Math.sin(t * 0.5 + i))); k.setFromUnitVectors(v.set(0, 1, 0), n).slerp(q, f); return f
  }
  const p0 = useMemo(() => new THREE.Vector3(), []), k0 = useMemo(() => new THREE.Quaternion(), [])
  return <group>
    <Totur t={RAD} />
    <Agnir n={NB} litur={SYKILL} ljos={0.2} f={(i, t, o) => { syk(i, t, o.position, o.quaternion) }}><primitive object={st} attach="geometry" /></Agnir>
    {/* Sex mótefni á hverjum sýkli */}
    <Agnir n={NB * 6} litur={IGA} ljos={0.5} f={(i, t, o) => { const b = Math.floor(i / 6), j = i % 6, f = syk(b, t, p0, k0); if (f < 0.3) return false; const h = j * 2.1 + b; v.set(Math.cos(h) * 0.42, ((j % 3) - 1) * 0.3, Math.sin(h) * 0.42).applyQuaternion(k0); o.position.copy(p0).add(v); o.quaternion.setFromUnitVectors(w.set(0, 1, 0), v.normalize()); o.scale.setScalar(1.15 * mjuk(0.3, 0.8, f)) }}><primitive object={Y} attach="geometry" /></Agnir>
    <Agnir n={90} litur={IGA} ljos={0.5} f={(i, t, o) => { if (slembi(i, 9) > M.current) return false; const u = (slembi(i) + t * 0.035) % 1; o.position.set(lerp(-13, 13, u), 0.4 + slembi(i, 1) * 4.2 + 0.25 * Math.sin(t + i), 1.1 - slembi(i, 2) * 3); o.rotation.set(t * 0.4 + i, i, t * 0.3); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }}><primitive object={Y} attach="geometry" /></Agnir>
    <Merki position={[-3.2, -2.2, 1.4]} texti="Þarmatotur barnsins" flokkur="daufur" />{a && !MJO && <Merki position={[5.4, 4.4, 0.4]} texti="IgA úr mjólkinni" flokkur="daufur" />}
  </group>
}

/* ---------- Fásykrurnar ---------- */
const VINSTRI: Tota[] = [-7.4, -4.4].flatMap((x) => [{ x, z: 0 }, { x: x + 1.4, z: -2.4 }]), NX = 9, NZ = 5, GOLF = -2.1
function Sykrurnar({ a }: { a: boolean }) {
  const A = useMjukt(a ? 1 : 0, 0.7), V = useMjukt(a ? 1 : 0.14, 0.22), st = useMemo(stafur, []), gr = useMemo(greinott, []), fs = useMemo(fasykra, []), P = useMemo(() => pudi((u, v, w, p) => { p.set(u * 0.42, v * 0.9, w * 0.42) }), []), F = useRef<THREE.InstancedMesh>(null), m = useVef({ a: '#d88a84', b: '#9a4a52', tid: 2.4, hryf: 0.02, gljai: 0.7 }), o = useMemo(() => new THREE.Object3D(), [])
  useFrame(() => { if (!F.current) return; for (let i = 0; i < NX * NZ; i++) { const x = i % NX, z = Math.floor(i / NX); o.position.set(1.2 + (x + (z % 2) * 0.5) * 0.86, GOLF - 0.9 + 0.12 * Math.sin(x * 0.9 + z), 0.6 - z * 0.86); o.updateMatrix(); F.current.setMatrixAt(i, o.matrix) } F.current.instanceMatrix.needsUpdate = true })
  const bk = (i: number, t: number, p: THREE.Vector3) => p.set(1.5 + slembi(i, 1) * 7.2 + 0.12 * Math.sin(t * 0.6 + i), GOLF + 0.45 + slembi(i, 2) * 3.2 + 0.1 * Math.sin(t * 0.8 + i * 2), 0.8 - slembi(i, 3) * 3)
  return <group>
    <Totur t={VINSTRI} /><instancedMesh ref={F} args={[P, m, NX * NZ]} frustumCulled={false} raycast={() => null} />
    {/* Mjólkursykurinn er tekinn upp í smáþörmunum */}
    <Agnir n={90} litur={LAKT} ljos={0.6} r={0.075} f={(i, t, q) => { const u = (slembi(i, 4) + t * 0.06) % 1, T = VINSTRI[(i * 2) % VINSTRI.length]; toppur(T, i, q.position, -0.25); const x = q.position.x, y = q.position.y, z = q.position.z, k = mjuk(0.3, 1, u); q.position.set(lerp(-13, x, Math.min(1, u * 1.4)), lerp(2.6 + slembi(i, 5) * 2, y, k), lerp(1, z, k)); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }} />
    {/* Fásykrurnar fara ómeltar hjá og enda hjá bakteríunum */}
    <Agnir n={80} litur={FASYKRA} ljos={0.35} f={(i, t, q) => { if (slembi(i, 6) > A.current) return false; const u = (slembi(i, 7) + t * 0.045) % 1, x1 = 1.8 + slembi(i, 8) * 7; q.position.set(lerp(-13, x1, u), lerp(1.4 + slembi(i, 9) * 3, GOLF + 0.9 + slembi(i, 10) * 2.4, mjuk(0.55, 1, u)) + 0.15 * Math.sin(t + i), 1 - slembi(i, 11) * 2.4); q.rotation.set(t * 0.4 + i, i, t * 0.3 + i); q.scale.setScalar(Math.min(1, u * 9, (1 - u) * 10)) }}><primitive object={fs} attach="geometry" /></Agnir>
    <Agnir n={MJO ? 80 : 130} litur={BIFIDO} ljos={0.2} f={(i, t, q) => { const s = mjuk(0, 0.08, V.current - slembi(i, 12) * 0.95); if (s < 0.01) return false; bk(i, t, q.position); q.rotation.set(slembi(i, 13) * 2 - 1, i, slembi(i, 14) * 6 + 0.2 * Math.sin(t + i)); q.scale.setScalar(s) }}><primitive object={gr} attach="geometry" /></Agnir>
    <Agnir n={7} litur={SYKILL} ljos={0.2} f={(i, t, q) => { bk(i + 500, t, q.position); q.rotation.set(0.3, i, i * 1.3 + 0.2 * Math.sin(t + i)); q.scale.setScalar(0.8) }}><primitive object={st} attach="geometry" /></Agnir>
    <Merki position={[-4.4, -2.6, 1.4]} texti="Smáþarmar" flokkur="daufur" /><Merki position={[4.8, -4.3, 0.6]} texti="Ristill" flokkur="daufur" />{!MJO && <><Merki position={[6.4, 2.6, 0.4]} texti="Bifidobakteríur" flokkur="daufur" />{a && <Merki position={[-1.2, 3.6, 0.6]} texti="Fásykrur" flokkur="daufur" />}</>}
  </group>
}

/* ---------- Frá þörmum móður til þarma barns ---------- */
const MODIR: Tota[] = [{ x: -12, z: 0 }, { x: -9.6, z: -1.8 }], BARN: Tota[] = [{ x: 11.4, z: 0 }, { x: 13.8, z: -1.8 }]
const BLOD: P3[] = [[-11, -4.2, 0.3], [-9.4, -6, 0.2], [-5.5, -6.6, 0], [-2.6, -5.2, 0.1], [-1.2, -2.6, 0.3], [0, -0.4, 0.5]]
const SKREF: { n: string; h: string; x: string; b: string }[] = [
  { n: 'Sýkill', h: 'Móðirin mætir sýkli', x: 'Bakterían kemst í þarma hennar. Nýfætt barnið hefur aldrei mætt þessari bakteríu og á engin eigin mótefni gegn henni.', b: 'Ja 426, 503' },
  { n: 'B-fruma', h: 'B-fruma vaknar í þörmunum', x: 'Ónæmiskerfið í slímhúðinni velur B-frumur sem þekkja sýkilinn. Þær fjölga sér og fara út í blóðið.', b: 'Ja 503, 507' },
  { n: 'Brjóstið', h: 'Æðarnar í brjóstinu grípa hana', x: 'Við brjóstagjöf bera æðar brjóstsins sama merki og æðar þarmanna. Frumurnar rata þess vegna þangað og búa til IgA.', b: 'Ja 503' },
  { n: 'Barnið', h: 'Vörnin fer með mjólkinni', x: 'Barnið fær tilbúin mótefni gegn sýklum sem móðirin hefur mætt. Þau vinna í þörmum þess þar til það býr til sín eigin.', b: 'Ja 426, 503' },
]
function Leidin({ s }: { s: number }) {
  const st = useMemo(stafur, []), Y = useMemo(iga, []), ae = useMemo(() => ror(BLOD, 0.34, 120, 16), [])
  return <group>
    <Totur t={MODIR} /><Totur t={BARN} />
    <Aed geo={ae} litur="#c03a3a" dokk="#7a1a1e" ljos="#ff8a7a" puls={0.4} hradi={0.6} birta={0.5} />
    <group position={[0, -0.4, -0.4]} rotation={[0, Math.PI / 2, 0]} scale={0.72}><Brjostid stig={{ gangar: 1, bledlar: 0.9, mjolk: s > 2 ? 1 : 0.6, rennsli: s > 2 ? 1 : 0 }} /></group>
    <Agnir n={9} litur={SYKILL} ljos={0.25} f={(i, t, o) => { o.position.set(-12.6 + slembi(i, 1) * 4 + 0.25 * Math.sin(t * 0.7 + i), -1 + slembi(i, 2) * 2.6 + 0.2 * Math.sin(t + i * 2), 1 - slembi(i, 3) * 1.4); o.rotation.set(0, 0, i + 0.3 * Math.sin(t * 0.6 + i)); o.scale.setScalar(0.8) }}><primitive object={st} attach="geometry" /></Agnir>
    {s > 2 && <Agnir n={5} litur={SYKILL} ljos={0.25} f={(i, t, o) => { o.position.set(10.6 + slembi(i, 4) * 3.4 + 0.25 * Math.sin(t * 0.7 + i), -0.4 + slembi(i, 5) * 2.4, 1 - slembi(i, 6)); o.rotation.set(0, 0, i * 2); o.scale.setScalar(0.8) }}><primitive object={st} attach="geometry" /></Agnir>}
    {s > 0 && <Fljot leid={BLOD} n={26} litur="#b48aff" magn={() => 0.9} hradi={0.08} dreif={0.2} ljos={0.35}><sphereGeometry args={[0.24, 20, 14]} /></Fljot>}
    {s > 1 && <Agnir n={20} litur="#b48aff" ljos={0.4} f={(i, t, o) => { o.position.set(-0.6 + slembi(i, 7) * 2.6, -2.4 + slembi(i, 8) * 4.6, 0.6 + 0.1 * Math.sin(t + i)); o.scale.setScalar(1 + 0.05 * Math.sin(t * 2 + i)) }}><sphereGeometry args={[0.2, 20, 14]} /></Agnir>}
    {s > 1 && <Fljot leid={[[0.6, 0.4, 0.7], [2.2, -0.6, 0.7], [4, -1.1, 0.5], [6.6, 0.4, 0.6], [9.4, 1.6, 0.9], [12.6, 0.6, 1.1]]} n={s > 2 ? 90 : 16} litur={IGA} magn={() => (s > 2 ? 1 : 0.5)} hradi={0.09} dreif={0.35} ljos={0.6}><primitive object={Y} attach="geometry" /></Fljot>}
    <Merki position={[-11, -4.6, 1]} texti="Þarmar móður" flokkur="daufur" /><Merki position={[12.4, -4.6, 1]} texti="Þarmar barns" flokkur="daufur" />{!MJO && <Merki position={[-6, -6.9, 0.2]} texti="Blóð" flokkur="daufur" />}
  </group>
}

const HORN: Record<'motefni' | 'sykrur', Horn> = { motefni: { fra: MJO ? [0, 3, 24] : [1, 4, 17], a: [0, MJO ? -0.6 : 0.4, -0.6] }, sykrur: { fra: MJO ? [0.4, 4, 48] : [0.8, 3.4, 25], a: [0.4, MJO ? -3 : -0.4, -0.4] } }
const HL: Horn[] = MJO ? [{ fra: [-10.6, 1, 17], a: [-10.6, -2, 0] }, { fra: [-6, 0, 24], a: [-6, -3, 0] }, { fra: [1, 1, 21], a: [1, -1, 0] }, { fra: [8.6, 1, 34], a: [8.6, -2, 0] }] : [0, 1, 2, 3].map(() => ({ fra: [0.4, 2, 44], a: [0.4, -0.8, 0] }))
export default function Barnid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['motefni', 'sykrur', 'leidin'] as const, 'motefni')), [a, setA] = useState(false), [s, setS] = useState(0), K = SKREF[s]
  const blad = syn === 'motefni' ? <><h2>{a ? 'Mótefnin halda sýklunum frá' : 'Nýfætt barn á fáar varnir'}</h2>
    <Mal>{a ? <>IgA úr mjólkinni sest á bakteríurnar svo þær ná ekki að festa sig við þarmavegginn. Bólga fylgir því ekki. <H b="Ja 426, 508" /></> : <>Allir sýklar eru nýir fyrir því og það er enn ekki farið að búa til eigin mótefni að ráði. Hér setjast bakteríur á þarmatoturnar. <H b="Ja 426, 508" /></>}</Mal>
    <div className="takkar"><button type="button" className="adal" aria-pressed={a} onClick={() => setA(!a)}>{a ? 'Taka mótefnin burt' : 'Gefa mjólk með mótefnum'}</button></div>
    <Mal className="smatt">Barnið fékk líka mótefni fyrir fæðingu, en þá aðra gerð. IgG fór til þess yfir fylgjuna. Í mjólkinni eru auk þess hvít blóðkorn sem ráðast á bakteríur. <H b="Ja 426; Gu 1016" /></Mal></>
    : syn === 'sykrur' ? <><h2>{a ? 'Matur handa bakteríunum' : 'Mjólk án fásykra'}</h2>
      <Mal>{a ? <>Barnið getur ekki melt fásykrur móðurmjólkurinnar. Þær fara ósnertar alla leið í ristilinn og þar lifa bifidobakteríur á þeim. <H r={['marcobal12', 'asakuma11']} /></> : <>Mjólkursykurinn er klofinn og tekinn upp í smáþörmunum svo hann nýtist barninu sjálfu. Hér vantar matinn handa bakteríunum í ristlinum. <H b="Gu 790, 796" /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" aria-pressed={a} onClick={() => setA(!a)}>{a ? 'Taka fásykrurnar burt' : 'Bæta fásykrum við'}</button></div>
      <Mal className="smatt">Fásykrur eru þriðji stærsti efnaflokkurinn í brjóstamjólk. Í ræktun uxu bifidobakteríur og Bacteroides vel á þeim en E. coli lítið eða ekkert. Fjöldinn á myndinni er til skýringar. <H r={['marcobal12', 'marcobal10']} /></Mal></>
      : <><h2>{K.h}</h2><Mal>{K.x} <H b={K.b} /></Mal>
        <Takkar merki="Skref" kostir={SKREF.map((x, i) => [`${i}`, x.n] as [string, string])} gildi={`${s}`} velja={(x) => setS(+x)} />
        <div className="takkar"><button type="button" className="adal" onClick={() => setS((s + 1) % 4)}>{s === 3 ? 'Aftur frá byrjun' : 'Næsta skref'}</button></div>
        <Mal className="smatt">Bakteríur, frumur og mótefni eru teiknuð miklu stærri en þau eru í raun.</Mal></>
  return <Leiksvid {...ramma} lykill={`${syn}${a}${s}`} blad={<><Takkar merki="Sýn" kostir={[['motefni', 'Mótefnin'], ['sykrur', 'Fásykrurnar'], ['leidin', 'Frá móður til barns']]} gildi={syn} velja={(x) => { setSyn(x); setA(false); setS(0) }} />{blad}</>}>
    <Strigi key={syn} horn={syn === 'leidin' ? HL[s] : HORN[syn]} hlidrun={0.12} min={5} max={70} ljomi={0.22} lysing={syn === 'motefni' ? 'Þarmatotur ungbarns með bakteríum og mótefnum' : syn === 'sykrur' ? 'Smáþarmar og ristill ungbarns með mjólkursykri, fásykrum og bakteríum' : 'Þarmar móður, brjóst og þarmar barns með leið B-frumna og mótefna'}><Suspense fallback={null}>{syn === 'motefni' ? <Motefnin a={a} /> : syn === 'sykrur' ? <Sykrurnar a={a} /> : <Leidin s={s} />}</Suspense></Strigi>
  </Leiksvid>
}
