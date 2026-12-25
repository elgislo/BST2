import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'
import { Madur, madurStad } from './sameiginlegt/Madur'
import { Lag, type Leid } from './sameiginlegt/pipa'

/** sa: sár. ve: bakteríur í vefnum. bl: bakteríur á leið í blóðið. pl: plasmafrumur. th: æðaveggurinn þykknar. ut: útbrot. mo: mótefni. py: penisillín. si: síðbúnar skemmdir. */
const STIG = [
  { sa: 0, ve: 0, bl: 0, pl: 0, th: 0, ut: 0, mo: 0, py: 0, si: 0, merki: 'Heil húð', lik: '' },
  { sa: 1, ve: 1, bl: 0.7, pl: 0.5, th: 0.25, ut: 0, mo: 0.2, py: 0, si: 0, merki: 'Sársaukalaust sár', lik: 'Eitt sár' },
  { sa: 0, ve: 1, bl: 1, pl: 0.8, th: 0.45, ut: 1, mo: 0.6, py: 0, si: 0, merki: 'Bakteríur í útbrotum', lik: 'Útbrot á bol, lófum og iljum' },
  { sa: 0, ve: 0.22, bl: 0.12, pl: 0.35, th: 0.4, ut: 0, mo: 1, py: 0, si: 0, merki: 'Fáar bakteríur leynast', lik: 'Engin einkenni' },
  { sa: 0, ve: 0.08, bl: 0, pl: 1, th: 1, ut: 0, mo: 0.6, py: 0, si: 1, merki: 'Æðin þrengist', lik: 'Ósæð og heili' },
  { sa: 0, ve: 0.1, bl: 0, pl: 0.25, th: 0.15, ut: 0.15, mo: 0.6, py: 1, si: 0, merki: 'Bakteríurnar springa', lik: 'Útbrotin hverfa' },
]
const X0 = -2.35, X1 = 2.55, Y = 1.75, EP = 0.36, YV = -0.95, RL = 0.6, RO = 0.86, SX = -0.35
const LEID: Leid = (u) => [lerp(X0, X1, u), YV, 0, 1]
const YE = (x: number) => Y - EP - 0.07 * Math.sin(x * 7) - 0.03 * Math.sin(x * 15 + 1)
const HUD = /* glsl */ `float n=vs(vO*4.)*.6+vs(vO*9.)*.4;float d=length(vec2(vO.x+.35,vO.z*1.2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.09,.07)*(.8+.4*n),kS*smoothstep(1.05,.35,d+n*.2));
float b=smoothstep(.5,.62,vs(vec3(vO.x*1.7+2.,1.,vO.z*1.7)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.16,.12)*(.8+.3*n),kU*b*.85);`
const LIK = /* glsl */ `float w=vw(vO*2.1+3.);float hond=smoothstep(2.35,2.6,abs(vO.x))*smoothstep(-.6,-.9,vO.y);float il=smoothstep(-8.7,-9.,vO.y);float bol=smoothstep(-2.6,-.6,vO.y)*smoothstep(6.2,5.4,vO.y);
float b=smoothstep(.36,.24,w)*max(max(bol*.9,.35),max(hond,il));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.1,.08),kU*b);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6,.02,.02),kS*smoothstep(.26,.16,length(vO-vec3(.05,-.85,.45))));`
/** Smásjármynd af húð og æð með iðandi gormbakteríum. Til hliðar sést hvað er að gerast á líkamanum á sama tíma. */
export function Gormurinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), lf = useNet('liffaeri'), bf = useNet('blodfrumur')
  const SA = useMjukt(a.sa, 0.6), VE = useMjukt(a.ve, 0.5), BL = useMjukt(a.bl, 0.6), PL = useMjukt(a.pl, 0.5), TH = useMjukt(a.th, 0.45), UT = useMjukt(a.ut, 0.5), MO = useMjukt(a.mo, 0.6), PY = useMjukt(a.py, 0.8), SI = useMjukt(a.si, 0.5), T = useRef(0)
  const { e: yf, u: uh } = useBodefni({ a: '#dca488', b: '#b4745c', tid: 4, hryf: 0.02, gljai: 0.35, tvihlida: true }, 'sarahud', HUD, { kS: 0, kU: 0 })
  const { e: mann, u: um } = useBodefni({ a: '#a88c90', b: '#80686e', tid: 1.2, hryf: 0.01, gljai: 0.3, brun: 0.5, gegn: 0.99 }, 'saramadur', LIK, { kS: 0, kU: 0 })
  const ledur = useVef({ a: '#dba090', b: '#b0685e', tid: 2.4, hryf: 0.05, gljai: 0.25, tvihlida: true }), thel = useVef({ a: '#eca49c', b: '#c4645e', tid: 5, hryf: 0.04, gljai: 0.8, tvihlida: true }), vodvi = useVef({ a: '#a83c3c', b: '#701e24', tid: 5, hryf: 0.05, gljai: 0.4, tvihlida: true }), blodk = useVef({ a: '#c8262c', b: '#8e1218', tid: 4, hryf: 0.01, gljai: 0.7 }), pfr = useVef({ a: '#9a9ad8', b: '#6464a8', tid: 5, hryf: 0.03, gljai: 0.5 }), kj = useVef({ a: '#4a3080', b: '#2a1a52', tid: 6, hryf: 0.03 }), mot = useVef({ a: '#f0c868', b: '#b08a30', tid: 5, hryf: 0.01 })
  const M = useMemo(() => {
    const t = { value: 0 }, gorm = new THREE.MeshPhysicalMaterial({ color: '#3fd8b4', emissive: '#1a8a70', emissiveIntensity: 0.45, roughness: 0.35, clearcoat: 0.5 })
    // Flöt bylgja gengur eftir bakteríunni eins og hún hreyfir sig í raun.
    gorm.onBeforeCompile = (q) => { q.uniforms.tG = t; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nuniform float tG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat fG=float(gl_InstanceID)*1.7;transformed.x+=.045*sin(position.y*36.-tG*9.+fG)*smoothstep(.52,.36,abs(position.y));transformed.z+=.07*sin(position.y*5.+tG*2.+fG);') }
    return { t, gorm, sprungin: new THREE.MeshPhysicalMaterial({ color: '#58c8ac', transparent: true, opacity: 0.8, roughness: 0.35, clearcoat: 0.6 }), bolga: new THREE.MeshPhysicalMaterial({ color: '#ff8468', emissive: '#c02a18', emissiveIntensity: 0.8, roughness: 0.45 }), heili: new THREE.MeshPhysicalMaterial({ color: '#f0a878', emissive: '#c04a20', emissiveIntensity: 0.6, roughness: 0.5 }) }
  }, [])
  const G = useMemo(() => {
    const arm = (h: number) => new THREE.CapsuleGeometry(0.15, 0.6, 5, 10).translate(0, 0.42, 0).rotateZ(h), osaed = new THREE.CatmullRomCurve3(([[0.12, 3.75, 0.35], [0, 4.3, 0.35], [0.05, 4.75, 0.2], [0.3, 4.85, 0], [0.42, 4.5, -0.2], [0.38, 3.4, -0.35], [0.2, 2.2, -0.35], [0.05, 0.9, -0.3]] as P3[]).map((p) => new THREE.Vector3(...p))), o = new THREE.TubeGeometry(osaed, 140, 1, 20), p = o.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) { const u = Math.floor(i / 21) / 140; osaed.getPointAt(Math.min(1, u), c); v.fromBufferAttribute(p, i).sub(c).normalize().multiplyScalar(0.15 + 0.24 * Math.exp(-(((u - 0.16) / 0.07) ** 2))).add(c); p.setXYZ(i, v.x, v.y, v.z) }
    o.computeVertexNormals(); return { gorm: new THREE.CapsuleGeometry(0.027, 1, 6, 10, 120), kula: new THREE.SphereGeometry(1, 20, 14), moti: mergeGeometries([arm(0.75), arm(-0.75), arm(Math.PI)]), osaed: o }
  }, [])
  const ST = madurStad(sima), heili = useRef<THREE.Group>(null)
  const topp = (x: number, z: number) => { const d = Math.hypot(x - SX, z * 1.15), sar = -0.62 * mjuk(0.72, 0.42, d) + 0.17 * Math.exp(-(((d - 0.86) / 0.2) ** 2)); let u = 0; for (const [bx, bz, r] of [[-1.5, -0.35, 0.42], [0.45, -0.2, 0.5], [1.75, -0.5, 0.45], [-0.6, -1.2, 0.4]]) { const q = Math.hypot(x - bx, z - bz) / r; if (q < 1) u = Math.max(u, (1 - q * q) ** 1.5) } return Y + 0.018 * Math.sin(x * 5 + z * 3) + 0.012 * Math.sin(x * 12 - z * 7) + sar * SA.current + 0.2 * u * UT.current }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); M.t.value = T.current; uh.kS.value = SA.current; uh.kU.value = UT.current; um.kS.value = SA.current; um.kU.value = UT.current; mann.opacity = lerp(1, 0.4, SI.current)
    if (heili.current) heili.current.visible = SI.current > 0.03; const p = 0.6 + 0.4 * Math.sin(T.current * 2.4); M.bolga.emissiveIntensity = SI.current * (0.4 + 0.5 * p); M.heili.emissiveIntensity = SI.current * (0.25 + 0.35 * p)
  })
  const lh = () => SA.current * 3 + UT.current * 1.7, la = () => TH.current, virk = stig || s
  /** Þykknað æðaþel gengur inn í holið. */
  const inn = (u: number, k: number) => RL - TH.current * (0.35 + 0.05 * Math.sin(u * 26 + k * 9) + 0.03 * Math.sin(u * 51 - k * 14))
  const gegnum = (i: number) => slembi(i, 40) < PY.current * 0.9
  const orm = (o: THREE.Object3D, x: number, y: number, z: number, w: number, k: number) => { o.position.set(x, y, z); o.rotation.set(0, 0, w); o.scale.set(1, 0.62, 1).multiplyScalar(k) }
  return <group position={sima ? [-0.05, 2.4, 0] : [-0.25, 0.3, 0]} scale={sima ? 0.7 : 1}>
    <group rotation={[0.12, 0.1, 0]}>
      <Jardlag x0={X0} x1={X1} dypt={2} n={150} m={34} topp={topp} botn={(x) => Math.min(YE(x), topp(x, 0) - 0.002)} efni={yf} lykill={lh} />
      <Jardlag x0={X0} x1={X1} dypt={2} n={150} m={34} topp={(x, z) => Math.min(YE(x), topp(x, z) - 0.02)} botn={() => YV + RO - 0.02} efni={ledur} lykill={lh} /><Jardlag x0={X0} x1={X1} dypt={2} n={60} topp={() => YV - RO + 0.02} botn={() => -2.2} efni={ledur} lykill={() => 1} />
      <Lag n={110} m={40} inn={inn} ut={() => RL + 0.05} efni={thel} lykill={la} leid={LEID} /><Lag n={70} m={30} inn={() => RL + 0.05} ut={() => RO} efni={vodvi} lykill={() => 1} leid={LEID} />
      <Eintok n={34} geo={bf.raudkorn_ein} efni={blodk} f={(i, o, t) => { const u = (slembi(i, 1) + t * lerp(0.09, 0.05, TH.current)) % 1, r = (RL - 0.32 * TH.current - 0.14) * Math.sqrt(slembi(i, 2)), w = slembi(i, 3) * 3.14 + 1.57; o.position.set(lerp(X0 + 0.1, X1 - 0.1, u), YV + Math.sin(w) * r, Math.cos(w) * r); o.rotation.set(t * 0.7 + i, i * 2, t * 0.4); o.scale.setScalar(0.105 * Math.min(1, u * 14, (1 - u) * 14)) }} />
      {/* Bakteríur: niður í gegnum þekjuna, á flakki um vefinn og í gegnum æðavegginn út í blóðið */}
      <Eintok n={24} geo={G.gorm} efni={M.gorm} f={(i, o, t) => { if (slembi(i, 4) > SA.current || gegnum(i)) return false; const u = (slembi(i, 5) + t * 0.045) % 1, x = SX + (slembi(i, 6) - 0.5) * 1.5; orm(o, x + 0.12 * Math.sin(u * 8 + i), lerp(Y + 0.15, 0.15, u), 0.1, 0.35 * Math.cos(u * 8 + i), 0.85 * Math.min(1, u * 9, (1 - u) * 9)) }} />
      <Eintok n={42} geo={G.gorm} efni={M.gorm} f={(i, o, t) => { if (slembi(i, 7) > VE.current || gegnum(i + 50)) return false; const w = slembi(i, 8) * 6.28 + 0.4 * Math.sin(t * 0.3 + i), q = 0.3 * Math.sin(t * 0.5 + i * 2); orm(o, lerp(X0 + 0.35, X1 - 0.35, slembi(i, 9)) + Math.sin(w) * -q, lerp(0.15, UT.current > 0.5 ? 1.55 : 1.2, slembi(i, 10)) + Math.cos(w) * q * 0.4, 0.09, w, 0.85) }} />
      <Eintok n={26} geo={G.gorm} efni={M.gorm} f={(i, o, t) => { if (slembi(i, 11) > BL.current || gegnum(i + 90)) return false; const u = (slembi(i, 12) + t * 0.055) % 1, x = lerp(X0 + 0.3, 1, slembi(i, 13)), v = mjuk(0.4, 1, u), k = 0.8 * Math.min(1, u * 9, (1 - u) * 9), yb = YV + (slembi(i, 14) - 0.5) * 0.5; if (u < 0.4) orm(o, x, lerp(0.3, yb, u / 0.4), 0.05, 0.15 * Math.sin(t + i), k); else orm(o, lerp(x, X1 - 0.2, v), yb + 0.05 * Math.sin(t * 2 + i), 0.05, lerp(0, 1.57, mjuk(0.4, 0.55, u)), k) }} />
      {/* Plasmafrumur raða sér utan um æðina */}
      <Eintok n={64} geo={G.kula} efni={pfr} f={(i, o, t) => { const k = mjuk(slembi(i, 15) * 0.8, slembi(i, 15) * 0.8 + 0.2, PL.current); if (k < 0.03) return false; const r = i % 4; o.position.set(lerp(X0 + 0.15, X1 - 0.15, slembi(i, 16)), r === 3 ? YV - RO - 0.12 - 0.2 * slembi(i, 17) : YV + RO + 0.1 + 0.55 * slembi(i, 17) ** 2, 0.04); o.rotation.z = i + 0.2 * Math.sin(t * 0.6 + i); o.scale.set(0.125 * k, 0.1 * k, 0.07 * k) }} />
      <Eintok n={64} geo={G.kula} efni={kj} f={(i, o, t) => { const k = mjuk(slembi(i, 15) * 0.8, slembi(i, 15) * 0.8 + 0.2, PL.current); if (k < 0.03) return false; const r = i % 4, w = i + 0.2 * Math.sin(t * 0.6 + i); o.position.set(lerp(X0 + 0.15, X1 - 0.15, slembi(i, 16)) + 0.05 * Math.cos(w), (r === 3 ? YV - RO - 0.12 - 0.2 * slembi(i, 17) : YV + RO + 0.1 + 0.55 * slembi(i, 17) ** 2) + 0.05 * Math.sin(w), 0.09); o.scale.setScalar(0.048 * k) }} />
      <Eintok n={46} geo={G.moti} efni={mot} f={(i, o, t) => { if (slembi(i, 18) > MO.current) return false; o.position.set(lerp(X0 + 0.2, X1 - 0.2, slembi(i, 19)) + 0.15 * Math.sin(t * 0.6 + i), lerp(0.1, 1.25, slembi(i, 20)) + 0.12 * Math.cos(t * 0.7 + i * 2), 0.14); o.rotation.set(0, 0, i + t * 0.5); o.scale.setScalar(0.075) }} />
      <Agnir n={110} litur="#ffd84a" ljos={0.3} r={0.04} f={(i, t, o) => { if (slembi(i, 21) > PY.current) return false; const u = (slembi(i, 22) + t * 0.08) % 1, x = lerp(X0 + 0.1, X1 - 0.2, slembi(i, 23)); o.position.set(x + 0.4 * u, lerp(YV + 0.3 * (slembi(i, 24) - 0.5), lerp(0.2, 1.4, slembi(i, 25)), mjuk(0.25, 1, u)), 0.14); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
      {/* Bakteríur sem bólgna út og rofna þegar veggurinn gefur sig */}
      <Eintok n={16} geo={G.kula} efni={M.sprungin} f={(i, o, t) => { if (slembi(i, 26) > PY.current) return false; const u = (slembi(i, 27) + t * 0.12) % 1; o.position.set(lerp(X0 + 0.4, X1 - 0.4, slembi(i, 28)), lerp(0.2, 1.2, slembi(i, 29)), 0.1); o.rotation.z = i; const k = u < 0.75 ? 1 : Math.max(0, 1 - (u - 0.75) * 9); o.scale.set(lerp(0.025, 0.095, mjuk(0.1, 0.75, u)) * k, lerp(0.24, 0.12, mjuk(0.1, 0.75, u)) * k, 0.05 * k) }} />
    </group>
    <group position={ST.p} rotation={[0, sima ? 0 : -0.22, 0]} scale={ST.k}>
      <Madur efni={mann} />
      <group ref={heili}><mesh geometry={lf.heili} material={M.heili} raycast={() => null} /><mesh geometry={G.osaed} material={M.bolga} raycast={() => null} /></group>
    </group>
    <Merki position={a.sa ? [SX, 1.35, 0.5] : a.th === 1 ? [0.1, YV, 0.5] : a.ve ? [-0.4, 0.85, 0.5] : [-0.8, Y - 0.15, 0.4]} hlid={0} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {a.lik && <Merki position={ST.a(a.si ? 0.05 : a.sa ? 0.03 : sima ? 0.25 : 0, a.si ? 1.35 : a.sa ? -0.27 : 0.9)} hlid={sima || a.sa || a.si ? 46 : 0} texti={a.lik} flokkur={sima || a.sa || a.si ? 'lina' : ''} />}
    <Merki position={[1.9, YV, 0.4]} texti="Æð" flokkur="daufur" />{a.pl > 0.7 && <Merki position={[-1.6, 0.05, 0.4]} texti="Plasmafrumur" />}
  </group>
}
