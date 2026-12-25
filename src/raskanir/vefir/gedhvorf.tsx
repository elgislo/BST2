import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { useBodefni } from '../../sjukdomar/vefir/sameiginlegt/bodefni'
import { Jardlag } from '../../sjukdomar/vefir/sameiginlegt/jardlag'

/** v: skapið sem kúlan situr í. a: hæð bylgjunnar sem gengur undir hana. */
const STIG = [
  { v: 0, a: 0.13, merki: 'Skapið í jafnvægi' },
  { v: 0.95, a: 0.12, merki: 'Oflæti' },
  { v: -0.95, a: 0.08, merki: 'Geðlægð' },
  { v: 0, a: 1, merki: 'Lotur skiptast á' },
  { v: 0, a: 0.28, merki: 'Sveiflurnar minnka' },
]
const MID = -1.75, HAED = 0.95
/** Brautir frá heilastofni. Fyrstu þrjár flytja dópamín og hinar noradrenalín. */
const D: P3 = [0.04, 6.87, -0.06], L: P3 = [0.07, 6.74, -0.24]
const BR: P3[][] = [[D, [0.07, 6.9, 0.15], [0.12, 6.93, 0.36]], [D, [0.08, 6.95, 0.25], [0.18, 7.1, 0.6], [0.24, 7.42, 0.62]], [D, [0.12, 6.86, 0.06], [0.24, 6.86, 0.1]], [L, [0.08, 6.98, -0.06], [0.12, 7.14, 0.28], [0.26, 7.32, 0.5], [0.34, 7.5, 0.32]], [L, [0.12, 7, -0.24], [0.28, 7.3, -0.3], [0.4, 7.52, -0.24]]]
const LITUR = /* glsl */ `float h=(vO.y+1.75)/.95;vec3 g=vec3(.2,.13,.27);vec3 c=h>0.?mix(g,vec3(1.,.2,.02),smoothstep(.02,.6,h)):mix(g,vec3(.015,.05,.6),smoothstep(-.02,-.7,h));
diffuseColor.rgb=c*(.75+.25*diffuseColor.r);float n=abs(fract(vO.x*.5+kT*.5)-.5);diffuseColor.rgb*=1.-.3*smoothstep(.485,.5,n);`
/** Skapið sem landslag. Kúlan sýnir núið og heilinn fyrir ofan svarar því hvar hún er. */
export function Skapsveiflur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), V = useMjukt(a.v, 0.6), A = useMjukt(a.a, 0.6), T = useRef(0), kula = useRef<THREE.Group>(null), bolti = useRef<THREE.Mesh>(null), M = useRef(0)
  const { e: land, u } = useBodefni({ a: '#ffffff', b: '#c0b0c8', tid: 3, hryf: 0.01, gljai: 0.6, tvihlida: true }, 'skap', LITUR, { kT: 0 })
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 })
  const e = useMemo(() => { const gl = (c: string, o: number) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0, transparent: true, opacity: o, roughness: 0.4, clearcoat: 0.5, depthWrite: false }); return { gler: gl('#c79ab8', 0.05), ennis: gl('#e8b0d0', 0.1), klukka: new THREE.MeshPhysicalMaterial({ color: '#f0e07a', emissive: '#f0d040', emissiveIntensity: 0.5 }), d: new THREE.MeshStandardMaterial({ color: '#8a3f74', roughness: 0.6 }), n: new THREE.MeshStandardMaterial({ color: '#35708e', roughness: 0.6 }), k: new THREE.MeshPhysicalMaterial({ color: '#fff4ec', emissive: '#ffffff', emissiveIntensity: 0.3, roughness: 0.2, clearcoat: 1 }), upp: new THREE.Color('#ff8a2a'), nid: new THREE.Color('#3a5aff'), hv: new THREE.Color('#ffe8d8') } }, [])
  const f = useMemo(() => { const b = BR.map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))); return { b, g: b.map((c) => new THREE.TubeGeometry(c, 60, 0.013, 10)) } }, [])
  /** Hæð skapsins í x. Tíminn líður til vinstri undir kúlunni. */
  const skap = (x: number) => { const t = T.current, k = V.current; return k * Math.cos(x * 0.62) * (1 - 0.25 * Math.min(1, Math.abs(x) / 5)) + A.current * (0.9 * Math.sin(x * 0.95 + t * 0.62) + 0.1 * Math.sin(x * 2.3 + t * 0.9)) + 0.03 * Math.sin(x * 3 + t) }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); u.kT.value = T.current * 0.3; const m = skap(0); M.current = m
    const q = kula.current; if (q) { q.position.set(0, MID + m * HAED + 0.27, 0.05); if (bolti.current) bolti.current.rotation.z = -T.current * 1.2 }
    e.k.emissive.copy(e.hv).lerp(m > 0 ? e.upp : e.nid, Math.min(1, Math.abs(m))); e.ennis.emissiveIntensity = 0.12 + 0.3 * Math.max(0, m); e.klukka.emissiveIntensity = 0.5 + 0.5 * Math.sin(T.current * (1.4 + 2 * Math.abs(m)))
  })
  const topp = (x: number, z: number) => MID + HAED * skap(x + z * 0.25) * (1 + 0.1 * z) + 0.03 * Math.sin(z * 4 + x)
  return <group position={sima ? [0.1, 0.95, 0] : [0.85, 0.2, 0]} scale={sima ? 0.5 : 0.92}>
    <group position={[-0.1, 1.55, 0]} rotation={[0.05, -1.15, 0]} scale={2.45}><group position={[0, -7.02, 0.05]}>
      {['hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={3} />)}<mesh geometry={h.ennisblad} material={e.ennis} raycast={() => null} renderOrder={3} />
      {['bru', 'midheili', 'maenukylfa'].map((k) => <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}<mesh position={[0.07, 6.87, 0.17]} material={e.klukka} raycast={() => null}><sphereGeometry args={[0.035, 24, 18]} /></mesh>
      {f.g.map((g, i) => <mesh key={i} geometry={g} material={i < 3 ? e.d : e.n} raycast={() => null} />)}
      {/* Boðin fylgja því hvar kúlan er */}
      {[0, 1].map((q) => <Agnir key={q} n={q ? 100 : 130} litur={q ? '#6fc4f0' : '#ff7ad0'} ljos={0.9} r={0.02} f={(i, t, o) => { if (slembi(i, 1 + q) > 0.42 + 0.55 * M.current) return false; const c = f.b[q ? 3 + (i % 2) : i % 3], w = (slembi(i, 3 + q) + t * 0.16) % 1; c.getPointAt(w, o.position); o.position.x += (slembi(i, 5) - 0.5) * 0.03; o.position.y += (slembi(i, 6) - 0.5) * 0.03; o.scale.setScalar(Math.min(1, w * 9, (1 - w) * 5)) }} />)}
      <Merki position={[0.12, 6.93, 0.36]} hlid={sima ? 0 : -100} texti="Umbunarkerfi" flokkur={sima ? 'daufur' : 'lina daufur'} />{!sima && <Merki position={[0.07, 6.87, 0.17]} hlid={110} texti="Lífsklukka" flokkur="lina daufur" />}
    </group></group>
    <Jardlag x0={-6.6} x1={6.6} dypt={2.6} n={130} m={16} topp={topp} botn={() => -3.35} efni={land} lykill={() => T.current} />
    <group ref={kula}><mesh ref={bolti} material={e.k} raycast={() => null}><sphereGeometry args={[0.27, 40, 28]} /></mesh><Merki position={[0, 0.36, 0.2]} hlid={sima ? -60 : 70} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} /></group>
    {!sima && <Merki position={[4.6, -2.85, 0.4]} texti="Tíminn líður" flokkur="daufur" />}
  </group>
}
