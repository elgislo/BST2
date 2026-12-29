import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { V, bordi, pipa } from '../sameiginlegt/form'

/** Liðbrjósk undir álagi. thungi 0–1, ganga: taktfast álag, gag: próteóglýkön heil. djup er næring dýpst í brjóskinu, sleipt er hve þunnfljótandi liðvökvinn er og vatn hve mikið vatn er í brjóskinu. */
export const SV = { thungi: 0, ganga: 0, gag: 1, djup: 0.8, sleipt: 0.4, vatn: 1 }
const H0 = 1.25, B = 5.4, Dy = 1.7, FR = 9
const yS = (x: number) => 0.075 * x * x - 0.3, mest = (x: number) => 1 - 0.012 * x * x
const GL = `uniform float kP,kD,kH;varying vec2 kU;varying vec3 kPo;float kS(float x){return .075*x*x-.3;}float kM(float x){return 1.-.012*x*x;}`
function lagefni(uppi: boolean, brjosk: boolean, u: Record<string, { value: number }>, N: { value: Float32Array }) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: brjosk ? 0.3 : 0.65, clearcoat: brjosk ? 0.6 : 0.1, clearcoatRoughness: 0.3, envMapIntensity: 0.25, side: THREE.DoubleSide }), s = uppi ? '-' : '+', o = uppi ? '+' : '-'
  m.customProgramCacheKey = () => `svampur${uppi}${brjosk}`
  m.onBeforeCompile = (S) => {
    Object.assign(S.uniforms, u, { kN: N })
    S.vertexShader = S.vertexShader.replace('#include <common>', '#include <common>\n' + GL)
      .replace('#include <begin_vertex>', `vec3 transformed=position;float ku=position.y+.5;float kh=${H0.toFixed(2)}*(1.-kH*kP*kM(position.x));float kb=kS(position.x)${o}${H0.toFixed(2)}${uppi ? '-kD' : ''};
kPo=position;kU=vec2(position.x,ku);transformed.y=kb${brjosk ? `${s}ku*kh` : `${o}ku*1.5`};`)
    S.fragmentShader = S.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 kU;varying vec3 kPo;uniform float kN[${FR}];uniform float kP;`)
      .replace('#include <color_fragment>', brjosk ? `float kx=kU.x,ku=kU.y;float kb=.16/(1.09-ku)+.03*sin(kx*7.);float l1=abs(fract((kx+kb)*3.4)-.5),l2=abs(fract((kx-kb)*3.4+.3)-.5);float th=smoothstep(.07,.0,l1)+smoothstep(.07,.0,l2);
int ki=int(clamp((1.-ku)*${FR}.,0.,${FR - 1}.));float nn=kN[ki];vec3 kc=mix(vec3(.10,.19,.27),vec3(.2,.44,.52),.35+.65*nn);kc=mix(kc,vec3(.42,.62,.64),.4*smoothstep(.9,1.,ku));kc+=th*.07;kc=mix(kc,vec3(.42,.34,.22),smoothstep(.1,.03,ku));kc*=1.-.35*smoothstep(.012,.0,abs(ku-.1));diffuseColor.rgb=kc;`
        : `float g=sin(kPo.x*13.+sin(kPo.y*9.+kPo.z*7.)*1.6+kPo.z*6.)*sin(kPo.y*13.+sin(kPo.x*8.+kPo.z*5.)*1.8);float hol=smoothstep(.1,.35,g)*smoothstep(.12,.3,kU.y);diffuseColor.rgb=mix(vec3(.52,.42,.27),vec3(.25,.05,.05),hol);`)
  }
  return m
}
export function Svampur({ children }: { children?: ReactNode }) {
  const u = useMemo(() => ({ kP: { value: 0 }, kD: { value: 0 }, kH: { value: 0.3 } }), []), N = useMemo(() => ({ value: new Float32Array(FR).fill(0.8) }), [])
  const M = useMemo(() => ({ bn: lagefni(false, true, u, N), bu: lagefni(true, true, u, N), kn: lagefni(false, false, u, N), ku: lagefni(true, false, u, N) }), [u, N])
  const box = useMemo(() => new THREE.BoxGeometry(B, 1, Dy, 80, 24, 6), []), st = useRef({ t: 0, p: 0, hr: 0.4, sl: 0.4, gag: 1 })
  const E = useMemo(() => ({ fruma: new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.35, clearcoat: 0.6 }), vatn: efni('#4fb4ff', { emissiveIntensity: 0.7, roughness: 0.15 }), naer: efni('#ffc23a', { emissiveIntensity: 0.9 }), himna: efni('#a8485a', { side: THREE.DoubleSide }), hylki: efni('#b39a78', { side: THREE.DoubleSide }), aed: efni('#c3202c', { emissiveIntensity: 0.25 }), vokvi: new THREE.MeshPhysicalMaterial({ color: '#d9c15a', transparent: true, opacity: 0.34, roughness: 0.1, clearcoat: 1, depthWrite: false }) }), [])
  const geoF = useMemo(() => new THREE.SphereGeometry(1, 14, 10), []), vG = useMemo(() => new THREE.BoxGeometry(B - 0.02, 1, Dy - 0.04, 60, 1, 1), []), grunnur = useMemo(() => (vG.attributes.position.array as Float32Array).slice(), [vG])
  const frumur = useMemo(() => {
    const L: { x: number; u: number; uppi: boolean; f: number }[] = []
    for (const uppi of [false, true]) for (let i = 0; i < 13; i++) {
      const x = -B / 2 + 0.25 + (i / 12) * (B - 0.5) + (slembi(i, uppi ? 3 : 4) - 0.5) * 0.12
      for (let j = 0; j < 3; j++) L.push({ x: x + (slembi(i * 3 + j, 8) - 0.5) * 0.05, u: 0.17 + j * 0.105 + slembi(i, 5) * 0.04, uppi, f: 0 })
      L.push({ x: Math.min(2.6, x + 0.18), u: 0.56 + slembi(i, 6) * 0.08, uppi, f: 0.3 }, { x: x - 0.05, u: 0.74 + slembi(i, 7) * 0.05, uppi, f: 0.6 }, { x: Math.min(2.6, x + 0.12), u: 0.92, uppi, f: 1 })
    }
    return L
  }, [])
  const hlidar = useMemo(() => [1, -1].map((s) => ({
    s, himna: bordi([[2.62 * s, 1.35], [3.0 * s, 1.05], [2.86 * s, 0.75], [3.12 * s, 0.42], [2.92 * s, 0.1], [3.1 * s, -0.25], [2.85 * s, -0.55], [2.62 * s, -0.85]], 0.12, -Dy / 2, Dy / 2).g,
    hylki: bordi([[2.62 * s, 1.75], [3.25 * s, 1.35], [3.42 * s, 0.4], [3.3 * s, -0.5], [2.62 * s, -1.25]], 0.13, -Dy / 2, Dy / 2 - 0.05).g,
    aed: pipa([V(3.12 * s, 1.35, Dy / 2), V(3.22 * s, 0.75, Dy / 2 + 0.02), V(3.2 * s, 0.1, Dy / 2 + 0.02), V(3.08 * s, -0.65, Dy / 2)], 0.045, 30, 8),
  })), [])
  const h = (x: number) => H0 * (1 - u.kH.value * u.kP.value * mest(x)), nedri = (x: number, w: number) => yS(x) - H0 + w * h(x), efri = (x: number, w: number) => yS(x) + H0 - u.kD.value - w * h(x)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), c = st.current; c.t += dt; c.gag += (SV.gag - c.gag) * dt * 2
    const mark = SV.ganga ? Math.pow(Math.max(0, Math.sin(c.t * 4.2)), 1.5) : SV.thungi, f0 = c.p
    // Vatnið kreistist út smám saman og sogast inn aftur þegar þunginn fer. Án próteóglýkana lyftir ekkert brjóskinu upp aftur.
    const inn = mark < c.p ? 1.8 * (0.12 + 0.88 * c.gag) + (SV.ganga ? 3 * c.gag : 0) : 5
    c.p += (Math.max(mark, 0.75 * (1 - c.gag)) - c.p) * (1 - Math.exp(-dt * inn)); u.kP.value = c.p; u.kH.value = 0.3 + 0.12 * (1 - c.gag)
    c.hr += (Math.min(1, Math.abs(c.p - f0) / Math.max(dt, 1e-3) * 0.6) - c.hr) * dt * 1.2; c.sl += ((c.hr > 0.15 ? 1 : 0) - c.sl) * dt * 0.35; SV.sleipt = c.sl
    u.kD.value = 2 * H0 * u.kH.value * c.p - 0.15 + 0.09 * c.p
    // Næring: sveim að ofan, hraðara þegar vökvinn hreyfist, og frumurnar nota hana jafnt og þétt.
    const D = 0.4 + 16 * c.hr, n = N.value
    for (let k = 0; k < 4; k++) for (let i = 0; i < FR; i++) { const a = i ? n[i - 1] : 1, b = i < FR - 1 ? n[i + 1] : n[i]; n[i] = Math.min(1, Math.max(0, n[i] + (dt / 4) * (D * (a + b - 2 * n[i]) - 0.055))) }
    SV.djup = n[FR - 1]; SV.vatn = 1 - 0.5 * c.p - 0.3 * (1 - c.gag)
    const p = vG.attributes.position; for (let i = 0; i < p.count; i++) { const x = grunnur[i * 3]; p.setY(i, grunnur[i * 3 + 1] > 0 ? efri(x, 1) : nedri(x, 1)) } p.needsUpdate = true
  })
  const Lag = ({ e }: { e: THREE.Material }) => <mesh geometry={box} material={e} frustumCulled={false} raycast={() => null} />
  return <group position={[1.0, 0.1, 0]} rotation={[0.16, -0.24, 0]} scale={0.7}>
    {Lag({ e: M.bn })}{Lag({ e: M.bu })}{Lag({ e: M.kn })}{Lag({ e: M.ku })}
    <mesh geometry={vG} material={E.vokvi} frustumCulled={false} raycast={() => null} renderOrder={3} />
    {hlidar.map((q) => <group key={q.s}><mesh geometry={q.hylki} material={E.hylki} raycast={() => null} /><mesh geometry={q.himna} material={E.himna} raycast={() => null} /><mesh geometry={q.aed} material={E.aed} raycast={() => null} /></group>)}
    <Eintok n={frumur.length} geo={geoF} efni={E.fruma} f={(i, o) => { const q = frumur[i]; o.position.set(q.x, q.uppi ? efri(q.x, q.u) : nedri(q.x, q.u), Dy / 2 + 0.005); o.scale.set(0.055 + 0.025 * q.f, 0.05 - 0.024 * q.f, 0.04) }} lita={(i, c) => { const v = N.value[Math.min(FR - 1, Math.floor((1 - frumur[i].u) * FR))]; c.setRGB(0.035 + 0.6 * v * v, 0.025 + 0.17 * v * v, 0.04 + 0.02 * v) }} />
    <Eintok n={170} geo={geoF} efni={E.vatn} f={(i, o, t) => {
      if (slembi(i, 9) > 0.35 + 0.65 * st.current.gag) return false
      const uppi = i % 2 === 0, x = (slembi(i, 1) - 0.5) * (B - 0.3) * 0.9, w = 0.2 + 0.75 * slembi(i, 2), e = Math.min(1, Math.max(0, st.current.p * 1.7 - slembi(i, 3) * 0.9)) * mest(x), a = mjuk(0, 0.6, e), b = mjuk(0.45, 1, e)
      const X0 = x + Math.sign(x || 1) * b * (0.5 + 1.3 * slembi(i, 4)), X = Math.sign(X0) * Math.min(Math.abs(X0), 2.55 + 0.3 * slembi(i, 7)), ut = mjuk(2.5, 2.7, Math.abs(X0)) * b, W = w + (1.06 - w) * a, xx = Math.max(-B / 2, Math.min(B / 2, X))
      o.position.set(X, (uppi ? efri(xx, W) : nedri(xx, W)) + 0.012 * Math.sin(t * 3 + i) + ut * (slembi(i, 8) - 0.35) * 0.9, Dy / 2 + 0.03 + 0.03 * b); o.scale.setScalar(0.024 + 0.012 * slembi(i, 5))
    }} />
    <Eintok n={90} geo={geoF} efni={E.naer} f={(i, o, t) => {
      // Næringin kemur úr æðum liðhimnunnar, berst með vökvanum og fer svo inn í brjóskið.
      const hr = st.current.hr, uf = (t * (0.05 + 0.02 * slembi(i, 3)) + slembi(i)) % 1; if (slembi(i, 6) > 0.25 + hr) return false
      const s = i % 2 ? 1 : -1, x0 = 2.9 * s, x1 = (slembi(i, 1) - 0.5) * 4, a = mjuk(0, 0.55, uf), d = mjuk(0.55, 1, uf) * (0.2 + 0.75 * hr), x = x0 + (x1 - x0) * a, xx = Math.max(-B / 2, Math.min(B / 2, x)), uppi = i % 4 < 2, mid = (nedri(xx, 1) + efri(xx, 1)) / 2, y = uppi ? efri(xx, 1 - d) : nedri(xx, 1 - d)
      o.position.set(x, mid + (y - mid) * mjuk(0.5, 0.65, uf), Dy / 2 + 0.05); o.scale.setScalar(0.028 * Math.sin(Math.PI * uf))
    }} />
    {children ?? <><Merki position={[-1.9, 0.75, Dy / 2]} texti="Glærbrjósk" hlid={-90} flokkur="lina" /><Merki position={[2.45, 2.15, Dy / 2]} texti="Bein" hlid={40} flokkur="lina" /><Merki position={[2.95, 0.4, Dy / 2]} texti="Liðhimna" hlid={50} flokkur="lina" /><Merki position={[0.6, -0.28, Dy / 2]} texti="Liðvökvi" hlid={-230} flokkur="lina" breyta={(e) => { e.style.opacity = innerWidth < 760 ? '0' : '1' }} /></>}
  </group>
}
