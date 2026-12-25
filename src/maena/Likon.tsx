import { useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Hluti } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { GEIRFALL, hudgeiri, maenan, raeturnar, SVLIT, TAUGAR } from './likan'

const LITASKRA = TAUGAR.map((x) => new THREE.Color(SVLIT[x.sv]))
/** Efni á mænu og rætur. aN velur litinn og valda taugin lýsist upp. */
function taugefni(grunnur: string, magn: number) {
  const u = { uV: { value: -1 }, uL: { value: LITASKRA }, uD: { value: 1 }, uM: { value: magn } }, m = new THREE.MeshPhysicalMaterial({ color: grunnur, roughness: 0.42, clearcoat: 0.5, envMapIntensity: 0.4 })
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = 'attribute float aN;varying float vN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvN=aN;'); s.fragmentShader = `varying float vN;uniform float uV,uD,uM;uniform vec3 uL[31];\n${s.fragmentShader}`.replace('#include <color_fragment>', '#include <color_fragment>\nint ni=int(mod(floor(vN+.5),100.));vec3 lt=uL[clamp(ni,0,30)];float vl=(uV>=0.&&abs(float(ni)-uV)<.5)?1.:0.;diffuseColor.rgb=mix(diffuseColor.rgb,lt,uM+(1.-uM)*vl);diffuseColor.rgb*=mix(uD,1.,vl);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=lt*vl*.55;') }
  m.customProgramCacheKey = () => 'taugefni'; return { m, u }
}
/** Mænan og taugarnar 31 í hvorri hlið. */
export function Maena({ valid = null, onVelja, litud = 0.5, raetur = true, birta = 1 }: { valid?: number | null; onVelja?: (i: number) => void; litud?: number; raetur?: boolean; birta?: number }) {
  const g = useMemo(() => maenan(), []), r = useMemo(() => (raetur ? raeturnar() : null), [raetur]), a = useMemo(() => taugefni('#f0dcc0', 0.3), []), b = useMemo(() => taugefni('#f0d890', litud), [])
  useFrame((_, dt) => { const k = Math.min(1, dt * 5), D = valid === null ? 1 : 0.55; for (const e of [a, b]) { e.u.uV.value = valid ?? -1; e.u.uD.value += (D * birta - e.u.uD.value) * k } b.u.uM.value += (litud - b.u.uM.value) * k })
  const sm = onVelja ? { onClick: (q: ThreeEvent<MouseEvent>) => { if (q.delta < 6 && q.face) { q.stopPropagation(); onVelja(Math.round((q.object as THREE.Mesh<THREE.BufferGeometry>).geometry.attributes.aN.getX(q.face.a)) % 100) } }, onPointerOver: () => { document.body.style.cursor = 'pointer' }, onPointerOut: () => { document.body.style.cursor = '' } } : { raycast: () => null }
  return <><mesh geometry={g} material={a.m} {...sm} />{r && <mesh geometry={r} material={b.m} {...sm} />}</>
}
export const LIDNOFN = [...Array.from({ length: 7 }, (_, i) => 'c' + (i + 1)), ...Array.from({ length: 12 }, (_, i) => 't' + (i + 1)), ...Array.from({ length: 5 }, (_, i) => 'l' + (i + 1))]
export function Hryggur({ birta = 1, birtaF, thofar = true, spjald = true }: { birta?: number; birtaF?: (id: string) => number; thofar?: boolean; spjald?: boolean }) {
  const g = useNet('hryggjarsula')
  return <>{LIDNOFN.map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#e6d8bc', b: '#a8926c', tid: 7, hryf: 0.012, gljai: 0.25 }} birta={birtaF?.(n) ?? birta} />)}{spjald && <Hluti geo={g.spjald} gerd={{ a: '#e6d8bc', b: '#a8926c', tid: 6, hryf: 0.012, gljai: 0.25 }} birta={birtaF?.('spjald') ?? birta} />}{thofar && <Hluti geo={g.thofar} gerd={{ a: '#a8c4cc', b: '#6a8a96', tid: 6, hryf: 0.01, gljai: 0.5 }} birta={birtaF?.('thofar') ?? birta} />}</>
}

/** Ástand hvers húðgeira: 0 er dauft, 1 er venjulegt, 2 er lýst upp og -1 er dofið. Fyrri listinn er hægri hlið. */
export type Hudstada = (n: number, hlid: 'H' | 'V') => number
const GLITIR = Array.from({ length: 36 }, (_, i) => (i >= 32 ? new THREE.Color(['#ff9a6a', '#ffcf6a', '#ff7f9a'][Math.min(2, i - 32)]) : new THREE.Color(i ? SVLIT[TAUGAR[Math.min(30, i - 1)].sv] : '#888').offsetHSL(0, 0, i % 2 ? 0.06 : -0.13)))
const SLETT = '\nif(abs(position.x)<.42&&position.y<-.38&&position.y>-1.75)transformed.z=min(transformed.z,FLOT(position.y));'
export function Hudin({ stada, onVelja, daufur = 0.45 }: { stada: Hudstada; onVelja?: (n: number, hlid: 'H' | 'V') => void; daufur?: number }) {
  const g = useNet('likami'), til = useRef(stada); til.current = stada
  const e = useMemo(() => { const u = { uH: { value: new Float32Array(36) }, uW: { value: new Float32Array(36) }, uL: { value: GLITIR }, uG: { value: daufur } }, m = new THREE.MeshPhysicalMaterial({ color: '#c9a08c', roughness: 0.55, clearcoat: 0.15, envMapIntensity: 0.35 })
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = 'varying vec3 vP;\n#define FLOT(y) mix(.88,.5,clamp((-.38-y)/1.2,0.,1.))\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;'+SLETT).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nif(abs(position.x)<.42&&position.y<-.38&&position.y>-1.75&&position.z>FLOT(position.y)-.02)objectNormal=normalize(vec3(position.x*.9,-.3,1.));')
      s.fragmentShader = `varying vec3 vP;uniform float uH[36],uW[36],uG;uniform vec3 uL[36];float gLys;\n${GEIRFALL}\n${s.fragmentShader}`.replace('#include <color_fragment>', `#include <color_fragment>
int gi=int(hudgeiri(vP.x,vP.y,vP.z)+.5);float gs=vP.x<0.?uH[gi]:uW[gi];vec3 gl=uL[gi];float h=.009;
float br=0.;br+=step(.5,abs(hudgeiri(vP.x+h,vP.y,vP.z)-float(gi)));br+=step(.5,abs(hudgeiri(vP.x,vP.y+h,vP.z)-float(gi)));br+=step(.5,abs(hudgeiri(vP.x,vP.y,vP.z+h)-float(gi)));br=min(br,1.);
vec3 hu=diffuseColor.rgb;diffuseColor.rgb=gs<0.?mix(hu*.55,vec3(.16,.17,.24),min(1.,-gs)):mix(mix(hu*.6,gl,uG),gl*1.05,clamp(gs-1.,0.,1.))*mix(.55,1.,min(1.,gs));diffuseColor.rgb*=1.-.45*br;gLys=clamp(gs-1.,0.,1.);`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gl*gLys*.32;') }
    m.customProgramCacheKey = () => 'hudgeirar'; return { m, u } }, [])
  useFrame((_, dt) => { const k = Math.min(1, dt * 5); for (let i = 1; i < 36; i++) { e.u.uH.value[i] += (til.current(i, 'H') - e.u.uH.value[i]) * k; e.u.uW.value[i] += (til.current(i, 'V') - e.u.uW.value[i]) * k } e.u.uG.value += (daufur - e.u.uG.value) * k })
  return <mesh geometry={g.hud} material={e.m} {...(onVelja ? { onClick: (q: ThreeEvent<MouseEvent>) => { if (q.delta < 6) { q.stopPropagation(); const p = q.object.worldToLocal(q.point.clone()); onVelja(hudgeiri(p.x, p.y, p.z), p.x < 0 ? 'H' : 'V') } }, onPointerOver: () => { document.body.style.cursor = 'pointer' }, onPointerOut: () => { document.body.style.cursor = '' } } : { raycast: () => null })} />
}
