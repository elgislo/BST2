import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { tifa } from '../svid/hradi'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Efni, lerp, LIT, Maelir } from './efni'

type Syn = 'snid' | 'arin' | 'fordi'

/* ---------- Fruman skorin ---------- */
/** Fleygur er tekinn úr himnunni að framan svo sjáist inn. */
const FRA = 0.7 * Math.PI, VIDD = 1.42 * Math.PI, R0 = 1.42
/** Umfrymið er alltaf jafnmikið. Því ræður hlutfall dropans öllu um stærð frumunnar. */
const radi = (v: number) => R0 * Math.cbrt(0.2 / (1 - v))
/** Punktur á skurðbrún: a er önnur hvor brúnin og b er hornið frá toppi. */
const brun = (a: number, b: number, r: number, o: THREE.Vector3) => o.set(-Math.cos(a) * Math.sin(b) * r, Math.cos(b) * r, Math.sin(a) * Math.sin(b) * r)
const KB = 0.8, UPP = new THREE.Vector3(0, 1, 0)
function Snid({ v }: { v: number }) {
  const V = useMjukt(v, 3), H0 = useRef<THREE.Group>(null), D = useRef<THREE.Mesh>(null), K = useRef<THREE.Group>(null), hop = useRef<THREE.Group>(null), w = useMemo(() => new THREE.Vector3(), []), n = useMemo(() => new THREE.Vector3(), [])
  const skel = useMemo(() => new THREE.SphereGeometry(1, 90, 60, FRA, VIDD), []), kant = useMemo(() => [FRA, FRA + VIDD].map((a) => new THREE.CircleGeometry(1, 80, -Math.PI / 2, Math.PI).rotateY(Math.PI + a)), [])
  const him = useVef({ a: '#e8a884', b: '#b06a5a', tid: 4, hryf: 0.012, gljai: 0.6, tvihlida: true }), kj = useVef({ a: '#9a68ae', b: '#5c3670', tid: 6, hryf: 0.02, gljai: 0.4 })
  const dropi = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LIT.fita, emissive: LIT.fita, emissiveIntensity: 0.05, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.55 }), [])
  const hv = useMemo(() => Array.from({ length: 26 }, (_, i) => ({ a: i % 2 ? FRA : FRA + VIDD, b: (i % 2 ? 1.25 : 0.4) + (i % 2 ? 1.6 : 2.4) * slembi(i, 1) })), [])
  useFrame(({ clock }) => {
    const h = V.current, r = radi(h) * (1 + 0.006 * Math.sin(clock.elapsedTime * 1.3)), d = r * Math.cbrt(h), fl = mjuk(0.8, 0.95, h); H0.current?.scale.setScalar(r); D.current?.scale.setScalar(d)
    // Kjarninn fletst út eftir því sem dropinn þrýstir meira á hann.
    if (K.current) { brun(FRA, KB, d + lerp(0.13, 0.075, fl), K.current.position); brun(FRA, KB, 1, n); K.current.quaternion.setFromUnitVectors(UPP, n); K.current.scale.set(lerp(0.34, 0.46, fl), lerp(0.2, 0.1, fl), lerp(0.34, 0.46, fl)) }
    if (hop.current) hop.current.rotation.y = 0.12 * Math.sin(clock.elapsedTime * 0.3)
  })
  const r = radi(v)
  return <group ref={hop}>
    <group ref={H0}><mesh geometry={skel} material={him} raycast={() => null} />{kant.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><Efni c="#f2c0a0" tvi /></mesh>)}</group>
    <mesh ref={D} material={dropi} raycast={() => null}><sphereGeometry args={[1, 90, 64]} /></mesh>
    <group ref={K}><mesh material={kj} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></mesh><mesh scale={[1.3, 1.45, 1.3]} raycast={() => null} renderOrder={4}><sphereGeometry args={[1, 40, 28]} /><Efni c="#f2b494" gegn={0.3} /></mesh></group>
    <Agnir n={26} litur={LIT.hvatberi} ljos={0.18} f={(i, t, o) => { const q = hv[i], h = V.current, m = (radi(h) * (1 + Math.cbrt(h))) / 2; brun(q.a, q.b, m, o.position); brun(q.a, q.b + 0.01, m, w).sub(o.position).normalize(); o.quaternion.setFromUnitVectors(UPP, w); o.rotateY(0.2 * Math.sin(t + i)); o.scale.setScalar(lerp(0.95, 0.65, mjuk(0.8, 0.95, h))) }}><capsuleGeometry args={[0.04, 0.12, 6, 12]} /></Agnir>
    <Merki position={[-0.1, -0.3, r * 0.97]} texti="Fitudropi" flokkur="fremst" />
    <Merki position={brun(FRA, KB, r * 1.02, new THREE.Vector3())} hlid={70} texti="Kjarni" flokkur="lina" /><Merki position={brun(FRA, 2.1, r * 0.98, new THREE.Vector3())} hlid={60} texti="Umfrymi með hvatberum" flokkur="lina" />
  </group>
}

/* ---------- Tíu ár ---------- */
const NU = 100
/** Röðin sem frumurnar endurnýjast í, dreift um allan reitinn. */
const ROD = (() => { const s = Array.from({ length: NU }, (_, i) => i).sort((a, b) => slembi(a, 5) - slembi(b, 5)), u = new Array<number>(NU); s.forEach((x, i) => { u[x] = i }); return u })()
/** Árið sem fruma númer k í röðinni er skipt út, ef tíunda hver fer á ári. */
const AR = (k: number) => Math.log(1 - (k + 0.5) / NU) / Math.log(0.9)
function Arin({ ar }: { ar: number }) {
  const A = useMjukt(ar, 8), gomul = useMemo(() => new THREE.Color(LIT.fita), []), ny = useMemo(() => new THREE.Color('#7fd8a0'), []), p = useMemo(() => new THREE.Vector3(), [])
  const stad = (i: number, o: THREE.Vector3) => { const x = i % 10, y = Math.floor(i / 10); return o.set((x - 4.5 + (y % 2) * 0.5 - 0.25) * 0.98 + 0.12 * (slembi(i, 6) - 0.5), (4.5 - y) * 0.86 + 0.12 * (slembi(i, 7) - 0.5), 0.5 * (slembi(i, 8) - 0.5)) }
  const st = (i: number) => (0.46 + 0.12 * slembi(i, 9)) * (0.25 + 0.75 * mjuk(0, 0.35, Math.abs(A.current - AR(ROD[i]))))
  return <group rotation={[-0.12, -0.12, 0]}>
    <Agnir n={NU} litur="#fff" lita={(i, c) => { c.copy(A.current > AR(ROD[i]) ? ny : gomul) }} f={(i, t, o) => { stad(i, o.position); o.scale.setScalar(st(i) * (1 + 0.012 * Math.sin(t * 1.4 + i))) }}><sphereGeometry args={[1, 32, 24]} /></Agnir>
    <Agnir n={NU} litur={LIT.kjarni} ljos={0.08} f={(i, _t, o) => { const r = st(i), a = slembi(i, 10) * 6.283; stad(i, p); o.position.set(p.x + Math.cos(a) * r * 0.72, p.y + Math.sin(a) * r * 0.72, p.z + r * 0.68); o.lookAt(o.position.x * 2 - p.x, o.position.y * 2 - p.y, o.position.z * 2 - p.z); o.scale.set(0.11, 0.08, 0.035) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    {/* Fitan sjálf kemur og fer miklu örar en frumurnar */}
    <Agnir n={70} litur={LIT.fitusyra} ljos={0.8} r={0.05} f={(i, t, o) => { const u = (slembi(i, 11) + t * 0.16) % 1, k = i % 2 ? 1 - u : u; stad(Math.floor(slembi(i, 12) * NU), p); o.position.set(p.x + (slembi(i, 13) - 0.5) * 1.4 * k, p.y + 0.9 * k, p.z + 0.5 + 1.7 * k); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
  </group>
}

/* ---------- Forðinn ---------- */
const DAGAR = 28, TMP = new THREE.Vector3()
function Hrugan({ x, n, hlutfall, litur, rad, vatn }: { x: number; n: number; hlutfall: () => number; litur: string; rad: number; vatn?: boolean }) {
  const P = useMemo(() => {
    const u: THREE.Vector3[] = []
    for (let lag = 0; u.length < n; lag++) { const R = Math.max(rad * 0.4, 1.6 * (1 - lag / 11.5)); for (let r = 0; r <= R && u.length < n; r += rad * 1.9) { const m = r === 0 ? 1 : Math.floor((2 * Math.PI * r) / (rad * 1.95)); for (let j = 0; j < m && u.length < n; j++) { const a = (j / m) * 6.283 + lag; u.push(new THREE.Vector3(Math.cos(a) * r, lag * rad * 1.5 + rad, Math.sin(a) * r)) } } }
    return u
  }, [n, rad]), til = (k: number) => mjuk(0, 1, hlutfall() * (P.length + 1) - k)
  return <group position={[x, -1.9, 0]}>
    <Agnir n={P.length} litur={litur} ljos={0.08} f={(i, _t, o) => { const u = til(i); if (u < 0.02) return false; o.position.copy(P[i]); o.position.y += (1 - u) * 0.6; o.scale.setScalar(u) }}><icosahedronGeometry args={[rad, 3]} /></Agnir>
    {vatn && <Agnir n={P.length * 4} litur="#7fc4ff" ljos={0.4} gegn={0.6} f={(i, t, o) => { const k = i % P.length, u = til(k); if (u < 0.02) return false; const a = slembi(i, 2) * 6.283 + t * 0.2; o.position.copy(P[k]).add(TMP.set(Math.cos(a) * rad * 1.15, rad * (slembi(i, 3) * 1.4 - 0.4), Math.sin(a) * rad * 1.15)); o.scale.setScalar(u) }}><sphereGeometry args={[rad * 0.4, 14, 10]} /></Agnir>}
  </group>
}
function Fordi({ d }: { d: number }) {
  const D = useMjukt(d, 7)
  return <group>
    <Hrugan x={-2.1} n={9} hlutfall={() => Math.max(0, 1 - D.current)} litur="#f0a92e" rad={0.24} vatn /><Hrugan x={1.7} n={260} hlutfall={() => Math.max(0, 1 - D.current / DAGAR)} litur={LIT.fita} rad={0.172} />
    {[-2.1, 1.7].map((x) => <mesh key={x} position={[x, -1.98, 0]} raycast={() => null}><cylinderGeometry args={[1.78, 1.86, 0.14, 64]} /><meshPhysicalMaterial color="#3a2a48" roughness={0.45} clearcoat={0.5} /></mesh>)}
    <Merki position={[-2.1, -2.35, 1.4]} texti="Glýkógen og vatn" flokkur="daufur" /><Merki position={[1.7, -2.35, 1.4]} texti="Fita" flokkur="daufur" />
  </group>
}

const HORN: Record<Syn, Horn> = MJO
  ? { snid: { fra: [0.4, 1.4, 11.5], a: [0, -0.1, 0] }, arin: { fra: [0, 0, 24], a: [0, 0, 0] }, fordi: { fra: [0, 2.8, 22], a: [0, -0.7, 0] } }
  : { snid: { fra: [0.4, 1.4, 8.6], a: [0, 0, 0] }, arin: { fra: [0, 0, 21], a: [0, -0.3, 0] }, fordi: { fra: [0, 2.6, 12.4], a: [-0.2, -0.7, 0] } }
const komma = (x: number) => x.toFixed(1).replace('.', ',')
export default function Fruman({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['snid', 'arin', 'fordi'] as const, 'snid')), [v, setV] = useState(0.86), [ar, setAr] = useState(0), [d, setD] = useState(0), [spol, setSpol] = useState(false)
  useEffect(() => { if (spol) return tifa(() => { if (syn === 'arin') setAr((x) => Math.min(10, x + 0.1)); else setD((x) => Math.min(DAGAR, x + 0.2)) }, 100) }, [spol, syn])
  useEffect(() => { if (syn === 'arin' ? ar >= 10 : d >= DAGAR) setSpol(false) }, [ar, d, syn])
  const nyjar = Math.round((1 - 0.9 ** ar) * 100), dagur = Math.floor(d), blad = syn === 'snid' ? <><h2>Fruma sem er næstum bara dropi</h2>
    <Mal>Fitudropinn er 80 til 95% af rúmmáli frumunnar. Kjarninn og umfrymið klemmast út í jaðarinn. <H b="Gu 821" /></Mal>
    <Sledi n="Dropinn" v={v} set={setV} min={0.8} max={0.95} step={0.005} gildi={`${Math.round(v * 100)}% af frumunni`} />
    <Mal>Fitan er fljótandi við líkamshita. Hún er þríglýseríð: þrjár fitusýrur á einu glýseróli. <H b="Gu 819, 821" /></Mal>
    <Mal className="smatt">Umfrymið er teiknað jafnmikið allan tímann. Hvatberarnir og kjarninn eru stækkaðir svo þeir sjáist.</Mal></>
    : syn === 'arin' ? <><p className="talning">{ar < 0.05 ? 'Byrjun' : `Eftir ${komma(ar)} ár`}</p><h2>Alltaf jafnmargar, sífellt nýjar</h2>
      <Mal>Hjá fullorðnum er fjöldi fitufrumna nokkuð stöðugur, líka eftir mikið þyngdartap. Um tíunda hver er samt endurnýjuð á hverju ári. <H r={['spalding08']} /></Mal>
      <Sledi n="Tími" v={ar} set={(x) => { setSpol(false); setAr(x) }} min={0} max={10} step={0.1} gildi={`${komma(ar)} ár`} />
      <div className="lifrarmaelar"><Maelir n="Nýjar frumur" v={nyjar / 100} texti={`${nyjar} af 100`} c="#7fd8a0" /><Maelir n="Ný fita" v={ar / 10} texti={`${Math.floor(ar / 1.6 + 0.01)} sinnum`} c={LIT.fitusyra} /></div>
      <div className="takkar"><button type="button" className="adal" onClick={() => { if (ar >= 10) setAr(0); setSpol(!spol) }}>{spol ? 'Stoppa' : ar >= 10 ? 'Byrja aftur' : 'Spóla tíu ár'}</button></div>
      <Mal className="smatt">Fitan í dropanum skiptist um sex sinnum út á þeim tíu árum sem fruma lifir að meðaltali. Fjöldinn er þó ekki alveg fastur: eftir átta vikna ofeldi höfðu frumunum á lærunum fjölgað en á kviðnum stækkuðu þær sem fyrir voru. <H r={['arner11', 'tchoukalova10']} /></Mal></>
      : <><p className="talning">{d < 0.1 ? 'Fullar birgðir' : `Dagur ${Math.max(1, Math.ceil(d))}`}</p><h2>{d < 1 ? 'Tvenns konar forði' : d < DAGAR ? 'Glýkógenið er búið' : 'Fitan er líka á þrotum'}</h2>
        {d < 1 ? <Mal>Glýkógenið dugar í um einn dag en fitan í nærri mánuð. Hvert gramm af fitu geymir meira en tvöfalda orku á við glýkógen og hún bindur ekki vatn. <H b="Al 442; Gu 824" /></Mal>
          : d < DAGAR ? <Mal>Nú kemur orkan að mestu úr fitunni. Heilinn vill sykur en getur fengið um tvo þriðju orkunnar úr ketónum sem verða til úr fitu. Þá þarf líkaminn síður að brjóta niður eigin prótein til að búa til sykur. <H b="Gu 852" /></Mal>
            : <Mal>Þegar fitan klárast eru próteinin eina orkan sem er eftir og þau brotna hratt niður. Frumurnar geta ekki starfað án þeirra. Þegar um helmingur er farinn deyr fólk yfirleitt. <H b="Gu 852" /></Mal>}
        <Sledi n="Tími án matar" v={d} set={(x) => { setSpol(false); setD(x) }} min={0} max={DAGAR} step={0.2} gildi={dagur < 1 ? 'innan við dagur' : `${dagur} ${dagur % 10 === 1 && dagur !== 11 ? 'dagur' : 'dagar'}`} />
        <div className="takkar"><button type="button" className="adal" onClick={() => { if (d >= DAGAR) setD(0); setSpol(!spol) }}>{spol ? 'Stoppa' : d >= DAGAR ? 'Byrja aftur' : 'Spóla'}</button></div>
        <Mal className="smatt">Ef sami forði væri glýkógen væri líkaminn nærri 30 kg þyngri. Hrúgurnar sýna hve lengi forðinn dugar, ekki hvað líkaminn þolir. <H b="Al 442" /></Mal></>
  return <Leiksvid {...ramma} lykill={syn} blad={<><Takkar merki="Sýn" kostir={[['snid', 'Sneiðin'], ['arin', 'Tíu ár'], ['fordi', 'Forðinn']]} gildi={syn} velja={(x) => { setSyn(x); setSpol(false); setAr(0); setD(0) }} />{blad}</>}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={3} max={34} ljomi={0.2} lysing={syn === 'snid' ? 'Fitufruma skorin svo sést í stóran fitudropa' : syn === 'arin' ? 'Hundrað fitufrumur sem endurnýjast smám saman' : 'Lítil hrúga af glýkógeni og stór hrúga af fitu'}><Suspense fallback={null}>{syn === 'snid' ? <Snid v={v} /> : syn === 'arin' ? <Arin ar={ar} /> : <Fordi d={d} />}</Suspense></Strigi>
  </Leiksvid>
}
