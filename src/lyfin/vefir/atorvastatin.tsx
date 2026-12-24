import { useMemo } from 'react'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, OpinFruma, Kjarni, lerp } from './sameiginlegt/grunnur'

/* ---------- LDL og lifrarfruman ---------- */
const VID = Array.from({ length: 11 }, (_, i) => ({ x: -2.7 + i * 0.54, rod: [0, 5, 2, 8, 3, 9, 1, 6, 4, 10, 7].indexOf(i), z: -0.35 - (i % 2) * 0.7 }))
const ENS: P3[] = [[-2.2, -1.1, -0.5], [-1.15, -2.3, -0.35], [0.1, -1.35, -0.55]]
export function Ldl({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-atorvastatin'), v = useMjukt(lyf ? 11 : 3, 0.9), bl = useMjukt(lyf ? 0.3 : 1, 0.35), L = useMjukt(lyf ? 1 : 0, 1.4), en = useVef({ a: '#6fa86a', b: '#2f5e3a', tid: 2.4, hryf: 0.03 })
  const hve = (k: number) => Math.min(1, Math.max(0, v.current - VID[k].rod))
  const bolli = useMemo(() => new THREE.SphereGeometry(0.17, 20, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), [])
  return <group position={[0.7, 0.2, 0]}>
    <group position={[0, 2.25, -0.7]}><Aedabutur y={0} r={1.15} l={15} korn={22} /></group>
    <OpinFruma x={-6.4} y={-1.75} w={5.6} h={4.6} a="#a5543f" b="#6a2a26" himna="#d98a68" /><OpinFruma x={0} y={-1.75} w={6.6} h={4.6} a="#a5543f" b="#6a2a26" himna="#e09a76" /><OpinFruma x={6.4} y={-1.75} w={5.6} h={4.6} a="#a5543f" b="#6a2a26" himna="#d98a68" />
    <Kjarni p={[2, -2.3, -0.9]} />
    {/* LDL á ferð í æðinni */}
    <Agnir n={70} litur="#ffcf5a" ljos={0.35} r={0.17} f={(i, t, o) => { if (slembi(i, 6) > bl.current) return false; const u = (slembi(i) + t * 0.045) % 1; o.position.set((u - 0.5) * 14.5, 2.25 + (slembi(i, 1) - 0.5) * 1.5, -0.35 + (slembi(i, 2) - 0.5) * 1.1); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    {/* LDL-viðtakar */}
    <Agnir n={11} litur="#4fd8c8" ljos={0.35} f={(i, _t, o) => { const k = hve(i); o.position.set(VID[i].x, 0.55 + 0.32 * k, VID[i].z); o.scale.setScalar(Math.max(0.001, k)) }}><cylinderGeometry args={[0.045, 0.045, 0.5, 10]} /></Agnir>
    <Agnir n={11} litur="#7ff0e0" ljos={0.45} f={(i, _t, o) => { const k = hve(i); o.position.set(VID[i].x, 0.92 + 0.25 * k, VID[i].z); o.scale.setScalar(Math.max(0.001, k)) }}><primitive object={bolli} attach="geometry" /></Agnir>
    {/* LDL grípur í viðtaka og fer inn */}
    <Agnir n={22} litur="#ffcf5a" ljos={0.4} r={0.17} f={(i, t, o) => {
      const k = i % 11; if (hve(k) < 0.9) return false; const u = (slembi(i, 3) + t * 0.085) % 1, x = VID[k].x, z = VID[k].z, q = mjuk(0.5, 0.85, u)
      if (u < 0.35) { const s = mjuk(0, 0.35, u); o.position.set(x - 1.2 * (1 - s), lerp(2.1, 1.22, s), z) } else o.position.set(x + (slembi(i, 5) - 0.5) * q, lerp(1.22, -0.8 - slembi(i, 4) * 1.4, q), lerp(z, -0.4, q))
      o.scale.setScalar(Math.min(1, u * 9) * (1 - mjuk(0.86, 1, u)))
    }} />
    {/* Ensímið býr til kólesteról */}
    {ENS.map((p, i) => <group key={i} position={p} scale={0.2} rotation={[0.2, i * 1.4, i]}><mesh geometry={g.mark} material={en} raycast={() => null} /></group>)}
    <Agnir n={42} litur="#fff0a8" ljos={0.5} f={(i, t, o) => { if (slembi(i, 6) < L.current * 0.85) return false; const p = ENS[i % 3], u = (slembi(i) + t * 0.09) % 1, a = slembi(i, 1) * 6.28; o.position.set(p[0] + Math.cos(a) * (0.3 + u * 1.1), p[1] + Math.sin(a) * (0.3 + u * 0.8), p[2] + 0.35); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
    <Agnir n={9} litur="#ff7a4a" ljos={0.7} r={0.1} f={(i, t, o) => { const s = mjuk(0.2, 1, L.current); if (s < 0.05) return false; const p = ENS[i % 3], a = i * 2.1 + t * 0.4; o.position.set(p[0] + Math.cos(a) * 0.3, p[1] + Math.sin(a) * 0.3, p[2] + 0.5); o.scale.setScalar(s) }} />
    <Merki position={[-3.2, 3.15, 0]} texti={lyf ? 'Minna LDL í blóðinu' : 'LDL í blóðinu'} flokkur={lyf ? 'fremst' : ''} /><Merki position={[2.9, 1.15, 0.1]} hlid={50} texti={lyf ? 'Fleiri LDL-viðtakar' : 'LDL-viðtakar'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-1.15, -2.75, 0.2]} texti={lyf ? 'Ensímið er stíflað' : 'Ensímið býr til kólesteról'} flokkur="daufur" /><Merki position={[2.9, -3.5, 0.3]} texti="Lifrarfruma" flokkur="daufur" />
  </group>
}
