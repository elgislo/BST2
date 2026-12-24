/** Senur MDMA: serótóníntaugin, vatnið í heilanum og taflan. Allt er eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { breyting, form, Losun, useMjor, useVaegi, type Losunargerd, type Senulisti } from './Senur'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp
const MDMA = '#ff7ac8', SERO = '#7ee0a0'
const SEROLOSUN: Losunargerd = { bod: SERO, efni: MDMA, bladra: ['Blöðrur með serótóníni', 'Blöðrurnar tæmast', 'Minna serótónín'] }

/* ---------- Vatnið: heilafrumur bólgna undir höfuðkúpunni ---------- */
const FRUMUR: P3[] = [[-2.75, 0.15, 0], [-0.95, 0.3, 0.25], [0.95, 0.15, 0.1], [2.75, 0.3, 0], [-1.85, -1.4, 0.2], [0, -1.5, 0.4], [1.9, -1.4, 0.15]]
const GANGUR = new THREE.CatmullRomCurve3(([[-4, 1.75, 0.35], [-2, 1.66, 0.5], [0, 1.78, 0.45], [2, 1.66, 0.5], [4, 1.76, 0.35]] as P3[]).map((p) => new THREE.Vector3(...p)))
/** Frumubolur með stuttum griplum. */
function fruma(k: number) {
  const g = new THREE.SphereGeometry(0.6, 72, 54), p = g.attributes.position, v = new THREE.Vector3(), att = Array.from({ length: 6 }, (_, i) => new THREE.Vector3().setFromSphericalCoords(1, 0.5 + 2.1 * slembi(k * 7 + i, 1), i * 1.05 + slembi(k * 7 + i, 2)))
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let r = 0.6; for (const a of att) r += 0.5 * Math.exp((v.dot(a) - 1) * 26); r += 0.02 * Math.sin(v.x * 7 + k) * Math.cos(v.y * 6); p.setXYZ(i, v.x * r, v.y * r, v.z * r) }
  g.computeVertexNormals(); return g
}
function bein() {
  const g = new THREE.BoxGeometry(8.4, 0.95, 2.8, 120, 12, 40), p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = Math.sin(x * 8 + z * 5) * Math.sin(y * 13 + x * 3) * mjuk(0.47, 0.25, Math.abs(y)); p.setXYZ(i, x, y - 0.035 * x * x + 0.03 * Math.sin(x * 2 + z), z - 0.09 * Math.max(0, h) * Math.sign(z)) }
  g.computeVertexNormals(); return g
}
function Vatn({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), W = () => [v.a.current, v.b.current, v.c.current], g = useMemo(() => FRUMUR.map((_, k) => fruma(k)), []), b = useMemo(bein, []), beinE = useVef({ a: '#b7a283', b: '#6e5b43', tid: 2.6, hryf: 0.04 }), himna = useGler('#c79bff', 0.75), G = useRef<(THREE.Group | null)[]>([]), A = useRef<THREE.Mesh>(null), q = useMemo(() => new THREE.Vector3(), [])
  const aed = useMemo(() => { const t = new THREE.TubeGeometry(GANGUR, 120, 0.42, 30), m = new THREE.Vector3(); return breyting(t, [(p, i) => { GANGUR.getPointAt(Math.floor(i / 31) / 120, m); p.y = m.y + 0.28 + (p.y - m.y) * 0.36; p.z = m.z + (p.z - m.z) * 1.2 }]) }, [])
  const staerd = (k: number) => 1 + 0.1 * v.b.current + 0.52 * v.c.current * (0.9 + 0.2 * slembi(k, 9))
  useFrame(({ clock }) => { form(A.current, 0, v.c.current); G.current.forEach((o, k) => { if (o) { o.scale.setScalar(staerd(k) + 0.008 * Math.sin(clock.elapsedTime * 1.3 + k)); o.position.y = FRUMUR[k][1] - 0.16 * v.c.current } }) })
  return (
    <group position={[mjor ? 0.5 : 0.9, mjor ? 0.75 : -0.15, 0]} rotation={[0.1, -0.16, 0]} scale={mjor ? 0.52 : 0.9}>
      <mesh geometry={b} material={beinE} position={[0, 3, 0]} raycast={() => null} />
      <mesh ref={A} geometry={aed} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color="#d8403a" roughness={0.45} clearcoat={0.4} envMapIntensity={0.35} transparent opacity={0.5} depthWrite={false} /></mesh>
      {FRUMUR.map((p, k) => <group key={k} ref={(o) => { G.current[k] = o }} position={p}><mesh geometry={g[k]} material={himna} renderOrder={4} raycast={() => null} /><mesh raycast={() => null}><sphereGeometry args={[0.23, 32, 24]} /><meshPhysicalMaterial color="#6a3f9a" roughness={0.5} clearcoat={0.4} envMapIntensity={0.3} /></mesh></group>)}
      {/* Natríum í blóði og utan frumna. Styrkurinn fellur þegar vatnið eykst. */}
      <Agnir n={150} litur="#ffd23d" ljos={0.35} r={0.062} f={(i, t, o) => { const w = W(); if (slembi(i, 1) > w[0] + 0.5 * w[1] + 0.36 * w[2]) return false; if (i % 3) { o.position.set((slembi(i, 2) - 0.5) * 7.4 + 0.08 * Math.sin(t + i), lerp(-2.4, 1.15, slembi(i, 3)) + 0.08 * Math.cos(t * 0.9 + i), 0.75 + 0.55 * slembi(i, 4)) } else { GANGUR.getPointAt((slembi(i, 2) + t * 0.05) % 1, o.position); o.position.y += (slembi(i, 3) - 0.5) * 0.5 * (1 - 0.6 * w[2]) + 0.28 * w[2]; o.position.z += slembi(i, 4) * 0.3 } }} />
      {/* Vatn. Það fer inn í frumurnar þangað sem saltið er meira. */}
      <Agnir n={230} litur="#4fb8ff" ljos={0.3} r={0.05} f={(i, t, o) => {
        const w = W(), k = i % 7, u = (slembi(i, 5) + t * 0.13) % 1; if (slembi(i, 6) > 0.22 * w[0] + 0.8 * w[1] + w[2]) return false
        const c = FRUMUR[k], r = 0.42 * staerd(k), a = slembi(i, 8) * 6.283; q.set(c[0] + Math.cos(a) * r * slembi(i, 10), c[1] + Math.sin(a) * r * slembi(i, 11), c[2] + 0.35)
        GANGUR.getPointAt(Math.min(0.98, Math.max(0.02, (c[0] + 4) / 8 + (slembi(i, 7) - 0.5) * 0.24)), o.position); o.position.y += 0.2 * w[2]
        const s = i % 2 ? 1 : mjuk(0, 0.75, u); o.position.lerp(q, s); if (i % 2) { o.position.x += 0.05 * Math.sin(t * 1.4 + i); o.position.y += 0.05 * Math.cos(t * 1.2 + i) } else { o.position.x += 0.35 * Math.sin(u * 3.14) * (slembi(i, 12) - 0.5) * 2; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }
      }} />
      <Merki position={[-2.9, 2.95, 1.4]} hlid={mjor ? 10 : -30} texti="Höfuðkúpa" flokkur="lina daufur" />
      <Merki position={[2.7, 1.8, 0.85]} hlid={mjor ? 0 : 40} texti={['Æð með salti og vatni', 'Blóðið þynnist', 'Æðin klemmist'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[2, -1.5, 0.8]} hlid={mjor ? 10 : 110} texti={['Heilafruma', 'Vatn leitar inn í frumurnar', 'Frumurnar bólgna'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
    </group>
  )
}

/* ---------- Taflan: sama útlit, ólíkt innihald ---------- */
const TOFLUR: P3[] = [[-2.35, -0.25, 0], [0, 0.15, 0.2], [2.35, -0.25, 0]], MAGN = [0.22, 1, 0.55]
function toflulag() {
  const g = new THREE.LatheGeometry(new THREE.SplineCurve([[0.001, -0.34], [0.55, -0.33], [0.88, -0.28], [1.0, -0.2], [1.02, 0], [1.0, 0.2], [0.88, 0.28], [0.55, 0.33], [0.001, 0.34]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(110), 120), p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setY(i, y - (y > 0.15 ? 0.11 * Math.exp(-(x * x) / 0.0035) : 0) + 0.006 * Math.sin(x * 40) * Math.sin(z * 37)) }
  g.computeVertexNormals(); return g
}
function Tafla({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), g = useMemo(toflulag, []), E = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]), H = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const s = v.b.current + v.c.current; E.current.forEach((m) => { if (m) { m.opacity = lerp(1, 0.24, s); m.depthWrite = s < 0.4 } }); if (H.current) H.current.rotation.y = 0.1 * Math.sin(clock.elapsedTime * 0.35) })
  /** Kristall inni í töflu k. Taflan hallar 1,05 radíana að áhorfandanum. */
  const inni = (i: number, k: number, o: THREE.Object3D) => { const a = slembi(i, 1) * 6.283, r = 0.8 * Math.sqrt(slembi(i, 2)), y = (slembi(i, 3) - 0.5) * 0.4, z = Math.sin(a) * r, c = Math.cos(1.05), s = Math.sin(1.05), [x0, y0, z0] = TOFLUR[k]; o.position.set(x0 + Math.cos(a) * r, y0 + y * c - z * s, z0 + y * s + z * c); o.rotation.set(i, i * 2, i * 3) }
  return (
    <group position={[mjor ? 0.6 : 0.8, mjor ? 0.8 : 0.2, 0]} scale={mjor ? 0.62 : 1.12}><group ref={H}>
      {TOFLUR.map((p, k) => <mesh key={k} geometry={g} position={p} rotation={[1.05, 0, 0]} renderOrder={5} raycast={() => null}><meshPhysicalMaterial ref={(m) => { E.current[k] = m }} color="#b3587c" roughness={0.62} clearcoat={0.12} envMapIntensity={0.3} transparent /></mesh>)}
      <Agnir n={330} litur={MDMA} ljos={0.45} f={(i, _t, o) => { const k = i % 3, s = v.b.current + v.c.current * (k === 2 ? 0 : 1); if (slembi(i, 4) > MAGN[k] * s) return false; inni(i, k, o) }}><octahedronGeometry args={[0.062, 0]} /></Agnir>
      <Agnir n={110} litur="#ff4a3a" ljos={0.6} f={(i, _t, o) => { if (slembi(i, 5) > 0.75 * v.c.current) return false; inni(i, 2, o) }}><boxGeometry args={[0.085, 0.085, 0.085]} /></Agnir>
      <Merki position={[-2.35, 0.95, 0.3]} texti={['Sami litur', 'Lítið magn', 'Lítið magn'][st]} flokkur={st === 1 ? 'fremst' : 'daufur'} />
      <Merki position={[0, 1.4, 0.4]} texti={['Sama lögun', 'Miklu meira', 'Miklu meira'][st]} flokkur={st === 1 ? 'fremst' : 'daufur'} />
      <Merki position={[2.35, 0.95, 0.3]} texti={['Sama strik', 'Þarna á milli', 'Allt annað efni'][st]} flokkur={st ? 'fremst' : 'daufur'} />
    </group></group>
  )
}

export const SENUR_MD: Senulisti = {
  losunsero: { S: ({ st }) => <Losun st={st} m={SEROLOSUN} />, horn: { fra: [1, 0.9, 13.4], a: [0.7, 0.1, 0] } },
  vatn: { S: Vatn, horn: { fra: [1, 1, 13.4], a: [0.7, 0.2, 0] } },
  tafla: { S: Tafla, horn: { fra: [0.9, 0.6, 13], a: [0.6, 0, 0] } },
}
