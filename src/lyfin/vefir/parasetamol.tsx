import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, OpinFruma, Kjarni, lerp } from './sameiginlegt/grunnur'

/* ---------- Lifrin brýtur niður parasetamól ---------- */
const NAP: P3[] = Array.from({ length: 12 }, (_, i) => [(i % 6) * 0.95 - 2.5 + slembi(i, 1) * 0.3, -2.55 + Math.floor(i / 6) * 0.75 + slembi(i, 2) * 0.25, -0.2])
/** nac: asetýlsýsteín notar senuna. Þá er alltaf of mikið NAPQI og lyf merkir að glútaþíon sé fyllt á. */
export function Napqi({ lyf, nac }: { lyf: boolean; nac?: boolean }) {
  const L = useMjukt(nac || lyf ? 1 : 0, 0.55), G = useMjukt(nac && lyf ? 1 : 0, 0.8), hvatb = useVef({ a: '#e08a4a', b: '#9a4a2a', tid: 4, hryf: 0.03 }), ens = useVef({ a: '#6fa8d8', b: '#2f5a8a', tid: 3, hryf: 0.04 }), l0 = useMemo(() => [new THREE.Color('#e08a4a'), new THREE.Color('#5a3a3a')], []), odd = useMemo(() => new THREE.IcosahedronGeometry(0.17, 0), [])
  useFrame(() => { hvatb.color.copy(l0[0]).lerp(l0[1], mjuk(0.6, 1, L.current) * (1 - G.current)) })
  return <group position={[0.7, 0.15, 0]}>
    <group position={[0, 2.5, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={26} /></group>
    <OpinFruma x={0} y={-1.35} w={8.6} h={5} a="#a5543f" b="#6a2a26" himna="#e09a76" />{[-8, 8].map((x) => <OpinFruma key={x} x={x} y={-1.35} w={6.8} h={5} a="#a5543f" b="#6a2a26" himna="#d98a68" />)}
    <Kjarni p={[-2.9, 0, -0.9]} r={0.7} />
    <mesh position={[-1.1, -0.35, -0.6]} material={ens} raycast={() => null}><icosahedronGeometry args={[0.52, 4]} /></mesh><mesh position={[1.55, -0.55, -0.6]} material={ens} raycast={() => null}><icosahedronGeometry args={[0.4, 4]} /></mesh>
    {([[2.9, -2.6, -0.6], [-3.1, -2.7, -0.6]] as P3[]).map((p, i) => <mesh key={i} position={p} rotation={[0, 0, i ? 0.3 : -0.4]} material={hvatb} raycast={() => null}><capsuleGeometry args={[0.32, 0.75, 12, 28]} /></mesh>)}
    {/* Parasetamól inn úr blóðinu */}
    <Agnir n={56} litur="#fff" ljos={0.35} r={0.11} f={(i, t, o) => { if (i > 20 + 36 * L.current) return false; const u = (slembi(i) + t * 0.11) % 1, e: P3 = i % 8 < 7 - 3 * L.current ? [-1.1, -0.35, 0.05] : [1.55, -0.55, 0]; const x = e[0] + (slembi(i, 1) - 0.5) * 2.4; o.position.set(lerp(x, e[0], mjuk(0.35, 1, u)), lerp(2.5, e[1], mjuk(0.05, 1, u)), 0.1); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 12)) }} />
    {/* Bundið og skaðlaust, aftur út í blóðið */}
    <Agnir n={34} litur="#7fe08a" ljos={0.6} f={(i, t, o) => { const u = (slembi(i, 3) + t * 0.1) % 1; o.position.set(-1.1 + (slembi(i, 1) - 0.65) * 4.4 * u, lerp(-0.35, 2.6, mjuk(0.1, 0.95, u)), 0.15); o.rotation.set(0, 0, i); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.08, 0.16, 6, 12]} /></Agnir>
    {/* NAPQI */}
    <Agnir n={26} litur="#ff4a3a" ljos={0.8} f={(i, t, o) => { const u = (slembi(i, 4) + t * 0.09) % 1, m = i < 4 + 22 * L.current; if (!m) return false; const m2 = NAP[i % 12], laus = i >= 6 && slembi(i, 8) >= G.current; const e: P3 = laus ? [i % 2 ? 2.9 : -3.1 + slembi(i, 6), -2.3 + slembi(i, 7) * 0.6, 0.25] : [m2[0], m2[1] + 0.3, 0.1]; o.position.set(lerp(1.55, e[0], mjuk(0, 0.8, u)), lerp(-0.55, e[1], mjuk(0, 0.8, u)), 0.2); o.rotation.set(t * 2 + i, t, i); o.scale.setScalar(Math.min(1, u * 9) * (1 - mjuk(0.85, 1, u))) }}><primitive object={odd} attach="geometry" /></Agnir>
    {/* Glútaþíon */}
    <Agnir n={12} litur="#5ab8ff" ljos={0.7} f={(i, t, o) => { const k = Math.min(1, Math.max(0, (1 - L.current * 1.12 * (1 - G.current)) * 12 - i * 0.6 + 1)); if (k <= 0.02) return false; const p = NAP[i]; o.position.set(p[0] + 0.06 * Math.sin(t + i), p[1] + 0.06 * Math.cos(t * 1.3 + i), p[2]); o.rotation.set(0.4, 0, t * 0.4 + i); o.scale.setScalar(k) }}><torusGeometry args={[0.16, 0.065, 12, 28]} /></Agnir>
    <Merki position={[-3.1, 3.3, 0]} texti="Parasetamól í blóðinu" flokkur="daufur" /><Merki position={[-1.1, -1.1, 0.1]} texti="Bundið og skaðlaust" flokkur="daufur" /><Merki position={[1.9, -0.55, 0.1]} hlid={60} texti={nac ? (lyf ? 'NAPQI bindst glútaþíoni' : 'Of mikið NAPQI') : lyf ? 'Of mikið NAPQI' : 'Örlítið NAPQI'} flokkur={lyf || nac ? 'lina fremst' : 'lina'} /><Merki position={[0.2, -3.15, 0.2]} texti={nac ? (lyf ? 'Glútaþíon fyllt á' : 'Glútaþíon er búið') : lyf ? 'Glútaþíon er búið' : 'Glútaþíon'} flokkur={lyf || nac ? 'fremst' : ''} /><Merki position={[3, -3.25, 0.2]} texti="Hvatberi" flokkur="daufur" />
  </group>
}
