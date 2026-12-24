/** Senur fyrir nikótín: hraðinn, viðtakarnir, bifhárin, lungnablöðrurnar og gómurinn. Allt mótað hér. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Bifhar } from './Bifhar'
import { Ferlar, skifa, useVaegi, type Ferilgerd, type Senulisti } from './Senur'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp, NIK = '#ffd24a', ACH = '#ff9d4a', NA = '#7ee0a0', DOP = '#ff9ad0'

/* ---------- Hraðinn: hve fljótt nikótínið nær hámarki í blóði ---------- */
const VARA = [{ n: 'Sígaretta', c: '#ff7a5c', T: 6 }, { n: 'Veip', c: '#7fd0ff', T: 8 }, { n: 'Púði', c: '#8fe08a', T: 42 }]
/** Einfaldaður ferill: hámark í T mínútum, svo dreifing út í vefi og um tveggja tíma helmingunartími. */
const magn = (t: number, T: number) => (t < T ? Math.sin((Math.PI / 2) * (t / T)) ** 1.2 : (T < 20 ? 0.5 * Math.exp(-(t - T) / 14) + 0.5 * Math.exp((-(t - T) * Math.LN2) / 120) : 0.12 * Math.exp(-(t - T) / 14) + 0.88 * Math.exp((-(t - T) * Math.LN2) / 120)))
const NIKF: Ferilgerd = { V: VARA, TX: 120, tikk: [0, 30, 60, 90, 120], titill: 'Nikótín í blóði', f: (t, k) => magn(t, VARA[k].T), hamark: (k) => VARA[k].T, merki: ['Hámark eftir nokkrar mínútur', 'Hámark örlítið seinna', 'Hámark eftir 22 til 65 mínútur'] }

/* ---------- Viðtakarnir á dópamínfrumunni ---------- */
const VID: P3[] = [[-2.7, 0, 0.55], [-0.9, 0, 0.7], [0.9, 0, 0.7], [2.7, 0, 0.55], [-1.8, 0, -0.75], [0, 0, -0.65], [1.8, 0, -0.75], [-3.5, 0, -0.55], [3.5, 0, -0.55], [-2.7, 0, -1.7], [0, 0, -1.9], [2.6, 0, -1.7]], FAIR = 7
const hv = (x: number, z: number) => 0.1 * Math.sin(x * 0.9 + 0.5) + 0.07 * Math.cos(z * 1.6 + x * 0.4) - 0.022 * x * x
function himnan() {
  const g = new THREE.BoxGeometry(9.6, 0.5, 5.2, 110, 4, 60), p = g.attributes.position
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + hv(p.getX(i), p.getZ(i)))
  g.computeVertexNormals(); return g
}
function Vidtakar({ st }: { st: number }) {
  const v = useVaegi(st), him = useVef({ a: '#7a4a9a', b: '#3f2558', tid: 1.8, hryf: 0.04 }), g = useMemo(himnan, []), W = () => [v.a.current, v.b.current, v.c.current]
  const til = (k: number) => (k < FAIR ? 1 : mjuk(0.15 + (k - FAIR) * 0.1, 0.55 + (k - FAIR) * 0.1, v.c.current))
  /** Hve opin göngin eru: stutt opnun við asetýlkólín, löng við nikótín en svo sofna þau. */
  const opin = (k: number, t: number) => {
    const [a, b] = W(), f = (t * 0.22 + k * 0.37) % 1, ach = mjuk(0.3, 0.36, f) * (1 - mjuk(0.42, 0.5, f)), q = (t * 0.075 + k * 0.05) % 1, nik = mjuk(0.05, 0.12, q) * (1 - mjuk(0.5, 0.62, q))
    return a * ach + b * nik
  }
  return (
    <group position={[0.7, 0.35, 0]} scale={0.95}>
      <mesh geometry={g} material={him} raycast={() => null} />
      {/* Hver viðtaki er hringur úr fimm einingum: tvær gerðir skiptast á. */}
      {[0, 1].map((teg) => <Agnir key={teg} n={VID.length * 5} litur={teg ? '#5f8ee0' : '#8fd0f0'} ljos={0.18} f={(i, t, o) => {
        const k = Math.floor(i / 5), j = i % 5; if ((j % 2 === 0) !== (teg === 0)) return false
        const s = til(k); if (s < 0.03) return false
        const p = VID[k], a = (j / 5) * Math.PI * 2 + 0.3, r = 0.27 + 0.09 * opin(k, t)
        o.position.set(p[0] + Math.cos(a) * r, hv(p[0], p[2]) + 0.28, p[2] + Math.sin(a) * r); o.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); o.scale.setScalar(s)
      }}><capsuleGeometry args={[0.17, 0.95, 8, 18]} /></Agnir>)}
      {/* Natríum streymir inn um opin göng. */}
      <Agnir n={VID.length * 12} litur={NA} ljos={0.75} r={0.075} f={(i, t, o) => {
        const k = i % VID.length, u = (slembi(i, 1) + t * 0.55) % 1, p = VID[k]; if (til(k) < 0.5 || slembi(i, 2) > opin(k, t)) return false
        const y0 = hv(p[0], p[2]), v0 = mjuk(0.25, 0, u); o.position.set(p[0] + (slembi(i, 3) - 0.5) * (0.1 + 1.1 * v0), y0 + lerp(1.9, -1.4, u), p[2] + (slembi(i, 4) - 0.5) * (0.1 + 0.8 * v0)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6))
      }} />
      {/* Asetýlkólín kemur og fer. */}
      <Agnir n={VID.length} litur={ACH} ljos={0.6} f={(i, t, o) => {
        const s = Math.max(v.a.current, 0.5 * v.c.current) * til(i); if (s < 0.05) return false
        const f = (t * 0.22 + i * 0.37) % 1, p = VID[i], inn = mjuk(0.05, 0.3, f), ut = mjuk(0.45, 0.8, f), y0 = hv(p[0], p[2]) + 0.72
        o.position.set(p[0] + 0.42 + lerp(1.1, 0, inn) - 0.9 * ut, y0 + lerp(1.9, 0, inn) + 1.7 * ut, p[2] + 0.3); o.rotation.set(t, i, 0); o.scale.setScalar(s * Math.min(1, f * 10, (0.85 - f) * 8 > 0 ? (0.85 - f) * 8 : 0))
      }}><icosahedronGeometry args={[0.13, 0]} /></Agnir>
      {/* Nikótín sest á viðtakana og situr. */}
      <Agnir n={VID.length} litur={NIK} ljos={0.7} f={(i, t, o) => {
        const s = v.b.current * til(i); if (s < 0.05) return false
        const p = VID[i]; o.position.set(p[0] + 0.42, hv(p[0], p[2]) + 0.72 + (1 - s) * 2, p[2] + 0.3); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(s)
      }}><octahedronGeometry args={[0.17, 1]} /></Agnir>
      <Agnir n={34} litur={NIK} ljos={0.6} f={(i, t, o) => { if (slembi(i, 8) > v.b.current) return false; o.position.set((slembi(i, 5) - 0.5) * 8 + 0.2 * Math.sin(t * 0.7 + i), 1.5 + slembi(i, 6) * 1.7 + 0.12 * Math.cos(t + i), (slembi(i, 7) - 0.5) * 2.6); o.rotation.set(t + i, i, 0) }}><octahedronGeometry args={[0.1, 1]} /></Agnir>
      {/* Dópamínboð sem fruman sendir áfram. */}
      <Agnir n={90} litur={DOP} ljos={0.8} r={0.085} f={(i, t, o) => {
        const w = W(); if (slembi(i, 11) > 0.35 * w[0] + w[1] + 0.1 * w[2]) return false
        const u = (slembi(i, 12) + t * 0.2) % 1; o.position.set((slembi(i, 13) - 0.5) * (2 + 5 * u), lerp(-1.25, -2.9, u), 1.2 + slembi(i, 14) * 0.8); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5))
      }} />
      <Merki position={[VID[3][0] + 0.3, 0.6, 0.55]} hlid={60} texti={st === 2 ? 'Fleiri viðtakar' : 'Nikótínviðtaki'} flokkur={st === 2 ? 'lina fremst' : 'lina'} />
      <Merki position={[-2.4, 2.5, 0.5]} texti={['Asetýlkólín', 'Nikótín', 'Nikótínið er farið'][st]} flokkur={st ? 'fremst' : 'daufur'} />
      <Merki position={[-2.7, -2.4, 1.3]} texti={['Hófleg dópamínboð', 'Mikið dópamín', 'Lítið dópamín og löngun'][st]} flokkur={st ? 'fremst' : 'daufur'} />
      <Merki position={[4, -0.75, 1.4]} texti="Dópamínfruma" flokkur="daufur" />
    </group>
  )
}

/* ---------- Lungnablöðrurnar ---------- */
const litlar = Array.from({ length: 34 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 34, r = Math.sqrt(1 - y * y), a = i * 2.39996; return { p: new THREE.Vector3(Math.cos(a) * r * 1.5, y * 1.45, Math.sin(a) * r * 1.35), r: 0.5 + 0.1 * slembi(i, 1) } })
const storar = [[-0.95, 0.55, 0.2, 1.15], [0.95, 0.35, 0.25, 1.25], [0.05, -0.95, 0.35, 1.1]].map(([x, y, z, r]) => ({ p: new THREE.Vector3(x, y, z), r }))
const HAERPIPA = [[-4.4, -2.5, 1.5], [-2.6, -2.3, 1.7], [-1.9, -0.8, 1.7], [-0.9, 0.35, 2], [0.3, -0.35, 2.15], [1.5, 0.5, 1.9], [2.2, -0.9, 1.7], [2.9, -2.2, 1.6], [4.5, -2.5, 1.4]].map((p) => new THREE.Vector3(...(p as P3)))
function Blodrur({ st }: { st: number }) {
  const v = useVaegi(st), gler = useGler('#ffb4a6', 1), T = useRef(0), litil = useRef<THREE.Group>(null), stor = useRef<THREE.Group>(null), k = useMemo(() => new THREE.CatmullRomCurve3(HAERPIPA, false, 'centripetal'), []), kg = useMemo(() => new THREE.TubeGeometry(k, 160, 0.33, 20), [k]), hg = useGler('#ff5a5a', 0.8), sk = useMemo(skifa, [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const c = v.c.current, a = 1 + 0.06 * Math.sin(T.current * 1.5) * (1 - 0.65 * c)
    if (litil.current) { litil.current.visible = c < 0.97; litil.current.children.forEach((x, i) => { const q = litlar[i], s = 1 - mjuk(slembi(i, 6) * 0.4, 0.55 + slembi(i, 6) * 0.4, c); x.visible = s > 0.02; x.position.copy(q.p).multiplyScalar(a); x.scale.setScalar(Math.max(0.01, q.r * a * s)) }) }
    if (stor.current) { stor.current.visible = c > 0.03; stor.current.children.forEach((x, i) => { const q = storar[i]; x.position.copy(q.p).multiplyScalar(a); x.scale.setScalar(Math.max(0.01, q.r * a * mjuk(0.15, 1, c))) }) }
  })
  /** Hvaða blóðkorn bera kolmónoxíð í stað súrefnis. */
  const co = (i: number) => slembi(i, 9) < 0.34 * v.b.current + 0.3 * v.c.current
  const korn = (i: number, t: number, o: THREE.Object3D) => { const u = (i / 24 + t * 0.045) % 1; k.getPoint(u, o.position); o.position.x += (slembi(i, 2) - 0.5) * 0.14; o.position.y += (slembi(i, 3) - 0.5) * 0.14; o.rotation.set(i + t * 0.5, i * 2, t * 0.3); return u }
  return (
    <group position={[0.7, 0.45, 0]} scale={0.95}>
      <mesh position={[-0.5, 3, -0.1]} rotation={[0, 0, 0.16]} material={gler} raycast={() => null}><cylinderGeometry args={[0.55, 0.42, 3, 32, 1, true]} /></mesh>
      <group ref={litil}>{litlar.map((_, i) => <mesh key={i} material={gler} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh>)}</group>
      <group ref={stor} visible={false}>{storar.map((_, i) => <mesh key={i} material={gler} raycast={() => null}><sphereGeometry args={[1, 44, 30]} /></mesh>)}</group>
      <mesh geometry={kg} material={hg} renderOrder={6} raycast={() => null} />
      <Agnir n={24} litur="#d8362f" ljos={0.15} f={(i, t, o) => { const u = korn(i, t, o); o.scale.setScalar(1.15 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={sk} attach="geometry" /></Agnir>
      {/* Súrefni eða kolmónoxíð á blóðrauðanum. */}
      <Agnir n={72} litur="#9fe0ff" ljos={0.8} r={0.06} f={(i, t, o) => { const c = i % 24; if (co(c)) return false; const u = korn(c, t, o); if (u < 0.28 + 0.06 * (i % 3)) return false; const a = Math.floor(i / 24) * 2.1 + t; o.position.x += Math.cos(a) * 0.2; o.position.y += Math.sin(a) * 0.2; o.position.z += 0.12; o.scale.setScalar(Math.min(1, (1 - u) * 14)) }} />
      <Agnir n={72} litur="#4a4a55" ljos={0.05} r={0.085} f={(i, t, o) => { const c = i % 24; if (!co(c)) return false; const u = korn(c, t, o); if (u < 0.28 + 0.06 * (i % 3)) return false; const a = Math.floor(i / 24) * 2.1 + t; o.position.x += Math.cos(a) * 0.2; o.position.y += Math.sin(a) * 0.2; o.position.z += 0.14; o.scale.setScalar(Math.min(1, (1 - u) * 14)) }} />
      {/* Loft í blöðrunum og súrefni á leið yfir í blóðið. */}
      <Agnir n={80} litur="#9fe0ff" ljos={0.8} r={0.055} f={(i, t, o) => {
        const u = (slembi(i, 30) + t * 0.12) % 1; if (slembi(i, 31) > 1 - 0.68 * v.c.current) return false
        const q = litlar[i % 34].p, e = k.getPoint(0.28 + 0.44 * slembi(i, 32)), n = mjuk(0, 0.5, u), b = mjuk(0.6, 1, u); o.position.set(lerp(lerp(-0.7, q.x * 0.7, n), e.x, b), lerp(lerp(3.6, q.y * 0.7, n), e.y, b), lerp(lerp(0, q.z * 0.7 + 0.3, n), e.z, b)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6))
      }} />
      <Merki position={[1.6, 1.5, 0.5]} hlid={70} texti={st === 2 ? 'Veggirnir eru horfnir' : 'Lungnablöðrur'} flokkur={st === 2 ? 'lina fremst' : 'lina'} />
      <Merki position={[3.2, -2.35, 1.7]} texti={st === 1 ? 'Kolmónoxíð situr á blóðrauðanum' : st === 2 ? 'Minna súrefni í blóðið' : 'Háræð'} flokkur={st ? 'fremst' : 'daufur'} />
      <Merki position={[-0.2, 2.9, 0.4]} hlid={-60} texti="Berklingur" flokkur="lina daufur" />
    </group>
  )
}

/* ---------- Gómurinn undir vörinni ---------- */
/** Þverskurður: vörin til vinstri, tönn og tannhold til hægri. Mótað frjálst eftir líffærafræði munnsins. */
const form = (p: [number, number][], d: number, b = 0.1) => {
  const s = new THREE.Shape(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(110).slice(0, -1).map((q) => new THREE.Vector2(q.x, q.y)))
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5 }).translate(0, 0, -d)
}
const VOR: [number, number][] = [[-0.75, 2.75], [-0.95, 1.9], [-1.55, 1.1], [-1.75, 0.1], [-1.5, -0.95], [-1.65, -1.75], [-2.4, -2.05], [-3.2, -1.6], [-3.45, -0.6], [-3.35, 0.8], [-3.5, 2.1], [-3.5, 3.5], [-1.9, 3.6]]
const GOM: [number, number][] = [[-0.75, 2.75], [-0.45, 1.9], [-0.35, 0.9], [-0.28, 0], [-0.1, -0.75], [0.25, -0.78], [0.5, 0.2], [0.5, 1.8], [0.4, 3.6], [-0.4, 3.6]]
const GOM2: [number, number][] = [[1.35, -0.7], [1.75, -0.6], [2.4, 0.4], [3.2, 1.5], [3.7, 2.6], [3.7, 3.6], [1.3, 3.6], [1.15, 1.8], [1.1, 0.3]]
const BEIN: [number, number][] = [[0.42, 0.55], [1.2, 0.5], [1.3, 1.8], [1.4, 3.6], [0.36, 3.6], [0.4, 1.8]]
const TONN: [number, number][] = [[0.05, -0.8], [-0.12, -1.6], [0.1, -2.6], [0.38, -3], [0.75, -2.5], [1.4, -1.5], [1.45, -0.85], [1.12, 0.3], [0.95, 1.6], [0.8, 2.6], [0.66, 1.6], [0.4, 0.2]]
const GOMAED: P3[][] = [[[-0.05, 3.5, 0.13], [-0.1, 2.5, 0.13], [0.05, 1.6, 0.13], [0, 0.7, 0.13], [0.1, -0.2, 0.13]], [[-2.4, 3.4, 0.13], [-2.35, 2.4, 0.13], [-2.15, 1.5, 0.13], [-2.4, 0.4, 0.13], [-2.2, -0.7, 0.13]], [[-2.15, 1.5, 0.13], [-1.95, 1, 0.13], [-2.05, 0.4, 0.13]], [[0.05, 1.6, 0.13], [-0.15, 1.2, 0.13], [-0.12, 0.6, 0.13]]]
const PUDI: P3 = [-0.93, 0.85, -0.75]
function Gomur({ st }: { st: number }) {
  const v = useVaegi(st), g = useMemo(() => ({ vor: form(VOR, 1.7), gom: form(GOM, 1.7, 0.07), gom2: form(GOM2, 1.7), bein: form(BEIN, 1.66, 0.04), tonn: form(TONN, 1.4, 0.12) }), []), k = useMemo(() => GOMAED.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')), [])
  const slim = useVef({ a: '#e58a86', b: '#b4504f', tid: 2, hryf: 0.03 }), holds = useRef<THREE.MeshPhysicalMaterial>(null), pudi = useRef<THREE.Group>(null), lit = useMemo(() => [new THREE.Color('#e8958c'), new THREE.Color('#d8605c')], [])
  const pg = useMemo(() => { const x = new THREE.BoxGeometry(0.62, 1.7, 1.5, 16, 40, 34), p = x.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 0.85, z = p.getZ(i) / 0.75, b = Math.sqrt(Math.max(0, 1 - y ** 4) * Math.max(0, 1 - z ** 4)), h = 1 - 0.12 * Math.abs(y * z) ** 3; p.setXYZ(i, p.getX(i) * (0.1 + 0.9 * b) + 0.015 * Math.sin(y * 9 + z * 5), p.getY(i) * h, p.getZ(i) * h) } x.computeVertexNormals(); return x }, [])
  useFrame(() => { const u = v.b.current; if (pudi.current) { pudi.current.visible = u > 0.03; pudi.current.position.set(PUDI[0] - 0.1 * (1 - u), PUDI[1] - 3.2 * (1 - mjuk(0, 1, u)), PUDI[2]) } holds.current?.color.copy(lit[0]).lerp(lit[1], 0.5 * v.b.current + v.c.current) })
  return (
    <group position={[0.75, 0.1, 0]} rotation={[0.04, 0.2, 0]} scale={0.8}>
      <mesh geometry={g.vor} material={slim} raycast={() => null} /><mesh geometry={g.gom2} material={slim} raycast={() => null} />
      <mesh geometry={g.gom} raycast={() => null}><meshPhysicalMaterial ref={holds} color="#e8958c" roughness={0.4} clearcoat={0.7} clearcoatRoughness={0.3} envMapIntensity={0.4} /></mesh>
      <mesh geometry={g.bein} raycast={() => null}><meshPhysicalMaterial color="#e6d3ae" roughness={0.8} /></mesh>
      <mesh geometry={g.tonn} position={[0, 0, 0.02]} raycast={() => null}><meshPhysicalMaterial color="#f6f1e2" roughness={0.22} clearcoat={0.9} envMapIntensity={0.5} /></mesh>
      {k.map((c, i) => <mesh key={i} raycast={() => null}><tubeGeometry args={[c, 60, i < 2 ? 0.075 : 0.045, 10]} /><meshPhysicalMaterial color="#cf2f35" emissive="#8a1218" emissiveIntensity={0.3} roughness={0.35} clearcoat={0.6} /></mesh>)}
      <group ref={pudi} visible={false}><mesh geometry={pg} raycast={() => null}><meshPhysicalMaterial color="#f7f5f2" roughness={0.85} sheen={1} sheenColor="#ffffff" /></mesh></group>
      {/* Nikótín síast úr púðanum, í gegnum slímhúðina og upp með blóðinu. */}
      <Agnir n={150} litur={NIK} ljos={0.75} r={0.055} f={(i, t, o) => {
        if (slembi(i, 1) > v.b.current) return false
        const u = (slembi(i, 2) + t * 0.09) % 1, a = i % 3 === 0 ? 1 : 0, w = 0.72 - 0.6 * mjuk(0.45, 1, u), e = k[a].getPoint(Math.max(0, w - 0.12 * slembi(i, 3))), n = mjuk(0, 0.45, u)
        o.position.set(lerp(PUDI[0] + (slembi(i, 4) - 0.5) * 0.4, e.x, n), lerp(PUDI[1] + (slembi(i, 5) - 0.5) * 1.5, e.y, n), lerp(0.1, e.z + 0.08, n)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 8))
      }} />
      {/* Hvítleitar, hrukkóttar breytingar þar sem púðinn liggur. */}
      <Agnir n={320} litur="#ecdcd2" ljos={0.03} f={(i, _t, o) => {
        const s = mjuk(slembi(i, 14) * 0.4, 0.6 + slembi(i, 14) * 0.4, v.c.current), a = slembi(i, 11), vor = i % 2 === 0; if (s < 0.03) return false
        const y = lerp(0.05, 1.75, a), x = vor ? -1.72 + 0.62 * mjuk(0.6, 2.1, y) + 0.1 : -0.42 - 0.07 * mjuk(0.6, 1.9, y); o.position.set(x + (slembi(i, 16) - 0.5) * 0.05, y, 0.12 - slembi(i, 12) * 1.7); o.rotation.set(slembi(i, 13) * 0.5, 0, (vor ? -0.35 : 0.08) + 0.25 * Math.sin(i)); o.scale.set(s * 0.3, s * (0.55 + 0.4 * slembi(i, 15)), s * (2 + 2 * slembi(i, 17)))
      }}><sphereGeometry args={[0.12, 14, 10]} /></Agnir>
      <Merki position={[-2.9, 0.2, 0.1]} hlid={-30} texti="Vör" flokkur="lina daufur" /><Merki position={[0.7, -2, 0.1]} hlid={90} texti="Tönn" flokkur="lina daufur" />
      <Merki position={[0.05, 1.1, 0.15]} hlid={150} texti={st === 2 ? 'Aumt tannhold' : 'Tannhold með æðum'} flokkur="lina" />
      {st === 1 && <Merki position={[PUDI[0], PUDI[1] - 0.7, 0.1]} hlid={-130} texti="Púði" flokkur="lina fremst" />}
      {st === 2 && <Merki position={[-1.5, 0.7, 0.12]} hlid={-130} texti="Hvít slímhúð" flokkur="lina fremst" />}
    </group>
  )
}

export const SENUR_NIK: Senulisti = {
  hradi: { S: ({ st }) => <Ferlar st={st} g={NIKF} />, horn: { fra: [1.4, 1.4, 14.5], a: [0.5, -0.1, 0] } },
  vidtakar: { S: Vidtakar, horn: { fra: [1.2, 3.6, 14.2], a: [0.5, -0.1, 0] } },
  bifharSig: { S: ({ st }) => <Bifhar st={st} teg="sig" />, horn: { fra: [1, 2, 14], a: [0.5, 0.3, 0] } },
  bifharVeip: { S: ({ st }) => <Bifhar st={st} teg="veip" />, horn: { fra: [1, 2, 14], a: [0.5, 0.3, 0] } },
  blodrur: { S: Blodrur, horn: { fra: [1, 0.8, 14], a: [0.5, 0.1, 0] } },
  gomur: { S: Gomur, horn: { fra: [0.9, 0.5, 13.6], a: [0.6, 0.1, 0] } },
}
