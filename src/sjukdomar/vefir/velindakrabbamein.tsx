import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { BOGI, Lag, type Leid } from './sameiginlegt/pipa'

/** ba: Barrett-þekja. fr: frumubreytingar í henni. ax: æxli í holinu. inn: vöxtur út í vegginn. ei: eitlar. ge: geislar. ne: stoðnet. br: rafbrennsla. */
const STIG = [
  { ba: 0, fr: 0, ax: 0, inn: 0, ei: 0, ge: 0, ne: 0, br: 0, merki: 'Þekja vélinda' },
  { ba: 1, fr: 0, ax: 0, inn: 0, ei: 0, ge: 0, ne: 0, br: 0, merki: 'Barrett-þekja' },
  { ba: 1, fr: 1, ax: 0.08, inn: 0, ei: 0, ge: 0, ne: 0, br: 0, merki: 'Frumubreytingar' },
  { ba: 1, fr: 1, ax: 0.75, inn: 0.4, ei: 0.2, ge: 0, ne: 0, br: 0, merki: 'Æxli þrengir holið' },
  { ba: 1, fr: 1, ax: 1, inn: 1, ei: 1, ge: 0, ne: 0, br: 0, merki: 'Æxlið er komið í gegnum vegginn' },
  { ba: 0.8, fr: 0.5, ax: 0.22, inn: 0.18, ei: 0.12, ge: 1, ne: 0, br: 0, merki: 'Æxlið minnkar' },
  { ba: 1, fr: 1, ax: 1, inn: 1, ei: 1, ge: 0, ne: 1, br: 0, merki: 'Stoðnetið heldur opnu' },
  { ba: 0.12, fr: 0, ax: 0, inn: 0, ei: 0, ge: 0, ne: 0, br: 1, merki: 'Þekjan er brennd burt' },
]
const LINA = new THREE.CatmullRomCurve3(([[0, 4.7], [0, 3], [0, 1.4], [0, 0], [0, -1.2], [0.25, -2], [0.75, -2.8], [1.1, -3.7]] as const).map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal')
LINA.arcLengthDivisions = 400
const NP = 220, PUNKTAR = LINA.getSpacedPoints(NP)
const leid: Leid = (u) => { const a = Math.max(0, Math.min(1, u)) * NP, i = Math.min(NP - 1, Math.floor(a)), p = PUNKTAR[i], q = PUNKTAR[i + 1], f = a - i, dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy); return [lerp(p.x, q.x, f), lerp(p.y, q.y, f), -dy / l, dx / l] }
/** Mörk vélinda og maga, og miðja æxlisins í neðsta þriðjungnum. */
const YM = -1.35, YA = -0.15, R = 0.74
const SLIM = /* glsl */ `float n=vs(vO*3.1)*.6+vs(vO*8.)*.4;float t=vs(vec3(vO.x*2.6+4.,vO.z*2.6,1.));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.17,.13)*(.75+.5*n),smoothstep(-1.3,-1.42,vO.y));
float b=smoothstep(.12,-.03,vO.y-(-1.35+kB*(1.0+1.9*t)))*smoothstep(0.,.15,kB)*smoothstep(-1.55,-1.3,vO.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.07,.04)*(.72+.55*n),b);
float d=smoothstep(.5,.62,vs(vO*5.+3.))*b*kF*smoothstep(1.3,.3,abs(vO.y+.15));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.05,.2),d*.85);
float x=smoothstep(1.,.25,length((vO-vec3(-.55,-.15,-.3))*vec3(.8,.95,.8)))*smoothstep(.15,.5,kA);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.12,.3)*(.6+.8*n),x*.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.02,.03),x*smoothstep(.62,.75,vs(vO*4.+9.))*.8);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.55,.4),kH*smoothstep(.6,.45,abs(vO.y+.55))*.55*(.6+.7*n));`
const EITLAR: P3[] = [[-1.85, 0.75, -0.1], [-2.1, 0.05, 0], [-1.9, -0.75, 0.05], [1.95, 0.6, -0.1], [2, -0.35, 0]]
const SOG = [[[-1.15, -0.1], [-1.55, 0.25], [-1.85, 0.75], [-1.95, 1.7], [-1.8, 3.1], [-1.75, 4.3]], [[-1.15, -0.2], [-1.6, -0.1], [-2.1, 0.05]], [[-1.15, -0.35], [-1.5, -0.65], [-1.9, -0.75], [-1.8, -1.7], [-1.5, -2.6]], [[1.95, 0.6], [2, -0.35], [1.85, -1.4], [1.95, -2.2]], [[1.95, 0.6], [1.85, 1.8], [1.95, 3.2], [1.85, 4.3]]]
const GEISLAR: [number, number][] = [[-0.55, 1], [0.35, 1], [1.45, 1]]
/** Vélindað skorið niður eftir endilöngu og opnað. Bitarnir síga niður undan vöðvabylgju og stöðvast ofan við æxlið. */
export function Threngslin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), T = useRef(0)
  const BA = useMjukt(a.ba, 0.5), FR = useMjukt(a.fr, 0.5), AX = useMjukt(a.ax, 0.5), INN = useMjukt(a.inn, 0.45), EI = useMjukt(a.ei, 0.45), GE = useMjukt(a.ge, 0.8), NE = useMjukt(a.ne, 0.6), BR = useMjukt(a.br, 0.7), bitar = useRef([3.9, 2.3, 0.6, -1.1]), net = useRef<THREE.Group>(null), belgur = useRef<THREE.Group>(null), geisli = useRef<THREE.Group>(null)
  const { e: slim, u: us } = useBodefni({ a: '#eab8a6', b: '#c68676', tid: 4, hryf: 0.04, gljai: 0.85, tvihlida: true }, 'velkrabbi', SLIM, { kB: 0, kF: 0, kA: 0, kH: 0 })
  const undir = useVef({ a: '#ecd2ae', b: '#c49c78', tid: 5, hryf: 0.04, gljai: 0.35, tvihlida: true }), vodvi = useVef({ a: '#b24e46', b: '#782a2a', tid: 4, hryf: 0.05, gljai: 0.4, tvihlida: true }), utan = useVef({ a: '#dcb49c', b: '#a47460', tid: 3, hryf: 0.02, gljai: 0.5, tvihlida: true }), matur = useVef({ a: '#d8a860', b: '#94622c', tid: 5, hryf: 0.06, gljai: 0.5 }), aexli = useVef({ a: '#94508c', b: '#542654', tid: 5, hryf: 0.08, gljai: 0.5 }), eitill = useVef({ a: '#c8b47c', b: '#8a7644', tid: 4, hryf: 0.04, gljai: 0.4 }), sog = useVef({ a: '#a8bc7c', b: '#6c8050', tid: 4, hryf: 0.02, gljai: 0.5 })
  const M = useMemo(() => ({ stal: new THREE.MeshPhysicalMaterial({ color: '#c4ccd6', metalness: 0.75, roughness: 0.28, clearcoat: 0.6 }), belgur: new THREE.MeshPhysicalMaterial({ color: '#d8e4f0', transparent: true, opacity: 0.45, roughness: 0.2, depthWrite: false }), raf: new THREE.MeshPhysicalMaterial({ color: '#f0a040', emissive: '#ff7a20', emissiveIntensity: 1, roughness: 0.4 }), geisli: new THREE.MeshBasicMaterial({ color: '#ffffff', vertexColors: true, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }) }), [])
  const G = useMemo(() => {
    const vafningar = [1, -1].flatMap((h) => Array.from({ length: 12 }, (_, i) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 25 }, (_, j) => { const u = j / 24, w = (i / 12) * 6.283 + h * u * 6.283 * 0.95, r = 1 + 0.28 * mjuk(0.16, 0, Math.min(u, 1 - u)); return new THREE.Vector3(Math.cos(w) * r, lerp(-1.25, 1.25, u), Math.sin(w) * r) })), 48, 0.024, 6)))
    return { net: mergeGeometries(vafningar), geisli: (() => { const g = new THREE.CylinderGeometry(0.42, 0.26, 4.2, 40, 14, true), p = g.attributes.position, c: number[] = []; for (let i = 0; i < p.count; i++) { const k = Math.max(0, 0.5 - p.getY(i) / 4.2) ** 1.5; c.push(k, 0.82 * k, 0.4 * k) } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g })(), hnudur: new THREE.IcosahedronGeometry(1, 3), kula: new THREE.SphereGeometry(1, 24, 18), sog: SOG.map((p) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, -0.15))), 60, 0.045, 10)), hringir: mergeGeometries(Array.from({ length: 9 }, (_, i) => new THREE.TorusGeometry(0.5, 0.018, 8, 48).rotateX(Math.PI / 2).translate(0, -0.6 + i * 0.15, 0))) }
  }, [])
  /** Hve langt æxlið stendur inn í holið á hverjum stað. */
  const buinga = (y: number, k: number) => { const d = (y - YA) / 0.62, h = (k - 0.86) / 0.36, q = 0.8 + 0.2 * Math.sin(y * 9 + k * 6) + 0.13 * Math.sin(k * 23 - y * 5); return AX.current * (0.62 * Math.exp(-(d * d) - h * h) + 0.2 * AX.current * Math.exp(-d * d * 1.3)) * q }
  const inn = (u: number, k: number) => {
    const [x, y] = leid(u); void x
    const magi = mjuk(YM - 0.05, YM - 1.1, y), lok = 0.2 * Math.exp(-(((y - YM) / 0.2) ** 2)); let r = lerp(R - lok, 1.25 + 0.5 * mjuk(-2, -3.4, y), magi) - magi * 0.07 * Math.max(0, Math.sin(k * 30 + y * 4)) - (1 - magi) * 0.02 * Math.sin(k * 26)
    r += 0.13 * mjuk(0.5, 1, AX.current) * (1 - NE.current) * Math.exp(-(((y - 1.2) / 0.7) ** 2))
    for (const b of bitar.current) r -= (1 - magi) * 0.24 * Math.exp(-(((y - b - 0.52) / 0.22) ** 2)) * (AX.current > 0.5 && NE.current < 0.5 && y < 1.9 ? 0.3 : 1)
    const x0 = buinga(y, k), opid = 0.6 * NE.current * mjuk(1.35, 1.05, Math.abs(y - YA)); return Math.max(r - x0 * (1 - 0.72 * NE.current), opid, 0.1)
  }
  const V = (d: number) => (u: number, k: number) => { const y = leid(u)[1], m = mjuk(YM - 0.05, YM - 1.1, y), r0 = lerp(R, 1.25 + 0.5 * mjuk(-2, -3.4, y), m); return Math.max(inn(u, k) + 0.05 + d * 0.4, r0 + d) }
  const v1 = V(0.09), v2 = V(0.24), v3 = V(0.52), v4 = V(0.58)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current; us.kB.value = BA.current; us.kF.value = FR.current; us.kA.value = AX.current; us.kH.value = BR.current
    const stopp = AX.current > 0.5 && NE.current < 0.6, rod = bitar.current.map((_, i) => i).sort((p, q) => bitar.current[p] - bitar.current[q]); let golf = -99
    for (const i of rod) { let y = bitar.current[i] - dt * 0.85; if (stopp && bitar.current[i] > YA + 0.8) { y = Math.max(y, YA + 1.02, golf); golf = y + 0.62 } if (y < -3.2) y = 4.75 + slembi(i, Math.floor(t)) * 0.5; bitar.current[i] = y }
    if (net.current) { const k = NE.current; net.current.visible = k > 0.02; net.current.scale.set(lerp(0.16, 0.62, k), 1, lerp(0.16, 0.62, k)) }
    if (belgur.current) { const k = BR.current; belgur.current.visible = k > 0.02; belgur.current.position.y = lerp(3.4, -0.45, mjuk(0, 0.8, k)); M.raf.emissiveIntensity = 0.7 + 0.7 * Math.max(0, Math.sin(t * 2.2)) }
    if (geisli.current) { geisli.current.visible = GE.current > 0.02; M.geisli.opacity = GE.current * (0.32 + 0.14 * Math.sin(t * 2.6)) }
  })
  const l = () => T.current, virk = stig || s, mk: P3 = a.br ? [-0.7, 0.2, 0.2] : a.ne ? [-0.62, 0.75, 0.3] : a.inn === 1 ? [-1.35, YA - 0.02, 0.3] : a.ax > 0.5 ? [-0.5, YA + 0.25, 0.2] : a.ba ? [-0.6, -0.5, 0.1] : [-0.6, 0.9, 0.1]
  return <group position={sima ? [0.1, 0.95, 0] : [1.2, 0.3, 0]} rotation={[0, -0.06, 0]} scale={sima ? 0.52 : 0.9}>
    <Lag n={170} m={54} inn={inn} ut={v1} efni={slim} lykill={l} leid={leid} /><Lag n={130} m={30} inn={v1} ut={v2} efni={undir} lykill={l} leid={leid} /><Lag n={130} m={30} inn={v2} ut={v3} efni={vodvi} lykill={l} leid={leid} /><Lag n={90} m={26} inn={v3} ut={v4} efni={utan} lykill={l} leid={leid} />
    <Eintok n={4} geo={G.hnudur} efni={matur} f={(i, o, t) => { const y = bitar.current[i], k = mjuk(-2.9, -1.9, y) * mjuk(4.6, 4.3, y); if (k < 0.03) return false; const u = Math.min(1, Math.max(0, (4.7 - y) / 8.6)); void u; const x = y < -1.2 ? 0.55 * mjuk(-1.2, -2.9, y) : 0.1 * AX.current * mjuk(1.8, 0.9, y); o.position.set(x, y, 0.02); o.rotation.set(i + t * 0.15, i * 2, t * 0.1); o.scale.set(0.34, 0.27, 0.32).multiplyScalar(k * (1 - 0.18 * AX.current)) }} />
    {/* Vökvi kemst fram hjá þótt bitarnir sitji fastir */}
    <Agnir n={110} litur="#7cc4ec" ljos={0.25} r={0.045} f={(i, t, o) => { const u = (slembi(i, 1) + t * (0.075 + 0.03 * slembi(i, 2))) % 1, y = lerp(4.4, -3, u), k = 0.1 + 0.8 * slembi(i, 3), uu = 1 - (y + 3.7) / 8.4, w = BOGI(k), r = Math.max(0.05, inn(Math.max(0, Math.min(1, uu)), k) - 0.07); o.position.set(Math.sin(w) * r * 0.95 + (y < -1.3 ? 0.55 * mjuk(-1.3, -2.9, y) : 0), y, Math.max(-r, Math.cos(w) * r) + 0.3); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }} />
    {/* Vöxtur út í vegginn, séð á skurðfletinum */}
    <Eintok n={60} geo={G.hnudur} efni={aexli} f={(i, o, t) => { const d = (i + 0.5) / 60, k = mjuk(d * 0.78, d * 0.78 + 0.22, INN.current); if (k < 0.03) return false; const br = (slembi(i, 8) - 0.5) * (1.15 - 0.45 * d); o.position.set(-R - 0.02 - 0.72 * d ** 0.85, YA + br, -0.06 + 0.06 * slembi(i, 9)); o.rotation.set(i, i * 2, 0); o.scale.set(1, 1, 0.55).multiplyScalar((0.1 + 0.08 * slembi(i, 10)) * k * (1 + 0.03 * Math.sin(t * 1.6 + i))) }} />
    {/* Sogæðar og eitlar við vélindað */}
    {G.sog.map((g, i) => <mesh key={i} geometry={g} material={sog} raycast={() => null} />)}
    <Eintok n={EITLAR.length} geo={G.kula} efni={eitill} f={(i, o) => { const k = 1 + EI.current * (i < 3 ? 0.65 : 0.15); o.position.set(...EITLAR[i]); o.rotation.z = i * 0.7; o.scale.set(0.16 * k, 0.22 * k, 0.14 * k) }} />
    <Eintok n={33} geo={G.hnudur} efni={aexli} f={(i, o) => { const j = i % 3, k = mjuk(slembi(i, 17) * 0.7, slembi(i, 17) * 0.7 + 0.3, EI.current); if (k < 0.03) return false; const w = i * 2.4, r = Math.sqrt(i / 33); o.position.set(EITLAR[j][0] + 0.17 * Math.cos(w) * r, EITLAR[j][1] + 0.23 * Math.sin(w) * r, EITLAR[j][2] + 0.17); o.scale.setScalar(0.07 * k) }} />
    <Agnir n={16} litur="#a860a8" ljos={0.2} r={0.05} f={(i, t, o) => { if (slembi(i, 19) > EI.current) return false; const u = (slembi(i, 20) + t * 0.1) % 1, p = SOG[i % 3], q = u * 2, m = Math.min(1, Math.floor(q)), f = q - m; o.position.set(lerp(p[m][0], p[m + 1][0], f), lerp(p[m][1], p[m + 1][1], f), -0.06); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <group ref={net} position={[0, YA, 0]}><mesh geometry={G.net} material={M.stal} raycast={() => null} /></group>
    {/* Belgur með rafskautum hitar þekjuna innan frá */}
    <group ref={belgur}><mesh material={M.belgur} renderOrder={5} raycast={() => null}><capsuleGeometry args={[0.48, 1.1, 14, 36]} /></mesh><mesh geometry={G.hringir} material={M.raf} raycast={() => null} /><mesh position={[0, 3, 0]} material={M.stal} raycast={() => null}><cylinderGeometry args={[0.05, 0.05, 5, 16]} /></mesh></group>
    {/* Geislar úr þremur áttum mætast í æxlinu */}
    <group ref={geisli} position={[-0.7, YA, 0]}>{GEISLAR.map(([w], i) => <group key={i} rotation={[0, 0, w + 0.9]}><mesh position={[0, 2.1, 0]} geometry={G.geisli} material={M.geisli} renderOrder={6} raycast={() => null} /></group>)}</group>
    <Merki position={mk} hlid={sima ? 0 : a.inn === 1 && !a.ne ? -140 : -110} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
    {a.ax > 0.5 && !a.ne && <Merki position={[0.35, YA + (sima ? 2.1 : 1.45), 0.3]} hlid={sima ? 0 : 100} texti="Biti situr fastur" flokkur={sima ? '' : 'lina'} />}{a.ei === 1 && <Merki position={[-2.05, sima ? -1.4 : -0.85, 0.2]} hlid={sima ? 0 : -50} texti="Eitlar" flokkur={sima ? '' : 'lina'} />}
    {!sima && <Merki position={[1.12, 1.9, 0]} hlid={46} texti="Vöðvi" flokkur="lina daufur" />}<Merki position={[1.5, -2.5, 0.2]} hlid={sima ? 0 : 60} texti="Magi" flokkur={sima ? 'daufur' : 'lina daufur'} />
  </group>
}
