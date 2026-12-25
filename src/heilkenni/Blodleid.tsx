/** Bolur með lungum, hjarta og heila þar sem eitthvað berst með blóðinu eftir gefnum leiðum. Notað í osler og lemierre. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useSima } from './Litningar'
import { Mott, S, slanga, type P3 } from './Rammi'
import { useBolur } from './vefir/hepatopulmonary'
import { FRUMA } from './vefir/wiskottaldrich'

const LUNGU = ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'], HEILI = ['ennisblad', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'hreyfiborkur', 'skynborkur', 'litliheili'], MIDJA = 3.9
/** p: leiðin. n: fjöldi agna. c: litur. aed: sýna æð eftir leiðinni. */
export interface Leid { p: P3[]; n: number; c: string; r?: number; aed?: string }

function Efni({ g, k, a, b, gegn = 0.6 }: { g: THREE.BufferGeometry[]; k: number; a: string; b: string; gegn?: number }) {
  const q = useMjukt(k, 1), e = useMemo(() => new THREE.MeshPhysicalMaterial({ transparent: true, opacity: gegn, depthWrite: false, roughness: 0.65, envMapIntensity: 0.3 }), [gegn]), fa = useMemo(() => new THREE.Color(a), [a]), fb = useMemo(() => new THREE.Color(b), [b])
  useFrame(({ clock }) => { e.color.copy(fa).lerp(fb, q.current); e.emissive.copy(fb); e.emissiveIntensity = 0.3 * q.current * (0.8 + 0.2 * Math.sin(clock.elapsedTime * 2.6)) })
  return <>{g.filter(Boolean).map((x, i) => <mesh key={i} geometry={x} material={e} renderOrder={3} raycast={() => null} />)}</>
}

export function Blodleid({ leidir, heili = 0, lungu = 0, hals = 0, merki, lykill, nofn = [] }: { leidir: Leid[]; heili?: number; lungu?: number; hals?: number; merki: string; lykill: string; nofn?: [string, P3][] }) {
  const sima = useSima(), l = useNet('likami'), o = useNet('ondun'), h = useNet('heili'), hud = useBolur(), snu = useRef<THREE.Group>(null), hjarta = useRef<THREE.Mesh>(null), ha = useMjukt(hals, 1), kok = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, s = Math.max(0, Math.sin(t * 5)) ** 2
    if (snu.current) snu.current.rotation.y = 0.2 * Math.sin(t * 0.4)
    hjarta.current?.scale.set(0.42 - 0.03 * s, 0.52 - 0.04 * s, 0.38)
    if (kok.current) { kok.current.visible = ha.current > 0.03; kok.current.scale.setScalar(Math.max(0.01, ha.current * (1 + 0.06 * Math.sin(t * 3)))) }
  })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.35, 0]}>
    <group scale={sima ? 0.36 : 0.72}><group ref={snu}><group position={[0, -MIDJA, 0]}>
      <mesh geometry={l.hud} material={hud} renderOrder={5} raycast={() => null} />
      <Efni g={LUNGU.map((n) => o[n])} k={lungu} a="#c8909a" b="#d0603a" gegn={0.5} />
      <Efni g={HEILI.map((n) => h[n])} k={heili} a="#a890a8" b="#e06a40" gegn={0.45} />
      <mesh ref={hjarta} geometry={FRUMA} position={[0.15, 3.6, 0.42]} rotation={[0, 0, 0.45]} raycast={() => null}><Mott c="#a83a48" /></mesh>
      {/* Kokið þar sem hálskirtlarnir eru */}
      <group ref={kok} position={[0, 5.95, 0.35]}>{[-0.19, 0.19].map((x) => <mesh key={x} position={[x, 0, 0]} geometry={FRUMA} scale={[0.13, 0.19, 0.12]} raycast={() => null}><meshPhysicalMaterial color="#d85a48" emissive="#d04a30" emissiveIntensity={0.45} roughness={0.6} /></mesh>)}</group>
      {leidir.map((q, j) => <EinLeid key={j} q={q} j={j} />)}
    </group></group>
      {nofn.map(([n, p]) => <Merki key={n} position={p} texti={n} flokkur="daufur" />)}
    </group>
    <Merki key={lykill} position={[0, sima ? -1.45 : -3.1, 0]} texti={merki} flokkur="fremst" />
  </group>
}

function EinLeid({ q, j }: { q: Leid; j: number }) {
  const F = useMemo(() => new THREE.CatmullRomCurve3(q.p.map((x) => new THREE.Vector3(...x))), [q.p]), g = useMemo(() => slanga(q.p, 0.085, 90), [q.p])
  return <>
    {q.aed && <mesh geometry={g} renderOrder={4} raycast={() => null}><Mott c={q.aed} transparent opacity={0.4} depthWrite={false} /></mesh>}
    {q.n > 0 && <Agnir n={q.n} litur={q.c} ljos={0.3} f={(i, t, o) => {
      const u = (slembi(i, 1400 + j) + t * 0.1) % 1, d = 0.09 + 0.24 * S(u, 0.86, 1)
      F.getPoint(u, o.position)
      o.position.x += d * (slembi(i, 1410) - 0.5) * 1.6; o.position.y += d * (slembi(i, 1411) - 0.5) * 2; o.position.z += 0.12
      o.rotation.set(t + i, i, 0)
      o.scale.setScalar((q.r ?? 0.09) * Math.min(1, u * 9, (1 - u) * 7))
    }}><primitive object={FRUMA} attach="geometry" /></Agnir>}
  </>
}
