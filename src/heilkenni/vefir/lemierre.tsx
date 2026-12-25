import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Blodleid, type Leid } from '../Blodleid'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Rammi, S, type P3 } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const BAKT = '#90b850', SUR = '#7ac8f0', TAPPI = '#8a2838', LYF = '#e8c860', LEM = '#d86a50', BL = '#5a68b8'

/* ---------- Leiðin úr hálsi í lungu ---------- */
const KOK: P3[] = [[0.18, 5.95, 0.4], [0.3, 5.85, 0.3], [0.42, 5.7, 0.2]], AED: P3[] = [[0.42, 6.1, 0.1], [0.44, 5.6, 0.2], [0.4, 5, 0.25], [0.28, 4.5, 0.3], [0.15, 4, 0.4], [0.12, 3.6, 0.5]]
const LUH: P3[] = [[0.12, 3.6, 0.5], [-0.1, 4, 0.5], [-0.5, 4.05, 0.5], [-0.95, 3.8, 0.45]], LUV: P3[] = [[0.12, 3.6, 0.5], [0.3, 4, 0.5], [0.6, 4.05, 0.5], [1, 3.7, 0.45]]
const LEIDIR: Leid[][] = [
  [{ p: KOK, n: 10, c: BAKT, r: 0.055 }, { p: AED, n: 0, c: BAKT, aed: BL }],
  [{ p: KOK, n: 8, c: BAKT, r: 0.055 }, { p: AED, n: 12, c: TAPPI, r: 0.09, aed: BL }],
  [{ p: AED, n: 8, c: TAPPI, r: 0.09, aed: BL }, { p: LUH, n: 9, c: TAPPI, r: 0.09, aed: BL }, { p: LUV, n: 9, c: TAPPI, r: 0.09, aed: BL }],
]
export const Leidin = ({ v }: Senueigindi) => <Blodleid leidir={LEIDIR[v]} hals={v === 2 ? 0.6 : 1} lungu={v === 2 ? 1 : 0} lykill={'k' + v} merki={['Sýking í hálsinum', 'Bakteríur komast í bláæðina', 'Sýktir kekkir festast í lungum'][v]} nofn={[['Innri hálsbláæð', [1.9, 1.75, 0]], ['Lungu', [2, 0.2, 0]]]} />

/* ---------- Blóðtappinn í bláæðinni ---------- */
/** tappi: 0 opin æð, 1 sýktur tappi. lyf: 0 ekkert, 1 sýklalyf, 2 blóðþynning. */
function Aedin({ tappi, lyf = 0, merki, lykill }: { tappi: number; lyf?: number; merki: string; lykill: string }) {
  const g = useNet('blodfrumur'), k = useMjukt(tappi, 0.6), t0 = useTimi(lykill), dv = () => (lyf === 1 ? S(t0.current, 1, 5) : 0), vill = useRef<THREE.Group>(null)
  const gra = useMemo(() => new THREE.Color('#5a5448'), []), gr = useMemo(() => new THREE.Color(BAKT), [])
  useFrame(({ clock }) => { if (vill.current) { const s = k.current * (1 - 0.35 * dv()) * (1 + 0.015 * Math.sin(clock.elapsedTime * 3)); vill.current.visible = s > 0.02; vill.current.scale.setScalar(Math.max(0.01, s)) } })
  return <Rammi y={0.35} snu={[0.1, -0.18, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[1.35, 1.35, 6.6, 64, 1, true]} /><meshPhysicalMaterial color="#6a78c0" transparent opacity={0.22} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} envMapIntensity={0.3} /></mesh>
    <group ref={vill} position={[-0.5, -0.72, 0]}>
      <Agnir n={46} litur={TAPPI} ljos={0.05} f={(i, _t, o) => { const a = i * 2.4, r = Math.sqrt((i + 0.5) / 46); o.position.set(Math.cos(a) * r * 1.45, 0.05 + 0.98 * (1 - r * r) * slembi(i, 1371) - 0.2 * r, Math.sin(a) * r * 0.75); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.34 - 0.1 * r) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
      <Agnir n={40} litur="#fff" ljos={0} lita={(i, c) => { const s = 0.6 * slembi(i, 1372); c.copy(gr).lerp(gra, S(dv(), s, s + 0.3)) }} f={(i, t, o) => { const s = 0.6 * slembi(i, 1372), d = S(dv(), s + 0.2, s + 0.4), a = i * 2.4, r = Math.sqrt((i + 0.5) / 40); o.position.set(Math.cos(a) * r * 1.4, 0.32 + 0.72 * (1 - r * r), Math.sin(a) * r * 0.6 + 0.35); o.rotation.set(0.3 * Math.sin(t + i) * (1 - d), i, i * 1.3); o.scale.setScalar(1 - 0.85 * d) }}><capsuleGeometry args={[0.05, 0.24, 8, 14]} /></Agnir>
    </group>
    <Agnir n={70} litur="#a83a50" ljos={0.05} f={(i, t, o) => {
      const u = (slembi(i, 1373) + t * 0.09) % 1, x = -3.3 + 6.6 * u, a = i * 2.4, d = 1.1 * Math.sqrt(slembi(i, 1374)), y = Math.sin(a) * d, lyft = k.current * Math.exp(-(((x + 0.5) / 1.5) ** 2))
      o.position.set(x, y * (1 - 0.5 * lyft) + 0.62 * lyft, Math.cos(a) * d * 0.8); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.2 * Math.min(1, u * 9, (1 - u) * 9))
    }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Bitar losna og berast áfram með blóðinu */}
    <Agnir n={7} litur={TAPPI} ljos={0.12} f={(i, t, o) => { if (k.current < 0.7 || (lyf === 2 && i % 2 === 0) || slembi(i, 1375) < dv()) return false; const u = (i / 7 + t * 0.11) % 1; o.position.set(0.5 + 2.7 * u, 0.05 + 0.35 * Math.sin(i * 2) + 0.4 * u, 0.9); o.rotation.set(t, i, 0); o.scale.setScalar(0.2 * Math.min(1, u * 5, (1 - u) * 7)) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={46} litur={lyf === 2 ? '#a0a8f0' : LYF} ljos={0.3} f={(i, t, o) => { if (!lyf) return false; const u = (slembi(i, 1376) + t * 0.12) % 1; o.position.set(-3.3 + 6.6 * u, 0.15 + 0.95 * slembi(i, 1377) - 0.5 * Math.exp(-(((u - 0.42) / 0.16) ** 2)) * slembi(i, 1378), 0.8); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.max(0, Math.min(1, t0.current, u * 8, (1 - u) * 8))) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Tappinn = ({ v }: Senueigindi) => <Aedin tappi={v} lykill={'t' + v} merki={v ? 'Bitar losna úr sýktum tappa' : 'Blóðið rennur greitt'} />
export const Lyfin = ({ v }: Senueigindi) => <Aedin tappi={1} lyf={v} lykill={'l' + v} merki={['Bakteríur lifa í tappanum', 'Sýklalyfið drepur bakteríurnar', 'Óvíst hvort það hjálpar'][v]} />

/* ---------- Bakterían þrífst án súrefnis ---------- */
export function Bakterian({ v }: Senueigindi) {
  const t0 = useTimi(v), k = useMjukt(v, 1), n = () => (v ? 6 + 74 * S(t0.current, 0.5, 9) : 6)
  return <Rammi y={0.35} snu={[0.12, -0.16, 0]}>
    <mesh renderOrder={5} raycast={() => null}><sphereGeometry args={[2.15, 56, 40]} /><meshPhysicalMaterial color={v ? '#8a6070' : '#6a98c0'} transparent opacity={0.17} depthWrite={false} roughness={0.4} envMapIntensity={0.3} /></mesh>
    <Agnir n={80} litur={BAKT} ljos={0.12} f={(i, t, o) => { const s = S(n() - i, 0, 2); if (s < 0.03) return false; const a = i * 2.4, r = 1.65 * Math.sqrt((i + 0.4) / 80) * (v ? 1 : 1.9); o.position.set(Math.cos(a) * r + 0.03 * Math.sin(t + i), Math.sin(a) * r, 0.45 * Math.sin(i * 1.7)); o.rotation.set(0.3 * Math.sin(i), 0, i * 1.1 + (v ? 0.25 * Math.sin(t * 1.5 + i) : 0)); o.scale.setScalar(s * (v ? 1 : 0.75)) }}><capsuleGeometry args={[0.08, 0.42, 10, 18]} /></Agnir>
    <Agnir n={110} litur={SUR} ljos={0.3} r={0.055} f={(i, t, o) => { if (slembi(i, 1381) < k.current) return false; const a = i * 2.4 + 0.1 * t, r = 1.95 * Math.cbrt(slembi(i, 1382)), h = 2 * slembi(i, 1383) - 1, q = Math.sqrt(1 - h * h); o.position.set(Math.cos(a) * r * q, h * r, Math.sin(a) * r * q) }} />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Án súrefnis fjölgar bakteríunum' : 'Í súrefni fjölgar þeim ekki'} flokkur="fremst" />
  </Rammi>
}
export const Horfur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={v ? 4 : 90} lit={LEM} />
export const Fjoldinn = ({ v }: Senueigindi) => <Punktar key={v} n={1000} b={40} lit={1} c={LEM} merki={v ? 'Einn í 70 svona hópum á ári' : 'Einn í 280 svona hópum á ári'} />
