import { useMemo } from 'react'
import * as THREE from 'three'
import { useNet } from '../../Senur'

/** Jafnar út lítið svæði á nárasvæðinu svo líkaminn verði eins og gína. Punktarnir þar færast að meðaltali nágranna sinna þar til yfirborðið er slétt. */
function slettaNara(g: THREE.BufferGeometry) {
  const p = g.attributes.position as THREE.BufferAttribute, ix = g.index!, saman = new Map<string, number>(), rot = new Int32Array(p.count)
  for (let i = 0; i < p.count; i++) { const k = `${Math.round(p.getX(i) * 500)},${Math.round(p.getY(i) * 500)},${Math.round(p.getZ(i) * 500)}`; if (!saman.has(k)) saman.set(k, i); rot[i] = saman.get(k)! }
  const inni = (i: number) => Math.abs(p.getX(i)) < 0.36 && p.getY(i) < -0.62 && p.getY(i) > -1.85 && p.getZ(i) > 0.3, gr = new Map<number, Set<number>>()
  for (let t = 0; t < ix.count; t += 3) for (let k = 0; k < 3; k++) { const a = rot[ix.getX(t + k)], b = rot[ix.getX(t + ((k + 1) % 3))], c = rot[ix.getX(t + ((k + 2) % 3))]; if (!inni(a)) continue; if (!gr.has(a)) gr.set(a, new Set()); gr.get(a)!.add(b).add(c) }
  for (let n = 0; n < 500; n++) for (const [i, s] of gr) { let x = 0, y = 0, z = 0; for (const j of s) { x += p.getX(j); y += p.getY(j); z += p.getZ(j) } p.setXYZ(i, x / s.size, y / s.size, z / s.size) }
  for (let i = 0; i < p.count; i++) if (rot[i] !== i) p.setXYZ(i, p.getX(rot[i]), p.getY(rot[i]), p.getZ(rot[i]))
  p.needsUpdate = true; g.computeVertexNormals()
}
/** Staður líkamans: til hliðar við vefinn í tölvu en undir honum í síma. a(dx, dy) er staður á líkamanum miðað við miðju hans. */
export const madurStad = (sima: boolean, x = 4.1, y = -0.15) => { const p: [number, number, number] = sima ? [0.1, -4.28, 0] : [x, y, 0], k = sima ? 0.225 : 0.31; return { p, k, a: (dx: number, dy: number): [number, number, number] => [p[0] + (dx * k) / 0.31, p[1] + (dy * k) / 0.31, 0.45] } }
/** Líkaminn allur til hliðar við smásjármynd. Dýptin er teiknuð fyrst svo hann haldist heill þegar hann verður gegnsær. */
export function Madur({ efni }: { efni: THREE.Material }) {
  const hud = useNet('likami').hud
  const { g, dypt } = useMemo(() => { const g = hud.clone(); slettaNara(g); return { g, dypt: new THREE.MeshBasicMaterial({ colorWrite: false }) } }, [hud])
  return <><mesh geometry={g} material={dypt} renderOrder={1} raycast={() => null} /><mesh geometry={g} material={efni} renderOrder={2} raycast={() => null} /></>
}
