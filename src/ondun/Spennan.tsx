import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { Elta } from './Likon'

const SYNIR = [['blodra', 'Blaðran'], ['yta', 'Yfirborðið']] as const
type Syn = (typeof SYNIR)[number][0]
/** Þrýstingurinn sem þarf til að halda blöðrunni opinni, cm vatnssúlu. 4 með efninu og 18 án þess við 100 míkrómetra (Guyton 468). */
const thr = (s: number, r: number) => ((18 - 14 * s) * 100) / r
const UT = new THREE.Vector3(0, 0, 1), GA = Math.PI * (3 - Math.sqrt(5))

function Bladra({ s, r, valid, children }: { s: MutableRefObject<number>; r: MutableRefObject<number>; valid: boolean; children?: ReactNode }) {
  const g = useNet('lungnablodra'), hop = useRef<THREE.Group>(null), t = useRef(0), film = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8fd0f0', roughness: 0.25, clearcoat: 0.5, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 0.4 }), [])
  const P = useMemo(() => Array.from({ length: 420 }, (_, i) => { const y = 1 - (2 * i + 1) / 420, q = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(i * GA) * q, y, Math.sin(i * GA) * q) }).filter((p) => p.z < 0.12 && p.y < 0.88), [])
  const orv = useMemo(() => Array.from({ length: 34 }, (_, i) => P[Math.floor(((i + 0.5) / 34) * P.length)]), [P]), a = useMemo(() => ({ q: new THREE.Quaternion(), v: new THREE.Vector3() }), [])
  useFrame((_, dt) => { t.current += dt; const p = thr(s.current, r.current), k = (0.74 + 0.26 * ((r.current - 50) / 50)) * (1 - 0.3 * Math.max(0, Math.min(1, (p - 9) / 18))) * (1 + 0.025 * Math.sin(t.current * 1.6)); hop.current?.scale.setScalar(k); film.opacity = 0.2 + 0.2 * (1 - s.current) })
  return <group ref={hop}><Hluti geo={g.veggur} gerd={{ a: '#f0a898', b: '#c06a66', tid: 4, hryf: 0.02, gljai: 0.7 }} /><Hluti geo={g.blod} gerd={{ a: '#c02a30', b: '#7a1218', tid: 5, hryf: 0.02, gljai: 0.8 }} /><Hluti geo={g.gerd2} gerd={{ a: '#f0c06a', b: '#b07a2e', tid: 6, hryf: 0.03 }} valid={valid} /><Hluti geo={g.korn} gerd={{ a: '#fff0b8', b: '#d8b45a', tid: 8, hryf: 0.01 }} /><mesh geometry={g.filma} material={film} renderOrder={4} raycast={() => null} />
    <Agnir n={P.length} litur="#ffd45a" ljos={0.3} f={(i, q, o) => { if (slembi(i, 4) > s.current) return false; const p = P[i]; o.position.copy(p).multiplyScalar(2.72 + 0.03 * Math.sin(q * 2 + i)); o.quaternion.setFromUnitVectors(UT, a.v.copy(p).negate()); o.scale.setScalar(1) }}><primitive object={fosfolipid(0.055)} attach="geometry" /></Agnir>
    <Agnir n={orv.length} litur="#8fe0ff" ljos={0.7} f={(i, q, o) => { const p = orv[i], m = Math.min(1.5, thr(s.current, r.current) / 14), u = (q * 0.6 + slembi(i)) % 1; o.position.copy(p).multiplyScalar(2.5 - 0.7 * u * (0.4 + m * 0.6)); a.q.setFromUnitVectors(UP, a.v.copy(p).negate()); o.quaternion.copy(a.q); const e = Math.min(1, u / 0.2, (1 - u) / 0.3); o.scale.set((0.4 + 0.6 * m) * e, (0.25 + 0.9 * m) * e, (0.4 + 0.6 * m) * e) }}><coneGeometry args={[0.1, 0.42, 14]} /></Agnir>{children}</group>
}
const UP = new THREE.Vector3(0, 1, 0)
const geymt = new Map<number, THREE.BufferGeometry>()
/** Fosfólípíð: haus sem vill vatn og tveir halar sem forðast það. Halarnir vísa í +z. */
function fosfolipid(r: number) {
  if (geymt.has(r)) return geymt.get(r)!
  const P: number[] = [], N: number[] = [], I: number[] = [], baeta = (g: THREE.BufferGeometry) => { const n = P.length / 3, p = g.attributes.position, v = g.attributes.normal; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(v.getX(i), v.getY(i), v.getZ(i)) } for (const i of g.index!.array) I.push(i + n) }
  baeta(new THREE.SphereGeometry(r, 14, 10)); for (const s of [-1, 1]) baeta(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0, 1, 2, 3, 4].map((k) => new THREE.Vector3(s * r * (0.4 + 0.12 * Math.sin(k * 2)), 0, r * (0.7 + k * 0.85)))), 14, r * 0.26, 7))
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); geymt.set(r, g); return g
}

/* ---------- Vatnssameindirnar við yfirborðið ---------- */
const NX = 15, NZ = 7, BIL = 0.78
function Yfirbord({ s }: { s: MutableRefObject<number> }) {
  const vatn = useMemo(() => { const P: number[] = [], N: number[] = [], C: number[] = [], I: number[] = [], c = new THREE.Color(), b = (r: number, x: number, y: number, l: string) => { const g = new THREE.SphereGeometry(r, 16, 12), n = P.length / 3, p = g.attributes.position; c.set(l); for (let i = 0; i < p.count; i++) { P.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i)); N.push(p.getX(i) / r, p.getY(i) / r, p.getZ(i) / r); C.push(c.r, c.g, c.b) } for (const i of g.index!.array) I.push(i + n) }; b(0.24, 0, 0, '#e8483e'); b(0.15, -0.21, 0.16, '#f4f0ee'); b(0.15, 0.21, 0.16, '#f4f0ee'); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g }, [])
  const im = useRef<THREE.InstancedMesh>(null), t = useRef(0), o = useMemo(() => new THREE.Object3D(), []), a = useMemo(() => ({ p: new THREE.Vector3(), q: new THREE.Vector3(), v: new THREE.Vector3() }), []), LOG = 4, n = NX * NZ * LOG
  const setid = (i: number) => slembi(i, 11) < s.current * 0.62
  const stadur = (i: number, k: number, v: THREE.Vector3) => { const x = i % NX, z = Math.floor(i / NX), q = t.current; return v.set((x - (NX - 1) / 2) * BIL + (z % 2) * 0.39 + 0.07 * Math.sin(q * 1.7 + i * 3 + k), -k * 0.72 + 0.07 * Math.sin(q * 2.1 + i * 5 + k * 2) - (k === 0 && setid(i) ? 0.35 : 0), (z - (NZ - 1) / 2) * BIL + 0.07 * Math.cos(q * 1.5 + i * 2 + k)) }
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); for (let k = 0; k < LOG; k++) for (let i = 0; i < NX * NZ; i++) { stadur(i, k, o.position); o.rotation.set(slembi(i, k) * 6 + 0.3 * Math.sin(t.current + i), slembi(i, k + 9) * 6 + t.current * 0.2, 0); o.scale.setScalar(k === 0 && setid(i) ? 0.75 : 1); o.updateMatrix(); im.current!.setMatrixAt(k * NX * NZ + i, o.matrix) } im.current!.instanceMatrix.needsUpdate = true })
  return <group position={[0, 0.2, 0]}><instancedMesh ref={im} args={[vatn, undefined, n]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.6} envMapIntensity={0.4} /></instancedMesh>
    <Agnir n={NX * NZ * 2} litur="#8fe0ff" ljos={0.9} f={(j, q, u) => { const i = Math.floor(j / 2), x = i % NX, e = j % 2 ? i + NX : i + 1; if (j % 2 ? i + NX >= NX * NZ : x === NX - 1) return false; if (setid(i) || setid(e)) return false; stadur(i, 0, a.p); stadur(e, 0, a.q); u.position.copy(a.p).lerp(a.q, 0.5); a.v.copy(a.q).sub(a.p); u.quaternion.setFromUnitVectors(UP, a.v.clone().normalize()); const b = 0.75 + 0.35 * Math.sin(q * 3 + i); u.scale.set(b, a.v.length(), b) }}><cylinderGeometry args={[0.035, 0.035, 1, 8]} /></Agnir>
    <Agnir n={NX * NZ} litur="#ffd45a" ljos={0.18} f={(i, q, u) => { if (!setid(i)) return false; stadur(i, 0, a.p); u.position.copy(a.p); u.position.y += 0.42; u.rotation.set(-Math.PI / 2 + 0.12 * Math.sin(q * 1.4 + i), 0.12 * Math.cos(q + i), slembi(i, 3) * 6) }}><primitive object={fosfolipid(0.26)} attach="geometry" /></Agnir></group>
}

const HB: Horn = { fra: [2.4, 1.4, 14.6], a: [0, -0.1, -1] }, HY: Horn = { fra: [1.4, 5, 13], a: [0, 0.2, 0] }
export default function Spennan({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'blodra')), [s, setS] = useState(1), [r, setR] = useState(100), sr = useRef(1), rr = useRef(100), p = thr(s, r), fyrir = r === 50 && s === 0.3
  const T: Record<Syn, ReactNode> = {
    blodra: <><h2>{fyrir ? 'Hvað ef barn fæðist of snemma?' : p < 7 ? 'Blaðran helst auðveldlega opin' : p < 14 ? 'Vatnsfilman togar inn á við' : 'Blaðran fellur næstum saman'}</h2><Mal>{fyrir ? <>Blöðrurnar eru litlar og yfirborðsspennuefnið varla komið. Þær falla þá sex til átta sinnum auðveldar saman en hjá fullorðnum og barnið á mjög erfitt með að anda. <H b="Gu 468" /></> : p < 7 ? <>Innan á blöðrunni er þunn vatnsfilma sem vill dragast saman. Gular frumur af gerð II seyta efni sem veikir hana. <H b="Gu 467, 468" /></> : <>Vatnssameindirnar toga hver í aðra og filman þrýstir loftinu út. Því minni sem blaðran er, því meiri verður þrýstingurinn. <H b="Gu 467, 468" /></>}</Mal>
      <Sledi n="Yfirborðsspennuefni" v={s} set={setS} gildi={s < 0.2 ? 'nær ekkert' : s < 0.7 ? 'lítið' : 'eðlilegt'} /><Sledi n="Stærð blöðrunnar" v={r} set={setR} min={50} max={130} step={1} gildi={`radíus ${r} µm`} /><Maelar merki={[['Þrýstingur inn á við', '#8fe0ff']]} f={() => [[thr(sr.current, rr.current) / 36, `${Math.round(thr(sr.current, rr.current))} cm vatns`]]} />
      <div className="takkar"><button type="button" className="adal" onClick={() => { if (fyrir) { setS(1); setR(100) } else { setS(0.3); setR(50) } }}>{fyrir ? 'Til baka í fullorðinn' : 'Hvað ef barn fæðist of snemma?'}</button></div>
      <Mal className="smatt">Líkaminn byrjar oftast að mynda efnið á sjötta eða sjöunda mánuði meðgöngu. Þess vegna eru fyrirburar í hættu. <H b="Gu 468" /></Mal></>,
    yta: <><h2>{s < 0.15 ? 'Vatnið heldur fast í sjálft sig' : s < 0.7 ? 'Gulu sameindirnar troða sér á milli' : 'Togið er að mestu horfið'}</h2><Mal>{s < 0.15 ? <>Við yfirborðið hafa vatnssameindirnar ekkert fyrir ofan sig og toga því fast hver í aðra. Bláu tengingarnar sýna togið. <H b="Gu 467" /></> : <>Hausinn vill vera í vatninu en halarnir snúa út í loftið. Þar sem efnið situr getur vatnið ekki togað saman. <H b="Gu 467" /></>}</Mal>
      <Sledi n="Yfirborðsspennuefni" v={s} set={setS} gildi={s < 0.2 ? 'nær ekkert' : s < 0.7 ? 'lítið' : 'eðlilegt'} /><Maelar merki={[['Yfirborðsspenna', '#8fe0ff']]} f={() => [[(50 - 35 * sr.current) / 72, sr.current < 0.15 ? 'um 50' : sr.current > 0.7 ? '5 til 30' : '']]} />
      <Mal className="smatt">Hreint vatn hefur spennuna 72 dyn/cm, vökvinn í blöðrunum 50 án efnisins en 5 til 30 með því. Efnið er blanda af fosfólípíðum, próteinum og kalsíum. <H b="Gu 467, 468" /></Mal></>,
  }
  return <Leiksvid {...ramma} lykill={syn + (fyrir ? 'f' : '')} blad={<><Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{syn === 'blodra' && !fyrir && <Mal className="smatt">Lungnablöðrur eru svo litlar og votar að innan að þær reyna sífellt að falla saman. Hér sérðu hvað heldur þeim opnum. <H b="Gu 467, 468" /></Mal>}{T[syn]}</>}>
    <Strigi key={syn} horn={syn === 'blodra' ? HB : HY} hlidrun={0.13} min={4} max={30} ljomi={0.25} lysing={syn === 'blodra' ? 'Lungnablaðra opnuð að framan' : 'Vatnssameindir við yfirborð filmunnar'}><Suspense fallback={null}><Elta r={sr} til={s} /><Elta r={rr} til={r} />
      {syn === 'blodra' ? <><Bladra s={sr} r={rr} valid={false}>{!MJO && <><Merki position={[2.05, 0.45, -1.7]} hlid={150} texti="Gerð II-fruma" flokkur="lina" /><Merki position={[2.6, -2.1, 0.4]} hlid={90} texti="Háræð" flokkur="lina" /></>}</Bladra></> : <><Yfirbord s={sr} /><Merki position={[4.4, 2.2, 0]} texti="Loft" flokkur="daufur" /><Merki position={[4.8, -2.3, 2]} texti="Vatn" flokkur="daufur" /></>}
    </Suspense></Strigi>
  </Leiksvid>
}
