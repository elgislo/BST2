import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'

/** dr: útfellingar. ry: rýrnun í miðjunni. ae: nýjar æðar. vo: vökvi og blóð. mo: mótefni gegn VEGF. bo: bognar línur. do: dökkur blettur. */
const STIG = [
  { dr: 0, ry: 0, ae: 0, vo: 0, mo: 0, bo: 0, do: 0, merki: 'Ljósnemar' },
  { dr: 0.4, ry: 0, ae: 0, vo: 0, mo: 0, bo: 0, do: 0, merki: 'Litlar útfellingar' },
  { dr: 1, ry: 0.08, ae: 0, vo: 0, mo: 0, bo: 0.22, do: 0.12, merki: 'Stórar útfellingar' },
  { dr: 0.35, ry: 1, ae: 0, vo: 0, mo: 0, bo: 0.12, do: 0.95, merki: 'Ljósnemar horfnir' },
  { dr: 0.7, ry: 0.1, ae: 1, vo: 1, mo: 0, bo: 1, do: 0.6, merki: 'Vökvi lyftir sjónhimnunni' },
  { dr: 0.7, ry: 0.1, ae: 0.35, vo: 0.1, mo: 1, bo: 0.22, do: 0.18, merki: 'Lekinn minnkar' },
]
const X0 = -3.5, X1 = 2.5, XM = -0.5, D = 2.5, BR = -1.2, RPE = 0.34
/** Útfellingar undir litarþekjunni: x, z, geisli, hæð. */
const DRUSEN = [[-0.55, -0.1, 0.62, 0.46], [0.72, -0.25, 0.46, 0.34], [-1.75, -0.2, 0.5, 0.34], [1.6, -0.6, 0.36, 0.24], [-2.7, -0.4, 0.34, 0.2], [0.1, -1.1, 0.5, 0.36], [-1.2, -1.3, 0.55, 0.4], [1.2, -1.6, 0.5, 0.34]]
const NX = 15, NZ = 6, NR = NX * NZ, LX = 22, LZ = 6, NL = LX * LZ
/** Það sem augað sér: hús, gangstétt og staur með beinum línum. */
const SYN = {
  v: 'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  f: `varying vec2 q;uniform float b,d,t;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 mynd(vec2 q){vec3 c=mix(vec3(.4,.58,.72),vec3(.16,.34,.6),smoothstep(-.1,1.,q.y));if(abs(q.x)<.62&&q.y<.58&&q.y>-.5){c=vec3(.62,.54,.42);c*=1.-.22*step(.9,fract(q.y*11.));vec2 g=vec2(fract((q.x+.62)/.31),fract((q.y+.5)/.36));if(abs(g.x-.5)<.28&&abs(g.y-.52)<.3){c=vec3(.13,.19,.3);if(abs(g.x-.5)<.035||abs(g.y-.52)<.035)c=vec3(.72,.7,.64);}}
if(q.y>.58&&q.y<.66&&abs(q.x)<.68)c=vec3(.42,.16,.13);if(q.y<-.5)c=mix(vec3(.3,.31,.34),vec3(.5,.5,.5),step(.93,fract(q.x*3.)));if(abs(q.x-.76)<.022&&q.y>-.6&&q.y<.4)c=vec3(.1,.11,.13);if(length(q-vec2(.76,.42))<.06)c=vec3(.85,.76,.45);return c;}
void main(){float r=length(q);vec2 w=vec2(n(q*2.6+vec2(0.,t*.1))-.5,n(q*2.6+vec2(7.,3.))-.5)*b*.5*(1.-smoothstep(.15,.8,r));vec3 c=mynd(q+w);float s=(1.-smoothstep(.16,.56,r+.16*(n(q*4.+2.)-.5)))*d;c=mix(c,vec3(.075,.07,.085),s);c*=1.-.25*smoothstep(.7,1.,r);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }
const P = (p: number[][]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], q[2])), false, 'centripetal')
/** Nýju æðarnar: stofn upp gegnum himnuna og greinar undir ljósnemunum. */
const NYJAR = [
  [[-0.9, -2.1, 0.02], [-0.72, -1.65, 0.1], [-0.6, BR, 0.12], [-0.42, -0.86, 0.14], [0.1, -0.72, 0.16], [0.5, -0.78, 0.14], [0.86, -0.62, 0.12]],
  [[-0.6, BR, 0.12], [-0.72, -0.84, 0.16], [-1.15, -0.72, 0.18], [-1.5, -0.8, 0.14], [-1.75, -0.66, 0.12]],
  [[-0.42, -0.86, 0.14], [-0.35, -0.58, 0.18], [-0.05, -0.42, 0.16], [0.2, -0.46, 0.12]],
  [[-0.72, -0.84, 0.16], [-0.86, -0.54, 0.18], [-1.12, -0.4, 0.14], [-1.36, -0.46, 0.1]],
  [[0.1, -0.72, 0.16], [0.3, -0.98, 0.18], [0.62, -1.02, 0.16]],
].map((p, i) => new THREE.TubeGeometry(P(p), 60, i < 2 ? 0.066 : 0.042, 10))
/** Sjónhimnan í gula blettinum, skorin að framan. Ljósið kemur ofan frá. */
export function Guliblettur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), DR = useMjukt(a.dr, 0.7), RY = useMjukt(a.ry, 0.6), AE = useMjukt(a.ae, 0.55), VO = useMjukt(a.vo, 0.5), MO = useMjukt(a.mo, 0.9), BO = useMjukt(a.bo, 0.7), DO = useMjukt(a.do, 0.7), nyjar = useRef<THREE.Group>(null)
  const aeda = useVef({ a: '#9c4038', b: '#5a1c1e', tid: 4, hryf: 0.03, gljai: 0.4 }), bruch = useVef({ a: '#d8c49a', b: '#a08858', tid: 5, hryf: 0.01, gljai: 0.4 }), lit = useVef({ a: '#7c4e30', b: '#3a2014', tid: 9, hryf: 0.02, gljai: 0.5 }), fita = useVef({ a: '#e8c860', b: '#b08a34', tid: 7, hryf: 0.03, gljai: 0.5 }), aedar = useVef({ a: '#c83c3c', b: '#7e1820', tid: 5, hryf: 0.01, gljai: 0.7 }), stafur = useVef({ a: '#e09468', b: '#b05e44', tid: 6, hryf: 0.01, gljai: 0.5 }), bolur = useVef({ a: '#8f78c8', b: '#5c4694', tid: 6, hryf: 0.01, gljai: 0.5 })
  const e = useMemo(() => ({ innri: new THREE.MeshPhysicalMaterial({ color: '#d89a88', transparent: true, opacity: 0.4, roughness: 0.4, clearcoat: 0.4, side: THREE.DoubleSide, depthWrite: false }), vokvi: new THREE.MeshPhysicalMaterial({ color: '#d8a848', transparent: true, opacity: 0.5, roughness: 0.15, clearcoat: 0.8, depthWrite: false }), syn: new THREE.ShaderMaterial({ uniforms: { b: { value: 0 }, d: { value: 0 }, t: { value: 0 } }, vertexShader: SYN.v, fragmentShader: SYN.f }) }), [])
  const G = useMemo(() => {
    const y = (x: number, h: number, w: number) => new THREE.CapsuleGeometry(0.03, 0.16, 6, 10).rotateZ(w).translate(x, h, 0)
    return { rpe: new THREE.SphereGeometry(1, 20, 14).scale(0.235, RPE / 2, 0.25), ytri: mergeGeometries([new THREE.CapsuleGeometry(0.062, 0.5, 6, 12).translate(0, 0.32, 0), new THREE.CapsuleGeometry(0.08, 0.22, 6, 12).translate(0, 0.78, 0)]), bolur: new THREE.SphereGeometry(0.115, 18, 14), taug: new THREE.SphereGeometry(0.1, 16, 12), drusa: new THREE.SphereGeometry(1, 40, 24, 0, 6.2832, 0, 1.5708), y: mergeGeometries([y(0, -0.08, 0), y(-0.06, 0.09, 0.6), y(0.06, 0.09, -0.6)]), hara: P([[X0 - 0.1, -1.5, 0.02], [-2.6, -1.42, 0.03], [-1.6, -1.56, 0.02], [-0.6, -1.45, 0.03], [0.5, -1.55, 0.02], [1.5, -1.43, 0.03], [X1 + 0.1, -1.52, 0.02]]), djup: P([[X0 - 0.1, -2.05, 0.05], [-1.9, -2.16, 0.06], [-0.3, -2.02, 0.06], [1.2, -2.15, 0.06], [X1 + 0.1, -2.05, 0.05]]) }
  }, []), gH = useMemo(() => new THREE.TubeGeometry(G.hara, 120, 0.085, 12), [G]), gD = useMemo(() => new THREE.TubeGeometry(G.djup, 120, 0.19, 14), [G]), v = useMemo(() => new THREE.Vector3(), [])
  /** Hæð útfellinganna undir litarþekjunni. */
  const drusa = (x: number, z: number) => { let h = 0; for (const q of DRUSEN) { const r = q[2] * (0.45 + 0.55 * DR.current), d = 1 - ((x - q[0]) ** 2 + (z - q[1]) ** 2) / (r * r); if (d > 0) h = Math.max(h, q[3] * DR.current * Math.sqrt(d)) } return h }
  /** Hve mikið er horfið úr miðjunni. */
  const tap = (x: number, z: number) => mjuk(1.55, 0.95, Math.hypot(x - XM, (z + 0.3) * 0.8) + 0.18 * Math.sin(x * 5 + z * 3)) * RY.current
  const vokvi = (x: number) => 0.95 * VO.current * Math.exp(-((x - XM) ** 2) / 1.5)
  const gryfja = (x: number) => 0.42 * Math.exp(-((x - XM) ** 2) / 0.9)
  /** Neðri brún ljósnemanna og hvar tauganetið liggur ofan á þeim. */
  const grunnur = (x: number, z: number) => BR + RPE + 0.04 + drusa(x, z) + vokvi(x), thak = (x: number) => lerp(BR + RPE + 1.52 + 0.45 * drusa(x, 0) + vokvi(x), BR + 0.5, tap(x, 0))
  const l = () => DR.current + RY.current * 3 + VO.current * 7
  useFrame((_, dt) => { const u = e.syn.uniforms; u.b.value = BO.current; u.d.value = DO.current; u.t.value += Math.min(dt, 0.05); nyjar.current?.children.forEach((m, i) => { const k = mjuk(i ? 0.25 + 0.08 * i : 0, i ? 0.7 + 0.08 * i : 0.6, AE.current), g = (m as THREE.Mesh).geometry; g.setDrawRange(0, Math.floor(k * 60) * 60) }) })
  const lx = (i: number) => lerp(X0 + 0.14, X1 - 0.14, (i % LX) / (LX - 1)) + (Math.floor(i / LX) % 2) * 0.1, lz = (i: number) => -0.06 - Math.floor(i / LX) * 0.4
  const rx = (i: number) => lerp(X0 + 0.2, X1 - 0.2, (i % NX) / (NX - 1)) + (Math.floor(i / NX) % 2) * 0.2 - 0.1, rz = (i: number) => -0.12 - Math.floor(i / NX) * 0.42
  return <group position={sima ? [0.3, 1.45, 0] : [0.5, 0.3, 0]} scale={sima ? 0.6 : 0.98}>
    <group rotation={[0.2, -0.1, 0]}>
      <Jardlag x0={X0} x1={X1} dypt={D} topp={() => BR} botn={() => -2.4} efni={aeda} lykill={() => 1} />
      <mesh geometry={gH} material={aedar} raycast={() => null} /><mesh geometry={gD} material={aedar} raycast={() => null} />
      <Agnir n={26} litur="#e05048" ljos={0.25} f={(i, t, o) => { const u = (i / 26 + t * 0.03) % 1; (i % 2 ? G.hara : G.djup).getPointAt(u, v); o.position.set(v.x, v.y, v.z + (i % 2 ? 0.075 : 0.17)); o.rotation.set(0.5, t * 0.4 + i, 0); o.scale.setScalar(i % 2 ? 0.05 : 0.09) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
      <Jardlag x0={X0} x1={X1} dypt={D} topp={() => BR + 0.07} botn={() => BR} efni={bruch} lykill={() => 1} />
      <Eintok n={DRUSEN.length} geo={G.drusa} efni={fita} f={(i, o) => { const q = DRUSEN[i], k = DR.current; if (k < 0.02) return false; const r = q[2] * (0.45 + 0.55 * k) * 0.96; o.position.set(q[0], BR + 0.06, q[1]); o.scale.set(r, q[3] * k, r) }} />
      <Eintok n={NR} geo={G.rpe} efni={lit} f={(i, o) => { const x = rx(i), z = rz(i), k = 1 - tap(x, z); if (k < 0.04) return false; o.position.set(x, BR + 0.07 + RPE / 2 + drusa(x, z), z); o.rotation.z = Math.atan2(drusa(x - 0.1, z) - drusa(x + 0.1, z), 0.2) * -0.6; o.scale.setScalar(k) }} />
      {/* Vökvi og blóð undir sjónhimnunni */}
      <Jardlag x0={X0} x1={X1} dypt={D - 0.1} topp={(x, z) => BR + RPE + drusa(x, z) * 0.6 + vokvi(x) - 0.02} botn={() => BR + 0.1} efni={e.vokvi} lykill={() => (VO.current < 0.03 ? 0 : l())} rod={3} />
      <group ref={nyjar}>{NYJAR.map((g, i) => <mesh key={i} geometry={g} material={aedar} raycast={() => null} />)}</group>
      <Agnir n={60} litur="#d83c3c" ljos={0.22} f={(i, t, o) => { if (slembi(i, 1) > VO.current) return false; const u = (slembi(i, 2) + t * 0.05) % 1, x = XM + (slembi(i, 3) - 0.5) * 2.4, h = vokvi(x); o.position.set(lerp(XM + (x - XM) * 0.5, x, u), BR + 0.42 + u * h * 0.85, 0.2 - slembi(i, 4) * 0.3); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.085 * Math.min(1, u * 8, (1 - u) * 6)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
      {/* Ljósnemarnir */}
      {[G.ytri, G.bolur].map((g, j) => <Eintok key={j} n={NL} geo={g} efni={j ? bolur : stafur} f={(i, o, t) => { const x = lx(i), z = lz(i), k = 1 - tap(x, z), b = grunnur(x, z), h = Math.max(0.35, (thak(x) - b) / 1.45); if (k < 0.06) return false; o.position.set(x, b + (j ? 1.12 * h : 0), z); o.rotation.z = 0.025 * Math.sin(t * 0.8 + i) + 0.2 * BO.current * Math.sin(x * 5) * Math.exp(-((x - XM) ** 2)); if (j) o.scale.setScalar(k); else o.scale.set(k, h * k, k) }} />)}
      {/* Taugafrumurnar ofan á, með gryfju í miðjunni */}
      <Jardlag x0={X0} x1={X1} dypt={D - 0.1} topp={(x) => thak(x) + 0.62 - gryfja(x) * (1 - 0.7 * VO.current)} botn={(x) => thak(x) - 0.2} efni={e.innri} lykill={l} rod={4} />
      <Eintok n={54} geo={G.taug} efni={bolur} f={(i, o) => { const x = lerp(X0 + 0.15, X1 - 0.15, (i % 18) / 17), r = Math.floor(i / 18), g = gryfja(x); if (g > 0.2 && r < 3) return false; o.position.set(x + r * 0.08, thak(x) + 0.12 + (r % 2) * 0.22, -0.1 - r * 0.45); o.scale.setScalar(0.85) }} />
      {/* Ljósið, VEGF-boð og mótefnið sem grípur þau */}
      <Agnir n={70} litur="#ffdf8a" ljos={0.6} f={(i, t, o) => { const u = (slembi(i, 5) + t * 0.22) % 1, x = XM + (slembi(i, 6) - 0.5) * 2.2; o.position.set(x, lerp(2.9, thak(x) - 0.3, u), 0.12 + 0.1 * slembi(i, 7)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 10)) }}><capsuleGeometry args={[0.018, 0.15, 4, 8]} /></Agnir>
      <Agnir n={46} litur="#6ee08a" ljos={0.5} f={(i, t, o) => { const m = MO.current, k = Math.max(AE.current, m); if (slembi(i, 8) > k) return false; const u = (slembi(i, 9) + t * 0.09) % 1, x = XM + (slembi(i, 10) - 0.5) * 3, fast = slembi(i, 11) < m; o.position.set(x + 0.1 * Math.sin(t + i), lerp(-0.45, fast ? -0.75 : -1.75, u), 0.34); o.rotation.set(t + i, t, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }}><octahedronGeometry args={[0.07, 0]} /></Agnir>
      <Agnir n={40} litur="#8ac8ff" ljos={0.4} f={(i, t, o) => { if (slembi(i, 12) > MO.current) return false; const u = (slembi(i, 13) + t * 0.05) % 1, x = XM + (slembi(i, 14) - 0.5) * 3; o.position.set(x + 0.1 * Math.sin(t * 0.8 + i), lerp(2, -0.7, mjuk(0, 0.7, u)), 0.4); o.rotation.set(0, 0.5 * Math.sin(t + i), 0.5 * Math.sin(t * 0.7 + i * 2)); o.scale.setScalar(1.15 * Math.min(1, u * 8, (1 - u) * 7)) }}><primitive object={G.y} attach="geometry" /></Agnir>
      <Merki position={stig === 1 || stig === 2 ? [XM, BR + 0.35, 0.65] : [XM, a.vo > 0.5 ? 0.15 : -0.35, 0.5]} hlid={sima ? 0 : 90} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />
      {!sima && <><Merki position={[X0 + 0.2, BR + 0.25, 0.3]} hlid={-46} texti="Litarþekja" flokkur="lina daufur" /><Merki position={[X0 + 0.2, -1.95, 0.3]} hlid={-46} texti="Æðahimna" flokkur="lina daufur" /></>}
      {a.ae > 0.5 && <Merki position={[0.7, -0.95, 0.5]} texti="Nýjar æðar" flokkur="" />}{a.mo > 0 && <Merki position={[1, 0.95, 0.5]} texti="Mótefni" flokkur="" />}
    </group>
    {/* Það sem augað sér */}
    <group position={sima ? [0.4, -3.1, 0.5] : [3.55, 0.35, 0.4]} rotation={[-0.04, -0.08, 0]} scale={sima ? 0.95 : 0.95}><mesh material={e.syn} raycast={() => null}><circleGeometry args={[1, 72]} /></mesh><mesh raycast={() => null}><torusGeometry args={[1.02, 0.045, 14, 80]} /><meshPhysicalMaterial color="#8f8578" roughness={0.3} clearcoat={1} /></mesh></group>
    <Merki position={sima ? [2.7, -3.1, 0.5] : [3.55, -0.85, 0.5]} texti={sima ? 'Séð' : 'Það sem augað sér'} flokkur="daufur" />
  </group>
}
