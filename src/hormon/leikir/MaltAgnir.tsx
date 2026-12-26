import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { MRIO, iMaga, iSkeif, skeifStadur } from './malt-form'
import { N, RETTIR, klemma } from './malt-likan'
import { FX_MAX, LITIR, hex, type Fx, type Stada } from './malt-stada'
import { stigMagi } from './MaltLiffaeri'

const PV = `attribute vec4 aC;attribute float aS;uniform float uK;varying vec4 vC;void main(){vC=aC;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=max(0.,aS*uK/-mv.z);}`
const PF = `precision highp float;varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,d);if(a<.01)discard;gl_FragColor=vec4(pow(vC.rgb,vec3(2.2))*(1.+.6*smoothstep(.5,0.,d)),vC.a*a);}`

function Agnapunktar({ F, fast }: { F: Fx; fast: boolean }) {
  const g = useMemo(() => { const x = new THREE.BufferGeometry(); x.setAttribute('position', new THREE.BufferAttribute(F.p, 3).setUsage(THREE.DynamicDrawUsage)); x.setAttribute('aC', new THREE.BufferAttribute(F.c, 4).setUsage(THREE.DynamicDrawUsage)); x.setAttribute('aS', new THREE.BufferAttribute(F.s, 1).setUsage(THREE.DynamicDrawUsage)); return x }, [F])
  const m = useMemo(() => new THREE.ShaderMaterial({ vertexShader: PV, fragmentShader: PF, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uK: { value: 600 } } }), [])
  const { size, camera, gl } = useThree()
  useFrame(() => {
    m.uniforms.uK.value = (size.height * gl.getPixelRatio()) / (2 * Math.tan(((camera as THREE.PerspectiveCamera).fov * Math.PI) / 360))
    g.attributes.position.needsUpdate = g.attributes.aC.needsUpdate = g.attributes.aS.needsUpdate = true
    g.setDrawRange(0, fast ? F.n : FX_MAX)
  })
  return <points geometry={g} material={m} frustumCulled={false} renderOrder={5} />
}

const tmp = new THREE.Object3D(), col = new THREE.Color(), v3 = new THREE.Vector3()
const BITCOL = RETTIR.map((r) => (() => { const h = hex(r.litur); return new THREE.Color().setRGB(h[0], h[1], h[2], THREE.SRGBColorSpace) })())

/** Allt sem er í skurðinum: fitukúlur, matarbitar í maganum, rétturinn á leiðinni niður og skynfrumurnar í veggnum. */
export function Agnir({ S }: { S: Stada }) {
  const fita = useRef<THREE.InstancedMesh>(null), bitar = useRef<THREE.InstancedMesh>(null), dis = useRef<THREE.Mesh>(null), disM = useRef<THREE.MeshStandardMaterial>(null)
  const heima = useMemo(() => Array.from({ length: 40 }, () => ({ u: 0.18 + Math.random() * 0.62, l: Math.random() * 2 - 1, d: 0.15 + Math.random() * 0.6, f: Math.random() * 6, lit: -1, s: 0.8 + Math.random() * 0.5 })), [])
  const kom = useRef(0)
  useFrame((st, dt) => {
    const M = S.M, t = st.clock.elapsedTime, fx = S.fx, kv = S.kv
    // fitan
    const im = fita.current
    if (im) {
      let n = 0
      for (const g of M.globs) {
        if (n >= 90) break
        const p = iSkeif(g.s, g.x * 0.8, 0.0 + g.z * 0.25 - 0.05), r = g.agna ? 0.05 : 0.15 * Math.cbrt(g.mass / 0.1)
        tmp.position.set(p.x + 0.02 * Math.sin(t * 3 + g.f * 9), p.y + 0.02 * Math.cos(t * 2.4 + g.f * 7), 0.03 + g.z * 0.1); tmp.scale.setScalar(r * (g.agna ? 1 : 1 + 0.06 * Math.sin(t * 5 + g.f * 6)))
        tmp.updateMatrix(); im.setMatrixAt(n++, tmp.matrix)
      }
      im.count = n; im.instanceMatrix.needsUpdate = true
    }
    // matarbitar
    const bi = bitar.current
    if (bi) {
      const y = stigMagi(S.gv), nb = Math.min(40, Math.ceil(M.S * 46)); let n = 0
      for (let i = 0; i < nb; i++) {
        const h = heima[i]; if (h.lit < 0 || kom.current !== M.komid) h.lit = Math.max(0, M.komid - 1)
        const p = iMaga(h.u + 0.02 * Math.sin(t * 0.7 + h.f), h.l + 0.1 * Math.sin(t * 0.9 + h.f * 2), h.d, v3); if (p.y > y - 0.14) continue
        tmp.position.set(p.x + 0.03 * Math.sin(t * 1.3 + h.f), p.y + 0.03 * Math.cos(t * 1.1 + h.f), p.z + 0.1); tmp.rotation.set(t * 0.3 + h.f, h.f, t * 0.2); tmp.scale.setScalar(0.14 * h.s * (0.7 + 0.5 * Math.min(1, M.S / 0.5)))
        tmp.updateMatrix(); bi.setMatrixAt(n, tmp.matrix); bi.setColorAt(n, col.copy(BITCOL[h.lit])); n++
      }
      kom.current = M.komid; bi.count = n; bi.instanceMatrix.needsUpdate = true; if (bi.instanceColor) bi.instanceColor.needsUpdate = true
    }
    // rétturinn rennur niður vélindað
    const D = S.dis
    if (dis.current && disM.current) {
      if (D) {
        D.t += dt; const f = D.t / 1.5
        if (f >= 1) { for (let i = 0; i < 14; i++) fx.add(1.5 + Math.random() * 0.3, 1.55, 0.05, (Math.random() - 0.5) * 1.4, 0.8 + Math.random() * 1.2, 0.4, [D.lit[0], D.lit[1], D.lit[2]], 0.12, 0.9, -2.5, 0.6); S.dis = null; dis.current.visible = false }
        else { const p = MRIO.getPointAt(f * 0.96); dis.current.visible = true; dis.current.position.set(p.x, p.y, -0.04); dis.current.scale.set(0.2 + 0.18 * D.vol, (0.2 + 0.18 * D.vol) * (1.2 - 0.3 * Math.sin(f * Math.PI)), 0.2); disM.current.color.setRGB(D.lit[0], D.lit[1], D.lit[2], THREE.SRGBColorSpace); disM.current.emissive.setRGB(D.lit[0], D.lit[1], D.lit[2], THREE.SRGBColorSpace) }
      } else dis.current.visible = false
    }
    // skynfrumurnar í vegg skeifugarnarinnar: S-frumur nema sýru, I-frumur nema fitu
    for (let i = 0; i < N; i++) {
      const V = M.V[i]; if (V < 0.004) continue
      const a = M.Ma[i] / V, u = (i + 0.5) / N
      if (a > 0.33) { const p = iSkeif(u, (i % 2 ? 1 : -1) * 0.8, 0.82); kv.add(p.x, p.y, p.z + 0.03, 0, 0, 0, LITIR.sekretin, 0.07 + 0.08 * klemma((a - 0.33) / 0.4), 1, 0, 0, 0.5 + 0.4 * Math.sin(t * 8 + i)) }
    }
    for (const g of M.globs) { const i = Math.floor(g.s * N); if (g.s < 0.75 && i % 2 === 0) { const p = iSkeif((i + 0.5) / N, 0.8 * (i % 4 ? 1 : -1), 0.82); kv.add(p.x, p.y, p.z + 0.03, 0, 0, 0, LITIR.cck, 0.06 + 0.04 * Math.sin(t * 6 + i), 1, 0, 0, 0.6) } }
    void skeifStadur
  }, -1)
  return (
    <group>
      <instancedMesh ref={fita} args={[undefined, undefined, 90]} frustumCulled={false}><sphereGeometry args={[1, 18, 14]} /><meshPhysicalMaterial color="#ffe27a" roughness={0.1} clearcoat={1} clearcoatRoughness={0.05} emissive="#d8a010" emissiveIntensity={0.55} transparent opacity={0.93} /></instancedMesh>
      <instancedMesh ref={bitar} args={[undefined, undefined, 40]} frustumCulled={false}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial roughness={0.6} vertexColors={false} /></instancedMesh>
      <mesh ref={dis} visible={false}><sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial ref={disM} roughness={0.4} emissiveIntensity={0.5} /></mesh>
      <Agnapunktar F={S.fx} fast={false} /><Agnapunktar F={S.kv} fast />
    </group>
  )
}

const LIT: Record<string, string> = { g: '#ff7ab8', sprey: '#4fd8ff', gall: '#9ef045', portur: '#9ef045', ekkert: '#e6dcff' }
/** Hormónið sjálft: lítil lífvera með augu sem eltir bendilinn. */
export function Hormon({ S }: { S: Stada }) {
  const g = useRef<THREE.Group>(null), body = useRef<THREE.MeshPhysicalMaterial>(null), pup = useRef<(THREE.Group | null)[]>([]), cap = useRef<THREE.Group>(null)
  useFrame((st, dt) => {
    const h = S.h, t = st.clock.elapsedTime, M = S.M
    const sp = 14 + (S.simi ? 6 : 0), dx = h.tx - h.x, dy = h.ty - h.y, d = Math.hypot(dx, dy), k = Math.min(1, dt * 12), step = Math.min(d, sp * dt)
    if (d > 1e-4) { h.x += (dx / d) * Math.min(step, d * k + step * 0.2); h.y += (dy / d) * Math.min(step, d * k + step * 0.2) }
    h.vx = dx; h.vy = dy
    const sv = h.sv?.t ?? 'ekkert', nidri = h.nidri && !!h.sv && Math.hypot(h.x - h.tx, h.y - h.ty) < 0.9
    h.ljos += ((nidri ? 1 : 0.3) - h.ljos) * Math.min(1, dt * 8)
    h.blik -= dt; if (h.blik < 0) h.blik = 2 + Math.random() * 3
    if (!g.current) return
    const wob = 0.04 * Math.sin(t * 3.3), kreist = nidri ? 1 + 0.12 * Math.sin(t * 16) : 1
    g.current.position.set(h.x, h.y + wob, 0.25); g.current.scale.set(kreist * (1 + 0.05 * Math.min(1, d)), kreist * (1 - 0.05 * Math.min(1, d)), kreist)
    g.current.rotation.z = -Math.max(-0.5, Math.min(0.5, dx * 0.08))
    const c = new THREE.Color(LIT[sv]); if (body.current) { body.current.color.copy(c); body.current.emissive.copy(c); body.current.emissiveIntensity = 0.25 + 0.7 * h.ljos }
    const lx = Math.max(-1, Math.min(1, dx * 0.6)), ly = Math.max(-1, Math.min(1, dy * 0.6)); for (const q of pup.current) q?.position.set(lx * 0.022, ly * 0.022, 0.012)
    if (cap.current) cap.current.scale.y = h.blik < 0.12 ? 0.1 : 1
    // slóð
    if (d > 0.05 && Math.random() < 0.8) S.fx.add(h.x, h.y, 0.15, (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.3, 0, [c.r, c.g, c.b].map((v) => Math.pow(v, 1 / 2.2)), 0.12, 0.45, 0, 2, 0.6)
    if (nidri && Math.random() < 0.7) S.fx.add(h.x + (Math.random() - 0.5) * 0.2, h.y + (Math.random() - 0.5) * 0.2, 0.3, (Math.random() - 0.5) * 0.8, 0.4 + Math.random() * 0.6, 0.2, [c.r, c.g, c.b].map((v) => Math.pow(v, 1 / 2.2)), 0.1, 0.6, 0, 1.5, 0.8)
    // ljómi
    S.kv.add(h.x, h.y + wob, 0.1, 0, 0, 0, [c.r, c.g, c.b].map((v) => Math.pow(v, 1 / 2.2)), 0.55 + 0.35 * h.ljos, 1, 0, 0, 0.1 + 0.1 * h.ljos)
    void M
  }, -0.5)
  return (
    <group ref={g} position={[0.2, 0.3, 0.25]}>
      <mesh><sphereGeometry args={[0.2, 28, 22]} /><meshPhysicalMaterial ref={body} color="#e6dcff" roughness={0.18} clearcoat={1} emissive="#e6dcff" emissiveIntensity={0.3} /></mesh>
      <group ref={cap}>
        {[-0.065, 0.065].map((x, j) => <group key={x} position={[x * 1.17, 0.035, 0.18]}><mesh><sphereGeometry args={[0.052, 14, 12]} /><meshBasicMaterial color="#ffffff" /></mesh><group ref={(e) => { pup.current[j] = e }} position={[0, 0, 0.01]}><mesh position={[0, 0, 0.036]}><sphereGeometry args={[0.027, 10, 8]} /><meshBasicMaterial color="#1c0b22" /></mesh></group></group>)}
      </group>
      <mesh position={[0, -0.06, 0.185]} rotation={[0.2, 0, Math.PI]}><torusGeometry args={[0.046, 0.009, 6, 14, Math.PI]} /><meshBasicMaterial color="#2a0f30" /></mesh>
      <mesh position={[-0.13, -0.035, 0.14]}><circleGeometry args={[0.03, 12]} /><meshBasicMaterial color="#ff8aa8" transparent opacity={0.5} /></mesh><mesh position={[0.13, -0.035, 0.14]}><circleGeometry args={[0.03, 12]} /><meshBasicMaterial color="#ff8aa8" transparent opacity={0.5} /></mesh>
    </group>
  )
}
