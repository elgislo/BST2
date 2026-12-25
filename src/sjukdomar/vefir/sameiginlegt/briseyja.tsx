import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../../hormon/Ahrif'
import { lerp, type P3 } from '../../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../../svid/Agnir'
import { mjuk, slembi } from '../../../svid/Leiksvid'
import { Merki } from '../../../svid/Merki'
import { useMjukt, useVef } from '../../Senur'
import { Blodrur } from '../../../lyfin/vefir/sameiginlegt/grunnur'

/** beta: hlutfall betafrumna á lífi. staerd: stærð eyjunnar. insulin og sykur: 0 til 1 í blóðinu. mylildi og t_frumur: 0 til 1. */
export interface Eyja { beta: number; staerd: number; insulin: number; sykur: number; mylildi: number; tfrumur: number; merki: string }
/** Frumurnar pakkast í kúlu. Betafrumur eru flestar innst og alfafrumur yst. */
const FRUMUR = (() => {
  const u: { p: THREE.Vector3; alfa: boolean }[] = []
  for (let i = 0; i < 5200 && u.length < 118; i++) { const p = new THREE.Vector3(slembi(i, 1) * 2 - 1, slembi(i, 2) * 2 - 1, slembi(i, 3) * 2 - 1); if (p.length() > 1) continue; p.multiplyScalar(2.15); if (u.every((q) => q.p.distanceTo(p) > 0.56)) u.push({ p, alfa: false }) }
  u.sort((a, b) => b.p.length() - a.p.length()); u.forEach((f, i) => { f.alfa = i < 60 && i % 3 === 0 }); return u
})()
const BETA = FRUMUR.filter((f) => !f.alfa), ALFA = FRUMUR.filter((f) => f.alfa), NT = 34, MID: P3 = [0, -0.75, 0], AED = 2.75
/** Röð sem betafrumurnar deyja í. */
const ROD = BETA.map((_, i) => slembi(i, 11))
export function Briseyjan({ e }: { e: Eyja }) {
  const sima = useThree((q) => q.size.width < q.size.height), B = useMjukt(e.beta, 0.8), S = useMjukt(e.staerd, 0.8), I = useMjukt(e.insulin, 0.9), G = useMjukt(e.sykur, 0.7), M = useMjukt(e.mylildi, 0.7), T = useMjukt(e.tfrumur, 0.9)
  const beta = useVef({ a: '#f0a45a', b: '#a85a28', tid: 5, hryf: 0.03, gljai: 0.5 }), alfa = useVef({ a: '#7a8fe0', b: '#3a4a98', tid: 5, hryf: 0.03, gljai: 0.5 }), tf = useVef({ a: '#c58cff', b: '#6a3ca8', tid: 6, hryf: 0.05, gljai: 0.5 }), my = useVef({ a: '#e88ab0', b: '#9a4468', tid: 5, hryf: 0.06, gljai: 0.2 })
  const sex = useMemo(() => { const s = new THREE.CylinderGeometry(0.14, 0.14, 0.08, 6); s.rotateX(Math.PI / 2); return s }, [])
  const lif = (i: number) => mjuk(ROD[i] - 0.04, ROD[i] + 0.04, B.current * 1.08)
  return <group position={sima ? [0.1, 0.7, 0] : [0.75, 0.05, 0]} scale={sima ? 0.62 : 0.94}>
    <group position={[0, AED, -0.7]}><Aedabutur y={0} r={0.85} l={15} korn={18} /></group>
    <group position={MID}>
      <Blodrur n={BETA.length} e={beta} f={(i, t, o) => { const k = lif(i), p = BETA[i].p; o.position.copy(p).multiplyScalar(S.current * (1 - 0.12 * (1 - k))); o.scale.setScalar(Math.max(0.001, 1.28 * S.current * k * (1 + 0.025 * Math.sin(t * 2 + i)))) }} />
      <Blodrur n={ALFA.length} e={alfa} f={(i, t, o) => { o.position.copy(ALFA[i].p).multiplyScalar(S.current); o.scale.setScalar(1.12 * (1 + 0.02 * Math.sin(t * 1.7 + i))) }} />
      {/* Mýlildi fyllir plássið þar sem frumur voru */}
      <Blodrur n={BETA.length} e={my} f={(i, _t, o) => { const k = M.current * (1 - lif(i)); o.position.copy(BETA[i].p).multiplyScalar(S.current); o.rotation.set(i, i * 2, 0); o.scale.set(Math.max(0.001, 1.5 * k), Math.max(0.001, 0.8 * k), Math.max(0.001, 1.15 * k)) }} />
      {/* Leifar deyjandi frumna */}
      <Agnir n={90} litur="#ffcf9a" ljos={0.3} r={0.045} f={(i, t, o) => { const j = i % BETA.length, k = lif(j); if (T.current < 0.05 || k > 0.98 || k < 0.02) return false; const u = (slembi(i, 21) + t * 0.4) % 1; o.position.copy(BETA[j].p).multiplyScalar(1 + u * 0.5); o.scale.setScalar(1 - u) }} />
      {/* T-frumur skríða inn á milli */}
      <Blodrur n={NT} e={tf} f={(i, t, o) => { const j = Math.floor(slembi(i, 22) * BETA.length), p = BETA[j].p, k = mjuk(i / NT, i / NT + 0.35, T.current * 1.35), ut = 1.22 - 0.3 * slembi(i, 23) * k; o.position.copy(p).normalize().multiplyScalar(lerp(4.6, Math.max(1.2, p.length() * ut + 0.32), k)); o.position.x += 0.09 * Math.sin(t * 1.3 + i * 2); o.position.y += 0.09 * Math.cos(t * 1.1 + i) + (1 - k) * 1.5; o.position.z = Math.abs(o.position.z) * 0.8 + 0.35; o.scale.setScalar(Math.max(0.001, 0.86 * k)) }} />
    </group>
    {/* Insúlín streymir upp í blóðið */}
    <Agnir n={170} litur="#7df09a" ljos={0.75} r={0.062} f={(i, t, o) => {
      if (slembi(i, 31) > I.current) return false; const j = Math.floor(slembi(i, 32) * BETA.length); if (lif(j) < 0.5) return false
      const u = (slembi(i, 33) + t * 0.13) % 1, p = BETA[j].p, k = mjuk(0, 0.5, u), x0 = p.x * S.current
      o.position.set(u < 0.5 ? x0 : x0 + (u - 0.5) * 13, lerp(p.y * S.current + MID[1], AED - 0.1 + (slembi(i, 34) - 0.5) * 0.9, k), lerp(Math.abs(p.z) + 0.3, 0.1, k)); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 6))
    }} />
    <Agnir n={95} litur="#f4f7ff" ljos={0.14} f={(i, t, o) => { if (slembi(i, 41) > G.current) return false; const u = (slembi(i, 42) + t * 0.035) % 1; o.position.set((u - 0.5) * 14, AED + (slembi(i, 43) - 0.5) * 1.15, 0.2); o.rotation.set(0, t + i, i); o.scale.setScalar(0.85 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={sex} attach="geometry" /></Agnir>
    <Merki position={[-3.4, AED + 0.75, 0.2]} texti={e.sykur > 0.75 ? 'Hár blóðsykur' : e.sykur > 0.45 ? 'Blóðsykur að hækka' : 'Eðlilegur blóðsykur'} flokkur={e.sykur > 0.45 ? 'fremst' : ''} />
    <Merki position={[1.9 * e.staerd, -0.2, 1]} hlid={60} texti={e.merki} flokkur="lina fremst" /><Merki position={[0, -3.5, 0.6]} texti="Briseyja" flokkur="daufur" />
  </group>
}
