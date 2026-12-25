/** Senan í samanburðinum: heili fyrir hverja röskun og ferlarnir á sama tímaás undir. */
import type { ReactNode } from 'react'
import { ekki, Ferill, Grunnlina, Heili, useSima, type Heilamerki, type P3 } from './sameiginlegt/Heilanet'
import { Merki } from '../../svid/Merki'
import { HEILANET, HEILAPUNKTAR } from './sameiginlegt/heilastadir'

export interface Samhlid { n: string; litur: string; f: (u: number) => number; /** Staðir í heilanum sem lýsa, id úr stadir.ts. */ stadir: { id: string; n: string }[] }
const SAMEIGID = '#ffd27a'
/** syna: 'likt' lýsir upp það sem er sameiginlegt og 'olikt' það sem er sér fyrir hvora röskun. */
export function Samanburdarsena({ A, syna, bil }: { A: Samhlid[]; syna: 'olikt' | 'likt'; bil: [string, string] }) {
  const sima = useSima(), n = A.length, X = n === 2 ? [-2.35, 2.25] : [-3.05, 0, 3.05], s = n === 2 ? 1.75 : 1.3, sam = (id: string) => A.every((q) => q.stadir.some((x) => x.id === id))
  return <group position={sima ? [0.05, 0.95, 0] : [0.85, 0.2, 0]} scale={sima ? 0.52 : 0.94}>
    {A.map((q, i) => {
      const lit = q.stadir.filter((x) => sam(x.id) === (syna === 'likt')), c = syna === 'likt' ? SAMEIGID : q.litur, ljos: Record<string, [string, number]> = {}, punktar: ReactNode[] = [], merki: Heilamerki[] = []
      for (const x of q.stadir) { const net = HEILANET[x.id], a = lit.includes(x); if (net) ljos[net] = [a ? c : '#8a6f90', a ? 0.65 : 0.04]; else if (HEILAPUNKTAR[x.id] && a) punktar.push(<mesh key={x.id} position={HEILAPUNKTAR[x.id]} raycast={ekki}><sphereGeometry args={[0.075, 30, 22]} /><meshPhysicalMaterial color={c} emissive={c} emissiveIntensity={0.55} roughness={0.35} clearcoat={0.5} /></mesh>) }
      lit.filter((x) => HEILAPUNKTAR[x.id]).slice(0, 3).forEach((x, k) => merki.push({ p: HEILAPUNKTAR[x.id], t: x.n, hlid: (k % 2 ? 1 : -1) * (n === 2 ? 62 : 40), f: 'daufur' }))
      return <group key={q.n}><Heili p={[X[i], 1.35, 0] as P3} s={s} blik={0.2} ljos={ljos} merki={merki}>{punktar}</Heili><Merki position={[X[i], -0.42, 0.2]} texti={q.n} flokkur="fremst" /></group>
    })}
    {A.map((q, i) => <Ferill key={i} f={q.f} lit={q.litur} x={[-4.3, 4.3]} y={-2.6} h={1.75} z={-0.22 * i} r={0.05} kula={q.litur} lota={13} fylling={0.07} n={260} />)}
    <Grunnlina x={[-4.3, 4.3]} y={-2.62} /><Merki position={[-3.7, -2.92, 0.1]} texti={bil[0]} flokkur="daufur" /><Merki position={[3.7, -2.92, 0.1]} texti={bil[1]} flokkur="daufur" />
  </group>
}
