import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Heili, lysa, stada, Svid, useSima, type P3 } from './sameiginlegt/Heilanet'

const DAGAR = 28, jafnt = (h: number, d: number) => (i: number) => h + d * (slembi(i, 91) - 0.5)
const lota = (fra: number, til: number, h: number) => (i: number) => i >= fra && i <= til ? h + 1.5 * (slembi(i, 92) - 0.5) : 8.4 + 1.2 * (slembi(i, 91) - 0.5)
/** svefn: tímar á sólarhring dag fyrir dag. skyr: hve skýr vakan er. vaka: boð frá heilastofni. liggur: manneskjan er í rúminu. */
const STIG = [
  { svefn: jafnt(8.3, 0.9), skyr: () => 1, vaka: 1, liggur: 0, sef: false, m: 'Skýr á daginn', t: 'Um 8 tímar á nóttu' },
  { svefn: jafnt(11.6, 1), skyr: () => 0.12, vaka: 0.4, liggur: 0, sef: false, m: 'Syfja allan daginn', t: 'Um 11 til 12 tímar, alla daga' },
  { svefn: jafnt(11.6, 1), skyr: () => 0.12, vaka: 0.2, liggur: 0.82, sef: false, m: 'Vaknar en ringlast', t: 'Langur svefn endurnærir ekki' },
  { svefn: lota(8, 19, 18.8), skyr: (i: number) => (i >= 8 && i <= 19 ? 0 : 1), vaka: 0.08, liggur: 1, sef: true, m: 'Sefur mestallan sólarhringinn', t: 'Lota í 12 daga' },
  { svefn: lota(0, 3, 18.6), skyr: (i: number) => (i <= 3 ? 0 : 1), vaka: 1, liggur: 0, sef: false, m: 'Aftur skýr', t: 'Lotunni lauk og svefninn jafnaði sig' },
  { svefn: jafnt(11, 1), skyr: () => 0.75, vaka: 0.85, liggur: 0, sef: false, m: 'Betri vaka á daginn', t: 'Svefninn er enn langur en vakan skýrari' },
  { svefn: lota(12, 16, 17.5), skyr: (i: number) => (i >= 12 && i <= 16 ? 0 : 1), vaka: 0.8, liggur: 0, sef: false, m: 'Lengra á milli lota', t: 'Styttri lota' },
]
const B = 0.285, H = 1.95, Y0 = -3, SKYR = new THREE.Color('#ffc46a'), THOKA = new THREE.Color('#6d6058')
const R: P3 = [0.03, 6.62, -0.12], BRAUTIR: P3[][] = [[R, [0.06, 6.9, 0.05], [0.16, 7.2, 0.45], [0.2, 7.45, 0.62]], [R, [0.08, 7.05, 0], [0.22, 7.62, 0.05]], [R, [0.06, 6.95, -0.2], [0.18, 7.35, -0.62]]]

/** Fjórar vikur af svefni sem súlur, heilinn með vökuboðin og manneskja sem er á fótum eða í rúminu. */
export function Dagatalid(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), L = useMjukt(a.liggur, 1.1), fig = useRef<THREE.Group>(null), saeng = useRef<THREE.Group>(null), T = useRef(0)
  const S = useMemo(() => ({ h: Float32Array.from({ length: DAGAR }, (_, i) => a.svefn(i)), k: Float32Array.from({ length: DAGAR }, (_, i) => a.skyr(i)) }), [])
  const g = useMemo(() => ({ dyna: new RoundedBoxGeometry(2.7, 0.32, 1.15, 6, 0.12), grind: new RoundedBoxGeometry(2.86, 0.18, 1.25, 4, 0.06), gafl: new RoundedBoxGeometry(0.14, 1.05, 1.25, 4, 0.06), koddi: new RoundedBoxGeometry(0.5, 0.2, 0.85, 8, 0.1), saeng: new RoundedBoxGeometry(1.5, 0.5, 1.1, 10, 0.22) }), [])
  const m = useMemo(() => ({ hv: lysa('#d8d2e4', 0.04), vid: lysa('#6a4a3a', 0.03), sg: lysa('#4a62b0', 0.06) }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), k = Math.min(1, d * 2.6); T.current += d
    for (let i = 0; i < DAGAR; i++) { S.h[i] += (a.svefn(i) - S.h[i]) * k; S.k[i] += (a.skyr(i) - S.k[i]) * k }
    const l = L.current; if (fig.current) { fig.current.rotation.z = (Math.PI / 2) * l; fig.current.position.set(1.12, 0.32 * l - 0.12 * (1 - l), 0.62 * (1 - l) + 0.05) }
    if (saeng.current) { saeng.current.scale.set(1, 0.45 + 0.55 * l + 0.025 * l * Math.sin(T.current * 1.4), 1); saeng.current.position.x = 0.42 + 0.1 * (1 - l) }
  })
  const x = (i: number) => (i - (DAGAR - 1) / 2) * B
  return <Svid>
    <Heili p={[-1.75, 1.95, 0]} s={1.95} ljos={{ midheili: ['#ffc46a', a.vaka * 0.7], undirstuka: ['#ffc46a', a.vaka * 0.5], stuka: ['#ffc46a', a.vaka * 0.6] }} leidir={BRAUTIR.map((k) => ({ k, litur: '#ffc46a', magn: a.vaka, hradi: 0.1 + 0.2 * a.vaka, n: 40 }))}
      merki={[{ p: R, t: a.vaka > 0.7 ? 'Vökuboð' : 'Veik vökuboð', hlid: sima ? -30 : -90, f: a.vaka > 0.7 ? 'daufur' : 'fremst', sima: true }]} />
    <group position={[1.75, 0.95, 0]}>
      <mesh geometry={g.dyna} material={m.hv} raycast={ekki} /><mesh geometry={g.grind} material={m.vid} position={[0, -0.24, 0]} raycast={ekki} /><mesh geometry={g.gafl} material={m.vid} position={[-1.42, 0.12, 0]} raycast={ekki} /><mesh geometry={g.koddi} material={m.hv} position={[-1, 0.24, 0]} raycast={ekki} />
      <group ref={saeng} position={[0.42, 0.2, 0.06]}><mesh geometry={g.saeng} material={m.sg} position={[0, 0.14, 0]} raycast={ekki} /></group>
      <group ref={fig}><Barn fullord sofandi={a.sef} s={1.28} snun={[0, -0.15, 0]} bolur="#7a6ab0" buxur="#4a5a8a" stelling={(t) => { const o = 1 - a.vaka, u = a.liggur === 0 ? o * (0.32 + 0.2 * Math.max(0, Math.sin(t * 0.8))) : 0.1; return { hofud: u, armarF: a.liggur > 0.5 ? 0.35 : 0.03 * Math.sin(t) } }} hreyfa={(q, t) => { q.rotation.x = 0.02 * Math.sin(t * 1.2) }} /></group>
      <Merki position={[-0.35, 2.05, 0]} texti={a.m} flokkur={a.vaka < 0.5 ? 'fremst' : ''} />
    </group>
    <Agnir n={DAGAR} litur="#5f7fe0" ljos={0.18} f={(i, _t, o) => { const h = (S.h[i] / 24) * H; o.position.set(x(i), Y0 + h / 2, 0.2); o.scale.set(1, h, 1) }}><boxGeometry args={[0.2, 1, 0.24]} /></Agnir>
    <Agnir n={DAGAR} litur="#ffffff" ljos={0.12} lita={(i, c) => { c.copy(THOKA).lerp(SKYR, S.k[i]) }} f={(i, _t, o) => { const h = (1 - S.h[i] / 24) * H; o.position.set(x(i), Y0 + H - h / 2 + 0.03, 0.2); o.scale.set(1, h, 1) }}><boxGeometry args={[0.2, 1, 0.24]} /></Agnir>
    <Merki position={[0, Y0 + H + 0.32, 0.3]} texti={a.t} flokkur={e.stig || e.s ? 'fremst' : ''} />
    <Merki position={[x(0) + 0.3, Y0 - 0.25, 0.3]} texti="Dagur 1" flokkur="daufur" /><Merki position={[x(27) - 0.3, Y0 - 0.25, 0.3]} texti="Dagur 28" flokkur="daufur" />
  </Svid>
}
