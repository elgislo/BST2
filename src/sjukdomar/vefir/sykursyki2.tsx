import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { Blodrur, Kjarni, lerp, OpinFruma, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Briseyjan, type Eyja } from './sameiginlegt/briseyja'

/* ---------- Vöðvafruman og sykurdyrnar ---------- */
const VID = [-3.4, -1.15, 1.15, 3.4], DYR = [-4, -2.7, -1.9, -0.45, 0.45, 1.9, 2.7, 4], HIM = 1.02, BL = (i: number): P3 => [DYR[i] * 0.92, -1.25 - (i % 3) * 0.5, -0.1]
/** s er 0 heilbrigt og 1 insúlínviðnám. */
export function Vidnam({ s }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), V = useMjukt(s, 0.7), vid = useVef({ a: '#8fb0ff', b: '#3f559e', tid: 3, hryf: 0.03 }), blodra = useVef({ a: '#cfd8f0', b: '#7a86b0', tid: 3, hryf: 0.015, gljai: 0.7 }), dyr = useVef({ a: '#4fd6e8', b: '#1f7a94', tid: 3, hryf: 0.02, gljai: 0.6 }), fita = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffe08a', roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.92 }), [])
  const sex = useMemo(() => { const g = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 6); g.rotateX(Math.PI / 2); return g }, []), hringur = useMemo(() => new THREE.TorusGeometry(0.25, 0.105, 18, 36).rotateX(Math.PI / 2), [])
  /** Hve mikið dyr i er komin út í himnuna. Við viðnám komast aðeins tvær út. */
  const ute = (i: number) => (i === 2 || i === 5 ? 1 : 1 - mjuk(0.1 + 0.08 * i, 0.4 + 0.08 * i, V.current))
  return <group position={sima ? [0.2, 0.9, 0] : [0.85, 0.2, 0]} scale={sima ? 0.6 : 0.8}>
    <group position={[0, 2.95, -0.6]}><Aedabutur y={0} r={0.9} l={15} korn={16} /></group>
    <OpinFruma y={-1.35} w={11.6} h={4.8} a="#8a3f46" b="#4e1f28" himna="#e0a09a" /><Kjarni p={[4.2, -2.5, -0.8]} r={0.72} />
    {/* Vöðvaþræðir */}
    {[-2.75, -3.15].map((y) => <mesh key={y} position={[-0.8, y, -0.5]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.13, 7.4, 8, 20]} /><meshPhysicalMaterial color="#c65a50" roughness={0.5} clearcoat={0.3} /></mesh>)}
    {VID.map((x) => <group key={x} position={[x, HIM, 0.1]}>{[-1, 1].map((h) => <group key={h}><mesh material={vid} position={[h * 0.17, 0.02, 0]} raycast={() => null}><capsuleGeometry args={[0.1, 0.62, 10, 20]} /></mesh><mesh material={vid} position={[h * 0.26, 0.5, 0]} rotation={[0, 0, -h * 0.6]} raycast={() => null}><capsuleGeometry args={[0.13, 0.22, 10, 20]} /></mesh></group>)}</group>)}
    {/* Dyrnar og blöðrurnar sem flytja þær */}
    <Agnir n={8} litur="#4fd6e8" ljos={0.12} f={(i, t, o) => { const k = ute(i), b = BL(i); o.position.set(lerp(b[0], DYR[i], k), lerp(b[1], HIM, k) + 0.02 * Math.sin(t * 1.5 + i), lerp(0.25, 0.12, k)); o.rotation.set(lerp(0.7, 0.35, k), 0, 0) }}><primitive object={hringur} attach="geometry" /></Agnir>
    <Blodrur n={8} e={blodra} f={(i, t, o) => { const k = ute(i), b = BL(i); o.position.set(b[0], lerp(b[1], HIM - 0.35, k) + 0.02 * Math.sin(t * 1.5 + i), b[2]); o.scale.setScalar(Math.max(0.001, 1.5 * (1 - mjuk(0.7, 1, k)))) }} />
    {/* Fita sem safnast fyrir í frumunni */}
    <Blodrur n={20} e={fita} f={(i, t, o) => { const k = mjuk(slembi(i, 1) * 0.6, slembi(i, 1) * 0.6 + 0.4, V.current); o.position.set((slembi(i, 2) - 0.55) * 9, -1.5 - slembi(i, 3) * 1.9, 0.1 + 0.05 * Math.sin(t + i)); o.scale.setScalar(Math.max(0.001, k * (0.5 + 0.9 * slembi(i, 4)))) }} />
    {/* Insúlín á viðtökunum og í blóðinu */}
    <Agnir n={46} litur="#7df09a" ljos={0.75} r={0.1} f={(i, t, o) => { if (i < 4) { o.position.set(VID[i], HIM + 0.78 + 0.03 * Math.sin(t * 2 + i), 0.15); return } if (i > lerp(20, 45, V.current)) return false; const u = (slembi(i, 5) + t * 0.05) % 1; o.position.set((u - 0.5) * 14, 2.35 + slembi(i, 6) * 1.2, 0.15); o.scale.setScalar(0.8 * Math.min(1, u * 10, (1 - u) * 10)) }} />
    {/* Boðin frá viðtakanum inn í frumuna */}
    <Agnir n={72} litur="#ffe27a" ljos={0.9} r={0.055} f={(i, t, o) => { if (slembi(i, 7) > 1 - 0.85 * V.current) return false; const u = (slembi(i, 8) + t * 0.25) % 1, x = VID[i % 4]; o.position.set(x + (slembi(i, 9) - 0.5) * 2.4 * u, HIM - 0.45 - u * 1.7, 0.4); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {/* Glúkósi: annaðhvort inn um dyr eða áfram í blóðinu */}
    <Agnir n={120} litur="#f4f7ff" ljos={0.16} f={(i, t, o) => {
      o.rotation.set(0, t + i, i); const d = i % 8, u = (slembi(i, 10) + t * 0.09) % 1
      if (i < 64) { if (ute(d) < 0.95) return false; const k = mjuk(0.05, 0.75, u); o.position.set(lerp(DYR[d] + (slembi(i, 11) - 0.5) * 2, DYR[d] + (slembi(i, 12) - 0.5) * (u > 0.6 ? 1.6 * (u - 0.6) * 2.5 : 0), mjuk(0, 0.4, u)), lerp(2.7, -0.9 - slembi(i, 13), k), 0.3); o.scale.setScalar(0.8 * Math.min(1, u * 9, (1 - u) * 6)); return }
      if (slembi(i, 14) > 0.3 + 0.7 * V.current) return false; const w = (slembi(i, 15) + t * 0.03) % 1; o.position.set((w - 0.5) * 14, 2.95 + (slembi(i, 16) - 0.5) * 1.3, 0.2); o.scale.setScalar(0.85 * Math.min(1, w * 12, (1 - w) * 12))
    }}><primitive object={sex} attach="geometry" /></Agnir>
    <Merki position={[-3.6, 3.75, 0.2]} texti={s > 0.5 ? 'Sykurinn situr eftir í blóðinu' : 'Blóð'} flokkur={s > 0.5 ? 'fremst' : 'daufur'} /><Merki position={[3.4, 1.5, 0.2]} hlid={40} texti="Insúlínviðtaki" flokkur="lina" /><Merki position={s > 0.5 ? [DYR[7] * 0.92, BL(7)[1], 0.3] : [DYR[7], HIM, 0.3]} hlid={55} texti={s > 0.5 ? 'Dyrnar bíða inni' : 'Sykurdyr'} flokkur="lina fremst" /><Merki position={[-3.9, -0.1, 0.4]} texti="Vöðvafruma" flokkur="daufur" />
  </group>
}

/* ---------- Briseyjan í fimm stigum ---------- */
const STIG: Eyja[] = [
  { beta: 1, staerd: 0.92, insulin: 0.4, sykur: 0.22, mylildi: 0, tfrumur: 0, merki: 'Mátulega mikið insúlín' },
  { beta: 1, staerd: 1.12, insulin: 1, sykur: 0.26, mylildi: 0, tfrumur: 0, merki: 'Stærri eyja, meira insúlín' },
  { beta: 0.8, staerd: 1.06, insulin: 0.6, sykur: 0.58, mylildi: 0, tfrumur: 0, merki: 'Insúlínið dugar ekki' },
  { beta: 0.52, staerd: 1, insulin: 0.42, sykur: 0.85, mylildi: 0.35, tfrumur: 0, merki: 'Færri betafrumur' },
  { beta: 0.3, staerd: 0.98, insulin: 0.28, sykur: 1, mylildi: 1, tfrumur: 0, merki: 'Mýlildi á milli frumna' },
]
export const Briseyja = ({ stig }: Senueigindi) => <Briseyjan e={STIG[stig]} />
