import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const BLAR = '#4a78c8', B1 = '#e08a28', FJ = '#8a5ac0'

/* ---------- Vélin ---------- */
/** Tannhjól með gati í miðju fyrir vítamínið. */
const HJOL = mergeGeometries([new THREE.TorusGeometry(0.6, 0.2, 18, 56).toNonIndexed(), ...Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return new THREE.BoxGeometry(0.3, 0.24, 0.32).rotateZ(a).translate(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0).toNonIndexed() })])!
/** Glúkósi kemur inn frá vinstri og orka fer út til hægri. v = 1: B1 vantar og hjólin hægja á sér. */
export function Velin({ v }: Senueigindi) {
  const k = useMjukt(v, 1.1), hjol = useRef<(THREE.Mesh | null)[]>([]), horn = useRef(0), fas = useRef(0), fruma = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame((_, dt) => {
    const h = 1 - 0.93 * k.current; horn.current += Math.min(dt, 0.05) * 1.5 * h; fas.current += Math.min(dt, 0.05) * 0.22 * h
    hjol.current.forEach((m, i) => { if (m) m.rotation.z = (i % 2 ? -1 : 1) * horn.current + i * 0.31 }); if (fruma.current) fruma.current.emissiveIntensity = 0.3 * (1 - k.current)
  })
  return <Rammi y={0.35} snu={[0.1, -0.15, 0]}>
    {[-0.95, 0.95].map((x, i) => <group key={x} position={[x, 0, 0]}><mesh ref={(m) => { hjol.current[i] = m }} geometry={HJOL} raycast={() => null}><Mott c={i ? '#5a9a90' : '#6a8a5a'} /></mesh></group>)}
    <Agnir n={2} litur={B1} ljos={0.25} r={0.32} f={(i, t, o) => { const s = i ? 1 - S(k.current, 0.3, 0.7) : 1 - 0.6 * S(k.current, 0.5, 0.95); if (s < 0.03) return false; o.position.set(i ? 0.95 : -0.95, 0.03 * Math.sin(t * 2 + i), (1 - s) * 1.4); o.scale.setScalar(s) }} />
    {/* Glúkósinn hleðst upp þegar hjólin standa */}
    <Agnir n={30} litur={BLAR} ljos={0.12} f={(i, t, o) => {
      if (i < 9) { const u = (i / 9 + fas.current) % 1, x = -3.4 + u * 2.35; o.position.set(x, 0.95 * Math.sin(Math.PI * S(u, 0.55, 1) * 0.5) + 0.05 * Math.sin(t * 2 + i), 0.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)); return }
      const j = i - 9, s = S(k.current, 0.15 + j * 0.03, 0.35 + j * 0.03); if (s < 0.03) return false
      o.position.set(-2.15 - (j % 4) * 0.42 - 0.12 * slembi(j, 1), -1.25 + Math.floor(j / 4) * 0.4 + (1 - s) * 1.5, (slembi(j, 2) - 0.5) * 0.9); o.rotation.set(j, j * 2, 0); o.scale.setScalar(s)
    }}><cylinderGeometry args={[0.2, 0.2, 0.12, 6]} /></Agnir>
    <Agnir n={26} litur="#e0b030" ljos={0.35} r={0.09} f={(i, t, o) => { const u = (i / 26 + fas.current * 1.3) % 1, ut = slembi(i, 3) < 1 - 0.85 * k.current; if (!ut) return false; o.position.set(1.7 + u * 1.5, 0.9 * (1 - u) * Math.sin(i * 2.4) * 0.8 + 0.06 * Math.sin(t * 3 + i), 0.4 * Math.cos(i * 1.9) * (1 - u)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <mesh position={[3.35, 0, 0]} raycast={() => null}><icosahedronGeometry args={[0.52, 5]} /><meshPhysicalMaterial ref={fruma} color="#b89a60" emissive="#e0a830" emissiveIntensity={0.3} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <Merki position={[-2.8, 1.35, 0]} texti="Glúkósi" flokkur="daufur" /><Merki position={[0, 1.55, 0]} texti="Ensím" flokkur="daufur" /><Merki position={[3.35, 0.95, 0]} texti="Taugafruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Glúkósinn hleðst upp en orkan vantar' : 'Glúkósi verður að orku'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Birgðirnar ---------- */
const HX = -1.15, AX = 1.25
const gangur = (u: number, o: THREE.Vector3) => o.set(HX + 0.5 * Math.sin(u * 11), 2.25 - u * 4.4, 0.25 * Math.cos(u * 9))
const THARMUR = slanga(Array.from({ length: 40 }, (_, i) => { const q = gangur(i / 39, new THREE.Vector3()); return [q.x, q.y, q.z] as P3 }), 0.52, 160)
/** hve mörg korn koma, hve stór hluti kemst í blóðið og hve mörg snúa við */
const LEIDIR = [[1, 0.75, 0], [0.45, 0.3, 0], [0.9, 0.15, 0.85], [0.4, 0.35, 0.15]]
export function Birgdir({ v }: Senueigindi) {
  const [m, i0, u0] = LEIDIR[v], magn = useMjukt(m, 1.2), inn = useMjukt(i0, 1.2), upp = useMjukt(u0, 1.2), a = useMemo(() => new THREE.Vector3(), [])
  return <Rammi y={0.35} snu={[0.05, -0.15, 0]}>
    <mesh geometry={THARMUR} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#c88a80" transparent opacity={0.34} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} envMapIntensity={0.3} /></mesh>
    <mesh position={[AX, 0.05, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.5, 0.5, 4.4, 44, 1, true]} /><meshPhysicalMaterial color="#b03a44" transparent opacity={0.34} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} envMapIntensity={0.3} /></mesh>
    <Agnir n={26} litur="#98262e" ljos={0.05} r={0.16} f={(i, t, o) => { const u = (slembi(i, 11) + t * 0.08) % 1, w = slembi(i, 12) * 6.283, r = 0.33 * Math.sqrt(slembi(i, 13)); o.position.set(AX + Math.cos(w) * r, -2.1 + u * 4.3, Math.sin(w) * r); o.rotation.set(t * 0.5 + i, i, 0); o.scale.set(1, 1, 0.4) }} />
    <Agnir n={46} litur={B1} ljos={0.3} r={0.1} f={(i, t, o) => {
      if (slembi(i, 14) > magn.current) return false
      const u = (slembi(i, 15) + t * 0.1) % 1, e = Math.min(1, u * 14, (1 - u) * 14), dx = (slembi(i, 16) - 0.5) * 0.5, dz = (slembi(i, 17) - 0.5) * 0.5
      if (slembi(i, 18) < upp.current) { gangur(0.42 * Math.sin(Math.PI * u) * (0.6 + 0.4 * slembi(i, 19)), a); o.position.set(a.x + dx, a.y + (u > 0.5 ? 0.25 : 0), a.z + dz); o.scale.setScalar(e); return }
      const fer = slembi(i, 20) < inn.current, x0 = 0.25 + 0.3 * slembi(i, 21)
      gangur(fer ? Math.min(u, x0) : u, a)
      if (fer && u > x0) { const q = S(u, x0, x0 + 0.18), r = Math.max(0, u - x0 - 0.18); o.position.set(a.x + dx + (AX - a.x - dx * 0.4) * q, a.y + r * 6, a.z + dz * (1 - q * 0.4)); if (o.position.y > 2.15) return false } else o.position.set(a.x + dx, a.y, a.z + dz)
      o.scale.setScalar(e)
    }} />
    <Merki position={[HX, 2.75, 0]} texti="Þarmar" flokkur="daufur" /><Merki position={[AX, 2.75, 0]} texti="Blóð" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={['Nóg B1 kemst í blóðið', 'Lítið kemur og lítið kemst inn', 'Maturinn kemur upp aftur', 'Miklu minna er borðað'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Heilinn ---------- */
const YTRI = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'bru', 'maenukylfa', 'midheili', 'undirstuka']
const HNUDAR: P3[] = [[-0.045, 6.8, 0.0], [0.045, 6.8, 0.0]], MIDH: P3 = [0, 6.88, -0.15]
/** Gegnsær heili með stöðunum þremur. st er hve sterkt hver staður lýsir, stig 0 er grænt og 1 rautt, og minnk er rýrnun. */
function Heili({ st, stig, minnk = 0 }: { st: P3; stig: number; minnk?: number }) {
  const sima = useSima(), h = useNet('heili'), snun = useRef<THREE.Group>(null), a = useMjukt(st[0], 1.6), b = useMjukt(st[1], 1.6), c = useMjukt(st[2], 1.6), g = useMjukt(stig, 0.7), r = useMjukt(minnk, 0.6), hn = useRef<THREE.Group>(null), mh = useRef<THREE.Mesh>(null)
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c8a0b4', transparent: true, opacity: 0.13, roughness: 0.75, depthWrite: false }), [])
  const M = useMemo(() => Array.from({ length: 3 }, () => new THREE.MeshPhysicalMaterial({ roughness: 0.6, envMapIntensity: 0.3 })), []), litir = useMemo(() => [new THREE.Color('#4a9a80'), new THREE.Color('#d0502e'), new THREE.Color('#6a5a70')], [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime; if (snun.current) snun.current.rotation.y = -0.95 + 0.45 * Math.sin(t * 0.3)
    ;[a, b, c].forEach((q, i) => { const k = q.current; M[i].color.copy(litir[2]).lerp(litir[0], k).lerp(litir[1], k * g.current); M[i].emissive.copy(M[i].color); M[i].emissiveIntensity = 0.28 * k * (0.8 + 0.2 * Math.sin(t * 2.4)) })
    hn.current?.children.forEach((q, i) => { q.position.set(...HNUDAR[i]); q.scale.setScalar(1 - 0.45 * r.current) })
  })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.5, 0]} scale={sima ? 0.46 : 0.94}><group ref={snun} scale={3.9}><group position={[0, -7.02, 0.08]}>
    {YTRI.map((n) => <mesh key={n} geometry={h[n]} material={e} renderOrder={4} raycast={() => null} />)}
    <mesh geometry={h.stuka} material={M[0]} raycast={() => null} />
    <group ref={hn}>{HNUDAR.map((p, i) => <mesh key={i} position={p} material={M[1]} raycast={() => null}><sphereGeometry args={[0.05, 28, 20]} /></mesh>)}</group>
    <mesh ref={mh} position={MIDH} rotation={[0.35, 0, 0]} material={M[2]} raycast={() => null}><capsuleGeometry args={[0.05, 0.1, 12, 24]} /></mesh>
  </group></group></group>
}
export function Stadirnir({ v }: Senueigindi) {
  const sima = useSima()
  return <group><Heili st={[v === 0 ? 1 : 0.12, v === 1 ? 1 : 0.12, v === 2 ? 1 : 0.12]} stig={1} />
    <Merki key={v} position={sima ? [0.1, -0.25, 0] : [1.05, -2.35, 0]} texti={['Stúka', 'Corpora mamillaria', 'Miðheili'][v]} flokkur="fremst" /></group>
}
export function Medferdin({ v }: Senueigindi) {
  const sima = useSima()
  return <group><Heili st={[1, 1, 1]} stig={[0, 0.6, 1][v]} minnk={[0, 0.8, 1][v]} />
    <Merki key={v} position={sima ? [0.1, -0.25, 0] : [1.05, -2.35, 0]} texti={['Gengur til baka', 'Hluti skaðans situr eftir', 'Skaðinn verður varanlegur'][v]} flokkur="fremst" /></group>
}

/* ---------- Minnið ---------- */
const DALKAR = 9, bx = (c: number) => (c - (DALKAR - 1) / 2) * 0.68
/** Hver súla er tímabil. Þær fjórar til hægri eru nýjar. v = 1: nýjar kúlur renna burt. v = 2: fjólubláar fylla í eyðurnar. */
export function Minnid({ v }: Senueigindi) {
  const t0 = useTimi(v), eyda = (c: number, r: number) => r === 2 && c < 5 && slembi(c, 31) > 0.45
  return <Rammi y={0.2} snu={[0.14, -0.12, 0]}>
    <mesh position={[0, -1.55, 0]} raycast={() => null}><boxGeometry args={[6.6, 0.16, 1]} /><Mott c="#6a5488" /></mesh>
    <Agnir n={15} litur={BLAR} ljos={0.08} r={0.29} f={(i, t, o) => { const c = i % 5, r = Math.floor(i / 5); if (eyda(c, r)) return false; o.position.set(bx(c), -1.17 + r * 0.6, 0); o.scale.setScalar(1 + 0.015 * Math.sin(t * 2 + i)) }} />
    <Agnir n={12} litur={B1} ljos={0.12} r={0.29} f={(i, _t, o) => {
      if (v === 2) return false
      const c = 5 + (i % 4), r = Math.floor(i / 4), L = v ? 7 : 11, q = (t0.current - i * 0.5 + (v ? 70 : 0)) % L; if (v ? q < 0 : t0.current < i * 0.5) return false
      const u = v ? q : Math.min(t0.current - i * 0.5, 9), y = v ? -1.17 + (i % 3) * 0.12 : -1.17 + r * 0.6, f = S(u, 0, 0.8), b = v ? S(u, 1.6, 3.4) : 0
      if (b > 0.98) return false; o.position.set(bx(c) + b * 1.1, 2.6 + (y - 2.6) * f * f + b * 0.9, b * 0.7); o.scale.setScalar(1 - b)
    }} />
    <Agnir n={8} litur={FJ} ljos={0.12} f={(i, t, o) => { if (v !== 2) return false; const s = S(t0.current, 1 + i * 0.6, 1.8 + i * 0.6); if (s < 0.02) return false; o.position.set(bx(5 + (i % 4)), -1.17 + Math.floor(i / 4) * 0.62, 0.15); o.rotation.set(t * 0.4 + i, t * 0.3 + i, 0); o.scale.setScalar(s) }}><icosahedronGeometry args={[0.29, 0]} /></Agnir>
    <Merki position={[bx(2), 1.25, 0]} texti="Fyrir löngu" flokkur="daufur" /><Merki position={[bx(6.5), v ? 1.25 : 1.05, 0]} texti="Nýlega" flokkur="daufur" />
    <Merki key={v} position={[0, -2.5, 0]} texti={['Nýjar minningar festast', 'Nýjar minningar hverfa', 'Eitthvað annað fyllir í eyðurnar'][v]} flokkur="fremst" />
  </Rammi>
}

export const Hundradid = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[92, 80, 20][v]} lit={['#f0a848', '#8fb0ff', '#ff8a8a'][v]} />
