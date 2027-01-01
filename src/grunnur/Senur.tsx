import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Eitt, useLikan } from '../liffaerin/Senur'
import { LIFFAERI } from '../liffaerin/gogn'
import { Helix, useMjukt, useNet, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { KubbSena } from '../vefir/Kubbar'
import { FJORIR, GILDI, HEILD, HOL, ISL, NIU, PUNKTAR, POR, SVAEDI, type Hol } from './gogn'

const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches), lerp = THREE.MathUtils.lerp, V = (p: P3) => new THREE.Vector3(...p), YY = new THREE.Vector3(0, 1, 0)
const L = (id: string) => LIFFAERI.find((x) => x.id === id)!
type Likan = ReturnType<typeof useLikan>
const midja = (m: Likan, id: string): P3 => PUNKTAR[id]?.p ?? L(id).p ?? (m.kassi[id].getCenter(new THREE.Vector3()).toArray() as P3)
export const heiti = (id: string) => PUNKTAR[id]?.n ?? L(id).n

/* ---------- Kynningin: allur líkaminn og líffærin sem halda honum stöðugum ---------- */
const HMERKI: Record<string, [P3, number]> = { heili: [[0.3, 7.35, 0.3], 1], lungu: [[-0.85, 4.3, 0.6], -1], hjarta: [[0.25, 3.7, 0.9], 1], lifur: [[-0.7, 2.6, 0.8], -1], magi: [[0.55, 1.3, 0.8], 1], nyru: [[-0.62, 1.75, -0.3], -1], hud: [[1.05, -3.4, 0.5], 1] }
export function HeildSena({ valid, onVelja }: { valid: string | null; onVelja: (id: string) => void }) {
  const m = useLikan(), gl = useMemo(() => glerefni('#a98ac8', 0.55), []), bein = useMemo(() => glerefni('#d9c9b0', 0.16), [])
  useFrame((_, dt) => { gl.uniforms.s.value += ((valid === 'hud' ? 1.15 : valid ? 0.32 : 0.55) - gl.uniforms.s.value) * Math.min(1, dt * 5) })
  return <group><mesh geometry={m.g['likami/hud']} material={gl} renderOrder={6} raycast={() => null} /><mesh geometry={m.g['vefir/bein']} material={bein} renderOrder={5} raycast={() => null} />
    {HEILD.map((h) => h.net.map((k) => <Eitt key={k} l={L(k)} g={m.g} birta={valid === h.id ? 1 : valid ? 0.14 : k === 'lungu' ? 0.5 : 1} valid={valid === h.id} onVelja={() => onVelja(h.id)} />))}
    {HEILD.filter((h) => (valid ? h.id === valid : !MJO)).map((h) => <Merki key={h.id} position={HMERKI[h.id][0]} hlid={HMERKI[h.id][1] * (MJO ? 60 : 130)} texti={h.n} flokkur="lina" onSmell={() => onVelja(h.id)} />)}</group>
}

/* ---------- Skipulagsstigin: hvert stig er innan í því næsta ---------- */
function Skali({ i, nu, children }: { i: number; nu: { current: number }; children: ReactNode }) {
  const r = useRef<THREE.Group>(null)
  useFrame(() => { if (!r.current) return; const d = i - nu.current; r.current.visible = Math.abs(d) < 0.96; r.current.scale.setScalar(d > 0 ? 1 + 5 * d * d : Math.max(0.001, (1 + d) ** 2.4)) })
  return <group ref={r}>{children}</group>
}
const MELT = ['velinda', 'magi', 'lifur', 'gallbladra', 'bris', 'skeifugorn', 'asgorn', 'dausgorn', 'botnristill', 'risristill', 'thverristill', 'fallristill', 'bugaristill', 'endatharmur', 'munnvatn', 'tunga']
export function StigSena({ stig }: { stig: number }) {
  const m = useLikan(), nu = useMjukt(stig, 2.2), vod = useVef({ a: '#d2705f', b: '#8e342e', tid: 3, hryf: 0.03 }), kj = useVef({ a: '#6a4a9a', b: '#3c2560', tid: 6, hryf: 0.03 }), hud = useVef({ a: '#d49a80', b: '#b8745c', tid: 1.4, hryf: 0.01, gljai: 0.25 }), gl = useMemo(() => glerefni('#a98ac8', 0.55), [])
  const spola = useMemo(() => new THREE.LatheGeometry(Array.from({ length: 60 }, (_, i) => { const u = i / 59; return new THREE.Vector2(0.92 * Math.sin(u * Math.PI) ** 1.5 + 0.001, lerp(-4.2, 4.2, u)) }), 48), []), sn = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (sn.current) sn.current.rotation.y = clock.elapsedTime * 0.25 })
  return <group>
    <Skali i={0} nu={nu}><group ref={sn}><Helix f={(u, o) => { o.set(0.25 * Math.sin(u * 5), lerp(-3.4, 3.4, u), 0) }} n={74} r={0.95} snun={13} k={0.17} /></group><Agnir n={90} litur="#fff" lita={(i, c) => { c.set(i % 3 ? '#f4f4ff' : '#ff5a5a') }} f={(i, t, o) => { const k = Math.floor(i / 3), a = slembi(k, 1) * 6.283 + t * 0.05, R = 2 + slembi(k, 2) * 2.4, w = t * 0.6 + k; o.position.set(Math.cos(a) * R, (slembi(k, 3) - 0.5) * 7 + 0.2 * Math.sin(t + k), Math.sin(a) * R); if (i % 3) { const h = w + (i % 3 === 1 ? 0.91 : -0.91); o.position.x += Math.cos(h) * 0.17; o.position.y += Math.sin(h) * 0.17; o.scale.setScalar(0.62) } }}><sphereGeometry args={[0.15, 14, 10]} /></Agnir></Skali>
    <Skali i={1} nu={nu}><group rotation={[0.35, 0.3, 1.15]}><mesh geometry={spola} material={vod} raycast={() => null} /><mesh position={[0, 0, 0.72]} scale={[0.42, 1.05, 0.34]} material={kj} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /></mesh></group></Skali>
    <Skali i={2} nu={nu}><group scale={1.25} position={[0, 0, 0.6]}><KubbSena k="slettur" spenna={-1} /></group></Skali>
    <Skali i={3} nu={nu}><group scale={3.6}><group position={[-0.38, -2.48, -0.45]}><Eitt l={L('magi')} g={m.g} birta={1} valid={false} /></group></group></Skali>
    <Skali i={4} nu={nu}><group scale={1.15}><group position={[0, -2.6, 0]}><mesh geometry={m.g['likami/hud']} material={gl} renderOrder={6} raycast={() => null} />{MELT.map((k) => <Eitt key={k} l={L(k)} g={m.g} birta={1} valid={false} />)}</group></group></Skali>
    <Skali i={5} nu={nu}><group scale={0.56}><group position={[0, 0.7, 0]}><mesh geometry={m.g['likami/hud']} material={hud} raycast={() => null} /></group></group></Skali>
  </group>
}

/* ---------- Áttir ---------- */
/** Bogin ör sem rennur frá einum stað til annars. */
function Bogi({ a, b, litur, ut }: { a: P3; b: P3; litur: string; ut: P3 }) {
  const k = useMemo(() => { const p = V(a), q = V(b), l = p.distanceTo(q); return new THREE.QuadraticBezierCurve3(p, p.clone().add(q).multiplyScalar(0.5).addScaledVector(V(ut), Math.max(0.7, l * 0.45)), q) }, [a.join(), b.join(), ut.join()]), geo = useMemo(() => new THREE.TubeGeometry(k, 60, 0.035, 10), [k])
  const s = useMemo(() => { const p = k.getPoint(0.93), d = k.getTangent(0.97); return { p, q: new THREE.Quaternion().setFromUnitVectors(YY, d) } }, [k])
  return <><mesh geometry={geo} renderOrder={20} raycast={() => null}><meshBasicMaterial color={litur} depthTest={false} transparent opacity={0.85} /></mesh><mesh position={s.p} quaternion={s.q} renderOrder={20} raycast={() => null}><coneGeometry args={[0.13, 0.34, 20]} /><meshBasicMaterial color={litur} depthTest={false} transparent /></mesh>
    <Agnir n={6} litur={litur} ljos={2.2} r={0.07} f={(i, t, o) => { const u = (i / 6 + t * 0.35) % 1; k.getPoint(u, o.position); o.scale.setScalar(Math.sin(u * Math.PI)) }} /></>
}
/** Stór ás utan við líkamann sem sýnir áttirnar tvær. */
function As({ ax, m, l, a, b, litur, ut }: { ax: P3; m: P3; l: number; a: string; b: string; litur: string; ut?: boolean }) {
  const d = useMemo(() => V(ax).normalize(), [ax.join()]), q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(YY, d), [d]), q2 = useMemo(() => new THREE.Quaternion().setFromUnitVectors(YY, d.clone().negate()), [d]), e = (s: number): P3 => [m[0] + d.x * s, m[1] + d.y * s, m[2] + d.z * s]
  return <><mesh position={m} quaternion={q} raycast={() => null}><cylinderGeometry args={[0.03, 0.03, l * 2, 12]} /><meshBasicMaterial color={litur} transparent opacity={0.5} /></mesh>
    <mesh position={e(l)} quaternion={q} raycast={() => null}><coneGeometry args={[0.16, 0.45, 24]} /><meshBasicMaterial color={litur} /></mesh><mesh position={e(-l)} quaternion={q2} raycast={() => null}><coneGeometry args={[0.16, 0.45, 24]} /><meshBasicMaterial color="#8fb0ff" /></mesh>
    <Agnir n={16} litur={litur} ljos={1.6} r={0.06} f={(i, t, o) => { const s = i % 2 ? 1 : -1, u = (Math.floor(i / 2) / 8 + t * 0.16) % 1; o.position.set(...e(s * u * l)); o.scale.setScalar(Math.sin(u * Math.PI)) }} />
    <Merki position={e(l + 0.6)} texti={ut ? b : a} flokkur="fremst" /><Merki position={e(-l - 0.6)} texti={b} flokkur="fremst" />{ut && <Merki position={[m[0], m[1] + 0.32, m[2]]} texti={a} flokkur="fremst" />}</>
}
const ATTLIF = ['heili', 'augu', 'lungu', 'hjarta', 'barki', 'velinda', 'lifur', 'magi', 'milta', 'gallbladra', 'nyru', 'risristill', 'thverristill', 'fallristill']
const ASAR: Record<string, [P3, number]> = { si: [[2.9, 3.2, 1], 3.4], ap: [[0, 2.4, 0], 2.4], ml: [[0, 5.4, 1.4], 2.1], pd: [[-3.55, 1.6, 0.2], 2.6], sd: [[0, 2.4, 1.6], 1.4], ic: [[0, 0.4, 1.4], 0], ds: [[0, 5.35, 1.4], 2.4] }
export function AttaSena({ par, a, b, spurt, stada }: { par: number; a: string | null; b: string | null; spurt?: boolean; stada: 'stand' | 'supine' | 'prone' }) {
  const m = useLikan(), P = POR[par], hud = useMemo(() => glerefni('#a98ac8', 0.6), []), bein = useMemo(() => glerefni('#d9c9b0', 0.22), []), heil = useVef({ a: '#d49a80', b: '#b8745c', tid: 1.4, hryf: 0.01, gljai: 0.25 }), r = useRef<THREE.Group>(null), th = useMjukt(stada === 'stand' ? 0 : stada === 'supine' ? -1 : 1, 2.4), syna = !!P
  useFrame(() => { if (!r.current) return; const u = th.current; r.current.rotation.set((u * Math.PI) / 2, (-u * Math.PI) / 2, 0, 'YXZ') })
  const ut: P3 = P?.horn === 'hlid' ? [0.9, 0.35, 0] : P?.horn === 'hond' ? [-0.8, 0, 0.5] : [0, 0.3, 1]
  return <group ref={r}>
    {!syna ? <mesh geometry={m.g['likami/hud']} material={heil} raycast={() => null} /> : <><mesh geometry={m.g['likami/hud']} material={hud} renderOrder={6} raycast={() => null} /><mesh geometry={m.g['vefir/bein']} material={bein} renderOrder={5} raycast={() => null} />
      {ATTLIF.map((id) => { const v = id === a || id === b; return <Eitt key={id} l={L(id)} g={m.g} birta={v ? (id === 'lungu' ? 0.5 : 1) : 0.07} valid={v} /> })}
      {[a, b].map((id, i) => id && PUNKTAR[id] && <Agnir key={id} n={2} litur={i ? '#8fb0ff' : '#ffd45a'} ljos={1.4} gegn={0.85} f={(k, t, o) => { o.position.set(...PUNKTAR[id].p); o.scale.setScalar(k ? 0.6 + 0.25 * Math.sin(t * 3) : 1) }}><sphereGeometry args={[0.17, 24, 18]} /></Agnir>)}
      {!spurt && P.id !== 'ic' && <As key={P.id} ax={P.ax} m={ASAR[P.id][0]} l={ASAR[P.id][1]} a={P.a} b={P.b} ut={P.id === 'ml'} litur="#ffd45a" />}
      {a && b && <><Bogi a={midja(m, b)} b={midja(m, a)} litur="#ffd45a" ut={ut} />{[a, b].map((id, i) => <Merki key={id + i} position={midja(m, id)} texti={heiti(id)} hlid={(P.horn === 'hlid' ? 70 : 95) * ((midja(m, a)[P.horn === 'hlid' ? 2 : 0] >= midja(m, b)[P.horn === 'hlid' ? 2 : 0]) === (i === 0) ? 1 : -1)} flokkur="lina fremst" />)}</>}</>}
  </group>
}

/* ---------- Svæði líkamans ---------- */
const SV = SVAEDI.map((x) => x.id)
export function hvarSvaedi(x: number, y: number, z: number, nz: number): string {
  const a = Math.abs(x)
  if (y > 6.15 - 0.4 * z && a < 1.1) return 'caput'
  if (y > 5.05 + a * 0.25 - (z < 0 ? 0 : 0.12) && a < 1.1) return 'cervix'
  if (Math.hypot(a - 1.62, y - 3.62) < 0.34 && y > 3.1) return 'axilla'
  if (a > (y > 3 ? 1.72 : y > 1.5 ? 1.6 : 1.9)) return y > 2.35 ? 'brachium' : y > -0.25 ? 'antebrachium' : 'manus'
  if (y < -1.15 + a * 0.55) return y > -4.6 ? 'femur' : y > -8.45 + 0.25 * z ? 'crus' : 'pes'
  if (nz < -0.15 && y > 0.5) return 'dorsum'
  return y > 2.55 - 0.35 * a ? 'thorax' : y > 0.45 ? 'abdomen' : 'pelvis'
}
const SVM: Record<string, [P3, number]> = { caput: [[-0.4, 7.2, 0.5], -1], cervix: [[0.2, 5.4, 0.35], 1], thorax: [[-0.6, 4, 1.1], -1], abdomen: [[0.3, 1.5, 1], 1], pelvis: [[-0.3, -0.2, 0.9], -1], axilla: [[1.62, 3.6, 0.2], 1], brachium: [[-1.95, 3, 0], -1], antebrachium: [[-2.4, 1.1, 0], -1], manus: [[2.85, -0.9, 0.3], 1], femur: [[-0.95, -2.8, 0.5], -1], crus: [[0.95, -6.4, 0], 1], pes: [[-1, -9, 0.4], -1], dorsum: [[0, 2.6, -1], -1] }
export function SvaediSena({ valid, nofn, onVelja, aftan, minna }: { valid: string | null; nofn: string[]; onVelja: (id: string) => void; aftan: boolean; minna?: boolean }) {
  const g = useNet('likami').hud, r = useRef<THREE.Group>(null), sn = useMjukt(aftan ? Math.PI : 0, 2.4), ref = useRef(valid), yf = useRef(-1); ref.current = valid
  const { geo, flokk } = useMemo(() => { const k = g.clone(), p = k.attributes.position, n = k.attributes.normal, f = new Uint8Array(p.count); for (let i = 0; i < p.count; i++) f[i] = SV.indexOf(hvarSvaedi(p.getX(i), p.getY(i), p.getZ(i), n.getZ(i))); k.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3)); return { geo: k, flokk: f } }, [g]), st = useMemo(() => new Float32Array(SV.length).fill(-1), [])
  const c = useMemo(() => ({ G: SV.map((_, i) => new THREE.Color().setHSL(((i * 0.381966) % 1) * 0.16 + (i % 2 ? 0.98 : 0.02), 0.42 + (i % 3) * 0.05, 0.3 + (i % 4) * 0.045)), b: new THREE.Color('#ffc23a'), o: new THREE.Color() }), [])
  useFrame((_, dt) => { let br = false; SV.forEach((s, i) => { const m = ref.current === s ? 1 : yf.current === i ? 0.3 : 0, f = Math.max(0, st[i]), d = m - f; if (st[i] < 0 || Math.abs(d) > 0.004) { st[i] = f + d * Math.min(1, dt * 7); br = true } }); if (br) { const a = geo.attributes.color.array as Float32Array; for (let i = 0; i < flokk.length; i++) c.o.copy(c.G[flokk[i]]).lerp(c.b, st[flokk[i]]).toArray(a, i * 3); geo.attributes.color.needsUpdate = true } if (r.current) r.current.rotation.y = sn.current })
  const hv = (e: ThreeEvent<MouseEvent>) => { const p = r.current!.worldToLocal(e.point.clone()); return hvarSvaedi(p.x, p.y, p.z, e.face!.normal.z) }
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return <group ref={r}><mesh geometry={geo} onClick={(e) => { if (e.delta < 6) onVelja(hv(e)) }} onPointerMove={(e) => { yf.current = SV.indexOf(hv(e)); document.body.style.cursor = 'pointer' }} onPointerOut={() => { yf.current = -1; document.body.style.cursor = '' }}><meshPhysicalMaterial vertexColors roughness={0.5} clearcoat={0.25} envMapIntensity={0.4} /></mesh>
    {nofn.map((id) => <Merki key={id} position={SVM[id][0]} hlid={SVM[id][1] * (minna ? 40 : 95) * (aftan ? -1 : 1)} texti={`${SVAEDI.find((x) => x.id === id)!.n}`} flokkur="lina" onSmell={() => onVelja(id)} />)}{valid && nofn.length === 1 && <Merki position={[SVM[valid][0][0], SVM[valid][0][1] - 0.45, SVM[valid][0][2]]} hlid={SVM[valid][1] * 95 * (aftan ? -1 : 1)} texti={ISL[valid]} flokkur="daufur" />}</group>
}

/* ---------- Líkamshol ---------- */
const HM: Record<Hol, [P3, number]> = { kupuhol: [[0.45, 7.2, 0.2], 110], maenugong: [[0, 5.5, -0.2], -110], brjosthol: [[-1, 4.4, 0.5], -110], fleidruhol: [[-0.95, 4.1, 0.7], -110], gollurshus: [[0.5, 3.7, 0.8], 120], midmaeti: [[0, 4.9, 0.4], 120], thind: [[1.05, 2.9, 0.3], 110], kvidarhol: [[1, 1.4, 0.8], 110], grindarhol: [[-0.4, -0.4, 0.3], -120] }
const YFIR: Hol[] = ['kupuhol', 'maenugong', 'brjosthol', 'kvidarhol', 'grindarhol'], NET = (h: Hol) => (h === 'fleidruhol' ? ['fleidruhol_h', 'fleidruhol_v'] : [h])
export function HolSena({ valid, onVelja, nofn, leit, net, reitur, onReitur, onReikna }: { valid: Hol | null; onVelja: (h: Hol) => void; nofn: boolean; leit?: string | null; net: 0 | 4 | 9; reitur: number | null; onReitur: (i: number) => void; onReikna: (l: string[]) => void }) {
  const m = useLikan(), g = useNet('holin'), hud = useMemo(() => glerefni('#a98ac8', 0.5), []), bein = useMemo(() => glerefni('#d9c9b0', 0.18), [])
  const E = useMemo(() => Object.fromEntries(HOL.map((h) => { const i = new THREE.MeshPhysicalMaterial({ color: h.c, emissive: h.c, emissiveIntensity: 0.22, transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false, roughness: 0.6 }); return [h.id, { i, u: glerefni(h.c, 0) }] })) as Record<Hol, { i: THREE.MeshPhysicalMaterial; u: THREE.ShaderMaterial }>, [])
  const V9 = HOL.find((x) => x.id === valid), lif = net ? HOL[7].l.concat(HOL[8].l, 'botnlangi', 'bris', 'nyru') : leit ? [leit] : V9 ? V9.l : []
  const birta = (h: Hol) => (net ? 0 : valid ? (valid === h ? 1 : 0) : YFIR.includes(h) ? 0.8 : 0)
  useFrame((_, dt) => { const k = Math.min(1, dt * 5); for (const h of HOL) { const b = birta(h.id), e = E[h.id]; e.i.opacity += (b * (h.id === valid && lif.length ? 0.32 : 0.5) - e.i.opacity) * k; e.u.uniforms.s.value += (b * 1.15 - e.u.uniforms.s.value) * k; e.i.visible = e.i.opacity > 0.01; e.u.visible = e.u.uniforms.s.value > 0.02 } })
  const R = useMemo(() => reitir(net), [net])
  /** Hvaða líffæri eiga hnúta í reitnum, talið í líkaninu sjálfu. */
  useEffect(() => { if (!net || reitur === null) { onReikna([]); return } const q = R[reitur], u: [string, number][] = []; for (const id of lif) { let n = 0, s = 0; for (const [f, k] of L(id).net) { const p = m.g[`${f}/${k}`].attributes.position; for (let i = 0; i < p.count; i += 2) { s++; const x = p.getX(i), y = p.getY(i); if (x > q.x0 && x < q.x1 && y > q.y0 && y < q.y1) n++ } } if (n / s > 0.12) u.push([id, n / s]) } onReikna(u.sort((a, b) => b[1] - a[1]).map((x) => x[0])) }, [net, reitur])
  return <group>
    <mesh geometry={m.g['likami/hud']} material={hud} renderOrder={6} raycast={() => null} /><mesh geometry={m.g['vefir/bein']} material={bein} renderOrder={5} raycast={() => null} />
    {HOL.filter((h) => h.id !== 'thind').map((h) => NET(h.id).map((k) => <group key={k}><mesh geometry={g[k]} material={E[h.id].i} renderOrder={2} raycast={() => null} /><mesh geometry={g[k]} material={E[h.id].u} renderOrder={7} {...(birta(h.id) > 0 && !valid ? { onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); onVelja(h.id) } }, onPointerOver: () => { document.body.style.cursor = 'pointer' }, onPointerOut: () => { document.body.style.cursor = '' } } : { raycast: () => null })} /></group>))}
    {(!valid || valid === 'thind' || valid === 'brjosthol' || valid === 'kvidarhol') && !net && !leit && <Eitt l={L('thind')} g={m.g} birta={valid === 'thind' ? 1 : 0.5} valid={valid === 'thind'} />}
    {lif.filter((id) => id !== 'thind').map((id) => <Eitt key={id} l={L(id)} g={m.g} birta={net ? 0.9 : 1} valid={id === leit} />)}
    {nofn && !net && (valid ? <Merki position={HM[valid][0]} hlid={HM[valid][1]} texti={V9!.n} flokkur="lina fremst" /> : [...YFIR, 'thind' as Hol].map((h) => <Merki key={h} position={HM[h][0]} hlid={HM[h][1]} texti={HOL.find((x) => x.id === h)!.n} flokkur="lina" onSmell={() => onVelja(h)} />))}
    {net > 0 && R.map((q, i) => { const w = q.x1 - q.x0, h = q.y1 - q.y0, v = reitur === i; return <group key={`${net}${i}`} position={[(q.x0 + q.x1) / 2, (q.y0 + q.y1) / 2, 1.32]}><mesh renderOrder={9} onClick={(e) => { if (e.delta < 6) { e.stopPropagation(); onReitur(i) } }} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}><planeGeometry args={[w - 0.03, h - 0.03]} /><meshBasicMaterial color={v ? '#ffd45a' : '#a8b8ff'} transparent opacity={v ? 0.34 : 0.1} depthWrite={false} /></mesh>
      <lineSegments renderOrder={10}><edgesGeometry args={[new THREE.PlaneGeometry(w - 0.03, h - 0.03)]} /><lineBasicMaterial color={v ? '#ffd45a' : '#dfe4ff'} transparent opacity={0.85} /></lineSegments>{(net === 4 || v) && <Merki position={[0, h / 2 - 0.16, 0]} texti={net === 4 ? FJORIR[i].n : NIU[i].n} flokkur={v ? 'fremst' : ''} />}</group> })}
  </group>
}
/** Nafli er nálægt y 1,2 í líkaninu. Hægri hlið sjúklings er á neikvæðum x. */
function reitir(n: 0 | 4 | 9) { const xs = n === 4 ? [-1.42, 0, 1.42] : [-1.42, -0.52, 0.52, 1.42], ys = n === 4 ? [3.3, 1.2, -1.05] : [3.3, 1.95, 0.55, -1.05], u: { x0: number; x1: number; y0: number; y1: number }[] = []; if (n) for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < xs.length - 1; i++) u.push({ x0: xs[i], x1: xs[i + 1], y1: ys[j], y0: ys[j + 1] }); return u }

/* ---------- Samvægi ---------- */
export type Kerfi = 'hiti' | 'bth'
/** Hermun í rauntíma. x er stýrða breytan, u svarið og d álagið utan frá. */
export const SAM = { k: 'hiti' as Kerfi, x: 37, u: 0, d: 0, rofin: false, saga: [] as number[], t: 0 }
export const VIDMID: Record<Kerfi, { m: number; bil: [number, number]; as: [number, number]; ein: string }> = { hiti: { m: 37, bil: [36.5, 37.5], as: [34, 40], ein: '°C' }, bth: { m: 120, bil: [112, 128], as: [80, 170], ein: 'mmHg' } }
export function nullaSam(k: Kerfi) { Object.assign(SAM, { k, x: VIDMID[k].m, u: 0, d: 0, rofin: false, saga: [], t: 0 }) }
export function samSkref(dt: number) {
  const S = SAM, W = VIDMID[S.k], sp = S.k === 'hiti' ? 1 : 16, e = (S.x - W.m) / sp, mark = S.rofin ? 0 : THREE.MathUtils.clamp(e * 1.5, -1, 1)
  S.u += (mark - S.u) * Math.min(1, dt * 1.3)
  S.x += (S.d * 0.62 - S.u * 0.95 - (S.d === 0 && S.rofin ? 0 : 0)) * sp * dt; S.x = THREE.MathUtils.clamp(S.x, W.as[0] + 0.1 * sp, W.as[1] - 0.1 * sp)
  S.t += dt; if (S.t > 0.08) { S.t = 0; S.saga.push(S.x); if (S.saga.length > 190) S.saga.shift() }
}
const LEID: Record<Kerfi, { nemi: P3; svar: P3[]; inn: P3[]; ut: P3[][]; n: string }> = {
  hiti: { nemi: [-2.35, 1.6, 0.35], svar: [[1.2, 3.8, 0.9], [0.95, -3, 0.6]], inn: [[-2.35, 1.6, 0.35], [-1.9, 3.6, 0], [-0.7, 4.9, -0.2], [0, 5.6, -0.3], [0, 6.95, 0.1]], ut: [[[0, 6.95, 0.1], [0, 5.5, -0.35], [0.5, 4.9, -0.1], [1.2, 3.8, 0.9]], [[0, 6.95, 0.1], [0, 5.2, -0.4], [0, 2.2, -0.3], [0.5, 0, 0], [0.95, -3, 0.6]]], n: 'Hitanemar í húð' },
  bth: { nemi: [0.22, 4.65, 0.2], svar: [[0.25, 3.8, 0.5]], inn: [[0.22, 4.65, 0.2], [0.42, 5.4, 0], [0.2, 6.1, -0.2], [0, 6.35, -0.2]], ut: [[[0, 6.35, -0.2], [-0.35, 5.6, -0.1], [-0.3, 4.5, 0.2], [0.1, 3.9, 0.5]]], n: 'Þrýstinemar í æðavegg' },
}
export function SamvaegiSena({ k }: { k: Kerfi }) {
  const m = useLikan(), D = LEID[k], hud = useMemo(() => glerefni('#a98ac8', 0.75), []), vod = useMemo(() => glerefni('#ff6a5a', 0), []), aed = useMemo(() => glerefni('#ff4a42', 0.5), []), hj = useRef<THREE.Group>(null), fasi = useRef(0), c = useMemo(() => ({ k: new THREE.Color('#5a9aff'), n: new THREE.Color('#a98ac8'), h: new THREE.Color('#ff5a3a') }), [])
  const K = useMemo(() => ({ inn: new THREE.CatmullRomCurve3(D.inn.map(V)), ut: D.ut.map((p) => new THREE.CatmullRomCurve3(p.map(V))) }), [k]), T = useMemo(() => [K.inn, ...K.ut].map((q) => new THREE.TubeGeometry(q, 80, 0.028, 8)), [K])
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), S = SAM; samSkref(dt); const W = VIDMID[S.k], e = (S.x - W.m) / (W.as[1] - W.m)
    if (k === 'hiti') { hud.uniforms.c.value.copy(c.n).lerp(e > 0 ? c.h : c.k, Math.min(1, Math.abs(e) * 1.5)); const s = Math.max(0, -S.u); vod.uniforms.s.value = s * (1.15 + 0.25 * Math.sin(clock.elapsedTime * 9)) }
    else { const hr = 1.2 - 0.55 * S.u; fasi.current = (fasi.current + dt * hr) % 1; const b = Math.exp(-(((fasi.current - 0.15) / 0.08) ** 2)); hj.current?.scale.setScalar(1 - 0.09 * b); aed.uniforms.s.value = 0.45 + 0.5 * Math.max(0, e) + 0.25 * b }
  })
  const bod = (q: THREE.CatmullRomCurve3, hvada: 'inn' | 'ut', key: string, l: string) => <Agnir key={key} n={9} litur={l} ljos={2.2} r={0.085} f={(i, t, o) => { const S = SAM, W = VIDMID[S.k], s = hvada === 'inn' ? Math.min(1, Math.abs(S.x - W.m) / ((W.bil[1] - W.m) * 1.2)) : Math.min(1, Math.abs(S.u) * 1.6); if (hvada === 'ut' && S.rofin) return false; if (slembi(i, 3) > s * 1.05 || s < 0.12) return false; const u = (i / 9 + t * 0.5) % 1; q.getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
  const hv = m.kassi.hjarta.getCenter(new THREE.Vector3()).toArray() as P3
  return <group>
    <mesh geometry={m.g['likami/hud']} material={hud} renderOrder={6} raycast={() => null} />{k === 'hiti' && <mesh geometry={m.g['vefir/vodvar']} material={vod} renderOrder={5} raycast={() => null} />}
    <Eitt l={L('heili')} g={m.g} birta={1} valid={false} />
    {k === 'bth' && <><mesh geometry={m.g['aedar/slagaedar']} material={aed} renderOrder={4} raycast={() => null} /><group position={hv}><group ref={hj}><group position={[-hv[0], -hv[1], -hv[2]]}><Eitt l={L('hjarta')} g={m.g} birta={1} valid /></group></group></group><Eitt l={L('osaed')} g={m.g} birta={0.8} valid={false} /></>}
    {T.map((t, i) => <mesh key={i} geometry={t} renderOrder={8} raycast={() => null}><meshBasicMaterial color={i ? '#ffb45a' : '#7fd0ff'} transparent opacity={0.45} depthWrite={false} /></mesh>)}
    {bod(K.inn, 'inn', 'i', '#7fd0ff')}{K.ut.map((q, i) => bod(q, 'ut', `u${i}`, '#ffb45a'))}
    <Agnir n={1} litur="#7fd0ff" ljos={1.6} r={0.14} f={(_i, t, o) => { o.position.set(...D.nemi); o.scale.setScalar(1 + 0.2 * Math.sin(t * 4)) }} />
    {k === 'hiti' && <Agnir n={110} litur="#9fe0ff" ljos={0.5} r={0.05} f={(i, t, o) => { if (slembi(i, 5) > SAM.u * 1.1) return false; const p = DROPAR[i], u = (slembi(i, 6) + t * 0.35) % 1; o.position.set(p[0], p[1] - u * u * 0.9, p[2] + 0.06); o.scale.set(0.8, 1.3, 0.8).multiplyScalar(Math.sin(u * Math.PI)) }} />}
    <Merki position={D.nemi} hlid={k === 'hiti' ? -60 : 130} texti={MJO ? 'Nemi' : `Nemi: ${D.n.toLowerCase()}`} flokkur="lina" /><Merki position={[0.2, 7.3, 0.4]} hlid={120} texti={MJO ? 'Stjórnstöð' : k === 'hiti' ? 'Stjórnstöð: undirstúka' : 'Stjórnstöð: heili'} flokkur="lina" />
    <Merki position={k === 'hiti' ? [1.5, 3.9, 0.7] : [0.6, 3.6, 0.6]} hlid={110} texti={MJO ? 'Svari' : k === 'hiti' ? 'Svari: svitakirtlar og vöðvar' : 'Svari: hjarta'} flokkur="lina" />
  </group>
}
const DROPAR: P3[] = Array.from({ length: 110 }, (_, i) => { const u = slembi(i, 7); if (u < 0.55) return [(slembi(i, 8) - 0.5) * 2.4, 1 + slembi(i, 9) * 3.8, 1.02]; if (u < 0.7) return [(slembi(i, 8) - 0.5) * 0.8, 6.8 + slembi(i, 9) * 0.7, 0.85]; const s = i % 2 ? 1 : -1; return [s * (0.95 + (slembi(i, 8) - 0.5) * 0.7), -1.8 - slembi(i, 9) * 2.5, 0.75] })

/* ---------- Öldrun ---------- */
const ALD = ['heili', 'hostarkirtill', 'lungu', 'hjarta', 'osaed', 'nyru', 'eistu']
export function OldrunSena({ aldur, lysa }: { aldur: number; lysa: string[] }) {
  const m = useLikan(), A = useMjukt(aldur, 3), hud = useMemo(() => glerefni('#e8a890', 0.6), []), vod = useMemo(() => glerefni('#ff4a42', 0.6), []), bein = useMemo(() => glerefni('#efe4cb', 0.4), []), R = useRef<Record<string, THREE.Group | null>>({})
  const mid = useMemo(() => Object.fromEntries(ALD.map((id) => [id, m.kassi[id].getCenter(new THREE.Vector3())])), [m]), ref = useRef(lysa); ref.current = lysa
  useFrame(({ clock }, dt) => {
    const a = A.current, k = Math.min(1, dt * 4), p = 0.12 * Math.sin(clock.elapsedTime * 3), v = (id: string) => ref.current.includes(id)
    const s: Record<string, number> = { heili: Math.cbrt(GILDI.heili(a)), hostarkirtill: Math.cbrt(GILDI.hostarkirtill(a)), nyru: Math.cbrt(GILDI.nyrnathyngd(a) / 260), lungu: 1, hjarta: 1, osaed: 1, eistu: 1 }
    for (const id of ALD) R.current[id]?.scale.setScalar(s[id])
    const til = (e: THREE.ShaderMaterial, g: number) => { e.uniforms.s.value += (g - e.uniforms.s.value) * k }
    til(vod, (v('vodvar') ? 0.95 + p : 0.42) * GILDI.vodvar(a) ** 1.6); til(bein, v('bein') ? 1 + p : 0.32 - 0.12 * mjuk(40, 80, a)); til(hud, v('hud') ? 1.3 + p : 0.55)
  })
  return <group><mesh geometry={m.g['likami/hud']} material={hud} renderOrder={6} raycast={() => null} /><mesh geometry={m.g['vefir/vodvar']} material={vod} renderOrder={5} raycast={() => null} /><mesh geometry={m.g['vefir/bein']} material={bein} renderOrder={4} raycast={() => null} />
    {ALD.map((id) => <group key={id} position={mid[id]}><group ref={(e) => { R.current[id] = e }}><group position={mid[id].clone().negate()}><Eitt l={L(id)} g={m.g} birta={lysa.includes(id) ? 1 : 0.22} valid={lysa.includes(id)} /></group></group></group>)}
    {lysa.map((id, i) => { const p: P3 = id === 'vodvar' ? [-1.05, -2.6, 0.6] : id === 'bein' ? [0.95, -3, 0.3] : id === 'hud' ? [-1.9, 3.6, 0.3] : midja(m, id); return <Merki key={id} position={p} hlid={p[0] < -0.5 || i % 2 ? -100 : 100} texti={{ vodvar: 'Vöðvar', bein: 'Bein', hud: 'Húð' }[id] ?? heiti(id)} flokkur="lina" /> })}
  </group>
}
