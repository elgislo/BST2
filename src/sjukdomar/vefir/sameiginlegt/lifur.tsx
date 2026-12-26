import { useMemo } from 'react'
import * as THREE from 'three'
import { mjuk } from '../../../svid/Leiksvid'
import { useNet } from '../../Senur'
import { useBodefni } from './bodefni'

const brot = (x: number) => x - Math.floor(x), HR3 = (i: number, j: number, k: number, o: number) => brot(Math.sin(i * 1.71 + j * 2.93 + k * 4.37 + o) * 47.31), KV = 1.9
/** Fjarlægð í næstu hnútmiðju og á skilin við þann næsta. Sama fall er skrifað í GLSL svo örin falli saman við dældirnar. */
function hnutur(x: number, y: number, z: number) {
  const X = x * KV, Y = y * KV, Z = z * KV, a = Math.floor(X), b = Math.floor(Y), c = Math.floor(Z); let d1 = 9, d2 = 9
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const p = a + i, q = b + j, r = c + k, d = Math.hypot(p + HR3(p, q, r, 0) - X, q + HR3(p, q, r, 1.3) - Y, r + HR3(p, q, r, 2.6) - Z); if (d < d1) { d2 = d1; d1 = d } else if (d < d2) d2 = d }
  return d2 - d1
}
const GLSL = `vec3 X=vO*${KV.toFixed(1)},c=floor(X);float d1=9.,d2=9.;
for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){vec3 p=c+vec3(i,j,k);float w=p.x*1.71+p.y*2.93+p.z*4.37;float d=distance(p+fract(sin(vec3(w,w+1.3,w+2.6))*47.31),X);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}
float skil=1.-smoothstep(.02,.15,d2-d1),su=vs(vO*3.2),ko=vs(vO*22.);
diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.5,.31,.07),vec3(.62,.42,.12),ko),kF*(.55+.4*su));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.06,.04),kB*smoothstep(.45,.75,vs(vO*4.6+3.))*.75);
diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.26,.1,.04),vec3(.36,.15,.05),su),clamp(kO,0.,1.)*.7);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.42,.32),skil*clamp(kO,0.,1.)*.75);
diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.014,.004),vec3(.1,.032,.008),ko),clamp(kJ,0.,1.)*(.74+.2*su)*(1.-.6*skil*clamp(kO,0.,1.)));`
/** Lifrin öll. kF er fita, kB bólga, kO örvefur og kJ járn. Hnúðótta lögunin er fyrsta formið í morphTargetInfluences. */
export function useLifur() {
  const n = useNet('lifrin').lifrin
  const { e, u } = useBodefni({ a: '#8e3428', b: '#581c18', tid: 2.4, hryf: 0.006, gljai: 0.7 }, 'skorpa', GLSL, { kF: 0, kB: 0, kO: 0, kJ: 0 })
  /** Hnúðótt lögun lifrarinnar er geymd sem annað form svo hægt sé að breyta á milli. */
  const g = useMemo(() => {
    const q = new THREE.BufferGeometry(), P = n.attributes.position, N = n.attributes.normal, U = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), h = 0.15 * mjuk(0, 0.36, hnutur(x, y, z)) - 0.09; U[i * 3] = x + N.getX(i) * h; U[i * 3 + 1] = y + N.getY(i) * h; U[i * 3 + 2] = z + N.getZ(i) * h }
    q.setAttribute('position', P.clone()); q.setAttribute('normal', N.clone()); if (n.index) q.setIndex(n.index.clone())
    const t = new THREE.BufferGeometry(); t.setAttribute('position', new THREE.BufferAttribute(U, 3)); if (n.index) t.setIndex(n.index); t.computeVertexNormals()
    q.morphAttributes.position = [t.attributes.position as THREE.BufferAttribute]; q.morphAttributes.normal = [t.attributes.normal as THREE.BufferAttribute]; return q
  }, [n])
  return { e, u, g }
}
