import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import LYF from '../data/lyf.json'
import ELV from '../data/elvanse.json'
import { Eitt, useLikan } from '../liffaerin/Senur'
import { LIFFAERI } from '../liffaerin/gogn'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useMjukt, useNet, useTimi, useVef, type P3 } from '../sjukdomar/Senur'

const lerp = THREE.MathUtils.lerp, YY = new THREE.Vector3(0, 1, 0)
type Atom = [string, number, number, number]
export interface Sameind { a: Atom[]; t: [number, number][] }
const FRUM: Record<string, string> = { C: '#ffd24a', N: '#5a8cff', O: '#ff4a4a', CL: '#6be06b', F: '#6be06b', S: '#ffb03a', I: '#b58cff', K: '#b98aff', LI: '#ff7ab8' }
/** Lyfjasameind sem kúlur og stafir, hnit úr kristalbyggingu. */
export function Lyfjasameind({ m, r = 0.062, birta = 1, kol }: { m: Sameind; r?: number; birta?: number; kol?: string }) {
  const v = useMemo(() => m.t.map(([i, j]) => { const a = new THREE.Vector3(m.a[i][1], m.a[i][2], m.a[i][3]), b = new THREE.Vector3(m.a[j][1], m.a[j][2], m.a[j][3]); return { p: a.clone().add(b).multiplyScalar(0.5), l: a.distanceTo(b), q: new THREE.Quaternion().setFromUnitVectors(YY, b.clone().sub(a).normalize()) } }), [m]), c = useMemo(() => m.a.map((a) => new THREE.Color(a[0] === 'C' && kol ? kol : FRUM[a[0]] ?? '#ffd24a')), [m, kol])
  return <group renderOrder={4}><Agnir n={m.a.length} litur="#fff" lita={(i, o) => { o.copy(c[i]) }} f={(i, _t, o) => { const a = m.a[i]; o.position.set(a[1], a[2], a[3]); o.scale.setScalar(birta) }}><sphereGeometry args={[r, 18, 14]} /></Agnir>
    <Agnir n={v.length} litur={kol ?? '#ffe08a'} ljos={0.25} f={(i, _t, o) => { o.position.copy(v[i].p); o.quaternion.copy(v[i].q); o.scale.set(birta, v[i].l, birta) }}><cylinderGeometry args={[r * 0.42, r * 0.42, 1, 8]} /></Agnir></group>
}
export const Flotur = ({ c }: { c: string }) => <meshPhysicalMaterial color={c} roughness={0.6} envMapIntensity={0.25} side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={-1} />
/** Endurupptökuferja í himnu, skorin í sundur. Lyfið situr í miðjunni og boðefnið kemst ekki í gegn. */
export function Ferja({ hver, lyf, litur, ofug = false, faein = false }: { hver: 'dat' | 'sert'; lyf: boolean; litur: string; ofug?: boolean; faein?: boolean }) {
  const mid = useMemo(() => { const a = (LYF[hver] as unknown as { lyf: Sameind }).lyf.a; return ([1, 2, 3] as const).map((k) => a.reduce((s, x) => s + x[k], 0) / a.length) as P3 }, [hver])
  const g = useNet('lyf'), D = LYF[hver] as unknown as { lyf: Sameind; jonir: Atom[] }, V = hver === 'dat' ? ['#6a8fd8', '#33508f', '#a9c0ee'] : ['#5fae9a', '#2c6a5a', '#a5d8ca'], e = useVef({ a: V[0], b: V[1], tid: 2.6, hryf: 0.03 }), T = useTimi(lyf), l = useRef<THREE.Group>(null), w = useRef<THREE.Group>(null), L = useMjukt(lyf ? 1 : 0, 2.2)
  useFrame(({ clock }) => { const u = mjuk(0, 1.8, T.current); if (l.current && ofug) { const c = (T.current * 0.17) % 1; l.current.visible = lyf && c < 0.56; l.current.position.set(0, c < 0.2 ? 3.4 * (1 - mjuk(0, 0.2, c)) : c > 0.36 ? -3.6 * mjuk(0.36, 0.56, c) : 0, 0.12); l.current.scale.setScalar(Math.max(0.01, Math.min(1, c * 14, (0.56 - c) * 14))) } else if (l.current) { l.current.visible = L.current > 0.03; l.current.position.y = lyf ? 3.6 * (1 - u) : 3.6 * u; l.current.position.z = 0.35 * Math.sin((lyf ? u : 1 - u) * Math.PI) + 0.12 } if (w.current) w.current.rotation.z = (1 - L.current) * 0.035 * Math.sin(clock.elapsedTime * 1.6) })
  return <group position={[0.8, 0, 0]} scale={1.15}>
    <group ref={w}><mesh geometry={g[hver]} material={e} raycast={() => null} /><mesh geometry={g[`${hver}_flotur`]} raycast={() => null}><Flotur c={V[2]} /></mesh></group>
    <group ref={l}>{ofug ? <group position={mid} scale={1 / 17}><Lyfjasameind m={ELV.dex as Sameind} r={1.25} /></group> : <Lyfjasameind m={D.lyf} r={0.075} />}</group>
    <Agnir n={D.jonir.length} litur="#b98cff" ljos={0.5} f={(i, _t, o) => { const a = D.jonir[i]; o.position.set(a[1], a[2], Math.max(a[3], 0.16)) }}><sphereGeometry args={[0.09, 16, 12]} /></Agnir>
    <Himna r={5.6} gat={2.05} h={0.9} />
    <Agnir n={46} litur={litur} ljos={0.7} r={0.085} f={(i, t, o) => {
      const inn = i < 16
      if (ofug && inn && L.current > 0.5) { const c = (T.current * 0.17) % 1, q = mjuk(0, 1, (c - 0.54 - 0.014 * i) / 0.2), a = i * 2.4; o.position.set(lerp(Math.cos(a) * 1.5, Math.sin(a) * 1.7, q) * (1 - 0.95 * mjuk(0.05, 0.3, q) * (1 - mjuk(0.7, 0.95, q))) + 0.08 * Math.sin(T.current * 2 + i) * (1 - Math.sin(q * 3.14)), lerp(-2.3 - slembi(i, 2) * 0.9, 2 + slembi(i, 3) * 1.5, q), 0.32); o.scale.setScalar(Math.max(0.01, Math.min(1, c * 12, (1 - c) * 12))); return }
      if (inn) { const u = (slembi(i) + t * 0.13) % 1, s = 1 - L.current; if (s < 0.5) { o.position.set(Math.sin(i * 2.4 + t * 0.6) * (0.5 + slembi(i, 1)), 1.7 + slembi(i, 2) * 1.8 + 0.15 * Math.sin(t * 1.7 + i), 0.35 + slembi(i, 3) * 0.7); return } o.position.set((1 - mjuk(0, 0.3, u)) * (slembi(i, 1) - 0.5) * 3 + mjuk(0.7, 1, u) * (slembi(i, 4) - 0.5) * 2.4, lerp(3.2, -3.4, u), 0.28); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)); return }
      const s = L.current; if (slembi(i, 5) > 0.35 + 0.65 * s) return false
      o.position.set((slembi(i, 1) - 0.5) * 8.5 + 0.2 * Math.sin(t + i), 1.7 + slembi(i, 2) * 2 + 0.15 * Math.cos(t * 1.2 + i), (slembi(i, 3) - 0.3) * 1.6)
    }} />
    {!faein && <><Merki position={[2.6, 2.15, 0.4]} texti="Taugamótabil" flokkur="daufur" /><Merki position={[-1.9, -2.15, 0.4]} texti="Inni í símahnúðnum" flokkur="daufur" /><Merki position={[1.8, 0.9, 0.2]} hlid={95} texti={hver === 'dat' ? 'Dópamínferja' : 'Serótónínferja'} flokkur="lina" />
    {lyf && !ofug && <Merki position={[-0.25, -0.05, 0.6]} hlid={-150} texti={hver === 'dat' ? 'Metýlfenídat' : 'Sertralín'} flokkur="lina fremst" />}{lyf && ofug && <Merki position={[-0.4, -0.05, 0.6]} hlid={-140} texti="Lyfið inn, dópamín út" flokkur="lina fremst" />}</>}
  </group>
}
export function Himna({ r, gat, h }: { r: number; gat: number; h: number }) {
  const st = useMemo(() => { const u: P3[] = []; for (let x = -r; x <= r; x += 0.34) for (let z = -2.6; z <= 0.01; z += 0.34) if (Math.abs(x) > gat || z < -2.2) u.push([x + (slembi(u.length) - 0.5) * 0.06, 0, z]); return u }, [r, gat]), n = st.length
  return <><Agnir n={n * 2} litur="#d8a878" ljos={0.04} f={(i, t, o) => { const p = st[i % n]; o.position.set(p[0], (i < n ? h : -h) + 0.03 * Math.sin(t + i), p[2]) }}><sphereGeometry args={[0.18, 14, 10]} /></Agnir>
    <Agnir n={n * 2} litur="#8f6a4a" ljos={0.03} f={(i, _t, o) => { const p = st[i % n], s = i < n ? 1 : -1; o.position.set(p[0], s * h * 0.5, p[2]) }}><cylinderGeometry args={[0.035, 0.035, h * 0.85, 6]} /></Agnir></>
}

/** Líkaminn með völdum líffærum lýstum. */
export function Likami({ lysa }: { lysa: { id: string; texti: string; hlid: number }[] }) {
  const { g, kassi } = useLikan(), hud = useMemo(() => glerefni('#a98ac8', 0.6), []), aed = useMemo(() => glerefni('#ff4a42', 0.35), []), M = (id: string) => LIFFAERI.find((x) => x.id === id)?.p ?? (kassi[id].getCenter(new THREE.Vector3()).toArray() as P3)
  return <group><mesh geometry={g['likami/hud']} material={hud} renderOrder={6} raycast={() => null} /><mesh geometry={g['aedar/slagaedar']} material={aed} renderOrder={4} raycast={() => null} />
    {LIFFAERI.filter((l) => ['heili', 'hjarta', 'magi', 'skeifugorn', 'asgorn', 'dausgorn', 'thverristill', 'risristill', 'fallristill', 'undirstuka'].includes(l.id)).map((l) => { const v = lysa.some((x) => x.id === l.id); return <Eitt key={l.id} l={l} g={g} birta={v ? 1 : 0.1} valid={v} /> })}
    {lysa.map((x) => <Merki key={x.id} position={M(x.id)} hlid={x.hlid} texti={x.texti} flokkur="lina" />)}
  </group>
}
