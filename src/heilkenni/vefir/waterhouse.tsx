import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, Rit, S, slanga, type P3 } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const KORT = '#f0c860', BLOD = '#b02838', BAKT = '#7a9ae0', EITUR = '#a8d850', FLAGA = '#d8c0a0'

/* ---------- Nýrnahetturnar ---------- */
/** v 0: kortisól losnar jafnt. v 1: kirtlarnir fyllast af blóði og kortisólið hverfur. */
export function Hetturnar({ v }: Senueigindi) {
  const g = useNet('likami'), k = useMjukt(v, 0.7), nyra = useVef({ a: '#9a4a44', b: '#6e2e30', tid: 5, hryf: 0.012, gljai: 0.5 }), efni = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.3 }), []), a = useMemo(() => new THREE.Color('#d0a050'), []), b = useMemo(() => new THREE.Color('#5a1020'), [])
  /* Kirtlarnir þrútna út frá yfirborðinu */
  const { net, p0, n0 } = useMemo(() => { const net = g.nyrnahettur.clone(), p = net.attributes.position, m = net.attributes.normal, p0: THREE.Vector3[] = [], n0: THREE.Vector3[] = []; const f = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { p0.push(new THREE.Vector3().fromBufferAttribute(p, i)); n0.push(new THREE.Vector3().fromBufferAttribute(m, i).normalize()); p0[i].toArray(f, i * 3) } net.setAttribute('position', new THREE.BufferAttribute(f, 3)); return { net, p0, n0 } }, [g])
  const fyrr = useRef(-1)
  useFrame(({ clock }) => { efni.color.copy(a).lerp(b, k.current); if (Math.abs(fyrr.current - k.current) > 0.004) { fyrr.current = k.current; const p = net.attributes.position; for (let i = 0; i < p.count; i++) { const s = 0.035 * k.current; p.setXYZ(i, p0[i].x + n0[i].x * s, p0[i].y + n0[i].y * s, p0[i].z + n0[i].z * s) } p.needsUpdate = true; net.computeVertexNormals() } efni.emissive.copy(b); efni.emissiveIntensity = 0.25 * k.current * (0.8 + 0.2 * Math.sin(clock.elapsedTime * 3)) })
  return <Rammi y={0.3} snu={[0.08, -0.15, 0]}><group scale={2.55} position={[0, -0.25, 0]}><group position={[-0.03, -1.95, 0]}>
    <mesh geometry={g.nyru} material={nyra} raycast={() => null} /><mesh geometry={net} material={efni} raycast={() => null} />
  </group></group>
    <Agnir n={120} litur={KORT} ljos={0.35} r={0.06} f={(i, t, o) => { if (slembi(i, 1051) > 0.95 - 0.93 * k.current) return false; const s = i % 2 ? 1 : -1, u = (slembi(i, 1052) + t * 0.16) % 1, w = (slembi(i, 1053) - 0.5) * 3 + Math.PI / 2; o.position.set(s * 1.2 + Math.cos(w) * (0.35 + 1.3 * u), 0.95 + Math.sin(w) * (0.3 + 1.3 * u), 0.55); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
    <Agnir n={60} litur={BLOD} ljos={0.12} r={0.07} f={(i, t, o) => { if (slembi(i, 1054) > k.current - 0.05) return false; const s = i % 2 ? 1 : -1, u = (slembi(i, 1055) + t * 0.12) % 1, w = slembi(i, 1056) * 6.28; o.position.set(s * 1.2 + Math.cos(w) * (0.3 + 0.45 * u), 0.95 + Math.sin(w) * (0.25 + 0.35 * u) - 0.25 * u * u, 0.55); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Merki position={[-2.45, 1.4, 0]} texti="Nýrnahetta" flokkur="daufur" /><Merki position={[-2.55, -1.3, 0]} texti="Nýra" flokkur="daufur" />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Blóð í kirtlunum, lítið kortisól' : 'Kortisól losnar'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Háræð í sýkingu ---------- */
interface Aedastada { bakt?: number; tappi?: number; leki?: number; merki: string; lykill: string }
const HR = 13, DL = 11
function Haraed({ bakt = 0, tappi = 0, leki = 0, merki, lykill }: Aedastada) {
  const g = useNet('blodfrumur'), ba = useMjukt(bakt, 0.7), ta = useMjukt(tappi, 0.8), le = useMjukt(leki, 0.8), T = useRef(0), horn = (j: number) => Math.PI * (0.3 + (1.4 * j) / (HR - 1))
  const thel = useMemo(() => [new THREE.Color('#b05860'), new THREE.Color('#6a4a60')], [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) * (1 - 0.6 * ta.current) })
  return <Rammi y={0.35} snu={[0.12, -0.2, 0]}>
    <Agnir n={HR * DL} litur="#fff" ljos={0} lita={(i, c) => { c.copy(thel[0]).lerp(thel[1], Math.max(0.7 * ba.current * slembi(i, 1061), le.current * 0.8)) }} f={(i, _t, o) => { const j = i % HR, d = Math.floor(i / HR), a = horn(j), s = 1 - 0.3 * le.current * slembi(i, 1062); o.position.set(-3.2 + d * 0.64 + (j % 2 ? 0.32 : 0), Math.sin(a) * 1.2, Math.cos(a) * 1.2); o.rotation.set(-a, 0, 0); o.scale.set(0.37 * s, 0.28 * s, 0.07) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={46} litur={BLOD} ljos={0.08} f={(i, _t, o) => { const u = (slembi(i, 1063) + T.current * 0.11) % 1, a = i * 2.4, q = 0.75 * Math.sqrt(slembi(i, 1064)); o.position.set(-3.6 + 7.2 * u, Math.cos(a) * q + 0.35 * ta.current * S(u, 0.25, 0.5), Math.sin(a) * q); o.rotation.set(i, T.current * 0.6 + i, 0); o.scale.setScalar(0.24 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Kúlubakteríur tvær og tvær saman */}
    <Agnir n={56} litur={BAKT} ljos={0.15} f={(i, t, o) => { const j = i >> 1; if (j / 28 > 0.12 + 0.88 * ba.current || ba.current < 0.05) return false; const u = (slembi(j, 1065) + T.current * 0.09) % 1, x = -3.5 + 7 * u, y = (slembi(j, 1066) - 0.5) * 1.5, w = t * 0.5 + j, d = i % 2 ? 0.1 : -0.1; o.position.set(x + Math.cos(w) * d, y + Math.sin(w) * d, 0.35 + 0.5 * slembi(j, 1067)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[0.13, 20, 16]} /></Agnir>
    {/* Endotoxin úr bakteríunum */}
    <Agnir n={150} litur={EITUR} ljos={0.35} r={0.04} f={(i, t, o) => { if (slembi(i, 1068) > ba.current - 0.08) return false; const u = (slembi(i, 1069) + t * 0.2) % 1, a = horn((HR - 1) * slembi(i, 1070)), q = 0.3 + 0.78 * u; o.position.set(-3 + 6 * slembi(i, 1071) + 0.6 * u, Math.sin(a) * q, Math.cos(a) * q + 0.3 * (1 - u)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Tappar úr flögum */}
    <Agnir n={66} litur={FLAGA} ljos={0.08} f={(i, t, o) => { const s = S(ta.current, 0.6 * slembi(i, 1072), 0.6 * slembi(i, 1072) + 0.35); if (s < 0.03) return false; const c = [-1.6, 0.2, 1.9][i % 3], h = slembi(i, 1073); o.position.set(c + (slembi(i, 1074) - 0.5) * 1.3 * (1 - 0.6 * h), -1.05 + 1.05 * h, (slembi(i, 1075) - 0.4) * 1.2 * (1 - 0.4 * h)); o.rotation.set(i, i * 2 + 0.05 * Math.sin(t + i), 0); o.scale.setScalar(0.19 * s) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    {/* Blóð sem sleppur út um bilin í húðina */}
    <Agnir n={60} litur={BLOD} ljos={0.1} f={(i, t, o) => { if (slembi(i, 1076) > le.current - 0.05) return false; const u = (slembi(i, 1077) + t * 0.09) % 1, a = Math.PI * (0.32 + 0.36 * slembi(i, 1078)) * (i % 2 ? 1 : -1), q = 1.15 + 1.1 * u; o.position.set(-2.9 + 5.8 * slembi(i, 1079), Math.sin(a) * q, Math.cos(a) * q * 0.6 + 0.4); o.rotation.set(i, i * 2 + u * 3, 0); o.scale.setScalar(0.2 * Math.min(1, u * 7, (1 - u) * 4)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki key={lykill} position={[0, -2.9, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Sykingin = ({ v }: Senueigindi) => <Haraed bakt={v ? 1 : 0.12} lykill={'s' + v} merki={v ? 'Bakteríur fjölga sér og endotoxin losnar' : 'Fáar bakteríur í blóði'} />
export const Storknunin = ({ v }: Senueigindi) => <Haraed bakt={0.35} tappi={v ? 0.55 : 1} leki={v ? 1 : 0} lykill={'t' + v} merki={v ? 'Blóð lekur út í vefinn' : 'Litlir blóðtappar um allan líkamann'} />

/* ---------- Blóðflæðið í nýrnahettunni ---------- */
const INN: P3[][] = [[[-3.3, 1.9, 0.2], [-2.2, 1.6, 0.3], [-1.1, 0.75, 0.3]], [[-3.4, 0.35, 0.3], [-2.3, 0.4, 0.4], [-1.3, 0.2, 0.3]], [[-3.3, -1.25, 0.2], [-2.2, -0.9, 0.3], [-1.1, -0.35, 0.3]]], UT: P3[] = [[0.9, -0.1, 0.4], [1.9, -0.45, 0.4], [3.3, -0.8, 0.2]]
/** Þrjár slagæðar inn en ein bláæð út. v 1: meira blóð kemur inn og tappi lokar bláæðinni. */
export function Flaedid({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), kirtill = useRef<THREE.Mesh>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null), a = useMemo(() => new THREE.Color('#d0a050'), []), b = useMemo(() => new THREE.Color('#6a1828'), [])
  const { inn, ut, fi, fu } = useMemo(() => ({ inn: INN.map((p) => slanga(p, 0.15, 50)), ut: slanga(UT, 0.3, 50), fi: INN.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))), fu: new THREE.CatmullRomCurve3(UT.map((q) => new THREE.Vector3(...q))) }), [])
  useFrame(({ clock }) => { const s = 1 + 0.22 * k.current + 0.02 * k.current * Math.sin(clock.elapsedTime * 4); kirtill.current?.scale.set(1.35 * s, 0.95 * s, 0.7 * s); efni.current?.color.copy(a).lerp(b, 0.9 * k.current) })
  return <Rammi y={0.35} snu={[0.08, -0.12, 0]}>
    {inn.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><Mott c="#c04048" transparent opacity={0.5} depthWrite={false} /></mesh>)}<mesh geometry={ut} raycast={() => null}><Mott c="#5a6cb0" transparent opacity={0.5} depthWrite={false} /></mesh>
    <mesh ref={kirtill} geometry={FRUMA} raycast={() => null}><meshPhysicalMaterial ref={efni} color="#d0a050" transparent opacity={0.72} depthWrite={false} roughness={0.55} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    <Agnir n={96} litur="#d03a44" ljos={0.2} r={0.065} f={(i, t, o) => { if (slembi(i, 1081) > 0.5 + 0.5 * k.current) return false; const u = (slembi(i, 1082) + t * (0.2 + 0.1 * k.current)) % 1; fi[i % 3].getPoint(u, o.position); o.position.y += 0.06 * Math.sin(i * 5); o.position.z += 0.06 * Math.cos(i * 7); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={110} litur="#a02a40" ljos={0.15} r={0.07} f={(i, t, o) => { if (slembi(i, 1083) > 0.15 + 0.85 * k.current) return false; const w = i * 2.4 + 0.2 * t, y = 1 - (2 * (i + 0.5)) / 110, r = Math.sqrt(1 - y * y), q = 0.85 * Math.cbrt(slembi(i, 1084)) * (1 + 0.2 * k.current); o.position.set(Math.cos(w) * r * q * 1.3, y * q * 0.9, Math.sin(w) * r * q * 0.6 + 0.1) }} />
    <Agnir n={70} litur="#6a80c8" ljos={0.2} r={0.075} f={(i, t, o) => { if (slembi(i, 1085) > 1 - 0.93 * k.current) return false; const u = (slembi(i, 1086) + t * 0.2) % 1; fu.getPoint(u, o.position); o.position.y += 0.15 * Math.sin(i * 5); o.position.z += 0.15 * Math.cos(i * 7); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={12} litur="#6a1826" ljos={0.12} f={(i, t, o) => { const s = S(k.current * 12 - i, 0, 2); if (s < 0.03) return false; fu.getPoint(0.42 + 0.02 * i, o.position); o.position.y += 0.13 * Math.sin(i * 2.4); o.position.z += 0.13 * Math.cos(i * 2.4) + 0.05; o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.17 * s * (1 + 0.03 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* Blæðing út úr kirtlinum */}
    <Agnir n={70} litur={BLOD} ljos={0.15} r={0.07} f={(i, t, o) => { if (slembi(i, 1087) > k.current - 0.1) return false; const u = (slembi(i, 1088) + t * 0.13) % 1, w = slembi(i, 1089) * 6.28; o.position.set(Math.cos(w) * (1.5 + 0.6 * u), Math.sin(w) * (1.05 + 0.4 * u) - 0.5 * u * u, 0.4); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Merki position={[-2.6, 2.4, 0]} texti="Þrjár slagæðar" flokkur="daufur" /><Merki position={[2.6, 0.2, 0]} texti="Ein bláæð" flokkur="daufur" /><Merki position={[0.4, 1.65, 0]} texti="Nýrnahetta" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Blóð safnast í kirtlinum' : 'Blóðið rennur í gegn'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Blóðþrýstingurinn ---------- */
/** v 0: með kortisóli. v 1: án þess. v 2: hýdrókortisón gefið í æð ásamt vökva. */
export function Thrystingur({ v }: Senueigindi) {
  const h = useMjukt([1, 0, 0.8][v], 0.55), T = useRef(0), saga = useRef<[number, number][]>([[-99, 1]]), hring = useRef<THREE.Group>(null)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const l = saga.current; if (T.current - l[l.length - 1][0] > 0.06) { l.push([T.current, h.current]); if (l.length > 80) l.shift() } const q = 1.22 - 0.3 * h.current + 0.05 * Math.sin(T.current * 7) * h.current; hring.current?.scale.set(q, q, 1) })
  const naer = (t: number) => { const l = saga.current; for (let i = l.length - 1; i >= 0; i--) if (l[i][0] <= t) return l[i][1]; return l[0][1] }
  const a = useMemo(() => new THREE.Color('#e0b050'), []), b = useMemo(() => new THREE.Color('#c84050'), [])
  return <Rammi y={0.3} snu={[0.04, -0.12, 0]}>
    <group position={[0, 1.35, 0]}>
      <group ref={hring}><Agnir n={16} litur="#b85a60" ljos={0.06} f={(i, _t, o) => { const w = (i / 16) * 6.283; o.position.set(Math.cos(w) * 0.85, Math.sin(w) * 0.85, 0); o.rotation.set(0, 0, w); o.scale.set(0.14, 0.2, 0.3) }}><primitive object={FRUMA} attach="geometry" /></Agnir></group>
      <Agnir n={26} litur={KORT} ljos={0.4} r={0.055} f={(i, t, o) => { if (slembi(i, 1091) > h.current) return false; const u = (slembi(i, 1092) + t * 0.2) % 1, w = i * 2.4; o.position.set(Math.cos(w) * (2.2 - 1.15 * u), Math.sin(w) * (1.5 - 0.5 * u), 0.3); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    </group>
    <group position={[0, -1.3, 0]}><Rit b={6} hradi={1.7} nu={() => T.current} y={(t) => { const m = naer(t), f = (((t * 1.25) % 1) + 1) % 1; return -0.75 + 1.05 * m + (0.12 + 0.36 * m) * (S(f, 0, 0.1) * (1 - S(f, 0.12, 0.75)) + 0.12 * Math.exp(-(((f - 0.5) / 0.06) ** 2))) }} lita={(t, c) => { c.copy(b).lerp(a, naer(t)) }} /></group>
    <Merki position={[2.05, 2.1, 0]} texti="Slagæð" flokkur="daufur" /><Merki position={[-2.2, 0.1, 0]} texti="Blóðþrýstingur" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={['Vöðvinn í æðinni svarar boðum', 'Æðin slaknar og þrýstingurinn fellur', 'Þrýstingurinn hækkar aftur'][v]} flokkur="fremst" />
  </Rammi>
}

export const Orsakir = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Meningókokkar', h: 0.78, c: v ? '#46587a' : '#6a90e0' }, { n: 'Aðrir sýklar', h: 0.22, c: v ? '#c89a50' : '#6a5a40' }]} merki={v ? 'Um fjórðungur eða minna' : 'Um 75 til 80 af 100'} />
export const Fjoldinn = () => <Punktar n={800} b={40} lit={5} c="#c84a5a" merki="5 af 800 krufningum" />
