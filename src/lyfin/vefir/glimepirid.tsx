import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, OpinFruma, Kjarni, Skurdur, Blodrur, lerp } from './sameiginlegt/grunnur'

const LYF = '#ff8fb0', KAL = '#ffc24a'
/* ---------- Betafruman: kalíumgöngin ráða losun insúlíns ---------- */
const VG: P3[] = [-3, -1.2, 0.6, 2.4].map((x, i) => [x, 1.02, -0.25 - (i % 2) * 0.3]), BKORN = 40
/** Sykurinn sveiflast. Án lyfs losnar insúlín aðeins þegar hann er hár. Með lyfi eru göngin alltaf lokuð og losunin heldur áfram þegar sykurinn er lágur. */
export function Beta({ lyf }: Senueigindi) {
  const g = useNet('mark-glimepirid'), L = useMjukt(lyf ? 1 : 0, 0.9), vid = useVef({ a: '#7fa8c8', b: '#33506e', tid: 2.4, hryf: 0.03 }), hylki = useVef({ a: '#cfe8b0', b: '#5f8a58', tid: 3, hryf: 0.02, gljai: 0.7 })
  const sykur = useRef(1), t0 = useRef<number | null>(null), [har, setHar] = useState(true), harR = useRef(true)
  useEffect(() => { t0.current = null }, [lyf])
  const sex = useMemo(() => { const s = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 6); s.rotateX(Math.PI / 2); return s }, [])
  useFrame(({ clock }) => {
    t0.current ??= clock.elapsedTime; const w = ((clock.elapsedTime - t0.current) % 16) / 16
    sykur.current = w < 0.55 ? 1 - mjuk(0.45, 0.55, w) : mjuk(0.92, 1, w); const h = sykur.current > 0.5; if (h !== harR.current) { harR.current = h; setHar(h) }
  })
  /** Hve mikið losnar: sykurinn einn án lyfs, en með lyfi heldur losunin áfram. */
  const losun = () => Math.max(sykur.current, 0.8 * L.current)
  /** Hve lokuð göngin eru: ATP lokar þeim þegar sykur er hár, lyfið alltaf. */
  const lokud = () => Math.max(sykur.current, L.current)
  const heim = (i: number): P3 => [-3.6 + (i % 10) * 0.8 + (slembi(i, 2100) - 0.5) * 0.45, -0.35 - Math.floor(i / 10) * 0.72 + (slembi(i, 2101) - 0.5) * 0.35, -0.5 + slembi(i, 2102) * 0.5]
  const fer = (i: number, t: number) => (slembi(i, 2103) > 0.6 ? -1 : (slembi(i, 2104) + t * 0.16) % 1)
  // Með lyfi fellur blóðsykurinn lægra en án þess á lágu köflunum.
  const glukosi = () => sykur.current * (1 - 0.65 * L.current * (1 - sykur.current)) + (1 - sykur.current) * 0.14 * (1 - L.current)
  return <group position={[0.7, 0.15, 0]}>
    <group position={[0, 2.6, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={20} /></group>
    <OpinFruma x={0} y={-1.4} w={9.2} h={4.9} a="#7d6a8c" b="#43355a" himna="#d9b6d0" />{[-8.3, 8.3].map((x) => <OpinFruma key={x} x={x} y={-1.4} w={6.8} h={4.9} a="#7d6a8c" b="#43355a" himna="#c2a0ba" />)}
    <Kjarni p={[2.7, -2.6, -0.8]} r={0.85} />
    {VG.map((p, i) => <group key={i} position={p} scale={0.14}><mesh geometry={g.mark} material={vid} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#c8dcee" /></group>)}
    {/* Kalíum lekur út um opin göng */}
    <Agnir n={32} litur={KAL} ljos={0.7} r={0.075} f={(i, t, o) => {
      const opid = 1 - lokud(); if (slembi(i, 2105) > opid * 1.1) return false
      const p = VG[i % 4], u = (slembi(i, 2106) + t * 0.35) % 1; o.position.set(p[0] + (slembi(i, 2107) - 0.5) * 0.25 * (1 + u * 3), lerp(0.2, 2, u), 0.4); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5))
    }} />
    <Blodrur n={BKORN} e={hylki} f={(i, t, o) => { const h = heim(i), u = fer(i, t), k = u < 0 ? 0 : mjuk(0, 0.45, u) * losun(); o.position.set(h[0] + 0.04 * Math.sin(t + i), lerp(h[1], 0.75, k) + 0.04 * Math.cos(t * 1.2 + i), lerp(h[2], 0.1, k)); o.scale.setScalar(u < 0 ? 1 : u < 0.5 || losun() < 0.5 ? 1 : Math.max(0.001, mjuk(0.75, 1, u))) }} />
    <Agnir n={BKORN * 6} litur="#7df09a" ljos={0.7} r={0.07} f={(i, t, o) => { const b = Math.floor(i / 6), u = fer(b, t), l = losun(); if (u < 0.47 || l < 0.35 || slembi(b, 2108) > l * 1.4) return false; const k = (u - 0.47) / 0.53, h = heim(b); o.position.set(h[0] + (slembi(i, 2109) - 0.5) * (0.3 + k * 2.2) + k * 0.8, lerp(0.8, 2.4 + slembi(i, 2110) * 0.7, mjuk(0, 0.7, k)), 0.35); o.scale.setScalar(Math.min(1, k * 8, (1 - k) * 5) * l) }} />
    <Agnir n={80} litur="#f4f7ff" ljos={0.12} f={(i, t, o) => { if (slembi(i, 2111) > 0.06 + 0.94 * glukosi()) return false; const u = (slembi(i, 2112) + t * 0.035) % 1; o.position.set((u - 0.5) * 14, 2.6 + (slembi(i, 2113) - 0.5) * 1.25, 0.35); o.rotation.set(0, t + i, i); o.scale.setScalar(0.85 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={sex} attach="geometry" /></Agnir>
    {/* Lyfið situr á SUR1 */}
    <Agnir n={8} litur={LYF} ljos={0.8} f={(i, t, o) => { if (L.current < 0.03) return false; const p = VG[i % 4], k = mjuk(0, 1, L.current); o.position.set(p[0] + (i < 4 ? -0.32 : 0.32), lerp(2.6, p[1] - 0.05, k), p[2] + 0.45); o.rotation.set(0, 0, 0.3 + t * 0.2); o.scale.setScalar(k) }}><capsuleGeometry args={[0.06, 0.16, 8, 14]} /></Agnir>
    <Merki position={[-3.2, 3.4, 0]} texti={har ? 'Hár blóðsykur' : lyf ? 'Of lágur blóðsykur' : 'Lágur blóðsykur'} flokkur={har ? 'fremst' : lyf ? 'fremst' : ''} />
    <Merki position={[1.4, 1.75, 0.3]} hlid={70} texti={har ? 'Insúlín losnar' : lyf ? 'Insúlín losnar samt' : 'Losunin stoppar'} flokkur={!har && lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[VG[2][0] + 0.3, 1.0, 0.4]} hlid={-30} texti={lokud() > 0.5 && !har ? 'Göngin lokuð' : har ? 'ATP lokar göngunum' : 'Kalíum lekur út'} flokkur="lina daufur" />
  </group>
}
