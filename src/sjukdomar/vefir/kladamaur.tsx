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
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'
import { Madur, madurStad } from './sameiginlegt/Madur'
import { Maur, maurnet } from './sameiginlegt/maur'
import { BOGI, Lag, type Leid } from './sameiginlegt/pipa'

/** gr: hve langt göngin ná. ma: maurinn. eg: egg. lir: lirfur. on: ónæmisviðbragð. bo: bólur. sa: sár. ba: bakteríur. kr: krem. la: lamaður. op: göngin opin. */
const STIG = [
  { gr: 0, ma: 0, eg: 0, lir: 0, on: 0, bo: 0, sa: 0, ba: 0, kr: 0, la: 0, op: 0, merki: 'Heilt hornlag', mad: '' },
  { gr: 0.3, ma: 1, eg: 0, lir: 0, on: 0, bo: 0, sa: 0, ba: 0, kr: 0, la: 0, op: 1, merki: 'Maurinn grefur sig inn', mad: 'Enginn kláði enn' },
  { gr: 0.75, ma: 1, eg: 1, lir: 0.5, on: 0.1, bo: 0, sa: 0, ba: 0, kr: 0, la: 0, op: 1, merki: 'Egg í göngunum', mad: 'Enginn kláði enn' },
  { gr: 1, ma: 1, eg: 1, lir: 1, on: 1, bo: 1, sa: 0, ba: 0, kr: 0, la: 0, op: 1, merki: 'Bólga undir göngunum', mad: 'Mikill kláði' },
  { gr: 1, ma: 1, eg: 1, lir: 1, on: 1, bo: 1, sa: 1, ba: 1, kr: 0, la: 0, op: 1, merki: 'Sár eftir klór', mad: 'Kláði og sýking' },
  { gr: 1, ma: 1, eg: 0.6, lir: 0, on: 0.55, bo: 0.6, sa: 0, ba: 0, kr: 1, la: 1, op: 1, merki: 'Maurinn lamast', mad: 'Klæjar enn' },
  { gr: 1, ma: 0, eg: 0, lir: 0, on: 0.15, bo: 0.2, sa: 0, ba: 0, kr: 0.5, la: 1, op: 0, merki: 'Göngin lokast', mad: 'Kláðinn dofnar' },
]
const X0 = -2.45, X1 = 2.6, YF = 1.12, YH = 0.42, YL = -0.3, YB = -1.75, GR = 0.225, GZ = -0.3
const midja = (x: number) => lerp(1.16, 0.77, mjuk(-2.2, -1.2, x)), endi = (g: number) => lerp(-2.1, 1.3, g), LEID: Leid = (u) => { const x = lerp(X0, X1, u); return [x, midja(x), 0, 1] }
/** Geisli ganganna á hverjum stað. Enginn framan við maurinn. */
const geisli = (x: number, g: number, op: number) => op * GR * mjuk(endi(g) + 0.27, endi(g) + 0.1, x) * mjuk(-2.42, -2.12, x) * (1 + 0.07 * Math.sin(x * 9))
const BOLUR: [number, number][] = [[-1.55, -0.95], [-0.65, -1.25], [0.45, -1.05], [1.5, -0.75], [0.0, -0.75], [2.1, -1.2]]
const HORN = /* glsl */ `float g=smoothstep(.13,.03,abs(vO.z+.3+.05*sin(vO.x*4.)))*smoothstep(kE+.25,kE+.05,vO.x)*smoothstep(-2.4,-2.2,vO.x)*smoothstep(.85,1.0,vO.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.66,.46),g*kG*.8);float r=0.;${BOLUR.map(([x, z]) => `r=max(r,smoothstep(.42,.05,distance(vO.xz,vec2(${x.toFixed(2)},${z.toFixed(2)}))));`).join('')}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.07,.06),r*kB*.8*smoothstep(.7,1.,vO.y));float s=smoothstep(.36,.1,abs(vO.x-2.02+.05*sin(vO.z*9.)))*smoothstep(-1.7,-1.4,vO.z);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.4,.02,.02),vec3(.55,.3,.06),vs(vO*7.)),s*kS*.9);`
/** Húðin í sneið með göngum maursins og líkaminn til hliðar með algengustu stöðunum. */
export function Gongin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), sj = useNet('sjuk')
  const GG = useMjukt(a.gr, 0.35), MA = useMjukt(a.ma, 0.8), EG = useMjukt(a.eg, 0.4), LI = useMjukt(a.lir, 0.5), ON = useMjukt(a.on, 0.5), BO = useMjukt(a.bo, 0.5), SA = useMjukt(a.sa, 0.5), BA = useMjukt(a.ba, 0.5), KR = useMjukt(a.kr, 0.6), LA = useMjukt(a.la, 0.6), OP = useMjukt(a.op, 0.5), T = useRef(0), dyr = useRef<THREE.Group>(null)
  const { e: horn, u: uh } = useBodefni({ a: '#dcae84', b: '#b07c54', tid: 5, hryf: 0.05, gljai: 0.2, tvihlida: true }, 'kladahorn', HORN, { kE: -2, kG: 0, kB: 0, kS: 0 })
  const lifandi = useVef({ a: '#cc7c78', b: '#9a4c50', tid: 5, hryf: 0.05, gljai: 0.3, tvihlida: true }), ledur = useVef({ a: '#b85a62', b: '#6e2c38', tid: 2, hryf: 0.05, gljai: 0.25, tvihlida: true }), gong = useVef({ a: '#8e6040', b: '#4e301c', tid: 4, hryf: 0.05, gljai: 0.2, tvihlida: true }), egg = useVef({ a: '#efe2b8', b: '#c8b070', tid: 5, hryf: 0.02, gljai: 0.7 }), smar = useVef({ a: '#e0b468', b: '#94622a', tid: 3, hryf: 0.02, gljai: 0.45 }), kj = useVef({ a: '#7a4ac0', b: '#42247c', tid: 5, hryf: 0.04 }), raud = useVef({ a: '#c8262c', b: '#8e1218', tid: 4, hryf: 0.01, gljai: 0.7 }), aed = useVef({ a: '#d8605c', b: '#8e2c30', tid: 5, hryf: 0.03, gljai: 0.6, tvihlida: true }), bakt = useVef({ a: '#4cb878', b: '#247048', tid: 5, hryf: 0.04, gljai: 0.6 }), mann = useVef({ a: '#9a868e', b: '#746068', tid: 1.2, hryf: 0.01, gljai: 0.3, brun: 0.5, gegn: 0.55 })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.35, ...x }); return { umfr: m('#e0b8d8', { transparent: true, opacity: 0.3, depthWrite: false }), taug: m('#e8c04a', { emissive: '#ffb020', emissiveIntensity: 0.1 }), krem: m('#f4f0ea', { transparent: true, opacity: 0, roughness: 0.25, side: THREE.DoubleSide }), saur: m('#6a4020') } }, [])
  const G = useMemo(() => {
    const tr = (p: [number, number, number][], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 50, r, 10)
    return { kula: new THREE.SphereGeometry(1, 24, 18), smar: maurnet(), taugar: [tr([[0.2, YB, 0.06], [0.35, -1.2, 0.08], [0.1, -0.7, 0.08], [0.25, -0.2, 0.06], [0.2, 0.32, 0.05]], 0.035), tr([[0.15, -0.85, 0.08], [0.55, -0.5, 0.09], [0.85, -0.1, 0.07], [0.95, 0.3, 0.05]], 0.026), tr([[0.2, -1, 0.08], [-0.35, -0.6, 0.09], [-0.65, -0.15, 0.07], [-0.75, 0.32, 0.05]], 0.026)] }
  }, [])
  const yfir = (x: number, z: number) => { let y = YF + 0.018 * Math.sin(x * 6 + z * 4) + 0.012 * Math.sin(x * 13 - z * 9) + 0.055 * mjuk(0.2, 0.04, Math.abs(z - GZ)) * OP.current * mjuk(endi(GG.current) + 0.2, endi(GG.current), x) * mjuk(-2.3, -2, x); for (const [bx, bz] of BOLUR) y += 0.13 * BO.current * Math.exp(-(((x - bx) ** 2 + (z - bz) ** 2) / 0.05)); return y - 0.6 * SA.current * Math.exp(-(((x - 2.02 + 0.05 * Math.sin(z * 9)) / 0.2) ** 2)) * mjuk(-1.75, -1.35, z) }
  const r = (x: number) => geisli(x, GG.current, OP.current), lyk = () => GG.current * 3 + OP.current * 7 + BO.current * 13 + SA.current * 29
  const mork = (x: number) => YL + 0.13 * Math.sin(x * 6.2) + 0.03 * Math.sin(x * 15), SM = madurStad(sima, 4.2, 0.1)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current
    uh.kE.value = endi(GG.current); uh.kG.value = OP.current * mjuk(0, 0.2, GG.current); uh.kB.value = BO.current; uh.kS.value = SA.current
    M.krem.opacity = 0.62 * KR.current; M.taug.emissiveIntensity = 0.08 + 0.7 * ON.current * Math.max(0, Math.sin(t * 6))
    if (dyr.current) { const x = endi(GG.current), k = 0.215 * MA.current * mjuk(0, 0.5, OP.current); dyr.current.visible = k > 0.005; dyr.current.scale.setScalar(Math.max(0.001, k)); dyr.current.position.set(x + 0.02, midja(x) - 0.03, 0.03); dyr.current.rotation.set(0.35, -0.2, Math.atan2(midja(x + 0.1) - midja(x - 0.1), 0.2)) }
  })
  const virk = stig || s, eggX = (i: number) => lerp(-1.75, 0.8, i / 9)
  const hvit = (i: number, o: THREE.Object3D, t: number) => { const k = mjuk(slembi(i, 1) * 0.6, slembi(i, 1) * 0.6 + 0.4, ON.current); if (k < 0.03) return 0; const x = lerp(-1.6, 1.9, slembi(i, 2)), y0 = -1.3, y1 = lerp(-0.95, 0.18, slembi(i, 3)); o.position.set(x + 0.04 * Math.sin(t * 0.7 + i), lerp(y0, y1, k) + 0.03 * Math.sin(t * 0.6 + i * 2), 0.1 + 0.07 * (i % 2)); return Math.min(1, k * 3) }
  return <group position={sima ? [-0.12, 2.35, 0] : [-0.25, 0.1, 0]} scale={sima ? 0.68 : 1}>
    <group rotation={[0.3, 0.12, 0]}>
      {/* Hornlagið er tvær sneiðar með göngin á milli */}
      <Jardlag x0={X0} x1={X1} dypt={1.9} n={190} m={46} topp={yfir} botn={(x) => midja(x) + r(x)} efni={horn} lykill={lyk} /><Jardlag x0={X0} x1={X1} dypt={0.6} n={190} m={3} topp={(x) => Math.min(midja(x) - r(x), yfir(x, 0) - 0.004)} botn={() => YH} efni={horn} lykill={lyk} />
      <Lag n={110} m={24} inn={(u) => r(lerp(X0, X1, u))} ut={(u) => r(lerp(X0, X1, u)) + 0.012} efni={gong} lykill={() => GG.current * 3 + OP.current * 7} leid={LEID} />
      <Jardlag x0={X0} x1={X1} dypt={1.9} n={130} topp={(x) => Math.min(YH + 0.005, yfir(x, 0))} botn={mork} efni={lifandi} lykill={lyk} /><Jardlag x0={X0} x1={X1} dypt={1.9} n={130} topp={(x) => mork(x) + 0.005} botn={(x) => YB + 0.03 * Math.sin(x * 3)} efni={ledur} lykill={() => 0} />
      {/* Kjarnar lifandi húðfrumna */}
      <Eintok n={78} geo={G.kula} efni={kj} kyrr f={(i, o) => { const d = i % 26, l = Math.floor(i / 26), x = lerp(X0 + 0.1, X1 - 0.12, (d + (l % 2) * 0.5) / 26); o.position.set(x, lerp(YH - 0.1, mork(x) + 0.09, l / 2), 0); o.scale.set(0.045, [0.022, 0.036, 0.05][l], 0.025) }} />
      <group ref={dyr} visible={false}><Maur K={LA} /></group>
      <Eintok n={10} geo={G.kula} efni={egg} f={(i, o) => { const x = eggX(i), k = mjuk(x + 0.25, x + 0.5, endi(GG.current)) * mjuk(slembi(i, 4) * 0.8, slembi(i, 4) * 0.8 + 0.2, EG.current) * OP.current; if (k < 0.03) return false; o.position.set(x, midja(x) - 0.09, 0.02); o.rotation.z = 0.25 * Math.sin(i * 2); o.scale.set(0.115 * k, 0.075 * k, 0.075 * k) }} />
      <Eintok n={40} geo={G.kula} efni={M.saur} f={(i, o) => { const x = lerp(-1.85, 1.05, slembi(i, 5)); if (x > endi(GG.current) - 0.25 || OP.current < 0.4) return false; o.position.set(x, midja(x) - 0.17 + 0.03 * slembi(i, 6), 0.03 - 0.1 * slembi(i, 7)); o.scale.set(0.026, 0.019, 0.02) }} />
      {/* Lirfur skríða upp á húðina */}
      <Eintok n={7} geo={G.smar} efni={smar} f={(i, o, t) => { if (slembi(i, 8) > LI.current * 1.05) return false; const q = (slembi(i, 9) + t * 0.018) % 1, x = lerp(-1.9, 1.7, q) , z = -0.55 - 0.95 * slembi(i, 10) + 0.16 * Math.sin(q * 14 + i); o.position.set(x, yfir(x, z) + 0.035, z); o.rotation.y = -0.35 * Math.cos(q * 14 + i) + 0.05 * Math.sin(t * 9 + i); o.scale.setScalar(0.085 * Math.min(1, q * 12, (1 - q) * 12)) }} />
      {/* Æð í leðurhúðinni víkkar og hvít blóðkorn fara út */}
      <group position={[0, -1.38, 0]}><Lag x0={X0} x1={X1} n={50} m={24} inn={() => 0.14 + 0.05 * ON.current} ut={() => 0.18 + 0.05 * ON.current} efni={aed} lykill={() => ON.current} /></group>
      <Eintok n={30} geo={bf.raudkorn_ein} efni={raud} f={(i, o, t) => { const q = (slembi(i, 11) + t * 0.06 * (0.8 + 0.4 * slembi(i, 12))) % 1, w = BOGI(slembi(i, 13)), R = (0.1 + 0.04 * ON.current) * Math.sqrt(slembi(i, 14)); o.position.set(lerp(X0 + 0.05, X1 - 0.05, q), -1.38 + Math.sin(w) * R, 0.1 + Math.cos(w) * R); o.rotation.set(t + i, i * 2, 0); o.scale.setScalar(0.055 * Math.min(1, q * 14, (1 - q) * 14)) }} />
      {G.taugar.map((g, i) => <mesh key={i} geometry={g} material={M.taug} raycast={() => null} />)}
      {[0, 1].map((m) => <Eintok key={m} n={26} geo={m ? (bf.eosinofill ?? bf.neutrofill) : G.kula} efni={m ? kj : M.umfr} rod={m ? 0 : 4} f={(i, o, t) => { const k = hvit(i, o, t); if (!k) return false; o.rotation.z = i + 0.15 * t; o.scale.setScalar((m ? 0.09 : 0.105) * k) }} />)}
      <Agnir n={90} litur="#ffa040" ljos={0.45} r={0.021} f={(i, t, o) => { if (slembi(i, 15) > ON.current) return false; const q = (slembi(i, 16) + t * 0.16) % 1, n = i % 26, w = i * 2.4; if (!hvit(n, o, t)) return false; o.position.x += Math.cos(w) * 0.34 * q; o.position.y += Math.sin(w) * 0.34 * q; o.position.z = 0.16; o.scale.setScalar(Math.sin(Math.PI * q)) }} />
      {/* Kláðaboð upp eftir tauginni */}
      <Agnir n={9} litur="#fff0a0" ljos={0.9} r={0.045} f={(i, t, o) => { if (slembi(i, 17) > ON.current) return false; const g = G.taugar[i % 3], q = (slembi(i, 18) + t * 0.55) % 1, c = (g.parameters.path as THREE.Curve<THREE.Vector3>).getPointAt(1 - q); o.position.copy(c); o.position.z += 0.04; o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 8)) }} />
      {/* Keðjukokkar í sárinu */}
      <Eintok n={54} geo={G.kula} efni={bakt} f={(i, o, t) => { if (slembi(Math.floor(i / 6), 19) > BA.current) return false; const n = Math.floor(i / 6), j = i % 6, z = -0.05 - 0.14 * n + 0.02 * Math.sin(t + n), x = 1.86 + 0.32 * slembi(n, 20) + (j - 2.5) * 0.05; o.position.set(x, yfir(x, z) + 0.04 + 0.02 * Math.sin(j * 1.4 + n), z); o.scale.setScalar(0.031 * BA.current) }} />
      <Jardlag x0={X0} x1={X1} dypt={1.9} n={90} m={26} topp={(x, z) => yfir(x, z) + 0.015 + 0.075 * KR.current * (1 + 0.35 * Math.sin(x * 5 + z * 7))} botn={(x) => yfir(x, 0) + 0.008} efni={M.krem} lykill={() => lyk() + KR.current * 41} rod={5} />
      <Agnir n={90} litur="#8ad8f4" ljos={0.35} f={(i, t, o) => { if (slembi(i, 21) > KR.current) return false; const q = (slembi(i, 22) + t * 0.1) % 1, x = lerp(-2.2, 2.4, slembi(i, 23)); o.position.set(x + 0.05 * Math.sin(q * 9 + i), lerp(YF + 0.03, 0.5 - 0.35 * slembi(i, 24), q), 0.05); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, q * 9, (1 - q) * 7)) }}><octahedronGeometry args={[0.036, 0]} /></Agnir>
    </group>
    <group position={SM.p} rotation={[0, sima ? 0 : -0.22, 0]} scale={SM.k}><Madur efni={mann} />
      <Agnir n={46} litur="#ff5a3c" ljos={0.35} f={(i, t, o) => { const k = mjuk(slembi(i, 25) * 0.7, slembi(i, 25) * 0.7 + 0.3, Math.max(BO.current, 0.12 * GG.current * MA.current)); if (k < 0.03) return false; const p = [[2.4, -0.7, 0.4], [-2.4, -0.7, 0.4], [1.4, 3.9, 0.35], [-1.4, 3.9, 0.35], [0.1, 1.6, 0.98], [1.05, -8.3, 0.6], [-1.05, -8.3, 0.6], [0.4, 0.4, 0.9]][i % 8], w = i * 2.4, q = 0.42 * Math.sqrt(slembi(i, 26)); o.position.set(p[0] + Math.cos(w) * q * 0.7, p[1] + Math.sin(w) * q, p[2]); o.scale.setScalar(0.11 * k * (1 + 0.15 * Math.sin(t * 4 + i))) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
    </group>
    <Merki position={a.sa ? [1.75, YF + 0.75, 0.3] : a.on > 0.8 ? [-0.55, -1.0, 0.5] : a.op && a.gr < 1 && !a.eg ? [-0.75, YF + 0.55, 0.3] : [-0.3, YF + 0.72, 0.2]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {a.op > 0 && a.gr === 1 && !a.la && <Merki position={[1.35, YF + (a.sa ? -0.62 : 0.5), 0.6]} texti="Kláðamaur" flokkur="" />}
    <Merki position={[-1.95, a.op ? 0.32 : 0.72, 0.5]} texti={a.op ? 'Lifandi húðfrumur' : 'Hornlag'} flokkur="daufur" /><Merki position={[1.75, -1.0, 0.5]} texti="Taug og æð" flokkur="daufur" />
    {a.mad && <Merki position={SM.a(sima ? 0.35 : 0, 0.55)} hlid={sima ? 46 : 0} flokkur={sima ? 'lina' : ''} texti={a.mad} />}
  </group>
}
