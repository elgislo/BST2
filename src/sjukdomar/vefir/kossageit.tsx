import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'
import { BOGI, Lag } from './sameiginlegt/pipa'

/** ba: bakteríur. ri: rispa í hornlaginu. bl: hæð blöðrunnar. op: blaðran sprungin. hr: hrúður. gr: daufkyrningar. ro: roði. fl: nýir blettir í kring. ei: eitur á festingunum. kr: krem. */
const STIG = [
  { ba: 0, ri: 0, bl: 0, op: 0, hr: 0, gr: 0, ro: 0, fl: 0, ei: 0, kr: 0, merki: 'Heil húð', nar: 'Festingar halda frumum saman' },
  { ba: 0.45, ri: 1, bl: 0, op: 0, hr: 0, gr: 0.15, ro: 0.3, fl: 0, ei: 0.12, kr: 0, merki: 'Bakteríur í rispu', nar: 'Festingar halda frumum saman' },
  { ba: 0.9, ri: 0, bl: 1, op: 0, hr: 0, gr: 1, ro: 0.7, fl: 0, ei: 1, kr: 0, merki: 'Blaðra undir hornlaginu', nar: 'Eitur klippir festingarnar' },
  { ba: 1, ri: 0, bl: 0.2, op: 1, hr: 1, gr: 0.8, ro: 1, fl: 0, ei: 1, kr: 0, merki: 'Hunangsgult hrúður', nar: 'Eitur klippir festingarnar' },
  { ba: 1, ri: 0, bl: 0.2, op: 1, hr: 1, gr: 0.9, ro: 1, fl: 1, ei: 1, kr: 0, merki: 'Nýir blettir í kring', nar: 'Eitur klippir festingarnar' },
  { ba: 0.12, ri: 0, bl: 0.05, op: 1, hr: 0.55, gr: 0.35, ro: 0.4, fl: 0.2, ei: 0.25, kr: 1, merki: 'Bakteríum fækkar', nar: 'Nýjar festingar myndast' },
  { ba: 0, ri: 0, bl: 0, op: 0, hr: 0, gr: 0.05, ro: 0.12, fl: 0, ei: 0, kr: 0, merki: 'Húðin grær án öra', nar: 'Festingar halda frumum saman' },
]
const PI = Math.PI, X0 = -2.5, X1 = 2.6, YF = 1.05, YH = 0.78, YL = -0.32, YB = -1.75
/** Aðalblaðran og tvær minni sem koma síðar: x, z, breidd og hæð. */
const BL: P3[] = [[-0.1, 0, 0.95], [1.92, -0.35, 0.42], [-1.95, -0.3, 0.36]]
const ROD = /* glsl */ `float r=smoothstep(1.75,.35,length((vO.xz-vec2(-.1,-.1))*vec2(1.,1.2)))*kR;r=max(r,kF*max(smoothstep(.75,.15,distance(vO.xz,vec2(1.92,-.35))),smoothstep(.7,.15,distance(vO.xz,vec2(-1.95,-.3)))));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.12,.09),r*.62);`
const GULL = /* glsl */ `float n=vs(vO*4.),m=vs(vO*11.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.24,.04),smoothstep(.45,.8,n)*.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.07,.03),smoothstep(.72,.9,m)*.5);`
const KLASAR = 13
/** Húð í sneið með blöðru undir hornlaginu. Litla myndin sýnir festingarnar á milli tveggja húðfrumna. */
export function Hrudrin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur')
  const BA = useMjukt(a.ba, 0.5), RI = useMjukt(a.ri, 0.7), BH = useMjukt(a.bl, 0.5), OP = useMjukt(a.op, 0.6), HR = useMjukt(a.hr, 0.45), GR = useMjukt(a.gr, 0.5), RO = useMjukt(a.ro, 0.6), FL = useMjukt(a.fl, 0.4), EI = useMjukt(a.ei, 0.45), KR = useMjukt(a.kr, 0.7), T = useRef(0), efri = useRef<THREE.Group>(null), nedri = useRef<THREE.Group>(null)
  const { e: horn, u: uh } = useBodefni({ a: '#d8a888', b: '#a87458', tid: 5, hryf: 0.05, gljai: 0.25, tvihlida: true }, 'kossahorn', ROD, { kR: 0, kF: 0 }), { e: hrudur } = useBodefni({ a: '#d89a34', b: '#a86a18', tid: 3, hryf: 0.12, gljai: 0.8, tvihlida: true }, 'hrudur', GULL, { kE: 0 })
  const lifandi = useVef({ a: '#cc7c78', b: '#9a4c50', tid: 5, hryf: 0.05, gljai: 0.35, tvihlida: true }), ledur = useVef({ a: '#b85a62', b: '#6e2c38', tid: 2, hryf: 0.05, gljai: 0.25, tvihlida: true }), kj = useVef({ a: '#7a4ac0', b: '#42247c', tid: 5, hryf: 0.04 }), bakt = useVef({ a: '#4cb878', b: '#247048', tid: 5, hryf: 0.04, gljai: 0.6 }), aed = useVef({ a: '#d8605c', b: '#8e2c30', tid: 5, hryf: 0.03, gljai: 0.6, tvihlida: true }), raud = useVef({ a: '#c8262c', b: '#8e1218', tid: 4, hryf: 0.01, gljai: 0.7 }), fruma = useVef({ a: '#c88078', b: '#96504c', tid: 3, hryf: 0.04, gljai: 0.4 }), fest = useVef({ a: '#e0b850', b: '#a07820', tid: 5, hryf: 0.02, gljai: 0.6 }), eitur = useVef({ a: '#7cc84c', b: '#40801c', tid: 4, hryf: 0.03, gljai: 0.6 })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.35, ...x }); return { umfr: m('#d0b0d8', { transparent: true, opacity: 0.3, depthWrite: false }), vokvi: m('#d8b860', { transparent: true, opacity: 0.3, roughness: 0.1, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), krem: m('#b8b2a8', { transparent: true, opacity: 0, roughness: 0.6, clearcoat: 0.15, side: THREE.DoubleSide }), umgjord: m('#8a96a8', { metalness: 0.3 }), botn: m('#2c2230', { clearcoat: 0, roughness: 0.9 }) } }, [])
  const G = useMemo(() => {
    const h = (y: number) => { const w = Math.asin(y / 0.96), f = new THREE.Shape(); f.absarc(0, 0, 0.96, w, PI - w, false); f.closePath(); return new THREE.ExtrudeGeometry(f, { depth: 0.16, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 60 }) }
    /** Eitrið er teiknað sem kúla með munni, eins og ensím sem klippir. */
    const mun = new THREE.SphereGeometry(1, 26, 18, 0.45, 2 * PI - 0.9).rotateX(PI / 2)
    return { hvolf: h(0.26), kula: new THREE.SphereGeometry(1, 22, 16), stong: new THREE.CapsuleGeometry(0.026, 1, 6, 12).translate(0, 0.5, 0), mun }
  }, [])
  /** Hæð blaðranna yfir húðinni. */
  const bunga = (x: number, z: number) => { let y = 0; BL.forEach(([bx, bz, r], i) => { const h = i ? 0.3 * FL.current : 0.72 * BH.current; if (h < 0.004) return; const q = Math.hypot((x - bx) / r, (z - bz) / (r * 0.95)); y += h * Math.max(0, 1 - q * q) ** 0.75 }); return y }
  const rispa = (x: number, z: number) => 0.3 * RI.current * Math.exp(-(((x + 0.1 + 0.06 * Math.sin(z * 8)) / 0.13) ** 2)) * mjuk(-1.5, -1.1, z)
  /** Hve heilt hornlagið er. Það hverfur þar sem blaðran sprakk. */
  const heilt = (x: number, z: number) => 1 - OP.current * mjuk(1.02, 0.72, Math.hypot((x + 0.1) / 0.95, z / 0.9))
  const golf = (x: number) => YH - 0.1 * OP.current * Math.exp(-(((x + 0.1) / 0.6) ** 4)) + 0.012 * Math.sin(x * 9)
  const yfir = (x: number, z: number) => { const k = heilt(x, z), g = golf(x); return g + (YF - YH) * k + (0.016 * Math.sin(x * 6 + z * 4) + 0.01 * Math.sin(x * 13 - z * 9)) * k + bunga(x, z) * k - rispa(x, z) }
  const skan = (x: number, z: number) => { const q = Math.hypot((x + 0.1) / 1.12, z / 1.05), k = Math.max(0, 1 - q ** 4); let y = 0.34 * HR.current * k * (0.7 + 0.35 * Math.sin(x * 7 + z * 3) * Math.cos(z * 6 - x * 2) + 0.2 * Math.sin(x * 15 + z * 11)); BL.slice(1).forEach(([bx, bz, r]) => { const w = Math.hypot((x - bx) / r, (z - bz) / r); y += 0.12 * FL.current * Math.max(0, 1 - w ** 4) * (0.6 + 0.4 * Math.sin(x * 17 + z * 9)) }); return y }
  const lyk = () => BH.current * 3 + OP.current * 7 + FL.current * 13 + RI.current * 19, mork = (x: number) => YL + 0.13 * Math.sin(x * 6.2) + 0.03 * Math.sin(x * 15)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); uh.kR.value = RO.current; uh.kF.value = FL.current; M.krem.opacity = 0.5 * KR.current; M.vokvi.opacity = 0.34 * (1 - OP.current) * mjuk(0.05, 0.4, BH.current)
    const d = 0.13 * (1 - mjuk(0.35, 1, EI.current)) + 0.004 * Math.sin(T.current * 1.5); if (efri.current) efri.current.position.y = -d; if (nedri.current) nedri.current.position.y = d
  })
  const virk = stig || s, IP: P3 = sima ? [-0.75, -4.0, 0] : [4.2, 0.4, 0], IK = sima ? 1.25 : 1.1
  const daufk = (i: number, o: THREE.Object3D, t: number) => { const k = mjuk(slembi(i, 1) * 0.65, slembi(i, 1) * 0.65 + 0.35, GR.current); if (k < 0.03) return 0; const x = -0.1 + (slembi(i, 2) - 0.5) * 1.35, h = Math.max(0.06, bunga(x, 0) * (1 - OP.current) + 0.16 * HR.current - 0.14), y1 = golf(x) + 0.09 + h * slembi(i, 3); o.position.set(x + 0.03 * Math.sin(t * 0.7 + i), lerp(-1.25, y1, k) + 0.02 * Math.sin(t + i * 2), 0.07 + 0.05 * (i % 2)); return Math.min(1, k * 3) }
  return <group position={sima ? [-0.12, 2.15, 0] : [-0.25, -0.05, 0]} scale={sima ? 0.7 : 1}>
    <group rotation={[0.3, 0.12, 0]}>
      <Jardlag x0={X0} x1={X1} dypt={1.9} n={170} m={46} topp={yfir} botn={(x) => golf(x) + bunga(x, 0) * heilt(x, 0) - rispa(x, 0)} efni={horn} lykill={lyk} />
      <Jardlag x0={X0} x1={X1} dypt={1.9} n={150} m={24} topp={(x, z) => golf(x) - 0.4 * rispa(x, z) - 0.004} botn={mork} efni={lifandi} lykill={lyk} /><Jardlag x0={X0} x1={X1} dypt={1.9} n={130} topp={(x) => mork(x) + 0.005} botn={(x) => YB + 0.03 * Math.sin(x * 3)} efni={ledur} lykill={() => 0} />
      <Eintok n={104} geo={G.kula} efni={kj} kyrr f={(i, o) => { const d = i % 26, l = Math.floor(i / 26), x = lerp(X0 + 0.1, X1 - 0.12, (d + (l % 2) * 0.5) / 26); o.position.set(x, lerp(YH - 0.2, mork(x) + 0.09, l / 3), 0); o.scale.set(0.045, [0.022, 0.03, 0.038, 0.05][l], 0.025) }} />
      {/* Vökvi og daufkyrningar í blöðrunni */}
      <Jardlag x0={-1.03} x1={0.83} dypt={0.04} n={70} m={1} topp={(x) => golf(x) + bunga(x, 0) * heilt(x, 0)} botn={golf} efni={M.vokvi} lykill={lyk} rod={5} />
      {[0, 1].map((m) => <Eintok key={m} n={30} geo={m ? bf.neutrofill : G.kula} efni={m ? kj : M.umfr} rod={m ? 0 : 4} f={(i, o, t) => { const k = daufk(i, o, t); if (!k) return false; o.rotation.z = i + 0.15 * t; o.scale.setScalar((m ? 0.082 : 0.096) * k) }} />)}
      {/* Klasakokkar í klösum. Þeir liggja fyrst í rispunni og svo í blöðrunni og hrúðrinu. */}
      <Eintok n={KLASAR * 8} geo={G.kula} efni={bakt} f={(i, o, t) => { const n = Math.floor(i / 8), j = i % 8, k = mjuk(slembi(n, 4) * 0.8, slembi(n, 4) * 0.8 + 0.2, BA.current); if (k < 0.03) return false; const ut = n > 9, b = BL[n % 2 ? 1 : 2]; if (ut && FL.current < 0.3) return false
        const x = ut ? b[0] + (slembi(n, 5) - 0.5) * 0.3 : -0.1 + (slembi(n, 5) - 0.5) * lerp(0.2, 1.35, Math.max(BH.current, OP.current)), z = ut ? b[1] + 0.05 : lerp(-0.45 * slembi(n, 6), 0.05, Math.max(BH.current, OP.current)), y = ut ? yfir(b[0], b[1]) + skan(b[0], b[1]) : RI.current > 0.4 ? yfir(x, z) + 0.05 : golf(x) + 0.08 + slembi(n, 7) * Math.max(0.02, bunga(x, 0) * (1 - OP.current) + 0.2 * HR.current - 0.12)
        const w = j * 2.4, r = j ? 0.052 + 0.012 * (j % 2) : 0; o.position.set(x + Math.cos(w) * r, y + Math.sin(w) * r + 0.012 * Math.sin(t * 1.3 + n), z + 0.03 * Math.sin(j * 1.9) + 0.04); o.scale.setScalar(0.033 * k) }} />
      <Jardlag x0={X0} x1={X1} dypt={1.7} n={170} m={46} topp={(x, z) => { const k = skan(x, z + 0.0); return yfir(x, z) + (k > 0.008 ? k : -0.03) }} botn={(x) => yfir(x, 0) - 0.02} efni={hrudur} lykill={() => lyk() + HR.current * 41 + FL.current * 3} />
      <Jardlag x0={-1.7} x1={1.6} dypt={1.6} n={80} m={26} topp={(x, z) => yfir(x, z) + Math.max(0, skan(x, z)) + 0.09 * KR.current * (1 + 0.3 * Math.sin(x * 5 + z * 7)) * mjuk(1.75, 1.3, Math.hypot(x + 0.05, z * 1.1))} botn={(x) => yfir(x, 0) + Math.max(0, skan(x, 0))} efni={M.krem} lykill={() => lyk() + HR.current * 41 + KR.current * 53} rod={6} />
      <Agnir n={70} litur="#8ad8f4" ljos={0.35} f={(i, t, o) => { if (slembi(i, 8) > KR.current) return false; const q = (slembi(i, 9) + t * 0.12) % 1, x = lerp(-1.4, 1.2, slembi(i, 10)); o.position.set(x + 0.05 * Math.sin(q * 9 + i), lerp(yfir(x, 0) + skan(x, 0) + 0.06, 0.45, q), 0.09); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, q * 9, (1 - q) * 7)) }}><octahedronGeometry args={[0.036, 0]} /></Agnir>
      <group position={[0, -1.3, 0]}><Lag x0={X0} x1={X1} n={50} m={24} inn={() => 0.14 + 0.06 * RO.current} ut={() => 0.18 + 0.06 * RO.current} efni={aed} lykill={() => RO.current} /></group>
      <Eintok n={30} geo={bf.raudkorn_ein} efni={raud} f={(i, o, t) => { const q = (slembi(i, 11) + t * 0.06 * (0.8 + 0.4 * slembi(i, 12))) % 1, w = BOGI(slembi(i, 13)), R = (0.1 + 0.05 * RO.current) * Math.sqrt(slembi(i, 14)); o.position.set(lerp(X0 + 0.05, X1 - 0.05, q), -1.3 + Math.sin(w) * R, 0.1 + Math.cos(w) * R); o.rotation.set(t + i, i * 2, 0); o.scale.setScalar(0.055 * Math.min(1, q * 14, (1 - q) * 14)) }} />
    </group>
    {/* Festingar á milli tveggja húðfrumna */}
    <group position={IP} scale={IK} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh material={M.botn} position={[0, 0, -0.12]} raycast={() => null}><circleGeometry args={[1, 60]} /></mesh><mesh material={M.umgjord} raycast={() => null}><torusGeometry args={[1.02, 0.045, 14, 80]} /></mesh>
      {[0, 1].map((m) => <group key={m} ref={m ? nedri : efri}><mesh geometry={G.hvolf} material={fruma} rotation={[0, 0, m ? PI : 0]} raycast={() => null} /><mesh position={[0, m ? -0.62 : 0.62, 0.19]} scale={[0.24, 0.12, 0.05]} material={kj} raycast={() => null}><sphereGeometry args={[1, 26, 18]} /></mesh>
        {/* Hvor fruma á sinn helming af hverri festingu */}
        <Eintok n={9} geo={G.stong} efni={fest} f={(i, o, t) => { const k = mjuk(0.15 + 0.08 * ((i * 5) % 9), 0.27 + 0.08 * ((i * 5) % 9), EI.current); o.position.set((i - 4) * 0.19, m ? -0.29 : 0.29, 0.09); o.rotation.z = (m ? 0 : PI) + k * 0.5 * Math.sin(i * 2 + t) * (m ? 1 : -1); o.scale.set(1, 0.15 * (1 - 0.45 * k), 1) }} /></group>)}
      <Eintok n={9} geo={G.mun} efni={eitur} f={(i, o, t) => { const n = (i * 5) % 9, k = mjuk(0.06 * n, 0.06 * n + 0.3, EI.current); if (k < 0.04 || EI.current < 0.16) return false; o.position.set((i - 4) * 0.19 + 0.05 * Math.sin(t * 0.9 + i), lerp(i % 2 ? 0.2 : -0.2, 0, k) + 0.02 * Math.sin(t * 1.3 + i), 0.24); o.rotation.z = i * 1.3 + 0.3 * Math.sin(t * 2 + i); o.scale.setScalar(0.058 * k) }} />
    </group>
    <Merki position={[a.fl > 0.5 ? 0.6 : -0.15, sima ? 2.15 : 2.35, 0.2]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {a.gr > 0.6 && <Merki position={[-0.1, a.op ? 0.35 : 0.55, 0.6]} texti="Daufkyrningar" flokkur="" />}
    <Merki position={[-1.95, 0.05, 0.5]} texti="Yfirhúð" flokkur="daufur" /><Merki position={[1.75, -0.98, 0.5]} texti="Leðurhúð" flokkur="daufur" />
    <Merki position={[IP[0], IP[1] - 1.24 * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
