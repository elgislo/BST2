import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SK, Skalar } from '../stodkerfi/alag/Skalar'
import { efraOp, FALL, fo } from '../stodkerfi/beinagrind/Mjodm'
import { TH, Thattur } from '../stodkerfi/beinvefur/Thattur'
import { brjotur } from '../stodkerfi/beinvoxtur/Banki'
import { EinHond } from '../stodkerfi/bregst/Hendur'
import { Thradur } from '../stodkerfi/orka/Thraedir'
import { efni } from '../stodkerfi/sameiginlegt/Eintok'
import { sexnet, V } from '../stodkerfi/sameiginlegt/form'
import { grindefni } from '../stodkerfi/sameiginlegt/grindefni'
import { rondefni } from '../stodkerfi/sameiginlegt/rond'
import { svampefni } from '../stodkerfi/sameiginlegt/svampefni'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, Slanga, slembi } from '../svid/Leiksvid'
import { useLikanskra } from '../svid/net'
import { Lidamot } from './PorVodvi'
import type { ParIdStod } from './stodkerfi'

/* ---------- Þétt bein og frauðbein ---------- */
function Thett() {
  useMemo(() => { TH.ut = 0; TH.straum = 1 }, [])
  return <group position={[-0.35, -0.45, 0]} rotation={[0.42, 0, 0]} scale={0.52}><Thattur merki={false} /></group>
}
function Fraud() {
  const m = useMemo(() => svampefni(6.2, 0.6), []), him = useMemo(() => { const g = grindefni({ litur: '#cdb78d' }); g.side = THREE.DoubleSide; return g }, [])
  return <group rotation={[0.5, -0.2, 0]} position={[0, -0.15, 0]}><mesh material={m} raycast={() => null}><cylinderGeometry args={[1.66, 1.66, 2.3, 72, 1]} /></mesh><mesh material={him} raycast={() => null}><cylinderGeometry args={[1.78, 1.78, 2.3, 72, 1, true, Math.PI * 0.62, Math.PI * 0.76]} /></mesh></group>
}

/* ---------- Frumur sem byggja og brjóta ---------- */
const NR = 34, NW = 72
/** Hringlaga beinflötur. h segir hæðina í hverri fjarlægð frá miðju og er reiknuð í hverjum ramma. */
function Flotur({ R, h, botn, efni: e }: { R: number; h: (r: number) => number; botn: number; efni: THREE.Material }) {
  const g = useMemo(() => { const b = new THREE.BufferGeometry(), n = (NR + 3) * (NW + 1), i: number[] = []; b.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); b.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); for (let a = 0; a < NR + 2; a++) { if (a === NR) continue; for (let k = 0; k < NW; k++) { const p = a * (NW + 1) + k, q = p + NW + 1; i.push(p, p + 1, q, p + 1, q + 1, q) } } b.setIndex(i); return b }, [])
  useFrame(() => {
    const p = g.attributes.position, m = g.attributes.normal
    for (let a = 0; a < NR + 3; a++) {
      const hlid = a > NR, r = hlid ? R : (a / NR) * R, y = a === NR + 2 ? botn : h(r), d = (h(r + 0.02) - h(Math.max(0, r - 0.02))) / 0.04, l = Math.hypot(d, 1)
      for (let k = 0; k <= NW; k++) { const w = (k / NW) * 6.28319, c = Math.cos(w), s = Math.sin(w), i = a * (NW + 1) + k; p.setXYZ(i, r * c, y, r * s); if (hlid) m.setXYZ(i, c, 0, s); else m.setXYZ(i, (-d / l) * c, 1 / l, (-d / l) * s) }
    }
    p.needsUpdate = m.needsUpdate = true
  })
  return <mesh geometry={g} material={e} frustumCulled={false} raycast={() => null} />
}
const beinlitur = () => grindefni({ litur: '#cbb488' })
const SETI = sexnet(0.62, 4).filter(([a, b]) => Math.hypot(a, b) < 1.5)
function Byggja() {
  const t = useRef(0), v = useRef(0), mB = useMemo(beinlitur, []), mN = useMemo(() => efni('#e8a988', { roughness: 0.5 }), []), mF = useMemo(() => glerefni('#ff9a3c', 1.5), [])
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05)) % 11; v.current = 0.08 + 0.72 * mjuk(0.3, 8, t.current) * (1 - mjuk(9.8, 10.8, t.current)) })
  const nyr = (r: number) => (v.current + 0.04) * mjuk(1.88, 1.35, r) - 0.04, fr = useMemo(() => new THREE.CapsuleGeometry(0.25, 0.14, 10, 24), [])
  return <group position={[0, -0.85, 0]} rotation={[0.42, 0, 0]}>
    <Flotur R={2} h={() => 0} botn={-0.85} efni={mB} /><Flotur R={1.9} h={nyr} botn={-0.05} efni={mN} />
    {SETI.map(([x, z], i) => <Fruma key={i} x={x} z={z} i={i} y={() => nyr(Math.hypot(x, z))} g={fr} e={mF} />)}
    <Agnir n={46} litur="#ffd9a8" ljos={0.9} r={0.045} f={(i, s, o) => { const u = (s * 0.3 + slembi(i)) % 1, q = SETI[i % SETI.length]; o.position.set(q[0] + 0.3 * (slembi(i, 1) - 0.5), nyr(Math.hypot(q[0], q[1])) + 0.32 * (1 - u), q[1] + 0.3 * (slembi(i, 2) - 0.5)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Agnir n={30} litur="#e8fbff" ljos={1.1} r={0.05} f={(i, s, o) => { const u = (s * 0.16 + slembi(i, 3)) % 1, w = slembi(i, 4) * 6.283, r = 1.7 * Math.sqrt(slembi(i, 5)); o.position.set(r * Math.cos(w), 2.7 - (2.7 - nyr(r)) * u, r * Math.sin(w)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 8)) }} />
  </group>
}
function Fruma({ x, z, i, y, g, e }: { x: number; z: number; i: number; y: () => number; g: THREE.BufferGeometry; e: THREE.Material }) {
  const r = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { r.current!.position.set(x, y() + 0.36 + 0.015 * Math.sin(clock.elapsedTime * 2 + i * 2), z) })
  return <group ref={r}><mesh geometry={g} material={e} renderOrder={4} raycast={() => null} /><mesh position={[0, 0.08, 0]} raycast={() => null}><sphereGeometry args={[0.12, 20, 14]} /><meshPhysicalMaterial color="#6a3a9a" roughness={0.5} clearcoat={0.4} /></mesh></group>
}
const KJ = Array.from({ length: 24 }, (_, i): [number, number, number] => { const w = i * 2.4, q = 0.5 * Math.sqrt((i + 0.5) / 24); const x = q * Math.cos(w), z = 0.8 * q * Math.sin(w); return [x, 0.3 + 0.41 * Math.sqrt(Math.max(0, 1 - (x / 0.62) ** 2 - (z / 0.5) ** 2)), z] })
function Brjota() {
  const t = useRef(0), d = useRef(0.1), F = useMemo(brjotur, []), g = useRef<THREE.Group>(null), mB = useMemo(beinlitur, []), mK = useMemo(() => efni('#3d1a55'), []), mT = useMemo(() => efni('#d98aa9'), [])
  const mF = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b8557d', roughness: 0.4, clearcoat: 0.7, envMapIntensity: 0.35, transparent: true, opacity: 0.8, emissive: '#5a1838', emissiveIntensity: 0.3 }), [])
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05)) % 11; d.current = 0.08 + 0.55 * mjuk(0.3, 8, t.current) * (1 - mjuk(9.8, 10.8, t.current)); g.current!.position.y = 0.05 - d.current; g.current!.scale.set(1.85, 1.75 * (1 + 0.04 * Math.sin(t.current * 2.4)), 1.85) })
  const h = (r: number) => -d.current * Math.exp(-((r / 1.12) ** 4)) * (1 + 0.06 * Math.sin(r * 14))
  return <group position={[0, -0.85, 0]} rotation={[0.42, 0, 0]}>
    <Flotur R={2} h={h} botn={-0.85} efni={mB} />
    <group ref={g}><mesh geometry={F.br} material={mF} renderOrder={1} raycast={() => null} /><mesh geometry={F.tr} material={mT} raycast={() => null} />{KJ.map((p, i) => <mesh key={i} position={p} material={mK} raycast={() => null}><sphereGeometry args={[0.075, 18, 12]} /></mesh>)}</group>
    <Agnir n={60} litur="#e8fbff" ljos={1.1} r={0.05} f={(i, s, o) => { const u = (s * 0.2 + slembi(i)) % 1, w = slembi(i, 1) * 6.283, r = 1.05 + 0.55 * u + 0.2 * slembi(i, 2); o.position.set(r * Math.cos(w), -0.2 + 2.6 * u, r * Math.sin(w)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
  </group>
}

/* ---------- Öxl og mjöðm ---------- */
function Lidur({ hvor }: { hvor: 'oxl' | 'mjodm' }) {
  useMemo(() => { Object.assign(SK, { ham: 0, v: 0, tog: 0, vodvar: 0, lidbond: 1, oxlUr: 0, mjodmUr: 0 }) }, [])
  useFrame(({ clock }) => { SK.v = 0.5 - 0.5 * Math.cos(clock.elapsedTime * 0.7) })
  return <Skalar adeins={hvor} />
}

/* ---------- Hægir og hraðir þræðir ---------- */
/** Sá hægi heldur áfram. Sá hraði togar fast en gefst upp og þarf hvíld. */
function Threytan({ hradur }: { hradur: boolean }) {
  const a = useRef(0), t = useRef(0)
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05)) % 12; const s = 0.5 + 0.5 * Math.sin(t.current * 4.5); a.current = hradur ? s * (1 - mjuk(3, 5.5, t.current)) + s * mjuk(11, 12, t.current) : 0.62 * s })
  return <group rotation={[-0.2, hradur ? -0.42 : 0.35, 0]} position={[0, 0.1, 0.6]} scale={0.92}>{hradur
    ? <Thradur x={0} r={1.98} dokkt="#b5555a" ljost="#efc3b6" rauður="#d99a90" treflar={150} hvat={34} har={4} glyk={120} afl={() => a.current} />
    : <Thradur x={0} r={1.02} dokkt="#7a0f1c" ljost="#c9605f" rauður="#a02a30" treflar={60} hvat={74} har={5} glyk={14} afl={() => a.current} />}</group>
}

/* ---------- Vöðvaspóla og Golgi-nemi ---------- */
/** Taug með boðum. hz segir hve þétt boðin koma. */
function Taug({ p, litur, hz }: { p: [number, number, number][]; litur: string; hz: () => number }) {
  const k = useMemo(() => new THREE.CatmullRomCurve3(p.map((x) => V(...x))), [p]), g = useMemo(() => new THREE.TubeGeometry(k, 70, 0.05, 12), [k]), m = useMemo(() => efni(litur, { emissiveIntensity: 0.2 }), [litur]), bod = useRef<number[]>([]), f = useRef(0)
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05); f.current += dt * hz(); if (f.current >= 1) { f.current %= 1; bod.current.push(0) } bod.current = bod.current.map((u) => u + dt * 1.1).filter((u) => u < 1) })
  return <><mesh geometry={g} material={m} raycast={() => null} /><Agnir n={24} litur="#fff6d8" ljos={2.2} r={0.1} f={(i, _t, o) => { const u = bod.current[i]; if (u === undefined) return false; k.getPoint(u, o.position) }} /></>
}
const spola = (r: number, l: number, m: number) => new THREE.LatheGeometry(Array.from({ length: 41 }, (_, i) => { const u = i / 40; return new THREE.Vector2(0.02 + r * Math.pow(Math.sin(Math.PI * u), m), (u - 0.5) * l) }), 40)
const gormur = (r: number, l: number, sn: number, th: number, x: number, z: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 90 }, (_, i) => { const u = i / 89, w = u * sn * 6.283; return V(x + r * Math.cos(w), (u - 0.5) * l, z + r * Math.sin(w)) })), 260, th, 7)
const KRING: [number, number][] = [[-0.98, -0.25], [0.98, -0.25], [-0.55, -0.92], [0.55, -0.92], [-0.62, 0.5], [0.72, 0.42]]
const INNI: [number, number][] = [[0.13, 0.1], [-0.14, 0.09], [0, -0.15]]
function Spola() {
  const v = useMemo(() => rondefni(0.16), []), i = useMemo(() => rondefni(0.09, '#a8434c', '#f0bdb0'), []), gl = useMemo(() => glerefni('#bcd8ff', 1), []), mG = useMemo(() => efni('#ffc45a', { emissiveIntensity: 0.35 }), []), g = useRef<THREE.Group>(null), hz = useRef(2), sd = useRef(0)
  const F = useMemo(() => ({ th: new THREE.CapsuleGeometry(0.36, 3.9, 14, 32).rotateZ(-Math.PI / 2), be: spola(0.5, 3.5, 1.2), inn: spola(0.09, 3.4, 0.35).rotateZ(-Math.PI / 2), go: INNI.map(([x, z]) => gormur(0.115, 0.75, 7, 0.024, x, z)) }), [])
  useFrame(({ clock }, dt) => { const s = Math.sin(clock.elapsedTime * 1.5), L = 1 + 0.11 * s, ds = (s - sd.current) / Math.max(dt, 0.001); sd.current = s; g.current!.scale.set(1 / Math.sqrt(L), L, 1 / Math.sqrt(L)); hz.current = 1 + 4.5 * Math.max(0, s) + 2.6 * Math.max(0, ds); mG.emissiveIntensity = 0.2 + 0.09 * hz.current })
  return <group rotation={[0.05, 0.1, 0]}><group ref={g}>
    {KRING.map(([x, z], k) => <mesh key={k} geometry={F.th} material={v} position={[x, 0, z]} rotation={[0, 0, Math.PI / 2]} raycast={() => null} />)}
    <group position={[0, 0, 0.45]}><mesh geometry={F.be} material={gl} renderOrder={5} raycast={() => null} />{INNI.map(([x, z], k) => <group key={k}><mesh geometry={F.inn} material={i} position={[x, 0, z]} rotation={[0, 0, Math.PI / 2]} raycast={() => null} /><mesh geometry={F.go[k]} material={mG} raycast={() => null} /></group>)}</group>
  </group><Taug p={LEID_IA} litur="#ffc45a" hz={() => hz.current} /></group>
}
const LEID_IA: [number, number, number][] = [[0.2, 0, 0.62], [0.75, 0.25, 1.15], [1.35, 0.9, 1], [1.7, 1.7, 0.6], [1.85, 2.4, 0.3]], LEID_IB: [number, number, number][] = [[0.2, -0.75, 0.3], [0.85, -0.6, 0.6], [1.45, 0.2, 0.75], [1.75, 1.4, 0.5], [1.85, 2.4, 0.3]]
const VOD: [number, number][] = [[0, 0.42], [0.52, 0.1], [-0.52, 0.1], [0.3, -0.42], [-0.3, -0.42]]
function Golgi() {
  const v = useMemo(() => rondefni(0.16), []), mS = useMemo(() => efni('#d8c8a4', { roughness: 0.5 }), []), mG = useMemo(() => efni('#7fe0b0', { emissiveIntensity: 0.35 }), []), gl = useMemo(() => glerefni('#a8ffd6', 0.9), []), mB = useMemo(() => grindefni({ litur: '#cbb488' }), []), g = useRef<THREE.Group>(null), T = useRef(0)
  const F = useMemo(() => ({ vo: new THREE.LatheGeometry(Array.from({ length: 31 }, (_, i) => { const u = i / 30; return new THREE.Vector2(i === 30 ? 0.001 : 0.06 + 0.33 * mjuk(0, 0.5, u), Math.min(29, i) / 30 * 2.35) }), 28).rotateZ(-Math.PI / 2), be: spola(0.42, 1.35, 0.7) }), [])
  const S = useMemo(() => ({ s: Array.from({ length: 9 }, () => new Slanga(46, 8)), g: Array.from({ length: 4 }, () => new Slanga(46, 7)) }), [])
  useFrame(({ clock }) => {
    const k = mjuk(-0.3, 0.8, Math.sin(clock.elapsedTime * 1.5)); T.current = k; v.userData.u.rV.value = k; mG.emissiveIntensity = 0.2 + 0.7 * k; g.current!.scale.set(1 + 0.12 * k, 1 - 0.07 * k, 1 + 0.12 * k)
    // Kollagenið er bylgjað í slaka og réttist þegar togað er.
    const sl = 0.075 * (1 - 0.85 * k)
    S.s.forEach((L, i) => { const w = i * 0.785, R = i ? 0.24 : 0; for (let j = 0; j < L.n; j++) { const u = j / (L.n - 1), b = mjuk(0, 0.12, u) * mjuk(1, 0.85, u), r = R * (1 + 0.6 * mjuk(0.75, 1, u)); L.p.set([r * Math.cos(w) + sl * b * Math.sin(u * 24 + i * 2), -1.95 + 2.05 * u, r * Math.sin(w) + sl * b * Math.cos(u * 21 + i)], j * 3) } L.uppfaera(0.075) })
    S.g.forEach((L, i) => { for (let j = 0; j < L.n; j++) { const u = j / (L.n - 1), w = i * 1.571 + u * 7; L.p.set([(0.25 + sl) * Math.cos(w), -1.3 + 1.05 * u, (0.25 + sl) * Math.sin(w)], j * 3) } L.uppfaera(0.026) })
  })
  return <group rotation={[0.05, 0.1, 0]}>
    <group position={[0, 0.02, 0]} ref={g}>{VOD.map(([x, z], i) => <mesh key={i} geometry={F.vo} material={v} position={[x * 0.3, 0, z * 0.3]} rotation={[z * 0.28, 0, Math.PI / 2 - x * 0.28]} raycast={() => null} />)}</group>
    {[...S.s.map((L) => [L, mS] as const), ...S.g.map((L) => [L, mG] as const)].map(([L, m], i) => <mesh key={i} geometry={L.geo} material={m} frustumCulled={false} raycast={() => null} />)}
    <mesh geometry={F.be} material={gl} position={[0, -0.78, 0]} renderOrder={5} raycast={() => null} />
    <mesh material={mB} position={[0, -2.2, 0]} scale={[1.15, 0.36, 0.8]} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></mesh>
    <Taug p={LEID_IB} litur="#7fe0b0" hz={() => 0.4 + 9 * T.current} />
  </group>
}

/* ---------- Mjaðmagrind kvenna og karla ---------- */
function Grind({ kona }: { kona: boolean }) {
  const { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, k = kona ? 1 : 0, g = useRef<THREE.Group>(null)
  const E = useMemo(() => { const m = (litur: string) => grindefni({ litur, haus: FALL, hnutar: 'transformed=mFo(transformed);', u: { uK: { value: k } }, lykill: 'mjodm' }), l = (c: string) => new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true, opacity: 0.95 }); return { mj: m('#c6a873'), sp: m('#b58a62'), op: l('#7fe0ff'), bo: l('#ffd15a') } }, [k])
  const F = useMemo(() => {
    const P = efraOp(H).P.map((p) => fo(p.clone(), k)), [a, b, c] = [V(0.31, -2.44, 0.6), V(0, -2.17, 1.12), V(-0.31, -2.44, 0.6)].map((p) => fo(p, k)), pipa = (x: THREE.Vector3, y: THREE.Vector3) => new THREE.TubeGeometry(new THREE.LineCurve3(x, y), 2, 0.022, 10)
    return { op: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, true), 160, 0.018, 8, true), bo: [pipa(a, b), pipa(b, c)], odd: b }
  }, [H, k])
  useFrame(({ clock }) => { g.current!.rotation.x = 0.5 + 0.38 * Math.sin(clock.elapsedTime * 0.55) })
  return <group ref={g} scale={1.42}><group position={[0, 1.4, -0.65]}>
    {(['mjodmV', 'mjodmH', 'spjald'] as const).map((n) => <mesh key={n} geometry={H[n].geometry} material={n === 'spjald' ? E.sp : E.mj} frustumCulled={false} raycast={() => null} />)}
    <mesh geometry={F.op} material={E.op} renderOrder={6} raycast={() => null} /><mesh position={F.odd} material={E.bo} renderOrder={6} raycast={() => null}><sphereGeometry args={[0.022, 14, 10]} /></mesh>{F.bo.map((b, i) => <mesh key={i} geometry={b} material={E.bo} renderOrder={6} raycast={() => null} />)}
  </group></group>
}

const PAR: Record<ParIdStod, [ReactNode, ReactNode]> = {
  bein: [<Thett />, <Fraud />], beinfrumur: [<Byggja />, <Brjota />],
  grind: [<Grind kona />, <Grind kona={false} />], oxlmjodm: [<Lidur hvor="oxl" />, <Lidur hvor="mjodm" />],
  gigt: [<group position={[0, -1.75, 0]} scale={2.25}><EinHond gerd="slit" /></group>, <group position={[0, -1.75, 0]} scale={2.25}><EinHond gerd="ikt" /></group>],
  thraedir: [<Threytan hradur={false} />, <Threytan hradur />], nemar: [<Spola />, <Golgi />],
  sinband: [<Lidamot gerd="sin" />, <Lidamot gerd="band" />], hemlun: [<Lidamot gerd="styttist" />, <Lidamot gerd="hemlar" />],
}
export default function PorStod({ id, hlid }: { id: ParIdStod; hlid: number }) { return <>{PAR[id][hlid]}</> }
