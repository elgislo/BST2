import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S } from '../Rammi'
import { Bodleid } from './sturgeweber'
import { FRUMA } from './wiskottaldrich'

export { Breytingin } from './sturgeweber'
const BEIN = '#e0d4b8', TREFJAR = '#c89a90', BRUNT = '#7a4a28', ESTR = '#e880a8', BOD = '#e8d870'

/* ---------- Beinið ---------- */
const NB = 60, LB = 5.4
const bunga = (y: number) => Math.exp(-(((y - 0.1) / 0.95) ** 2)), endi = (y: number) => 0.34 * S(Math.abs(y), 1.6, 2.6)
/** Snið í gegnum beinlegg: ytra borð upp og innra borð niður. k: 0 heilt, 1 þunn og útbungandi skel. */
function skel(k: number) {
  const p: THREE.Vector2[] = [], R = (y: number) => 0.72 + endi(y) + 0.5 * k * bunga(y), th = (y: number) => 0.24 - 0.17 * k * bunga(y) - 0.08 * S(Math.abs(y), 1.8, 2.6)
  for (let i = 0; i <= NB; i++) { const y = -LB / 2 + (LB * i) / NB; p.push(new THREE.Vector2(R(y), y)) }
  for (let i = NB; i >= 0; i--) { const y = -LB / 2 + (LB * i) / NB; p.push(new THREE.Vector2(R(y) - th(y), y)) }
  p.push(p[0].clone())
  return new THREE.LatheGeometry(p, 48, Math.PI * 0.62, Math.PI * 1.02)
}
/** v 0: reglulegt frauðbein. v 1: trefjavefur með óreglulegum beinbitum. */
export function Beinid({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), ref = useRef<THREE.Mesh>(null), fyrr = useRef(-1)
  const [a, b, g] = useMemo(() => { const a = skel(0), b = skel(1); return [a.attributes.position.array, b.attributes.position.array, skel(0)] }, [])
  useFrame(() => { if (Math.abs(k.current - fyrr.current) < 0.002) return; fyrr.current = k.current; const p = g.attributes.position.array as Float32Array; for (let i = 0; i < p.length; i++) p[i] = a[i] + (b[i] - a[i]) * k.current; g.attributes.position.needsUpdate = true; g.computeVertexNormals() })
  return <Rammi y={0.35} snu={[0.08, -0.25, -0.16]}>
    <mesh ref={ref} geometry={g} raycast={() => null}><Mott c={BEIN} /></mesh>
    {/* Frauðbein: grind þar sem beinið er heilt */}
    <Agnir n={150} litur="#e8dcc0" ljos={0.05} f={(i, _t, o) => { const y = -2.4 + 4.8 * slembi(i, 1001), r = (0.42 + endi(y)) * Math.sqrt(slembi(i, 1002)), w = Math.PI * (1 + slembi(i, 1003)), burt = k.current * bunga(y); if (slembi(i, 1004) < burt * 1.15) return false; o.position.set(Math.cos(w) * r, y, Math.sin(w) * r * 0.9); o.rotation.set(slembi(i, 1005) * 1.2 - 0.6, slembi(i, 1006) * 3, (i % 2 ? 0 : 1.57) + 0.3 * slembi(i, 1007)); o.scale.setScalar(1) }}><capsuleGeometry args={[0.028, 0.32, 6, 10]} /></Agnir>
    {/* Trefjavefurinn sem fyllir beinið */}
    <Agnir n={210} litur={TREFJAR} ljos={0.05} f={(i, t, o) => { const s = S(k.current, 0.5 * slembi(i, 1011), 0.5 * slembi(i, 1011) + 0.45); if (s < 0.03) return false; const y = 0.1 + (slembi(i, 1012) - 0.5) * 2.9, r = (0.5 + 0.6 * bunga(y)) * Math.sqrt(slembi(i, 1013)), w = Math.PI * (1 + slembi(i, 1014)); o.position.set(Math.cos(w) * r, y, Math.sin(w) * r * 0.75); o.rotation.set(0, i, slembi(i, 1015) * 3.1 + 0.04 * Math.sin(t + i)); o.scale.set(0.1 * s, 0.26 * s, 0.1 * s) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* Bognir beinbitar án reglu */}
    <Agnir n={34} litur="#f0e6cc" ljos={0.08} f={(i, _t, o) => { const s = S(k.current, 0.35 + 0.3 * slembi(i, 1021), 0.95); if (s < 0.03) return false; const y = 0.1 + (slembi(i, 1022) - 0.5) * 2.6, r = 0.75 * bunga(y) + 0.15; o.position.set((slembi(i, 1023) - 0.5) * 2 * r, y, 0.02 + 0.12 * slembi(i, 1024)); o.rotation.set(0.3 * slembi(i, 1025), 0, slembi(i, 1026) * 6.28); o.scale.setScalar(s * (0.7 + 0.6 * slembi(i, 1027))) }}><torusGeometry args={[0.15, 0.032, 10, 24, Math.PI * 1.15]} /></Agnir>
    <Merki key={v} position={[0.3, -3.2, 0]} texti={v ? 'Trefjavefur og þunn beinskel' : 'Þétt skel og regluleg grind'} flokkur="fremst" />
  </Rammi>
}

export const Rofinn = ({ v }: Senueigindi) => <Bodleid alltaf={!!v} litur="#e0a050" lykill={v} nafn="Viðtaki" merki={v ? 'cAMP myndast stöðugt' : 'cAMP myndast um stund'} />

/* ---------- Bletturinn á húðinni ---------- */
const BX = 6, BZ = 3.6
/** Fjarlægð að jaðri blettsins, minna en 0 er inni. Jaðarinn er skörðóttur. */
const jadar = (x: number, z: number) => Math.hypot(x / 1.75, z / 1.12) - 1 + 0.13 * Math.sin(x * 5.1 + z * 3.2) + 0.1 * Math.sin(z * 8.3 - x * 2.7) + 0.07 * Math.sin(x * 12.1 + z * 9.4)
export function Bletturinn({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), fyrr = useRef(-1), a = useMemo(() => new THREE.Color('#d0a088'), []), b = useMemo(() => new THREE.Color(BRUNT), []), c = useMemo(() => new THREE.Color(), [])
  const g = useMemo(() => { const g = new THREE.PlaneGeometry(BX, BZ, 220, 140).rotateX(-Math.PI / 2); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); return g }, [])
  useFrame(() => { if (Math.abs(k.current - fyrr.current) < 0.003) return; fyrr.current = k.current; const p = g.attributes.position, l = g.attributes.color; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); c.copy(a).lerp(b, k.current * 0.85 * (1 - S(jadar(x, z), -0.05, 0.05))); l.setXYZ(i, c.r, c.g, c.b) } l.needsUpdate = true })
  const inni = (i: number) => jadar(-2.8 + 5.6 * slembi(i, 1031), 1.62) < 0.55
  return <Rammi y={0.8} snu={[0.5, -0.22, 0]}>
    <mesh geometry={g} position={[0, 0.9, 0]} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.65} clearcoat={0.15} envMapIntensity={0.3} /></mesh>
    <mesh position={[0, 0.39, -0.25]} raycast={() => null}><boxGeometry args={[BX, 1, BZ - 0.5]} /><Mott c="#c08c78" /></mesh>
    <mesh position={[0, -0.65, 0]} raycast={() => null}><boxGeometry args={[BX, 1.05, BZ]} /><Mott c="#9a5a58" /></mesh>
    {/* Hornfrumur fremst í sniðinu */}
    <Agnir n={130} litur="#d8a890" ljos={0.03} f={(i, _t, o) => { const r = Math.floor(i / 26), x = i % 26; o.position.set(-2.88 + x * 0.23 + (r % 2 ? 0.1 : 0), 0.72 - r * 0.2, 1.58); o.scale.set(0.12, 0.1, 0.12) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* Litfrumur neðst í yfirhúðinni */}
    <Agnir n={11} litur="#4a3040" ljos={0.05} f={(i, t, o) => { o.position.set(-2.6 + i * 0.52, -0.16, 1.68); o.rotation.set(0, 0, 0.08 * Math.sin(t + i)); o.scale.set(0.15, 0.13, 0.13) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={240} litur={BRUNT} ljos={0.05} r={0.035} f={(i, t, o) => { const j = i % 11, x0 = -2.6 + j * 0.52, u = (slembi(i, 1032) + t * 0.12) % 1; if (slembi(i, 1033) > 0.18 + 0.82 * k.current * (Math.abs(x0) < 1.6 ? 1 : 0)) return false; o.position.set(x0 + (slembi(i, 1034) - 0.5) * 0.5 * (0.3 + u), -0.1 + 0.95 * u, 1.74); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * (inni(i) ? 1 : 0.9)) }} />
    <Merki position={[-2.3, 1.75, 0]} texti="Húð" flokkur="daufur" /><Merki position={[2.5, -0.85, 1.8]} texti="Litfrumur" flokkur="daufur" />
    <Merki key={v} position={[0, -3.1, 1]} texti={v ? 'Meira melanín og skörðóttur jaðar' : 'Jafn litur'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Kynþroskinn ---------- */
/** v 0: eggjastokkur bíður eftir boðum frá heiladingli. v 1: hann myndar estrógen án þeirra. */
export function Eggjastokkur({ v }: Senueigindi) {
  const k = useMjukt(v, 0.8), blodrur = useRef<(THREE.Mesh | null)[]>([]), B: [number, number, number, number][] = [[-0.75, 0.2, 0.7, 0.24], [0.1, 0.42, 0.75, 0.2], [0.75, -0.05, 0.72, 0.26], [-0.2, -0.35, 0.8, 0.3]]
  useFrame(({ clock }) => blodrur.current.forEach((m, i) => { if (m) m.scale.setScalar(B[i][3] * (1 + (i === 3 ? 1.1 : 0.12) * k.current) * (1 + 0.02 * Math.sin(clock.elapsedTime * 2 + i))) }))
  return <Rammi y={0.35} snu={[0.08, -0.15, 0]}>
    <group position={[0, 1.95, 0]}><mesh geometry={FRUMA} scale={[0.42, 0.34, 0.36]} raycast={() => null}><Mott c="#b890c8" /></mesh><mesh position={[0, 0.45, 0]} raycast={() => null}><cylinderGeometry args={[0.07, 0.12, 0.45, 20]} /><Mott c="#a080b8" /></mesh></group>
    <group position={[0, -0.75, 0]}>
      <mesh geometry={FRUMA} scale={[1.45, 0.95, 0.85]} raycast={() => null}><meshPhysicalMaterial color="#c88a90" roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
      {B.map((p, i) => <mesh key={i} ref={(m) => { blodrur.current[i] = m }} position={[p[0], p[1], p[2]]} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /><meshPhysicalMaterial color="#e8c0b8" roughness={0.25} clearcoat={0.6} envMapIntensity={0.35} /></mesh>)}
    </group>
    {/* Fá boð berast fyrir kynþroska, í báðum tilfellum */}
    <Agnir n={5} litur={BOD} ljos={0.35} r={0.07} f={(i, t, o) => { const u = (i / 5 + t * 0.12) % 1; o.position.set(0.25 * Math.sin(i * 3 + u * 5), 1.55 - 1.5 * u, 0.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={130} litur={ESTR} ljos={0.35} r={0.065} f={(i, t, o) => { if (slembi(i, 1041) > 0.05 + 0.95 * k.current) return false; const u = (slembi(i, 1042) + t * 0.16) % 1, w = slembi(i, 1043) * 6.28; o.position.set(Math.cos(w) * (0.9 + 2.1 * u), -0.8 + Math.sin(w) * (0.6 + 1.1 * u), 0.7); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Merki position={[1.35, 2.05, 0]} texti="Heiladingull" flokkur="daufur" /><Merki position={[-2.35, 0.35, 0]} texti="Eggjastokkur" flokkur="daufur" />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Estrógen án boða' : 'Beðið eftir boðum'} flokkur="fremst" />
  </Rammi>
}

export const Brotin = () => <Punktar n={16} b={8} lit={11} c="#e0a050" merki="11 af 16 börnum" />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c="#e0a050" merki="Einn í 100 svona hópum eða fleiri" />
