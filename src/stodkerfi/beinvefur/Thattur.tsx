import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, pipa, saman, stong, V } from '../sameiginlegt/form'

/** Beinþáttur sem dregst sundur í hringlög. ut 0–1, straum: næring sýnd. */
export const TH = { ut: 0, straum: 1 }
const LOG = 6, RC = 0.24, TY = 0.155, HB = 1.7, RB = 3.35, SKREF = 0.62
const GL = /* glsl */ `
vec2 hx(vec2 p){float a=1.62;vec2 q=vec2(p.x/a-p.y/a*.57735,p.y/a*1.1547);vec2 i=floor(q);float bd=9.;vec2 b=vec2(0.);for(int x=0;x<=1;x++)for(int y=0;y<=1;y++){vec2 k=i+vec2(x,y);vec2 c=vec2((k.x+k.y*.5)*a,k.y*.866025*a);if(dot(k,k)>.5)c+=.2*vec2(sin(k.x*5.3+k.y*2.1),sin(k.y*4.7+k.x*3.3));float d=distance(p,c);if(d<bd){bd=d;b=c;}}return b;}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}`
/** Þétt bein með beinþáttum. Mynstrið er reiknað í rúmi svo það gengur rétt upp á öllum skurðflötum. */
function blokk() {
  const m = new THREE.MeshPhysicalMaterial({ color: '#cdb78d', roughness: 0.6, clearcoat: 0.2, envMapIntensity: 0.3, side: THREE.DoubleSide })
  m.customProgramCacheKey = () => 'beinblokk'
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 bO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nbO=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 bO;' + GL).replace('#include <color_fragment>', `#include <color_fragment>
{vec2 p=bO.xz,c=hx(p);float r=distance(p,c),l=${TY.toFixed(3)},rc=${RC.toFixed(2)}*.72,u=(r-rc)/l;if(dot(c,c)<.01&&r<${(RC + LOG * TY + 0.012).toFixed(3)})discard;
vec3 k=vec3(.72,.6,.42);if(r<rc){if(bO.y>-.01)discard;k=vec3(.33,.07,.07);}
else if(u<4.6){float f=fract(u),lag=floor(u);k*=.9+.16*mod(lag,2.);k*=1.-.34*smoothstep(.86,1.,f);
 float a=atan(p.y-c.y,p.x-c.x),n=floor(6.283*(rc+lag*l)/.33),q=a/6.2832*n+hs(vec2(lag,c.x+c.y))*3.;float yq=bO.y/.42+hs(vec2(floor(q),lag))*1.;vec2 e=vec2((fract(q)-.5)*.33,(f-.93)*l);float y=(fract(yq)-.5)*.42;float d=length(vec3(e.x/.085,e.y/.034,bO.y>-.01?0.:y/.06));k=mix(k,vec3(.24,.1,.16),smoothstep(1.15,.8,d));}
else{k*=.82+.1*sin(p.x*17.+sin(p.y*11.)*2.);}
diffuseColor.rgb=k;}`)
  }
  return m
}
/** Hringlag: kollagenþræðirnir liggja á ská og skipta um átt í hverju lagi. */
function lagefni(i: number) {
  const m = new THREE.MeshPhysicalMaterial({ color: i % 2 ? '#cdb78f' : '#b99b6c', roughness: 0.55, clearcoat: 0.3, envMapIntensity: 0.3 })
  m.customProgramCacheKey = () => 'hringlag' + (i % 2)
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 bO,bN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nbO=position;bN=normal;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 bO,bN;').replace('#include <color_fragment>', `#include <color_fragment>
if(abs(bN.y)<.5){float a=atan(bO.z,bO.x)*length(bO.xz);float w=sin((a${i % 2 ? '+' : '-'}bO.y*.9)*74.+sin(bO.y*9.)*.6);diffuseColor.rgb*=.9+.13*smoothstep(-.7,.7,w);}`)
  }
  return m
}
export function Thattur({ merki = true }: { merki?: boolean }) {
  const F = useMemo(() => {
    const op = 1.15, a0 = Math.PI / 2 + op, a1 = Math.PI / 2 - op + Math.PI * 2
    // Geiri er tekinn úr blokkinni að framan svo beinþátturinn í miðjunni sjáist.
    const s = new THREE.Shape(); s.moveTo(0, 0); for (let i = 0; i <= 90; i++) { const w = a0 + ((a1 - a0) * i) / 90; s.lineTo(RB * Math.cos(w), RB * Math.sin(w)) } s.closePath()
    const b = new THREE.ExtrudeGeometry(s, { depth: HB, bevelEnabled: false, curveSegments: 4 }); b.rotateX(Math.PI / 2)
    const hud = new THREE.CylinderGeometry(RB + 0.05, RB + 0.05, HB - 0.35, 90, 1, true, 0, 1); hud.dispose()
    const him: THREE.Vector3[][] = [RB + 0.03, RB + 0.12].map((r) => Array.from({ length: 91 }, (_, i) => { const w = a0 + 0.0 + ((a1 - a0) * i) / 90; return V(r * Math.cos(w), 0, r * Math.sin(w)) }))
    const pos: number[] = [], idx: number[] = []; const yt = -0.32, yb = -HB
    him.forEach((R) => R.forEach((p) => pos.push(p.x, yt, p.z, p.x, yb, p.z))); const N = 91 * 2
    for (let i = 0; i < 90; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); idx.push(N + a, N + a + 2, N + a + 1, N + a + 1, N + a + 2, N + a + 3); idx.push(a, a + 2, N + a, a + 2, N + a + 2, N + a) } for (const a of [0, 180]) idx.push(a, N + a, a + 1, N + a, N + a + 1, a + 1)
    const hi = new THREE.BufferGeometry(); hi.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hi.setIndex(idx); const hi2 = hi.toNonIndexed(); hi2.computeVertexNormals()
    const lag = Array.from({ length: LOG }, (_, i) => { const r = RC + i * TY + 0.006, R = RC + (i + 1) * TY - 0.006, h = HB; const g = new THREE.LatheGeometry([[r, -h], [R, -h], [R, -0.02], [R - 0.02, 0], [r + 0.02, 0], [r, -0.02], [r, -h]].map(([x, y]) => new THREE.Vector2(x, y)), 72).toNonIndexed(); g.computeVertexNormals(); const n = g.attributes.normal, p = g.attributes.position; for (let k = 0; k < p.count; k++) if (Math.abs(n.getY(k)) < 0.3) { const x = p.getX(k), z = p.getZ(k), q = Math.hypot(x, z), t = q > (r + R) / 2 ? 1 : -1; n.setXYZ(k, (t * x) / q, 0, (t * z) / q) } return g })
    // Beinfruma með greinum eftir smágöngum: flöt liggur í xy, z vísar út frá miðju beinþáttar.
    const gr: THREE.BufferGeometry[] = [kula([0, 0, 0], [0.105, 0.052, 0.034], 18, 12)]
    for (let i = 0; i < 16; i++) { const w = (i / 16) * 6.283 + 0.2 * Math.sin(i * 3), l = 0.17 + 0.09 * slembi(i, 3), a = V(0.09 * Math.cos(w), 0.043 * Math.sin(w), 0), c = V(l * Math.cos(w + 0.12), l * 0.8 * Math.sin(w + 0.12), 0.004); gr.push(stong(a, c, 0.0075, 6, 0.003)); if (i % 2) gr.push(stong(c.clone().lerp(a, 0.45), V(c.x + 0.05 * Math.cos(w + 1.2), c.y + 0.05 * Math.sin(w + 1.2), 0.004), 0.004, 5, 0.002)) }
    const ae = (x: number, z: number, r: number, y: number) => pipa([V(x, -HB, z), V(x * 0.9 + 0.02, -HB * 0.4, z), V(x, 1, z * 0.9), V(x * 1.1, y, z)], r, 60, 16)
    return { b, hi: hi2, lag, fr: saman(gr), sl: ae(-0.085, 0.03, 0.078, 3.95), bl: ae(0.085, -0.02, 0.09, 3.95), ta: ae(0.0, 0.14, 0.032, 3.95), vo: pipa([V(-RB - 0.6, -0.95, -1.35), V(-2.3, -0.98, -0.93), V(-1.2, -1, -0.5), V(-0.1, -1.02, 0)], 0.1, 60, 16), kor: new THREE.CylinderGeometry(0.075, 0.075, 0.34, 18) }
  }, [])
  const mB = useMemo(blokk, []), mL = useMemo(() => Array.from({ length: LOG }, (_, i) => lagefni(i)), []), mH = useMemo(() => efni('#c98b7e', { side: THREE.DoubleSide, roughness: 0.5 }), []), mS = useMemo(() => efni('#d02a36'), []), mV = useMemo(() => efni('#4a63c8'), []), mT = useMemo(() => efni('#f0cf55'), [])
  const mF = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.3 }), []), G = useRef<(THREE.Group | null)[]>([]), ut = useRef(0), t = useRef(0), a = useMemo(() => new THREE.Color('#5b2a63'), []), b = useMemo(() => new THREE.Color('#ff9a5a'), [])
  const fr = useMemo(() => { const L: { l: number; w: number; y: number; s: number }[] = []; for (let l = 0; l < LOG; l++) { const n = 5 + l * 3; for (let r = 0; r < 5; r++) for (let i = 0; i < n; i++) L.push({ l, w: ((i + (r % 2) * 0.5 + 0.25 * slembi(i + r * 9, l)) / n) * 6.283, y: -0.17 - r * 0.36 - 0.08 * slembi(i, r + l), s: 0.9 + 0.25 * slembi(i + r, l + 3) }) } return L }, [])
  const lyfta = (i: number) => ut.current * (LOG - 1 - i) * SKREF
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05); t.current += dt; ut.current += (TH.ut - ut.current) * (1 - Math.exp(-dt * 5)); G.current.forEach((g, i) => { if (g) g.position.y = lyfta(i) }) })
  const bylgja = (l: number) => { const f = (t.current * 0.55) % 1.7, d = f - l * 0.16; return TH.straum * mjuk(0, 0.1, d) * (1 - mjuk(0.1, 0.5, d)) }
  return (
    <group position={[0.75, -1.05, 0]} rotation={[0, -0.25, 0]}>
      <mesh geometry={F.b} material={mB} raycast={() => null} /><mesh geometry={F.hi} material={mH} raycast={() => null} />
      {F.lag.map((g, i) => <group key={i} ref={(x) => { G.current[i] = x }}><mesh geometry={g} material={mL[i]} raycast={() => null} /></group>)}
      <group scale={[1, 0.98, 1]}><mesh geometry={F.sl} material={mS} raycast={() => null} /><mesh geometry={F.bl} material={mV} raycast={() => null} /><mesh geometry={F.ta} material={mT} raycast={() => null} /></group>
      <mesh geometry={F.vo} material={mS} raycast={() => null} />
      <Eintok n={fr.length} geo={F.fr} efni={mF} f={(i, o) => { const q = fr[i], r = RC + (q.l + 1) * TY - 0.004; o.position.set(r * Math.cos(q.w), q.y + lyfta(q.l), r * Math.sin(q.w)); o.rotation.y = Math.PI / 2 - q.w; o.scale.setScalar(q.s) }} lita={(i, c) => c.copy(a).lerp(b, bylgja(fr[i].l))} />
      <Eintok n={12} geo={F.kor} efni={mS} f={(i, o) => { const c = OD[i]; if (!c) return false; o.position.set(c[0], -0.05, c[1]) }} />
      {merki && <><Merki position={[0.2, 3.5, 0]} hlid={44} flokkur="lina" texti="Æðar og taug" breyta={(e) => { e.style.opacity = '1' }} /><Merki position={[-3.5, -1.7, -1.3]} hlid={-34} flokkur="lina" texti="Æð úr beinhimnu" /><Merki position={[-1.9, -0.05, -1.7]} hlid={-54} flokkur="lina" texti="Þétt bein" /></>}
    </group>
  )
}
// Miðjur nálægra beinþátta, sami útreikningur og í litaranum.
const OD: [number, number][] = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, -1], [-1, 1], [1, 1], [-1, -1], [2, -1], [1, -2], [-1, 2], [-2, 1]].map(([x, y]) => [(x + y * 0.5) * 1.62 + 0.2 * Math.sin(x * 5.3 + y * 2.1), y * 0.866025 * 1.62 + 0.2 * Math.sin(y * 4.7 + x * 3.3)] as [number, number]).filter(([x, z]) => Math.hypot(x, z) < RB - 0.4 && Math.abs(Math.atan2(z, x) - Math.PI / 2) > 1.3)
