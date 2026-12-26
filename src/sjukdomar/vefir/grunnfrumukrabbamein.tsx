import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { grein, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Gluggi } from './sameiginlegt/gluggi'
import { Jardlag } from './sameiginlegt/jardlag'

/** uv: útfjólublátt ljós. pt: hemillinn PTCH1. su: grunn hreiður. no: hnútur. ul: sár. sk: skurður. mo: lög í Mohs. im: ónæmisfrumur. pd: rautt ljós. vi: vismódegíb. */
const NULL = { uv: 0.12, pt: 0, su: 0, no: 0, ul: 0, sk: 0, mo: 0, im: 0, pd: 0, vi: 0 }
const STIG = [
  { ...NULL, pt: 1, merki: 'Ein röð af grunnfrumum', nar: 'Hemillinn virkar' },
  { ...NULL, uv: 1, pt: 0.35, su: 0.08, merki: 'Ljósið nær niður í grunnfrumur', nar: 'Hemillinn skemmist' },
  { ...NULL, su: 1, merki: 'Grunn hreiður', nar: 'Alltaf kveikt á vexti' },
  { ...NULL, su: 0.7, no: 0.72, merki: 'Hnútur í leðurhúðinni', nar: 'Alltaf kveikt á vexti' },
  { ...NULL, su: 0.7, no: 1, ul: 1, merki: 'Sár sem grær ekki', nar: 'Alltaf kveikt á vexti' },
  { ...NULL, uv: 0, pt: 1, sk: 1, merki: 'Meinið og brún í kring farin', nar: 'Heilbrigð fruma í brúninni' },
  { ...NULL, uv: 0, pt: 1, sk: 1, mo: 1, merki: 'Þriðja lagið er hreint', nar: 'Heilbrigð fruma í brúninni' },
  { ...NULL, uv: 0, su: 0.22, im: 1, merki: 'Ónæmisfrumur ráðast á hreiðrin', nar: 'Alltaf kveikt á vexti' },
  { ...NULL, uv: 0, su: 0.3, pd: 1, merki: 'Rauða ljósið virkjar efnið', nar: 'Alltaf kveikt á vexti' },
  { ...NULL, uv: 0, su: 0.3, no: 0.42, ul: 0.25, vi: 1, merki: 'Hnúturinn minnkar', nar: 'Lyfið situr á SMO' },
]
type Hreidur = { x: number; y: number; r: number; t: number; no: boolean }
const ZM = -0.55, Y0 = 1.3, RM = 1.2, XB = 3.25, AEDUR = -1.62
const bylgja = (x: number) => 0.92 - 0.075 * Math.cos(x * 5.2)
const hreidur = (no: boolean, l: number[][]): Hreidur[] => l.map(([x, y, r, t]) => ({ x, y, r, t, no }))
/** Grunn hreiður hanga neðan í þekjunni, hin mynda hnútinn og ná loks niður að beini. */
const HR = [
  ...hreidur(false, [[-1.55, 0.74, 0.17, 0.35], [-1.05, 0.72, 0.21, 0.2], [-0.5, 0.7, 0.23, 0.05], [0.08, 0.68, 0.25, 0], [0.62, 0.7, 0.22, 0.1], [1.12, 0.72, 0.2, 0.25], [1.6, 0.74, 0.16, 0.4]]),
  ...hreidur(true, [[0.02, 0.42, 0.52, 0], [-0.62, 0.32, 0.42, 0.08], [0.68, 0.34, 0.44, 0.12], [-0.3, -0.22, 0.46, 0.25], [0.44, -0.26, 0.5, 0.3], [-0.92, -0.2, 0.28, 0.42], [1.08, -0.2, 0.3, 0.45], [0.06, -0.78, 0.36, 0.55], [-0.6, -0.8, 0.22, 0.74], [0.74, -0.86, 0.24, 0.76], [-0.16, -1.24, 0.21, 0.8], [0.42, -1.32, 0.2, 0.82], [0.14, -1.68, 0.17, 0.85], [-0.4, -1.62, 0.13, 0.86], [0.22, -2.1, 0.2, 0.88], [-0.1, -2.38, 0.17, 0.89]]),
]
/** Frumur í hreiðrunum. Ysta röðin stendur þétt og snýr út, hinar liggja óreglulega. */
const FRUMUR: { j: number; dx: number; dy: number; h: number; ytst: boolean }[] = []
HR.forEach((q, j) => {
  const inni = (x: number, y: number, fra: number, d: number) => HR.some((p, k) => (fra ? k < j : k !== j) && p.no === q.no && Math.hypot(p.x - q.x - x, p.y - q.y - y) < p.r - d), n = Math.round((q.r * 6.283) / 0.082)
  for (let i = 0; i < n; i++) { const h = (i / n) * 6.283, d = q.r - 0.05, x = Math.cos(h) * d, y = Math.sin(h) * d; if (!inni(x, y, 0, 0.02)) FRUMUR.push({ j, dx: x, dy: y, h, ytst: true }) }
  const mid: [number, number][] = []
  for (let i = 0; i < 260; i++) { const f = i + j * 300, h = slembi(f, 1) * 6.283, d = Math.sqrt(slembi(f, 2)) * (q.r - 0.13), x = Math.cos(h) * d, y = Math.sin(h) * d; if (d > 0 && mid.every((p) => Math.hypot(p[0] - x, p[1] - y) > 0.088) && !inni(x, y, 1, 0.04)) { mid.push([x, y]); FRUMUR.push({ j, dx: x, dy: y, h: slembi(f, 3) * 6.283, ytst: false }) } }
})
const LIT = ['#5a48a0', '#6a56b0', '#4c3c8c', '#7862b8'].map((c) => new THREE.Color(c)), NB = 88, LOG = 4
/** Bletturinn á yfirborðinu. q er staðsetning þar sem 1 er jaðar hnútsins. */
const BLETTUR = (q: string) => /* glsl */ `vec2 q=${q};float r=length(q)*(1.+.22*(vs(vec3(q*2.2,3.))-.5));vec3 c=diffuseColor.rgb;
c=mix(c,vec3(.52,.09,.07)*(.75+.5*vs(vec3(q*5.,2.))),kF*smoothstep(1.5,1.2,r)*.85);
c=mix(c,vec3(.86,.58,.54),kN*smoothstep(1.02,.8,r)*.8);
float a=abs(vs(vec3(q*2.3,1.))-.5),b=abs(vs(vec3(q*4.4+3.,5.))-.5);float v=max(smoothstep(.034,.008,a),.75*smoothstep(.036,.008,b));
c=mix(c,vec3(.42,.01,.03),v*kN*smoothstep(1.08,.88,r)*smoothstep(.12,.4,r)*.9);
c=mix(c,vec3(.34,.13,.06),kU*smoothstep(.62,.5,r)*(.5+.5*vs(vec3(q*9.,7.))));c=mix(c,vec3(.4,.03,.04)*(.7+.6*vs(vec3(q*7.,1.))),kU*smoothstep(.46,.34,r));
diffuseColor.rgb=c;`

/** Húðin skorin að framan með krabbameinshreiðrum, Hedgehog-boðleiðin stækkuð og bletturinn séður ofan frá. */
export function Grunnfrumumein({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), virk = stig || s
  const UV = useMjukt(a.uv, 1), PT = useMjukt(a.pt, 0.8), hr = a.sk || n === 0 ? 3 : 0.55, SU = useMjukt(a.su, hr), NO = useMjukt(a.no, hr), UL = useMjukt(a.ul, 0.6), SK = useMjukt(a.sk, 0.8), MO = useMjukt(a.mo, 0.8), IM = useMjukt(a.im, 0.8), PD = useMjukt(a.pd, 0.9), VI = useMjukt(a.vi, 0.8)
  const { e: hud, u } = useBodefni({ a: '#d8a088', b: '#b87862', tid: 4, hryf: 0.015, gljai: 0.35, tvihlida: true }, 'grunnblettur', BLETTUR('vec2(vO.x,vO.z-kZ)/kR') + 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.07,.07),kS*smoothstep(1.24,1.12,length(vec2(vO.x/1.35,(vO.z-kZ)/1.15))));', { kZ: ZM, kR: RM, kF: 0, kN: 0, kU: 0, kS: 0 })
  const { e: ofan, u: uo } = useBodefni({ a: '#d8a088', b: '#b87862', tid: 5, hryf: 0.02, gljai: 0.35 }, 'grunnofan', BLETTUR('vO.xy/.36') + 'float w=abs(vO.y+.02*sin(vO.x*9.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.08,.08),kS*smoothstep(.035,.012,w)*smoothstep(.62,.55,abs(vO.x)));', { kF: 0, kN: 0, kU: 0, kS: 0 })
  const ledur = useVef({ a: '#b4646a', b: '#7e3c48', tid: 2.2, hryf: 0.04, gljai: 0.2, tvihlida: true }), fita = useVef({ a: '#c89a4a', b: '#94682a', tid: 4, hryf: 0.06, gljai: 0.35, tvihlida: true }), bein = useVef({ a: '#c0b08c', b: '#94835e', tid: 3, hryf: 0.03, gljai: 0.3, tvihlida: true }), aed = useVef({ a: '#c8323a', b: '#8a1c26', tid: 4, hryf: 0.02, gljai: 0.6 }), kjarni = useVef({ a: '#6a4a96', b: '#46306c', tid: 4, hryf: 0.03, gljai: 0.5 })
  const M = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.35, ...x })
    return { hyrni: m('#c07e6c'), hk: m('#7c4a6c'), grunn: m('#8a62a0'), rifa: m('#d8b0ac', { roughness: 0.8, clearcoat: 0 }), hreidur: m('#8474bc'), mein: m('#ffffff'), har: m('#4a3020'), slida: m('#a8606c'), haus: m('#a88a4e'), hali: m('#75603a'), ptch: m('#3fae8c'), smo: m('#e08a3a'), lyf: m('#58b4ff'), rammi: m('#8a96a8', { metalness: 0.3 }), geisli: new THREE.MeshBasicMaterial({ color: '#a02014', transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }), sneid: m('#c08a7c') }
  }, [])
  const G = useMemo(() => {
    const ae: P3[][] = [[[-XB, AEDUR, 0.03], [-1.6, AEDUR - 0.08, 0.05], [0, AEDUR - 0.34, 0.03], [1.6, AEDUR - 0.06, 0.05], [XB, AEDUR + 0.05, 0.03]], [[-1.7, AEDUR - 0.08, 0.05], [-1.75, -0.9, 0.06], [-1.5, -0.2, 0.05], [-1.62, 0.55, 0.04]], [[1.7, AEDUR - 0.06, 0.05], [1.62, -0.8, 0.06], [1.72, -0.1, 0.05], [1.52, 0.5, 0.04]]]
    return { flotur: new THREE.PlaneGeometry(1.96, 1.04, 90, 48), kula: new THREE.SphereGeometry(1, 20, 14), aedar: ae.map((p, i) => grein(p, i ? 0.05 : 0.09, i ? 0.02 : 0.09)), har: grein([[-2.55, -1.05, 0.02], [-2.45, 0, 0.05], [-2.3, 1.25, 0.05], [-2.12, 2.05, 0.1]], 0.045, 0.02), slida: grein([[-2.56, -1.12, 0], [-2.45, 0, 0], [-2.31, 1.15, 0]], 0.15, 0.1), prot: new THREE.CapsuleGeometry(0.052, 0.3, 8, 14), keila: new THREE.CylinderGeometry(0.5, 1.9, 1.9, 48, 1, true), lyf: new THREE.DodecahedronGeometry(1, 0) }
  }, [])
  const hvolf = (x: number, z: number) => Math.exp(-((Math.hypot(x, z - ZM) / RM) ** 4) * 0.9)
  const skal = (x: number, z: number) => Math.max(0, 1 - (x / 1.62) ** 2 - ((z - ZM) / 1.3) ** 2) ** 0.5
  const yfir = (x: number, z: number) => Y0 + 0.5 * NO.current * hvolf(x, z) + 0.05 * SU.current * mjuk(1.9, 1.6, Math.hypot(x, z - ZM)) - 0.62 * UL.current * Math.exp(-((Math.hypot(x, z - ZM * 0.5) / 0.5) ** 4)) - 2.35 * SK.current * skal(x, z) + 0.012 * Math.sin(x * 11 + z * 5)
  // Sárið og skurðurinn ná í gegnum þekjuna, þess vegna er neðri brúnin aldrei ofar en yfirborðið.
  const nedri = (x: number) => Math.min(yfir(x, 0) - 0.03, bylgja(x) + 0.62 * NO.current * hvolf(x, 0))
  const l = () => NO.current + SU.current * 3 + UL.current * 7 + SK.current * 17
  useFrame(() => {
    for (const q of [u, uo]) { q.kF.value = SU.current * (1 - 0.7 * NO.current) * (1 - SK.current); q.kN.value = mjuk(0.1, 0.6, NO.current); q.kU.value = UL.current; q.kS.value = SK.current }
    const P = G.flotur.attributes.position; for (let i = 0; i < P.count; i++) { const r = Math.hypot(P.getX(i), P.getY(i)) / 0.36; P.setZ(i, 0.13 * NO.current * Math.exp(-(r ** 4) * 0.9) - 0.15 * UL.current * Math.exp(-((r / 0.45) ** 4))) } P.needsUpdate = true; G.flotur.computeVertexNormals()
  })
  const vx = (j: number) => { const q = HR[j], g = q.no ? NO.current : SU.current; return g < 0.02 ? 0 : mjuk(q.t - 0.02, q.t + 0.22, g * (q.no ? 1.12 : 1.05)) }
  /** Hreiðrin lyftast með hnútnum svo þau haldist undir þekjunni. */
  const hy = (j: number) => HR[j].y + 0.55 * NO.current * hvolf(HR[j].x, 0) * mjuk(-0.9, 0.6, HR[j].y)
  const opid = (x: number, y: number) => y > yfir(x, 0) - 0.05
  const IP: P3 = sima ? [-0.88, -2.3, 0] : [3.98, 0.95, 0], IK = sima ? 0.92 : 1.2, TP: P3 = sima ? [1.02, -2.22, 0] : [3.98, -1.95, 0], TK = sima ? 0.8 : 1.15
  const blot = (q: number) => Math.min(1, q * 9, (1 - q) * 9), sneidY = () => lerp(0.4, 2.2, MO.current)
  return <group>
    <group position={sima ? [0.05, 0.95, 0] : [-0.85, 0.05, 0]} rotation={[0.3, sima ? 0 : -0.1, 0]} scale={sima ? 0.62 : 0.94}>
      <Jardlag x0={-XB} x1={XB} dypt={2.7} n={150} m={44} topp={yfir} botn={nedri} efni={hud} lykill={l} />
      <Jardlag x0={-XB} x1={XB} dypt={2.7} n={150} m={30} topp={(x, z) => Math.min(nedri(x), yfir(x, z) - 0.03)} botn={() => -1.95} efni={ledur} lykill={l} />
      <Jardlag x0={-XB} x1={XB} dypt={2.7} n={60} m={4} topp={() => -1.95} botn={() => -2.4} efni={fita} lykill={() => 1} /><Jardlag x0={-XB} x1={XB} dypt={2.7} n={60} m={4} topp={() => -2.4} botn={() => -2.95} efni={bein} lykill={() => 1} />
      {G.aedar.map((g, i) => <mesh key={i} geometry={g} material={aed} raycast={() => null} />)}
      <mesh geometry={G.slida} material={M.slida} raycast={() => null} /><mesh geometry={G.har} material={M.har} raycast={() => null} />
      {/* Hyrnisfrumur í þekjunni, kjarnar þeirra og grunnfrumurnar í neðstu röðinni */}
      {[M.hyrni, M.hk].map((e, k) => <Eintok key={k} n={NB * LOG} geo={G.kula} efni={e} f={(i, o) => {
        const r = i % LOG, f = r / (LOG - 1), x = -XB + 0.05 + ((i - r) / LOG / NB) * XB * 2 + (r % 2) * 0.037, b = nedri(x), h = yfir(x, 0) - b
        if (h < 0.09 || (h < 0.24 && r % 2) || (k && r === LOG - 1)) return false
        o.position.set(x, b + 0.1 + ((h - 0.1) * (r + 0.5)) / LOG, k ? 0.055 : 0.01); if (k) o.scale.set(0.018, 0.013, 0.012); else o.scale.set(lerp(0.036, 0.05, f), lerp(0.036, 0.018, f), 0.05)
      }} />)}
      <Eintok n={NB} geo={G.kula} efni={M.grunn} f={(i, o, t) => { const x = -XB + 0.05 + (i / NB) * XB * 2, b = nedri(x); if (yfir(x, 0) - b < 0.09) return false; o.position.set(x, b + 0.055 + 0.004 * Math.sin(t * 2 + i), 0.03); o.scale.set(0.03, 0.055, 0.045) }} />
      {/* Hreiðrin: rifan í kring, vefurinn og frumurnar */}
      <Eintok n={HR.length} geo={G.kula} efni={M.rifa} f={(i, o) => { const k = vx(i); if (k < 0.03 || opid(HR[i].x, hy(i))) return false; o.position.set(HR[i].x, hy(i), 0); o.scale.set((HR[i].r + 0.035) * k, (HR[i].r + 0.035) * k, 0.02) }} />
      <Eintok n={HR.length} geo={G.kula} efni={M.hreidur} f={(i, o) => { const k = vx(i); if (k < 0.03 || opid(HR[i].x, hy(i))) return false; o.position.set(HR[i].x, hy(i), 0.012); o.scale.set(HR[i].r * k, HR[i].r * k, 0.045) }} />
      <Eintok n={FRUMUR.length} geo={G.kula} efni={M.mein} lita={(i, c) => { c.copy(LIT[i % 4]) }} f={(i, o, t) => {
        const c = FRUMUR[i], k = vx(c.j); if (k < 0.05) return false
        const x = HR[c.j].x + c.dx * k, y = hy(c.j) + c.dy * k; if (opid(x, y)) return false
        const p = 1 + 0.05 * Math.sin(t * 1.6 + i); o.position.set(x, y, 0.055 + 0.01 * slembi(i, 4)); o.rotation.z = c.h
        if (c.ytst) o.scale.set(0.05 * k * p, 0.029 * k, 0.034); else o.scale.set(0.042 * k * p, 0.034 * k * p, 0.034)
      }} />
      <Agnir n={30} litur="#b48aff" ljos={1.4} f={(i, t, o) => { if (slembi(i, 8) > UV.current) return false; const v = (slembi(i, 9) + t * 0.45) % 1, x = -2.9 + 5.8 * slembi(i, 10); o.position.set(x + (1 - v) * 0.8, lerp(3, 0.98, v), 0.12); o.rotation.z = -0.38; o.scale.setScalar(0.75 * Math.min(1, v * 6, (1 - v) * 6)) }}><capsuleGeometry args={[0.026, 0.42, 6, 10]} /></Agnir>
      {/* Lögin í Mohs-aðgerð: æxlisfrumur í þeim fyrstu tveimur, það þriðja er hreint */}
      <Eintok n={3} geo={G.kula} efni={M.sneid} f={(k, o) => { if (MO.current < 0.05) return false; o.position.set(-1.35 + k * 1.35, sneidY(), 0.3); o.rotation.x = 0.35; o.scale.set(0.56 - 0.05 * k, 0.4, 0.05).multiplyScalar(MO.current) }} />
      <Eintok n={33} geo={G.kula} efni={M.hreidur} f={(i, o) => { if (MO.current < 0.05) return false; const k = i < 26 ? 0 : 1, j = k ? i - 26 : i, h = j * 2.4, d = 0.055 * Math.sqrt(j); o.position.set(-1.35 + k * 1.53 + Math.cos(h) * d, sneidY() - k * 0.1 + Math.sin(h) * d * 0.75, 0.37); o.scale.setScalar(0.042 * MO.current) }} />
      <Agnir n={46} litur="#a8d0e8" ljos={0.2} f={(i, t, o) => { const k = mjuk(slembi(i, 12) * 0.6, slembi(i, 12) * 0.6 + 0.4, IM.current); if (k < 0.03) return false; const h = HR[i % 7], w = slembi(i, 13) * 6.283 + 0.25 * Math.sin(t * 0.8 + i), d = 0.3 + 0.12 * slembi(i, 14); o.position.set(h.x + Math.cos(w) * d, lerp(-1.3, h.y - 0.02 + Math.min(0.12, Math.sin(w) * d), k), 0.13); o.scale.setScalar(0.062) }}><icosahedronGeometry args={[1, 2]} /></Agnir>
      <Eintok n={1} geo={G.keila} efni={M.geisli} f={(_, o) => { if (PD.current < 0.03) return false; o.position.set(0, 2.25, -0.3); o.scale.set(1, 1, 0.7) }} />
      <Agnir n={60} litur="#ff7a3a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 15) > PD.current) return false; const h = HR[i % 7], v = (slembi(i, 16) + t * 0.6) % 1, w = slembi(i, 17) * 6.283; o.position.set(h.x + Math.cos(w) * 0.26 * v, h.y + Math.sin(w) * 0.22 * v, 0.13); o.scale.setScalar(0.03 * blot(v)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Merki position={[0, a.mo || a.pd ? 3 : 2.55, 0.1]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!sima && <><Merki position={[-2.75, 1.12, 0.1]} texti="Húðþekja" flokkur="daufur" /><Merki position={[-2.55, -0.7, 0.1]} texti="Leðurhúð" flokkur="daufur" /><Merki position={[-2.6, -2.17, 0.1]} texti="Fita" flokkur="daufur" /><Merki position={[-2.6, -2.7, 0.1]} texti="Bein" flokkur="daufur" /></>}
    </group>
    <Gluggi p={IP} k={IK} sima={sima} botn="#3a2a40">
      {/* Frumuhimnan með PTCH1 og SMO, og kjarninn fyrir neðan */}
      {[0, 1].map((r) => <Eintok key={r} n={31} geo={G.kula} efni={M.haus} f={(i, o, t) => { const x = -0.9 + i * 0.06, y = 0.44 + (r ? 0.075 : -0.075) + 0.012 * Math.sin(x * 4 + t * 0.8); if (Math.hypot(x, y) > 0.93) return false; o.position.set(x, y, 0.03); o.scale.set(0.032, 0.032, 0.05) }} />)}
      <Eintok n={62} geo={G.kula} efni={M.hali} f={(i, o, t) => { const x = -0.9 + (i >> 1) * 0.06, y = 0.44 + (i % 2 ? 0.034 : -0.034) + 0.012 * Math.sin(x * 4 + t * 0.8); if (Math.hypot(x, y) > 0.9) return false; o.position.set(x, y, 0.01); o.scale.set(0.013, 0.034, 0.03) }} />
      <mesh material={kjarni} position={[0.05, -0.5, 0]} scale={[0.5, 0.3, 0.16]} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></mesh>
      <Eintok n={12} geo={G.prot} efni={M.ptch} f={(i, o) => { const b = 1 - PT.current, k = Math.floor(i / 3), r = i % 3; o.position.set(-0.52 + k * 0.095 + b * 0.12 * (k - 1.5) * (0.5 + slembi(i, 18)), 0.44 + 0.03 * (k % 2) + (r - 1) * (0.02 + 0.13 * b) - 0.05 * b * k, 0.09); o.rotation.z = b * (slembi(i, 19) - 0.5) * 2.6; o.scale.set(1, r === 1 ? 1 : lerp(1, 0.4, b), 1).multiplyScalar(lerp(1, 0.62, b)) }} />
      <Eintok n={7} geo={G.prot} efni={M.smo} f={(i, o, t) => { const k = 1 - Math.max(PT.current, VI.current), h = (i / 7) * 6.283; o.position.set(0.42 + Math.cos(h) * (0.1 + 0.03 * k), 0.44 + 0.014 * k * Math.sin(t * 5 + i), 0.08 + Math.sin(h) * 0.06); o.rotation.z = 0.14 * Math.cos(h); o.scale.setScalar(1.05) }} />
      <Agnir n={14} litur="#3fd8a8" ljos={0.4} f={(i, t, o) => { if (slembi(i, 20) > PT.current) return false; const v = (i / 14 + t * 0.3) % 1; o.position.set(lerp(-0.2, 0.26, v), 0.24 + 0.08 * Math.sin(v * 3.14), 0.2); o.scale.setScalar(0.025 * blot(v)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Agnir n={34} litur="#ffd24a" ljos={0.45} f={(i, t, o) => { if (slembi(i, 21) > 1 - Math.max(PT.current, VI.current)) return false; const v = (slembi(i, 22) + t * 0.28) % 1; o.position.set(lerp(0.42, 0.05 + 0.5 * (slembi(i, 23) - 0.5), v), lerp(0.22, -0.48, v), 0.2); o.scale.setScalar(0.03 * blot(v)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Eintok n={1} geo={G.lyf} efni={M.lyf} f={(_, o, t) => { if (VI.current < 0.03) return false; o.position.set(0.42, lerp(0.85, 0.6, VI.current), 0.17); o.rotation.set(t * 0.3, t * 0.4, 0); o.scale.setScalar(0.085 * VI.current) }} />
      <Agnir n={12} litur="#b48aff" ljos={1.2} f={(i, t, o) => { if (slembi(i, 24) > mjuk(0.4, 1, UV.current)) return false; const v = (slembi(i, 25) + t * 0.5) % 1; o.position.set(-0.5 + slembi(i, 26) + (1 - v) * 0.2, lerp(0.78, -0.4, v), 0.24); if (Math.hypot(o.position.x, o.position.y) > 0.84) return false; o.rotation.z = -0.25; o.scale.setScalar(0.4 * blot(v)) }}><capsuleGeometry args={[0.026, 0.36, 6, 10]} /></Agnir>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.2 : 1.17) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
    {!sima && <><Merki position={[IP[0] - 0.45, IP[1] + 0.95, 0.4]} texti="PTCH1" flokkur="daufur" /><Merki position={[IP[0] + 0.5, IP[1] + 0.95, 0.4]} texti="SMO" flokkur="daufur" /></>}
    {/* Bletturinn séður ofan frá */}
    <group position={TP} scale={TK} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh material={M.rammi} position={[0, 0, -0.06]} raycast={() => null}><boxGeometry args={[2.08, 1.16, 0.08]} /></mesh>
      <mesh geometry={G.flotur} material={ofan} position={[0, 0, 0.02]} raycast={() => null} />
    </group>
    <Merki position={[TP[0], TP[1] - 0.76 * TK, 0.4]} texti="Séð ofan frá" flokkur="daufur" />
  </group>
}
