/** Senur kannabis: bremsan á taugamótunum, hraðinn, bifhárin og fitan. Allt er eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Bifhar } from './Bifhar'
import { Ferlar, skifa, useMjor, useVaegi, type Ferilgerd, type Senulisti } from './Senur'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp, THC = '#a6e05a', EIGID = '#5fd0ff', BOD = '#ff9ad0'

/* ---------- Bremsan: endókannabínóíð fara öfuga leið og dempa boðin ---------- */
const rennt = (p: [number, number][], dypt: number) => { const g = new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(90), 72); g.scale(1, 1, dypt); g.computeVertexNormals(); return g }
const VID: P3[] = [[-2.3, 0.05, 0.75], [-1.65, -0.35, 0.95], [-0.95, -0.55, 1.05], [0.95, -0.55, 1.05], [1.65, -0.35, 0.95], [2.3, 0.05, 0.75], [-2.55, 0.7, 0.5], [2.55, 0.7, 0.5]], HVERFA = [1, 7]
const BLODRUR = Array.from({ length: 12 }, (_, i) => { const a = i * 2.4, r = 0.4 + 0.35 * Math.sqrt(i); return [Math.cos(a) * r * 1.2, 1 + Math.sin(a) * r * 0.65, (slembi(i, 3) - 0.5) * 0.9] as P3 })
function Bremsan({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), W = () => [v.a.current, v.b.current, v.c.current], him = useGler('#9f8cf0', 0.6), kul = useGler('#ffc0e2', 0.5), klukka = useRef(0), nedra = useVef({ a: '#4a5fa8', b: '#26305e', tid: 1.7, hryf: 0.05 })
  const efri = useMemo(() => rennt([[0.001, -0.6], [0.9, -0.58], [1.8, -0.35], [2.6, 0.2], [2.8, 0.9], [2.4, 1.65], [1.5, 2.25], [0.75, 2.75], [0.5, 3.4], [0.46, 5]], 0.6), [])
  const nedri = useMemo(() => rennt([[0.42, -5], [0.45, -3.7], [0.9, -3.1], [2, -2.85], [2.5, -2.45], [2.2, -2.1], [1.2, -1.98], [0.001, -1.95]], 0.62), [])
  useFrame((_, dt) => { klukka.current = (klukka.current + Math.min(dt, 0.05) * 0.2) % 1 })
  const til = (k: number) => (HVERFA.includes(k) ? 1 - mjuk(0.2, 0.9, v.c.current) : 1)
  return (
    <group position={[mjor ? 0.4 : 0.8, mjor ? 1.1 : 0.35, 0]} scale={mjor ? 0.52 : 0.86}>
      <mesh geometry={efri} material={him} renderOrder={5} raycast={() => null} />
      <mesh geometry={nedri} material={nedra} raycast={() => null} />
      {BLODRUR.map((b, i) => <mesh key={i} position={b} material={kul} renderOrder={4} raycast={() => null}><sphereGeometry args={[0.3, 28, 20]} /></mesh>)}
      <Agnir n={BLODRUR.length * 8} litur={BOD} ljos={0.3} r={0.06} f={(i, t, o) => { const b = BLODRUR[Math.floor(i / 8)], a = Math.acos(1 - 2 * slembi(i, 5)), c = slembi(i, 6) * 6.283 + t * 0.2; o.position.set(b[0] + 0.18 * Math.sin(a) * Math.cos(c), b[1] + 0.18 * Math.cos(a), b[2] + 0.18 * Math.sin(a) * Math.sin(c)) }} />
      {/* CB1-viðtakar, sjö þræðir hver. */}
      <Agnir n={VID.length * 7} litur="#b79cff" ljos={0.2} f={(i, _t, o) => { const k = Math.floor(i / 7), j = i % 7, q = til(k), p = VID[k], a = (j / 6) * 6.283, r = j === 6 ? 0 : 0.17; if (q < 0.03) return false; o.position.set(p[0] + Math.cos(a) * r, p[1], p[2] + Math.sin(a) * r); o.rotation.set(0.1 * Math.sin(a), 0, -0.1 * Math.cos(a)); o.scale.setScalar(q) }}><capsuleGeometry args={[0.075, 0.5, 8, 12]} /></Agnir>
      {/* Boðefnið: gusa niður í hverri umferð. */}
      <Agnir n={150} litur={BOD} ljos={0.6} r={0.075} f={(i, _t, o) => { const w = W(); if (slembi(i, 9) > w[0] + 0.2 * w[1] + 0.65 * w[2]) return false; const u = (klukka.current - 0.1 * slembi(i, 10)) / 0.42; if (u < 0 || u > 1) return false; const x = (slembi(i, 11) - 0.5) * 3; o.position.set(x * (0.8 + 0.4 * u), lerp(-0.62, -1.85, mjuk(0, 0.7, u)), 0.45 + slembi(i, 12) * 0.75); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
      {/* Eigið efni líkamans berst upp að viðtökunum og hemur næstu gusu. */}
      <Agnir n={64} litur={EIGID} ljos={0.6} r={0.085} f={(i, _t, o) => { const w = W(); if (slembi(i, 13) > w[0] + 0.25 * w[1] + 0.6 * w[2]) return false; const k = i % VID.length; if (til(k) < 0.5) return false; const u = (klukka.current - 0.36 - 0.1 * slembi(i, 14)) / 0.5; if (u < 0 || u > 1) return false; const p = VID[k], x0 = (slembi(i, 15) - 0.5) * 3, s = mjuk(0, 0.75, u); o.position.set(lerp(x0, p[0] + 0.3 * (slembi(i, 16) - 0.5), s), lerp(-1.9, p[1] - 0.34, s), lerp(0.7, p[2] + 0.15, s)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
      {/* THC situr á viðtökunum og fleira er á sveimi. */}
      <Agnir n={VID.length} litur={THC} ljos={0.6} f={(i, t, o) => { const m = Math.max(v.b.current, v.c.current) * til(i), p = VID[i]; if (m < 0.03) return false; o.position.set(p[0], p[1] - 0.36 - (1 - m) * 0.7, p[2] + 0.16); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(m) }}><octahedronGeometry args={[0.19, 0]} /></Agnir>
      <Agnir n={34} litur={THC} ljos={0.5} f={(i, t, o) => { if (slembi(i, 17) > v.b.current + 0.7 * v.c.current) return false; o.position.set((slembi(i, 18) - 0.5) * 6.4 + 0.15 * Math.sin(t * 0.8 + i), lerp(-1.75, -0.8, slembi(i, 19)) + 0.1 * Math.cos(t + i), 0.4 + slembi(i, 20)); o.rotation.set(t + i, i, 0) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
      <Merki position={[2.55, 0.75, 0.7]} hlid={mjor ? 0 : 60} texti={['CB1-viðtaki', 'THC heldur bremsunni inni', 'Færri viðtakar'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[-1.3, 1.6, 0.6]} hlid={mjor ? -10 : -80} texti="Blöðrur með boðefni" flokkur="lina daufur" />
      <Merki position={[-1.5, -1.5, 1]} hlid={mjor ? -10 : -80} texti={['Hemillinn fer öfuga leið', 'Fá boð komast yfir', 'Hemillinn virkar verr'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[1.9, -2.5, 0.9]} hlid={mjor ? 0 : 80} texti="Næsta taugafruma" flokkur="lina daufur" />
    </group>
  )
}

/* ---------- Hraðinn: reykt og borðað ---------- */
const KANF: Ferilgerd = {
  V: [{ n: 'Reykt', c: '#a6e05a' }, { n: 'Borðað', c: '#ffb057' }], TX: 480, tikk: [0, 120, 240, 360, 480], titill: 'Styrkur vímunnar', eining: (t) => `${t / 60} klst.`,
  f: (t, k) => (k ? (t < 30 ? 0.04 * (t / 30) : t < 150 ? 0.04 + 0.86 * mjuk(30, 150, t) : 0.9 * Math.exp(-(((t - 150) / 270) ** 1.6))) : t < 12 ? Math.sin((Math.PI / 2) * (t / 12)) : Math.exp(-(((t - 12) / 95) ** 1.2))),
  hamark: (k) => (k ? 150 : 12), merki: ['Hámark eftir nokkrar mínútur', 'Hámark eftir 1,5 til 3 tíma'],
}

/* ---------- Fitan: THC geymist og lekur hægt út ---------- */
const FITA: [number, number, number, number][] = [[-2.9, 1.15, -0.1, 1.02], [-1, 1.55, 0.1, 1.08], [0.95, 1.3, -0.1, 1], [2.85, 1.45, 0, 1.1], [-2, -0.35, 0.35, 0.95], [-0.05, -0.2, 0.45, 0.98], [1.95, -0.4, 0.35, 1.02], [-3.75, -0.4, -0.3, 0.85], [3.75, -0.3, -0.3, 0.85]]
const AED = new THREE.CatmullRomCurve3(([[-5, -2.3, 0.3], [-2.6, -1.95, 0.5], [0, -2.25, 0.55], [2.6, -1.95, 0.5], [5, -2.3, 0.3]] as P3[]).map((p) => new THREE.Vector3(...p)))
function fitufruma(k: number) {
  const g = new THREE.SphereGeometry(1, 64, 48), p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = 1 + 0.035 * Math.sin(x * 3 + k) * Math.cos(y * 3 + k * 2) + 0.025 * Math.sin(z * 4 + k); p.setXYZ(i, x * r, y * r, z * r) }
  g.computeVertexNormals(); return g
}
function Fitan({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), W = () => [v.a.current, v.b.current, v.c.current], gler = useGler('#ffd98a', 0.85), g = useMemo(() => FITA.map((_, k) => fitufruma(k)), []), sk = useMemo(skifa, []), aed = useMemo(() => new THREE.TubeGeometry(AED, 140, 0.62, 32), []), q = useMemo(() => new THREE.Vector3(), [])
  const inni = (i: number, k: number, t: number, o: THREE.Vector3) => { const [x, y, z, R] = FITA[k], a = slembi(i, 1) * 6.283 + 0.05 * t, r = 0.72 * R * Math.sqrt(slembi(i, 2)); return o.set(x + Math.cos(a) * r, y + Math.sin(a) * r, z + 0.35 * R * slembi(i, 3)) }
  return (
    <group position={[mjor ? 0.5 : 0.85, mjor ? 1 : 0.35, 0]} rotation={[0.06, -0.14, 0]} scale={mjor ? 0.5 : 0.86}>
      {FITA.map(([x, y, z, R], k) => <group key={k} position={[x, y, z]} scale={R}>
        <mesh geometry={g[k]} material={gler} renderOrder={4} raycast={() => null} />
        <mesh scale={0.88} renderOrder={2} raycast={() => null}><sphereGeometry args={[1, 40, 30]} /><meshPhysicalMaterial color="#d99a35" roughness={0.45} clearcoat={0.4} envMapIntensity={0.3} transparent opacity={0.34} depthWrite={false} /></mesh>
        <mesh position={[0.86 * Math.cos(k * 1.9), 0.86 * Math.sin(k * 1.9), 0.3]} rotation={[0, 0, k * 1.9]} scale={[0.09, 0.22, 0.2]} raycast={() => null}><sphereGeometry args={[1, 24, 18]} /><meshPhysicalMaterial color="#7a4a9a" roughness={0.5} /></mesh>
      </group>)}
      <mesh geometry={aed} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color="#d8403a" roughness={0.45} clearcoat={0.4} envMapIntensity={0.35} transparent opacity={0.42} depthWrite={false} /></mesh>
      <Agnir n={46} litur="#d8362f" ljos={0.12} f={(i, t, o) => { AED.getPointAt((slembi(i, 4) + t * 0.05) % 1, o.position); o.position.y += (slembi(i, 5) - 0.5) * 0.7; o.position.z += (slembi(i, 6) - 0.5) * 0.6; o.rotation.set(t * 0.5 + i, i, i * 2) }}><primitive object={sk} attach="geometry" /></Agnir>
      {/* THC í blóðinu, í fitunni og á leiðinni á milli. */}
      <Agnir n={90} litur={THC} ljos={0.6} r={0.085} f={(i, t, o) => { const w = W(); if (slembi(i, 7) > w[0] + 0.16 * w[1] + 0.06 * w[2]) return false; AED.getPointAt((slembi(i, 8) + t * 0.05) % 1, o.position); o.position.y += (slembi(i, 9) - 0.5) * 0.75; o.position.z += 0.2 + slembi(i, 10) * 0.3 }} />
      <Agnir n={180} litur={THC} ljos={0.45} r={0.085} f={(i, t, o) => { const w = W(); if (slembi(i, 11) > 0.18 * w[0] + w[1] + 0.35 * w[2]) return false; inni(i, i % FITA.length, t, o.position) }} />
      <Agnir n={70} litur={THC} ljos={0.6} r={0.08} f={(i, t, o) => { const w = W(), ut = w[1] + w[2] > w[0]; if (slembi(i, 12) > w[0] + 0.3 * w[1] + 0.12 * w[2]) return false; const u = (slembi(i, 13) + t * (ut ? 0.06 : 0.16)) % 1, s = ut ? 1 - u : u, k = 4 + (i % 3); inni(i, k, 0, q); AED.getPointAt(Math.min(0.95, Math.max(0.05, (q.x + 5) / 10)), o.position); o.position.z += 0.4; o.position.lerp(q, mjuk(0, 1, s)); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
      <Merki position={[2.85, 1.7, 1]} hlid={mjor ? 0 : 80} texti={['Fitufruma', 'THC safnast fyrir', 'Birgðirnar minnka'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[2.1, -2.1, 1]} hlid={mjor ? 0 : 90} texti={['Mikið THC í blóði', 'Lítið THC í blóði', 'THC lekur enn út'][st]} flokkur={st === 1 ? 'lina' : 'lina fremst'} />
    </group>
  )
}

export const SENUR_KAN: Senulisti = {
  bremsan: { S: Bremsan, horn: { fra: [1, 0.7, 13.4], a: [0.7, 0, 0] } },
  hradikan: { S: ({ st }) => <Ferlar st={st} g={KANF} />, horn: { fra: [1.4, 1.4, 14.5], a: [0.5, -0.1, 0] } },
  bifharKan: { S: ({ st }) => <Bifhar st={st} teg="kan" />, horn: { fra: [1, 2, 14], a: [0.5, 0.3, 0] } },
  fitan: { S: Fitan, horn: { fra: [1, 0.8, 13.6], a: [0.7, 0, 0] } },
}
