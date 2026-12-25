import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Aedabutur } from '../../hormon/Ahrif'
import { Blodrur, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** l: eitilfrumur. f: eggbúsfrumur á lífi. t: skjaldkirtilshormón. tsh: kallið frá heiladingli. or: örvefur. */
const STIG = [
  { l: 0, f: 1, t: 1, tsh: 0.25, or: 0, merki: 'Eggbú fullt af hormóni' },
  { l: 0.35, f: 0.95, t: 0.92, tsh: 0.32, or: 0, merki: 'Eitilfrumur safnast að' },
  { l: 1, f: 0.68, t: 0.6, tsh: 0.65, or: 0.1, merki: 'T-frumur drepa eggbúsfrumur' },
  { l: 0.95, f: 0.42, t: 0.28, tsh: 1, or: 0.4, merki: 'Eggbúin hverfa' },
  { l: 0.6, f: 0.16, t: 0.08, tsh: 1, or: 1, merki: 'Örvefur kemur í staðinn' },
]
const EGG: { p: P3; r: number }[] = [{ p: [-3.5, 0.75, 0], r: 1.4 }, { p: [-0.35, 1.45, -0.3], r: 1.3 }, { p: [2.75, 0.55, 0], r: 1.5 }, { p: [-0.6, -1.15, 0.2], r: 0.98 }], N = 96, AED = -3
export function Eggbuin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(a.l, 0.7), F = useMjukt(a.f, 0.5), H = useMjukt(a.t, 0.7), TS = useMjukt(a.tsh, 0.8), OR = useMjukt(a.or, 0.6), kv = useRef<(THREE.Mesh | null)[]>([])
  const fr = useVef({ a: '#e08a9a', b: '#a04a62', tid: 6, hryf: 0.03, gljai: 0.5 }), kj = useVef({ a: '#f0a83a', b: '#b8661e', tid: 1.6, hryf: 0.012, gljai: 0.9 }), tf = useVef({ a: '#8f7ae8', b: '#4a3a9a', tid: 6, hryf: 0.05, gljai: 0.4 }), at = useMemo(() => gull(N).filter((v) => v.z < 0.3), [])
  const y = useMemo(() => { const c = (x: number, h: number, w: number) => new THREE.CapsuleGeometry(0.026, 0.15, 6, 10).rotateZ(w).translate(x, h, 0); return mergeGeometries([c(0, -0.08, 0), c(-0.06, 0.09, 0.6), c(0.06, 0.09, -0.6)]) }, [])
  const thradur = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => new THREE.Vector3(Math.sin(i * 1.15) * 0.09, (i / 11 - 0.5) * 2, Math.cos(i * 0.9) * 0.06))), 60, 0.026, 8), [])
  /** Hver fruma hverfur þegar hlutfallið fer niður fyrir hennar eigið mark. */
  const lif = (i: number, e: number) => { const m = slembi(i, 30 + e) * 0.86; return mjuk(m, m + 0.14, F.current) }, minnkun = () => lerp(0.62, 1, F.current)
  useFrame(() => kv.current.forEach((m, e) => m?.scale.setScalar(EGG[e].r * 0.84 * minnkun() * lerp(0.55, 1, F.current))))
  return <group position={sima ? [0.1, 0.9, 0] : [0.85, 0.55, 0]} scale={sima ? 0.5 : 0.95}>
    {EGG.map((e, j) => <group key={j} position={e.p}>
      <mesh ref={(m) => { kv.current[j] = m }} material={kj} raycast={() => null}><sphereGeometry args={[1, 56, 40]} /></mesh>
      <Blodrur n={at.length} e={fr} f={(i, t, o) => { const v = at[i], r = e.r * minnkun(), k = lif(i, j); o.position.set(v.x * r, v.y * r, v.z * r); o.scale.setScalar(Math.max(0.001, k * e.r * 0.83 * minnkun() * (1 + 0.02 * Math.sin(t * 1.5 + i)))) }} />
    </group>)}
    <Aedabutur y={AED} r={0.62} l={15} korn={22} />
    {/* Hormónið fer úr eggbúunum í blóðið og með því burt */}
    <Agnir n={110} litur="#ffd84a" ljos={0.85} r={0.06} f={(i, t, o) => { if (slembi(i, 1) > H.current) return false; const e = EGG[i % 4], u = (slembi(i, 2) + t * 0.075) % 1, x = e.p[0] + (slembi(i, 3) - 0.5) * e.r * 1.6; if (u < 0.5) o.position.set(x, lerp(e.p[1] - e.r * 0.75, AED, mjuk(0, 1, u * 2)), 0.85); else o.position.set(x + (u - 0.5) * 9, AED + (slembi(i, 4) - 0.5) * 0.6, 0.35); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {/* TSH frá heiladingli berst með blóðinu að eggbúunum */}
    <Agnir n={100} litur="#5fe0e8" ljos={0.7} f={(i, t, o) => { if (slembi(i, 5) > TS.current) return false; const e = EGG[i % 4], u = (slembi(i, 6) + t * 0.08) % 1, x = e.p[0] + (slembi(i, 7) - 0.5) * e.r * 1.8; if (u < 0.45) o.position.set(lerp(-7, x, u / 0.45), AED + (slembi(i, 8) - 0.5) * 0.7, 0.4); else o.position.set(x, lerp(AED, e.p[1] - e.r * 0.8 * slembi(i, 9), mjuk(0.45, 0.95, u)), 0.95); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 8)) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
    {/* Eitilfrumur setjast í þyrpingar á milli eggbúa og ráðast á frumurnar */}
    <Blodrur n={90} e={tf} f={(i, t, o) => { const k = mjuk(slembi(i, 10) * 0.7, slembi(i, 10) * 0.7 + 0.3, L.current), e = EGG[i % 4], w = slembi(i, 11) * 6.283, d = e.r * minnkun() * (1.12 + 0.35 * slembi(i, 12)); o.position.set(e.p[0] + Math.cos(w) * d + 0.05 * Math.sin(t + i), Math.max(-2.2, e.p[1] + Math.sin(w) * d) + 0.05 * Math.cos(t * 1.3 + i), 0.3 + 0.35 * slembi(i, 13)); o.scale.setScalar(Math.max(0.001, 0.66 * k)) }} />
    <Agnir n={46} litur="#d8e8a8" ljos={0.12} f={(i, t, o) => { if (slembi(i, 14) > L.current * 0.95) return false; const e = EGG[i % 4], w = slembi(i, 15) * 6.283 + 0.1 * Math.sin(t * 0.5 + i), d = e.r * minnkun() * (0.75 + 0.45 * slembi(i, 16)); o.position.set(e.p[0] + Math.cos(w) * d, Math.max(-2.2, e.p[1] + Math.sin(w) * d), 0.95); o.rotation.set(0, 0.3 * Math.sin(t + i), w + 1.57); o.scale.setScalar(0.8) }}><primitive object={y} attach="geometry" /></Agnir>
    {/* Örvefur */}
    <Agnir n={210} litur="#a09480" ljos={0.02} f={(i, _t, o) => { const k = mjuk(slembi(i, 17) * 0.7, slembi(i, 17) * 0.7 + 0.3, OR.current); if (k < 0.03) return false; const x = lerp(-5, 4.6, slembi(i, 18)); o.position.set(x, lerp(-2, 2.7, slembi(i, 19)), -0.7 + 0.75 * slembi(i, 20)); o.rotation.set(0, 0.3 * (slembi(i, 21) - 0.5), 1.57 + 0.4 * (slembi(i, 22) - 0.5) + 0.45 * Math.sin(x * 1.1 + o.position.y)); o.scale.setScalar(k) }}><primitive object={thradur} attach="geometry" /></Agnir>
    <Merki position={[EGG[1].p[0], EGG[1].p[1] + 0.2, 1.1]} hlid={sima ? -60 : 70} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} /><Merki position={[4.2, AED, 0.7]} texti="Háræð" flokkur="daufur" />{a.t > 0.5 && <Merki position={[2.75, -1.75, 0.9]} hlid={30} texti="T₃ og T₄" flokkur="lina" />}{a.tsh > 0.9 && <Merki position={[-2.3, -2.1, 0.95]} hlid={-40} texti="TSH kallar á meira" flokkur="lina" />}
  </group>
}
