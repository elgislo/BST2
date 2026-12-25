import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Rammi, S } from '../Rammi'
import { Hnodri, RAUTT, VATN } from '../Sia'

const TR = ['#e0a050', '#6ab0a0', '#9a80d8']
/** Þrír þræðir sem vindast saman. Ef einn er gallaður losna hinir í sundur og hverfa. */
export function Thraedir({ v }: Senueigindi) {
  const b = useMjukt(v ? 1 : 0, 0.8), n = 150
  return <Rammi y={0.35} snu={[0.12, -0.2, 0]}>
    {[-1.25, 0, 1.25].map((y0, r) => TR.map((c, k) => <Agnir key={`${r}${k}`} n={n} litur={c} ljos={0.1} r={0.105} f={(i, t, o) => {
      const u = i / n, a = u * 26 + k * 2.094 + t * 0.35 + r, q = b.current, vantar = k === 2, R = 0.2 + q * (0.22 + 0.16 * Math.sin(u * 9 + r * 2 + k * 2.1))
      if (vantar && q > 0.02 && slembi(Math.floor(i / 7) + r * 31, 5) < q * 1.5) return false
      const slit = vantar ? 0 : S(q, slembi(Math.floor(i / 12) + r * 17 + k * 7, 6) * 1.6, slembi(Math.floor(i / 12) + r * 17 + k * 7, 6) * 1.6 + 0.3)
      if (slit > 0.98) return false
      o.position.set(-3.1 + u * 6.2, y0 + Math.cos(a) * R + q * 0.12 * Math.sin(t + u * 6 + r), Math.sin(a) * R); o.scale.setScalar(1 - 0.9 * slit)
    }} />))}
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Án α5 verður engin flétta til' : 'Þrír þræðir í einni fléttu'} flokkur="fremst" />
  </Rammi>
}

/** Tekur gljáann af efninu í Agnir svo stórir fletir glampi ekki. */
function Matt() {
  const r = useRef<THREE.Group>(null)
  useEffect(() => { const m = (r.current?.parent as THREE.Mesh | null)?.material as THREE.MeshPhysicalMaterial | undefined; if (m) { m.clearcoat = 0; m.roughness = 1; m.specularIntensity = 0.2; m.needsUpdate = true } }, [])
  return <group ref={r} />
}

/** Grunnhimnan í þversniði, úr mörgum lögum. Hún þynnist fyrst og klofnar svo. */
const LOG = 9, M = 90
export function Himnan({ v }: Senueigindi) {
  const thunn = useMjukt(v === 1 ? 1 : 0, 0.8), klof = useMjukt(v === 2 ? 1 : 0, 0.7), g = useNet('blodfrumur')
  const haed = (l: number, x: number) => { const m = l - (LOG - 1) / 2, k = klof.current; return m * (0.115 - 0.095 * thunn.current + 0.11 * k * (0.45 + 0.9 * Math.sin(x * 1.3 + l * 1.9) ** 2)) + 0.1 * Math.sin(x * 0.9) + k * 0.14 * Math.sin(x * 2.6 + l * 2.3) }
  const gat = (l: number, i: number) => klof.current > 0.05 && slembi(Math.floor(i / 6) + l * 23, 8) < 0.26 * klof.current
  return <Rammi y={0.35} snu={[0.28, -0.24, 0]}>
    <Agnir n={LOG * M} litur="#b08a48" ljos={0.05} f={(i, _t, o) => { const l = Math.floor(i / M), j = i % M; if (gat(l, j)) return false; const dx = 6.6 / M, x = -3.3 + (j + 0.5) * dx, y = haed(l, x), dy = haed(l, x + dx) - y; o.position.set(x, y, 0); o.rotation.z = Math.atan2(dy, dx); o.scale.set(Math.hypot(dx, dy) / dx, 1 - 0.75 * thunn.current - 0.25 * klof.current, 1) }}><boxGeometry args={[6.9 / M, 0.105, 2.1]} /><Matt /></Agnir>
    <Agnir n={16} litur={RAUTT} ljos={0.1} f={(i, t, o) => { const u = (slembi(i, 11) + t * 0.06) % 1, z = slembi(i, 13); if (slembi(i, 12) < 0.4 * klof.current + 0.28 * thunn.current) { const w = (slembi(i, 14) + t * 0.09) % 1; o.position.set(-2.6 + z * 5.2 + 0.2 * Math.sin(w * 7), 1.9 - w * 4, 0.9) ; o.rotation.set(t, i, w * 5); o.scale.setScalar(0.24 * Math.min(1, w * 8, (1 - w) * 8)); return } o.position.set(-3.6 + u * 7.2, 1.35 + z * 0.9, (slembi(i, 15) - 0.5) * 1.6); o.rotation.set(i, t * 0.5 + i, u * 4); o.scale.setScalar(0.3 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn} attach="geometry" /></Agnir>
    <Agnir n={34} litur={VATN} ljos={0.3} r={0.05} f={(i, t, o) => { const u = (slembi(i, 16) + t * 0.18) % 1; o.position.set(-3.1 + slembi(i, 17) * 6.2, 1.8 - u * 3.7, 1.12); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Merki position={[-3.6, 2, 0.4]} texti="Blóð" flokkur="daufur" /><Merki position={[-3.6, -1.5, 0.4]} texti="Þvag" flokkur="daufur" />
    <Merki key={v} position={[0, -2.5, 0]} texti={['Jöfn og sterk himna', 'Himnan er þunn', 'Lögin klofna og götin stækka'][v]} flokkur="fremst" />
  </Rammi>
}
export const Fertug = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={v ? 12 : 90} lit={v ? '#e0a050' : '#d86a60'} />
export const Lyfid = ({ v }: Senueigindi) => v ? <Hnodri a={{}} lykill={v} merki="Hnoðrinn í nýja nýranu" /> : <Sulur s={[{ n: 'Án: 22 ára', h: 0.44, c: '#d86a60' }, { n: 'Seint: 25 ára', h: 0.5, c: '#e0a050' }, { n: 'Fyrr: 40 ára', h: 0.8, c: '#6ab090' }]} merki="Miðgildi aldurs við fyrstu skilun" />
export const Fjoldinn = ({ v }: Senueigindi) => <Punktar key={v} n={v ? 100 : 2000} b={v ? 12 : 58} lit={1} c="#e0a050" merki={v ? 'Um 1 af 100' : 'Um 1 af 2000'} />
