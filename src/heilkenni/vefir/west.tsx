import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Punktar, Taugamot } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Rammi, Rit, S } from '../Rammi'

const ORV = '#f0a040', RO = '#5aa0e0', GABA = '#5ab8c8', GRATT = '#7a7098'

/* ---------- Kippirnir ---------- */
/** Hrina: fimm kippir með stuttu bili og svo hvíld. Skilar 0 til 1. */
const TIMI = 11
const kippur = (t: number) => { const u = t % TIMI; let m = 0; for (let j = 0; j < 5; j++) { const d = u - 0.6 - j * 1.5; if (d > 0 && d < 1.1) m = Math.max(m, S(d, 0, 0.12) * (1 - S(d, 0.45, 1.1))) } return m }
/** Einfölduð brúða af ungbarni. Liðirnir beygjast eða réttast í hverjum kipp. */
export function Kippirnir({ v }: Senueigindi) {
  const T = useRef(0), k = useMjukt(v, 1.2), bol = useRef<THREE.Group>(null), hof = useRef<THREE.Group>(null), ar = useRef<(THREE.Group | null)[]>([]), fram = useRef<(THREE.Group | null)[]>([]), fo = useRef<(THREE.Group | null)[]>([]), hne = useRef<(THREE.Group | null)[]>([])
  const hud = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c49a88', roughness: 0.65, envMapIntensity: 0.3, clearcoat: 0.15 }), []), galli = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7a9ab8', roughness: 0.8, envMapIntensity: 0.25 }), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const m = kippur(T.current), b = m * (1 - k.current), r = m * k.current, o = 0.06 * Math.sin(T.current * 1.7)
    if (bol.current) bol.current.rotation.x = 0.5 * b - 0.18 * r
    if (hof.current) hof.current.rotation.x = 0.55 * b - 0.35 * r + 0.3 * o
    ar.current.forEach((g, i) => { if (g) { const h = i ? 1 : -1; g.rotation.set(-0.35 - 1.15 * b - 0.5 * r, 0, h * (0.75 + 0.2 * o - 0.45 * b + 0.75 * r)) } })
    fram.current.forEach((g) => { if (g) g.rotation.x = -0.75 - 0.75 * b + 0.65 * r })
    fo.current.forEach((g, i) => { if (g) { const h = i ? 1 : -1; g.rotation.set(-0.55 - 0.75 * b + 0.45 * r, 0, h * (0.42 - 0.12 * r)) } })
    hne.current.forEach((g) => { if (g) g.rotation.x = 0.9 + 0.55 * b - 0.8 * r })
  })
  return <Rammi y={0.5} snu={[0.05, -0.45, 0]}>
    <group ref={bol} position={[0, -0.75, 0]}>
      <mesh material={galli} position={[0, 0.62, 0]} scale={[1, 1.15, 0.85]} raycast={() => null}><sphereGeometry args={[0.72, 48, 36]} /></mesh>
      <mesh material={galli} position={[0, 0, 0]} scale={[1.05, 0.8, 0.95]} raycast={() => null}><sphereGeometry args={[0.66, 48, 36]} /></mesh>
      <group ref={hof} position={[0, 1.35, 0]}>
        <mesh material={hud} position={[0, 0.62, 0]} scale={[0.92, 1, 1]} raycast={() => null}><sphereGeometry args={[0.7, 56, 40]} /></mesh>
        {[-1, 1].map((h) => <group key={h}><mesh material={hud} position={[h * 0.65, 0.52, 0]} scale={[0.4, 1, 0.7]} raycast={() => null}><sphereGeometry args={[0.16, 24, 18]} /></mesh><mesh position={[h * 0.24, 0.58, 0.64]} scale={[1, 0.35, 0.4]} raycast={() => null}><sphereGeometry args={[0.075, 20, 14]} /><meshStandardMaterial color="#4a3230" roughness={0.6} /></mesh></group>)}
        <mesh material={hud} position={[0, 0.44, 0.7]} raycast={() => null}><sphereGeometry args={[0.075, 20, 14]} /></mesh>
      </group>
      {[-1, 1].map((h, i) => <group key={h} ref={(g) => { ar.current[i] = g }} position={[h * 0.6, 1.02, 0.05]}>
        <mesh material={galli} position={[0, -0.3, 0]} raycast={() => null}><capsuleGeometry args={[0.18, 0.42, 14, 26]} /></mesh>
        <group ref={(g) => { fram.current[i] = g }} position={[0, -0.6, 0]}><mesh material={hud} position={[0, -0.26, 0]} raycast={() => null}><capsuleGeometry args={[0.145, 0.36, 14, 26]} /></mesh><mesh material={hud} position={[0, -0.58, 0]} raycast={() => null}><sphereGeometry args={[0.17, 28, 20]} /></mesh></group>
      </group>)}
      {[-1, 1].map((h, i) => <group key={h} ref={(g) => { fo.current[i] = g }} position={[h * 0.34, -0.25, 0.1]}>
        <mesh material={galli} position={[0, -0.36, 0]} raycast={() => null}><capsuleGeometry args={[0.24, 0.42, 14, 28]} /></mesh>
        <group ref={(g) => { hne.current[i] = g }} position={[0, -0.7, 0]}><mesh material={hud} position={[0, -0.28, 0]} raycast={() => null}><capsuleGeometry args={[0.17, 0.36, 14, 26]} /></mesh><mesh material={hud} position={[0, -0.6, 0.12]} scale={[0.85, 0.7, 1.4]} raycast={() => null}><sphereGeometry args={[0.17, 28, 20]} /></mesh></group>
      </group>)}
    </group>
    {/* Hrinan á tímalínu: ljósin kvikna með kippunum */}
    <Agnir n={5} litur={ORV} ljos={0.35} r={0.11} f={(i, _t, o) => { const d = (T.current % TIMI) - 0.6 - i * 1.5; o.position.set(-1 + i * 0.5, -2.62, 0.4); o.scale.setScalar(0.35 + (d > 0 ? 0.65 * (1 - 0.4 * S(d, 0.5, 1.4)) : 0)) }} />
    <Merki key={v} position={[0, -3.15, 0]} texti={v ? 'Barnið réttir snöggt úr sér' : 'Barnið hnykkist snöggt saman'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Heilaritið ---------- */
const RASIR = [1.75, 0.6, -0.55, -1.7]
const ro = (t: number, c: number) => 0.055 * Math.sin(t * 11 + c * 2) + 0.05 * Math.sin(t * 6.3 + c * 4.1) + 0.03 * Math.sin(t * 17 + c)
const oreida = (t: number, c: number) => { let y = 0.24 * Math.sin(t * (3.1 + 0.7 * c) + c * 5) + 0.2 * Math.sin(t * (5.2 - 0.5 * c) + c * 3) + 0.1 * Math.sin(t * 9.7 + c * 7); const b = Math.floor(t * 2.6 + c * 0.37), f = t * 2.6 + c * 0.37 - b, h = slembi(b, 1601 + c); if (h > 0.35) y += (h > 0.75 ? 0.62 : 0.4) * Math.exp(-(((f - 0.5) / 0.09) ** 2)) - 0.22 * Math.exp(-(((f - 0.72) / 0.14) ** 2)); return y }
/** Í kipp kemur ein hæg bylgja og svo fletjast línurnar út um stund. */
const flatt = (t: number) => { const u = ((t % 4.4) + 4.4) % 4.4; return S(u, 1.75, 1.95) * (1 - S(u, 3.4, 3.7)) }
const byrjun = (t: number) => { const u = ((t % 4.4) + 4.4) % 4.4; return 0.45 * Math.exp(-(((u - 1.65) / 0.16) ** 2)) }
function Heilarit({ v, merki, lykill }: { v: number; merki: string; lykill: string }) {
  const T = useRef(20), k = useMjukt(v ? 1 : 0, 0.8), m = useMjukt(v === 2 ? 1 : 0, 0.8)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  return <Rammi y={0.35} snu={[0.04, -0.12, 0]}>
    {RASIR.map((y0, c) => <group key={y0} position={[0, y0, 0]}><Rit litur={v ? ORV : RO} b={6.4} hradi={1.7} nu={() => T.current} y={(t) => { const f = m.current * flatt(t); return ro(t, c) * (1 - k.current) + k.current * (oreida(t, c) * (1 - f) + 0.3 * f * ro(t * 1.8, c) + m.current * byrjun(t)) }} /></group>)}
    <Merki key={lykill} position={[0, -2.9, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Ritid = ({ v }: Senueigindi) => <Heilarit v={v} lykill={'r' + v} merki={['Lágar bylgjur', 'Háar og óreglulegar bylgjur', 'Línurnar fletjast út í kipp'][v]} />
export const Hormon = ({ v }: Senueigindi) => <Heilarit v={v ? 0 : 1} lykill={'h' + v} merki={v ? 'Bylgjurnar geta róast' : 'Fyrir meðferð'} />

/* ---------- Aldur, þroski, orsakir, lyf ---------- */
export const Aldurinn = () => <Ferlar v={0} dagar={[[0.02, 'Fæðing'], [0.25, '6 mánaða'], [0.5, '1 árs'], [0.98, '2 ára']]} l={[{ f: (u) => 0.03 + 0.85 * Math.exp(-(((u - 0.25) / (u < 0.25 ? 0.085 : 0.15)) ** 2)), c: ORV, n: 'Upphaf' }]} merki="Oftast um miðbik fyrsta ársins" />
export const Throskinn = ({ v }: Senueigindi) => <Ferlar v={v} dagar={[[0.02, 'Fæðing'], [0.28, '6 mánaða'], [0.55, '1 árs'], [0.98, '2 ára']]} l={[{ f: (u) => 0.05 + 0.85 * Math.pow(u, 0.75), c: RO, n: 'Dæmigert' }, { f: (u) => { const a = 0.05 + 0.85 * Math.pow(Math.min(u, 0.28), 0.75); return a - 0.12 * S(u, 0.28, 0.45) + 0.14 * S(u, 0.55, 1) }, c: ORV, n: 'West' }]} merki={v ? 'Færni staðnar eða fer aftur' : 'Ný færni bætist við jafnt og þétt'} />
export const Orsakir = () => <Sulur s={[{ n: 'Heili: 32', h: 0.64, c: ORV }, { n: 'Gen: 10', h: 0.2, c: '#8a78d0' }, { n: 'Bæði: 9', h: 0.18, c: '#c87aa0' }, { n: 'Óþekkt: 46', h: 0.92, c: GRATT }]} merki="Af hverjum 100 börnum" />
export const Lyfid = ({ v }: Senueigindi) => <Taugamot m={v ? { magn: 0.9, ferja: 0.7, brot: 0.05, los: 0.8 } : { magn: 0.3, ferja: 0.7, brot: 1, los: 0.5 }} litur={GABA} vidt="#7a88c8" efni="GABA" vidtaki="GABA-viðtakar" lykill={v} merki={v ? 'Ensímið er óvirkt og GABA safnast upp' : 'Ensím brýtur GABA niður'} />

/** Mynd úr punktum þar sem jaðarinn hverfur. */
const BR = 46, HR = 30, LITIR = ['#4a78b0', '#5a9a50', '#e0b850', '#7a5038', '#3a7a40', '#b05048', '#c8b8a0']
const mynd = (x: number, y: number) => { const u = x / BR, w = y / HR; if (Math.hypot((u - 0.83) * 1.5, w - 0.83) < 0.09) return 2; if (Math.hypot((u - 0.17) * 1.5, w - 0.62) < 0.17) return 4; if (Math.abs(u - 0.17) < 0.022 && w < 0.5 && w > 0.24) return 3; if (Math.abs(u - 0.56) < 0.12 && w > 0.25 && w < 0.5) return Math.abs(u - 0.56) < 0.025 && w < 0.4 ? 3 : 6; if (w >= 0.5 && w < 0.5 + 0.2 * (1 - Math.abs(u - 0.56) / 0.15)) return 5; return w < 0.3 + 0.03 * Math.sin(u * 9) ? 1 : 0 }
export function Sjonin({ v }: Senueigindi) {
  const k = useMjukt(v, 0.5), l = useMemo(() => LITIR.map((x) => new THREE.Color(x)), []), d = useMemo(() => new THREE.Color('#1c1826'), [])
  return <Rammi y={0.35} snu={[0.02, -0.1, 0]}>
    <Agnir n={BR * HR} litur="#fff" r={0.062} lita={(i, q) => { const x = i % BR, y = Math.floor(i / BR), r = Math.hypot((x / BR - 0.5) * 1.35, y / HR - 0.5), m = 0.9 - 0.62 * k.current; q.copy(l[mynd(x, y)]).lerp(d, 0.94 * S(r, m - 0.06, m + 0.08) * k.current) }} f={(i, _t, o) => { o.position.set(((i % BR) - BR / 2 + 0.5) * 0.135, (Math.floor(i / BR) - HR / 2 + 0.5) * 0.135, 0) }} />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Jaðar sjónsviðsins dofnar' : 'Fullt sjónsvið'} flokkur="fremst" />
  </Rammi>
}
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={ORV} merki="Eitt barn í um þremur svona hópum" />
