import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, pipa, saman, sexnet, stong, V } from '../sameiginlegt/form'

export type Dys = 'heilt' | 'becker' | 'duchenne'
/** Dystrófín. eftir er fjöldi samdrátta sem bíða, rof 0–1 er hve rifin himnan er og ck það sem hefur lekið út. ald er aldur í vöðvasýninu. */
export const DY = { gerd: 'heilt' as Dys, eftir: 0, rof: 0, ck: 0, c: 0, ald: 4, vodvi: 1, fita: 0, or: 0 }
export const nyDys = () => Object.assign(DY, { eftir: 0, rof: 0, ck: 0, c: 0 })
const simi = matchMedia('(max-width: 760px)').matches
/** Rifurnar: x, z og stærð. */
const RIF: [number, number, number][] = [[-1.1, 0.55, 0.34], [1.25, 0.2, 0.3], [0.1, 0.85, 0.24], [2.35, 0.75, 0.32], [-2.35, 0.1, 0.3], [-0.2, -0.5, 0.26]]
const opnun = (i: number) => mjuk(i / 7.5, i / 7.5 + 0.3, DY.rof)
const FESTAR: [number, number][] = [[-2.8, 0.75], [-1.75, 0.95], [-0.62, 0.8], [0.62, 0.95], [1.75, 0.8], [2.85, 0.35], [-2.95, -0.35], [-1.7, -0.15], [-0.55, 0.1], [0.55, -0.05], [1.95, -0.3], [2.95, -0.75], [-0.9, -0.95], [0.95, -0.9]]
const NB = 13
export function Dystrofin() {
  const u = useMemo(() => ({ uC: { value: 0 }, uL: { value: 0 }, uT: { value: 0 }, uR: { value: RIF.map(([x, z]) => new THREE.Vector3(x, z, 0)) } }), [])
  const himna = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ color: '#b8607f', roughness: 0.45, clearcoat: 0.45, envMapIntensity: 0.35, side: THREE.DoubleSide }); m.customProgramCacheKey = () => 'dys'
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uC,uL,uT;varying vec3 dO;
float dY(vec2 p){float r=.055*cos(p.x*5.7)*uC*(1.-uL);float l=uL*uC*(.16*sin(p.x*3.1+p.y*1.7)+.09*sin(p.x*7.3-p.y*3.+uT*3.));return r+l+.015*sin(p.x*2.+uT)*sin(p.y*3.);}`)
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n{vec2 q=position.xz;float e=.02;vec2 d=vec2(dY(q+vec2(e,0))-dY(q),dY(q+vec2(0,e))-dY(q))/e;objectNormal=normalize(objectNormal-vec3(d.x,0,d.y)*objectNormal.y);}')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\ndO=position;transformed.y+=dY(position.xz);transformed.x*=1.-.045*uC;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 dO;uniform vec3 uR[6];float dG;').replace('#include <color_fragment>', `#include <color_fragment>
dG=9.;for(int i=0;i<6;i++){vec2 d=dO.xz-uR[i].xy;float w=atan(d.y,d.x);float r=uR[i].z*(1.+.22*sin(w*3.+float(i))+.13*sin(w*7.)+.08*sin(w*13.));dG=min(dG,length(d*vec2(1.,.72))-r+step(uR[i].z,.01)*9.);}
if(dG<0.)discard;float hd=smoothstep(.0,.03,abs(sin(dO.x*36.)*sin(dO.z*36.))-.55);diffuseColor.rgb*=.86+.2*hd*step(.06,abs(dO.y));if(abs(dO.y)<.055)diffuseColor.rgb=vec3(.55,.36,.2);`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.3,.08)*smoothstep(.09,0.,dG)*.9;')
    }
    return m
  }, [u])
  const F = useMemo(() => {
    const kross = saman([stong(V(0, 0, 0), V(0, 0.62, 0), 0.032, 8), stong(V(-0.2, 0.44, 0), V(0.2, 0.44, 0), 0.028, 8), kula([0, 0, 0], 0.065), kula([-0.2, 0.44, 0], 0.05), kula([0.2, 0.44, 0], 0.05), kula([0, 0.64, 0], 0.055)])
    const kompl = saman([kula([-0.07, 0, 0.02], [0.08, 0.17, 0.08]), kula([0.07, 0.01, 0.03], [0.075, 0.16, 0.075]), kula([0, 0.03, -0.06], [0.075, 0.18, 0.07]), kula([0, 0.19, 0], [0.12, 0.09, 0.11]), kula([0, -0.17, 0], [0.12, 0.07, 0.1])])
    const net: THREE.BufferGeometry[] = []; for (let i = 0; i < 26; i++) { const z = -1.25 + 2.5 * slembi(i), h = slembi(i, 1) - 0.5; net.push(pipa(Array.from({ length: 7 }, (_, k) => V(-3.6 + k * 1.2, 1.12 + 0.08 * Math.sin(k * 2 + i), z + h * (k / 3 - 1) + 0.12 * Math.sin(k * 1.7 + i * 3))), 0.026, 46, 6)) }
    return { himna: new THREE.BoxGeometry(7.4, 0.15, 2.7, 190, 2, 70), kross, kompl, net: saman(net), perla: new THREE.SphereGeometry(1, 12, 9), eining: new THREE.CapsuleGeometry(0.047, 0.075, 6, 10), mys: new THREE.CylinderGeometry(0.1, 0.1, 2.5, 18).rotateZ(Math.PI / 2) }
  }, [])
  const E = useMemo(() => ({ aktin: efni('#7fb6e8'), mys: efni('#d8475e'), dys: efni('#e09a1c', { emissiveIntensity: 0.12 }), kompl: efni('#3fb7a6', { emissiveIntensity: 0.15 }), lam: efni('#a48cff', { emissiveIntensity: 0.18 }), net: efni('#8d7a9c', { roughness: 0.6 }) }), [])
  const s = useRef({ t: 9, l: 0, k: 1, taldi: true }), o1 = useMemo(() => V(0, 0, 0), []), o2 = useMemo(() => V(0, 0, 0), [])
  /** Hve margir staurar standa eftir. Hjá Becker eru þeir færri og styttri. */
  const til = (i: number) => (DY.gerd === 'heilt' ? true : DY.gerd === 'becker' ? i % 3 !== 2 : false)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), c = s.current; c.t += dt; u.uT.value += dt
    if (c.t > 1.15 && DY.eftir > 0) { DY.eftir--; c.t = 0; c.taldi = false }
    DY.c = c.t < 1.05 ? Math.sin((c.t / 1.05) * Math.PI) : 0
    if (!c.taldi && c.t > 0.5) { c.taldi = true; DY.rof = Math.min(1, DY.rof + (DY.gerd === 'duchenne' ? 0.17 : DY.gerd === 'becker' ? 0.05 : 0)) }
    if (!DY.eftir && c.t > 2) DY.rof = Math.max(0, DY.rof - dt * 0.012)
    DY.ck += (DY.rof * 1.05 - DY.ck) * (1 - Math.exp(-dt * 0.5)); DY.ck = Math.min(1, DY.ck)
    c.l += ((DY.gerd === 'duchenne' ? 1 : DY.gerd === 'becker' ? 0.3 : 0) - c.l) * (1 - Math.exp(-dt * 4)); u.uC.value = DY.c; u.uL.value = c.l
    RIF.forEach(([, , r], i) => { u.uR.value[i].z = r * opnun(i) })
  })
  const st = () => 1 - 0.13 * DY.c, hy = (x: number, z: number) => { const C = DY.c, L = s.current.l, T = u.uT.value; return 0.055 * Math.cos(x * 5.7) * C * (1 - L) + L * C * (0.16 * Math.sin(x * 3.1 + z * 1.7) + 0.09 * Math.sin(x * 7.3 - z * 3 + T * 3)) }
  const syna = (f: () => boolean) => (e: HTMLElement) => { e.style.opacity = f() ? '1' : '0' }
  return <group position={simi ? [0.45, 0.25, 0] : [0.12, 0.15, 0]} rotation={[0.3, -0.16, 0]} scale={simi ? 0.7 : 0.84}>
    <mesh geometry={F.himna} material={himna} raycast={() => null} frustumCulled={false} />
    <mesh geometry={F.net} material={E.net} raycast={() => null} />
    <Eintok n={FESTAR.length} geo={F.kompl} efni={E.kompl} f={(i, o) => { const [x, z] = FESTAR[i]; if (DY.gerd === 'duchenne' && i % 4) return false; o.position.set(x * (1 - 0.045 * DY.c), hy(x, z), z) }} />
    <Eintok n={FESTAR.length} geo={F.kross} efni={E.lam} f={(i, o) => { const [x, z] = FESTAR[i]; if (DY.gerd === 'duchenne' && i % 4) return false; o.position.set(x * (1 - 0.045 * DY.c), hy(x, z) + 0.32, z); o.rotation.y = i; o.rotation.z = 0.12 * DY.c * Math.sign(x) }} />
    {/* Dystrófín: röð líkra eininga eins og hlekkir í gormi */}
    <Eintok n={FESTAR.length * NB} geo={F.eining} efni={E.dys} f={(i, o) => {
      const j = Math.floor(i / NB), k = i % NB, [x, z] = FESTAR[j], b = DY.gerd === 'becker'; if (!til(j) || (b && k % 2)) return false
      const f = (q: number, v: THREE.Vector3) => { const w = q * Math.PI, sl = (1 - 0.75 * DY.c) * (b ? 0.4 : 1); return v.set(THREE.MathUtils.lerp((x + 0.24) * st(), x * (1 - 0.045 * DY.c), q) + 0.17 * sl * Math.sin(w * 3), THREE.MathUtils.lerp(-1.12, -0.24 + hy(x, z), q), z + 0.09 * sl * Math.sin(w * 2)) }
      f(k / (NB - 1), o1); f(Math.min(1, (k + 0.6) / (NB - 1)), o2); if (k === NB - 1) f((k - 0.6) / (NB - 1), o2); o.position.copy(o1); o.quaternion.setFromUnitVectors(V(0, 1, 0), o2.sub(o1).normalize()); if (b) o.scale.set(0.9, 1.5, 0.9)
    }} />
    {/* Aktínþræðir næst himnunni og mýósín undir þeim */}
    <Eintok n={5 * 2 * 62} geo={F.perla} efni={E.aktin} f={(i, o) => { const r = i % 5, a = Math.floor(i / 5), k = Math.floor(a / 2), h = a % 2, w = k * 0.42 + h * Math.PI; o.position.set((-3.6 + k * 0.118 + h * 0.059) * st(), -1.2 + 0.055 * Math.cos(w), -0.95 + r * 0.47 + 0.055 * Math.sin(w)); o.scale.setScalar(0.07) }} />
    <Eintok n={8} geo={F.mys} efni={E.mys} f={(i, o) => { o.position.set((i % 2 ? 1.75 : -1.75) * (1 - 0.05 * DY.c), -1.58, -0.72 + Math.floor(i / 2) * 0.47) }} />
    {/* Kreatínkínasi lekur út um rifurnar og kalsíum inn */}
    <Agnir n={70} litur="#ff9a3a" r={0.052} ljos={0.6} f={(i, t, o) => { const j = i % 6, op = opnun(j), [x, z] = RIF[j], leki = slembi(i, 3) < op * 0.85, v = (t * 0.3 + slembi(i)) % 1, x0 = x + (slembi(i, 1) - 0.5) * 1.1, z0 = z * 0.7 + (slembi(i, 2) - 0.5) * 0.7; if (!leki) { o.position.set(x0 + 0.05 * Math.sin(t + i), -0.72 + 0.32 * (slembi(i, 4) - 0.5) + 0.04 * Math.cos(t * 1.2 + i), z0); return } o.position.set(THREE.MathUtils.lerp(x0, x + (slembi(i, 5) - 0.5) * 0.2, mjuk(0, 0.4, v)) + 0.5 * (slembi(i, 6) - 0.5) * mjuk(0.5, 1, v), -0.72 + 2.6 * v, THREE.MathUtils.lerp(z0, z, mjuk(0, 0.4, v))); o.scale.setScalar(Math.min(1, v * 8, (1 - v) * 4)) }} />
    <Agnir n={90} litur="#7fe0b0" r={0.045} ljos={0.8} f={(i, t, o) => { const j = i % 6, op = opnun(j), [x, z] = RIF[j], inn = slembi(i, 3) < op * 0.9, v = (t * 0.34 + slembi(i)) % 1; if (!inn) { o.position.set(-3.4 + 6.8 * slembi(i, 1), 0.45 + 1.1 * slembi(i, 2) + 0.05 * Math.sin(t + i), -1.1 + 2.3 * slembi(i, 4)); return } o.position.set(x + (slembi(i, 5) - 0.5) * (0.24 + 1.4 * Math.abs(v - 0.45)), 1.1 - 2.2 * v, z + (slembi(i, 6) - 0.5) * (0.24 + 0.9 * Math.abs(v - 0.45))); o.scale.setScalar(Math.min(1, v * 6, (1 - v) * 5)) }} />
    <Merki position={simi ? [-2.8, -0.62, 0.75] : [2.95, -0.62, 0.35]} hlid={simi ? -20 : 44} flokkur="lina" texti="Dystrófín" breyta={syna(() => DY.gerd !== 'duchenne')} /><Merki position={[3.4, 0.02, 1.2]} hlid={36} flokkur="lina" texti="Frumuhimna" /><Merki position={[3.2, -1.2, 0.8]} hlid={36} flokkur="lina" texti="Aktín" /><Merki position={[2.7, 1.14, 0.6]} hlid={36} flokkur="lina" texti="Grunnhimna" />
  </group>
}

const PF = sexnet(0.46, 7).sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, 127)
/** Hvenær hver þráður gefst upp og hvað kemur í staðinn. */
const urelt = PF.map((_, i) => ({ a: 0.1 + 0.95 * slembi(i, 11), fita: slembi(i, 12) < 0.6 }))
/** Sneið úr kálfavöðva eftir aldri. */
export function Vodvasyni() {
  const F = useMemo(() => ({ thr: new THREE.CylinderGeometry(1, 1, 2.2, 7, 1).rotateX(Math.PI / 2).translate(0, 0, -1.1), kula: new THREE.SphereGeometry(1, 20, 14), mot: new THREE.CylinderGeometry(3.04, 3.04, 2.1, 80).rotateX(Math.PI / 2).translate(0, 0, -1.16), slidur: new THREE.TorusGeometry(3.06, 0.07, 14, 90) }), [])
  const E = useMemo(() => ({ thr: new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.5, clearcoat: 0.45, envMapIntensity: 0.3 }), fita: efni('#f0c64a', { roughness: 0.3, clearcoat: 0.8 }), kj: efni('#4b2f7d'), mot: efni('#7c5a5c', { roughness: 0.8, clearcoat: 0.1 }), sl: efni('#c9a58f') }), [])
  const k = useMemo(() => new Float32Array(127), []), a = useMemo(() => new THREE.Color('#a8323a'), []), b = useMemo(() => new THREE.Color('#d98a86'), [])
  /** Hve langt sjúkdómurinn er kominn miðað við aldur. Becker er hægari og mildari. */
  const stig = () => (DY.gerd === 'heilt' ? 0 : DY.gerd === 'duchenne' ? mjuk(1, 21, DY.ald) : 0.45 * mjuk(6, 34, DY.ald))
  useFrame((_, dt) => {
    const g = stig(), q = 1 - Math.exp(-Math.min(dt, 0.05) * 4); let v = 0, f = 0, r = 0
    for (let i = 0; i < 127; i++) { const m = mjuk(urelt[i].a - 0.14, urelt[i].a, g); k[i] += (m - k[i]) * q; v += 1 - m; if (urelt[i].fita) f += m; else r += m }
    DY.vodvi = v / 127; DY.fita = f / 127; DY.or = r / 127
  })
  return <group rotation={[-0.34, -0.42, 0]} position={simi ? [0.4, 0.1, 0] : [0.35, 0.05, 0]} scale={simi ? 0.62 : 0.82}>
    <mesh geometry={F.mot} material={E.mot} raycast={() => null} /><mesh geometry={F.slidur} material={E.sl} position={[0, 0, -0.1]} raycast={() => null} />
    <Eintok n={127} geo={F.thr} efni={E.thr} f={(i, o) => { const g = stig(), m = k[i], hr = 1 + g * 0.45 * (slembi(i, 5) - 0.42), r = 0.236 * hr * (1 - m * (urelt[i].fita ? 1 : 0.72)); if (r < 0.02) return false; o.position.set(PF[i][0], PF[i][1], 0.03 * slembi(i, 2)); o.rotation.z = i; o.scale.set(r, r, 1) }} lita={(i, c) => c.copy(a).lerp(b, 0.35 * slembi(i, 3) + 0.6 * k[i])} />
    <Eintok n={127 * 2} geo={F.kula} efni={E.fita} f={(i, o) => { const j = Math.floor(i / 2), m = urelt[j].fita ? k[j] : 0; if (m < 0.05) return false; const w = slembi(j, 4) * 6.28 + (i % 2) * Math.PI; o.position.set(PF[j][0] + 0.09 * Math.cos(w), PF[j][1] + 0.09 * Math.sin(w), -0.03 + 0.05 * (i % 2)); o.scale.setScalar(m * (0.17 + 0.03 * slembi(i))) }} />
    <Eintok n={127 * 2} geo={F.kula} efni={E.kj} f={(i, o) => { const j = Math.floor(i / 2), m = k[j]; if (m > 0.5) return false; const inni = slembi(i, 6) < stig() * 0.8, w = slembi(i, 7) * 6.28, r = inni ? 0.07 : 0.205; o.position.set(PF[j][0] + r * Math.cos(w), PF[j][1] + r * Math.sin(w), 0.035); o.rotation.z = w + 1.57; o.scale.set(0.045, 0.02, 0.02) }} />
  </group>
}
