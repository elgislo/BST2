import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { K, Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const BLOD = '#c02838', INNI = '#c8b070'

/* ---------- Uppköstin ---------- */
const NY = 90, NW = 40, BOTN = -2.35, TOPP = 2.6, MOT = 0.45
/** Geisli líffærisins í hæð y. op: hve vítt hringvöðvinn opnast, kr: hve mikið maginn kreppist, bu: bungan ofan við mótin. */
const geisli = (y: number, op: number, kr: number, bu: number) => {
  const magi = 1.65 * (1 - 0.24 * kr) * Math.sqrt(Math.max(0, 1 - ((y + 1.05) / 1.3) ** 2)), vel = 0.4 + bu * 0.3 * Math.exp(-(((y - 0.62) / 0.3) ** 2)), q = S(y, -0.15, 0.4)
  return Math.max(0.02, (y < 0.3 ? magi : 0) * (1 - q) + (y > -0.2 ? vel : 0) * q) * (1 - (1 - op) * 0.72 * Math.exp(-(((y - 0.3) / 0.17) ** 2)))
}
export function Uppkostin({ v }: Senueigindi) {
  const T = 4.2, t = useRef(0), k = useMjukt(v, 1.2), ast = useRef({ op: 0, kr: 0, bu: 0, p: 0 }), rifa = useRef<THREE.Mesh>(null)
  const G = useMemo(() => { const g = new THREE.PlaneGeometry(1, 1, NW, NY); return g }, [])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const p = (t.current % T) / T, a = ast.current; a.p = p; a.kr = S(p, 0.3, 0.45) * (1 - S(p, 0.62, 0.85)); a.op = 0.1 + 0.9 * S(p, 0.18, 0.32) * (1 - S(p, 0.66, 0.85)) * (1 - 0.92 * k.current); a.bu = k.current * a.kr
    const P = G.attributes.position; for (let i = 0; i <= NY; i++) { const y = BOTN + ((TOPP - BOTN) * i) / NY, r = geisli(y, a.op, a.kr, a.bu); for (let j = 0; j <= NW; j++) { const w = Math.PI * (j / NW); P.setXYZ(i * (NW + 1) + j, -Math.cos(w) * r, y, -Math.sin(w) * r * 0.75) } } P.needsUpdate = true; G.computeVertexNormals()
    if (rifa.current) { const s = k.current * (0.55 + 0.45 * a.kr); rifa.current.visible = s > 0.05; rifa.current.scale.set(0.085 * s * (1 + a.kr), 0.42 * s, 0.05); rifa.current.position.z = -geisli(MOT, a.op, a.kr, a.bu) * 0.75 + 0.05 }
  })
  return <Rammi y={0.35} snu={[0.06, -0.12, 0]}>
    <mesh geometry={G} raycast={() => null}><Mott c="#c87a78" /></mesh>
    {/* Þindin */}
    {[-1, 1].map((s) => <mesh key={s} position={[s * 1.75, 0.3, 0]} rotation={[0, 0, Math.PI / 2 - s * 0.16]} raycast={() => null}><capsuleGeometry args={[0.09, 2.1, 8, 20]} /><Mott c="#8a4450" /></mesh>)}
    <mesh ref={rifa} position={[0.05, MOT + 0.12, -0.25]} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /><meshPhysicalMaterial color="#5a0a14" roughness={0.4} emissive="#500810" emissiveIntensity={0.3} /></mesh>
    <Agnir n={130} litur={INNI} ljos={0.08} r={0.1} f={(i, tt, o) => {
      const a = ast.current, w = slembi(i, 931) * 6.28, h = slembi(i, 932), y0 = -2.2 + 1.35 * h, r0 = 0.88 * geisli(y0, 0, a.kr, 0) * Math.sqrt(slembi(i, 933)), kast = slembi(i, 934) < 0.55, u = K((a.p - 0.34 - 0.16 * slembi(i, 935)) / 0.34, 0, 1), x = Math.cos(w) * r0, z = -Math.abs(Math.sin(w)) * r0 * 0.6
      if (!kast || u <= 0) { o.position.set(x, y0 + 0.35 * a.kr * h + 0.03 * Math.sin(tt * 2 + i), z); return }
      const mark = v ? 0.05 : 3, y = y0 + (mark - y0) * (v ? Math.sin(Math.PI * u) : u); o.position.set(x * (1 - S(y, -1, 0.1)) + 0.22 * Math.cos(w) * S(y, -1, 0.1), y, z * 0.6 - 0.08); o.scale.setScalar(y > 2.4 ? K((2.9 - y) * 2, 0, 1) : 1); if (!v && u >= 1) o.scale.setScalar(S(a.p, 0.86, 1))
    }} />
    <Agnir n={36} litur={BLOD} ljos={0.12} r={0.07} f={(i, tt, o) => { if (slembi(i, 936) > k.current - 0.05) return false; const u = (slembi(i, 937) + tt * 0.22) % 1; o.position.set(0.05 + (slembi(i, 938) - 0.5) * 0.3 * (1 + 2.5 * u), MOT + 0.05 - 2.4 * u * u - 0.1 * u, -0.12); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Merki position={[1.1, 2.2, 0]} texti="Vélinda" flokkur="daufur" /><Merki position={[-1.9, -1.3, 0]} texti="Magi" flokkur="daufur" /><Merki position={[2, 0.85, 0]} texti="Þind" flokkur="daufur" />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Mótin þenjast og rifna' : 'Mótin opnast í tíma'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Veggurinn og rifan ---------- */
/** Lögin talin innan frá. z er efra borð, h þykkt. */
const LOG = [{ c: '#d8857e', z: 0.62, h: 0.3 }, { c: '#e0b898', z: 0.32, h: 0.34 }, { c: '#a8464e', z: -0.02, h: 0.62 }, { c: '#c8a8a0', z: -0.64, h: 0.14 }]
interface Veggstada { rifa: number; igegn?: number; blod?: number; tappi?: number; klemma?: number; or?: number; merki: string; lykill: number }
function Veggur({ rifa, igegn = 0, blod = 0, tappi = 0, klemma = 0, or = 0, merki, lykill }: Veggstada) {
  const ri = useMjukt(rifa, 0.9), ge = useMjukt(igegn, 0.9), bl = useMjukt(blod, 0.9), ta = useMjukt(tappi, 0.6), kl = useMjukt(klemma, 0.8), orr = useMjukt(or, 0.6), arm = useRef<THREE.Group>(null), arma = useRef<(THREE.Group | null)[]>([]), orid = useRef<THREE.MeshPhysicalMaterial>(null), fyrr = useRef('')
  const G = useMemo(() => LOG.map(() => [-1, 1].map(() => new THREE.BoxGeometry(1, 3.6, 1, 16, 48, 1))), []), upph = useMemo(() => G[0][0].attributes.position.clone(), [G])
  const aedar = useMemo(() => [-1.1, -0.35, 0.4, 1.15].map((y, i) => [-1, 1].map((s) => slanga([[s * 2.75, y, 0.2], [s * 1.9, y + 0.12 * Math.sin(i * 2), 0.18], [s * 1.1, y - 0.1 * Math.cos(i), 0.2], [s * 0.42, y + 0.05, 0.2]], 0.055, 40))), [])
  const vidd = (y: number, l: number) => 0.44 * Math.sqrt(Math.max(0, 1 - ((y + 0.9) / 1.75) ** 2)) * [1, 0.72, 0.6, 0.5][l] * (l < 2 ? ri.current : ge.current) * (1 - 0.86 * kl.current)
  useFrame(() => {
    const lyk = [ri, ge, kl].map((q) => q.current.toFixed(3)).join(); if (lyk !== fyrr.current) { fyrr.current = lyk; LOG.forEach((q, l) => G[l].forEach((g, s) => { const p = g.attributes.position, m = s ? 1 : -1; for (let i = 0; i < p.count; i++) { const x = upph.getX(i) + 0.5, y = upph.getY(i), z = upph.getZ(i), w = vidd(y, l), brun = Math.exp(-x * 9) * ri.current; p.setXYZ(i, m * (w + x * (2.75 - w)), y, q.z - q.h / 2 + z * q.h + (z > 0 ? (l === 0 ? 0.13 * brun * (w > 0.02 ? 1 : 0) + 0.035 * Math.sin(y * 7 + x * 3) * Math.sin(x * 9) : 0) : 0)) } p.needsUpdate = true; g.computeVertexNormals() })) }
    if (arm.current) { arm.current.visible = kl.current > 0.02; arm.current.position.z = 0.72 + 2 * (1 - S(kl.current, 0, 0.55)); arma.current.forEach((o, i) => { if (o) o.rotation.y = (i ? 1 : -1) * 0.55 * (1 - S(kl.current, 0.5, 0.95)) }) }
    if (orid.current) orid.current.opacity = 0.8 * orr.current
  })
  return <Rammi y={0.35} snu={[-0.72, 0, 0.42]} s={0.92}>
    {LOG.map((q, l) => G[l].map((g, s) => <mesh key={`${l}${s}`} geometry={g} raycast={() => null}><meshPhysicalMaterial color={q.c} roughness={0.55} clearcoat={l ? 0.1 : 0.45} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>))}
    {aedar.flatMap((a, i) => a.map((g, s) => <mesh key={`a${i}${s}`} geometry={g} raycast={() => null}><Mott c={s ? '#c03040' : '#4a5a98'} /></mesh>))}
    <mesh position={[0, -0.5, 0.66]} scale={[0.075, 1.28, 0.03]} raycast={() => null}><sphereGeometry args={[1, 24, 24]} /><meshPhysicalMaterial ref={orid} color="#f0c8c0" transparent opacity={0} roughness={0.5} /></mesh>
    {/* Blóð vellur upp úr rifunni og rennur út á slímhúðina */}
    <Agnir n={120} litur={BLOD} ljos={0.12} r={0.085} f={(i, t, o) => { if (slembi(i, 941) > bl.current) return false; const u = (slembi(i, 942) + t * 0.16) % 1, y = -1.6 + 2 * slembi(i, 943), s = i % 2 ? 1 : -1, ut = S(u, 0.3, 1); o.position.set(s * (0.15 + 1.5 * ut * (0.4 + 0.6 * slembi(i, 944))) * (u < 0.3 ? u / 0.3 : 1), Math.max(-1.72, y - 0.8 * ut), 0.1 + 0.68 * S(u, 0, 0.3)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {/* Storkan */}
    <Agnir n={90} litur="#7a1826" ljos={0.05} r={0.13} f={(i, t, o) => { const q = S(ta.current, 0.6 * slembi(i, 945), 0.6 * slembi(i, 945) + 0.4); if (q < 0.03) return false; const y = -1.72 + 2.4 * (i / 89), w = 0.36 * Math.sqrt(Math.max(0, 1 - ((y + 0.9) / 1.75) ** 2)); o.position.set((slembi(i, 946) - 0.5) * 2 * w, y, 0.4 + 0.24 * slembi(i, 947) + 0.004 * Math.sin(t * 2 + i)); o.rotation.set(i, i * 2, 0); o.scale.set(q, q, q * 0.75) }} />
    {/* Klemma */}
    <group ref={arm} position={[0, -0.7, 0.7]}>{[-1, 1].map((s, i) => <group key={s} ref={(o) => { arma.current[i] = o }} position={[0, 0, 0.75]}><mesh position={[s * 0.16, 0, -0.42]} raycast={() => null}><boxGeometry args={[0.07, 0.34, 0.85]} /><meshPhysicalMaterial color="#b8c0cc" metalness={0.6} roughness={0.35} envMapIntensity={0.7} /></mesh><mesh position={[s * 0.09, 0, -0.84]} raycast={() => null}><boxGeometry args={[0.18, 0.34, 0.06]} /><meshPhysicalMaterial color="#b8c0cc" metalness={0.6} roughness={0.35} envMapIntensity={0.7} /></mesh></group>)}<mesh position={[0, 0, 0.85]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[0.13, 0.13, 0.32, 24]} /><meshPhysicalMaterial color="#8a94a4" metalness={0.6} roughness={0.4} envMapIntensity={0.7} /></mesh></group>
  </Rammi>
}
const Medmerki = (p: Veggstada) => <><Veggur {...p} /><Rammi y={0.35} snu={[0, 0, 0]}><Merki key={p.lykill} position={[0, -2.95, 0]} texti={p.merki} flokkur="fremst" /></Rammi></>
export const Rifan = ({ v }: Senueigindi) => <Medmerki rifa={v ? 1 : 0} igegn={v === 2 ? 1 : 0} blod={v ? 0.75 : 0} lykill={v} merki={['Slímhúðin er heil', 'Rifan er grunn', 'Rifan nær í gegn'][v]} />
export const Gromin = ({ v }: Senueigindi) => <Medmerki rifa={[1, 1, 0][v]} blod={[0.9, 0, 0][v]} tappi={v === 1 ? 1 : 0} or={v === 2 ? 1 : 0} lykill={v} merki={['Blæðir úr rifunni', 'Blóðið storknar', 'Slímhúðin er gróin'][v]} />
export const Klemman = ({ v }: Senueigindi) => <Medmerki rifa={1} blod={v ? 0 : 0.95} klemma={v} lykill={v} merki={v ? 'Klemman lokar rifunni' : 'Blæðir enn'} />
export const Orsakir = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Drykkja', h: 0.438, c: v === 0 ? '#e0a040' : '#7a6040' }, { n: 'Magakvillar', h: 0.336, c: v === 1 ? '#c86a78' : '#6e4650' }, { n: 'Annað', h: 0.226, c: v === 2 ? '#6a9ac0' : '#46586a' }]} merki={['44 af 100', '34 af 100', '23 af 100'][v]} />
export const Fjoldinn = () => <Punktar n={100} b={20} lit={6} c={BLOD} merki="Um 6 af hverjum 100 blæðingum" />
