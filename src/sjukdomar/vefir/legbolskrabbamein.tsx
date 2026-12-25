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
import { Gluggi, hnudur } from './sameiginlegt/gluggi'

/** es: estrógen. pr: prógesterón. of: ofvöxtur slímunnar. af: afbrigðilegar frumur. kr: stærð meinsins. inn: vöxtur út í vöðvann og í eitla. bl: blæðing. tek: legið er tekið. */
const STIG = [
  { es: 0.45, pr: 0.6, of: 0, af: 0, kr: 0, inn: 0, bl: 0, tek: 0, merki: 'Slímhúðin helst þunn', nar: 'Kirtlar með bil á milli' },
  { es: 1, pr: 0.04, of: 0.5, af: 0, kr: 0, inn: 0, bl: 0.25, tek: 0, merki: 'Slímhúðin þykknar', nar: 'Kirtlum fjölgar' },
  { es: 1, pr: 0.04, of: 1, af: 0.6, kr: 0.12, inn: 0, bl: 0.4, tek: 0, merki: 'Ofvöxtur í slímhúðinni', nar: 'Afbrigðilegar frumur' },
  { es: 0.8, pr: 0.04, of: 1, af: 1, kr: 0.62, inn: 0, bl: 1, tek: 0, merki: 'Meinið blæðir', nar: 'Kirtlarnir renna saman' },
  { es: 0.6, pr: 0.04, of: 0.8, af: 1, kr: 1, inn: 1, bl: 1, tek: 0, merki: 'Meinið vex út í vöðvann', nar: 'Frumurnar fylla allt' },
  { es: 0.2, pr: 0, of: -1, af: 0, kr: 0, inn: 0, bl: 0, tek: 1, merki: 'Legið hefur verið tekið', nar: 'Engin legslíma eftir' },
  { es: 0.6, pr: 1, of: -0.35, af: 0, kr: 0, inn: 0, bl: 0, tek: 0, merki: 'Slímhúðin þynnist', nar: 'Færri og minni kirtlar' },
]
/** Kirtlar í stækkuðu myndinni: x, y og stærð. Fyrstu sjö eru þeir sem fyrir eru. */
const KI: P3[] = [[-0.45, 0.42, 1], [0.12, 0.55, 1], [0.58, 0.22, 0.95], [-0.62, -0.18, 1], [0.05, 0.02, 1], [-0.2, -0.58, 1], [0.45, -0.45, 1], [-0.16, 0.33, 0.85], [0.36, 0.33, 0.85], [-0.3, -0.12, 0.9], [0.38, -0.08, 0.85], [0.14, -0.33, 0.9], [-0.52, -0.5, 0.8], [0.68, -0.14, 0.75], [-0.72, 0.16, 0.8], [-0.2, 0.7, 0.75], [0.13, -0.76, 0.75], [0.43, 0.63, 0.7]]
const NF = 11, FR = KI.flatMap((_, k) => Array.from({ length: NF }, (_, i) => ({ k, w: (i / NF) * Math.PI * 2 + k })))
/** Hnúðar í slímhúðinni meðfram legholinu. */
const HN = Array.from({ length: 40 }, (_, i) => { const m = i % 2 ? 1 : -1, u = slembi(i, 1), y = lerp(-1.15, -4.2, u); return { x: i % 5 === 0 ? (slembi(i, 2) - 0.5) * 2 : m * lerp(1.25, 0.22, mjuk(0, 1, u)), y: i % 5 === 0 ? -1.12 - 0.15 * slembi(i, 3) : y, r: 0.2 + 0.16 * slembi(i, 4), m: slembi(i, 5) * 0.6 } })
/** Æxlið: hnúðar sem vaxa frá slímunni og út í vöðvann. d er fjarlægð frá upphafsstaðnum. */
const AE = Array.from({ length: 44 }, (_, i) => { const w = i * 2.4, r = Math.sqrt(slembi(i, 6)); return { w, r, d: r * 0.8 + 0.2 * slembi(i, 7), s: 0.24 + 0.2 * slembi(i, 8), z: slembi(i, 9) } })
const EITLAR: P3[] = [[3.45, -1.9, 0], [3.85, -3.2, 0.1], [3.4, -4.5, 0]]
const VAED = EITLAR.map((e, i) => new THREE.CatmullRomCurve3([new THREE.Vector3(1.75, -1.6 - i * 0.55, 0.1), new THREE.Vector3(2.5, -1.75 - i * 0.75, 0.25), new THREE.Vector3(...e)]))
/** Leg í þverskurði og stækkuð mynd af kirtlunum í legslímunni. */
export function Legbolur({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('kven'), bf = useNet('blodfrumur'), v = useMemo(() => new THREE.Vector3(), [])
  const ES = useMjukt(a.es, 0.8), PR = useMjukt(a.pr, 0.8), OF = useMjukt(a.of, 0.6), AF = useMjukt(a.af, 0.6), KR = useMjukt(a.kr, a.kr ? 0.5 : 2), INN = useMjukt(a.inn, a.inn ? 0.4 : 2), BL = useMjukt(a.bl, 0.8), TE = useMjukt(a.tek, 0.9), T = useRef(0), sl = useRef<THREE.Group>(null)
  const leg = useVef({ a: '#c85f66', b: '#8f3440', tid: 1.6, hryf: 0.015 }), legF = useVef({ a: '#d98a88', b: '#b05a60', tid: 2, hryf: 0.004, gljai: 0.35, brun: 0 }), slima = useVef({ a: '#c02a36', b: '#7a1424', tid: 3, hryf: 0.012, gljai: 0.8, tvihlida: true }), hn = useVef({ a: '#c8303c', b: '#861a2a', tid: 4, hryf: 0.03, gljai: 0.8 }), mein = useVef({ a: '#9a5aa4', b: '#5c2a6c', tid: 4, hryf: 0.04, gljai: 0.6 }), eitill = useVef({ a: '#c0a868', b: '#86703c', tid: 3, hryf: 0.02 }), vessi = useVef({ a: '#8aa07c', b: '#5c7050', tid: 3, hryf: 0.01 })
  const heil = useVef({ a: '#e0a098', b: '#b06a68', tid: 5, hryf: 0.02, gljai: 0.4 }), veik = useVef({ a: '#b080b8', b: '#74447e', tid: 5, hryf: 0.03, gljai: 0.4 })
  const E = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.4, ...x }); return { kj: m('#6a3a6c'), kv: m('#3a1a58'), hol: m('#4c1c2c', { roughness: 0.8 }), stod: m('#8c5a64') } }, [])
  const G = useMemo(() => ({ hnudur: hnudur(3), kula: new THREE.SphereGeometry(1, 20, 16), fr: new THREE.IcosahedronGeometry(1, 4), baun: new THREE.CapsuleGeometry(0.3, 0.42, 10, 24), aed: VAED.map((c) => new THREE.TubeGeometry(c, 30, 0.05, 10)) }), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const hringur = n === 0 ? 0.07 * Math.sin(T.current * 0.8) : 0
    sl.current?.scale.set(0.94 + 0.2 * Math.max(-0.7, OF.current) + hringur, 1, 1)
    const o = 1 - 0.88 * mjuk(0, 1, TE.current), gegn = o < 0.99
    for (const m of [leg, legF, slima]) { if (m.transparent !== gegn) { m.transparent = gegn; m.depthWrite = !gegn; m.needsUpdate = true } m.opacity = o }
  })
  /** Hve stór kirtillinn er. Nýir kirtlar birtast þegar slíman ofvex. */
  const st = (k: number) => { const f = OF.current; if (f < -0.5) return Math.max(0, 1 + (f + 0.5) * 2); if (f < 0) return k < 5 ? 1 + f * 0.9 : Math.max(0, 1 + f * 3); return k < 7 ? 1 + 0.14 * f * Math.sin(k * 3) : mjuk((k - 7) / 11 * 0.8, (k - 7) / 11 * 0.8 + 0.2, f) }
  const veikur = (i: number) => slembi(i, 11) < AF.current * 1.02 - 0.01
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.1, 0] : [4.1, 0.45, 0], IK = sima ? 1 : 1.1
  const fruma = (i: number, o: THREE.Object3D, kj: boolean) => { const f = FR[i], [x, y, q] = KI[f.k], k = st(f.k) * q, vk = veikur(i), oj = vk ? 1 + 0.22 * Math.sin(f.w * 3 + f.k) : 1, r = (kj ? 0.142 : 0.128) * k * oj; if (k < 0.05) return false; const px = x + Math.cos(f.w) * r, py = y + Math.sin(f.w) * r; if (Math.hypot(px, py) > 0.9) return false; o.position.set(px, py, kj ? 0.12 : 0.04); o.rotation.z = f.w; if (kj) { const m = vk ? 0.034 : 0.021; o.scale.set(m * 1.25 * k, m * k, 0.02) } else o.scale.set(0.068 * k, 0.046 * k, 0.06) }
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={sima ? [-0.35, 2.35, 0] : [-0.55, 2.5, 0]} scale={0.63}>
      <mesh geometry={g.leg} material={leg} raycast={() => null} /><mesh geometry={g.leg_flotur} material={legF} raycast={() => null} /><group ref={sl}><mesh geometry={g.slima} material={slima} raycast={() => null} /><mesh geometry={g.slima_flotur} material={slima} position={[0, 0, 0.012]} raycast={() => null} /></group>
      <Eintok n={HN.length} geo={G.hnudur} efni={hn} f={(i, o) => { const h = HN[i], k = mjuk(h.m, h.m + 0.4, OF.current * 1.05); if (k < 0.03) return false; o.position.set(h.x, h.y, 0.02); o.rotation.z = i; o.scale.set(h.r * k, h.r * k * 0.8, 0.16 * k) }} />
      <Eintok n={AE.length} geo={G.hnudur} efni={mein} f={(i, o, t) => { const e = AE[i], K = KR.current, k = mjuk(e.d * 0.75, e.d * 0.75 + 0.3, K * 1.05); if (k < 0.03) return false; const u = INN.current, R = lerp(0.75, 1.15, u); o.position.set(lerp(0.85, 1.35, u) + Math.cos(e.w) * e.r * R, -1.75 + Math.sin(e.w) * e.r * R * 0.85, 0.1 + 0.2 * e.z); o.rotation.set(i, i * 2, 0); o.scale.setScalar(e.s * k * (1 + 0.03 * Math.sin(t * 1.5 + i))) }} />
      {/* Blæðing niður leghálsinn */}
      <Agnir n={110} litur="#d02a34" ljos={0.25} r={0.075} f={(i, _t, o) => { const u = (slembi(i, 12) + T.current * 0.16) % 1; if (slembi(i, 13) > BL.current) return false; const y = lerp(-1.9, -7.7, u), br = lerp(1, 0.14, mjuk(-2, -5, y)); o.position.set((slembi(i, 14) - 0.5) * 1.5 * br + 0.3 * (1 - u), y, 0.24); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
      {/* Eitlar og leiðin þangað */}
      {G.aed.map((x, i) => <mesh key={i} geometry={x} material={vessi} raycast={() => null} />)}
      <Eintok n={3} geo={G.baun} efni={eitill} f={(i, o) => { o.position.set(...EITLAR[i]); o.rotation.z = 0.3 - i * 0.35 }} kyrr />
      <Eintok n={15} geo={G.hnudur} efni={mein} f={(i, o) => { const e = EITLAR[i % 3], k = mjuk(0.3 + 0.12 * (i % 3), 0.8 + 0.06 * (i % 3), INN.current); if (k < 0.03) return false; o.position.set(e[0] + (slembi(i, 15) - 0.5) * 0.36, e[1] + (slembi(i, 16) - 0.5) * 0.6, 0.26); o.rotation.z = i; o.scale.setScalar(0.15 * k) }} />
      <Eintok n={24} geo={G.fr} efni={mein} f={(i, o, t) => { if (slembi(i, 17) > INN.current * 1.1 - 0.1) return false; const u = (slembi(i, 18) + t * 0.09) % 1; VAED[i % 3].getPointAt(u, v); o.position.set(v.x, v.y, v.z + 0.07); o.scale.setScalar(0.075 * Math.min(1, u * 8, (1 - u) * 6)) }} />
    </group>
    <Merki position={sima ? [1.15, -2.75, 0.8] : [-0.55, -2.75, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={sima ? [-1.55, 1.2, 0.3] : [-1.75, 1.2, 0.3]} hlid={sima ? 0 : -40} texti="Vöðvi" flokkur={sima ? 'daufur' : 'lina daufur'} /><Merki position={sima ? [1.75, 1.75, 0.3] : [1.62, 1.95, 0.3]} texti="Eitlar" flokkur="daufur" />
    <Gluggi p={IP} k={IK} sima={sima} botn="#8a4c58">
      <Eintok n={90} geo={G.fr} efni={E.stod} kyrr f={(i, o) => { const w = i * 2.399963, r = 0.88 * Math.sqrt((i + 0.5) / 90); o.position.set(Math.cos(w) * r, Math.sin(w) * r, -0.06); o.rotation.z = i * 1.3; o.scale.set(0.05, 0.022, 0.02) }} />
      <Eintok n={KI.length} geo={G.kula} efni={E.hol} f={(i, o) => { const [x, y, q] = KI[i], k = st(i) * q * (1 - 0.9 * mjuk(0.75, 1, KR.current)); if (k < 0.05) return false; o.position.set(x, y, 0.0); o.scale.set(0.1 * k, 0.1 * k, 0.05) }} />
      <Eintok n={FR.length} geo={G.fr} efni={heil} f={(i, o) => (veikur(i) ? false : fruma(i, o, false))} /><Eintok n={FR.length} geo={G.fr} efni={veik} f={(i, o) => (veikur(i) ? fruma(i, o, false) : false)} />
      <Eintok n={FR.length} geo={G.kula} efni={E.kj} f={(i, o) => (veikur(i) ? false : fruma(i, o, true))} /><Eintok n={FR.length} geo={G.kula} efni={E.kv} f={(i, o) => (veikur(i) ? fruma(i, o, true) : false)} />
      {/* Krabbameinsfrumur sem fylla bilið á milli kirtlanna */}
      {[0, 1].map((m) => <Eintok key={m} n={120} geo={m ? G.kula : G.fr} efni={m ? E.kv : veik} f={(i, o) => { const k = mjuk(0.35 + 0.4 * slembi(i, 19), 0.6 + 0.4 * slembi(i, 19), KR.current); if (k < 0.03) return false; const w = i * 2.399963 + 1, r = 0.87 * Math.sqrt((i + 0.5) / 120); o.position.set(Math.cos(w) * r, Math.sin(w) * r, m ? 0.155 : 0.07); o.rotation.z = i; if (m) o.scale.set(0.042 * k, 0.032 * k, 0.025); else o.scale.set(0.082 * k, 0.07 * k, 0.07) }} />)}
      {([[ES, 24, '#ffc04a'], [PR, 57, '#5ab0ff']] as const).map(([r, f, c]) => <Agnir key={f} n={34} litur={c} ljos={0.45} r={0.02} f={(i, t, o) => { if (slembi(i, f) > r.current) return false; const w = i * 2.4 + f + 0.25 * Math.sin(t * 0.3 + i), q = 0.86 * Math.sqrt(slembi(i, f + 1)); o.position.set(Math.cos(w) * q + 0.02 * Math.sin(t + i), Math.sin(w) * q + 0.02 * Math.cos(t * 0.8 + i), 0.24) }} />)}
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
