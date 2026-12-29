import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { glerefni, mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, saman, V, pipa } from '../sameiginlegt/form'
import { BA, EIN, gryfja, skrefBanki, virkni } from './bankalikan'

const X = 3.6, Z = 1.3, NX = 150, NZ = 44, YV = 3.15
/** Beinbjálki þar sem yfirborðið er reiknað í hverjum ramma: beinbrjótar grafa, beinmyndunarfrumur fylla. Framhliðin er skurður. */
function Bein() {
  const g = useMemo(() => {
    const h = new THREE.BufferGeometry(), n = (NX + 1) * (NZ + 1), idx: number[] = []
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const a = i * (NZ + 1) + j, b = a + NZ + 1; idx.push(a, a + 1, b, a + 1, b + 1, b) }
    for (let i = 0; i < NX; i++) { const a = n + i * 2, b = a + 2; idx.push(a, a + 1, b, a + 1, b + 1, b) }
    h.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n + (NX + 1) * 2) * 3), 3)); h.setAttribute('normal', new THREE.BufferAttribute(new Float32Array((n + (NX + 1) * 2) * 3), 3)); h.setIndex(idx); return h
  }, [])
  const m = useMemo(() => {
    const e = new THREE.MeshPhysicalMaterial({ color: '#cbb488', roughness: 0.6, clearcoat: 0.2, envMapIntensity: 0.28, side: THREE.DoubleSide }), u = { bY: { value: -1.9 } }; e.userData.u = u; e.customProgramCacheKey = () => 'bjalki'
    e.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 bO,bN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nbO=position;bN=normal;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 bO,bN;').replace('#include <color_fragment>', `#include <color_fragment>
{float g=sin(bO.x*21.+sin(bO.z*17.))*sin(bO.z*23.+bO.x*9.);if(bN.z>.9){float y=bO.y+.05*sin(bO.x*1.3)+.03*sin(bO.x*3.1);float f=fract(y/.17);diffuseColor.rgb*=.7+.12*smoothstep(0.,.25,f)*smoothstep(1.,.75,f)+.04*sin(bO.x*60.+y*90.);
vec2 q=vec2(bO.x/.62+floor(y/.34)*.5,y/.34);vec2 k=fract(q)-.5;float d=length(k*vec2(.62,.34)/vec2(.085,.035)+vec2(.0,.3*sin(floor(q.x)*4.)));float gr=smoothstep(.12,.0,abs(k.y*.34+.02*sin(bO.x*30.)))*0.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.08,.15),smoothstep(1.2,.8,d)+gr);}
else diffuseColor.rgb*=1.+.05*g;}`)
    }
    return e
  }, [])
  useFrame(() => {
    const p = g.attributes.position.array as Float32Array, r = g.attributes.normal.array as Float32Array, W = NZ + 1, n = (NX + 1) * W
    for (let i = 0; i <= NX; i++) { const x = -X + (2 * X * i) / NX; for (let j = 0; j <= NZ; j++) { const z = -Z + (2 * Z * j) / NZ, k = (i * W + j) * 3; p[k] = x; p[k + 1] = -gryfja(x, z).d; p[k + 2] = z } }
    for (let i = 0; i <= NX; i++) for (let j = 0; j <= NZ; j++) { const y = (a: number, b: number) => p[(Math.min(NX, Math.max(0, a)) * W + Math.min(NZ, Math.max(0, b))) * 3 + 1], dx = ((y(i + 1, j) - y(i - 1, j)) * NX) / (4 * X), dz = ((y(i, j + 1) - y(i, j - 1)) * NZ) / (4 * Z), l = Math.hypot(dx, 1, dz), k = (i * W + j) * 3; r[k] = -dx / l; r[k + 1] = 1 / l; r[k + 2] = -dz / l }
    const nd = -0.95 - 1.15 * mjuk(35, 105, BA.massi)
    for (let i = 0; i <= NX; i++) { const s = (i * W + NZ) * 3, a = (n + i * 2) * 3; for (const [o, y] of [[a, p[s + 1]], [a + 3, nd + 0.05 * Math.sin(p[s] * 2.2)]]) { p[o] = p[s]; p[o + 1] = y; p[o + 2] = Z; r[o] = 0; r[o + 1] = 0; r[o + 2] = 1 } }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true
  })
  return <mesh geometry={g} material={m} frustumCulled={false} raycast={() => null} />
}
/** Beinbrjóturinn: kroppurinn, totur sem snúa að beininu og kjarnarnir. */
export function brjotur() {
  const h = 26, br: THREE.BufferGeometry[] = [kula([0, 0.3, 0], [0.62, 0.42, 0.5], 40, 28)]
  for (let i = 0; i < 9; i++) { const w = (i / 9) * 6.28; br.push(kula([0.42 * Math.cos(w), 0.2 + 0.1 * slembi(i), 0.33 * Math.sin(w)], [0.26, 0.24 + 0.06 * slembi(i, 1), 0.24], 20, 14)) }
  const tr: THREE.BufferGeometry[] = []; for (let i = 0; i < h * 3; i++) { const w = slembi(i) * 6.28, q = Math.sqrt(slembi(i, 1)) * 0.46, c = new THREE.CapsuleGeometry(0.026, 0.16, 5, 9); c.translate(q * Math.cos(w), 0.02, q * 0.8 * Math.sin(w)); tr.push(c) }
  const kj = Array.from({ length: 10 }, (_, i) => { const w = i * 2.4, q = 0.32 * Math.sqrt(i / 10); return kula([q * Math.cos(w), 0.46 + 0.07 * slembi(i, 4), 0.24 + q * 0.6 * Math.sin(w)], [0.095, 0.075, 0.085], 14, 10) })
  return { br: saman(br), tr: saman(tr), kj: saman(kj) }
}
export function Banki() {
  const F = useMemo(() => {
    const op = new THREE.TorusGeometry(0.1, 0.032, 10, 22, 4.2); op.rotateZ(-0.53)
    return { ...brjotur(), sameind: kula([0, 0, 0], 1, 14, 10), op, tening: new THREE.CapsuleGeometry(0.13, 0.12, 8, 16), aed: pipa([V(-6, YV, -0.2), V(-2, YV + 0.12, -0.3), V(2, YV - 0.05, -0.2), V(6, YV + 0.1, -0.3)], 0.46, 90, 26), rk: new THREE.SphereGeometry(1, 16, 10) }
  }, [])
  const mB = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b8557d', roughness: 0.4, clearcoat: 0.7, envMapIntensity: 0.35, transparent: true, opacity: 0.78, emissive: '#5a1838', emissiveIntensity: 0.3 }), []), mT = useMemo(() => efni('#d98aa9'), []), mK = useMemo(() => efni('#3d1a55'), []), mO = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.3 }), []), mR = useMemo(() => efni('#ffc93c', { emissiveIntensity: 0.45 }), []), mP = useMemo(() => efni('#4f8dff', { emissiveIntensity: 0.4 }), []), mC = useMemo(() => efni('#e8fbff', { emissiveIntensity: 0.75 }), []), mA = useMemo(() => glerefni('#ff5a5a', 0.95), []), mRk = useMemo(() => efni('#c5202c'), []), mFor = useMemo(() => efni('#a86ab8', { transparent: true, opacity: 0.9 }), [])
  const G = useRef<(THREE.Group | null)[]>([]), t = useRef(0), fa = useMemo(() => new THREE.Color('#e9c79a'), []), fb = useMemo(() => new THREE.Color('#f29a35'), [])
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05); skrefBanki(dt); t.current += dt; G.current.forEach((g, i) => { if (!g) return; const v = virkni(i), x = BA.x + EIN[i].x, inni = mjuk(X + 0.1, X - 0.7, Math.abs(x)); g.visible = v * inni > 0.03; g.position.set(x, -gryfja(x, EIN[i].z).d + 0.02, EIN[i].z); g.scale.setScalar((0.55 + 0.45 * v) * inni); g.scale.y *= 1 + 0.05 * Math.sin(t.current * 2.3 + i) }) })
  const NF = 15, NR = 5
  return <group position={[0.95, -0.55, 0]} rotation={[0.16, -0.3, 0]} scale={0.84}>
    <Bein />
    {EIN.map((_, i) => <group key={i} ref={(g) => { G.current[i] = g }}><mesh geometry={F.br} material={mB} renderOrder={1} raycast={() => null} /><mesh geometry={F.tr} material={mT} raycast={() => null} /><mesh geometry={F.kj} material={mK} raycast={() => null} />{i === 0 && <Merki position={[0, 0.72, 0]} texti="Beinbrjótur" hlid={44} flokkur="lina" />}</group>)}
    {/* Frumur á yfirborðinu: flatar í hvíld, háar þar sem byggt er, engar í gryfjunni */}
    <Eintok n={NF * NR} geo={F.tening} efni={mO} f={(i, o) => { const x = -X + 0.25 + ((i % NF) + 0.5 * (Math.floor(i / NF) % 2)) * 0.455, z = -Z + 0.28 + Math.floor(i / NF) * 0.52, q = gryfja(x, z), hv = q.u < -0.6 ? 1 : 0, by = q.u > 1.15 ? mjuk(1.15, 1.5, q.u) : 0, v = Math.min(1.25, 0.45 + 0.55 * BA.OB); if (!hv && !by) return false; const e = by * (1 - mjuk(3, 3.4, q.u)); o.position.set(x, -q.d + 0.04 + 0.13 * e * v, z); o.scale.set(1.35 - 0.35 * e, 0.22 + 0.95 * e * v, 1.35 - 0.35 * e) }} lita={(i, c) => { const x = -X + 0.25 + ((i % NF) + 0.5 * (Math.floor(i / NF) % 2)) * 0.455, u = gryfja(x, -Z + 0.28 + Math.floor(i / NF) * 0.52).u; c.copy(fa).lerp(fb, mjuk(1.15, 1.5, u) * (1 - mjuk(3, 3.4, u))) }} />
    {/* Forverar beinbrjóta */}
    <Eintok n={5} geo={F.sameind} efni={mFor} f={(i, o, s) => { const [x, y, z] = forveri(i, s), k = Math.min(1, 0.5 + 0.5 * BA.OC); o.position.set(x, y, z); o.scale.set(0.2 * k, 0.18 * k, 0.19 * k) }} />
    <Eintok n={44} geo={F.sameind} efni={mR} f={(i, o, s) => { const l = RL(i, s); if (!l) return false; o.position.set(...l.p); o.scale.setScalar(0.058 * l.s) }} />
    <Eintok n={44} geo={F.op} efni={mP} f={(i, o, s) => { const l = RL(i, s); if (!l || !l.gripid) return false; o.position.set(...l.p); o.rotation.z = i; o.scale.setScalar(l.gripid * l.s) }} />
    {/* Kalk upp úr gryfjunum og niður í nýja beinið */}
    <Eintok n={150} geo={F.sameind} efni={mC} f={(i, o, s) => { const upp = i < 100, m = upp ? BA.OC / 3.2 : BA.OB / 3; if (slembi(i, 3) > m) return false; const u = (s * (0.2 + 0.06 * slembi(i, 1)) + slembi(i)) % 1, e = Math.floor(slembi(i, 6) * 3), k = upp ? (virkni(e) > 0.4 ? e : 0) : 0, x0 = BA.x + EIN[k].x + (upp ? 0.6 * (slembi(i, 2) - 0.5) : -2.2 + slembi(i, 2) * 1.2), z0 = EIN[k].z + 0.3 * (slembi(i, 4) - 0.5); if (Math.abs(x0) > X) return false; const v = upp ? u : 1 - u; o.position.set(x0 + 0.5 * Math.sin(v * 5 + i) * v, -0.4 + (YV + 0.3) * v, z0 + (-0.3 - z0) * v + 0.45 * Math.sin(v * 3.14)); o.scale.setScalar(0.042 * Math.min(1, u * 8, (1 - u) * 8)) }} />
    <mesh geometry={F.aed} material={mA} renderOrder={3} raycast={() => null} />
    <Eintok n={46} geo={F.rk} efni={mRk} f={(i, o, s) => { const x = ((slembi(i) * 12 + s * 0.75) % 12) - 6, w = slembi(i, 1) * 6.28, q = 0.27 * Math.sqrt(slembi(i, 2)); o.position.set(x, YV + 0.05 + q * Math.cos(w), -0.25 + q * Math.sin(w)); o.rotation.set(s + i, i, s * 0.7); o.scale.set(0.13, 0.05, 0.13) }} />
    <Eintok n={120} geo={F.sameind} efni={mC} f={(i, o, s) => { if (i > 60 * BA.C ** 2.2) return false; const x = ((slembi(i, 7) * 12 + s * 0.75) % 12) - 6, w = slembi(i, 8) * 6.28, q = 0.38 * Math.sqrt(slembi(i, 9)); o.position.set(x, YV + 0.05 + q * Math.cos(w), -0.25 + q * Math.sin(w)); o.scale.setScalar(0.042) }} />
    <Merki position={[-2.6, YV + 0.5, 0]} texti="Blóð" /><Merki position={[3.4, -1.2, Z]} texti="Bein" hlid={44} flokkur="lina" /><ByggjaMerki />
  </group>
}
function ByggjaMerki() { const r = useRef<THREE.Group>(null); useFrame(() => { const x = BA.x - 2.2; r.current!.position.set(x, 0.25, 0.75); r.current!.userData.s = Math.abs(x) < X - 0.4 }); return <group ref={r}><Merki position={[0, 0, 0]} texti="Beinmyndunarfrumur" hlid={-44} flokkur="lina" breyta={(e) => { e.style.opacity = r.current?.userData.s ? '1' : '0' }} /></group> }
const forveri = (i: number, s: number): [number, number, number] => [-2.3 + i * 1.15 + 0.16 * Math.sin(s * 0.5 + i * 2), 1.45 + 0.28 * (i % 2) + 0.1 * Math.sin(s * 0.8 + i), 0.1 + 0.4 * Math.cos(i * 2.3)]
/** RANKL á leið frá yfirborðsfrumum að forverum. OPG grípur hluta þess á miðri leið. */
function RL(i: number, s: number): { p: [number, number, number]; s: number; gripid: number } | null {
  if (slembi(i, 11) > BA.RL / 2.6) return null
  const u = (s * 0.24 + slembi(i, 12)) % 1, f = forveri(i % 5, s), x0 = f[0] + 1.2 * (slembi(i, 13) - 0.5), z0 = 0.2 + 0.9 * (slembi(i, 14) - 0.3), fast = slembi(i, 15) < Math.min(0.92, BA.OPG * 0.62), v = fast ? Math.min(u, 0.5) * 1.15 : u
  return { p: [x0 + (f[0] - x0) * v, 0.15 + (f[1] - 0.3) * v, z0 + (f[2] + 0.2 - z0) * v], s: Math.min(1, u * 9, (1 - u) * 7), gripid: fast ? mjuk(0.3, 0.5, u) : 0 }
}
