import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { HR } from './hradi'
import { vefjaefni, type Vefjagerd } from './vefur'

export type Lit = Vefjagerd & { id: string[] }
/** Efni fyrir marga hluta í einu. birta(id) segir hve bjartur hver hluti á að vera, 1 er eðlilegt. Liturinn eltir mjúklega. */
export function useLitir<K extends string>(d: Record<K, Lit>, birta: (id: string[], k: K) => number) {
  const E = useMemo(() => Object.fromEntries((Object.keys(d) as K[]).map((k) => { const m = vefjaefni(d[k]); return [k, { m, a: m.color.clone(), b: (m.userData.u.vB.value as THREE.Color).clone(), id: d[k].id, s: 1 }] })) as Record<K, { m: THREE.MeshPhysicalMaterial; a: THREE.Color; b: THREE.Color; id: string[]; s: number }>, [])
  useFrame(() => { const h = Math.min(1, HR.raun * 5); for (const k in E) { const e = E[k]; e.s += (birta(e.id, k) - e.s) * h; e.m.color.copy(e.a).multiplyScalar(e.s); (e.m.userData.u.vB.value as THREE.Color).copy(e.b).multiplyScalar(e.s) } })
  return useMemo(() => Object.fromEntries((Object.keys(E) as K[]).map((k) => [k, E[k].m])) as Record<K, THREE.MeshPhysicalMaterial>, [E])
}
