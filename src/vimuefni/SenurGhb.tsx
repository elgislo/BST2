/** Senur GHB: glösin sem líta eins út og sólarhringurinn sem fer úr skorðum. Allt er eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useMjor, useVaegi, type Senulisti } from './Senur'
import { Ondun } from './SenurOp'

const lerp = THREE.MathUtils.lerp, GHB = '#5fd6e8', ETOH = '#c79bff', TAU = Math.PI * 2

/* ---------- Glasið: sama útlit, ólíkt magn ---------- */
const GLOS = [{ x: -2.7, m: 0.12 }, { x: 0, m: 0.42 }, { x: 2.7, m: 1 }], NG = 130
const snid = (p: number[][], n = 60) => { const g = new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(n), 64); g.computeVertexNormals(); return g }
function Glasid({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), gler = useGler('#dfefff', 0.55)
  const g = useMemo(() => ({ glas: snid([[0.001, -1.5], [0.7, -1.5], [0.78, -1.42], [0.86, 0], [0.96, 1.6], [0.91, 1.6], [0.81, 0], [0.72, -1.28], [0.001, -1.3]]), vatn: snid([[0.001, -1.27], [0.7, -1.26], [0.78, 0], [0.84, 0.86], [0.001, 0.88]], 50) }), [])
  // Staður sameindar í vökvanum. Kúlurnar fljóta hægt um allt glasið.
  const inni = (i: number, t: number, k: number, x: number, o: THREE.Object3D) => { const y = -1.1 + 1.85 * ((slembi(i, k) + 0.012 * t) % 1), r = Math.sqrt(slembi(i, k + 1)) * (0.6 + 0.07 * y), a = slembi(i, k + 2) * TAU + t * 0.15; o.position.set(x + Math.cos(a) * r, y, Math.sin(a) * r) }
  return (
    <group position={mjor ? [0.25, 0.75, 0] : [0.9, 0.2, 0]} scale={mjor ? 0.5 : 0.92} rotation={[0.16, -0.12, 0]}>
      {GLOS.map(({ x }) => <group key={x} position={[x, 0, 0]}>
        <mesh geometry={g.glas} material={gler} renderOrder={6} raycast={() => null} />
        <mesh geometry={g.vatn} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#cfe9ff" transparent opacity={0.2} roughness={0.08} clearcoat={0.8} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      </group>)}
      <mesh position={[0, -1.62, 0]} receiveShadow raycast={() => null}><cylinderGeometry args={[4.4, 4.4, 0.12, 80]} /><meshPhysicalMaterial color="#2a2230" roughness={0.6} clearcoat={0.2} /></mesh>
      <Agnir n={NG * 3} litur={GHB} ljos={0.75} r={0.06} f={(i, t, o) => { const k = Math.floor(i / NG), synd = v.b.current + 0.7 * v.c.current; if (synd < 0.03 || slembi(i, 1) > GLOS[k].m * synd) return false; inni(i, t, 2, GLOS[k].x, o) }} />
      <Agnir n={NG * 3} litur={ETOH} ljos={0.6} r={0.05} f={(i, t, o) => { const k = Math.floor(i / NG); if (slembi(i, 6) > 0.7 * v.c.current) return false; inni(i, t, 7, GLOS[k].x, o) }} />
      {st === 0 && <Merki position={[0, 2.2, 0]} texti="Hvert þeirra er hættulegt?" flokkur="fremst" />}
      {st === 1 && <><Merki position={[-2.7, 2.1, 0]} texti="Lítið" flokkur="" /><Merki position={[0, 2.1, 0]} texti="Meira" flokkur="" /><Merki position={[2.7, 2.1, 0]} texti="Dá" flokkur="fremst" /></>}
      {st === 2 && <><Merki position={[-2.7, 2.1, 0]} texti={mjor ? 'Hætta' : 'Hættulegt'} flokkur="fremst" /><Merki position={[0, 2.1, 0]} texti="Dá" flokkur="fremst" /><Merki position={[2.7, 2.1, 0]} texti="Dá" flokkur="fremst" /></>}
    </group>
  )
}

/* ---------- Sólarhringurinn: heilinn á klukkunni ---------- */
const NS = 144, R1 = 2.75, NOTA = Array.from({ length: 8 }, (_, i) => 1.5 + i * 3)
/** Vökustig á klukkustund k. 0 er djúpur svefn, um 0,5 er eðlileg vaka og 1 er ofvirkni. */
const edlilegt = (k: number) => 0.1 + 0.42 * mjuk(6, 8, k) * (1 - mjuk(22, 24, k))
const dagleg = (k: number) => { const d = ((k - 1.5) % 3 + 3) % 3; return d < 1.9 ? lerp(0.5, 0.14, mjuk(0, 0.5, d)) : lerp(0.14, 0.62, mjuk(1.9, 2.9, d)) }
/** Síðasta notkun er klukkan 9. Fráhvörfin byrja 1 til 6 tímum seinna. */
const frahvorf = (k: number, t: number) => { const d = (k - 9 + 24) % 24; return d > 22.5 ? 0.45 : lerp(0.14, 0.82 + 0.16 * Math.sin(k * 9 + t * 7) * Math.sin(k * 4 - t * 3), mjuk(1, 6, d)) }
function Solarhringur({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), T = useRef(0), visir = useRef<THREE.Group>(null), l = useMemo(() => ({ svefn: new THREE.Color('#4a5fd0'), vaka: new THREE.Color('#ffd98a'), of: new THREE.Color('#ff3a3a') }), [])
  useFrame(({ clock }) => { T.current = clock.elapsedTime; if (visir.current) visir.current.rotation.y = -(clock.elapsedTime * 0.35) % TAU })
  const vaegi = (i: number) => { const k = (i / NS) * 24; return edlilegt(k) * v.a.current + dagleg(k) * v.b.current + frahvorf(k, T.current) * v.c.current }
  // Miðnætti er aftast á hringnum og hádegi fremst.
  const horn = (k: number) => -Math.PI / 2 + (k / 24) * TAU, a = (k: number, r: number, y = 0): [number, number, number] => [Math.cos(horn(k)) * r, y, Math.sin(horn(k)) * r]
  return (
    <group position={mjor ? [0, 0.55, 0] : [0.9, 0, 0]} scale={mjor ? 0.52 : 0.86} rotation={[0.62, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} raycast={() => null}><ringGeometry args={[R1 - 0.55, R1 + 0.6, 96]} /><meshPhysicalMaterial color="#2a2238" roughness={0.55} clearcoat={0.3} side={THREE.DoubleSide} /></mesh>
      <Agnir n={NS} litur="#fff" ljos={0.06} lita={(i, c) => { const h = vaegi(i); if (h < 0.5) c.copy(l.svefn).lerp(l.vaka, h / 0.5); else c.copy(l.vaka).lerp(l.of, Math.min(1, (h - 0.5) / 0.35)) }} f={(i, _t, o) => { const k = (i / NS) * 24, h = Math.max(0.05, 2.1 * vaegi(i)); o.position.set(...a(k, R1, h / 2)); o.rotation.set(0, -horn(k), 0); o.scale.set(1, h, 1) }}><boxGeometry args={[0.6, 1, 0.095]} /></Agnir>
      {/* Hver notkun á klukkunni */}
      <Agnir n={8} litur={GHB} ljos={0.9} f={(i, t, o) => { const m = v.b.current + (NOTA[i] === 7.5 ? v.c.current : 0); if (m < 0.03) return false; o.position.set(...a(NOTA[i], R1 + 0.95, 0.15 + 0.06 * Math.sin(t * 2 + i))); o.scale.setScalar(m) }}><capsuleGeometry args={[0.11, 0.16, 8, 16]} /></Agnir>
      <group ref={visir}><mesh position={[(R1 - 0.6) / 2, 0.02, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.018, 0.035, R1 - 0.6, 10]} /><meshStandardMaterial color="#f4ecff" emissive="#f4ecff" emissiveIntensity={0.4} /></mesh></group>
      <mesh raycast={() => null}><sphereGeometry args={[0.12, 24, 16]} /><meshStandardMaterial color="#f4ecff" emissive="#f4ecff" emissiveIntensity={0.3} /></mesh>
      <Merki position={a(0, 1.6, 0.1)} texti="Miðnætti" flokkur="daufur" /><Merki position={a(12, R1 + 0.9, 0)} texti="Hádegi" flokkur="daufur" />
      {st === 0 && <Merki position={a(3, R1, 0.5)} hlid={mjor ? 10 : 60} texti="Samfelldur svefn" flokkur="lina" />}
      {st === 1 && <Merki position={a(4.5, R1 + 0.95, 0.2)} hlid={mjor ? 0 : 60} texti={mjor ? 'Aftur og aftur' : 'Notar efnið á fárra tíma fresti'} flokkur="lina fremst" />}
      {st === 2 && <><Merki position={a(7.5, R1 + 0.95, 0.2)} hlid={mjor ? 0 : 60} texti="Síðasta notkun" flokkur="lina" /><Merki position={a(19, R1, 1.8)} hlid={mjor ? 0 : -50} texti="Heilinn ofvirkur" flokkur="lina fremst" /></>}
    </group>
  )
}

export const SENUR_GHB: Senulisti = {
  glasid: { S: Glasid, horn: { fra: [1, 1.6, 13.6], a: [0.6, 0, 0] } },
  solarhringur: { S: Solarhringur, horn: { fra: [0.9, 1.6, 13.4], a: [0.6, 0, 0] } },
  ondunGhb: { S: ({ st }) => <Ondun st={st} efni={GHB} />, horn: { fra: [1.4, 0.9, 13.4], a: [0.9, 0.05, 0] } },
}
