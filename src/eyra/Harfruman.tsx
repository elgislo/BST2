import { useMemo, useRef, useState, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useTimi, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './Eyra'

type Teg = 'innri' | 'ytri'
/** Hárin standa í þrepum. Röð 0 er lægst og röð 3 hæst. */
const RADIR = 4, BREIDD = 11, HAED = [0.55, 0.95, 1.4, 1.85], TOPP = 1.15
const har = (r: number, k: number): [number, number] => { const z = (k / (BREIDD - 1) - 0.5) * 1.5 + (r % 2 ? 0.07 : 0); return [-0.42 + r * 0.27 + 0.32 * z * z, z] }
interface Astand { b: number; op: number; v: number }
function Harin({ A, tengt }: { A: RefObject<Astand>; tengt: boolean }) {
  const n = RADIR * BREIDD, h = useRef<THREE.InstancedMesh>(null), t = useRef<THREE.InstancedMesh>(null), g = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), p = useMemo(() => new THREE.Vector3(), []), q = useMemo(() => new THREE.Vector3(), []), U = useMemo(() => new THREE.Vector3(0, 1, 0), []), c = useMemo(() => new THREE.Color(), []), a0 = useMemo(() => new THREE.Color('#6a5a7a'), []), a1 = useMemo(() => new THREE.Color('#ffd24a'), [])
  const geo = useMemo(() => { return new THREE.LatheGeometry([[0.01, 0], [0.55, 0.01], [0.95, 0.12], [1, 0.3], [1, 0.95], [0.8, 0.985], [0.01, 1]].map(([x, y]) => new THREE.Vector2(x, y)), 14) }, [])
  const vis = (r: number, k: number, y: number, b: number, v: THREE.Vector3) => { const [x, z] = har(r, k), w = -b * 0.42; return v.set(x - Math.sin(w) * y, TOPP + Math.cos(w) * y, z) }
  useFrame(() => { const { b, op } = A.current!; if (!h.current || !t.current || !g.current) return
    for (let r = 0; r < RADIR; r++) for (let k = 0; k < BREIDD; k++) { const i = r * BREIDD + k, [x, z] = har(r, k); o.position.set(x, TOPP, z); o.rotation.set(0, 0, -b * 0.42); o.scale.set(0.062, HAED[r], 0.062); o.updateMatrix(); h.current.setMatrixAt(i, o.matrix) }
    for (let r = 0; r < RADIR - 1; r++) for (let k = 0; k < BREIDD; k++) { const i = r * BREIDD + k; vis(r, k, HAED[r] + 0.04, b, p); vis(r + 1, k, HAED[r] + 0.32 + 0.1 * Math.max(0, b), b, q); o.position.copy(p).add(q).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(U, q.clone().sub(p).normalize()); o.scale.set(1, p.distanceTo(q), 1); o.updateMatrix(); t.current.setMatrixAt(i, o.matrix); o.position.copy(p); o.quaternion.identity(); o.scale.setScalar(0.75 + 0.5 * op); o.updateMatrix(); g.current.setMatrixAt(i, o.matrix); g.current.setColorAt(i, c.copy(a0).lerp(a1, op)) }
    for (const m of [h.current, t.current, g.current]) m.instanceMatrix.needsUpdate = true; if (g.current.instanceColor) g.current.instanceColor.needsUpdate = true })
  return <group><instancedMesh ref={h} args={[geo, undefined, n]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial color="#e8c0d8" roughness={0.35} clearcoat={0.8} emissive="#a04878" emissiveIntensity={0.12} /></instancedMesh>
    <instancedMesh ref={t} args={[undefined, undefined, n - BREIDD]} frustumCulled={false} raycast={() => null}><cylinderGeometry args={[0.014, 0.014, 1, 8]} /><meshStandardMaterial color="#ffe9a0" emissive="#ffc84a" emissiveIntensity={0.7} /></instancedMesh>
    <instancedMesh ref={g} args={[undefined, undefined, n - BREIDD]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.062, 16, 12]} /><meshStandardMaterial color="#fff" emissive="#ffb82a" emissiveIntensity={0.35} /></instancedMesh>
    {tengt && null}</group>
}
/** Kalíum svífur í innanvökvanum og fer inn um göngin þegar þau opnast. */
function Kalium({ A, magn }: { A: RefObject<Astand>; magn: () => number }) {
  const N = 150, u = useMemo(() => Float32Array.from({ length: N }, () => -1), []), w = useMemo(() => new THREE.Vector3(), [])
  return <Agnir n={N} litur="#ffb03a" r={0.05} ljos={0.75} f={(i, t, o, dt) => {
    const x = (slembi(i, 1) - 0.5) * 4.6 + 0.2 * Math.sin(t * 0.6 + i), y = TOPP + 0.35 + slembi(i, 2) * 2.6 + 0.12 * Math.sin(t * 0.9 + i * 2), z = (slembi(i, 3) - 0.5) * 2.6 + 0.15 * Math.cos(t * 0.7 + i)
    if (slembi(i, 9) > 0.35 + 0.65 * magn()) return false
    if (u[i] < 0) { o.position.set(x, y, z); if (Math.random() < dt * A.current!.op * magn() * 1.3) u[i] = 0; return }
    u[i] += dt * 0.75; if (u[i] > 1) { u[i] = -1; o.scale.setScalar(0); return }
    const r = i % 3, k = Math.floor(slembi(i, 4) * BREIDD), [hx, hz] = har(r, k), s = u[i], hy = TOPP + HAED[r] + 0.05
    if (s < 0.45) o.position.set(x, y, z).lerp(w.set(hx + 0.18 * A.current!.b, hy, hz), s / 0.45); else o.position.set(hx, THREE.MathUtils.lerp(hy, 0.1 - slembi(i, 5) * 1.6, (s - 0.45) / 0.55), hz * 0.6)
    o.scale.setScalar(s > 0.85 ? (1 - s) / 0.15 : 1)
  }} />
}
const TROD: [number, number, number][][] = [[[-0.35, -2.05, 0.1], [-0.6, -2.7, 0.15], [-0.75, -3.6, 0.1], [-0.4, -5.2, 0]], [[0.3, -2.1, -0.05], [0.45, -2.8, 0], [0.35, -3.7, 0.05], [-0.1, -5.2, 0]]]
function Fruman({ teg, hljod, b, lyf }: { teg: Teg; hljod: boolean; b: number; lyf: boolean }) {
  const A = useRef<Astand>({ b: 0, op: 0.15, v: 0 }), T = useMjukt(teg === 'ytri' ? 1 : 0, 2), M = useMjukt(lyf ? 0.25 : 1, 1), bolur = useRef<THREE.Mesh>(null), thak = useRef<THREE.Mesh>(null), ofan = useRef<THREE.Group>(null), t0 = useTimi(hljod), hud = useVef({ a: '#7a6ab8', b: '#463a7c', tid: 2.4, hryf: 0.012, gljai: 0.7, gegn: 0.72 }), plata = useVef({ a: '#c88aa0', b: '#8a4a64', tid: 3, hryf: 0.012, gljai: 0.4 }), gel = useVef({ a: '#8fd0d8', b: '#4c8c98', tid: 1.6, hryf: 0.02, gljai: 0.8, gegn: 0.5 }), kjarni = useVef({ a: '#4a3a80', b: '#241a48', tid: 4, hryf: 0.02 })
  const heitt = useMemo(() => new THREE.Color('#ff8a5a'), []), kalt = useMemo(() => new THREE.Color('#5a62c8'), []), hvild = useMemo(() => new THREE.Color('#7a6ab8'), [])
  const [innri, ytri] = useMemo(() => [[[0, -2.1], [0.45, -2.02], [0.82, -1.7], [1.02, -1.1], [0.98, -0.4], [0.78, 0.3], [0.74, 0.8], [0.86, 1.12], [0, 1.15]], [[0, -2.7], [0.4, -2.62], [0.62, -2.3], [0.68, -1.6], [0.68, -0.6], [0.68, 0.3], [0.72, 0.8], [0.84, 1.12], [0, 1.15]]].map((p) => new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(50), 48)), [])
  const taugar = useMemo(() => TROD.map((p) => ror(p, 0.13, 60, 12)), [])
  useFrame((_, dt) => { const S = A.current, mark = hljod ? Math.sin(t0.current * 4.2) * 0.9 : b; S.b += (mark - S.b) * Math.min(1, dt * 14); const op = Math.max(0.02, Math.min(1, 0.16 + (S.b > 0 ? 0.95 * S.b : 0.16 * S.b))); S.op += (op - S.op) * Math.min(1, dt * 16); S.v += ((S.op - 0.16) * M.current - S.v) * Math.min(1, dt * 9)
    hud.color.copy(hvild).lerp(S.v > 0 ? heitt : kalt, Math.min(1, Math.abs(S.v) * (S.v > 0 ? 1.3 : 5))); hud.emissive.copy(hud.color); hud.emissiveIntensity = 0.05 + 0.35 * Math.max(0, S.v)
    // Ytri fruman styttist við afskautun og lengist við ofskautun.
    if (bolur.current) { const k = 1 - 0.17 * T.current * (S.v > 0 ? S.v : S.v * 3); bolur.current.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); bolur.current.position.y = -2.7 * T.current * (1 - k) }
    const dy = T.current * -3.85 * 0.17 * (S.v > 0 ? S.v : S.v * 3); if (ofan.current) ofan.current.position.y = dy; if (thak.current) { thak.current.position.x = 0.35 * S.b; thak.current.position.y = 3.36 - 0.05 * T.current } })
  return <group position={[0, MJO ? 0.7 : 0.5, 0]}>
    <mesh ref={bolur} geometry={teg === 'innri' ? innri : ytri} material={hud} renderOrder={2} raycast={() => null} /><mesh position={[0, teg === 'innri' ? -0.6 : -1.7, 0]} material={kjarni} raycast={() => null}><sphereGeometry args={[0.42, 32, 24]} /></mesh>
    <group ref={ofan}><mesh position={[0, 1.08, 0]} material={plata} raycast={() => null}><cylinderGeometry args={[2.1, 2.1, 0.14, 64]} /></mesh><Harin A={A} tengt={teg === 'ytri'} /><Kalium A={A} magn={() => M.current} /></group>
    <RoundedBox ref={thak} args={[4.6, 0.6, 2.6]} radius={0.28} smoothness={8} position={[0, 3.4, 0]} material={gel} renderOrder={3} raycast={() => null} />
    <Agnir n={46} litur="#8dff9a" r={0.055} ljos={0.6} f={(i, t, o) => { const y0 = teg === 'innri' ? -1.9 : -2.45, u = (t * 0.8 + slembi(i, 1)) % 1, v = Math.max(0, A.current.v) * (teg === 'innri' ? 1 : 0.35); if (slembi(i + Math.floor(t * 0.8 + slembi(i, 1)) * 7, 2) > 0.12 + v * 1.4) return false; const s = i % 2 ? 0.32 : -0.36; o.position.set(s + (slembi(i, 3) - 0.5) * 0.5 * u, y0 + 0.12 - 0.42 * u, 0.1 + (slembi(i, 4) - 0.5) * 0.5 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    <group position={[0, teg === 'innri' ? -0.1 : -0.62, 0]}>{taugar.map((g, i) => <Bod key={i} geo={g} A={A} afl={teg === 'innri' ? 1 : 0.25} />)}{TROD.map((p, i) => <mesh key={i} position={p[0]} scale={[1.7, 0.7, 1.4]} raycast={() => null}><sphereGeometry args={[0.17, 24, 16]} /><meshPhysicalMaterial color="#f0d48a" roughness={0.4} clearcoat={0.5} /></mesh>)}</group>
    <Spenna A={A} />
  </group>
}
function Bod({ geo, A, afl }: { geo: THREE.BufferGeometry; A: RefObject<Astand>; afl: number }) { const [p, setP] = useState(0.3), s = useRef(0.3); useFrame(() => { const n = Math.round((0.25 + 2.4 * afl * Math.max(0, A.current!.v)) * 4) / 4; if (n !== s.current) { s.current = n; setP(n) } }); return <Aed geo={geo} litur="#f0d48a" dokk="#b08a3a" ljos="#fff2a0" puls={p} hradi={1.6} /> }
/** Skrifar spennuna í mæli án þess að teikna allt spjaldið aftur. */
function Spenna({ A }: { A: RefObject<Astand> }) { useFrame(() => { const v = A.current!.v, e = document.getElementById('eyra-spenna'), k = document.getElementById('eyra-gong'); if (e) { e.style.left = `calc(${Math.min(96, 32 + 60 * (v > 0 ? v : v * 2.6))}% - 5px)`; e.style.background = v > 0.12 ? '#ff9a5a' : v < -0.03 ? '#7a8aff' : '#7fe0b0' } if (k) k.style.left = `calc(${Math.min(97, A.current!.op * 92)}% - 5px)` }); return null }
const HORN: Horn = { fra: MJO ? [3, 3, 15] : [3.6, 3.4, 14], a: [0, MJO ? -1.2 : 0.35, 0] }
export default function Harfruman({ ramma }: { ramma: Rammi }) {
  const [teg, setTeg] = useState<Teg>(() => undirslod(['innri', 'ytri'] as const, 'innri')), [hljod, setHljod] = useState(true), [b, setB] = useState(0), [lyf, setLyf] = useState(false), att = hljod ? 'hljod' : b > 0.15 ? 'opid' : b < -0.15 ? 'lokad' : 'hvild'
  return <Leiksvid {...ramma} lykill={`${teg}${att}${lyf}`} blad={<><Takkar merki="Tegund" kostir={[['innri', 'Innri hárfruma'], ['ytri', 'Ytri hárfruma']]} gildi={teg} velja={setTeg} />
    <h2>{lyf ? 'Hvað ef fúrósemíð berst í eyrað?' : teg === 'ytri' ? 'Magnarinn' : { hljod: 'Hljóð verður að rafboði', opid: 'Göngin opnast', lokad: 'Göngin lokast', hvild: 'Í hvíld' }[att]}</h2>
    <Mal>{lyf ? 'Þetta þvagræsilyf truflar rákina sem heldur kalíum í vökvanum ofan við frumurnar. Spennan þar fellur, minna kalíum þrýstist inn og heyrnin dofnar, oftast tímabundið.' : teg === 'ytri' ? 'Ytri frumurnar styttast og lengjast í takt við hljóðið og stilla hvað þær innri heyra vel. Ef þær deyja tapast mikil heyrn þótt innri frumurnar séu heilar.' : { hljod: 'Heilinn skilur ekki sveiflur, aðeins taugaboð. Hárfruman breytir öðru í hitt. Grunnhimna kuðungsins sveiflast og hárin nuddast við himnuna fyrir ofan (tectorial membrane). Þau svigna fram og aftur í takt við tóninn.', opid: 'Hárin svigna að þeim hæstu. Örfínir þræðir toga þá í göngin og kalíum streymir inn. Fruman afskautast og losar boðefni á taugina.', lokad: 'Hárin svigna í hina áttina. Það slaknar á þráðunum, göngin lokast og fruman verður neikvæðari. Boðunum fækkar.', hvild: 'Nokkur göng eru opin og taugin sendir stöku boð.' }[att]} <H b={lyf ? 'Go 367' : 'Gu 637'} r={teg === 'ytri' && !lyf ? ['fang12'] : undefined} /></Mal>
    <div className="lifrarmaelar"><div><span>Kalíumgöng <b>{lyf ? 'minna inn' : 'opin'}</b></span><i><u id="eyra-gong" style={{ background: '#ffd24a' }} /></i></div><div><span>Spennan <b>−70 mV í hvíld</b></span><i><em style={{ left: '29%', right: '64%' }} /><u id="eyra-spenna" /></i></div></div>
    <div className="takkar"><button type="button" aria-pressed={hljod} onClick={() => { setHljod(!hljod); setB(0) }}>{hljod ? 'Stöðva hljóðið' : 'Spila hljóð'}</button><button type="button" onClick={() => setLyf(!lyf)}>{lyf ? 'Taka lyfið burt' : 'Hvað ef fúrósemíð berst í eyrað?'}</button></div>
    <Sledi n="Beygja hárin" min={-1} max={1} v={hljod ? 0 : b} set={(v) => { setHljod(false); setB(v) }} />
    <Mal className="smatt">{teg === 'ytri' ? <>Hreyfipróteinið heitir prestín. Um 12.000 ytri frumur eru í hverju eyra en bara 3.500 innri. <H b="Gu 636" r={['fang12']} /></> : <>Vökvinn ofan við frumuna er kalíumríkur og +80 mV. Munurinn yfir himnuna við hárin er því 150 mV og kalíum þrýstist inn. <H b="Gu 637" /></>}</Mal></>}>
    <Strigi horn={HORN} hlidrun={0.12} min={3} max={40} ljomi={0.3} lysing="Hárfruma með hárum sem svigna">
      <Fruman teg={teg} hljod={hljod} b={b} lyf={lyf} />
      <Merki position={[-1.6, 3.9, 0.6]} hlid={-60} texti="Tectorial membrane" flokkur="lina" /><Merki position={[0.9, 2.9, 0.4]} hlid={120} texti="Hárin" flokkur="lina" /><Merki position={[-1.7, 2.7, 0.6]} hlid={-60} texti="Kalíum" flokkur="lina" /><Merki position={[0.9, -0.2, 0]} hlid={110} texti={teg === 'innri' ? 'Innri hárfruma' : 'Ytri hárfruma'} flokkur="lina" /><Merki position={[-0.6, -2.5, 0.1]} hlid={-90} texti="Heyrnartaug" flokkur="lina" />
    </Strigi>
  </Leiksvid>
}
