import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, OpinFruma, Kjarni, Skurdur, Blodrur, lerp } from './sameiginlegt/grunnur'

/* ---------- Betafruma í briseyju ---------- */
const VBETA: P3[] = [-3, -1.8, -0.6, 0.6, 1.8, 3].map((x, i) => [x, 1.02, -0.25 - (i % 2) * 0.35]), BKORN = 40
/** Sykurinn í blóðinu sveiflast. Fruman losar insúlín þegar hann er hár og lyfið magnar þá losun. */
export function Beta({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-semaglutid'), L = useMjukt(lyf ? 1 : 0, 0.9), vid = useVef({ a: '#d98a5a', b: '#7a3f22', tid: 2.4, hryf: 0.03 }), hylki = useVef({ a: '#cfe8b0', b: '#5f8a58', tid: 3, hryf: 0.02, gljai: 0.7 }), sykur = useRef(1), t0 = useRef<number | null>(null), [har, setHar] = useState(true), harR = useRef(true)
  useEffect(() => { t0.current = null }, [lyf])          // byrjar alltaf á háum sykri þegar skipt er
  const sex = useMemo(() => { const s = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 6); s.rotateX(Math.PI / 2); return s }, [])
  useFrame(({ clock }) => {
    t0.current ??= clock.elapsedTime; const w = ((clock.elapsedTime - t0.current) % 16) / 16
    sykur.current = w < 0.55 ? 1 - mjuk(0.45, 0.55, w) : mjuk(0.92, 1, w); const h = sykur.current > 0.5; if (h !== harR.current) { harR.current = h; setHar(h) }
  })
  const heim = (i: number): P3 => [-3.6 + (i % 10) * 0.8 + (slembi(i, 1) - 0.5) * 0.45, -0.35 - Math.floor(i / 10) * 0.72 + (slembi(i, 2) - 0.5) * 0.35, -0.5 + slembi(i, 3) * 0.5]
  /** Fasi blöðru i: 0 heima, 1 við himnuna. Aðeins hluti blaðranna fer af stað án lyfs. */
  const fer = (i: number, t: number) => { if (slembi(i, 6) > 0.22 + 0.7 * L.current) return -1; return (slembi(i) + t * 0.16) % 1 }
  return <group position={[0.7, 0.15, 0]}>
    <group position={[0, 2.6, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={20} /></group>
    <OpinFruma x={0} y={-1.4} w={9.2} h={4.9} a="#7d6a8c" b="#43355a" himna="#d9b6d0" />{[-8.3, 8.3].map((x) => <OpinFruma key={x} x={x} y={-1.4} w={6.8} h={4.9} a="#7d6a8c" b="#43355a" himna="#c2a0ba" />)}
    <Kjarni p={[2.7, -2.6, -0.8]} r={0.85} />
    {VBETA.map((p, i) => <group key={i} position={p} scale={0.2}><mesh geometry={g.mark} material={vid} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f4c9a8" /></group>)}
    {/* Blöðrur fullar af insúlíni */}
    <Blodrur n={BKORN} e={hylki} f={(i, t, o) => { const h = heim(i), u = fer(i, t), k = u < 0 ? 0 : mjuk(0, 0.45, u) * sykur.current; const x = h[0], y = lerp(h[1], 0.75, k); o.position.set(x + 0.04 * Math.sin(t + i), y + 0.04 * Math.cos(t * 1.2 + i), lerp(h[2], 0.1, k)); o.scale.setScalar(u < 0 ? 1 : u < 0.5 || sykur.current < 0.5 ? 1 : Math.max(0.001, mjuk(0.75, 1, u))) }} />
    {/* Insúlín út í blóðið */}
    <Agnir n={BKORN * 6} litur="#7df09a" ljos={0.7} r={0.07} f={(i, t, o) => { const b = Math.floor(i / 6), u = fer(b, t); if (u < 0.47 || slembi(b, 9) > sykur.current * 1.4) return false; const k = (u - 0.47) / 0.53, h = heim(b); if (sykur.current < 0.35) return false; o.position.set(h[0] + (slembi(i, 1) - 0.5) * (0.3 + k * 2.2) + k * 0.8, lerp(0.8, 2.4 + slembi(i, 2) * 0.7, mjuk(0, 0.7, k)), 0.35); o.scale.setScalar(Math.min(1, k * 8, (1 - k) * 5) * sykur.current) }} />
    {/* Glúkósi í blóðinu */}
    <Agnir n={80} litur="#f4f7ff" ljos={0.12} f={(i, t, o) => { const s = slembi(i, 7) < 0.14 + 0.86 * sykur.current ? 1 : 0; if (!s) return false; const u = (slembi(i) + t * 0.035) % 1; o.position.set((u - 0.5) * 14, 2.6 + (slembi(i, 2) - 0.5) * 1.25, 0.35); o.rotation.set(0, t + i, i); o.scale.setScalar(0.85 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={sex} attach="geometry" /></Agnir>
    {/* Lyfið situr á viðtökunum */}
    <Agnir n={18} litur="#ff7ad0" ljos={0.8} f={(i, t, o) => { if (L.current < 0.03) return false; const p = VBETA[i % 6]; if (i < 6) { const k = mjuk(0, 1, L.current); o.position.set(p[0], lerp(2.6, p[1] + 0.42, k), p[2] + 0.35); o.rotation.set(0, 0, 0.3); o.scale.setScalar(k); return } const u = (slembi(i) + t * 0.05) % 1; o.position.set((u - 0.5) * 14, 2.3 + slembi(i, 2) * 0.7, 0.4); o.rotation.set(0, 0, i + t); o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.07, 0.28, 8, 14]} /></Agnir>
    {/* cAMP undir viðtökunum */}
    <Agnir n={60} litur="#ffe27a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 6) > L.current * 0.95) return false; const p = VBETA[i % 6], u = (slembi(i) + t * 0.2) % 1; o.position.set(p[0] + (slembi(i, 1) - 0.5) * 1.3 * u, 0.55 - u * 1.5, 0.25); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }}><octahedronGeometry args={[0.065, 0]} /></Agnir>
    <Merki position={[-3.2, 3.4, 0]} texti={har ? 'Hár blóðsykur' : 'Lágur blóðsykur'} flokkur={har ? 'fremst' : ''} /><Merki position={[1.4, 1.75, 0.3]} hlid={70} texti={har ? (lyf ? 'Mikið insúlín losnar' : 'Insúlín losnar') : 'Losunin stoppar'} flokkur={har && lyf ? 'lina fremst' : 'lina'} /><Merki position={[-0.6, 0.55, 0.2]} hlid={-120} texti="GLP-1-viðtaki" flokkur="lina daufur" /><Merki position={[-2.4, -3.3, 0.3]} texti="Blöðrur með insúlíni" flokkur="daufur" />
  </group>
}
