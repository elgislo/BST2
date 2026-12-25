import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'

const S = THREE.MathUtils.smoothstep, UPP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3()
/** Leggur sívalning af lengdinni 1 á milli tveggja punkta. */
const milli = (o: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) => { o.position.copy(a).add(b).multiplyScalar(0.5); const d = b.clone().sub(a), l = d.length(); o.quaternion.setFromUnitVectors(UPP, d.divideScalar(l || 1)); o.scale.set(1, l, 1) }

/* ---------- Vafningurinn ---------- */
const NV = 96
const vafn = (i: number, s: number, m: number, t: number, r: number, o: THREE.Vector3) => {
  const u = i / (NV - 1), b = m * Math.exp(-(((u - 0.52) / 0.075) ** 2)), a = u * Math.PI * 6.4 + (s * Math.PI * 2) / 3 + t * 0.35 + b * 0.5 * (s - 1), R = r + b * (0.34 + 0.2 * slembi(s, 3))
  return o.set((u - 0.5) * 6.5, Math.cos(a) * R + 0.25 * m * Math.exp(-(((u - 0.52) / 0.2) ** 2)), Math.sin(a) * R)
}
/** Þrjár keðjur vefjast saman. Glýsín snýr inn. v = 1: ein stærri amínósýra kemst ekki fyrir. */
export function Vafningur({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 1.4), litir = useMemo(() => ['#c87a58', '#a85a44', '#d89a78'].map((c) => new THREE.Color(c)), [])
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.45 : 0.98} rotation={[0.2, 0.12, 0]}>
    <Agnir n={NV * 3} litur="#fff" r={0.19} lita={(i, c) => { c.copy(litir[i % 3]) }} f={(i, t, o) => { vafn(Math.floor(i / 3), i % 3, k.current, t, 0.52, o.position) }} />
    <Agnir n={NV} litur="#ffd76a" ljos={0.25} r={0.12} f={(i, t, o) => { const s = i % 3; if (i % 3 !== 0) return false; vafn(i, (i / 3) % 3 | 0, k.current, t, 0.27, o.position); if (k.current > 0.4 && Math.abs(i - 50) < 3) return false; o.scale.setScalar(s ? 0 : 1) }} />
    <Agnir n={1} litur="#ff5a6a" ljos={0.35} r={0.3} f={(_, t, o) => { const m = k.current; if (m < 0.05) return false; vafn(50, 1, m, t, 0.1, o.position); o.scale.setScalar(m * (1 + 0.06 * Math.sin(t * 4))) }} />
    {v === 1 && <Merki position={[0.2, 2.05, 0]} texti="Of stór amínósýra" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.1, 0]} texti={v ? 'Vafningurinn bungar út' : 'Þéttur og jafn vafningur'} flokkur="fremst" />
  </group>
}

/* ---------- Kaðlarnir ---------- */
const NS = 9, STAD = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos((i * Math.PI) / 3) * 0.52, Math.sin((i * Math.PI) / 3) * 0.52]), ...Array.from({ length: 12 }, (_, i) => [Math.cos((i * Math.PI) / 6 + 0.26) * 1.03, Math.sin((i * Math.PI) / 6 + 0.26) * 1.03])], NR = STAD.length
/** Knippi af kollageni sem togað er í. v = 1: krosstengin vantar. 2: færri og misjafnir vafningar. */
export function Kadlar({ v }: Senueigindi) {
  const sima = useSima(), laus = useMjukt(v === 1 ? 1 : 0, 1.4), fatt = useMjukt(v === 2 ? 1 : 0, 1.4)
  const stada = (r: number, s: number, t: number, o: THREE.Vector3) => {
    const l = laus.current, f = fatt.current, tog = 0.5 + 0.5 * Math.sin(t * 1.5), u = s - (NS - 1) / 2, renna = l * tog * 0.55 * (r % 2 ? 1 : -1) * (0.5 + 0.5 * slembi(r, 4)), th = 1 + 0.03 * tog + 0.1 * tog * Math.max(l, f)
    const vidd = 1 + 0.28 * l + 0.12 * f - 0.05 * tog
    return o.set((u + (r % 3) * 0.33 - 0.33) * 0.72 * th + renna, STAD[r][0] * vidd + f * 0.2 * (slembi(r, 5) - 0.5), STAD[r][1] * vidd + f * 0.2 * (slembi(r, 6) - 0.5))
  }
  const horfinn = (r: number) => fatt.current > 0.5 && slembi(r, 7) < 0.38
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.45 : 0.98} rotation={[0.35, 0.28, 0]}>
    <Agnir n={NR * NS} litur="#b8694a" ljos={0.02} f={(i, t, o) => { const r = Math.floor(i / NS); if (horfinn(r)) return false; stada(r, i % NS, t, o.position); o.rotation.z = Math.PI / 2; const d = 1 + fatt.current * (slembi(r, 8) - 0.35) * 1.3; o.scale.set(d, 1, d) }}><capsuleGeometry args={[0.155, 0.46, 8, 18]} /></Agnir>
    <Agnir n={NR * 5} litur="#7ad8b0" ljos={0.25} f={(i, t, o) => {
      const r = Math.floor(i / 5), h = 1 - laus.current; if (h < 0.04 || r === 0 || horfinn(r)) return false
      const til = r <= 6 ? 0 : 1 + (Math.floor((r - 7) / 2) % 6); if (horfinn(til)) return false; const s = (i % 5) + 2
      stada(r, s, t, A); stada(til, s, t, B); milli(o, A, B); o.scale.x = o.scale.z = h
    }}><cylinderGeometry args={[0.06, 0.06, 1, 10]} /></Agnir>
    <Merki key={v} position={[0, -2.35, 0]} texti={['Kaðallinn heldur', 'Vafningarnir renna til', 'Færri og misjafnir'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Liðurinn ---------- */
const BEIN = new THREE.LatheGeometry(new THREE.CatmullRomCurve3([[0.01, 0], [0.42, 0.05], [0.62, 0.3], [0.52, 0.62], [0.32, 1], [0.27, 1.8], [0.3, 2.5], [0.42, 2.8], [0.3, 3], [0.01, 3.05]].map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(60).map((q) => new THREE.Vector2(Math.max(0.001, q.x), q.y)), 40)
/** Tvö bein og liðbönd á milli. Boginn sýnir hve langt liðurinn kemst aftur. */
export function Lidurinn({ v }: Senueigindi) {
  const sima = useSima(), slak = useMjukt(v ? 1 : 0, 1.3), ur = useMjukt(v === 2 ? 1 : 0, 1.3), bein = useRef<THREE.Group>(null), T = useRef(0), q = useRef({ a: 0, d: 0 })
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const s = Math.sin(T.current * 1.5), aftur = 0.16 + 0.95 * slak.current
    q.current.a = s > 0 ? s * aftur : s * 0.75; q.current.d = ur.current * S(s, 0.35, 0.95)
    if (bein.current) { bein.current.rotation.z = q.current.a; bein.current.position.set(0.05 - 0.4 * q.current.d, -0.85 * q.current.d, 0) }
  })
  return <group position={sima ? [0.1, 0.95, 0] : [1.05, -0.15, 0]} scale={sima ? 0.46 : 0.98}>
    <mesh geometry={BEIN} rotation={[0, 0, Math.PI / 2]} position={[-0.08, 0, 0]} raycast={() => null}><meshPhysicalMaterial color="#d8c8a8" roughness={0.65} clearcoat={0.15} envMapIntensity={0.3} /></mesh>
    <group ref={bein}><mesh geometry={BEIN} rotation={[0, 0, -Math.PI / 2]} position={[0.08, 0, 0]} raycast={() => null}><meshPhysicalMaterial color="#d8c8a8" roughness={0.65} clearcoat={0.15} envMapIntensity={0.3} /></mesh></group>
    {/* Liðböndin: þræðir ofan, neðan og á hliðunum, hver í tveimur bútum svo þau leggist utan um liðinn */}
    <Agnir n={56} litur="#c87a5a" ljos={0.05} f={(i, t, o) => {
      const j = i >> 1, a = (j / 28) * Math.PI * 2, y = Math.cos(a) * 0.56, z = Math.sin(a) * 0.56, { a: h, d } = q.current, c = Math.cos(h), s = Math.sin(h), sl = slak.current
      A.set(-0.85, y * 0.85, z * 0.85); B.set(0.05 - 0.4 * d + 0.85 * c - y * 0.85 * s, -0.85 * d + 0.85 * s + y * 0.85 * c, z * 0.85)
      const m = A.clone().add(B).multiplyScalar(0.5), n = Math.hypot(m.y, m.z) || 1, ut = 0.78 + 0.1 * sl * (1 + 0.25 * Math.sin(t * 2 + j)) + (y < 0 ? 0.55 * Math.max(0, s) * (-y / 0.56) : 0); m.y += (y / 0.56) * Math.max(0, ut - n) * 0.9; m.z += (z / 0.56) * Math.max(0, ut - Math.abs(m.z)) * 0.6
      milli(o, i % 2 ? A : m, i % 2 ? m : B); const g = 1 - 0.35 * sl; o.scale.x = g; o.scale.z = g
    }}><cylinderGeometry args={[0.075, 0.075, 1, 10]} /></Agnir>
    {/* Boginn */}
    <Agnir n={40} litur="#ffd76a" ljos={0.3} r={0.05} f={(i, _t, o) => { const a = (i / 39) * 1.15, mork = 0.16 + 0.95 * slak.current; if (a > mork) return false; o.position.set(Math.cos(a) * 3.35, Math.sin(a) * 3.35, 0) }} />
    <Merki key={v} position={[0, -2.45, 0]} texti={['Liðböndin stoppa hreyfinguna', 'Liðurinn fer of langt aftur', 'Beinið rennur úr sæti'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Húðin ---------- */
const GX = 84, GY = 56
/** Húðbútur sem lyft er með fingurgómum. v = 2: breitt og þunnt ör. */
export function Hudin({ v }: Senueigindi) {
  const sima = useSima(), h = useMjukt([0.42, 2.1, 0][v], 1.4), or = useMjukt(v === 2 ? 1 : 0, 1.1), T = useRef(0), klo = useRef<THREE.Group>(null)
  const G = useMemo(() => { const g = new THREE.PlaneGeometry(6, 4, GX, GY); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array((GX + 1) * (GY + 1) * 3), 3)); return g }, [])
  const hud = useMemo(() => new THREE.Color('#c98a70'), []), orid = useMemo(() => new THREE.Color('#e8c4c8'), []), bot = useMemo(() => new THREE.Color('#8a4450'), []), c = useMemo(() => new THREE.Color(), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const tog = S(Math.sin(T.current * 1.4), -0.5, 0.9), top = h.current * tog, p = G.attributes.position as THREE.BufferAttribute, l = G.attributes.color as THREE.BufferAttribute, m = or.current
    for (let i = 0; i < p.count; i++) {
      const x = (i % (GX + 1)) / GX * 6 - 3, y = 2 - Math.floor(i / (GX + 1)) / GY * 4, r = Math.hypot(x, y * 1.5)
      const breidd = 0.42 * Math.sqrt(Math.max(0, 1 - (x / 2.1) ** 2)), inni = m * S(breidd + 0.07 - Math.abs(y), 0, 0.12) * (breidd > 0 ? 1 : 0)
      const z = top * (0.72 * Math.exp(-((r / 0.62) ** 2)) + 0.28 * Math.exp(-((r / 1.7) ** 2))) - inni * (0.17 - 0.035 * Math.sin(x * 16 + Math.sin(y * 9)))
      p.setZ(i, z + 0.012 * Math.sin(x * 9 + y * 4) * Math.sin(y * 11)); c.copy(hud).lerp(bot, m * 0.4 * S(0.16 - Math.abs(Math.abs(y) - breidd), 0, 0.16) * (breidd > 0 ? 1 : 0)).lerp(orid, inni * 0.85); l.setXYZ(i, c.r, c.g, c.b)
    }
    p.needsUpdate = true; l.needsUpdate = true; G.computeVertexNormals()
    if (klo.current) { klo.current.visible = m < 0.5; klo.current.position.z = top + 0.02 }
  })
  return <group position={sima ? [0.1, 0.75, 0] : [1.05, -0.55, 0]} scale={sima ? 0.47 : 0.98}>
    <group rotation={[-1.02, 0, 0]}>
      <mesh geometry={G} raycast={() => null}><meshPhysicalMaterial vertexColors side={THREE.DoubleSide} roughness={0.7} clearcoat={0.12} envMapIntensity={0.3} /></mesh>
      <mesh position={[0, 0, -0.42]} raycast={() => null}><boxGeometry args={[6, 4, 0.36]} /><meshPhysicalMaterial color="#8a4a48" roughness={0.75} envMapIntensity={0.25} /></mesh>
      <group ref={klo}>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.27, 0, 0.34]} rotation={[Math.PI / 2, 0, s * -0.42]} raycast={() => null}><capsuleGeometry args={[0.17, 0.75, 10, 24]} /><meshPhysicalMaterial color="#9a78c8" roughness={0.6} clearcoat={0.2} envMapIntensity={0.3} /></mesh>)}</group>
    </group>
    <Merki key={v} position={[0, sima ? -2 : -2.05, 0]} texti={['Lyftist lítið', 'Teygist langt og sprettur til baka', 'Breitt og þunnt ör'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Æðin ---------- */
const NU = 110, NH = 40, LENGD = 6.6
/** Meðalstór slagæð með hringjum úr kollageni. v = 1: veggurinn gefur sig á einum stað. */
export function Aedin({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 0.9), T = useRef(0)
  const G = useMemo(() => { const g = new THREE.BufferGeometry(), ix: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NU + 1) * (NH + 1) * 3), 3)); for (let i = 0; i < NU; i++) for (let j = 0; j < NH; j++) { const a = i * (NH + 1) + j, b = a + NH + 1; ix.push(a, b, a + 1, b, b + 1, a + 1) } g.setIndex(ix); return g }, [])
  const slag = (x: number) => 1 + 0.05 * Math.max(0, Math.sin(T.current * 4.2 - x * 0.9)), bunga = (x: number, a: number) => k.current * 0.95 * Math.exp(-(((x - 0.5) / 0.62) ** 2)) * S(Math.cos(a), -0.1, 1)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const p = G.attributes.position as THREE.BufferAttribute
    for (let i = 0; i <= NU; i++) { const x = (i / NU - 0.5) * LENGD; for (let j = 0; j <= NH; j++) { const a = (j / NH) * Math.PI * 2, r = 0.78 * slag(x) + bunga(x, a); p.setXYZ(i * (NH + 1) + j, x, Math.cos(a) * r, Math.sin(a) * r) } }
    p.needsUpdate = true; G.computeVertexNormals()
  })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0, 0]} scale={sima ? 0.45 : 0.98} rotation={[0.12, 0.2, 0]}>
    <mesh geometry={G} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color="#c85a52" transparent opacity={0.42} side={THREE.DoubleSide} depthWrite={false} roughness={0.55} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    <Agnir n={22 * 44} litur="#d8946c" ljos={0.05} r={0.075} f={(i, _t, o) => {
      const h = Math.floor(i / 44), a = ((i % 44) / 44) * Math.PI * 2, x = (h / 21 - 0.5) * 6.1, m = k.current
      if (m > 0.3 && (slembi(h, 3) < 0.4 * m || (Math.abs(x - 0.5) < 0.62 && Math.cos(a) > 0.35))) return false
      const r = 0.84 * slag(x) + bunga(x, a); o.position.set(x, Math.cos(a) * r, Math.sin(a) * r); o.scale.setScalar(1 - 0.45 * m)
    }} />
    <Agnir n={110} litur="#e0383c" ljos={0.12} r={0.1} f={(i, t, o) => {
      const u = (slembi(i, 1) + t * 0.13) % 1, a = i * 2.4, r = 0.6 * Math.sqrt(slembi(i, 2)), m = k.current, x = (u - 0.5) * LENGD
      if (i % 4 === 0 && m > 0.75 && x > 0.4) { const s = (x - 0.4) / 2.9, d = slembi(i, 5) - 0.5; o.position.set(0.5 + d * 1.9 * s, 1.55 + 1.35 * Math.sin(s * 2.2), (slembi(i, 6) - 0.5) * 1.6 * s); o.scale.set(1, 1, 0.5); if (s > 0.92) return false; return }
      o.position.set(x, Math.cos(a) * r + bunga(x, 0) * 0.5 * slembi(i, 7), Math.sin(a) * r); o.rotation.set(t + i, i, 0); o.scale.set(1, 1, 0.5)
    }} />
    <Merki position={[-2.5, 1.5, 0]} texti="Kollagen af gerð III" flokkur="daufur" />
    <Merki key={v} position={[0, -2.2, 0]} texti={v ? 'Þunnur veggur gefur sig' : 'Veggurinn þolir þrýstinginn'} flokkur="fremst" />
  </group>
}

/* ---------- Gerðirnar þrettán ---------- */
const LITIR = ['#f0a884', '#7ad8b0', '#8fb0ff', '#ffd76a', '#d88ae0', '#ff8a7a', '#6fc4f0', '#b8d870', '#e0a060', '#a898f0', '#f08ab0', '#80d0c8']
/** Tólf litlar kúlur með þekkt gen og ein stór sem enn er spurningarmerki. */
export function Gerdirnar({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 1.6), stor = useRef<THREE.Group>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null), C = useMemo(() => LITIR.map((c) => new THREE.Color(c)), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (stor.current) { stor.current.scale.setScalar(1 + 0.12 * k.current + 0.03 * k.current * Math.sin(t * 2.4)); stor.current.rotation.y = t * 0.2 } if (efni.current) efni.current.emissiveIntensity = 0.05 + 0.4 * k.current })
  const stadur = (i: number, t: number, o: THREE.Vector3) => { const a = (i / 12) * Math.PI * 2 + t * 0.1; return o.set(Math.cos(a) * 2.75, Math.sin(a) * 1.95, 0.5 * Math.sin(a * 2 + 1)) }
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.35, 0]} scale={sima ? 0.46 : 0.95}>
    <Agnir n={12} litur="#fff" r={0.34} lita={(i, c) => { c.copy(C[i]).multiplyScalar(1 - 0.5 * k.current) }} f={(i, t, o) => { stadur(i, t, o.position); o.scale.setScalar((i < 2 ? 1.25 : 0.85) * (1 + 0.14 * (1 - k.current) * Math.max(0, Math.sin(t * 2 - i * 0.55)))) }} />
    {/* Lítill genabútur við hverja þekkta gerð */}
    <Agnir n={12 * 8} litur="#e8d8a8" ljos={0.05} r={0.04} f={(i, t, o) => { const g = i >> 3, j = i % 8, s = j % 2 ? 1 : -1; stadur(g, t, o.position); const u = (j >> 1) / 3 - 0.5; o.position.x += u * 0.5; o.position.y += 0.12 * s * Math.cos(u * 6 + t * 1.5); o.position.z += 0.42 }} />
    <group ref={stor}><mesh raycast={() => null}><sphereGeometry args={[1.12, 64, 48]} /><meshPhysicalMaterial ref={efni} color="#5a4a78" emissive="#a888e8" emissiveIntensity={0.05} roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh></group>
    <Merki position={[0, 0, 1.3]} texti="?" flokkur="daufur" />
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Genið er ófundið' : 'Tólf gerðir með þekkt gen'} flokkur="fremst" />
  </group>
}

export const Hundradid = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[85, 5, 70][v]} lit={['#f0a884', '#ff7a7a', '#ffc45a'][v]} />
export const Lyfid = ({ v }: Senueigindi) => <Sulur key={v} s={v ? [{ n: 'Með lyfi', h: 0.63, c: '#7ad8b0' }] : [{ n: 'Án lyfs', h: 0.86, c: '#ff8a7a' }, { n: 'Með lyfi', h: 0.36, c: '#7ad8b0' }]} merki={v ? 'Einkenni frá æðum á hverju ári' : 'Alvarleg æðaáföll á hverju ári'} />
