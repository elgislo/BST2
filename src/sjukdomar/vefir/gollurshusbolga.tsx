import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { HJH, Hjartahluti } from '../../lyfin/vefir/sameiginlegt/hjarta'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ve: veirur. on: ónæmisfrumur. fi: fíbrínþræðir. vo: vökvi í gollurshúsinu. st: ST-hækkun á línuriti. fyll: hve vel hjartað fyllist. bil: sekúndur milli slaga. na: nál sem tæmir vökvann. */
const STIG = [
  { ve: 0, on: 0, fi: 0, vo: 0.06, st: 0, fyll: 1, bil: 0.9, na: 0, merki: 'Þunnt lag af vökva', rit: 'Hjartalínurit' },
  { ve: 1, on: 0.25, fi: 0.05, vo: 0.1, st: 0.15, fyll: 1, bil: 0.85, na: 0, merki: 'Veirur í himnunum', rit: 'Hjartalínurit' },
  { ve: 0.3, on: 1, fi: 1, vo: 0.16, st: 1, fyll: 1, bil: 0.78, na: 0, merki: 'Fíbrín á báðum himnum', rit: 'ST-hækkun' },
  { ve: 0.1, on: 0.8, fi: 0.75, vo: 0.6, st: 0.7, fyll: 0.96, bil: 0.75, na: 0, merki: 'Vökvi safnast fyrir', rit: 'ST-hækkun' },
  { ve: 0, on: 0.6, fi: 0.6, vo: 1, st: 0.4, fyll: 0.78, bil: 0.62, na: 0, merki: 'Hjartað nær ekki að fyllast', rit: 'Hröð og lítil slög' },
  { ve: 0, on: 0.15, fi: 0.2, vo: 0.1, st: 0.1, fyll: 1, bil: 0.88, na: 0, merki: 'Himnurnar jafna sig', rit: 'Hjartalínurit' },
  { ve: 0, on: 0.4, fi: 0.5, vo: 0.12, st: 0.3, fyll: 0.99, bil: 0.8, na: 1, merki: 'Vökvinn er dreginn út', rit: 'Slögin stækka á ný' },
]
const HK = 3.3, N = 620, NF = 260, MID = new THREE.Vector3(0.09, -0.08, 0.02), RAD = new THREE.Vector3(0.66, 0.68, 0.56), OP = 0.42
/** Staður á gollurshúsinu. ph = 90 gráður snýr að okkur. */
const poki = (ph: number, th: number, k = 1) => new THREE.Vector3(MID.x - RAD.x * k * Math.cos(ph) * Math.sin(th), MID.y + RAD.y * k * Math.cos(th), MID.z + RAD.z * k * Math.sin(ph) * Math.sin(th))
export function Gollurshusid({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), bf = useNet('blodfrumur')
  const VE = useMjukt(a.ve, a.ve < 0.05 ? 2 : 0.8), ON = useMjukt(a.on, 0.7), FI = useMjukt(a.fi, a.fi < 0.1 ? 2 : 0.6), VO = useMjukt(a.vo, 0.5), ST = useMjukt(a.st, 0.8), FY = useMjukt(a.fyll, 0.6), NA = useMjukt(a.na, 0.9)
  const T = useRef(0), sl = useRef<number[]>([]), naest = useRef(0), hreyf = useRef({ sl: 0, ga: 0 }), hjarta = useRef<THREE.Group>(null), pok = useRef<THREE.Group>(null), vok = useRef<THREE.Mesh>(null), nal = useRef<THREE.Group>(null)
  const himna = useVef({ a: '#d9a08c', b: '#a8645a', tid: 3, hryf: 0.006, gljai: 0.6, tvihlida: true }), brun = useVef({ a: '#ecc9a8', b: '#c48e70', tid: 6, hryf: 0.006, gljai: 0.6 }), fib = useVef({ a: '#e2c888', b: '#a88a48', tid: 6, hryf: 0.01, gljai: 0.4 }), eit = useVef({ a: '#6aa0e0', b: '#3a62a8', tid: 4, hryf: 0.02, gljai: 0.5 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.7, envMapIntensity: 0.4, ...x }); return { vokvi: m('#e0b050', { transparent: true, opacity: 0.3, roughness: 0.08, clearcoat: 1, depthWrite: false }), veira: m('#6fd06a', { emissive: '#1c6a24', emissiveIntensity: 0.45 }), stal: m('#a8b0b8', { metalness: 0.8, roughness: 0.25 }), glas: m('#c8dce8', { transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false }) } }, [])
  const hlutar = useMemo(() => Object.keys(HJH).filter((n) => g[n] && !/^lungna(slag|blaa)/.test(n)), [g])
  const G = useMemo(() => {
    const b: THREE.Vector3[] = [], fra = Math.PI - OP, til = 2 * Math.PI + OP; for (let i = 0; i <= 40; i++) b.push(poki(fra, 0.32 + (Math.PI - 0.32) * (i / 40), 1.01)); for (let i = 1; i <= 40; i++) b.push(poki(til, Math.PI - (Math.PI - 0.32) * (i / 40), 1.01))
    for (let i = 1; i < 30; i++) b.push(poki(lerp(til, fra, i / 30), 0.32, 1.01))
    return { poki: new THREE.SphereGeometry(1, 72, 56, fra, til - fra, 0.32, Math.PI - 0.32).scale(RAD.x, RAD.y, RAD.z).translate(MID.x, MID.y, MID.z), brun: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(b, true), 260, 0.019, 12, true), kula: new THREE.SphereGeometry(1, 64, 48), thrad: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [0.12, 0.3, 0.05], [-0.1, 0.62, -0.06], [0.08, 1, 0.03]].map(([x, y, z]) => new THREE.Vector3(x, y, z))), 18, 0.13, 7), veira: new THREE.IcosahedronGeometry(1, 2) }
  }, [])
  /** Staðir á yfirborði sleglanna þar sem fíbrínið sest. */
  const F = useMemo(() => {
    const n = g.sleglaveggur, p = n.attributes.position as THREE.BufferAttribute, q = n.attributes.normal as THREE.BufferAttribute, u: { p: THREE.Vector3; r: THREE.Quaternion }[] = [], upp = new THREE.Vector3(0, 1, 0)
    for (let i = 0; u.length < NF && i < NF * 60; i++) { const j = Math.floor(slembi(i, 71) * p.count), v = new THREE.Vector3().fromBufferAttribute(p, j), w = new THREE.Vector3().fromBufferAttribute(q, j).normalize(), ut = v.clone().sub(MID); if (w.dot(ut) < 0.05 || w.z < -0.1 || v.y > 0.32) continue; w.add(gull(97)[i % 97].clone().multiplyScalar(0.75)).normalize(); u.push({ p: v, r: new THREE.Quaternion().setFromUnitVectors(upp, w) }) }
    return u
  }, [g])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const t = T.current
    if (t >= naest.current) { sl.current.push(t); if (sl.current.length > 40) sl.current.shift(); naest.current = t + a.bil }
    const f = t - (sl.current[sl.current.length - 1] ?? -9), kr = mjuk(0.75, 1, FY.current)
    hreyf.current.sl = lerp(0.035, 0.1, kr) * (mjuk(0.16, 0.26, f) - mjuk(0.38, 0.56, f)); hreyf.current.ga = lerp(0.03, 0.07, kr) * (mjuk(0, 0.08, f) - mjuk(0.16, 0.3, f))
    hjarta.current?.scale.setScalar(FY.current); const v = VO.current, k = 1 + 0.13 * mjuk(0.2, 1, v); if (pok.current) { pok.current.scale.setScalar(k); pok.current.position.copy(MID).multiplyScalar(1 - k) }
    if (vok.current) { const h = 0.96 * k; vok.current.visible = v > 0.13; vok.current.scale.set(RAD.x * h, RAD.y * h * lerp(0.55, 1, mjuk(0.1, 0.9, v)), RAD.z * h); vok.current.position.set(MID.x, MID.y - RAD.y * h * (1 - lerp(0.55, 1, mjuk(0.1, 0.9, v))), MID.z) }
    e.vokvi.opacity = 0.25 * mjuk(0.1, 0.9, v); if (nal.current) { nal.current.visible = NA.current > 0.02; nal.current.position.set(lerp(-0.5, 0, NA.current), lerp(-0.4, 0, NA.current), 0) }
  })
  const bolur = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))
  const lina = (x: number, t: number) => { const tt = t - (4.6 - x) / 2.1, h = lerp(0.45, 1, mjuk(0.75, 1, FY.current)), S = ST.current; let y = 0; for (const b of sl.current) { const q = tt - b; if (q < -0.1 || q > 0.8) continue; y += h * (0.13 * bolur(q, 0.04, 0.026) - 0.07 * S * (mjuk(0.08, 0.1, q) - mjuk(0.13, 0.15, q)) - 0.09 * bolur(q, 0.15, 0.012) + 0.85 * bolur(q, 0.18, 0.014) - 0.2 * (1 - S) * bolur(q, 0.21, 0.013) + 0.2 * S * (mjuk(0.185, 0.21, q) - mjuk(0.34, 0.46, q)) + 0.17 * bolur(q, 0.38, 0.05)) } return y }
  const virk = stig || s
  return <group position={sima ? [0, 0.72, 0] : [0.75, 0.55, 0]} scale={sima ? 0.52 : 1}>
    <group rotation={[0.08, -0.12, 0]} scale={HK} position={[0, 0.45, 0]}>
      <group ref={hjarta}>
        {hlutar.map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={hreyf} />)}
        <Eintok n={F.length} geo={G.thrad} efni={fib} f={(i, o, t) => { const k = mjuk(slembi(i, 72) * 0.6, slembi(i, 72) * 0.6 + 0.4, FI.current); if (k < 0.04) return false; o.position.copy(F[i].p).multiplyScalar(1 - hreyf.current.sl * 0.5); o.quaternion.copy(F[i].r); o.rotateZ(0.12 * Math.sin(t * 2 + i)); const l = (0.07 + 0.08 * slembi(i, 73)) * k; o.scale.set(l * 0.75, l, l * 0.75) }} />
      </group>
      <group ref={pok}>
        <mesh geometry={G.poki} material={himna} raycast={() => null} /><mesh geometry={G.brun} material={brun} raycast={() => null} />
        {/* Fíbrín á innra borði gollurshússins, sést við brúnirnar */}
        <Eintok n={90} geo={G.thrad} efni={fib} f={(i, o) => { const k = mjuk(slembi(i, 74) * 0.6, slembi(i, 74) * 0.6 + 0.4, FI.current); if (k < 0.04) return false; const h = i % 2, ph = h ? 2 * Math.PI + OP - 0.5 * slembi(i, 75) : Math.PI - OP + 0.5 * slembi(i, 75); o.position.copy(poki(ph, 0.6 + 2.2 * slembi(i, 76), 0.97)); o.rotation.z = Math.atan2(MID.y - o.position.y, MID.x - o.position.x) - Math.PI / 2 + (slembi(i, 77) - 0.5) * 1.6; const l = 0.1 * k; o.scale.set(l * 0.7, l, l * 0.7) }} />
      </group>
      <mesh ref={vok} geometry={G.kula} material={e.vokvi} renderOrder={6} raycast={() => null} />
      <Agnir n={70} litur="#ffd98a" ljos={0.3} f={(i, t, o) => { if (slembi(i, 79) > VO.current || VO.current < 0.2) return false; const ph = 0.5 + 2.1 * slembi(i, 80) + 0.1 * Math.sin(t * 0.4 + i), th = 0.7 + 1.9 * slembi(i, 81) + 0.06 * Math.cos(t * 0.5 + i); o.position.copy(poki(ph, th, 1.12)); o.scale.setScalar(0.009) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Eintok n={46} geo={G.veira} efni={e.veira} f={(i, o, t) => { if (slembi(i, 82) > VE.current) return false; o.position.copy(poki(0.45 + 2.25 * slembi(i, 83) + 0.05 * Math.sin(t * 0.7 + i), 0.7 + 1.9 * slembi(i, 84), 1.0)); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.021) }} />
      <Eintok n={30} geo={bf.eitilfruma} efni={eit} f={(i, o, t) => { if (slembi(i, 85) > ON.current) return false; o.position.copy(poki(0.4 + 2.35 * slembi(i, 86) + 0.06 * Math.sin(t * 0.5 + i), 0.65 + 2 * slembi(i, 87), 1.03)); o.rotation.set(i, t * 0.3 + i, 0); o.scale.setScalar(0.036) }} />
      {/* Nál að neðan sem tæmir gollurshúsið */}
      <group ref={nal}><mesh material={e.stal} position={[-0.42, -0.74, 0.42]} rotation={[0, 0, -0.85]} raycast={() => null}><cylinderGeometry args={[0.012, 0.012, 0.62, 16]} /></mesh>
        <Agnir n={14} litur="#ffcf6a" ljos={0.4} f={(i, t, o) => { if (NA.current < 0.8) return false; const u = (i / 14 + t * 0.35) % 1; o.position.set(lerp(-0.18, -0.68, u), lerp(-0.54, -0.96, u), 0.44); o.scale.setScalar(0.017 * Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir></group>
      <Merki position={sima ? [0.1, 0.86, 0.3] : [-0.5, a.vo > 0.5 ? -0.45 : 0.02, 0.3]} hlid={sima ? 0 : -70} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
      {!sima && <Merki position={[0.74, -0.2, 0.1]} hlid={70} texti="Gollurshús" flokkur="lina daufur" />}
    </group>
    <group position={[0, -3.1, 1]}>
      <Agnir n={N} litur="#ffd9a0" ljos={0.6} f={(i, _t, o) => { const br = 8.8 / N, x = -4.4 + i * br, y0 = lina(x, T.current), dy = lina(x + br, T.current) - y0; o.position.set(x + br / 2, y0 + dy / 2, 0); o.rotation.z = Math.atan2(dy, br) - Math.PI / 2; o.scale.y = Math.hypot(br, dy) + 0.015 }}><cylinderGeometry args={[0.024, 0.024, 1, 8]} /></Agnir>
      <Merki position={[-3.7, 0.7, 0]} texti={a.rit} flokkur={a.st > 0.35 ? 'fremst' : 'daufur'} />
    </group>
  </group>
}
