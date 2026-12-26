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
import { Gluggi } from './sameiginlegt/gluggi'
import { Lag, type Leid } from './sameiginlegt/pipa'

/** fd: prótein úr mat í þekjunni. eo: rauðkyrningar. gi: bil á milli frumna. sk: hvítar skellur. ra: rákir. hr: hringir. ar: örvefur. th: þrenging. ly: lyf. mo: mótefni. be: belgur. */
const STIG = [
  { fd: 0, eo: 0, gi: 0, sk: 0, ra: 0, hr: 0, ar: 0.12, th: 0, ly: 0, mo: 0, be: 0, merki: 'Slétt slímhúð', nar: 'Þétt þekja' },
  { fd: 1, eo: 0.18, gi: 0.5, sk: 0, ra: 0.1, hr: 0, ar: 0.15, th: 0, ly: 0, mo: 0, be: 0, merki: 'Slímhúðin þrútnar', nar: 'Prótein smjúga á milli' },
  { fd: 1, eo: 1, gi: 0.9, sk: 1, ra: 0.5, hr: 0.15, ar: 0.3, th: 0.05, ly: 0, mo: 0, be: 0, merki: 'Hvítar skellur', nar: 'Rauðkyrningar í þekjunni' },
  { fd: 1, eo: 0.9, gi: 1, sk: 0.7, ra: 1, hr: 1, ar: 0.7, th: 0.35, ly: 0, mo: 0, be: 0, merki: 'Hringir og rákir', nar: 'Örvefur undir þekjunni' },
  { fd: 1, eo: 0.75, gi: 0.9, sk: 0.5, ra: 0.8, hr: 0.9, ar: 1, th: 1, ly: 0, mo: 0, be: 0, merki: 'Biti situr fastur', nar: 'Þéttur örvefur' },
  { fd: 0, eo: 0.08, gi: 0.15, sk: 0.05, ra: 0.2, hr: 0.4, ar: 0.5, th: 0.15, ly: 0, mo: 0, be: 0, merki: 'Bólgan hjaðnar', nar: 'Engin kveikja' },
  { fd: 1, eo: 0.05, gi: 0.15, sk: 0, ra: 0.15, hr: 0.4, ar: 0.45, th: 0.12, ly: 1, mo: 0, be: 0, merki: 'Bólgan hjaðnar', nar: 'Lyfið liggur á þekjunni' },
  { fd: 1, eo: 0.08, gi: 0.12, sk: 0, ra: 0.15, hr: 0.35, ar: 0.4, th: 0.12, ly: 0, mo: 1, be: 0, merki: 'Bólgan hjaðnar', nar: 'Mótefni á viðtökunum' },
  { fd: 1, eo: 0.75, gi: 0.9, sk: 0.5, ra: 0.8, hr: 0.6, ar: 1, th: 0.12, ly: 0, mo: 0, be: 1, merki: 'Belgurinn teygir á', nar: 'Bólgan er óbreytt' },
]
const HA = 4.6, YS = -0.35, R = 0.98
const leid: Leid = (u) => [0.12 * Math.sin(u * 5), HA - 2 * HA * u, 1, 0]
const SLIM = /* glsl */ `float n=vs(vO*3.)*.6+vs(vO*8.)*.4;float w=atan(vO.x,-vO.z);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.24,.2)*(.75+.5*n),kB*.55);
float r1=smoothstep(.2,.03,abs(sin(w*4.+.5*sin(vO.y*1.3)+vs(vO*1.6)*1.6)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.4,.08,.07),r1*kF*.75);
float s=smoothstep(.6,.68,vs(vO*vec3(4.2,3.2,4.2)+7.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.69,.57),s*kS*.95);`
/** Flöguþekja í glugganum: grunnfrumur neðst, flatari ofar. */
const FR: { x: number; y: number; h: number }[] = []
for (let j = 0; j < 8; j++) for (let i = -5; i <= 5; i++) { const x = (i + (j % 2) * 0.5) * 0.205, y = -0.3 + j * 0.135 - (j > 4 ? (j - 4) * 0.012 : 0); if (Math.hypot(x, y) < 0.86) FR.push({ x, y, h: lerp(1, 0.55, j / 7) }) }
const NE = 24
/** Vélindað opnað eftir endilöngu, og þekjan stækkuð í glugga. */
export function Velindad({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 4 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), T = useRef(0), bitar = useRef([4.2, 1.9, -0.6, -2.9]), belgur = useRef<THREE.Group>(null)
  const FD = useMjukt(a.fd, 0.8), EO = useMjukt(a.eo, 0.5), GI = useMjukt(a.gi, 0.6), SK = useMjukt(a.sk, 0.6), RA = useMjukt(a.ra, 0.6), HR = useMjukt(a.hr, 0.6), AR = useMjukt(a.ar, 0.5), TH = useMjukt(a.th, 0.6), LY = useMjukt(a.ly, 0.8), MO = useMjukt(a.mo, 0.8), BE = useMjukt(a.be, 0.6)
  const { e: slim, u: us } = useBodefni({ a: '#d89c8a', b: '#b0705e', tid: 4, hryf: 0.03, gljai: 0.8, tvihlida: true }, 'velbolga', SLIM, { kB: 0, kF: 0, kS: 0 })
  const undir = useVef({ a: '#d8bc94', b: '#a88460', tid: 5, hryf: 0.04, gljai: 0.35, tvihlida: true }), vodvi = useVef({ a: '#a8463e', b: '#6c2424', tid: 4, hryf: 0.05, gljai: 0.4, tvihlida: true }), utan = useVef({ a: '#c89c84', b: '#906050', tid: 3, hryf: 0.02, gljai: 0.4, tvihlida: true }), matur = useVef({ a: '#c89848', b: '#805420', tid: 5, hryf: 0.06, gljai: 0.4 })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.35, ...x }); return { belgur: m('#6ea8d8', { transparent: true, opacity: 0.62, roughness: 0.2, depthWrite: false }), stal: m('#c4ccd6', { metalness: 0.7, roughness: 0.3 }), fruma: m('#ffffff'), kj: m('#7a4468'), eo: m('#e8744e'), eokj: m('#5a2f8a'), korn: m('#ffb08a'), kol: m('#cdb088'), fib: m('#8c6cb0'), aed: m('#c03038'), grunn: m('#7c4454') } }, [])
  const G = useMemo(() => ({ hnudur: new THREE.IcosahedronGeometry(1, 3), kula: new THREE.SphereGeometry(1, 22, 16), kol: new THREE.CapsuleGeometry(0.014, 0.3, 4, 8).rotateZ(Math.PI / 2) }), []), LJ = useMemo(() => [new THREE.Color('#c88a84'), new THREE.Color('#e0b4a4')], [])
  const y = (u: number) => HA - 2 * HA * u
  const threng = (h: number) => TH.current * Math.exp(-(((h - YS) / 1.05) ** 2)) * (1 - BE.current * 0.9)
  const inn = (u: number, k: number) => {
    const h = y(u); let r = R - 0.02 * Math.sin(k * 26) - 0.68 * threng(h)
    r -= HR.current * 0.13 * Math.max(0, Math.sin(h * 7.2 + 0.4 * Math.sin(k * 5))) ** 3 * mjuk(4.4, 3.4, Math.abs(h))
    r += RA.current * 0.045 * mjuk(0.35, 0.05, Math.abs(Math.sin(k * 11.6 + 0.4 * Math.sin(h * 1.3)))) - 0.04 * GI.current
    for (const b of bitar.current) r -= 0.26 * (1 - 0.55 * AR.current) * Math.exp(-(((h - b - 0.62) / 0.24) ** 2))
    r += 0.16 * TH.current * (1 - BE.current) * Math.exp(-(((h - 1.55) / 0.7) ** 2)); if (BE.current > 0.02) r = Math.max(r, 0.8 * BE.current * mjuk(1.5, 0.9, Math.abs(h - YS)))
    return Math.max(0.2, r)
  }
  const v1 = (u: number, k: number) => inn(u, k) + 0.08 + 0.05 * GI.current, v2 = (u: number, k: number) => Math.max(v1(u, k) + 0.08, R + 0.24 - 0.25 * threng(y(u))), v3 = (u: number, k: number) => v2(u, k) + 0.3, v4 = (u: number, k: number) => v3(u, k) + 0.06
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; us.kB.value = Math.max(EO.current, FD.current * GI.current * 0.6) * 0.9; us.kF.value = RA.current; us.kS.value = SK.current
    const stopp = TH.current > 0.6 && BE.current < 0.4, rod = [0, 1, 2, 3].sort((p, q) => bitar.current[p] - bitar.current[q]); let golf = -99
    for (const i of rod) { let h = bitar.current[i] - dt * lerp(0.95, 0.55, AR.current); if (stopp && bitar.current[i] > YS + 0.9) { h = Math.max(h, YS + 1.15, golf); golf = h + 0.78 } if (h < -4.5) h = 4.6 + 0.8 * slembi(i, Math.floor(T.current)); bitar.current[i] = h }
    if (belgur.current) { const k = BE.current; belgur.current.visible = k > 0.02; belgur.current.scale.set(lerp(0.2, 0.78, k) * (1 + 0.02 * Math.sin(T.current * 1.6)), 1, lerp(0.2, 0.78, k)) }
  })
  const l = () => T.current, virk = stig || s, IP: P3 = sima ? [-0.2, -3.05, 0] : [3.95, 0.2, 0], IK = sima ? 1.12 : 1.15
  /** Leið rauðkyrnings frá æðinni neðst upp í þekjuna. */
  const eo = (i: number, t: number, o: THREE.Object3D) => { const k = mjuk(slembi(i, 1) * 0.9, slembi(i, 1) * 0.9 + 0.1, EO.current); if (k < 0.03) return 0; const X = (slembi(i, 2) - 0.5) * 1.3, Y = lerp(-0.42, 0.62, slembi(i, 3) ** 0.8), u = i < 7 ? (t * 0.07 + slembi(i, 4)) % 1 : 1, m = Math.max(0.3, Math.sqrt(Math.max(0, 0.7 - Y * Y))); o.position.set(lerp(X * 0.5, X * m * 1.15, u) + 0.015 * Math.sin(t + i), lerp(-0.72, Y, u), 0.17); o.rotation.set(0.3 * Math.sin(t * 0.4 + i), 0.3 * Math.cos(t * 0.3 + i), i); return k * Math.min(1, i < 7 ? Math.min(u * 8, (1 - u) * 8) : 1) }
  return <group>
    <group position={sima ? [0.1, 1.35, 0] : [0.55, 0, 0]} rotation={[0, -0.12, 0]} scale={sima ? 0.62 : 0.98}>
      <Lag n={sima ? 170 : 220} m={64} inn={inn} ut={v1} efni={slim} lykill={l} leid={leid} /><Lag n={120} m={26} inn={v1} ut={v2} efni={undir} lykill={l} leid={leid} /><Lag n={120} m={26} inn={v2} ut={v3} efni={vodvi} lykill={l} leid={leid} /><Lag n={80} m={22} inn={v3} ut={v4} efni={utan} lykill={l} leid={leid} />
      <Eintok n={4} geo={G.hnudur} efni={matur} f={(i, o, t) => { const h = bitar.current[i], k = mjuk(-4.5, -4, h) * mjuk(4.6, 4.2, h) * (1 - mjuk(0.05, 0.4, BE.current)); if (k < 0.03) return false; o.position.set(0.12 * Math.sin(((HA - h) / (2 * HA)) * 5), h, 0.02); o.rotation.set(i + t * 0.12 * (1 - TH.current), i * 2, 0.4 * i); o.scale.set(0.5, 0.38, 0.44).multiplyScalar(k) }} />
      <Agnir n={70} litur="#7cc4ec" ljos={0.25} r={0.045} f={(i, t, o) => { const u = (slembi(i, 5) + t * (0.08 + 0.03 * slembi(i, 6))) % 1, h = lerp(4.4, -4.4, u), k = 0.1 + 0.8 * slembi(i, 7), w = 1.69 + 2.9 * k, r = Math.max(0.05, inn(u, k) - 0.07); o.position.set(0.12 * Math.sin(u * 5) + Math.sin(w) * r, h, Math.cos(w) * r + 0.1); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }} />
      <Agnir n={90} litur="#ffd24a" ljos={0.5} f={(i, t, o) => { if (slembi(i, 8) > LY.current) return false; const u = slembi(i, 9), k = 0.08 + 0.84 * slembi(i, 10), w = 1.69 + 2.9 * k, r = inn(u, k) - 0.04; o.position.set(0.12 * Math.sin(u * 5) + Math.sin(w) * r, lerp(HA, -HA, u), Math.cos(w) * r); o.rotation.set(i + t * 0.3, i, 0); o.scale.setScalar(0.055) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <group ref={belgur} position={[0.1, YS, 0]}><mesh material={M.belgur} renderOrder={5} raycast={() => null}><capsuleGeometry args={[0.92, 1.1, 14, 40]} /></mesh><mesh position={[0, 2.6, 0]} material={M.stal} raycast={() => null}><cylinderGeometry args={[0.07, 0.07, 5.2, 16]} /></mesh></group>
      <Merki position={a.th === 1 || a.be ? [-0.5, YS + 1.2, 0.5] : [-0.55, 1.35, 0.2]} hlid={sima ? 0 : -110} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
      {!sima && <Merki position={[1.45, 2.6, 0]} hlid={50} texti="Vöðvi" flokkur="lina daufur" />}
    </group>
    <Gluggi p={IP} k={IK} sima={sima} botn="#5c3440">
      {/* Bandvefurinn undir þekjunni og æð neðst */}
      <Eintok n={90} geo={G.kol} efni={M.kol} f={(i, o) => { const k = mjuk(slembi(i, 11) - 0.05, slembi(i, 11) + 0.1, AR.current); if (k < 0.03) return false; const Y = lerp(-0.82, -0.44, slembi(i, 12)), b = Math.sqrt(0.74 - Y * Y); o.position.set((slembi(i, 13) - 0.5) * 2 * Math.max(0, b - 0.12), Y, 0.02 + 0.05 * slembi(i, 14)); o.rotation.z = (slembi(i, 15) - 0.5) * 0.8; o.scale.set(k, 1.2, 1) }} />
      <Eintok n={9} geo={G.kula} efni={M.fib} f={(i, o) => { const k = mjuk(slembi(i, 16), slembi(i, 16) + 0.12, AR.current); if (k < 0.03) return false; o.position.set(-0.55 + i * 0.14, -0.56 - 0.18 * slembi(i, 17), 0.12); o.rotation.z = slembi(i, 18) - 0.5; o.scale.set(0.12 * k, 0.03, 0.03) }} />
      <mesh material={M.aed} position={[0, -0.72, 0.04]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.055, 0.85, 8, 20]} /></mesh>
      <Eintok n={FR.length} geo={G.kula} efni={M.fruma} f={(i, o, t) => { const q = FR[i], g = GI.current; o.position.set(q.x, q.y + 0.004 * Math.sin(t + i), 0.03); o.rotation.z = (slembi(i, 19) - 0.5) * 0.25; o.scale.set(0.108 * (1 - 0.2 * g), 0.07 * q.h * (1 - 0.18 * g) * (q.y < -0.25 ? 1.15 : 1), 0.05) }} lita={(i, c) => { c.copy(LJ[0]).lerp(LJ[1], (FR[i].y + 0.3) / 1.1) }} />
      <Eintok n={FR.length} geo={G.kula} efni={M.kj} f={(i, o) => { const q = FR[i]; o.position.set(q.x, q.y, 0.075); o.scale.set(0.034, 0.024 * (0.4 + 0.6 * q.h), 0.02) }} />
      <Eintok n={NE} geo={G.kula} efni={M.eo} f={(i, o, t) => { const k = eo(i, t, o); if (k < 0.03) return false; o.scale.set(0.088 * k, 0.088 * k, 0.06 * k) }} />
      <Eintok n={NE} geo={bf.eosinofill} efni={M.eokj} f={(i, o, t) => { const k = eo(i, t, o); if (k < 0.03) return false; o.position.z += 0.05; o.scale.setScalar(0.07 * k) }} />
      <Eintok n={NE * 5} geo={G.kula} efni={M.korn} f={(i, o, t) => { const j = Math.floor(i / 5), k = eo(j, t, o), w = i * 1.257 + j; if (k < 0.03) return false; o.position.x += 0.062 * Math.cos(w) * k; o.position.y += 0.062 * Math.sin(w) * k; o.position.z += 0.05; o.scale.setScalar(0.014 * k) }} />
      {/* Prótein úr mat */}
      <Agnir n={26} litur="#ffd98a" ljos={0.5} f={(i, t, o) => { if (slembi(i, 20) > FD.current) return false; const u = (slembi(i, 21) + t * 0.06) % 1, X = (slembi(i, 22) - 0.5) * 1.1, djup = lerp(0.62, -0.25, Math.min(1, GI.current * 1.2) * u); o.position.set(X + 0.03 * Math.sin(t + i), GI.current < 0.3 ? 0.78 + 0.03 * Math.sin(t + i) : djup, 0.2); if (Math.hypot(o.position.x, o.position.y) > 0.86) return false; o.rotation.set(t + i, i, 0); o.scale.setScalar(0.03 * Math.min(1, u * 8, (1 - u) * 8)) }}><dodecahedronGeometry args={[1, 0]} /></Agnir>
      <Agnir n={34} litur="#ffd24a" ljos={0.55} f={(i, t, o) => { if (slembi(i, 23) > LY.current) return false; const X = (slembi(i, 24) - 0.5) * 1.2; o.position.set(X, i % 2 ? 0.7 - 0.1 * X * X : lerp(0.6, 0, slembi(i, 25)), 0.2); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.028) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      {/* Mótefni: þrír armar úr litlum hylkjum */}
      <Agnir n={42} litur="#58c8e8" ljos={0.4} f={(i, _t, o) => { if (slembi(Math.floor(i / 3), 26) > MO.current * 1.1) return false; const j = Math.floor(i / 3), p = i % 3, X = (slembi(j, 27) - 0.5) * 1.15, Y = -0.32 + 0.8 * slembi(j, 28), w = [0, 2.2, -2.2][p]; o.position.set(X + 0.035 * Math.sin(w), Y + 0.035 * Math.cos(w), 0.18); o.rotation.z = -w; o.scale.setScalar(1) }}><capsuleGeometry args={[0.011, 0.045, 4, 8]} /></Agnir>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.16 : 1.2) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
