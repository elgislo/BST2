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
import { Gluggi } from './sameiginlegt/gluggi'

/** st: stærð hnútanna. es: hormón frá eggjastokkum. ef: millifrumuefni. bl: blæðing. sl: þykkt slímunnar. lo: lokaðar slagæðar. ly: hormónalykkja. or: ör eftir aðgerð. in: hnúturinn undir slímhúðinni. */
const STIG = [
  { st: 0, es: 0.8, ef: 0.1, bl: 0.12, sl: 0, lo: 0, ly: 0, or: 0, in: 1, merki: 'Jafn og samfelldur vöðvi', nar: 'Frumurnar liggja samsíða' },
  { st: 0.22, es: 0.8, ef: 0.35, bl: 0.12, sl: 0, lo: 0, ly: 0, or: 0, in: 1, merki: 'Litlir hnútar í vöðvanum', nar: 'Ein fruma fjölgar sér' },
  { st: 0.62, es: 1, ef: 0.8, bl: 0.5, sl: 0.1, lo: 0, ly: 0, or: 0, in: 1, merki: 'Hnútarnir stækka', nar: 'Knippin liggja í hvirflum' },
  { st: 1, es: 1, ef: 1, bl: 1, sl: 0.15, lo: 0, ly: 0, or: 0, in: 1, merki: 'Hnútur ýtir á legholið', nar: 'Mikið efni á milli frumnanna' },
  { st: 0.5, es: 0.06, ef: 0.9, bl: 0, sl: -0.45, lo: 0, ly: 0, or: 0, in: 0.8, merki: 'Hnútarnir skreppa saman', nar: 'Lítið af hormónum' },
  { st: 0.6, es: 1, ef: 1, bl: 0.25, sl: 0.05, lo: 1, ly: 0, or: 0, in: 0.8, merki: 'Agnir loka slagæðunum', nar: 'Frumurnar fá ekki blóð' },
  { st: 0, es: 0.8, ef: 0.1, bl: 0.15, sl: 0, lo: 0, ly: 0, or: 1, in: 1, merki: 'Hnútarnir eru farnir', nar: 'Venjulegur vöðvi eftir' },
  { st: 0.78, es: 0.25, ef: 1, bl: 0.12, sl: -0.3, lo: 0, ly: 0, or: 0, in: 0.9, merki: 'Blæðingin minnkar', nar: 'Minna af hormónum' },
  { st: 0.8, es: 1, ef: 1, bl: 0.2, sl: -0.5, lo: 0, ly: 1, or: 0, in: 0.12, merki: 'Lykkjan þynnir slímhúðina', nar: 'Hnútarnir eru enn þarna' },
]
/** Hnútarnir: staður, stærð og hvert þeir færast þegar þeir stækka. Sá þriðji er undir slímhúðinni. */
const HN: { p: P3; r: number; ut: [number, number]; f: number }[] = [
  { p: [1.72, -1.75, 0], r: 0.78, ut: [0.12, 0], f: 0 }, { p: [-1.75, -0.2, 0], r: 1.05, ut: [-0.55, 0.55], f: 2 }, { p: [0.1, -0.85, 0], r: 0.66, ut: [0.02, -0.5], f: 4 }, { p: [-1.65, -2.75, 0], r: 0.46, ut: [-0.05, 0], f: 1 },
]
const AED: P3[][] = [[[3.9, -4.9, 0.1], [3, -3.7, 0.25], [2.75, -2.6, 0.3], [2.2, -1.95, 0.35]], [[-3.9, -4.9, 0.1], [-3, -3.6, 0.25], [-2.8, -1.9, 0.3], [-2.45, -0.85, 0.35]], [[2.75, -2.6, 0.3], [2.85, -1.1, 0.3], [1.7, -0.1, 0.3], [0.45, -0.7, 0.3]], [[-3, -3.6, 0.25], [-2.6, -3.1, 0.3], [-1.9, -2.85, 0.3]]]
/** Hvirflar sléttvöðvans teiknaðir sem strokur sem elta svið með nokkrum miðjum. */
const hvirflar = (f: number) => {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d')!; x.fillStyle = '#cf9f8c'; x.fillRect(0, 0, 512, 512)
  const M = Array.from({ length: 4 }, (_, i) => ({ x: 130 + 250 * slembi(i + f * 9, 1), y: 130 + 250 * slembi(i + f * 9, 2), s: i % 2 ? 1 : -1 }))
  for (let i = 0; i < 1500; i++) {
    let px = 512 * slembi(i + f * 900, 3), py = 512 * slembi(i + f * 900, 4); x.beginPath(); x.moveTo(px, py)
    for (let k = 0; k < 11; k++) { let dx = 0, dy = 0; for (const m of M) { const a = px - m.x, b = py - m.y, w = 1 / (a * a + b * b + 300); dx += -b * w * m.s; dy += a * w * m.s } const l = Math.hypot(dx, dy) || 1; px += (dx / l) * 6; py += (dy / l) * 6; x.lineTo(px, py) }
    x.lineWidth = 1.5 + 3 * slembi(i, 5); x.strokeStyle = ['rgba(128,58,58,.55)', 'rgba(244,214,190,.6)', 'rgba(178,104,92,.5)'][i % 3]; x.stroke()
  }
  const q = x.createRadialGradient(256, 256, 190, 256, 256, 256); q.addColorStop(0, 'rgba(120,50,50,0)'); q.addColorStop(1, 'rgba(120,50,50,.6)'); x.fillStyle = q; x.fillRect(0, 0, 512, 512)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t
}
const NF = 96
/** Leg í þverskurði með vöðvahnútum og stækkuð mynd af vöðvafrumunum. */
export function Legvodvi({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('kven'), v = useMemo(() => new THREE.Vector3(), [])
  const ST = useMjukt(a.st, a.st ? 0.55 : 2), ES = useMjukt(a.es, 0.8), EF = useMjukt(a.ef, 0.6), BL = useMjukt(a.bl, 0.8), SL = useMjukt(a.sl, 0.6), LO = useMjukt(a.lo, 0.8), LY = useMjukt(a.ly, 1), OR = useMjukt(a.or, 0.8), IN = useMjukt(a.in, 0.8), T = useRef(0), sl = useRef<THREE.Group>(null), lykkja = useRef<THREE.Group>(null)
  const leg = useVef({ a: '#c85f66', b: '#8f3440', tid: 1.6, hryf: 0.015 }), legF = useVef({ a: '#d98a88', b: '#b05a60', tid: 2, hryf: 0.004, gljai: 0.35, brun: 0 }), slima = useVef({ a: '#c02a36', b: '#7a1424', tid: 3, hryf: 0.003, gljai: 0.6, tvihlida: true }), fr = useVef({ a: '#c8626a', b: '#8c343e', tid: 5, hryf: 0.02, gljai: 0.4 })
  const E = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.4, ...x })
    return { hn: HN.map((h) => m('#ffffff', { map: hvirflar(h.f), roughness: 0.6, envMapIntensity: 0.2, clearcoat: 0.25 })), aed: m('#c83038'), kj: m('#4a1c40'), kol: m('#ecdcc0', { roughness: 0.6 }), ogn: m('#c8c4b4', { envMapIntensity: 0.2, clearcoat: 0.2 }), plast: m('#e8eef4', { roughness: 0.25 }), hylki: m('#8ad0c8'), or: m('#f0d0c4') }
  }, [])
  const G = useMemo(() => {
    const hnutur = new THREE.SphereGeometry(1, 56, 40), P = hnutur.attributes.position, U = hnutur.attributes.uv; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + 0.025 * Math.sin(x * 4 + 1) * Math.cos(y * 5); U.setXY(i, 0.5 + x * 0.5, 0.5 + y * 0.5); P.setXYZ(i, x * k, y * k, z) } hnutur.computeVertexNormals()
    const c = AED.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))))
    return { hnutur, c, aed: c.map((k, i) => new THREE.TubeGeometry(k, 40, i > 1 ? 0.065 : 0.085, 12)), kula: new THREE.SphereGeometry(1, 20, 16), spola: (() => { const q = new THREE.SphereGeometry(1, 16, 14), R = q.attributes.position; for (let i = 0; i < R.count; i++) { const x = R.getX(i), k = Math.pow(1 - Math.abs(x), 0.35); R.setXYZ(i, x, R.getY(i) * k, R.getZ(i) * k) } q.computeVertexNormals(); return q })(), kol: new THREE.CapsuleGeometry(0.009, 0.2, 3, 6).rotateZ(Math.PI / 2), stong: new THREE.CapsuleGeometry(0.06, 1.7, 6, 14), armar: new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.75, -0.12, 0), new THREE.Vector3(0, 0.16, 0), new THREE.Vector3(0.75, -0.12, 0)), 30, 0.055, 12), hylki: new THREE.CapsuleGeometry(0.11, 0.85, 6, 16), thradur: new THREE.CapsuleGeometry(0.018, 3.3, 4, 8), ar: new THREE.CapsuleGeometry(0.035, 0.5, 5, 10) }
  }, [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); sl.current?.scale.set(1 + 0.2 * SL.current + (n === 0 ? 0.03 * Math.sin(T.current * 0.8) : 0), 1, 1); if (lykkja.current) { lykkja.current.visible = LY.current > 0.03; lykkja.current.position.y = -0.55 + 1.5 * (LY.current - 1); lykkja.current.scale.setScalar(Math.min(1, LY.current * 1.5)) } })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.1, 0] : [4.1, 0.45, 0], IK = sima ? 1 : 1.1
  const hstaerd = (i: number) => { const h = HN[i], k = i === 2 ? ST.current * IN.current : ST.current; return h.r * mjuk(0, 1, 0.12 + k * 0.88) * (k < 0.02 ? 0 : 1) }
  /** Vöðvafruma í glugganum. Samsíða í heilum vöðva, í hvirfli um tvær miðjur í hnútnum. */
  const fruma = (i: number, o: THREE.Object3D, kj: boolean, t: number) => {
    const w = i * 2.399963, r = 0.84 * Math.sqrt((i + 0.5) / NF), e = EF.current, h = mjuk(0.15, 0.75, e), x = Math.cos(w) * r, y = Math.sin(w) * r; if (slembi(i, 21) < 0.42 * mjuk(0.5, 1, e)) return false
    const m = x + y * 0.3 < 0 ? [-0.38, 0.16] : [0.4, -0.12], horn = Math.atan2(y - m[1], x - m[0]) + Math.PI / 2, d = Math.atan2(Math.sin(2 * (horn - 0.35)), Math.cos(2 * (horn - 0.35))) / 2, k = lerp(0.9, 1, Math.min(1, ES.current)) * (1 - 0.25 * LO.current) * (r > 0.68 ? 0.62 : 1)
    o.position.set(x, y, (kj ? 0.09 : 0.02) + 0.05 * slembi(i, 22)); o.rotation.z = 0.35 + d * h + 0.02 * Math.sin(t + i); if (kj) o.scale.set(0.055 * k, 0.016 * k, 0.02); else o.scale.set(0.23 * k * (1 + 0.04 * Math.sin(t * 0.9 + x * 2)), 0.05 * k, 0.05)
  }
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={sima ? [-0.1, 2.1, 0] : [-0.45, 2.2, 0]} scale={sima ? 0.56 : 0.62}>
      <mesh geometry={g.leg} material={leg} raycast={() => null} /><mesh geometry={g.leg_flotur} material={legF} raycast={() => null} /><group ref={sl}><mesh geometry={g.slima} material={slima} raycast={() => null} /><mesh geometry={g.slima_flotur} material={slima} position={[0, 0, 0.012]} raycast={() => null} /></group>
      {HN.map((h, i) => <Hnutur key={i} geo={G.hnutur} efni={E.hn[i]} f={(m) => { const r = hstaerd(i), u = ST.current; m.visible = r > 0.02; m.position.set(h.p[0] + h.ut[0] * u, h.p[1] + h.ut[1] * u, i === 2 ? 0.09 : 0.03); m.scale.set(r, r * 0.94, r * 0.16 + 0.001) }} />)}
      {/* Slímhúð sem strekkist yfir hnútinn í legholinu */}
      <Hnutur geo={G.kula} efni={slima} f={(m) => { const r = hstaerd(2), u = ST.current; m.visible = r > 0.05; m.position.set(HN[2].p[0], HN[2].p[1] + HN[2].ut[1] * u - 0.06, 0); m.scale.set(r * 1.1, r * 1.05, r * 0.1) }} />
      {/* Slagæðar að hnútunum */}
      {G.aed.map((x, i) => <mesh key={i} geometry={x} material={E.aed} raycast={() => null} />)}
      <Agnir n={90} litur="#ff7a70" ljos={0.5} f={(i, t, o) => { const u = (slembi(i, 12) + t * 0.2) % 1, stopp = 1 - 0.5 * LO.current, k = i % 4; if (u > stopp) return false; G.c[k].getPointAt(u, v); o.position.set(v.x, v.y, v.z + 0.09); o.scale.setScalar(0.05 * Math.min(1, u * 8, (stopp - u) * 8)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Eintok n={36} geo={G.kula} efni={E.ogn} f={(i, o) => { const u = mjuk(slembi(i, 13) * 0.5, 0.5 + slembi(i, 13) * 0.5, LO.current); if (u < 0.03) return false; G.c[i % 4].getPointAt(Math.min(1, u * (0.66 + 0.034 * Math.floor(i / 4))), v); o.position.set(v.x, v.y, v.z + 0.08); o.scale.setScalar(0.085) }} />
      {HN.map((h, i) => <Hnutur key={i} geo={G.ar} efni={E.or} f={(m) => { m.visible = OR.current > 0.05; m.position.set(h.p[0] + (i === 1 ? 0.4 : 0), h.p[1] - (i === 1 ? 0.35 : 0), 0.05); m.rotation.z = i * 1.1 + 0.5; m.scale.set(1, OR.current, 1) }} />)}
      <group ref={lykkja} position={[0, -0.55, 0.42]}><mesh geometry={G.armar} material={E.plast} position={[0, -0.95, 0]} raycast={() => null} /><mesh geometry={G.stong} material={E.plast} position={[0, -1.9, 0]} raycast={() => null} /><mesh geometry={G.hylki} material={E.hylki} position={[0, -1.75, 0]} raycast={() => null} /><mesh geometry={G.thradur} material={E.plast} position={[0.03, -4.5, 0]} raycast={() => null} />
        <Agnir n={40} litur="#5ab0ff" ljos={0.5} f={(i, t, o) => { const u = (slembi(i, 14) + t * 0.12) % 1, w = slembi(i, 15) * 6.283; o.position.set(Math.cos(w) * lerp(0.12, 0.95, u), -1.75 + Math.sin(w) * lerp(0.4, 0.95, u), 0.12); o.scale.setScalar(0.05 * Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[1, 0]} /></Agnir></group>
      <Agnir n={110} litur="#d02a34" ljos={0.25} r={0.075} f={(i, _t, o) => { const u = (slembi(i, 16) + T.current * 0.16) % 1; if (slembi(i, 17) > BL.current) return false; const y = lerp(-1.9, -7.7, u), br = lerp(1, 0.14, mjuk(-2, -5, y)); o.position.set((slembi(i, 18) - 0.5) * 1.5 * br, y, 0.24); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    </group>
    <Merki position={sima ? [1.15, -2.75, 0.8] : [-0.45, -2.75, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />{!sima && virk && stig !== 6 ? <><Merki position={[-1.95, 2.5, 0.4]} hlid={-24} texti="Undir hálunni" flokkur="lina daufur" /><Merki position={[0.95, 1.15, 0.4]} hlid={40} texti="Í vöðvanum" flokkur="lina daufur" /></> : null}
    <Gluggi p={IP} k={IK} sima={sima} botn="#a4585c">
      <Eintok n={150} geo={G.kol} efni={E.kol} f={(i, o) => { if (slembi(i, 23) > EF.current) return false; const w = i * 2.399963 + 0.5, r = 0.86 * Math.sqrt((i + 0.5) / 150), x = Math.cos(w) * r, y = Math.sin(w) * r, m = x + y * 0.3 < 0 ? [-0.38, 0.16] : [0.4, -0.12]; o.position.set(x, y, 0.05 + 0.04 * slembi(i, 24)); o.rotation.z = Math.atan2(y - m[1], x - m[0]) + Math.PI / 2 + (slembi(i, 25) - 0.5) * 0.7; o.scale.setScalar(r > 0.75 ? 0.5 : 1) }} />
      <Eintok n={NF} geo={G.spola} efni={fr} f={(i, o, t) => fruma(i, o, false, t)} /><Eintok n={NF} geo={G.kula} efni={E.kj} f={(i, o, t) => fruma(i, o, true, t)} />
      {([[26, '#ffc04a'], [57, '#5ab0ff']] as const).map(([f, c]) => <Agnir key={f} n={30} litur={c} ljos={0.45} f={(i, t, o) => { if (slembi(i, f) > ES.current) return false; const w = i * 2.4 + f + 0.25 * Math.sin(t * 0.3 + i), q = 0.86 * Math.sqrt(slembi(i, f + 1)); o.position.set(Math.cos(w) * q + 0.02 * Math.sin(t + i), Math.sin(w) * q, 0.22); o.scale.setScalar(0.021) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>)}
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
/** Hnútur sem stækkar og færist með stiginu. */
function Hnutur({ geo, efni, f }: { geo: THREE.BufferGeometry; efni: THREE.Material; f: (m: THREE.Mesh) => void }) {
  const r = useRef<THREE.Mesh>(null); useFrame(() => { if (r.current) f(r.current) }); return <mesh ref={r} geometry={geo} material={efni} raycast={() => null} />
}
