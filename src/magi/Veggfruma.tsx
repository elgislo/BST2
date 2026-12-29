import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../hormon/Ahrif'
import { Kjarni, OpinFruma } from '../lyfin/vefir/sameiginlegt/grunnur'
import { SELLA, veggur } from '../lyfin/vefir/sameiginlegt/saltsyrufruma'
import { useMjukt, useNet, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import type { P3 } from './form'

/** Veggfruman býr til saltsýru, eitt skref í einu. */
export const SKREF = [
  { n: 'Maginn þarf sterka sýru', x: 'Sýran drepur margar bakteríur í matnum og kveikir á pepsíni, sem klippir sundur prótein. Veggfruman býr hana til úr koltvísýringi og vatni. Ensímið kolsýruanhýdrasi flýtir því að þau verði að vetnisjón og bíkarbónati.', b: '464, 465; Gu 777, 778' },
  { n: 'Dælan', x: 'Prótónudælan ýtir vetnisjónum út í rásina og tekur kalíum inn í staðinn. Þetta kostar mikla orku, því vetnisjónirnar verða um þremur milljón sinnum fleiri en í jafnmiklu slagæðablóði.', b: 'Gu 777' },
  { n: 'Bíkarbónat út í blóðið', x: 'Bíkarbónatið verður afgangs. Það er basískt og fer út hinum megin í skiptum fyrir klóríð. Blóðið sem fer frá maganum er því basískara en blóðið sem kom.', b: 'Gu 777, 778' },
  { n: 'Klóríð fylgir', x: 'Klóríð fer í gegnum frumuna og út um göng í rásina. Þar mætast vetni og klóríð. Saman eru þau saltsýra.', b: 'Gu 778' },
  { n: 'Vatnið eltir', x: 'Jónirnar í rásinni draga til sín vatn með osmósu. Vökvinn sem rennur út er með sýrustig um 0,8. Í matnum þynnist hann í um 2 til 3, og þar vinnur pepsín best.', b: 'Gu 777, 778, 791' },
]
const DAELUR: { p: P3; a: number }[] = [...[1.45, 0.65, -0.15].flatMap((y) => [{ p: [-0.78, y, -0.3] as P3, a: -Math.PI / 2 }, { p: [0.78, y, -0.3] as P3, a: Math.PI / 2 }]), { p: [-0.36, -1.02, -0.3], a: -0.5 }, { p: [0.36, -1.02, -0.3], a: 0.5 }]
const GONG: P3[] = [[-0.73, 1.05, -0.1], [0.73, 1.05, -0.1], [-0.72, 0.25, -0.1], [0.72, 0.25, -0.1]]
const HVATBERAR = [[-2.3, 0.3, 0.4], [2.35, 0.5, -0.5], [2.15, -0.75, 0.3], [-2.25, 1.2, -0.3], [1.95, 1.35, 0.2]]
const JON = { h: '#e6ff4a', k: '#b48cff', hco: '#6fd8ff', cl: '#7fe08a', co: '#c8b8b0', vatn: '#4a9cff' }
const ab = slembi, sg = (i: number) => (i % 2 ? 1 : -1)
function Straumur({ n, litur, r = 0.07, f, a, hradi = 0.16 }: { n: number; litur: string; r?: number; f: (i: number) => P3[]; a: () => number; hradi?: number }) {
  const L = useMemo(() => Array.from({ length: n }, (_, i) => new THREE.CatmullRomCurve3(f(i).map((p) => new THREE.Vector3(...p)), false, 'centripetal')), [])
  return <Agnir n={n} litur={litur} ljos={0.75} r={r} f={(i, t, o) => { const v = a(); if (v < 0.03) return false; const u = (slembi(i) + t * hradi * (0.85 + 0.3 * slembi(i, 9))) % 1; L[i].getPoint(u, o.position); o.scale.setScalar(v * Math.min(1, u * 9, (1 - u) * 9)) }} />
}
/** Efni sem lýsist upp í sínu skrefi. */
const useLjosefni = (a: string, b: string, a_skrefi: boolean) => { const m = useVef({ a, b, tid: 2.4, hryf: 0.03 }); useFrame((_, dt) => { m.emissive.copy(m.color); m.emissiveIntensity += ((a_skrefi ? 0.4 : 0.05) - m.emissiveIntensity) * Math.min(1, dt * 5) }); return m }
export type Bil = '' | 'daela' | 'eydd'
export function Veggfruma({ skref: s, bilun = '' }: { skref: number; bilun?: Bil }) {
  const skref = bilun === 'daela' ? 1 : bilun ? -1 : s, stopp = bilun !== ''
  const g = useNet('mark-omeprazol'), hm = useVef({ a: '#e0a0b8', b: '#a5567a', tid: 3, hryf: 0.012, gljai: 0.6 }), um = useVef({ a: '#8a4058', b: '#4a1f3a', tid: 1.4, hryf: 0.03, gljai: 0.2 }), hv = useVef({ a: '#e88a5a', b: '#8e3a24', tid: 4, hryf: 0.03, gljai: 0.6 })
  const en = useLjosefni('#e58fd0', '#8e3a7c', skref === 0), da = useLjosefni('#f0c25a', '#9a6a1e', skref === 1), sk = useLjosefni('#5ab8d8', '#24687e', skref === 2), go = useLjosefni('#7fcf86', '#3a7c46', skref === 3)
  const vg = useMemo(() => veggur(SELLA, 1.5), []), bak = useMemo(() => new THREE.ShapeGeometry(new THREE.Shape(new THREE.CatmullRomCurve3(SELLA.map((p) => new THREE.Vector3(...p)), false, 'centripetal').getSpacedPoints(160).map((p) => new THREE.Vector2(p.x, p.y)))), [])
  const styrkur = (k: number) => (stopp && (k > 0 || bilun === 'eydd') ? 0 : skref < k ? 0 : skref === k ? 1 : 0.55), a0 = useMjukt(styrkur(0), 2.2), a1 = useMjukt(styrkur(1), 2.2), a2 = useMjukt(styrkur(2), 2.2), a3 = useMjukt(styrkur(3), 2.2), a4 = useMjukt(styrkur(4), 2.2)
  return <group position={[0.3, 0.15, 0]} scale={1.12}>
    <mesh geometry={bak} material={um} position={[0, 0, -1.45]} raycast={() => null} /><mesh geometry={vg} material={hm} position={[0, 0, -1.5]} raycast={() => null} />
    {[-6.5, 6.5].map((x) => <OpinFruma key={x} x={x} y={-0.25} w={6.2} h={5} d={1.5} a="#7c3a58" b="#4a1f3a" himna="#d794ae" />)}
    <Kjarni p={[-1.95, -1.45, -0.75]} r={0.55} />
    {HVATBERAR.map(([x, y, r], i) => <mesh key={i} position={[x, y, -0.85]} rotation={[0, 0, r + 1.2]} material={hv} raycast={() => null}><capsuleGeometry args={[0.17, 0.42, 10, 20]} /></mesh>)}
    {DAELUR.map((d, i) => <mesh key={i} position={d.p} rotation={[0, 0, d.a]} scale={0.115} geometry={g.mark} material={da} raycast={() => null} />)}
    {[-1.4, 1.4].map((x) => <mesh key={x} position={[x, -2.66, -0.3]} rotation={[0, 0, Math.PI]} scale={0.12} geometry={g.mark} material={sk} raycast={() => null} />)}
    {GONG.map((p, i) => <mesh key={i} position={p} rotation={[0, Math.PI / 2, 0]} material={go} raycast={() => null}><torusGeometry args={[0.13, 0.065, 16, 28]} /></mesh>)}
    {[[-1.15, -1.75], [1.25, -1.7]].map(([x, y], i) => <mesh key={i} position={[x, y, -0.35]} material={en} raycast={() => null}><icosahedronGeometry args={[0.24, 3]} /></mesh>)}
    <Straumur n={14} litur={JON.co} f={(i) => [[sg(i) * (1.2 + ab(i, 1)), -3.3, -0.2], [sg(i) * 1.9, -2.4, 0], [sg(i) * 1.2, -1.75, 0]]} a={() => a0.current} />
    <Straumur n={20} litur={JON.h} f={(i) => [[sg(i) * 1.2, -1.7, 0], [sg(i) * (1.5 + ab(i, 1) * 0.4), -0.8 + ab(i, 2), 0.05], [sg(i) * 1.05, DAELUR[i % 6].p[1], 0.05]]} a={() => a0.current * 0.9} />
    <Straumur n={70} litur={JON.h} r={0.065} f={(i) => { const d = DAELUR[i % 8].p, s = Math.sign(d[0]); return [[d[0] + s * 0.3, d[1], 0.1], [d[0] - s * 0.25, d[1], 0.1], [(ab(i, 1) - 0.5) * 0.7, Math.max(d[1] + 0.5, 1.2), 0], [(ab(i, 1) - 0.5) * 0.9, 2.4, 0], [(ab(i, 2) - 0.5) * 7, 3.2 + ab(i, 3), -0.6]] }} a={() => a1.current} />
    <Straumur n={26} litur={JON.k} f={(i) => { const d = DAELUR[i % 8].p, s = Math.sign(d[0]); return [[d[0] - s * 0.45, d[1] + 0.12, 0.15], [d[0] + s * 0.1, d[1] + 0.08, 0.2], [d[0] + s * 0.8, d[1] - 0.05, 0.1]] }} a={() => a1.current} hradi={0.3} />
    <Straumur n={30} litur={JON.hco} r={0.085} f={(i) => [[sg(i) * 1.2, -1.75, 0.1], [sg(i) * 1.45, -2.4, 0.1], [sg(i) * 1.4, -2.9, 0.1], [sg(i) * 1.6 + 2.5, -3.35, 0]]} a={() => a2.current} />
    <Straumur n={30} litur={JON.cl} f={(i) => [[sg(i) * 1.1 - 2, -3.35, 0], [sg(i) * 1.25, -2.9, 0.15], [sg(i) * 1.6, -2.2, 0.1], [sg(i) * (1.7 + ab(i, 1) * 0.5), -0.9, 0.05], [sg(i) * 1.3, i % 4 < 2 ? 1.05 : 0.25, 0.05]]} a={() => a2.current} />
    <Straumur n={44} litur={JON.cl} f={(i) => { const y = i % 4 < 2 ? 1.05 : 0.25; return [[sg(i) * 1.3, y, 0.1], [sg(i) * 0.4, y, 0.1], [(ab(i, 1) - 0.5) * 0.6, 1.9, 0.05], [(ab(i, 1) - 0.5) * 1.2, 2.5, 0], [(ab(i, 2) - 0.5) * 7, 3.2 + ab(i, 3), -0.5]] }} a={() => a3.current} />
    <Straumur n={60} litur={JON.vatn} r={0.05} f={(i) => { const y = -0.4 + ab(i, 4) * 1.9; return [[sg(i) * 2.2, y - 0.3, 0.2], [sg(i) * 0.6, y, 0.15], [(ab(i, 1) - 0.5) * 0.7, 2.2, 0.05], [(ab(i, 2) - 0.5) * 6, 3.1 + ab(i, 3), -0.4]] }} a={() => a4.current} />
    <group position={[0, -3.35, -0.4]}><Aedabutur y={0} r={0.5} l={15} korn={26} /></group>
    <Merki position={[-3.1, 3.3, 0]} texti="Magahol" flokkur="daufur" /><Merki position={[0, -3.35, 0.2]} texti="Blóð" flokkur="daufur" />
    {skref === 0 && <Merki position={[1.25, -1.7, 0.1]} hlid={60} texti="Kolsýruanhýdrasi" flokkur="lina fremst" />}
    {skref === 1 && <><Merki position={[0.95, 0.65, 0.1]} hlid={70} texti={stopp ? 'Dælan er stöðvuð' : 'Prótónudæla'} flokkur="lina fremst" />{!stopp && <><Merki position={[0, 2.6, 0]} texti="H⁺" /><Merki position={[1.7, 1.55, 0.1]} texti="K⁺" /></>}</>}
    {skref === 2 && <><Merki position={[2.7, -3.05, 0.2]} texti="HCO₃⁻" flokkur="fremst" /><Merki position={[-2.3, -3.05, 0.2]} texti="Cl⁻" /></>}
    {skref === 3 && <><Merki position={[0.72, 1.05, 0.1]} hlid={80} texti="Klóríðgöng" flokkur="lina fremst" /><Merki position={[0, 2.6, 0]} texti="HCl" flokkur="fremst" /></>}
    {skref === 4 && <><Merki position={[2.1, 0.2, 0.2]} texti="Vatn" flokkur="fremst" /><Merki position={[0, 2.6, 0]} texti="pH 0,8" flokkur="fremst" /></>}
  </group>
}
