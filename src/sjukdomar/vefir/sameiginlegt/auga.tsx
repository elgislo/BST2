import { useMemo } from 'react'
import * as THREE from 'three'

/** Lithimna, ljósop og roði í auga sem horfir eftir x-ásnum. Þarf gildið kR. */
export const IRIS = /* glsl */ `vec3 q=normalize(vO);float d=acos(clamp(q.x,-1.,1.)),n=vs(vec3(q.yz*22.,d*3.));vec3 lit=mix(vec3(.12,.3,.42),vec3(.35,.6,.66),n);
diffuseColor.rgb=mix(diffuseColor.rgb,lit,smoothstep(.56,.53,d));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.01),smoothstep(.24,.22,d));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.12,.1),smoothstep(.66,.76,vs(q*vec3(5.,15.,15.)))*smoothstep(.6,.9,d)*.7*kR);`
/** Augnlok: fjórðungur úr kúluskel sem nær frá brúninni fram að miðju augans. Neðra lokið er spegilmynd. */
export function Lok({ nedra }: { nedra: boolean }) {
  const g = useMemo(() => { const n = 30, m = 14, P: number[] = [], ix: number[] = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const h = (j / m) * 1.05, b = (i / n - 0.5) * 2.1, x = Math.cos(h) * Math.cos(b), y = Math.sin(h) * (nedra ? -1 : 1), z = Math.cos(h) * Math.sin(b); P.push(nedra ? -x : x, y, z) } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; ix.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1) } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(ix); q.computeVertexNormals(); return q }, [nedra])
  return <primitive object={g} attach="geometry" />
}
