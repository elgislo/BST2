import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Lag, iPipu, BOGI } from '../../sjukdomar/vefir/sameiginlegt/pipa'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { um } from '../lidir/beinasafn'
import J from '../lidir/lidir.json'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import type { P3 } from '../sameiginlegt/form'
import { grindefni } from '../sameiginlegt/grindefni'

export type Gerd = 'slit' | 'ikt' | 'urat'
/** Einn liður með þremur sjúkdómum. t: tími 0–1, kast: styrkur þvagsýrukasts 0–1. brjosk, bolga og bein eru mæld í senunni. */
export const GI = { gerd: 'slit' as Gerd, t: 0, kast: 0, brjosk: 1, bolga: 0, bein: 0 }
const simi = matchMedia('(max-width: 760px)').matches, TH = 0.2, B = TH + 0.03, SK = 0.42, Zz = new THREE.Vector3(0, 0, 1)
const { sqrt, exp, max, min, sin, abs } = Math
const haus = (d: number) => (d <= 0 ? 0 : d < 1 ? 1.15 * sqrt(max(0, 1 - (1 - d) ** 2)) : 1.15 - 0.42 * mjuk(1, 2.3, d)), skal = (d: number) => (d >= SK ? 0 : sqrt(max(0, 1 - max(0, d) / SK)))
const G3 = (d: number, m: number, v: number) => exp(-(((d - m) / v) ** 2))
const tvihlida = (v: Parameters<typeof grindefni>[0]) => { const m = grindefni(v); m.side = THREE.DoubleSide; return m }
/** Mjúkur bjarmi sem er sterkastur í miðju. */
export const bjarmi = (c: string) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(c) } }, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 c;varying vec3 n,v;void main(){float f=pow(max(0.,dot(normalize(n),normalize(v))),2.6);gl_FragColor=vec4(c*1.3,f*.95);\n#include <colorspace_fragment>\n}' })
const kulan = new THREE.SphereGeometry(1, 20, 14)
/** Bjarmi yfir lið sem sjúkdómurinn leggst á. g segir hvenær hann byrjar og hve sterkur hann verður. */
function Ljos({ p, r, g, efni: e, kast }: { p: P3; r: number; g: Partial<Record<Gerd, [number, number]>>; efni: THREE.Material; kast: () => number }) {
  const m = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const x = g[GI.gerd], v = x ? x[1] * mjuk(x[0], x[0] + 0.45, GI.gerd === 'urat' ? max(0.2, GI.t * 0.4, kast()) : GI.t) : 0; m.current!.visible = v > 0.02; m.current!.scale.setScalar(r * (0.6 + 0.75 * v) * (1 + 0.05 * sin(clock.elapsedTime * 3))) })
  return <mesh ref={m} position={p} geometry={kulan} material={e} raycast={() => null} renderOrder={6} />
}
export function Gigt() {
  const { nodes: A } = useLikanskra('./models/stod-hond.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: F } = useLikanskra('./models/stod-fotur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const E = useMemo(() => ({
    bein: tvihlida({ litur: '#c2a878', litun: 'float hol=smoothstep(.12,.4,sin(gO.x*17.+sin(gO.y*11.+gO.z*9.)*1.6+gO.z*7.)*sin(gO.y*17.+sin(gO.x*10.+gO.z*6.)*1.8))*smoothstep(1.05,.75,length(gO.yz));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.06,.05),hol*.8);', lykill: 'gigt' }),
    hor: efni('#dccba0', { side: THREE.DoubleSide, roughness: 0.35 }), brj: efni('#3f7f95', { side: THREE.DoubleSide, roughness: 0.25 }), himna: efni('#a8485a', { side: THREE.DoubleSide }), pan: efni('#b03a4c', { side: THREE.DoubleSide }), hylki: efni('#94795a', { side: THREE.DoubleSide }), aed: efni('#c3202c', { emissiveIntensity: 0.25 }),
    vokvi: efni('#d9c15a', { emissiveIntensity: 0.4 }), eitil: efni('#7f5fd0', { emissiveIntensity: 0.4 }), dauf: efni('#b9a4e8', { emissiveIntensity: 0.45 }), krist: efni('#f4efe0', { emissiveIntensity: 0.55, roughness: 0.15 }), krit: efni('#d9d2bd', { roughness: 0.85, clearcoat: 0 }), biti: efni('#6fa9ba'), blada: efni('#6a2632'), hb: grindefni({ litur: '#b59a6c' }), ljos: bjarmi('#ff4a1c'),
  }), [])
  useMemo(() => { ([['hor', 1], ['brj', 2], ['pan', 3]] as const).forEach(([n, k]) => { E[n].polygonOffset = true; E[n].polygonOffsetFactor = -k; E[n].polygonOffsetUnits = -40 * k }) }, [E])
  const s = useRef({ C: 1, T: 0, O: 0, D: 0, H: 0, P: 0, R: 0, U: 0, K: 0, g: 'slit' as Gerd, n: 0 }), nedri = useRef<THREE.Group>(null), hond = useRef<(THREE.Group | null)[]>([])
  const staðir = useMemo(() => {
    const L: { p: P3; f: number | null; g: Partial<Record<Gerd, [number, number]>>; r: number }[] = [], f = J.fingur as P3[][]
    f.forEach((x, i) => { if (i) { L.push({ p: x[0], f: i, g: { ikt: [0, 1] }, r: 0.085 }, { p: x[1], f: i, g: { ikt: [0.05, 1], slit: [0.35, 0.8] }, r: 0.075 }, { p: x[2], f: i, g: { slit: [0.1, 1] }, r: 0.065 }) } })
    L.push({ p: J.thumall.l as P3, f: null, g: { slit: [0.2, 1] }, r: 0.09 }, { p: [2.58, -1.97, 1.22], f: null, g: { ikt: [0.25, 0.9] }, r: 0.16 }); return L
  }, [])
  const taer = useMemo(() => { const bb = (n: string) => { F[n].geometry.computeBoundingBox(); return F[n].geometry.boundingBox! }, a = bb('rist1'), b = bb('ta1'); return { mtp: [(b.min.x + b.max.x) / 2 - 0.02 + 0.1, 0.11, (a.max.z + b.min.z) / 2] as P3, tmt: [(bb('fleygbein1').min.x + bb('fleygbein1').max.x) / 2 - 0.02, 0.36, (bb('fleygbein1').max.z + a.min.z) / 2] as P3 } }, [F])
  const lyk = () => { const c = s.current; return c.C * 3 + c.T * 5.1 + c.O * 7.3 + c.D * 2.2 + c.P * 4.7 + c.R * 6.1 + c.U * 8.9 }, lykH = () => { const c = s.current; return c.H * 5 + c.P * 3 + c.U * 7 + Math.floor(c.n * 12) * c.H * 0.02 }
  /** Pannus skríður inn frá jaðrinum. Hann hefur náð inn að geislanum rp. */
  const rp = () => 1.16 - 0.86 * s.current.P, inni = (r: number) => mjuk(rp() + 0.12, rp() - 0.05, r)
  const bit = (d: number, k: number) => s.current.R * 0.3 * (G3(d, 0.95, 0.2) + 0.25 * G3(d, 1.35, 0.12)) * (0.75 + 0.25 * sin(k * 21)) + s.current.U * 0.5 * G3(d, 1.0, 0.24) * mjuk(0.42, 0.12, k)
  const beinH = (d: number, k: number) => max(0, haus(d) + s.current.O * (0.4 * G3(d, 1.02, 0.13) + 0.1 * G3(d, 1.25, 0.2)) * (0.8 + 0.2 * sin(k * 15)) - bit(d, k))
  const beinS = (d: number, k: number) => max(0, (1.02 + 0.12 * mjuk(0, 0.25, d) - 0.42 * mjuk(0.3, 1.9, d)) + s.current.O * 0.36 * G3(d, 0.05, 0.13) * (0.8 + 0.2 * sin(k * 17 + 1)) - s.current.R * 0.24 * G3(d, 0.12, 0.17) - s.current.U * 0.3 * G3(d, 0.12, 0.2) * mjuk(0.42, 0.12, k))
  const tykkt = (r: number, k: number, f: number) => { const c = s.current; return TH * max(0.01, (c.C * (1 - 0.5 * (1 - c.C) * sin(k * 3 + f)) - 0.3 * c.T * c.C * max(0, sin(r * 26 + k * 9 + f)) ** 3 + 0.12 * c.T * c.C * sin(k * 41 + r * 9)) * (0.12 + 0.88 * inni(r))) }
  const hv = (x0: number, x1: number, u: number) => x0 + (x1 - x0) * u, poki = (x: number, k: number) => { const c = s.current; return 1.2 + 0.36 * sin(Math.PI * min(1, max(0, (x + 1.45) / 2.9))) + 0.3 * c.H * G3(x, -0.35, 0.75) + 0.3 * c.O * G3(abs(x), 0.65, 0.4) + 0.55 * c.U * G3(x, -0.7, 0.5) * mjuk(0.45, 0.1, k) }
  const himna = (x: number, k: number) => { const c = s.current, v = 0.05 + c.H * (0.2 + 0.07 * sin(x * 15 + k * 7) + 0.05 * sin(k * 37 + x * 5) + 0.015 * sin(c.n * 2 + x * 9)); return v * mjuk(1.5, 1.2, abs(x)) }
  useFrame(({ clock }, dt0) => {
    const dt = min(dt0, 0.05), c = s.current, t = GI.t, k = 1 - exp(-dt * 3.2), g = GI.gerd, a = (n: 'C' | 'T' | 'O' | 'D' | 'H' | 'P' | 'R' | 'U' | 'K', m: number) => { c[n] += (m - c[n]) * k }; c.n = clock.elapsedTime; c.g = g
    GI.kast = max(0, GI.kast - dt / 11); const K = g === 'urat' ? mjuk(0, 0.55, GI.kast) : 0, sl = g === 'slit', ik = g === 'ikt', ur = g === 'urat'
    a('C', sl ? 1 - 0.96 * mjuk(0.05, 0.85, t) : ur ? 1 - 0.45 * mjuk(0.4, 1, t) : 1 - 0.35 * mjuk(0.5, 1, t)); a('T', sl ? mjuk(0.05, 0.45, t) : 0); a('O', sl ? mjuk(0.4, 1, t) : 0); a('D', sl ? mjuk(0.35, 0.9, t) : 0); a('H', ik ? 1.05 * mjuk(0, 0.35, t) : ur ? 0.75 * K + 0.25 * mjuk(0.5, 1, t) : 0.25 * mjuk(0.4, 1, t)); a('P', ik ? mjuk(0.2, 0.9, t) : 0); a('R', ik ? mjuk(0.5, 1, t) : 0); a('U', ur ? mjuk(0.35, 1, t) : 0); a('K', K)
    GI.brjosk = min(1, max(0, c.C * (1 - 0.72 * c.P))); GI.bolga = min(1, sl ? 0.35 * c.H : ur ? c.K * 0.95 + 0.05 * c.U : c.H * 0.92); GI.bein = min(1, max(c.R, c.U * 0.8, 0.5 * c.O + 0.3 * c.D))
    nedri.current!.position.x = -2 * TH * 0.94 * (1 - c.C) - 0.12 * c.P; E.himna.emissive.set('#ff3a2a'); E.himna.emissiveIntensity = 0.05 + 0.22 * GI.bolga * (0.8 + 0.2 * sin(c.n * 3)); E.pan.emissiveIntensity = 0.12
    // Fingurnir skekkjast í átt að litla fingri þegar iktsýkin hefur skemmt hnúaliðina.
    for (let i = 1; i < 5; i++) { const h = hond.current[i]; if (h) um(h, J.fingur[i][0], qq.setFromAxisAngle(Zz, -0.42 * (ik ? c.R : 0) * (1 - 0.1 * i))) }
  })
  const qq = useMemo(() => new THREE.Quaternion(), []), geoK = useMemo(() => new THREE.SphereGeometry(1, 14, 10), []), nal = useMemo(() => { const g = new THREE.CylinderGeometry(0.16, 0.16, 2, 5); return g }, []), kubb = useMemo(() => new THREE.IcosahedronGeometry(1, 1), [])
  const Bl: P3[] = [[-0.62, -0.42, 0.13], [-0.74, 0.3, 0.1], [0.62, -0.35, 0.11], [0.58, 0.42, 0.13]]
  const i1 = (u: number) => hv(1.12, -TH - 0.02, u), i2 = (u: number) => hv(-TH - 0.02, SK, u)
  const cH = (d: number, k: number) => haus(d + tykkt(min(1.15, haus(max(0, d + TH))), k, 0)), yfirH = (d: number, k: number) => beinH(d, k) + max(0, cH(d, k) - haus(d)) * mjuk(1.08, 0.72, d), cS = (d: number, k: number) => skal(d + tykkt(skal(max(0, d)), k, 1.4))
  const f5 = (i: number) => (i ? [`p${i + 1}`, `q${i + 1}`, `d${i + 1}`] : ['p1', 'd1'])
  return <group>
    <group position={simi ? [-1.0, -0.95, 0] : [-0.6, 0.05, 0]} rotation={[0.12, -0.25, 0]} scale={simi ? 0.92 : 1.16}><group rotation={[0, 0, -Math.PI / 2]}>
      <group position={[-B, 0, 0]} scale={[-1, 1, 1]}>
        <Lag x0={2.3} x1={0} n={110} inn={() => 0} ut={(u, k) => beinH(hv(2.3, 0, u), k) - 0.012} efni={E.bein} lykill={lyk} />
        <Lag x0={2.3} x1={0} n={110} inn={(u, k) => { const d = hv(2.3, 0, u); return max(0, min(beinH(d, k) - 0.02, d < 1 ? haus(d - 0.045 - 0.16 * s.current.D * mjuk(1, 0.5, d)) : haus(d) - 0.07)) }} ut={(u, k) => beinH(hv(2.3, 0, u), k)} efni={E.hor} lykill={lyk} />
        <Lag x0={1.12} x1={-TH - 0.02} n={120} m={90} inn={(u, k) => beinH(i1(u), k)} ut={(u, k) => { const d = i1(u); return yfirH(d, k) }} efni={E.brj} lykill={lyk} />
        <Lag x0={1.12} x1={-TH - 0.02} n={120} m={60} inn={(u, k) => { const d = i1(u); return yfirH(d, k) - (s.current.P < 0.02 ? 0.03 : 0) }} ut={(u, k) => { const d = i1(u), a = yfirH(d, k); if (s.current.P < 0.02) return a - 0.03; const b = haus(d + TH + 0.02) + 0.05; return a + max(0, b - a) * mjuk(rp() - 0.02, rp() + 0.1, b) }} efni={E.pan} lykill={lyk} />
      </group>
      <group ref={nedri}><group position={[B - SK, 0, 0]}>
        <Lag x0={0} x1={2.1} n={110} inn={(u) => skal(hv(0, 2.1, u))} ut={(u, k) => max(skal(hv(0, 2.1, u)), beinS(hv(0, 2.1, u), k) - 0.012)} efni={E.bein} lykill={lyk} />
        <Lag x0={0} x1={0.75} n={80} inn={(u) => skal(hv(0, 0.75, u))} ut={(u, k) => { const d = hv(0, 0.75, u); return min(beinS(d, k), max(skal(d), skal(d - 0.045 - 0.16 * s.current.D))) }} efni={E.hor} lykill={lyk} />
        <Lag x0={-TH - 0.02} x1={SK} n={90} m={90} inn={(u, k) => cS(i2(u), k)} ut={(u, k) => { const d = i2(u); return max(cS(d, k), d < 0 ? 1.0 * mjuk(-TH - 0.02, -0.12, d) + (1 - mjuk(-TH - 0.02, -0.12, d)) * cS(d, k) : skal(d)) }} efni={E.brj} lykill={lyk} />
      </group></group>
      <Lag x0={-1.5} x1={1.5} n={110} m={80} inn={(u, k) => { const x = hv(-1.5, 1.5, u); return poki(x, k) - himna(x, k) }} ut={(u, k) => poki(hv(-1.5, 1.5, u), k)} efni={E.himna} lykill={lykH} /><Lag x0={-1.75} x1={1.75} n={70} inn={(u, k) => poki(max(-1.5, min(1.5, hv(-1.75, 1.75, u))), k)} ut={(u, k) => poki(max(-1.5, min(1.5, hv(-1.75, 1.75, u))), k) + 0.09} efni={E.hylki} lykill={lykH} />
      <Eintok n={16} geo={geoK} efni={E.aed} f={(i, o) => { const c = s.current, x = -1.2 + 2.4 * slembi(i, 1), k = i % 2 ? 0 : 1; o.position.set(...iPipu(x, BOGI(k), poki(x, k) - himna(x, k) * (0.25 + 0.4 * slembi(i, 2)))); o.position.z += 0.012; o.scale.set(0.022 + 0.05 * c.H, 0.016 + 0.018 * c.H, 0.02) }} />
      {/* Blöðrur undir liðfletinum og lausir bitar í slitgigt */}
      <Eintok n={4} geo={geoK} efni={E.blada} f={(i, o) => { const v = s.current.D * (GI.gerd === 'slit' ? 1 : 0); if (v < 0.05) return false; const [x, y, r] = Bl[i]; o.position.set(x + (x > 0 ? nedri.current!.position.x + 0.12 : -0.1), y, 0); o.scale.set(r * v, r * 1.1 * v, 0.05) }} />
      <Eintok n={12} geo={kubb} efni={E.biti} f={(i, o, t) => { const v = mjuk(0.2 + 0.6 * slembi(i, 1), 0.5 + 0.6 * slembi(i, 1), s.current.T + 0.6 * s.current.O); if (v < 0.03) return false; const h = i % 2 ? 1 : -1; o.position.set(-0.35 + 0.5 * slembi(i, 2) + 0.03 * sin(t + i), h * (1.12 + 0.2 * slembi(i, 3)), 0.03); o.rotation.set(i, t * 0.2 + i, i * 2); o.scale.set(0.055 * v, 0.03 * v, 0.045 * v) }} />
      {/* Ónæmisfrumur í liðhimnunni í iktsýki */}
      <Eintok n={120} geo={geoK} efni={E.eitil} f={(i, o, t) => { const c = s.current; if (GI.gerd !== 'ikt' || slembi(i, 9) > c.H) return false; const x = -1.15 + 2.3 * slembi(i, 1), k = i % 2 ? 0 : 1, w = 0.12 + 0.76 * slembi(i, 2); if (i % 5 === 0 && c.P > 0.15) { const r = rp() + 0.1 + (1.08 - rp()) * slembi(i, 4), h = k ? -1 : 1, d = 1 - sqrt(max(0, 1 - (r / 1.15) ** 2)); o.position.set(-B - d + TH * 0.6 + 0.02 * sin(t + i), h * r, 0.02) } else { o.position.set(...iPipu(x, BOGI(k), poki(x, k) - himna(x, k) * w)); o.position.z += 0.02 } o.scale.setScalar(0.034) }} />
      {/* Kristallar í liðvökvanum og daufkyrningar sem reyna að gleypa þá */}
      <Eintok n={90} geo={nal} efni={E.krist} f={(i, o, t) => { if (GI.gerd !== 'urat' || slembi(i, 1) > 0.25 + 0.75 * max(s.current.K, s.current.U)) return false; const h = i % 2 ? 1 : -1, r = 1.06 + 0.3 * slembi(i, 2); o.position.set(-0.62 + 0.75 * slembi(i, 3), h * r + 0.015 * sin(t * 1.3 + i), 0.03 + 0.03 * slembi(i, 4)); o.rotation.set(slembi(i, 5) * 3, 0, slembi(i, 6) * 6.3 + t * 0.1); o.scale.set(0.03, 0.062, 0.03) }} />
      <Eintok n={54} geo={geoK} efni={E.dauf} f={(i, o, t) => { const K = s.current.K; if (GI.gerd !== 'urat' || K < 0.03) return false; const v = mjuk(slembi(i, 1) * 0.7, slembi(i, 1) * 0.7 + 0.3, K); if (v < 0.02) return false; const h = i % 2 ? 1 : -1, x = -0.65 + 0.8 * slembi(i, 2), k = h > 0 ? 0 : 1, r0 = poki(x, k), r1 = 1.05 + 0.3 * slembi(i, 3); o.position.set(x + 0.02 * sin(t * 2 + i), h * (r0 + (r1 - r0) * v), 0.05); o.scale.setScalar(0.042 * (0.5 + 0.5 * v)) }} />
      <Eintok n={90} geo={kubb} efni={E.krit} f={(i, o) => { const U = s.current.U; if (U < 0.03) return false; const a = slembi(i, 1) * 6.28, r = sqrt(slembi(i, 2)), v = mjuk(r * 0.6, r * 0.6 + 0.4, U); if (v < 0.02) return false; o.position.set(-B - 1.0 + 0.36 * r * sin(a), 1.12 + 0.3 * r * Math.cos(a) - 0.05, 0.02 - 0.2 * slembi(i, 3)); o.rotation.set(i, i * 2, 0); o.scale.setScalar((0.05 + 0.05 * slembi(i, 4)) * v) }} />
      <Eintok n={26} geo={geoK} efni={E.vokvi} f={(i, o, t) => { const h = i % 2 ? 1 : -1; o.position.set(-0.55 + 0.7 * slembi(i, 1) + 0.02 * sin(t + i), h * (1.08 + (0.18 + 0.1 * s.current.K) * slembi(i, 2)), 0.02); o.scale.setScalar(0.017) }} />
    </group>
      <Merki position={[-0.55, B - 0.05, 0.1]} texti="Brjósk" flokkur="lina" hlid={-150} /><Merki position={[1.42, 0.25, 0.1]} texti="Liðhimna" flokkur="lina" hlid={simi ? 0 : 40} breyta={(e) => { e.style.opacity = innerWidth > 760 ? '1' : '0' }} /><Merki position={[0, 1.6, 0.1]} texti="Bein" />
      <Merki position={[1.0, 1.15, 0.1]} texti="Þvagsýrugigtarhnútur" flokkur="lina" hlid={simi ? 1 : 60} breyta={(e) => { e.style.opacity = s.current.U > 0.5 ? '1' : '0' }} /><Merki position={[-1.2, 1.0, 0.1]} texti="Beinnabbi" flokkur="lina" hlid={-50} breyta={(e) => { e.style.opacity = s.current.O > 0.5 ? '1' : '0' }} /><Merki position={[-0.85, 0.42, 0.1]} texti="Pannus" flokkur="lina" hlid={-90} breyta={(e) => { e.style.opacity = s.current.P > 0.5 ? '1' : '0' }} />
    </group>
    {/* Höndin og fóturinn sýna hvar sjúkdómurinn kemur helst fram */}
    <group position={simi ? [2.55, -0.15, 0] : [2.35, 1.05, 0]} rotation={[0.35, 0.1, 0]} scale={simi ? 1.05 : 1.55}><group position={[-2.65, 2.72, -1.45]}>
      {['stortrapisa', 'litlatrapisa', 'kollur', 'krokur', 'batur', 'mani', 'thristrendingur', 'baun', 'm1', 'm2', 'm3', 'm4', 'm5'].map((n) => <mesh key={n} geometry={A[n].geometry} material={E.hb} raycast={() => null} />)}
      {[0, 1, 2, 3, 4].map((i) => <group key={i} ref={(e) => { hond.current[i] = e }}>{f5(i).map((n) => <mesh key={n} geometry={A[n].geometry} material={E.hb} raycast={() => null} />)}{staðir.filter((x) => x.f === i).map((x, j) => <Ljos efni={E.ljos} kast={() => s.current.K} key={j} p={x.p} r={x.r} g={x.g} />)}</group>)}{staðir.filter((x) => x.f === null).map((x, j) => <Ljos efni={E.ljos} kast={() => s.current.K} key={j} p={x.p} r={x.r} g={x.g} />)}
    </group></group>
    <group position={simi ? [2.5, -1.95, 0] : [2.35, -1.35, 0]} rotation={[1.05, -0.35, 0]} scale={simi ? 0.95 : 1.5}><group position={[0, -0.25, -0.15]}>
      {Object.keys(F).filter((n) => F[n].isMesh && n !== 'skoflungur' && n !== 'dalkur').map((n) => <mesh key={n} geometry={F[n].geometry} material={E.hb} raycast={() => null} />)}<Ljos efni={E.ljos} kast={() => s.current.K} p={taer.mtp} r={0.13} g={{ urat: [0, 1] }} /><Ljos efni={E.ljos} kast={() => s.current.K} p={taer.tmt} r={0.1} g={{ slit: [0.35, 0.8] }} />
    </group></group>
  </group>
}
