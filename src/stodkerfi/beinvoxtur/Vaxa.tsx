import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { beinefni } from '../sameiginlegt/beinefni'

/** Lærleggur frá brjóski til fullvaxins beins. a er staða á aldursásnum 0–1: 0 er 8 vikna fóstur, 0,3 fæðing, 0,8 kynþroski og 1 fullvaxið. */
export const VX = { a: 0.45 }
export function Vaxa({ children }: { children?: ReactNode }) {
  const { nodes } = useLikanskra('./models/stod-bein.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const m = useMemo(() => { const e = beinefni('laerleggur', { thykkt: [0.06, 0.015, 1.4, 2], hol: 1.35, K: 82, dypt: 0.1, vaxa: true }); e.userData.u.nD.value = 0; return e }, [])
  const a = useRef(VX.a), g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    a.current += (VX.a - a.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 4))
    const x = a.current, u = m.userData.u, L = (p: number, q: number, s: number, t: number) => p + (q - p) * mjuk(s, t, x)
    // Skaftið beingerist frá miðju út að endunum.
    const h = L(-0.6, 1.93, 0.02, 0.27); u.nVs.value.set(h, x < 0.2 ? L(-1, 1.545, 0.02, 0.27) : 1.545, x < 0.2 ? L(-1, 1.68, 0.02, 0.27) : 1.68, L(-0.5, 2.4, 0.02, 0.3))
    u.nVr.value.set(L(-0.05, 0.34, 0.36, 0.62), L(-0.05, 0.42, 0.46, 0.74), L(-0.05, 0.75, 0.27, 0.62))
    const lokast = mjuk(0.82, 0.95, x); u.nVp.value = 0.075 * (1 - 0.45 * mjuk(0.5, 0.8, x)) * (1 - lokast) - 0.02 * lokast; u.nVa.value = L(0.05, 0.002, 0.45, 0.95) - 0.02 * lokast; u.nVl.value = lokast
    u.nHol.value = L(-1.2, 1.35, 0.14, 0.62); u.nTh.value = L(0.55, 1, 0.2, 0.95); u.nM.value = 0.85 * mjuk(0.5, 1, x)
    const s = L(0.52, 1.2, 0.05, 0.95), b = L(1.34, 1, 0.2, 0.9); g.current!.scale.set(s * b, s, s * b)
  })
  const syna = (f: (x: number) => boolean) => (e: HTMLElement) => { e.style.opacity = f(a.current) ? '1' : '0' }
  return <group ref={g} position={[0.75, 0, 0]} rotation={[0, -0.12, 0]}><mesh geometry={nodes.laerleggur.geometry} material={m} raycast={() => null} />{children ?? <>
    <Merki position={[0.42, -2.02, 0]} texti="Brjósk" hlid={44} flokkur="lina" breyta={syna((x) => x < 0.4)} /><Merki position={[-0.55, 2.18, 0]} texti="Beinkjarni" hlid={-60} flokkur="lina" breyta={syna((x) => x > 0.42 && x < 0.55)} />
    <Merki position={[0.3, -1.93, 0]} texti="Vaxtarplata" hlid={44} flokkur="lina" breyta={syna((x) => x >= 0.4 && x < 0.89)} /><Merki position={[-0.27, 2.09, 0]} texti="Vaxtarplata" hlid={-44} flokkur="lina" breyta={syna((x) => x >= 0.55 && x < 0.89)} />
    <Merki position={[0.3, -1.93, 0]} texti="Vaxtarlína" hlid={44} flokkur="lina" breyta={syna((x) => x >= 0.89)} /><Merki position={[0.05, 0, 0]} texti={'Mergholur'} hlid={44} flokkur="lina" breyta={syna((x) => x > 0.42)} />
    <Merki position={[0, 0, 0]} texti="Fyrsti beinkjarninn" hlid={44} flokkur="lina" breyta={syna((x) => x > 0.07 && x < 0.26)} /></>}
  </group>
}
