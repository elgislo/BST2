import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../../svid/net'
import { Merki } from '../../svid/Merki'
import { vefjaefni } from '../../svid/vefur'
import { efni } from '../sameiginlegt/Eintok'
import { V } from '../sameiginlegt/form'

/** Vinstri handleggur. Olnbogaásinn er x-ásinn í núllpunkti, upphandleggurinn lóðréttur og +z fram. Ein eining er 10 cm. */
const HOND = V(0.045, -2.95, 0.8), FESTA = V(0.104, -0.444, 0.155), UPPTOK = V(-0.19, 2.97, 0.144)
export const PHI0 = (Math.atan2(HOND.z, -HOND.y) * 180) / Math.PI
const GR = Math.PI / 180
export const AR = { phi: 80, mPhi: 90, lod: 5, upp: false, sjalf: false, P: 0.5, a: 1, v: 0, bid: 0, fI: 0.4, rI: 0.4 }

/** Hill-ferillinn: kraftur sem hlutfall af mesta krafti í kyrrstöðu eftir hraða styttingar (1 er mesti hraði). Neikvæður hraði er lenging. */
const A = 0.25
export const LENGING = 1.15
export const kraftur = (v: number) => (v >= 0 ? (A * (1 - v)) / (v + A) : 1 + (LENGING - 1) * (1 - Math.exp(v * 16)))
export const hradi = (P: number) => (P <= 1 ? (A * (1 - P)) / (P + A) : P < LENGING - 0.004 ? Math.log(1 - (P - 1) / (LENGING - 1)) / 16 : -0.55)

const snua = (p: THREE.Vector3, th: number, ut = V(0, 0, 0)) => { const c = Math.cos(th), s = Math.sin(th); return ut.set(p.x, p.y * c - p.z * s, p.y * s + p.z * c) }
const horn = (phi: number) => -(phi - PHI0) * GR
/** Fjarlægð sinarinnar frá olnbogaásnum í cm. Nær útréttu liggur hún fram yfir olnbogann og fer ekki nær en um 2 cm. */
export function armarVodva(phi: number, upp: boolean) {
  if (upp) return 2.1
  const f = snua(FESTA, horn(phi)), dy = UPPTOK.y - f.y, dz = UPPTOK.z - f.z, d = Math.abs(f.y * dz - f.z * dy) / Math.hypot(dy, dz)
  return Math.pow(d ** 4 + 0.19 ** 4, 0.25) * 10
}
export const armurLods = (phi: number) => Math.abs(snua(HOND, horn(phi)).z) * 10
export const togkraftur = (phi: number, lod: number, upp: boolean) => (lod * armurLods(phi)) / armarVodva(phi, upp)

type Gerd = 'lina' | 'sveigja'
interface Vodvi { n: string; gerd: Gerd; O: THREE.Vector3; I: THREE.Vector3; sin: [number, number]; hopur: 'beygir' | 'med' | 'rettir' | 'kyrr' }
const VODVAR: Vodvi[] = [
  { n: 'langi', gerd: 'lina', O: V(-0.066, 3.008, 0.074), I: FESTA, sin: [0.2, 0.86], hopur: 'beygir' },
  { n: 'stutti', gerd: 'lina', O: V(-0.307, 2.931, 0.214), I: FESTA, sin: [0.13, 0.95], hopur: 'beygir' },
  { n: 'undir', gerd: 'lina', O: V(0.097, 1.789, 0.103), I: V(0, -0.427, 0.036), sin: [0.02, 0.9], hopur: 'med' },
  { n: 'sveifarvodvi', gerd: 'lina', O: V(0.181, 1.038, -0.119), I: V(0.302, -2.333, 0.595), sin: [0.03, 0.6], hopur: 'med' },
  { n: 'thri_langi', gerd: 'sveigja', O: V(-0.187, 2.623, -0.217), I: V(0.03, -0.06, -0.2), sin: [0.08, 0.72], hopur: 'rettir' },
  { n: 'thri_ytri', gerd: 'sveigja', O: V(0.12, 2.504, -0.1), I: V(0.03, -0.06, -0.2), sin: [0.04, 0.76], hopur: 'rettir' },
  { n: 'thri_innri', gerd: 'sveigja', O: V(-0.009, 2.162, -0.076), I: V(0.03, -0.06, -0.2), sin: [0.04, 0.86], hopur: 'rettir' },
]
/** Vöðvi sem fylgir liðnum: strekkist milli upptaka og festu, eða leggst utan um olnbogann eins og sin þríhöfðans. */
function vodvaefni(v: Vodvi) {
  const u = { uO: { value: v.O }, uI: { value: v.I }, uJ: { value: v.I.clone() }, uTh: { value: 0 }, uSin: { value: new THREE.Vector2(...v.sin) }, uV: { value: 0 } }
  const m = vefjaefni({ a: '#a83c35', b: '#842a29', tid: 11, hryf: 0.01, gljai: 0.4, tvihlida: true }), fyrri = m.onBeforeCompile
  m.customProgramCacheKey = () => 'armvodvi' + v.gerd
  m.onBeforeCompile = (s, r) => {
    fyrri.call(m, s, r); Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
uniform vec3 uO,uI,uJ;uniform float uTh;varying float lT;
vec3 sn(vec3 v,vec3 a,float c){return v*c+cross(a,v)+a*dot(a,v)/(1.+c);}
vec3 hr(vec3 v,float h){float c=cos(h),s=sin(h);return vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);}
vec3 faera(vec3 p,inout vec3 n){
${v.gerd === 'lina' ? `float L=distance(uI,uO),M=distance(uJ,uO);vec3 e=(uI-uO)/L,f=(uJ-uO)/M;float t=dot(p-uO,e)/L;lT=t;vec3 q=p-uO-t*L*e,a=cross(e,f);float c=dot(e,f),k=M/L,w=sin(3.14159*clamp(t,0.,1.));
q*=1.+(1./k-1.)*w*w;n=sn(n,a,c);return uO+f*t*M+sn(q,a,c);`
    : `float T=uO.y,B=uI.y,R=.2,d=R*uTh,y=p.y,k=1.+d/(T-B);lT=(T-y)/(T-B);float w=sin(3.14159*clamp(lT,0.,1.));if(y<T)y=T-(T-y)*k;float g=1.+(1./sqrt(k)-1.)*w;vec3 q=vec3(p.x*g,y,p.z*g);
if(y<B){float h=min((B-y)/R,max(uTh,0.));q.y=y+h*R;n=hr(n,-h);return hr(q,-h);}return q;`}
}`).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvec3 nyr=faera(position,objectNormal);').replace('vO=position;', 'vO=position;transformed=nyr;')
    s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', 'varying vec3 vO;varying float lT;uniform vec2 uSin;uniform float uV;')
      .replace('#include <roughnessmap_fragment>', `{float e=max(smoothstep(uSin.x+.03,uSin.x-.05,lT),smoothstep(uSin.y-.03,uSin.y+.07,lT));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.72,.6),e*.85);diffuseColor.rgb*=.62+.75*uV*(1.-e)+.3*e;}\n#include <roughnessmap_fragment>`)
      .replace('#include <opaque_fragment>', 'outgoingLight+=vec3(.95,.2,.1)*uV*.2*(1.-smoothstep(uSin.y-.05,uSin.y+.05,lT));if(!gl_FrontFacing)outgoingLight=vec3(.17,.028,.03);\n#include <opaque_fragment>')
  }
  return { m, u }
}
/** Ör sem lengist með kraftinum. */
function Or({ litur, f }: { litur: string; f: () => { p: THREE.Vector3; d: THREE.Vector3; l: number } }) {
  const g = useRef<THREE.Group>(null), b = useRef<THREE.Mesh>(null), o = useRef<THREE.Mesh>(null), m = useMemo(() => new THREE.MeshBasicMaterial({ color: litur, toneMapped: false, depthTest: false, transparent: true }), [litur])
  useFrame(() => { const { p, d, l } = f(), G = g.current!; G.visible = l > 0.02; G.position.copy(p); G.quaternion.setFromUnitVectors(UPP, d); const h = Math.min(0.26, l * 0.7); b.current!.scale.set(1, Math.max(0.001, l - h), 1); b.current!.position.y = (l - h) / 2; o.current!.position.y = l - h / 2; o.current!.scale.setScalar(h / 0.26) })
  return <group ref={g}><mesh ref={b} material={m} renderOrder={20}><cylinderGeometry args={[0.045, 0.045, 1, 12]} /></mesh><mesh ref={o} material={m} renderOrder={20}><coneGeometry args={[0.12, 0.26, 18]} /></mesh></group>
}
const UPP = V(0, 1, 0)
/** Strik milli tveggja punkta sem hreyfast. */
function Strik({ litur, r = 0.022, a, b }: { litur: string; r?: number; a: THREE.Vector3; b: THREE.Vector3 }) {
  const g = useRef<THREE.Mesh>(null), d = useMemo(() => V(0, 0, 0), [])
  useFrame(() => { d.copy(b).sub(a); const l = d.length() || 1e-4; g.current!.position.copy(a).addScaledVector(d, 0.5); g.current!.scale.set(1, l, 1); g.current!.quaternion.setFromUnitVectors(UPP, d.divideScalar(l)) })
  return <mesh ref={g} renderOrder={19}><cylinderGeometry args={[r, r, 1, 10]} /><meshBasicMaterial color={litur} toneMapped={false} depthTest={false} transparent opacity={0.95} /></mesh>
}
const XV = -0.62, KVARDI = 0.035
export const LITIR = { vodvi: '#ffc45a', lod: '#7cc4ff' }
const cm = (x: number) => `${x.toFixed(1).replace('.', ',')} cm`

export function Armur({ orvar = true, children }: { orvar?: boolean; children?: ReactNode }) {
  const { scene } = useLikanskra('./models/stod-armur.glb')
  const geo = useMemo(() => { const m: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) m[o.name] = (o as THREE.Mesh).geometry }); return m }, [scene])
  const E = useMemo(() => VODVAR.map(vodvaefni), []), bein = useMemo(() => vefjaefni({ a: '#e3d3b2', b: '#b89a70', tid: 8, hryf: 0.009, gljai: 0.18 }), [])
  const oxl = useMemo(() => vefjaefni({ a: '#a83c35', b: '#842a29', tid: 11, hryf: 0.01, gljai: 0.3, gegn: 0.22, tvihlida: true }), [])
  const jarn = useMemo(() => efni('#39404c', { metalness: 0.75, roughness: 0.34, emissiveIntensity: 0.02, envMapIntensity: 1.1 }), []), ol = useMemo(() => efni('#8c6a4a', { roughness: 0.8, clearcoat: 0, emissiveIntensity: 0.04 }), [])
  const fr = useRef<THREE.Group>(null), hl = useRef<THREE.Group>(null), pl = useRef<THREE.Group>(null), tr = useRef<THREE.Group>(null), hj = useRef<THREE.Group>(null), sveifla = useRef({ x: 0, v: 0, z0: 0 })
  const P = useMemo(() => ({ e: V(XV, 0, 0), fot: V(XV, 0, 0), lz: V(XV, 0, 3), h: V(0, 0, 0), i: V(0, 0, 0), d: V(0, 1, 0), t: V(0, 0, 0), nidur: V(0, -1, 0), lin: V(XV, 0, 3) }), [])
  const merkiV = useRef<THREE.Group>(null), merkiL = useRef<THREE.Group>(null)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05)
    if (AR.sjalf) {
      const p = AR.P / AR.a; AR.v = hradi(p); if (Math.abs(p - 1) < 0.025) AR.v = 0
      const i = AR.phi
      if (AR.bid > 0) { AR.bid -= dt; AR.v = 0; if (AR.bid < 0.9) AR.phi += (AR.mPhi - AR.phi) * (1 - Math.exp(-dt * 6)) }
      else { AR.phi = Math.min(132, Math.max(34, AR.phi + AR.v * 130 * dt)); if ((AR.phi >= 132 && AR.v > 0) || (AR.phi <= 34 && AR.v < 0)) { AR.bid = 1.8; AR.mPhi = i > 80 ? 36 : 128 } }
    } else AR.phi += (AR.mPhi - AR.phi) * (1 - Math.exp(-dt * 7))
    const th = horn(AR.phi), upp = AR.upp && !AR.sjalf
    fr.current!.rotation.x = th; snua(HOND, th, P.h)
    const k = 1 - Math.exp(-dt * 6), afl = AR.sjalf ? AR.a : Math.min(1, 0.35 + togkraftur(AR.phi, AR.lod, upp) / 110)
    VODVAR.forEach((v, j) => { const { u } = E[j]; snua(v.I, th, u.uJ.value); u.uTh.value = -th; const m = v.hopur === 'rettir' ? (upp ? afl : 0.06) : v.hopur === 'beygir' ? (upp ? 0.06 : afl) : upp ? 0.04 : afl * 0.45; u.uV.value += (m - u.uV.value) * k })
    // Sin og armar
    snua(FESTA, th, P.i)
    if (upp) { P.d.set(0, 1, 0); P.fot.set(XV, 0, -0.21); P.i.set(XV, 0, -0.21) }
    else { P.d.copy(UPPTOK).sub(P.i); P.d.x = 0; P.d.normalize(); const s = -(P.i.y * P.d.y + P.i.z * P.d.z); P.fot.set(XV, P.i.y + P.d.y * s, P.i.z + P.d.z * s); const r = Math.hypot(P.fot.y, P.fot.z), m = armarVodva(AR.phi, false) / 10; if (r > 0.01) P.fot.multiplyScalar(m / r); else P.fot.set(0, 0, m); P.fot.x = XV; P.i.x = XV }
    P.lz.set(XV, 0, P.h.z); P.lin.set(XV, P.h.y, P.h.z)
    merkiV.current!.position.set(XV, P.fot.y / 2, P.fot.z / 2); merkiL.current!.position.set(XV, 0, P.h.z * 0.62)
    // Lóðið hangir alltaf lóðrétt og sveiflast aðeins þegar höndin hreyfist
    const S = sveifla.current, hz = (P.h.z - S.z0) / Math.max(dt, 1e-3); S.z0 = P.h.z; S.v += (-26 * S.x - 3.2 * S.v - hz * 1.6) * dt; S.x = Math.max(-0.5, Math.min(0.5, S.x + S.v * dt))
    const kg = AR.sjalf ? 3 + 15 * AR.P : AR.lod, st = 0.24 + 0.115 * Math.cbrt(kg)
    hl.current!.position.copy(P.h); hl.current!.visible = !upp; hl.current!.rotation.x = -S.x; pl.current!.scale.setScalar(st / 0.5)
    tr.current!.visible = upp; tr.current!.position.copy(P.h); hj.current!.rotation.x = -AR.phi * 0.09; (tr.current!.children[3] as THREE.Object3D).scale.setScalar(st / 0.5)
  })
  const kg = () => (AR.sjalf ? 0 : AR.lod)
  return (
    <group>
      {['herdablad', 'vidbein', 'upparmsbein'].map((n) => geo[n] && <mesh key={n} geometry={geo[n]} material={bein} raycast={() => null} />)}
      <mesh geometry={geo.axlarvodvi} material={oxl} renderOrder={4} raycast={() => null} />
      {VODVAR.map((v, i) => <mesh key={v.n} geometry={geo[v.n]} material={E[i].m} frustumCulled={false} raycast={() => null} />)}
      <group ref={fr}>
        {['oln', 'sveif', 'hond'].map((n) => <mesh key={n} geometry={geo[n]} material={bein} raycast={() => null} />)}
        <mesh material={ol} position={HOND} rotation={[Math.PI / 2 + PHI0 * GR, 0, 0]} scale={[1, 0.62, 1]}><torusGeometry args={[0.45, 0.045, 12, 48]} /></mesh>
      </group>
      <group ref={hl}>
        <mesh material={ol} position={[0, -0.55, 0]}><cylinderGeometry args={[0.028, 0.028, 1.1, 10]} /></mesh>
        <group ref={pl} position={[0, -1.1, 0]}><Lod jarn={jarn} /></group>
      </group>
      <group ref={tr}>
        <mesh material={ol} position={[0, 1.35, 0]}><cylinderGeometry args={[0.028, 0.028, 2.7, 10]} /></mesh>
        <group ref={hj} position={[0, 2.7, 0.42]}><mesh material={jarn} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.42, 0.07, 14, 48]} /></mesh>{[0, 1, 2].map((i) => <mesh key={i} material={jarn} rotation={[(i * Math.PI) / 3, 0, 0]}><boxGeometry args={[0.05, 0.8, 0.07]} /></mesh>)}</group>
        <mesh material={ol} position={[0, 1.95, 0.84]}><cylinderGeometry args={[0.028, 0.028, 1.5, 10]} /></mesh>
        <group position={[0, 1.2, 0.84]}><Lod jarn={jarn} /></group>
      </group>
      <group visible={orvar}>
        <Strik litur={LITIR.vodvi} r={0.034} a={P.e} b={P.fot} /><Strik litur={LITIR.lod} r={0.034} a={P.e} b={P.lz} /><Strik litur={LITIR.lod} r={0.011} a={P.lz} b={P.lin} />
        <mesh position={P.e} renderOrder={21}><sphereGeometry args={[0.085, 20, 16]} /><meshBasicMaterial color="#ffffff" depthTest={false} transparent toneMapped={false} /></mesh>
        <Or litur={LITIR.vodvi} f={() => ({ p: P.i, d: P.d, l: togkraftur(AR.phi, kg(), AR.upp) * KVARDI })} />
        <Or litur={LITIR.lod} f={() => ({ p: P.lin, d: AR.upp ? UPP : P.nidur, l: kg() * KVARDI })} />
        <group ref={merkiV}><Merki position={[0, 0, 0]} hlid={-40} flokkur="lina" texti="4,7 cm" breyta={(e) => { e.textContent = cm(armarVodva(AR.phi, AR.upp)) }} /></group>
        <group ref={merkiL}><Merki position={[0, 0.16, 0]} texti="31,0 cm" breyta={(e) => { e.textContent = cm(armurLods(AR.phi)) }} /></group>
      </group>
      {children ?? <><Merki position={[-0.35, 1.45, 0.55]} hlid={46} flokkur="lina" texti="Tvíhöfði" /><Merki position={[-0.25, 1.5, -0.55]} hlid={-46} flokkur="lina" texti="Þríhöfði" /></>}
    </group>
  )
}
/** Lóð úr þremur skífum. */
function Lod({ jarn }: { jarn: THREE.Material }) {
  const g = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.36, 0], [0.44, 0.03], [0.46, 0.1], [0.46, 0.2], [0.44, 0.27], [0.36, 0.3], [0, 0.3]].map(([x, y]) => new THREE.Vector2(x, y)), 64), [])
  return <group>{[-0.3, -0.62, -0.94].map((y, i) => <mesh key={y} geometry={g} material={jarn} position={[0, y, 0]} scale={[1 + i * 0.09, 1, 1 + i * 0.09]} />)}<mesh material={jarn} position={[0, -0.42, 0]}><cylinderGeometry args={[0.045, 0.045, 1.05, 14]} /></mesh><mesh material={jarn} position={[0, 0.08, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.1, 0.028, 10, 28]} /></mesh></group>
}
