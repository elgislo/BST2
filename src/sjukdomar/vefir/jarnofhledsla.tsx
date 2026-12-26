import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok, efni } from '../../stodkerfi/sameiginlegt/Eintok'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi } from './sameiginlegt/gluggi'
import { useLifur } from './sameiginlegt/lifur'
import { BOGI, Lag } from './sameiginlegt/pipa'

/** he: hepsidín. hl: hlutfall opinna hliða. ja: járn sem þarmafrumur taka upp. tf: mettun transferríns. fr: laust járn. li: járn í lifur. o: örvefur. g: grömm af járni í líkamanum. ru: rúsfertíð. po: blóðpoki. */
const STIG = [
  { he: 1, hl: 0.3, ja: 0.55, tf: 0.33, fr: 0, li: 0, o: 0, g: 4, ru: 0, po: 0, lif: 'Lifrin býr til hepsidín', kubb: 'Um 4 g af járni' },
  { he: 0.2, hl: 1, ja: 0.75, tf: 0.6, fr: 0.05, li: 0.18, o: 0, g: 8, ru: 0, po: 0, lif: 'Of lítið hepsidín', kubb: 'Bætist við á hverju ári' },
  { he: 0.2, hl: 1, ja: 0.9, tf: 0.85, fr: 0.45, li: 0.6, o: 0, g: 20, ru: 0, po: 0, lif: 'Járn sest í lifrina', kubb: 'Járnið hleðst upp' },
  { he: 0.2, hl: 1, ja: 1, tf: 1, fr: 1, li: 1, o: 0, g: 34, ru: 0, po: 0, lif: 'Lifrin er súkkulaðibrún', kubb: 'Tífalt meira en venjulega' },
  { he: 0.15, hl: 1, ja: 1, tf: 1, fr: 1, li: 1, o: 1.05, g: 50, ru: 0, po: 0, lif: 'Skorpulifur', kubb: 'Getur farið yfir 50 g' },
  { he: 0.2, hl: 1, ja: 0.9, tf: 0.4, fr: 0, li: 0.08, o: 0, g: 5, ru: 0, po: 1, lif: 'Járnið fer úr lifrinni', kubb: 'Forðinn tæmist' },
  { he: 0.2, hl: 1, ja: 0.35, tf: 0.55, fr: 0.05, li: 0.2, o: 0, g: 8, ru: 0, po: 0, lif: 'Minna járn berst að', kubb: 'Hleðst hægar upp' },
  { he: 0.2, hl: 0.2, ja: 0.55, tf: 0.35, fr: 0, li: 0.15, o: 0, g: 7, ru: 1, po: 0, lif: 'Járnið hleðst ekki upp á ný', kubb: 'Stendur í stað' },
  { he: 1, hl: 0.3, ja: 0.55, tf: 0.33, fr: 0, li: 0, o: 0, g: 6, ru: 0, po: 0, lif: 'Ný lifur býr til hepsidín', kubb: 'Járnið hleðst ekki upp á ný' },
]
const NF = 5, FB = 1.1, FX = (i: number) => -2.95 + i * FB, FY = -1.68, FH = 1.62, NH = NF * 2, HX = (i: number) => FX(i >> 1) + (i % 2 ? 0.25 : -0.25), HY = FY + FH / 2 + 0.02
/** Röðin sem hliðin lokast í. */
const ROD = [6, 1, 8, 3, 0, 9, 4, 7, 2, 5], AEY = 0.22, AR = 0.5, AX0 = -3.75, AX1 = 2.1, NTF = 13, NJ = 110, KUB = 50
const HEX = Array.from({ length: 49 }, (_, i) => { const q = (i % 7) - 3, r = Math.floor(i / 7) - 3; return { x: 0.388 * (q + (r % 2 ? 0.5 : 0)), y: 0.336 * r } }).filter((q) => Math.hypot(q.x, q.y) < 0.78)

/** Þarmafrumur neðst, háræð fyrir ofan og lifrin efst. Hepsidín frá lifrinni lokar hliðunum sem hleypa járni úr frumunum. */
export function Jarnid({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), virk = stig || s, bf = useNet('blodfrumur')
  const HE = useMjukt(a.he, 0.9), HL = useMjukt(a.hl, 0.8), JA = useMjukt(a.ja, 0.8), TF = useMjukt(a.tf, 0.7), FR = useMjukt(a.fr, 0.7), LI = useMjukt(a.li, 0.6), OR = useMjukt(a.o, 0.6), GR = useMjukt(a.g, 0.8), RU = useMjukt(a.ru, 1), PO = useMjukt(a.po, 1.2), T = useRef(0), lifrin = useRef<THREE.Mesh>(null), blod = useRef<THREE.Mesh>(null), poki = useRef<THREE.Group>(null)
  const { e: lifefni, u, g: lifform } = useLifur()
  const fruma = useVef({ a: '#c98a72', b: '#8a4a3c', tid: 3, hryf: 0.02, gljai: 0.4 }), kjarni = useVef({ a: '#7a5ac0', b: '#46307c', tid: 5, hryf: 0.03, gljai: 0.5 }), thel = useVef({ a: '#d8847c', b: '#a84c48', tid: 5, hryf: 0.02, gljai: 0.6, tvihlida: true }), lfr = useVef({ a: '#8e4038', b: '#5a221e', tid: 4, hryf: 0.03, gljai: 0.4 }), thr = useVef({ a: '#cdb48c', b: '#9a7e54', tid: 6, hryf: 0.02, gljai: 0.35 }), raud = useVef({ a: '#b0201f', b: '#7a1014', tid: 4, hryf: 0.01, gljai: 0.6 })
  const M = useMemo(() => ({
    jarn: efni('#e0701c', { emissiveIntensity: 0.35, roughness: 0.3 }), laust: efni('#ffb03a', { emissiveIntensity: 0.6, roughness: 0.3 }), hlid: efni('#1f8f86', { emissiveIntensity: 0.2 }), hep: efni('#a05ad8', { emissiveIntensity: 0.3 }), rusf: efni('#5cc83c', { emissiveIntensity: 0.3 }), tf: efni('#5a86c8', { emissiveIntensity: 0.12 }),
    ferr: new THREE.MeshPhysicalMaterial({ color: '#8fa4d8', transparent: true, opacity: 0.45, roughness: 0.3, clearcoat: 0.8, depthWrite: false }), malm: new THREE.MeshPhysicalMaterial({ color: '#7c4a2c', metalness: 0.55, roughness: 0.5, envMapIntensity: 0.9 }), gryfja: new THREE.MeshPhysicalMaterial({ color: '#2a2f3e', roughness: 0.9, envMapIntensity: 0.3 }),
    hemo: efni('#e09a1c', { emissiveIntensity: 0.4 }), plast: new THREE.MeshPhysicalMaterial({ color: '#6a7a92', transparent: true, opacity: 0.16, roughness: 0.5, envMapIntensity: 0.25, depthWrite: false }), pblod: efni('#7a0810', { emissiveIntensity: 0.25, clearcoat: 0, envMapIntensity: 0.15, roughness: 0.7 }), malmur: new THREE.MeshPhysicalMaterial({ color: '#9aa6b4', metalness: 0.8, roughness: 0.3 }),
  }), [])
  const G = useMemo(() => {
    const kr = new THREE.CatmullRomCurve3([[1.45, AEY + 0.35, 0.35], [1.62, 0.95, 0.4], [1.95, 1.25, 0.3], [1.95, 1.62, 0.2]].map((p) => new THREE.Vector3(...(p as [number, number, number]))))
    const hep = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.05, 0.1, 0], [-0.055, 0, 0.02], [-0.03, -0.09, 0], [0.03, -0.09, 0], [0.055, 0, -0.02], [0.05, 0.1, 0]].map((p) => new THREE.Vector3(...(p as [number, number, number])))), 20, 0.026, 7)
    return { fruma: new RoundedBoxGeometry(FB - 0.05, FH, 0.8, 7, 0.14), tota: new THREE.CapsuleGeometry(0.045, 0.2, 5, 10), sula: new THREE.CapsuleGeometry(0.055, 0.2, 6, 12), kula: new THREE.SphereGeometry(1, 22, 16), smá: new THREE.SphereGeometry(1, 12, 9), hep, slanga: new THREE.TubeGeometry(kr, 40, 0.045, 10), blodsl: new THREE.TubeGeometry(kr, 40, 0.028, 8), poki: new RoundedBoxGeometry(0.86, 1.16, 0.3, 6, 0.13), pfyll: new RoundedBoxGeometry(0.76, 1.04, 0.22, 6, 0.1).translate(0, 0.52, 0), kubb: new RoundedBoxGeometry(0.15, 0.15, 0.15, 3, 0.02), plata: new RoundedBoxGeometry(1.98, 1.08, 0.06, 4, 0.03), hex: new THREE.CylinderGeometry(0.215, 0.215, 0.16, 6).rotateX(Math.PI / 2), thr: new THREE.TorusGeometry(0.565, 0.036, 8, 6).rotateZ(Math.PI / 6), thr2: new THREE.CapsuleGeometry(0.034, 0.32, 5, 10) }
  }, [])
  /** Hversu opið hlið i er, 0 til 1. */
  const opid = (i: number) => { const r = ROD[i] / NH; return mjuk(r, r + 0.1, HL.current) }
  const jadar = (q: number, k = 12) => Math.min(1, q * k, (1 - q) * k)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; u.kO.value = OR.current; u.kJ.value = LI.current
    if (lifrin.current) { lifrin.current.scale.setScalar((1 + 0.06 * LI.current - 0.16 * Math.min(1, OR.current)) * (1 + 0.004 * Math.sin(T.current * 1.4))); if (lifrin.current.morphTargetInfluences) lifrin.current.morphTargetInfluences[0] = Math.min(1, OR.current) }
    if (blod.current) blod.current.scale.y = Math.max(0.02, 0.35 + 0.62 * Math.min(1, (T.current % 9) / 7))
    if (poki.current) { poki.current.visible = PO.current > 0.03; poki.current.scale.setScalar(Math.max(0.01, PO.current)) }
  })
  const lp: [number, number, number] = [-1, 2.42, -0.1]
  return <>
    <group position={sima ? [0.42, 1.05, 0] : [-0.22, 0.12, 0]} scale={sima ? 0.62 : 0.9}>
      <group position={lp} rotation={[0.1, -0.12, 0]} scale={0.5}><mesh ref={lifrin} geometry={lifform} material={lifefni} morphTargetInfluences={[0]} frustumCulled={false} raycast={() => null} /></group>
      {/* Þarmafrumur með tota niður í þarmaholið */}
      <Eintok n={NF} geo={G.fruma} efni={fruma} kyrr f={(i, o) => { o.position.set(FX(i), FY, 0) }} />
      <Eintok n={NF * 8} geo={G.tota} efni={fruma} f={(i, o, t) => { const c = i % NF, k = Math.floor(i / NF); o.position.set(FX(c) - 0.42 + k * 0.12, FY - FH / 2 - 0.12, 0.22 * Math.sin(k * 2.1)); o.rotation.z = 0.08 * Math.sin(t * 1.6 + i) }} />
      <Eintok n={NF} geo={G.kula} efni={kjarni} kyrr f={(i, o) => { o.position.set(FX(i), FY - 0.3, 0.32); o.scale.set(0.2, 0.25, 0.14) }} />
      {/* Ferritín geymir járn sem kemst ekki út */}
      <Eintok n={NF} geo={G.kula} efni={M.ferr} rod={3} f={(i, o) => { const k = 1 - (opid(i * 2) + opid(i * 2 + 1)) / 2; o.position.set(FX(i), FY + 0.3, 0.42); o.scale.setScalar(0.09 + 0.15 * k) }} />
      <Eintok n={NF * 12} geo={G.smá} efni={M.jarn} f={(i, o, t) => { const c = i % NF, j = Math.floor(i / NF), k = 1 - (opid(c * 2) + opid(c * 2 + 1)) / 2; if (j / 12 > k * 1.05) return false; const w = j * 2.4 + t * 0.3, r = 0.15 * Math.sqrt((j + 0.5) / 12); o.position.set(FX(c) + Math.cos(w) * r, FY + 0.3 + Math.sin(w) * r, 0.46); o.scale.setScalar(0.034) }} />
      {/* Hliðin, ferróportín. Lokuð hlið sökkva inn í frumuna */}
      <Eintok n={NH * 2} geo={G.sula} efni={M.hlid} f={(i, o, t) => { const h = i % NH, v = i < NH ? -1 : 1, k = opid(h); if (k < 0.04) return false; o.position.set(HX(h) + v * lerp(0.05, 0.105, k), HY - 0.42 * (1 - k) + 0.01 * Math.sin(t * 2 + h), 0.3); o.rotation.z = v * lerp(0.12, -0.14, k); o.scale.setScalar(lerp(0.45, 1, k)) }} />
      {/* Járn úr fæðu, inn í frumu og út um hliðið */}
      <Eintok n={NJ} geo={G.smá} efni={M.jarn} f={(i, o, t) => {
        if (slembi(i, 1) > JA.current) return false
        const h = i % NH, q = (slembi(i, 2) + t * (0.07 + 0.03 * slembi(i, 3))) % 1, k = opid(h), x0 = FX(h >> 1) + (slembi(i, 4) - 0.5) * 0.95, x1 = HX(h)
        if (q < 0.3) { const w = q / 0.3; o.position.set(x0 + 0.05 * Math.sin(t * 2 + i), lerp(-3.55, FY - FH / 2, w), 0.35) }
        else if (q < 0.62) { const w = mjuk(0, 1, (q - 0.3) / 0.32); o.position.set(lerp(x0, k > 0.5 ? x1 : FX(h >> 1), w), lerp(FY - FH / 2, k > 0.5 ? HY : FY + 0.3, w), 0.45) }
        else if (k > 0.5) { const w = (q - 0.62) / 0.38; o.position.set(x1 + 1.1 * w * w, lerp(HY, AEY - 0.1, Math.min(1, w * 1.7)), lerp(0.45, 0.2, w)) }
        else return false
        o.scale.setScalar(0.052 * jadar(q, 10))
      }} />
      {/* Háræðin */}
      <group position={[0, AEY, 0]}><Lag x0={AX0} x1={AX1} n={40} m={26} inn={() => AR} ut={() => AR + 0.05} efni={thel} lykill={() => 0} /></group>
      <Eintok n={16} geo={bf.raudkorn_ein} efni={raud} f={(i, o, t) => { const q = (slembi(i, 21) + t * 0.055 * (0.8 + 0.4 * slembi(i, 22))) % 1, w = BOGI(slembi(i, 23)), r = 0.33 * Math.sqrt(slembi(i, 24)); o.position.set(lerp(AX0, AX1, q), AEY + Math.sin(w) * r, Math.cos(w) * r - 0.05); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.13 * jadar(q)) }} />
      {/* Transferrín ber tvær járnjónir */}
      <Eintok n={NTF * 2} geo={G.kula} efni={M.tf} f={(i, o, t) => { const m = i % NTF, v = i < NTF ? -1 : 1, q = (m / NTF + t * 0.045) % 1, w = 0.35 * Math.sin(m * 3 + t * 0.5), k = jadar(q); o.position.set(lerp(AX0, AX1, q) + v * 0.085 * Math.cos(w), AEY + 0.26 * Math.sin(m * 2.4) + v * 0.085 * Math.sin(w), 0.22); o.rotation.z = w; o.scale.set(0.095 * k, 0.12 * k, 0.09 * k) }} />
      <Eintok n={NTF * 2} geo={G.smá} efni={M.jarn} f={(i, o, t) => { const m = i % NTF, v = i < NTF ? -1 : 1; if (((i * 7) % (NTF * 2) + 0.5) / (NTF * 2) > TF.current) return false; const q = (m / NTF + t * 0.045) % 1, w = 0.35 * Math.sin(m * 3 + t * 0.5), k = jadar(q); o.position.set(lerp(AX0, AX1, q) + v * 0.085 * Math.cos(w), AEY + 0.26 * Math.sin(m * 2.4) + v * 0.085 * Math.sin(w), 0.32); o.scale.setScalar(0.05 * k) }} />
      {/* Laust járn sem lifrin tekur upp */}
      <Eintok n={46} geo={G.smá} efni={M.laust} f={(i, o, t) => { if (slembi(i, 31) > FR.current) return false; const q = (slembi(i, 32) + t * 0.09) % 1, x0 = lerp(-3.2, 0.6, slembi(i, 33)), x1 = lerp(-2.2, 0.1, slembi(i, 34)); o.position.set(lerp(x0, x1, q) + 0.06 * Math.sin(t * 2 + i), lerp(AEY - 0.1, 2.1, mjuk(0.12, 1, q)), 0.45); o.scale.setScalar(0.042 * jadar(q)) }} />
      {/* Hepsidín frá lifrinni sest á hliðin */}
      <Eintok n={26} geo={G.hep} efni={M.hep} f={(i, o, t) => { if ((i + 0.5) / 26 > HE.current) return false; const q = (slembi(i, 41) + t * 0.08) % 1, h = ROD.indexOf(NH - 1 - (i % 7)), x0 = lerp(-2.3, 0.4, slembi(i, 42)); o.position.set(lerp(x0, HX(h), mjuk(0.1, 0.8, q)), lerp(1.7, HY + 0.24, Math.min(1, q * 1.15)), 0.5); o.rotation.set(t + i, t * 0.7 + i, i); o.scale.setScalar(0.95 * jadar(q, 8)) }} />
      <Eintok n={20} geo={G.hep} efni={M.rusf} f={(i, o, t) => { if ((i + 0.5) / 20 > RU.current) return false; const q = (i / 20 + t * 0.07) % 1, h = ROD.indexOf(NH - 1 - (i % 8)); o.position.set(lerp(AX1, HX(h), mjuk(0, 0.7, q)), lerp(AEY + 0.15, HY + 0.24, mjuk(0.55, 0.95, q)), 0.5); o.rotation.set(t + i, t * 0.7 + i, i); o.scale.setScalar(1.05 * jadar(q, 8)) }} />
      {/* Blóðpoki */}
      <group ref={poki} position={[0, 0, 0]} visible={false}><mesh geometry={G.slanga} material={M.plast} renderOrder={4} raycast={() => null} /><mesh geometry={G.blodsl} material={M.pblod} raycast={() => null} /><group position={[1.95, 2.2, 0.2]}><mesh geometry={G.poki} material={M.plast} renderOrder={4} raycast={() => null} /><mesh ref={blod} geometry={G.pfyll} material={M.pblod} position={[0, -0.52, 0]} raycast={() => null} /></group></group>
      <Merki position={[-1, sima ? 3.75 : 3.72, 0.4]} texti={a.lif} flokkur={virk ? 'fremst' : ''} />
      <Merki position={[HX(9) + 0.06, HY + 0.08, 0.45]} hlid={sima ? 34 : 60} texti={a.ru ? 'Rúsfertíð lokar hliðum' : a.hl < 0.5 ? 'Flest hlið lokuð' : 'Opin hlið'} flokkur="lina" />
      {!sima && <Merki position={[-2.75, 0.98, 0.3]} texti={a.tf > 0.8 ? 'Transferrín er fullt' : 'Transferrín flytur járn'} flokkur="daufur" />}
      <Merki position={[-0.75, -3.42, 0.4]} texti={n === 6 ? 'Minna járn leysist upp' : 'Járn úr fæðu'} flokkur={n === 6 ? '' : 'daufur'} />
      {a.po > 0 && <Merki position={[1.95, 2.95, 0.3]} texti="Blóðpoki" flokkur="" />}
    </group>
    <Gluggi p={sima ? [-0.88, -2.3, 0] : [3.98, 0.95, 0]} k={sima ? 0.92 : 1.2} sima={sima} botn="#3a1c18">
      <Eintok n={HEX.length} geo={G.hex} efni={lfr} kyrr f={(i, o) => { o.position.set(HEX[i].x, HEX[i].y, -0.02) }} />
      <Eintok n={HEX.length} geo={G.kula} efni={kjarni} kyrr f={(i, o) => { o.position.set(HEX[i].x, HEX[i].y, 0.07); o.scale.set(0.07, 0.07, 0.045) }} />
      <Eintok n={HEX.length * 24} geo={G.smá} efni={M.hemo} f={(i, o) => { const c = i % HEX.length, j = Math.floor(i / HEX.length), q = HEX[c], byr = 0.12 + 0.45 * slembi(c, 51) + 0.35 * (j / 24); const k = mjuk(byr, byr + 0.12, LI.current * 1.05); if (k < 0.02) return false; const w = j * 2.4 + c, r = 0.085 + 0.09 * slembi(i, 52); o.position.set(q.x + Math.cos(w) * r, q.y + Math.sin(w) * r, 0.08); o.scale.setScalar((0.018 + 0.014 * slembi(i, 53)) * k) }} />
      <Eintok n={1} geo={G.thr} efni={thr} f={(_, o) => { const k = mjuk(0.1, 0.8, OR.current); if (k < 0.03) return false; o.position.set(0, 0, 0.08); o.scale.set(1, 1, 0.2 + k) }} />
      <Eintok n={6} geo={G.thr2} efni={thr} f={(i, o) => { const k = mjuk(0.3, 1, OR.current); if (k < 0.03) return false; const w = Math.PI / 6 + (i * Math.PI) / 3; o.position.set(Math.cos(w) * 0.74, Math.sin(w) * 0.74, 0.08); o.rotation.z = w - Math.PI / 2; o.scale.set(1, k, 1) }} />
    </Gluggi>
    <Merki position={sima ? [-0.88, -3.42, 0.2] : [3.98, 2.35, 0.2]} texti={a.li < 0.3 ? 'Lifrarfrumur' : a.o > 0.5 ? 'Örvefur og járnkorn' : 'Járnkorn í lifrarfrumum'} flokkur={virk ? '' : 'daufur'} />
    {/* Hver kubbur er eitt gramm */}
    <group position={sima ? [1.02, -2.22, 0] : [3.98, -1.95, 0]} scale={sima ? 0.8 : 1.15} rotation={[0.12, sima ? 0 : -0.15, 0]}>
      <mesh geometry={G.plata} material={M.gryfja} position={[0, 0, -0.1]} raycast={() => null} />
      <Eintok n={KUB} geo={G.kubb} efni={M.malm} f={(i, o) => { const k = mjuk(i, i + 1, GR.current); if (k < 0.01) return false; o.position.set(-0.81 + (i % 10) * 0.18, -0.36 + Math.floor(i / 10) * 0.18, 0.01); o.rotation.z = 0.04 * Math.sin(i * 7); o.scale.setScalar(k) }} />
    </group>
    <Merki position={sima ? [1.02, -2.95, 0.2] : [3.98, -2.85, 0.2]} texti={a.kubb} flokkur={virk ? '' : 'daufur'} />
  </>
}
