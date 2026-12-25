import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { bjarmi } from '../alag/Gigt'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { grindefni, sameina } from '../sameiginlegt/grindefni'

/** Beinkröm. skortur 0–1 er hve mikið vantar af D-vítamíni og timi 0–1 hve lengi. barn: vaxtarplöturnar eru opnar. */
export const KR = { skortur: 0, timi: 0, barn: true, s: 0 }
// Fæturnir bogna út um hnén en halda sér við mjöðm og ökkla. Beinendarnir gildna við vaxtarplöturnar.
const HAUS = `uniform float uS,uB;
vec3 kF(vec3 p){float e=(exp(-pow((p.y+5.95)/.3,2.))+exp(-pow((p.y+6.72)/.3,2.))+.8*exp(-pow((p.y+9.72)/.22,2.)))*uB*uS*.3;p.x+=(p.x-.74)*e;p.z+=(p.z-.77)*e;float u=clamp((-1.95-p.y)/8.1,0.,1.);p.x+=uB*uS*(.98*sin(3.14159*u)-.12*sin(6.28318*u));p.z+=uB*uS*.16*sin(3.14159*u);return p;}`
const LITUN = `{float t=.03+.13*uS,j=.05*uS*sin(gO.x*31.+sin(gO.z*23.))+.012*sin(gO.z*40.);float b=max(smoothstep(t+.02,t-.02,abs(gO.y+5.95+j)),max(smoothstep(t+.02,t-.02,abs(gO.y+6.72+j)),smoothstep(t*.8+.02,t*.8-.02,abs(gO.y+9.72+j))))*uB;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.42,.54),b);
float s=(1.-uB)*uS,l=dot(gO.xy-vec2(1.12,-1.98),vec2(.78,.62))+.02*sin(gO.z*60.)+.012*sin(gO.z*140.);float r=smoothstep(.03*s,.0,abs(l))*step(.5,s+.2)*step(gO.y,-1.5)*step(-2.5,gO.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.01,.01),r);}`
const simi = matchMedia('(max-width: 760px)').matches, RB = 1.15
export function Beinkrom() {
  const { nodes: L } = useLikanskra('./models/stod-leggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const u = useMemo(() => ({ uS: { value: 0 }, uB: { value: 1 } }), [])
  const E = useMemo(() => ({ bein: grindefni({ litur: '#cbb083', haus: HAUS, hnutar: 'transformed=kF(transformed);', fhaus: 'uniform float uS,uB;', litun: LITUN, u, lykill: 'krom' }), mj: grindefni({ litur: '#a08f78', gegn: 0.4, lykill: 'g' }), hart: [efni('#d3b98a', { roughness: 0.6, clearcoat: 0.1 }), efni('#b89a68', { roughness: 0.6, clearcoat: 0.1 })], mjukt: efni('#d4708c', { roughness: 0.5, emissiveIntensity: 0.1 }), fr: efni('#7a6fd0', { emissiveIntensity: 0.16 }), kj: efni('#3c2f7a'), hol: efni('#4a2a1c', { roughness: 0.9 }), ljos: bjarmi('#a02a18'), trefja: efni('#a8506c', { roughness: 0.6 }) }), [u])
  const G = useMemo(() => ({ fotur: sameina(['laerleggur', 'hneskel', 'skoflungur', 'dalkur', 'vala', 'fotur'].map((n) => L[n].geometry)), mj: sameina([H.mjodmV.geometry, H.mjodmH.geometry, H.spjald.geometry]), sivaln: new THREE.CylinderGeometry(1, 1, 1, 72).rotateX(Math.PI / 2).translate(0, 0, -0.5), kula: new THREE.SphereGeometry(1, 18, 14), hringur: new THREE.TorusGeometry(1, 0.012, 6, 90), fruma: new THREE.CapsuleGeometry(0.13, 0.12, 8, 16).rotateZ(Math.PI / 2) }), [L, H])
  const hart = useRef<(THREE.Mesh | null)[]>([]), bjalki = useRef<THREE.Group>(null), ljos = useRef<(THREE.Mesh | null)[]>([]), t = useRef(0)
  /** Harður kjarni bjálkans. Afgangurinn út að RB er ókalkaður. */
  const rk = () => RB * (0.94 - 0.42 * u.uS.value)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * 3); t.current += dt
    KR.s = Math.min(1, KR.skortur * KR.timi * 1.15); u.uS.value += (KR.s - u.uS.value) * k; u.uB.value += ((KR.barn ? 1 : 0) - u.uB.value) * k
    hart.current.forEach((m, i) => { if (m) { const r = rk() * (1 - i * 0.155); m.scale.set(r, r, 1.5) } })
    bjalki.current!.rotation.y = -0.42 + 0.12 * Math.sin(t.current * 0.4)
    const a = (1 - u.uB.value) * Math.max(0, u.uS.value - 0.35) * 1.5; ljos.current.forEach((m) => { if (m) { m.visible = a > 0.03; m.scale.setScalar((0.42 + 0.05 * Math.sin(t.current * 4)) * Math.min(1, a * 1.6)) } })
  })
  const syna = (f: () => boolean) => (e: HTMLElement) => { e.style.opacity = f() ? '1' : '0' }
  return <>
    <group position={simi ? [-0.75, 3.05, 0] : [-0.75, 3.15, 0]} scale={0.52} rotation={[0, 0.12, 0]}>
      {[1, -1].map((s, i) => <group key={s} scale={[s, 1, 1]}><mesh geometry={G.fotur} material={E.bein} raycast={() => null} frustumCulled={false} /><mesh ref={(e) => { ljos.current[i] = e }} position={[1.12, -1.98, 0.75]} geometry={G.kula} material={E.ljos} raycast={() => null} renderOrder={6} /></group>)}
      <mesh geometry={G.mj} material={E.mj} raycast={() => null} renderOrder={2} />
      <Merki position={[0.95, -9.72, 0.9]} hlid={64} flokkur="lina" texti="Vaxtarplötur" breyta={syna(() => u.uB.value > 0.5)} /><Merki position={[1.3, -1.98, 0.8]} hlid={46} flokkur="lina" texti="Sprunga í lærleggshálsi" breyta={syna(() => u.uB.value < 0.5 && u.uS.value > 0.5)} />
    </group>
    <group position={simi ? [1.75, 0.1, 0.6] : [2.35, -0.05, 0.6]} scale={simi ? 0.76 : 1}><group ref={bjalki}>
      {[0, 1, 2, 3, 4].map((i) => <mesh key={i} ref={(e) => { hart.current[i] = e }} geometry={G.sivaln} material={E.hart[i % 2]} position={[0, 0, 0.16 + i * 0.03]} raycast={() => null} />)}
      <mesh geometry={G.sivaln} material={E.mjukt} scale={[RB, RB, 1.35]} raycast={() => null} />
      {/* Kollagenlög í mjúka grunninum */}
      <Eintok n={7} geo={G.hringur} efni={E.trefja} f={(i, o) => { const r = rk() + (RB - rk()) * ((i + 0.6) / 7); o.position.z = 0.0; o.rotation.z = i; o.scale.set(r, r * (1 - 0.012 * (i % 3)), 1) }} />
      <Eintok n={16} geo={G.kula} efni={E.hol} f={(i, o) => { const w = slembi(i) * 6.28, r = rk() * (0.2 + 0.7 * slembi(i, 1)), h = Math.min(4, Math.floor((1 - r / rk()) / 0.155)); o.position.set(r * Math.cos(w), r * Math.sin(w), 0.165 + h * 0.03); o.rotation.z = w + 1.57; o.scale.set(0.06, 0.026, 0.02) }} />
      <Eintok n={66} geo={G.fruma} efni={E.fr} f={(i, o, tt) => { const w = ((i % 22) / 22) * 6.283, z = -0.12 - Math.floor(i / 22) * 0.36; o.position.set((RB + 0.12) * Math.cos(w), (RB + 0.12) * Math.sin(w), z); o.rotation.z = w + 1.57; o.scale.setScalar(1 + 0.04 * Math.sin(tt * 2 + i)) }} />
      <Eintok n={22} geo={G.kula} efni={E.kj} kyrr f={(i, o) => { const w = (i / 22) * 6.283; o.position.set((RB + 0.14) * Math.cos(w), (RB + 0.14) * Math.sin(w), 0.0); o.rotation.z = w; o.scale.set(0.055, 0.075, 0.05) }} />
    </group>
      {/* Kalsíum og fosfat setjast í beingrunninn þegar nóg er af D-vítamíni */}
      <Agnir n={110} litur="#cfe6f5" r={0.034} ljos={0.12} f={(i, tt, o) => { if (slembi(i, 4) > 1 - 0.93 * KR.skortur) return false; const v = (tt * 0.16 + slembi(i)) % 1, w = slembi(i, 1) * 6.283, r = 2 + (rk() - 2) * v; o.position.set(r * Math.cos(w), r * Math.sin(w), 0.22 + 0.25 * slembi(i, 2)); o.scale.setScalar(Math.min(1, v * 8, (1 - v) * 10)) }} />
      {!simi && <Merki position={[0, 0, 0.5]} texti="Kalkað bein" />}<Merki position={[0.78, -0.72, 0.2]} hlid={40} flokkur="lina" texti="Ókalkaður beingrunnur" breyta={syna(() => u.uS.value > 0.25)} /><Merki position={[0, 1.5, 0]} texti="Beinmyndunarfrumur" />
    </group>
  </>
}
