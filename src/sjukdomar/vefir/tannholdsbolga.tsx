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
import { Bordi } from './sameiginlegt/bordi'

/** sy: tannsýkla. st: tannsteinn. bo: bólga í tannholdinu. po: dýpt pokans. be: beintap. bl: blæðing. at: beinátfrumur að störfum. ho: tannholdið hopar. la: tönnin er laus. */
const STIG = [
  { sy: 0.06, st: 0, bo: 0, po: 0, be: 0, bl: 0, at: 0, ho: 0, la: 0, merki: 'Þétt upp að tönninni' },
  { sy: 0.7, st: 0, bo: 0.3, po: 0.05, be: 0, bl: 0, at: 0, ho: 0, la: 0, merki: 'Skán við tannholdið' },
  { sy: 1, st: 0.15, bo: 1, po: 0.18, be: 0, bl: 1, at: 0, ho: 0, la: 0, merki: 'Rautt og bólgið' },
  { sy: 1, st: 0.7, bo: 0.9, po: 0.6, be: 0.45, bl: 0.8, at: 1, ho: 0.15, la: 0.15, merki: 'Poki með bakteríum' },
  { sy: 1, st: 1, bo: 0.8, po: 1, be: 1, bl: 0.6, at: 1, ho: 0.5, la: 1, merki: 'Tönnin losnar' },
  { sy: 0.06, st: 0, bo: 0.02, po: 0, be: 0, bl: 0, at: 0, ho: 0, la: 0, merki: 'Bólgan hverfur alveg' },
  { sy: 0.08, st: 0, bo: 0.1, po: 0.18, be: 0.45, bl: 0, at: 0, ho: 0.6, la: 0, merki: 'Pokinn grynnist' },
]
type P2 = [number, number]
const spegla = (p: P2[]) => [...p, ...p.filter((q) => q[0] > 0.001).reverse().map(([x, y]) => [-x, y] as P2)]
const kr = (p: P2[], lokad = true) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], 0)), lokad, 'centripetal'), V2 = (c: THREE.CatmullRomCurve3, n = 200) => c.getSpacedPoints(n).map((p) => new THREE.Vector2(p.x, p.y))
/** Framtönn séð í þversniði. Krónan endar við y = 1. */
const HLID: P2[] = [[0, 3.05], [0.28, 3], [0.5, 2.72], [0.74, 2.1], [0.92, 1.5], [0.86, 1.02], [0.74, 0.7], [0.68, -0.2], [0.56, -1.2], [0.34, -2.1], [0.12, -2.42], [0, -2.45]]
const TONN = kr(spegla(HLID)), KRONA = kr(spegla([[0, 3.05], [0.28, 3], [0.5, 2.72], [0.74, 2.1], [0.92, 1.5], [0.87, 1.06], [0.74, 1.12], [0.62, 1.6], [0.42, 2.2], [0.2, 2.5], [0, 2.55]])), KVIKA = kr(spegla([[0, 1.9], [0.12, 1.75], [0.24, 1.1], [0.22, 0.2], [0.14, -1.2], [0.07, -2.3], [0, -2.35]]))
const SN = kr(HLID, false).getSpacedPoints(400)
/** Hálf breidd tannarinnar í hæðinni y. */
const TB = Array.from({ length: 121 }, (_, i) => { const y = lerp(-2.45, 3.05, i / 120); let b = SN[0], d = 9; for (const p of SN) { const q = Math.abs(p.y - y); if (q < d) { d = q; b = p } } return b.x })
const tonn = (y: number) => { if (y < -2.45) return 0; const k = Math.min(119.99, ((Math.min(3.05, y) + 2.45) / 5.5) * 120), i = Math.floor(k); return lerp(TB[i], TB[i + 1], k - i) }
const BILUN = 0.1, BEINBRUN = 0.62
export function Tannhold({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), SY = useMjukt(a.sy, 0.7), ST = useMjukt(a.st, 0.6), BO = useMjukt(a.bo, 0.7), PO = useMjukt(a.po, 0.6), BE = useMjukt(a.be, 0.45), BL = useMjukt(a.bl, 0.8), AT = useMjukt(a.at, 0.7), HOP = useMjukt(a.ho, 0.5), LA = useMjukt(a.la, 0.8), hopur = useRef<THREE.Group>(null), T = useRef(0)
  const beinef = useVef({ a: '#c8a87c', b: '#8c6a44', tid: 6, hryf: 0.02, gljai: 0.3, tvihlida: true }), gomur = useVef({ a: '#c8787c', b: '#985058', tid: 3, hryf: 0.008, gljai: 0.8, tvihlida: true }), hvb = useVef({ a: '#c0aed4', b: '#806ca0', tid: 4, hryf: 0.02, gljai: 0.4 }), bakt = useVef({ a: '#7ab84a', b: '#44702a', tid: 6, hryf: 0.02, gljai: 0.5 }), steinn = useVef({ a: '#a08c58', b: '#5c4a28', tid: 7, hryf: 0.05, gljai: 0.3 }), ata = useVef({ a: '#a04ab8', b: '#5c2478', tid: 4, hryf: 0.03, gljai: 0.7 })
  const e = useMemo(() => { const P = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.5, ...x }); return { gler: P('#b8b09a', { roughness: 0.18, clearcoat: 1 }), bein: P('#c0a064', { roughness: 0.5 }), kvika: P('#b8444c'), thrad: P('#c0a898', { roughness: 0.5 }), poki: P('#3a0e14', { roughness: 0.9, clearcoat: 0, side: THREE.DoubleSide }), roda: P('#d02028', { transparent: true, opacity: 0, roughness: 0.3, depthWrite: false, side: THREE.DoubleSide }), aed: P('#c02028'), kjarni: P('#2e1040'), skan: P('#a8a860', { transparent: true, opacity: 0.55, depthWrite: false }) } }, [])
  const G = useMemo(() => {
    const ex = (c: THREE.CatmullRomCurve3, d: number, b: number, z: number) => new THREE.ExtrudeGeometry(new THREE.Shape(V2(c)), { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b * 1.4, bevelSegments: 6, bevelOffset: -b }).translate(0, 0, z - d - b * 1.4)
    const aedar = [1, -1].flatMap((m) => [0, 1, 2].map((k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[1.95 - 0.1 * k, -2.9 + 0.2 * k], [1.86 - 0.08 * k, -1.2], [1.72 - 0.05 * k, 0.1 + 0.1 * k], [1.4 - 0.05 * k, 0.72 + 0.12 * k], [1.18 - 0.05 * k, 0.62 + 0.08 * k], [1.24 - 0.05 * k, 0.38 + 0.12 * k]].map(([x, y]) => new THREE.Vector3(m * x, y, 0.09 + 0.02 * k))), 60, 0.022, 8)))
    return { gler: ex(KRONA, 0.9, 0.06, 0.06), bein: ex(TONN, 0.95, 0.05, 0.02), kvika: ex(KVIKA, 0.05, 0.03, 0.09), aedar, kula: new THREE.SphereGeometry(1, 22, 16), stafur: new THREE.CapsuleGeometry(0.03, 0.07, 6, 10), thrad: new THREE.CapsuleGeometry(0.018, 1, 4, 8).rotateZ(Math.PI / 2), steinn: new THREE.IcosahedronGeometry(1, 2) }
  }, [])
  /** Efri brún tannholdsins, botn pokans og brún beinsins við tönnina. */
  const brun = () => 1.3 + 0.12 * BO.current - 0.75 * HOP.current, botn = () => lerp(1.08, -0.95, PO.current) - 0.1 * HOP.current, beinb = () => BEINBRUN - 1.95 * BE.current
  const l = () => BO.current * 5 + PO.current * 7 + BE.current * 11 + HOP.current * 3
  /** Ytra borð tannholdsins og beinsins. */
  const ytra = (y: number) => { const t = brun() - y; return tonn(brun()) + 0.05 + (0.62 + 0.14 * BO.current) * (1 - Math.exp(-t / 0.34)) + 0.17 * t * 0.42 + 0.05 * BO.current * Math.sin(y * 4) }
  const beinYtra = (y: number) => lerp(1.42, 1.72, mjuk(0.7, -2.6, y))
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current; if (hopur.current) { const v = 0.035 * LA.current * Math.sin(t * 2.6); hopur.current.rotation.z = v; hopur.current.position.set(-1.9 * v, 0.05 * LA.current * Math.abs(Math.sin(t * 2.6)), 0) }
    e.roda.opacity = 0.5 * BO.current * (0.9 + 0.1 * Math.sin(t * 3))
  })
  const spegill = (m: number, x0: number, y0: number, x1: number, y1: number): [number, number, number, number] => m > 0 ? [x1, y1, x0, y0] : [-x0, y0, -x1, y1]
  const gom = (m: number) => (u: number): [number, number, number, number] => { const y = lerp(-3.05, brun(), u), b = botn(), i = tonn(y) + (y > b ? 0.02 + (0.05 + 0.17 * PO.current) * mjuk(b, b + 0.35, y) : 0), o = Math.max(i + 0.02, ytra(y)); return spegill(m, u > 0.995 ? (i + o) / 2 : i, y, u > 0.995 ? (i + o) / 2 : o, y) }
  const bein = (m: number) => (u: number): [number, number, number, number] => { const h = beinb(), yst = Math.min(BEINBRUN, h + 0.75 * BE.current), y = lerp(-3.05, yst, u), o = beinYtra(y), i = tonn(y) + BILUN + mjuk(h - 0.12, yst + 0.05, y) * (o - tonn(y) - BILUN) * 0.92, r = 0.1 * mjuk(0.93, 1, u); return spegill(m, Math.min(i + r, o - 0.02), y, o - r, y) }
  /** Staður á yfirborði tannarinnar, frá botni pokans og upp fyrir tannholdið. */
  const skan = (i: number, k: number): [number, number, number] => { const m = i % 2 ? 1 : -1, y = lerp(botn() + 0.06, 1.62, slembi(i, k)); return [m * (tonn(y) + 0.035), y, m] }
  const virk = stig || s
  return <group position={sima ? [0.1, 0.85, 0] : [1.35, 0.05, 0]} rotation={[0.06, sima ? -0.08 : -0.16, 0]} scale={sima ? 0.62 : 1.06}>
    <group ref={hopur}>
      <mesh geometry={G.bein} material={e.bein} raycast={() => null} /><mesh geometry={G.gler} material={e.gler} raycast={() => null} /><mesh geometry={G.kvika} material={e.kvika} raycast={() => null} />
    </group>
    {[1, -1].map((m) => <group key={m}>
      <group position={[0, 0, -0.04]}><Bordi n={130} m={12} dypt={1} bunga={0.07} f={gom(m)} efni={gomur} lykill={l} /></group>
      {/* Roðinn liggur yfir efsta hluta tannholdsins */}
      <group position={[0, 0, 0.012]}><Bordi n={60} m={10} dypt={0} bunga={0.07} f={(u) => { const y = lerp(Math.min(botn(), 0.9) - 0.5, brun() - 0.03, u), q = gom(m)((y + 3.05) / (brun() + 3.05)), k = mjuk(0, 0.4, u); return m > 0 ? [lerp(q[2], q[0], k), y, q[2], y] : [q[0], y, lerp(q[0], q[2], k), y] }} efni={e.roda} lykill={l} rod={3} /></group>
      <group position={[0, 0, 0.05]}><Bordi n={90} m={10} dypt={1} bunga={0.04} f={bein(m)} efni={beinef} lykill={l} /></group>
    </group>)}
    {/* Beinið fyrir neðan rótina */}
    <group position={[0, 0, 0.04]}><Bordi n={40} m={8} dypt={1} bunga={0.03} f={(u) => { const x = lerp(1.7, -1.7, u); return [x, -2.62 + 0.5 * mjuk(0.1, 1, Math.abs(x)) , x, -3.05] }} efni={beinef} lykill={() => 1} /></group>
    {/* Þræðirnir sem halda tönninni */}
    <Eintok n={92} geo={G.thrad} efni={e.thrad} f={(i, o) => { const m = i % 2 ? 1 : -1, y = lerp(-2.2, BEINBRUN + 0.32, Math.floor(i / 2) / 45), h = beinb(); if (y > h + 0.34 || y > botn() - 0.05) return false; const x0 = tonn(y) - 0.02, x1 = tonn(y) + BILUN + (y > h ? 0.12 : 0.02); o.position.set((m * (x0 + x1)) / 2, y - 0.02, 0.1); o.rotation.z = -m * 0.35; o.scale.set((x1 - x0) * 1.05, 1.1, 1.1) }} />
    {G.aedar.map((g, i) => <mesh key={i} geometry={g} material={e.aed} raycast={() => null} />)}
    {/* Tannsýkla og tannsteinn */}
    <Eintok n={90} geo={G.kula} efni={e.skan} rod={4} f={(i, o) => { const k = mjuk(slembi(i, 1) * 0.7, slembi(i, 1) * 0.7 + 0.3, SY.current); if (k < 0.04) return false; const [x, y] = skan(i, 2); o.position.set(x, y, 0.02 - 0.6 * slembi(i, 3)); o.scale.set(0.07, 0.13, 0.13).multiplyScalar(k) }} />
    <Eintok n={170} geo={G.stafur} efni={bakt} f={(i, o, t) => { if (slembi(i, 4) > SY.current) return false; const [x, y, m] = skan(i, 5); o.position.set(x + m * (0.02 + 0.09 * slembi(i, 6)), y + 0.01 * Math.sin(t * 2 + i), 0.12 - 0.3 * slembi(i, 7)); o.rotation.set(0, 0, i * 1.7 + 0.2 * Math.sin(t + i)); o.scale.setScalar(slembi(i, 8) > 0.5 ? 1 : 0.8) }} />
    <Eintok n={44} geo={G.steinn} efni={steinn} f={(i, o) => { const k = mjuk(slembi(i, 9) * 0.7, slembi(i, 9) * 0.7 + 0.3, ST.current); if (k < 0.04) return false; const m = i % 2 ? 1 : -1, y = lerp(botn() + 0.25, 1.42, slembi(i, 10)); o.position.set(m * (tonn(y) + 0.01), y, 0.08 - 0.5 * slembi(i, 11)); o.rotation.set(i, i * 2, 0); o.scale.set(0.055, 0.1, 0.1).multiplyScalar(k) }} />
    {/* Daufkyrningar fara úr æðunum og út í pokann */}
    <Eintok n={30} geo={bf.neutrofill} efni={hvb} f={(i, o, t) => { if (slembi(i, 12) > BO.current) return false; const m = i % 2 ? 1 : -1, u = (slembi(i, 13) + t * 0.05) % 1, y = lerp(botn(), brun() - 0.15, slembi(i, 14)); o.position.set(m * lerp(ytra(y) - 0.12, tonn(y) + 0.07, u), y + 0.05 * Math.sin(u * 9 + i), 0.13); o.rotation.set(i, t * 0.2 + i, 0); o.scale.setScalar(0.085 * Math.min(1, u * 7, (1 - u) * 9)) }} />
    <Agnir n={36} litur="#e0202a" ljos={0.25} f={(i, t, o) => { if (slembi(i, 15) > BL.current) return false; const m = i % 2 ? 1 : -1, u = (slembi(i, 16) + t * 0.13) % 1, y0 = brun(); if (u < 0.35) { const q = u / 0.35; o.position.set(m * (tonn(y0) + 0.09), y0 - 0.35 * (1 - q), 0.14) } else { const q = (u - 0.35) / 0.65, y = y0 - 0.9 * q * q; o.position.set(m * (Math.max(tonn(y0) + 0.1, ytra(y) + 0.03)), y + 0.03, 0.12 - 0.15 * slembi(i, 17)) } o.rotation.set(t + i, i, 0); o.scale.setScalar(0.07 * Math.min(1, u * 9, (1 - u) * 5)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Beinátfrumur éta beinbrúnina */}
    {[1, -1].flatMap((m) => [0, 1].map((k) => <Atfruma key={`${m}${k}`} m={m} k={k} afl={AT} stad={() => { const h = beinb(), y = h + (k ? 0.52 : 0.13) * (0.4 + BE.current), i = tonn(y) + BILUN; return [m * (i + (k ? 0.42 : 0.16)), y + 0.04] }} efni={ata} kjarni={e.kjarni} geo={G.kula} />))}
    <Agnir n={40} litur="#d8c49a" ljos={0.2} f={(i, t, o) => { if (slembi(i, 18) > AT.current) return false; const m = i % 2 ? 1 : -1, u = (slembi(i, 19) + t * 0.2) % 1, h = beinb(); o.position.set(m * (tonn(h) + 0.18 + 0.4 * slembi(i, 20) + 0.1 * Math.sin(i + u * 3)), h + 0.05 + 0.6 * u, 0.2); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.03 * Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
    <Merki position={(a.la === 1 ? [0.45, 2.3, 0.3] : a.po > 0.5 ? [tonn(0.5) + 0.1, 0.45, 0.3] : [1.05, 1.28 - 0.45 * a.ho, 0.3]) as [number, number, number]} hlid={sima ? 0 : 130} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
    {a.at === 1 && !sima && <Merki position={[tonn(0) + 0.35, BEINBRUN - 1.95 * a.be + 0.2, 0.35]} hlid={150} texti="Beinátfruma" flokkur="lina" />}
    {!sima && <><Merki position={[-0.6, 1.9, 0.2]} hlid={-110} texti="Glerungur" flokkur="lina daufur" /><Merki position={[-1.45, 0.35, 0.2]} hlid={-80} texti="Tannhold" flokkur="lina daufur" /><Merki position={[-1.3, -1.9, 0.2]} hlid={-95} texti="Kjálkabein" flokkur="lina daufur" /><Merki position={[0.72, -1.55, 0.25]} hlid={170} texti="Festiþræðir" flokkur="lina daufur" /></>}
  </group>
}
/** Stór fruma með mörgum kjörnum sem liggur á beininu. */
function Atfruma({ m, k, afl, stad, efni, kjarni, geo }: { m: number; k: number; afl: React.RefObject<number>; stad: () => [number, number]; efni: THREE.Material; kjarni: THREE.Material; geo: THREE.BufferGeometry }) {
  const g = useRef<THREE.Group>(null), T = useRef(k * 2)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const q = g.current; if (!q) return; const [x, y] = stad(), v = afl.current; q.visible = v > 0.04; q.position.set(x + 0.03 * Math.sin(T.current * 0.8), y, 0.2); q.scale.set(v * (1 + 0.05 * Math.sin(T.current * 1.7)), v, v); q.rotation.z = m * 0.5 })
  return <group ref={g}><mesh geometry={geo} material={efni} scale={[0.2, 0.12, 0.12]} raycast={() => null} />{[[-0.09, 0.03], [0, 0.05], [0.09, 0.025], [0.04, -0.02], [-0.05, -0.025]].map(([x, y], i) => <mesh key={i} geometry={geo} material={kjarni} position={[x, y, 0.1]} scale={[0.032, 0.028, 0.02]} raycast={() => null} />)}</group>
}
