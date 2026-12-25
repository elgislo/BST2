import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Heili, lysa, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** thr: styrkur þráðar til þess fullorðna sem er kyrr, gestir: fólk sem kemur og fer, ferd: hvernig barnið hreyfist, kall: boð barnsins. */
const STIG = [
  { thr: 1, gestir: 0, kyrr: 1, ferd: 'fer', kall: 1, mandla: 0.12, fram: 0.6, t: 'Fer út og kemur aftur', f: '' },
  { thr: 0, gestir: 1, kyrr: 0, ferd: 'snyr', kall: 0.05, mandla: 0.8, fram: 0.15, t: 'Leitar ekki til neins', f: 'fremst' },
  { thr: 0, gestir: 1, kyrr: 0, ferd: 'alla', kall: 0.7, mandla: 0.6, fram: 0.12, t: 'Fer til hvers sem er', f: 'fremst' },
  { thr: 0.6, gestir: 0, kyrr: 1, ferd: 'nalgast', kall: 0.5, mandla: 0.4, fram: 0.35, t: 'Einhver svarar alltaf', f: '' },
  { thr: 0.9, gestir: 0, kyrr: 1, ferd: 'fer', kall: 0.9, mandla: 0.2, fram: 0.5, t: 'Þorir lengra frá', f: '' },
]
const GY = -2.45, FX = -1.9
/** Barn og fullorðinn með þráð á milli sín. Í vanrækslu fer fólk hjá en enginn þráður myndast. */
export function Thradurinn(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), TH = useMjukt(a.thr, 0.6), G = useMjukt(a.gestir, 1.2), KY = useMjukt(a.kyrr, 1), K = useMjukt(a.kall, 1), barn = useRef<THREE.Group>(null), kyrr = useRef<THREE.Group>(null), gest = useRef<(THREE.Group | null)[]>([]), x = useRef(1), gx = useRef([0, 0, 0]), m = useMemo(() => ({ golf: lysa('#3a2f56', 0.03) }), [])
  useFrame(({ clock }, dt0) => {
    const t = clock.elapsedTime, dt = Math.min(dt0, 0.05), k = Math.min(1, dt * 2)
    gx.current.forEach((_, i) => { const u = (t * 0.075 + i / 3) % 1; gx.current[i] = -4.4 + 8.8 * u; const q = gest.current[i]; if (q) { q.position.set(gx.current[i], 0, -0.75 - 0.35 * i); q.scale.setScalar(Math.max(0.001, G.current * Math.min(1, u * 10, (1 - u) * 10))) } })
    let mark = 1.1; if (a.ferd === 'fer') mark = 1.1 + 1.9 * Math.sin(t * 0.55); else if (a.ferd === 'snyr') mark = 2.1; else if (a.ferd === 'nalgast') mark = -0.35 + 0.35 * Math.sin(t * 0.5); else { const n = Math.floor(t / 2.6) % 3; mark = Math.max(-2.6, Math.min(3.2, gx.current[n] + 0.55)) }
    const fyrir = x.current; x.current += (mark - x.current) * k; if (barn.current) { barn.current.position.x = x.current; const v = (x.current - fyrir) / Math.max(dt, 0.001), sn = a.ferd === 'snyr' ? 2.5 : Math.abs(v) > 0.15 ? Math.sign(v) * 1.2 : -0.9; barn.current.rotation.y += (sn - barn.current.rotation.y) * k }
    if (kyrr.current) kyrr.current.scale.setScalar(Math.max(0.001, KY.current))
  })
  const ganga = (t: number) => ({ haegri: 0.4 * Math.sin(t * 3), vinstri: -0.4 * Math.sin(t * 3), armarF: 0.12 })
  return <Svid>
    <Heili p={[2.2, 1.7, -0.3]} s={1.3} blik={a.mandla > 0.5 ? 0.8 : 0.2} ljos={{ mandla: ['#ff7a6a', a.mandla], ennisblad: ['#ffcf7a', a.fram * 0.7] }} merki={[{ p: [0.25, 6.87, 0.1], t: 'Mandla', hlid: sima ? -20 : -80, f: a.mandla > 0.5 ? 'fremst' : 'daufur' }, { p: [0.15, 7.45, 0.6], t: 'Framheili', hlid: sima ? 20 : 45 }]} />
    <mesh position={[0, GY - 0.08, -0.3]} scale={[1, 0.035, 0.42]} material={m.golf} raycast={ekki}><sphereGeometry args={[4.5, 80, 30]} /></mesh>
    <group ref={kyrr} position={[FX, GY, 0]}><Barn fullord s={1.95} snun={[0, 0.85, 0]} bolur="#5f8f8a" buxur="#3d4666" har="#7a4a2c" stelling={(t) => ({ armarF: 0.55 + 0.2 * Math.sin(t * 1.2), armarU: 0.12, hofud: 0.22 })} /></group>
    <group position={[0, GY, 0]}>{[0, 1, 2].map((i) => <group key={i} ref={(q) => { gest.current[i] = q }}><Barn fullord s={1.9} snun={[0, 1.35, 0]} bolur={['#5c5674', '#4e5670', '#655268'][i]} buxur="#3a3650" har="#2e2838" hud="#85788c" stelling={(t) => ganga(t + i)} /></group>)}</group>
    <group ref={barn} position={[1, GY, 0.35]}><Barn s={1.75} bolur={a.ferd === 'snyr' ? '#6f7898' : '#d8905a'} stelling={(t) => a.ferd === 'snyr' ? { hofud: 0.55, armarF: 0.1 } : a.ferd === 'nalgast' ? { armarF: 0.7 + 0.3 * Math.sin(t * 1.6), hofud: -0.2 } : { ...ganga(t * 1.4), armarF: a.ferd === 'alla' ? 1.1 : 0.4 }} /></group>
    <Agnir n={110} litur="#ffcf7a" ljos={0.45} f={(i, t, o) => { const u = i / 109, s = TH.current; if (s < 0.03 || u > s * 1.7) return false; const X = FX + 0.35 + (x.current - FX - 0.45) * u, br = Math.abs(x.current - FX); o.position.set(X, GY + 2.15 - 0.72 * u - Math.max(0.05, 0.75 - 0.12 * br) * Math.sin(Math.PI * u) * 0.6 + 0.03 * Math.sin(t * 2 + u * 9), 0.2 + 0.2 * u); o.scale.setScalar((0.55 + 0.6 * s) * (1 + 0.5 * Math.max(0, Math.sin(u * 14 - t * 4)))) }}><sphereGeometry args={[0.042, 14, 10]} /></Agnir>
    <Agnir n={36} litur={a.thr > 0.3 ? '#8fd0ff' : '#7a7596'} ljos={0.35} r={0.045} f={(i, t, o) => { if (slembi(i, 1) > K.current) return false; const u = (slembi(i, 2) + t * 0.32) % 1, h = 2.2 + (slembi(i, 3) - 0.5) * 1.3, r = 0.35 + 1.15 * u; o.position.set(x.current + r * Math.cos(h), GY + 1.75 + r * 0.75 * Math.sin(h), 0.4); o.scale.setScalar((1 - u) * Math.min(1, u * 8)) }} />
    {a.ferd === 'alla' && [0, 1, 2].map((j) => <Agnir key={j} n={36} litur="#a08a68" ljos={0.12} r={0.022} f={(i, _t, o) => { const u = i / 35, d = Math.abs(gx.current[j] - x.current); if (d > 2.4) return false; o.position.set(x.current + (gx.current[j] - x.current) * u, GY + 1.45 + 0.7 * u - 0.25 * Math.sin(Math.PI * u), 0.3 - (1 + 0.35 * j) * u); o.scale.setScalar(1 - d / 2.4) }} />)}
    <Merki position={[-0.8, 1.6, 0]} texti={a.t} flokkur={a.f} />
    {a.kyrr > 0 && <Merki position={[FX, GY - 0.32, 0.3]} texti={a.ferd === 'nalgast' ? 'Sama manneskjan' : 'Örugg höfn'} flokkur="daufur" />}{a.gestir > 0 && <Merki position={[-2.4, GY - 0.32, 0.3]} texti="Alltaf nýtt fólk" flokkur="daufur" />}
  </Svid>
}
