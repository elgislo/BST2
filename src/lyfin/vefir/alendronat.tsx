import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../../data/mork/alendronat.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Beinskipti } from '../../sjukdomar/vefir/beinthynning'
import { useBodefni } from '../../sjukdomar/vefir/sameiginlegt/bodefni'
import { Jardlag } from '../../sjukdomar/vefir/sameiginlegt/jardlag'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { Kjarni, lerp, type P2, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { Skel } from './sameiginlegt/taugaendi'

const LYF = '#4fd8ff', CA = '#a6e8c4', STEINN = '#6fae90', SUR = '#94534c', BEIN = '#e6d3aa', SYRA = '#fff07a', FITA = '#ffc46a'
const D = GOGN as unknown as { lyf: Sameind; vasi: P3; gpp: Sameind; ipe: Sameind; fpp: Sameind; steinn: Record<'ca' | 'p' | 'o', P3[]>; a_steini: { c: P3; m: Sameind }[] }

/* ---------- Steinefnið: lyfið grípur í kalsíum á yfirborði beins ---------- */
const HRS = 13
export function Steinefnid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), r = useRef<(THREE.Group | null)[]>([]), S = D.steinn, [buid, setBuid] = useState(false)
  useFrame(() => {
    const s = T.current; r.current.forEach((o, i) => { if (!o) return; const c = D.a_steini[i].c, u = mjuk(0.2 + i * 0.45, 2.4 + i * 0.45, s); o.visible = lyf && u > 0.01; o.position.set(c[0] + (1 - u) * (slembi(i, 1603) - 0.5) * 3, c[1] + (1 - u) * 3.4, c[2] + (1 - u) * 1.2); o.rotation.set((1 - u) * 3 * slembi(i, 1604), (1 - u) * 4, (1 - u) * 2.4) })
    const b = lyf && s > 3.6; if (b !== buid) setBuid(b)
  })
  const m = D.a_steini[4].c
  return <group position={sima ? [0, 0.9, 0] : [0.95, -0.35, 0]} rotation={[0.42, sima ? -0.2 : -0.32, 0]} scale={sima ? 0.52 : 0.98}>
    <Agnir n={S.ca.length} litur={STEINN} ljos={0.02} r={0.125} f={(i, _t, o) => { o.position.set(...S.ca[i]) }} />
    <Agnir n={S.p.length} litur="#b57f2c" ljos={0.02} r={0.1} f={(i, _t, o) => { o.position.set(...S.p[i]) }} />
    <Agnir n={S.o.length} litur={SUR} ljos={0} r={0.105} f={(i, _t, o) => { o.position.set(...S.o[i]) }} />
    {D.a_steini.map((a, i) => <group key={i} ref={(o) => { r.current[i] = o }} visible={false}><Lyfjasameind m={a.m} r={0.1} kol={LYF} /></group>)}
    {/* Stakt kalsíum á sveimi í vökvanum við beinið */}
    <Agnir n={9} litur={STEINN} ljos={0.03} r={0.125} f={(i, t, o) => { const u = (slembi(i, 1605) + t / HRS) % 1; o.position.set(lerp(-4, 4, u), 0.7 + slembi(i, 1606) * 2 + 0.15 * Math.sin(t + i), (slembi(i, 1607) - 0.5) * 2.4); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }} />
    <Merki position={[-2.3, sima ? -1.7 : -1.45, 1.55]} texti="Steinefni beins" flokkur="daufur" />
    {!lyf && <><Merki position={S.ca.reduce((a, b) => (Math.hypot(b[0] - 1.9, b[1] * 2, b[2] - 0.9) < Math.hypot(a[0] - 1.9, a[1] * 2, a[2] - 0.9) ? b : a))} hlid={sima ? 14 : 70} texti="Kalsíum" flokkur="lina" /><Merki position={S.p.reduce((a, b) => (Math.hypot(b[0] + 0.7, b[1] * 2, b[2] - 0.9) < Math.hypot(a[0] + 0.7, a[1] * 2, a[2] - 0.9) ? b : a))} hlid={sima ? -14 : -80} texti="Fosfat" flokkur="lina" /></>}
    {lyf && <Merki position={buid ? [m[0], m[1] + 0.35, m[2]] : [0.4, 2.7, 0]} hlid={buid ? (sima ? 12 : 60) : undefined} texti={buid ? 'Lyfið situr fast á kalsíum' : 'Alendrónat berst að'} flokkur={buid ? 'lina fremst' : 'daufur'} />}
  </group>
}

/* ---------- Beinætan: leysir upp beinið og fær lyfið í sig ---------- */
const FRUMA: P2[] = [[0, 0.12], [1.4, 0.1], [2.35, -0.05], [2.85, 0.1], [2.95, 0.75], [2.5, 1.65], [1.5, 2.25], [0, 2.45]]
const HRB = 19, NF = 44, NL = 26
const FING = Array.from({ length: NF }, (_, i) => { const r = 1.75 * Math.sqrt((i + 0.5) / NF), a = i * 2.39996; return [Math.cos(a) * r, Math.sin(a) * r * 0.62 - 0.35, 0.75 + 0.5 * slembi(i, 1608)] as P3 })
export function Beinaetan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), fr = useRef<THREE.Group>(null), [st, setSt] = useState(0), sid = useRef(0)
  const { e: bein } = useBodefni({ a: BEIN, b: '#b0905c', tid: 2.6, hryf: 0.02, gljai: 0.3 }, 'gryfja', 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.08,.05),step(vO.z,-.015)*(1.-smoothstep(-.55,-.16,vO.y))*.95);', { kG: 0 }), fing = useVef({ a: '#ff8f96', b: '#a83a56', tid: 4, hryf: 0.03, gljai: 0.7 })
  const q = () => T.current % HRB, lok = () => 1 - mjuk(HRB - 1.4, HRB - 0.1, q())
  /** Dýpt gryfjunnar. Með lyfi stöðvast hún þegar jaðarinn hverfur. */
  const dypt = () => (lyf ? lerp(0.1, 0.62, mjuk(0, 1, Math.min(1, q() / 8.5))) : lerp(0.1, 1.25, Math.min(1, q() / 16))) * lok() + 0.1 * (1 - lok())
  const topp = (x: number, z: number) => { const h = Math.hypot(x / 2.15, (z + 0.35) / 1.5); return -0.1 - dypt() * (1 - mjuk(0.55, 1.05, h)) + 0.02 * Math.sin(x * 4 + z * 5) }
  /** Hve heill úfni jaðarinn er. */
  const jadar = () => (lyf ? 1 - mjuk(8, 10.5, q()) * lok() : 1), laus = () => (lyf ? mjuk(11, 13.5, q()) * lok() : 0)
  useFrame(() => {
    const t = T.current, l = laus(); if (fr.current) { fr.current.position.set(0, 0.03 * Math.sin(t * 1.6) + l * 0.75, 0); fr.current.rotation.z = 0.12 * l; fr.current.scale.set(1 + 0.015 * Math.sin(t * 2) - 0.2 * l, 1 + 0.02 * Math.cos(t * 2) - 0.16 * l, 1 - 0.2 * l) }
    const s = q(), m = !lyf ? 0 : s < 3.5 ? 1 : s < 8.5 ? 2 : s < 11.5 ? 3 : 4; if (m !== sid.current) { sid.current = m; setSt(m) }
  })
  return <group position={sima ? [0.05, 1.2, 0] : [0.9, -0.2, 0]} rotation={[0.1, -0.1, 0]} scale={sima ? 0.52 : 0.98}>
    <Jardlag x0={-4.1} x1={4.1} dypt={2.6} n={120} m={26} topp={topp} botn={() => -2.35} efni={bein} lykill={() => T.current} />
    <group ref={fr}>
      <Skel pk={FRUMA} a="#e8737c" b="#8a2c46" />
      {([[-1.15, 1.15, -0.8], [0.05, 1.5, -1], [1.2, 1.1, -0.85]] as P3[]).map((p, i) => <Kjarni key={i} p={p} r={0.46} />)}
      <Fingur n={NF} e={fing} f={(i, t, o) => { const p = FING[i], l = p[2] * (0.35 + dypt() * 0.62) * jadar(); o.position.set(p[0] + 0.05 * Math.sin(t * 2.2 + i), 0.12 - l / 2, p[1]); o.scale.set(1, Math.max(0.02, l), 1) }} />
    </group>
    {/* Sýra í gryfjunni og kalsíum sem losnar */}
    <Agnir n={46} litur={SYRA} ljos={0.5} r={0.045} f={(i, t, o) => { if (slembi(i, 1609) > jadar()) return false; const x = (slembi(i, 1610) - 0.5) * 3.4, u = (slembi(i, 1611) + t * 0.5) % 1; o.position.set(x, lerp(0, topp(x, 0) + 0.05, u), 0.05 + slembi(i, 1612) * 0.12); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5)) }} />
    <Agnir n={40} litur={CA} ljos={0.2} r={0.06} f={(i, t, o) => { const u = (slembi(i, 1613) + t * 0.16) % 1; if (slembi(i, 1614) > jadar()) return false; const x = (slembi(i, 1615) - 0.5) * 3.2; o.position.set(x * (1 + 0.25 * u) + 0.12 * Math.sin(u * 6 + i), lerp(topp(x, 0) + 0.06, 2.75 + slembi(i, 1616) * 0.7, u), 0.12 - 0.3 * u * slembi(i, 1617)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    {/* Lyfið: bundið beininu, losnar í sýrunni og fer upp í frumuna */}
    {lyf && <Agnir n={NL + 30} litur={LYF} ljos={0.45} f={(i, t, o) => {
      if (i >= NL) { const k = i - NL, x = (k % 2 ? 1 : -1) * (2.2 + slembi(k, 1618) * 1.8), z = -slembi(k, 1619) * 1.6; o.position.set(x, topp(x, z) + 0.05, z); o.rotation.set(k, k * 2, 0); o.scale.setScalar(0.85); return }
      const x = ((i + 0.5) / NL - 0.5) * 3.5, s = q(), a = 2.4 + slembi(i, 1620) * 3.4, u = mjuk(a, a + 1.6, s), v = mjuk(a + 1.6, a + 3, s), fx = x * 0.75, fy = 0.45 + slembi(i, 1621) * 1.1
      o.position.set(lerp(x, fx, u) + 0.04 * Math.sin(t * 1.5 + i) * u, lerp(topp(x, 0) + 0.05, 0.3 + (fy - 0.3) * v, u) + laus() * 0.75, lerp(0.05, -0.05, u)); o.rotation.set(t * 0.4 * u + i, i * 2, 0); o.scale.setScalar(0.95 * lok())
    }}><octahedronGeometry args={[0.095, 0]} /></Agnir>}
    <Merki position={[-1.9, 1.95, 0.2]} hlid={sima ? -8 : -60} texti={st === 4 ? 'Beinætan losnar' : 'Beinæta'} flokkur={st === 4 ? 'lina fremst' : 'lina'} />
    <Merki position={[1.2, st > 2 ? -0.5 : -0.35, 0.3]} hlid={sima ? 6 : 110} texti={['Úfni jaðarinn seytir sýru', 'Úfni jaðarinn seytir sýru', 'Lyfið losnar og fer inn', 'Jaðarinn hverfur', 'Niðurbrotið stöðvast'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
    <Merki position={[-3, -1.75, 0.2]} texti="Bein" flokkur="daufur" />
  </group>
}
/** Fingurnir í úfna jaðrinum, í einni teikningu. */
function Fingur({ n, e, f }: { n: number; e: THREE.Material; f: (i: number, t: number, o: THREE.Object3D) => void }) {
  const ref = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), t = useRef(0)
  useFrame((_, dt) => { const m = ref.current; if (!m) return; t.current += Math.min(dt, 0.05); for (let i = 0; i < n; i++) { f(i, t.current, o); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true })
  return <instancedMesh ref={ref} args={[undefined, undefined, n]} material={e} frustumCulled={false} raycast={() => null}><capsuleGeometry args={[0.13, 0.8, 10, 18]} /></instancedMesh>
}

/* ---------- Ensímið: fituhalinn sem festir prótein í himnu verður ekki til ---------- */
const E0: P3 = [-1.15, 1.05, 0], HRE = 7, YH = -1.95, SAETI = [-3.1, -1.75, -0.35, 1.1, 2.5]
export function Ensimid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-alendronat'), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.7), a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), c = useRef<THREE.Group>(null), l = useRef<THREE.Group>(null), pr = useRef<(THREE.Group | null)[]>([])
  const e = useVef({ a: '#6fa088', b: '#2a4a3c', tid: 2.2, hryf: 0.03 }), p = useVef({ a: '#a98be0', b: '#4c3588', tid: 3.4, hryf: 0.08 }), v = D.vasi
  useFrame(() => {
    const t = T.current, q = t % HRE, u = mjuk(0.2, 2.4, t)
    if (l.current) { l.current.visible = lyf; l.current.position.set(2.6 * (1 - u), 1.4 * (1 - u), 2.2 * (1 - u)); l.current.rotation.set((1 - u) * 1.4, 0, (1 - u) * 2) }
    // Tveir bútar koma inn og fara út sem ein lengri keðja. Með lyfinu snúa þeir við.
    const inn = lyf ? 0.72 * mjuk(0.2, 2, q) * (1 - mjuk(3.4, 5.6, q)) : mjuk(0, 2.2, q), bur = lyf ? Math.min(1, q * 2, (HRE - q) * 1.5) : Math.min(1, q * 2) * (1 - mjuk(2.7, 3, q))
    if (a.current) { a.current.position.set(lerp(sima ? -1.9 : -3, v[0], inn), lerp(1.4, v[1], inn), lerp(1.6, v[2] + 0.25, inn)); a.current.rotation.set(0, 1.2 + 0.3 * Math.sin(t), 0.5); a.current.scale.setScalar(Math.max(0.001, bur)) }
    if (b.current) { b.current.position.set(lerp(sima ? -1.7 : -2.4, v[0] + 0.1, inn), lerp(-1.6, v[1] - 0.25, inn), lerp(1.8, v[2] + 0.3, inn)); b.current.rotation.set(0.4 * Math.sin(t * 0.8), 0, 0.6); b.current.scale.setScalar(Math.max(0.001, bur)) }
    if (c.current) { const w = mjuk(3.4, 6.4, q), k = lyf ? 0 : mjuk(2.75, 3.1, q) * (1 - mjuk(6.4, 6.9, q)); c.current.position.set(lerp(v[0], 3.3, w), lerp(v[1], -2.2, w * w), lerp(v[2] + 0.3, 0.9, w)); c.current.rotation.set(0, 1.2 - 1.2 * w, 0.4 * (1 - w)); c.current.scale.setScalar(Math.max(0.001, k)) }
    pr.current.forEach((o, i) => { if (!o) return; const k = mjuk(0.1 + i * 0.14, 0.45 + i * 0.14, L.current); o.position.set(SAETI[i] + 0.12 * Math.sin(t * 0.8 + i * 2) * (0.4 + k), lerp(YH + 0.98, YH + 1.45 + 0.35 * slembi(i, 1622), k) + 0.05 * Math.sin(t * 1.3 + i), 0.55); o.rotation.z = 0.25 * Math.sin(t * 0.7 + i) * k })
  })
  return <group position={sima ? [0, 1.45, 0] : [0.9, 0.15, 0]} scale={sima ? 0.52 : 0.92}>
    <group position={E0} scale={0.98}>
      <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#cfe6da" />
      <group ref={a}><Lyfjasameind m={D.gpp} r={0.075} kol={FITA} /></group><group ref={b}><Lyfjasameind m={D.ipe} r={0.075} kol={FITA} /></group><group ref={c}><Lyfjasameind m={D.fpp} r={0.085} kol={FITA} /></group>
      <group ref={l} visible={false}><Lyfjasameind m={D.lyf} r={0.08} kol={LYF} /></group>
    </group>
    <group position={[0, YH, 0]}><Fitulag w={sima ? 8 : 9} d={1.6} k={0.9} gat={() => false} /></group>
    {/* Prótein sem sitja í himnunni á fituhala. Án halans losna þau frá. */}
    {SAETI.map((x, i) => <group key={x} ref={(o) => { pr.current[i] = o }}><mesh material={p} raycast={() => null}><icosahedronGeometry args={[0.4, 5]} /></mesh></group>)}
    <Agnir n={SAETI.length * 7} litur={FITA} ljos={0.2} r={0.062} f={(i, t, o) => { const j = Math.floor(i / 7), k = i % 7, s = 1 - mjuk(0.05 + j * 0.14, 0.3 + j * 0.14, L.current); if (s < 0.02) return false; o.position.set(SAETI[j] + 0.12 * Math.sin(t * 0.8 + j * 2) * 0.4 + 0.05 * Math.sin(k * 2.4), YH + 0.62 - k * 0.11, 0.6); o.scale.setScalar(s) }} />
    <Merki position={sima ? [E0[0] - 0.9, E0[1] + 0.75, 0.5] : [E0[0] + 1.5, E0[1] + 0.95, 0.5]} hlid={sima ? 0 : 70} texti="FPP-synþasi" flokkur={sima ? '' : 'lina'} />
    <Merki position={[E0[0] + v[0] + (sima ? 0.3 : 0), E0[1] + v[1] - (sima ? 0.35 : 0), v[2] + 0.4]} hlid={sima ? 34 : 170} texti={lyf ? 'Lyfið stíflar ensímið' : 'Tveir bútar settir saman'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-2.4, YH - 0.95, 0.7]} texti="Frumuhimna" flokkur="daufur" />
    <Merki position={[1.9, sima ? YH - 0.95 : YH - 0.95, 0.7]} texti={lyf ? 'Próteinin losna frá' : 'Prótein fest með fituhala'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/** Beinskiptin úr Sjúkdómum: gryfjur sem fyllast illa án lyfs og grynnri gryfjur með lyfi. */
export const Beinid = ({ lyf }: Senueigindi) => <Beinskipti s={1} stig={lyf ? 4 : 3} />
