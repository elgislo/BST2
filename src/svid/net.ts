import { useGLTF as dreiGLTF } from '@react-three/drei'
import * as THREE from 'three'

const buid = new WeakSet<THREE.Object3D>()
/** Líkönin eru geymd með fáum bitum á hvern punkt. Hér verða þau aftur að venjulegum kommutölum svo senurnar geti reiknað með þeim beint. */
function afthjappa(scene: THREE.Object3D) {
  if (buid.has(scene)) return
  buid.add(scene); scene.updateMatrixWorld(true)
  // Tvö eins net deila gögnum í skránni en geta haft hvort sína stærð, svo hvort um sig þarf eigið eintak.
  const sed = new Set<THREE.BufferGeometry>()
  scene.traverse((o) => {
    const m = o as THREE.Mesh
    if (!m.isMesh) return
    const e = m.geometry
    if (sed.has(e)) { const n = new THREE.BufferGeometry(); n.name = e.name; n.setIndex(e.index); n.groups = e.groups; n.morphAttributes = e.morphAttributes; for (const k of Object.keys(e.attributes)) n.setAttribute(k, e.attributes[k]); m.geometry = n }
    sed.add(e)
  })
  scene.traverse((o) => {
    const m = o as THREE.Mesh
    if (!m.isMesh) return
    const g = m.geometry
    for (const n of Object.keys(g.attributes)) {
      const a = g.attributes[n] as THREE.BufferAttribute, u = new Float32Array(a.count * a.itemSize)
      for (let i = 0; i < a.count; i++) for (let j = 0; j < a.itemSize; j++) u[i * a.itemSize + j] = a.getComponent(i, j)
      g.setAttribute(n, new THREE.BufferAttribute(u, a.itemSize))
    }
    g.applyMatrix4(m.matrixWorld); g.boundingBox = null; g.boundingSphere = null
  })
  scene.traverse((o) => { o.position.set(0, 0, 0); o.quaternion.identity(); o.scale.setScalar(1); o.updateMatrix() })
  scene.updateMatrixWorld(true)
}
/** Sækir líkan. Kemur í stað useGLTF úr drei. */
export function useLikanskra(url: string) { const g = dreiGLTF(url, false, true); afthjappa(g.scene); return g }
export const saekja = (nafn: string) => dreiGLTF.preload(`./models/${nafn}.glb`, false, true)
