import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** sy: sýkla á tönninni. sr: sýra. hv: hvítur blettur. ho: dýpt holunnar. bo: bólga í kviku. gr: gröftur við rótarendann. ve: verkjaboð. fl: flúor og kalk. fy: fylling. ro: rótfylling. */
const STIG = [
  { sy: 0.12, sr: 0, hv: 0, ho: 0, bo: 0, gr: 0, ve: 0, fl: 0.25, fy: 0, ro: 0, merki: 'Heill glerungur' },
  { sy: 0.8, sr: 1, hv: 1, ho: 0, bo: 0, gr: 0, ve: 0, fl: 0, fy: 0, ro: 0, merki: 'Hvítur blettur' },
  { sy: 1, sr: 1, hv: 1, ho: 0.5, bo: 0.1, gr: 0, ve: 0.3, fl: 0, fy: 0, ro: 0, merki: 'Holan nær í tannbeinið' },
  { sy: 1, sr: 1, hv: 1, ho: 1, bo: 1, gr: 0, ve: 1, fl: 0, fy: 0, ro: 0, merki: 'Bakteríur komast í kvikuna' },
  { sy: 1, sr: 0.8, hv: 1, ho: 1.06, bo: 0.25, gr: 1, ve: 0.7, fl: 0, fy: 0, ro: 0, merki: 'Kvikan deyr' },
  { sy: 0.2, sr: 0.1, hv: 0.25, ho: 0, bo: 0, gr: 0, ve: 0, fl: 1, fy: 0, ro: 0, merki: 'Steinefnin koma aftur' },
  { sy: 0.12, sr: 0, hv: 0.2, ho: 0.56, bo: 0, gr: 0, ve: 0, fl: 0.25, fy: 1, ro: 0, merki: 'Fylling' },
  { sy: 0.12, sr: 0, hv: 0.2, ho: 1.06, bo: 0, gr: 0.08, ve: 0, fl: 0.25, fy: 1, ro: 1, merki: 'Rótin fyllt' },
]
type P2 = [number, number]
const spegla = (p: P2[]) => [...p, ...p.filter((q) => q[0] > 0.001).reverse().map(([x, y]) => [-x, y] as P2)]
const kr = (p: P2[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], 0)), true, 'centripetal'), V2 = (c: THREE.CatmullRomCurve3, n = 220) => c.getSpacedPoints(n).map((p) => new THREE.Vector2(p.x, p.y))
/** Útlínur jaxlsins frá skorunni efst, niður hægra megin og að klofinu á milli rótanna. */
const YTRA = kr(spegla([[0, 1.86], [0.34, 2.02], [0.72, 2.3], [1.1, 2.12], [1.34, 1.6], [1.34, 1.05], [1.12, 0.42], [1.09, -0.5], [1, -1.4], [0.8, -2.15], [0.63, -2.1], [0.5, -1.3], [0.32, -0.55], [0, -0.32]]))
const KRONA = kr(spegla([[0, 1.86], [0.34, 2.02], [0.72, 2.3], [1.1, 2.12], [1.34, 1.6], [1.34, 1.05], [1.16, 0.46], [0.96, 0.5], [0.5, 0.9], [0, 0.9]]))
const BEIN = kr(spegla([[0, 1.46], [0.36, 1.62], [0.7, 1.86], [0.94, 1.66], [1.06, 1.2], [1.1, 0.5], [1.07, -0.5], [0.98, -1.4], [0.8, -2.1], [0.64, -2.05], [0.5, -1.3], [0.3, -0.52], [0, -0.28]]))
const KVIKA = kr(spegla([[0, 0.72], [0.28, 0.82], [0.52, 1.08], [0.64, 0.72], [0.68, 0.1], [0.78, -0.9], [0.78, -1.95], [0.72, -1.95], [0.62, -0.95], [0.4, -0.05], [0, 0.06]]))
const TOPP = 2.06, DYPT = 1.12
/** Hálf breidd holunnar í hæðinni y. Glerungurinn heldur opinu þröngu en tannbeinið leysist hraðar upp. */
const hbr = (y: number, D: number) => { if (D < 0.01) return 0; const t = (TOPP - y) / (DYPT * D + 0.1); return t < 0 || t > 1 ? 0 : D * (0.2 * (1 - t) + 0.4 * Math.sin(Math.PI * Math.min(1, t)) ** 0.8) }
const GLSL = 'float hbr(float y,float D){float t=(2.06-y)/(1.12*D+.1); if(t<0.||t>1.||D<.01) return 0.; return D*(.2*(1.-t)+.4*pow(max(0.,sin(3.14159*t)),.8));}'
/** Leiðir tauga og æða úr beininu, upp rótina og inn í kvikuna. */
const RAS = [1, -1].map((m) => new THREE.CatmullRomCurve3([[m * 0.9, -2.95, 0.2], [m * 0.76, -2.3, 0.18], [m * 0.75, -1.2, 0.16], [m * 0.56, -0.1, 0.17], [m * 0.36, 0.42, 0.18], [m * 0.44, 0.86, 0.17]].map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, 'centripetal'))
/** Jaxl skorinn í tvennt. Sýra leysir glerunginn upp og bakteríurnar komast inn að kvikunni. */
export function Jaxl({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), SY = useMjukt(a.sy, 0.7), SR = useMjukt(a.sr, 0.8), HV = useMjukt(a.hv, 0.6), HO = useMjukt(a.ho, 0.5), BO = useMjukt(a.bo, 0.6), GR = useMjukt(a.gr, 0.5), VE = useMjukt(a.ve, 0.8), FL = useMjukt(a.fl, 0.8), FY = useMjukt(a.fy, 0.6), RO = useMjukt(a.ro, 0.6), kvika = useRef<THREE.Group>(null), poki = useRef<THREE.Mesh>(null), holf = useRef<THREE.Group>(null), T = useRef(0)
  const beinef = useVef({ a: '#b89a74', b: '#7c5c3c', tid: 5, hryf: 0.06, gljai: 0.25 }), gomur = useVef({ a: '#c06a70', b: '#8a3c46', tid: 3, hryf: 0.02, gljai: 0.7 }), hvb = useVef({ a: '#ded6bc', b: '#a89a68', tid: 5, hryf: 0.05, gljai: 0.5 }), bakt = useVef({ a: '#7ab84a', b: '#44702a', tid: 6, hryf: 0.02, gljai: 0.5 })
  const e = useMemo(() => {
    const u = { D: { value: 0 }, H: { value: 0 }, T: { value: 0 } }
    const tonn = (c: string, gler: boolean) => {
      const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: gler ? 0.18 : 0.55, clearcoat: gler ? 1 : 0.25, clearcoatRoughness: 0.15, side: THREE.DoubleSide, envMapIntensity: 0.6 })
      m.onBeforeCompile = (q) => {
        q.uniforms.uD = u.D; q.uniforms.uH = u.H
        q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS = position;')
        q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vS; uniform float uD; uniform float uH; ${GLSL}`).replace('#include <color_fragment>', `#include <color_fragment>
          float ax = abs(vS.x + .012*sin(vS.y*31.)), b0 = hbr(vS.y, uD), b1 = max(hbr(vS.y, uD + .13*step(.02, uD)), uD > .02 ? b0 + .05 : 0.);
          if (ax < b0 && vS.z > -.62) discard;
          ${gler ? 'float hv = uH*smoothstep(.95,.3,length(vec2(vS.x*1.15,(vS.y-1.95)*1.5))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.85,.8), hv*.85);' : 'diffuseColor.rgb *= .94 + .06*sin(vS.x*70. + vS.y*9.);'}
          float br = uD > .02 ? smoothstep(b1 + .1, b1 - .03, ax)*smoothstep(-.02, .06, b1) : 0.; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2,.1,.04), br*.92);`)
      }
      return m
    }
    const P = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, ...x })
    return { u, gler: tonn('#b8b09a', true), bein: tonn('#c0a064', false), hein: P('#c2bba6', { roughness: 0.2, clearcoat: 1 }), kvika: P('#b8444c', { roughness: 0.35 }), lidb: P('#9a5a5c'), slag: P('#c8242c'), blaaed: P('#4a5ac0'), taug: P('#d8b040'), sar: P('#2a1408', { roughness: 0.8, clearcoat: 0.1, side: THREE.DoubleSide }), fyll: P('#8c9cb0', { roughness: 0.25, clearcoat: 1, side: THREE.DoubleSide }), rot: P('#c86a4a', { roughness: 0.35 }), groftur: P('#c8c464', { transparent: true, opacity: 0.62, roughness: 0.2, depthWrite: false }), skan: P('#a8a860', { transparent: true, opacity: 0.55, roughness: 0.4, depthWrite: false }) }
  }, [])
  const G = useMemo(() => {
    const ex = (c: THREE.CatmullRomCurve3, d: number, b: number, z: number) => new THREE.ExtrudeGeometry(new THREE.Shape(V2(c)), { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b * 1.4, bevelSegments: 6, bevelOffset: -b }).translate(0, 0, z - d - b * 1.4)
    const slab = new THREE.Shape([[-4.15, 0.02], [-2.9, -0.06], [-1.5, 0.05], [1.5, 0.05], [2.9, -0.06], [4.15, 0.02], [4.15, -2.75], [-4.15, -2.75]].map((p) => new THREE.Vector2(p[0], p[1]))), k = (r: number, dx: number) => RAS.map((c) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c.points.map((p) => new THREE.Vector3(p.x + dx, p.y, p.z)), false, 'centripetal'), 70, r, 10))
    return { gler: ex(KRONA, 1.1, 0.07, 0.02), bein: ex(BEIN, 1.0, 0.05, 0.06), kvika: ex(KVIKA, 0.05, 0.035, 0.12), rotf: ex(KVIKA, 0.05, 0.035, 0.15), lidb: new THREE.ExtrudeGeometry(new THREE.Shape(V2(YTRA).filter((p) => p.y < 0.34)), { depth: 0.3, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.02 }).translate(0, 0, -0.36), hein: ex(YTRA, 0.95, 0.24, 0.0), slab: new THREE.ExtrudeGeometry(slab, { depth: 1.1, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.05 }).translate(0, 0, -1.22), slag: k(0.032, 0.05), blaa: k(0.036, -0.05), taug: k(0.024, 0), kula: new THREE.SphereGeometry(1, 28, 20) }
  }, []), v = useMemo(() => new THREE.Vector3(), []), yfir = useMemo(() => V2(KRONA, 300).filter((p) => p.y > 1.3 && Math.abs(p.x) < 1.33), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current; e.u.D.value = HO.current; e.u.H.value = HV.current; const b = BO.current
    e.kvika.color.set('#b8444c').lerp(c1.set('#e01c20'), b).lerp(c1.set('#4c3430'), GR.current * 0.85); if (kvika.current) { kvika.current.visible = RO.current < 0.96; const q = 1 + 0.035 * b * Math.max(0, Math.sin(t * 5)); kvika.current.scale.set(q, q, 1 + 0.4 * b) }
    if (poki.current) { const g = GR.current; poki.current.visible = g > 0.03; poki.current.scale.set(0.5 * g, 0.36 * g, 0.2 * g).multiplyScalar(1 + 0.03 * Math.sin(t * 2.4)) } if (holf.current) holf.current.visible = HO.current > 0.03
  })
  const c1 = useMemo(() => new THREE.Color(), []), l = () => HO.current * 4 + FY.current * 2.3
  const jadar = (u: number): P2 => { const D = HO.current, h = DYPT * D + 0.08, w = u * 2 - 1, y = TOPP - 0.06 - h * (1 - Math.abs(w)) * 0.98; return [Math.sign(w || 1) * hbr(y, D), y] }
  const lok = (u: number): [number, number, number, number] => { const D = HO.current, y = lerp(TOPP - 0.17, TOPP - DYPT * D - 0.07, u), h = hbr(y, D) * 1.02; return [-h, y, h, y] }
  const skurd = (i: number) => yfir[Math.floor(slembi(i, 1) * yfir.length)]
  return <group position={sima ? [0.2, 0.82, 0] : [1.15, 0.28, 0]} rotation={[0.1, -0.16, 0]} scale={sima ? 0.54 : 1}>
    <mesh geometry={G.slab} material={beinef} raycast={() => null} />
    {[-2.95, 2.95].map((x) => <mesh key={x} geometry={G.hein} material={e.hein} position={[x, 0, -0.42]} scale={[0.98, 1, 0.8]} raycast={() => null} />)}
    <mesh geometry={G.lidb} material={e.lidb} position={[0, 0, 0.01]} raycast={() => null} /><mesh geometry={G.gler} material={e.gler} raycast={() => null} /><mesh geometry={G.bein} material={e.bein} raycast={() => null} />
    {/* Tannholdið báðum megin */}
    {[1, -1].map((m) => <Bordi key={m} n={80} m={12} dypt={1.1} bunga={0.12} f={(u) => { const q = lerp(1.07, 4.15, u), x = m * q, y = 0.38 + 0.3 * Math.exp(-(((q - 1.5) / 0.24) ** 2)) + 0.25 * mjuk(3.9, 4.3, q), n = -0.16 + 0.05 * Math.sin(q * 5); return m > 0 ? [x, n, x, y] : [x, y, x, n] }} efni={gomur} lykill={() => 1} />)}
    {/* Veggir og botn holunnar, svo fyllingin */}
    <group ref={holf}>
      <group position={[0, 0, 0.03]}><Bordi n={70} m={2} dypt={0.6} bunga={0} f={(u) => { const [x, y] = jadar(u), s0 = x < 0 ? -1 : 1; return [x, y, x + 0.012 * s0, y - 0.004] }} efni={e.sar} lykill={l} /></group>
      <group position={[0, 0, -0.55]}><Bordi n={50} m={6} dypt={0} bunga={0.03} f={lok} efni={e.sar} lykill={l} /></group>
      {a.fy > 0 && <group position={[0, 0, 0.085]}><Bordi n={50} m={10} dypt={0.6} bunga={0.02} f={(u) => { const q = lok(u), k = mjuk(0.1, 0.9, FY.current); return [q[0] * k, q[1], q[2] * k, q[3]] }} efni={e.fyll} lykill={l} /></group>}
    </group>
    {/* Kvikan með æðum og taugum */}
    <group ref={kvika}><mesh geometry={G.kvika} material={e.kvika} raycast={() => null} />
      {G.slag.map((g, i) => <mesh key={i} geometry={g} material={e.slag} raycast={() => null} />)}{G.blaa.map((g, i) => <mesh key={i} geometry={g} material={e.blaaed} raycast={() => null} />)}{G.taug.map((g, i) => <mesh key={i} geometry={g} material={e.taug} position={[0, 0, 0.03]} raycast={() => null} />)}
    </group>
    {a.ro > 0 && <mesh geometry={G.rotf} material={e.rot} raycast={() => null} />}
    <Agnir n={26} litur="#ffe45a" ljos={1.1} f={(i, t, o) => { if (i / 26 > VE.current) return false; const u = (slembi(i, 2) + t * 0.42) % 1; RAS[i % 2].getPointAt(1 - u, v); o.position.copy(v); o.position.z += 0.09; o.scale.setScalar(0.05 * Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    {/* Tannsýklan: himna úr slími með bakteríum */}
    <Eintok n={90} geo={G.kula} efni={e.skan} rod={4} f={(i, o) => { const p = skurd(i), k = mjuk(slembi(i, 3) * 0.7, slembi(i, 3) * 0.7 + 0.3, SY.current); if (k < 0.04 || (Math.abs(p.x) < hbr(1.95, HO.current) + 0.02)) return false; o.position.set(p.x, p.y + 0.02, -0.05 - 0.75 * slembi(i, 4)); o.scale.set(0.16, 0.06, 0.15).multiplyScalar(k) }} />
    <Eintok n={150} geo={G.kula} efni={bakt} f={(i, o, t) => {
      if (slembi(i, 5) > SY.current) return false; const D = HO.current
      if (i % 3 && D > 0.06) { const j = i % 9 > 5 && D > 0.97 ? 1 : 0, u = slembi(i, 6); if (j) { if (RO.current > 0.05 || BO.current + GR.current < 0.2) return false; const m = slembi(i, 7) > 0.5 ? 1 : -1, q = GR.current > 0.5 ? u : u * 0.35; RAS[m > 0 ? 0 : 1].getPointAt(1 - 0.95 * q, v); o.position.set(v.x + 0.12 * (slembi(i, 8) - 0.5), v.y, 0.24) } else { if (FY.current > 0.05) return false; const y = lerp(TOPP - 0.2, TOPP - DYPT * D, u); o.position.set((slembi(i, 7) * 2 - 1) * hbr(y, D) * 0.85, y, -0.42 + 0.4 * slembi(i, 8)) } }
      else { const p = skurd(i); if (Math.abs(p.x) < hbr(1.95, D)) return false; o.position.set(p.x, p.y + 0.06 + 0.04 * slembi(i, 9), -0.02 - 0.6 * slembi(i, 8)) }
      o.position.x += 0.008 * Math.sin(t * 2 + i); o.scale.setScalar(0.042)
    }} />
    {/* Sykurmolar og sýra */}
    <Agnir n={16} litur="#d4d0c8" ljos={0.02} f={(i, t, o) => { if (slembi(i, 10) > SR.current) return false; const u = (slembi(i, 11) + t * 0.13) % 1, x = lerp(-1, 1, slembi(i, 12)); o.position.set(x, lerp(3.3, 2.3, u), 0.05 - 0.4 * slembi(i, 13)); o.rotation.set(t + i, t * 0.7 + i, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><boxGeometry args={[0.11, 0.11, 0.11]} /></Agnir>
    <Agnir n={70} litur="#ff5a3a" ljos={0.7} f={(i, t, o) => { if (slembi(i, 14) > SR.current) return false; const u = (slembi(i, 15) + t * 0.22) % 1, D = HO.current; if (D < 0.06) { const p = skurd(i); if (Math.abs(p.x) > 0.8) return false; o.position.set(p.x * (1 - 0.1 * u), p.y + 0.08 - 0.42 * u, 0.09) } else { const w = i % 2 ? 1 : -1, y = lerp(TOPP - 0.3, TOPP - DYPT * D, slembi(i, 16)); o.position.set(w * (hbr(y, D) * (0.6 + 0.3 * u) + 0.12 * u), y - 0.08 * u, 0.1) } o.scale.setScalar(0.03 * Math.min(1, u * 6, (1 - u) * 5)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
    {/* Kalk leysist út og kemst aftur inn með munnvatni og flúori */}
    <Agnir n={60} litur="#7ad0e8" ljos={0.45} f={(i, t, o) => { const ut = i % 2 === 0; if (slembi(i, 17) > (ut ? SR.current : FL.current)) return false; const u = (slembi(i, 18) + t * 0.15) % 1, p = skurd(i + 200), k = ut ? u : 1 - u; if (Math.abs(p.x) > 1.05) return false; o.position.set(p.x * (1 + 0.12 * k), p.y - 0.2 + 0.85 * k, 0.08); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.034 * Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
    <Agnir n={34} litur="#5af0a0" ljos={0.6} f={(i, t, o) => { if (slembi(i, 19) > FL.current * 1.3 - 0.35) return false; const u = (slembi(i, 20) + t * 0.12) % 1, p = skurd(i + 400); if (Math.abs(p.x) > 1.05) return false; o.position.set(p.x * (1.15 - 0.15 * u), p.y + lerp(0.9, -0.12, mjuk(0, 0.75, u)), 0.1); o.scale.setScalar(0.036 * Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
    {/* Ígerð við rótarendann */}
    <mesh ref={poki} geometry={G.kula} material={e.groftur} position={[0.8, -2.34, 0.05]} renderOrder={4} raycast={() => null} />
    <Eintok n={30} geo={bf.neutrofill} efni={hvb} f={(i, o, t) => { const k = mjuk(slembi(i, 21) * 0.6, slembi(i, 21) * 0.6 + 0.4, GR.current); if (k < 0.12) return false; const w = i * 2.4, r = Math.sqrt(i / 30); o.position.set(0.8 + Math.cos(w) * r * 0.44, -2.34 + Math.sin(w) * r * 0.29, 0.16 + 0.03 * Math.sin(t + i)); o.rotation.set(i, t * 0.1 + i, 0); o.scale.setScalar(0.085 * k) }} />
    <Merki position={a.ho > 0.9 && !a.fy ? [0.42, 0.95, 0.3] : [0.3, a.ho && a.ro === 0 ? 1.6 : 2.02, 0.3]} hlid={sima ? 0 : 130} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${stig || s ? 'fremst' : ''}`} />
    {!sima && <><Merki position={[-1.18, 1.35, 0.2]} hlid={-70} texti="Glerungur" flokkur="lina daufur" /><Merki position={[-0.92, 0.75, 0.2]} hlid={-110} texti="Tannbein" flokkur="lina daufur" />{!a.ro && <Merki position={[-0.4, 0.3, 0.3]} hlid={-150} texti="Kvika" flokkur="lina daufur" />}</>}
    {a.gr === 1 && <Merki position={[0.8, -2.34, 0.4]} hlid={sima ? 0 : 90} texti="Ígerð" flokkur={sima ? '' : 'lina'} />}
  </group>
}
