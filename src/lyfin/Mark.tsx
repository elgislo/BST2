import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Flotur, Himna, Lyfjasameind, type Sameind } from './Senur'

type P3 = [number, number, number]
type Nafn = [texti: string, hlid: number]
/** Stillingar fyrir próteinið sem lyfið binst. Hnit eru í hnitakerfi líkansins (17 Å í einingu, himnan í y = 0). */
export interface MarkStill {
  skra: string; teg: 'ensim' | 'gong' | 'blokki' | 'orvi' | 'daela'; skali: number; litir: [string, string, string]
  n: [string, P3, number]; lyf: Nafn; himna?: number
  /** Litur og nafn á því sem fer inn og því sem kemur út. */
  inn: [string, string]; ut?: [string, string]; fra?: P3; til?: P3
  uti?: string; inni?: string
}
const SAMEINDIR = import.meta.glob<{ default: { lyf: Sameind; vasi: P3; kassi: [P3, P3] } }>('../data/mork/*.json', { eager: true })
const lerp = THREE.MathUtils.lerp

/** Próteinið skorið í tvennt við vasann þar sem lyfið sest. */
export function Mark({ m, lyf }: { m: MarkStill; lyf: boolean }) {
  const g = useNet(`mark-${m.skra}`), D = SAMEINDIR[`../data/mork/${m.skra}.json`].default, [a, b, c] = m.litir, V = D.vasi
  const e = useVef({ a, b, tid: 2.4, hryf: 0.03 }), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 2), s = useRef<THREE.Group>(null), w = useRef<THREE.Group>(null)
  const kr = useMemo(() => new THREE.CatmullRomCurve3(([[0, 3.4, 1.6], [0.5, 1.7, 1.1], [0, 0, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), [])
  useFrame(({ clock }) => {
    const u = lyf ? mjuk(0, 1.9, T.current) : 1 - mjuk(0, 1.4, T.current), o = s.current
    if (o) { o.visible = u > 0.02; kr.getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 5)) }
    if (w.current) w.current.rotation.z = (1 - L.current) * 0.022 * Math.sin(clock.elapsedTime * 1.5)
  })
  return <group position={[0.8, 0, 0]} scale={m.skali}>
    <group ref={w}><mesh geometry={g.mark} material={e} raycast={() => null} /><mesh geometry={g.mark_flotur} raycast={() => null}><Flotur c={c} /></mesh></group>
    <group ref={s}><Lyfjasameind m={D.lyf} r={0.075} /></group>
    {m.himna && <Himna r={5.4 / m.skali} gat={m.himna} h={0.9} />}
    {m.teg === 'ensim' && <Hvarf m={m} V={V} L={L} />}
    <Merki position={m.n[1]} hlid={m.n[2]} texti={m.n[0]} flokkur="lina" />
    {lyf && <Merki position={[V[0], V[1], V[2] + 0.15]} hlid={m.lyf[1]} texti={m.lyf[0]} flokkur="lina fremst" />}
  </group>
}
/** Hvarfefni fer í vasann og myndefni kemur út. Með lyfi kemst ekkert að. */
function Hvarf({ m, V, L }: { m: MarkStill; V: P3; L: React.RefObject<number> }) {
  const F = m.fra!, U = m.til!, z = V[2] + 0.28
  return <>
    <Agnir n={30} litur={m.inn[0]} ljos={0.55} f={(i, t, o) => {
      const u = (slembi(i) + t * 0.11) % 1, h: P3 = [F[0] + (slembi(i, 1) - 0.5) * 1.6, F[1] + (slembi(i, 2) - 0.5) * 1.6, F[2] + slembi(i, 3) * 0.5]
      if (L.current > 0.5) { const k = 0.62 * mjuk(0, 0.5, u) * (1 - mjuk(0.55, 1, u)); o.position.set(lerp(h[0], V[0], k), lerp(h[1], V[1], k), lerp(h[2], z + 0.6, k)) }
      else { if (u > 0.52) return false; const k = mjuk(0, 0.5, u); o.position.set(lerp(h[0], V[0], k), lerp(h[1], V[1], k), lerp(h[2], z, k)); }
      o.position.x += 0.05 * Math.sin(t * 2 + i); o.position.y += 0.05 * Math.cos(t * 1.7 + i); o.rotation.z = t + i; o.scale.setScalar(Math.min(1, u * 10, L.current > 0.5 ? (1 - u) * 10 : 1))
    }}><capsuleGeometry args={[0.07, 0.17, 6, 12]} /></Agnir>
    <Agnir n={30} litur={m.ut![0]} ljos={0.8} f={(i, t, o) => {
      const u = (slembi(i) + t * 0.11) % 1; if (u < 0.52 || slembi(i, 7) < L.current * 1.05) return false
      const k = mjuk(0.5, 1, u); o.position.set(lerp(V[0], U[0] + (slembi(i, 4) - 0.5) * 1.6, k), lerp(V[1], U[1] + (slembi(i, 5) - 0.5) * 1.6, k), lerp(z, U[2], k)); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, (1 - u) * 7))
    }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    <Merki position={[F[0], F[1] + 0.9, F[2]]} texti={m.inn[1]} flokkur="daufur" /><Merki position={[U[0], U[1] + 0.95, U[2]]} texti={m.ut![1]} flokkur="daufur" />
  </>
}
