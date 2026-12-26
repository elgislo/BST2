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
import { Gluggi, hnudur, hreint, mjoslanga } from './sameiginlegt/gluggi'
import { BOGI, Lag, type Leid } from './sameiginlegt/pipa'

/** th: þykkt skellu. fl: blóð sem kemst niður. hl: smærri æðar fram hjá. abi: þrýstingur í ökkla á móti handlegg. ta: tappi. fo: fölvi. dr: drep. ci: cílostazól. ne: stoðnet. hj: hjáveita. ge: gengur. */
const STIG = [
  { th: 0, fl: 1, hl: 0.05, abi: 1.1, ta: 0, fo: 0, dr: 0, ci: 0, ne: 0, hj: 0, ge: 1, merki: 'Blóðið rennur greiðlega', fot: 'Gengur án þess að stoppa', nar: 'Vöðvinn fær nóg súrefni' },
  { th: 0.45, fl: 0.82, hl: 0.12, abi: 0.88, ta: 0, fo: 0, dr: 0, ci: 0, ne: 0, hj: 0, ge: 1, merki: 'Skellan þykknar', fot: 'Finnur ekkert', nar: 'Súrefnið dugar enn' },
  { th: 0.76, fl: 0.4, hl: 0.25, abi: 0.6, ta: 0, fo: 0.25, dr: 0, ci: 0, ne: 0, hj: 0, ge: 1, merki: 'Æðin er þröng', fot: 'Gengur, stoppar og hvílist', nar: 'Súrefnið klárast í göngu' },
  { th: 0.92, fl: 0.16, hl: 0.35, abi: 0.35, ta: 0, fo: 0.8, dr: 0, ci: 0, ne: 0, hj: 0, ge: 0, merki: 'Varla neitt kemst í gegn', fot: 'Verkur líka í hvíld', nar: 'Súrefni vantar í hvíld' },
  { th: 0.95, fl: 0.05, hl: 0.35, abi: 0.2, ta: 1, fo: 1, dr: 1, ci: 0, ne: 0, hj: 0, ge: 0, merki: 'Tappi lokar æðinni', fot: 'Tærnar deyja', nar: 'Vöðvinn sveltur' },
  { th: 0.74, fl: 0.68, hl: 1, abi: 0.65, ta: 0, fo: 0.1, dr: 0, ci: 0, ne: 0, hj: 0, ge: 1, merki: 'Smærri æðar víkka', fot: 'Kemst mun lengra', nar: 'Fleiri háræðar' },
  { th: 0.72, fl: 0.56, hl: 0.4, abi: 0.65, ta: 0, fo: 0.1, dr: 0, ci: 1, ne: 0, hj: 0, ge: 1, merki: 'Æðin víkkar aðeins', fot: 'Kemst nokkru lengra', nar: 'Meira blóð til vöðvans' },
  { th: 0.24, fl: 0.92, hl: 0.2, abi: 0.95, ta: 0, fo: 0, dr: 0, ci: 0, ne: 1, hj: 0, ge: 1, merki: 'Stoðnetið heldur opnu', fot: 'Gengur án þess að stoppa', nar: 'Vöðvinn fær nóg súrefni' },
  { th: 0.95, fl: 0.9, hl: 0.25, abi: 0.95, ta: 1, fo: 0, dr: 0.55, ci: 0, ne: 0, hj: 1, ge: 1, merki: 'Blóðið fer fram hjá', fot: 'Blóð nær aftur niður í tær', nar: 'Vöðvinn fær nóg súrefni' },
]
/* ---------- Fóturinn. Hnitin eru þau sömu og í likami.glb ---------- */
const V = (p: P3) => new THREE.Vector3(...p), H = V([0.92, -1.75, 0.82]), K = V([0.85, -6.15, 0.75]), A = V([0.72, -10.1, 0.75])
const VODVAR = ['laer_beini', 'laer_innri', 'laer_ytri', 'laer_mid', 'halfsin', 'halfhimna', 'tvihofdi_langi', 'stori_adf', 'langi_adf', 'rennivodvi', 'skraddari', 'skoflung_fr', 'skoflung_aft', 'taerettir', 'dalk_langi', 'tabeygir', 'storuta_beygir', 'hnesbotar', 'hasin'], KALFI = ['kalf_innri', 'kalf_ytri', 'solavodvi']
const SLAGAED: P3[] = [[0.8, -2, 1.1], [0.55, -3.1, 1.15], [0.42, -4.2, 0.95], [0.5, -5.2, 0.5], [0.72, -6, 0.15], [0.72, -6.8, 0.15], [0.6, -7.8, 0.28], [0.5, -8.9, 0.4], [0.45, -9.7, 0.5]]
const HLID1: P3[] = [[0.5, -3.25, 1.12], [0.35, -3.7, 1.5], [0.35, -4.5, 1.55], [0.4, -5.3, 1.3], [0.55, -5.8, 0.8], [0.7, -6.1, 0.2]], HLID2: P3[] = [[0.5, -3.3, 1.08], [0.35, -3.8, 0.5], [0.35, -4.6, 0.2], [0.45, -5.4, -0.05], [0.7, -6.2, 0.1]]
const hlutur = (y: number) => [mjuk(K.y + 0.6, K.y - 0.6, y), mjuk(A.y + 0.45, A.y - 0.2, y)] as const
/** Setur hvern punkt á lærið, legginn eða fótinn svo fóturinn geti gengið. */
function vega(g: THREE.BufferGeometry, fast?: number) {
  const P = g.attributes.position, n = P.count, I = new Uint16Array(n * 4), W = new Float32Array(n * 4)
  for (let i = 0; i < n; i++) { const [a, b] = fast === undefined ? hlutur(P.getY(i)) : [fast > 0 ? 1 : 0, fast > 1 ? 1 : 0]; I.set([0, 1, 2, 0], i * 4); W.set([1 - a, a * (1 - b), a * b, 0], i * 4) }
  g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); return g
}
/** Kúrfa færð út á innra yfirborð vöðvanna svo hún sjáist. */
function utAYfirbord(p: P3[], g: THREE.BufferGeometry) {
  const c = new THREE.CatmullRomCurve3(p.map(V)).getSpacedPoints(36), P = g.attributes.position
  const x = c.map((q) => { let m = q.x; for (let i = 0; i < P.count; i++) if (Math.abs(P.getY(i) - q.y) < 0.2 && Math.abs(P.getZ(i) - q.z) < 0.17) m = Math.min(m, P.getX(i) - 0.03); return m })
  return new THREE.CatmullRomCurve3(c.map((q, i) => new THREE.Vector3((x[Math.max(0, i - 2)] + x[Math.max(0, i - 1)] + x[i] + x[Math.min(36, i + 1)] + x[Math.min(36, i + 2)]) / 5, q.y, q.z)))
}
/** Húðin er af öðru líkani en vöðvarnir. Hver röð: hæð, miðja z þar og á nýja staðnum, stærð í z og x. */
const PASSA = [[-2, 0, 0.8, 1.08, 1.12], [-3.65, -0.01, 0.86, 1.14, 1.16], [-6.14, -0.37, 0.62, 1.06, 1.12], [-7.38, -0.28, 0.6, 1.28, 1.22], [-8.3, -0.22, 0.64, 1.05, 1.1], [-9, 0.35, 1.23, 0.934, 1], [-9.4, 0.35, 1.23, 0.934, 1]]
function passa(g: THREE.BufferGeometry) {
  const P = g.attributes.position, u = new Float32Array(P.count * 3), n = new THREE.BufferGeometry()
  for (let i = 0; i < P.count; i++) { const y = P.getY(i); let j = 0; while (j < PASSA.length - 2 && y < PASSA[j + 1][0]) j++; const k = mjuk(PASSA[j][0], PASSA[j + 1][0], y), [, a, b, c, d] = PASSA[j].map((v, m) => lerp(v, PASSA[j + 1][m], k)); u.set([0.8 + (P.getX(i) - 0.8) * d, -2 + (y + 2) * 1.209, b + (P.getZ(i) - a) * c], i * 3) }
  n.setAttribute('position', new THREE.BufferAttribute(u, 3)); n.setAttribute('normal', g.attributes.normal); n.setIndex(g.index); return n
}
/** Klippir ofan af svo allt endi á sama stað efst í lærinu. */
function klippt(g: THREE.BufferGeometry, y = -2.25) { const P = g.attributes.position, ix = g.index!.array, u: number[] = []; for (let i = 0; i < ix.length; i += 3) if (Math.min(P.getY(ix[i]), P.getY(ix[i + 1]), P.getY(ix[i + 2])) < y) u.push(ix[i], ix[i + 1], ix[i + 2]); g.setIndex(u); return g }
/** Húðin af fætinum. nedri: aðeins fóturinn neðan við ökkla. */
function hudin(g0: THREE.BufferGeometry, nedri: boolean) {
  const g = passa(g0), P = g.attributes.position, ix = g.index!.array, u: number[] = [], ok = (i: number) => P.getX(i) > 0.03 && P.getX(i) < 1.95 && P.getY(i) < -2.1
  for (let i = 0; i < ix.length; i += 3) { const a = ix[i], b = ix[i + 1], c = ix[i + 2]; if (!ok(a) || !ok(b) || !ok(c)) continue; if (Math.max(P.getY(a), P.getY(b), P.getY(c)) < -9.6 === nedri) u.push(a, b, c) }
  const n = new THREE.BufferGeometry(); n.setAttribute('position', P); n.setAttribute('normal', g.attributes.normal); n.setIndex(u); return vega(n)
}
const HUD = /* glsl */ `float n9=vs(vO*3.);float nd=smoothstep(-6.5,-9.9,vO.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.24,.33),kF*nd*.6);float ta=smoothstep(1.62,1.84,vO.z+.2*(n9-.5));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.05,.06),kD*smoothstep(1.25,1.6,vO.z+.2*(n9-.5))*.85);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.012,.014),kD*ta*.96);float sa=length((vO-vec3(.42,-10.15,.62))*vec3(.5,1.,1.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.05,.04),kD*(1.-smoothstep(.16,.24,sa)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.015,.02),kD*(1.-smoothstep(.06,.14,sa)));`
const GLAER = `${HUD}diffuseColor.a=mix(.17,1.,smoothstep(-8.9,-9.62,vO.y))*smoothstep(-2.1,-3.2,vO.y);`
const VERKUR = /* glsl */ `diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.11,.15),kF*.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.16,.03),kP*.75);totalEmissiveRadiance+=vec3(.55,.07,.01)*kP*(.45+.3*vs(vO*2.));`
/* ---------- Stóra æðin ---------- */
const AX = 1.12, YT = 2.62, YB = -2.62, R0 = 0.6, UM = 0.47, R1 = R0 + 0.03
const lag = (u: number) => Math.exp(-(((u - UM) / 0.15) ** 2)) + 0.28 * Math.exp(-(((u - 0.13) / 0.07) ** 2)) + 0.34 * Math.exp(-(((u - 0.86) / 0.08) ** 2))
const yU = (u: number) => lerp(YT, YB, u), leid: Leid = (u) => [AX, yU(u), 1, 0]
const NP = 130, VF = [[0.6, 0.62], [0.2, 0.84], [-0.2, 0.84], [-0.6, 0.62]] as const, HF = [[0, 0.9], [0.4, 0.76], [-0.4, 0.76], [0.07, 0.88], [0.33, 0.78], [-0.33, 0.78]] as const
/** Púlsbylgja: 0 er lægsti þrýstingur og 1 sá hæsti. Neðan við þrengsli verður hún flöt og ávöl. */
const bylgja = (t: number, th: number) => { const p = ((t % 1) + 1) % 1, a = p < 0.16 ? mjuk(0, 0.16, p) : Math.exp(-(p - 0.16) * 3.1) + 0.13 * Math.exp(-(((p - 0.47) / 0.055) ** 2)); return lerp(a, 0.32 + 0.3 * Math.sin(p * Math.PI * 2 - 1.1), th) }

/** Fótur sem gengur, lærslagæðin skorin upp, kálfavöðvinn stækkaður og þrýstingur í handlegg og ökkla. */
export function Gangan({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 2 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), B = useNet('stod-leggur'), Vo = useNet('stod-vodvar'), Li = useNet('likami'), bf = useNet('blodfrumur')
  const TH = useMjukt(a.th, 0.8), FL = useMjukt(a.fl, 0.9), HL = useMjukt(a.hl, 0.6), AB = useMjukt(a.abi, 1), TA = useMjukt(a.ta, 1.2), FO = useMjukt(a.fo, 0.7), DR = useMjukt(a.dr, 1.6), CI = useMjukt(a.ci, 0.8), NE = useMjukt(a.ne, 0.8), HJ = useMjukt(a.hj, 0.9), GE = useMjukt(a.ge, 2)
  const st = useRef({ t: 0, f: 0, w: 1, stopp: false, d: 0, th: [0, 0, 0] as [number, number, number] }), hringur = useRef<THREE.Mesh>(null), tappi = useRef<THREE.Mesh>(null), net = useRef<THREE.Group>(null), hlM = useRef<(THREE.Mesh | null)[]>([])
  const vodvi = useVef({ a: '#8e3a34', b: '#5c2020', tid: 2.6, hryf: 0.02, gljai: 0.4 }), bein = useVef({ a: '#c4b088', b: '#8a7448', tid: 4, hryf: 0.02, gljai: 0.25 }), aedE = useVef({ a: '#c41e26', b: '#8a1016', tid: 3, hryf: 0.01, gljai: 0.6 })
  const media = useVef({ a: '#a8443c', b: '#6e2220', tid: 5, hryf: 0.03, gljai: 0.5, tvihlida: true }), adv = useVef({ a: '#c09a84', b: '#8a6450', tid: 4, hryf: 0.02, gljai: 0.4, tvihlida: true }), hetta = useVef({ a: '#cc8478', b: '#a05850', tid: 4, hryf: 0.012, gljai: 0.8, tvihlida: true }), fita = useVef({ a: '#d8a83c', b: '#96661c', tid: 6, hryf: 0.04, gljai: 0.4, tvihlida: true }), storka = useVef({ a: '#6e1218', b: '#380608', tid: 4, hryf: 0.012, gljai: 0.25 })
  const kalfi = useBodefni({ a: '#98403a', b: '#641f22', tid: 2.6, hryf: 0.02, gljai: 0.4 }, 'pad-kalfi', VERKUR, { kP: 0, kF: 0 }), hud = useBodefni({ a: '#b07a60', b: '#8a543e', tid: 2, hryf: 0.008, gljai: 0.25 }, 'pad-hud', HUD, { kF: 0, kD: 0 }), glaer = useBodefni({ a: '#b07a60', b: '#8a543e', tid: 2, hryf: 0.008, gljai: 0.25 }, 'pad-glaer', GLAER, { kF: 0, kD: 0 })
  const thrad = useBodefni({ a: '#7e302a', b: '#501a1a', tid: 5, hryf: 0.02, gljai: 0.4 }, 'pad-thrad', /* glsl */ `diffuseColor.rgb*=.74+.34*smoothstep(-.3,.5,sin(vO.x*kR*62.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.13,.16),kF*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.15,.03),kP*.4*(1.-kF));`, { kP: 0, kF: 0, kR: 1 })
  const M = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.35, ...x })
    glaer.e.transparent = true; glaer.e.depthWrite = false
    return { rbk: m('#b0141e'), hringur: m('#e8c25a', { metalness: 0.3 }), stal: m('#a8b4c4', { metalness: 0.7, roughness: 0.3, envMapIntensity: 0.9 }), hlid: m('#a81e28', { transparent: true, opacity: 0.72 }), aed: m('#8c4a6e', { transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }), har: m('#c8505a', { transparent: true, opacity: 0.38, depthWrite: false }), skjar: m('#141b26', { roughness: 0.9 }), rammi: m('#8a96a8', { metalness: 0.3 }), net: new THREE.MeshBasicMaterial({ color: '#2c3a4c' }), arm: new THREE.MeshBasicMaterial({ color: '#5aa8ff', side: THREE.DoubleSide }), okkli: new THREE.MeshBasicMaterial({ color: '#ff8a4a', side: THREE.DoubleSide }) }
  }, [])
  const G = useMemo(() => {
    const bord = () => { const g = new THREE.BufferGeometry(), ix: number[] = []; for (let i = 0; i < NP - 1; i++) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 6), 3)); g.setIndex(ix); return g }
    const hl = [[1, 0.42, 1.3, 2.05], [1, 0.4, 1.02, 1.7], [-1, 0.42, 1.12, 1.95], [-1, 0.4, 0.92, 1.55]].map(([m, x0, x1, y], j) => { const c = new THREE.CatmullRomCurve3([[m * x0, y, -0.35], [m * (x1 - 0.18), y - 0.35, -0.2], [m * x1, y * 0.35, -0.05 + 0.1 * (j % 2)], [m * (x1 - 0.1), 0, 0], [m * x1, -y * 0.4, 0.05], [m * (x1 - 0.2), -y + 0.3, -0.2], [m * x0, -y - 0.05, -0.35]].map(([x, yy, z]) => new THREE.Vector3(AX + x + 0.05 * Math.sin(yy * 5 + j), yy, z))), r = (k: number) => (u: number) => k * (1 + 0.25 * Math.cos(u * Math.PI * 2)), g = mjoslanga(c, 90, r(0.03)), g2 = mjoslanga(c, 90, r(0.115)); g.morphAttributes.position = [g2.attributes.position]; g.morphAttributes.normal = [g2.attributes.normal]; return { c, g } })
    const hj = new THREE.CatmullRomCurve3([[0.35, 2.3, 0.1], [0.95, 1.95, 0.35], [1.22, 1.1, 0.42], [1.25, 0, 0.42], [1.2, -1.1, 0.42], [0.95, -1.95, 0.35], [0.35, -2.3, 0.1]].map(([x, y, z]) => new THREE.Vector3(AX + x, y, z)))
    // Stoðnetið: vír sem gengur á ská um bakhelming æðarinnar og myndar tígla.
    const vir: THREE.BufferGeometry[] = [], L = 1.05, HA = 0.95; for (let j = -3; j < 8; j++) for (const m of [1, -1]) { const p: THREE.Vector3[] = []; for (let i = 0; i <= 26; i++) { const v = i / 26, y = -L + j * 0.3 + v * HA * (m > 0 ? 1 : -1) + (m > 0 ? 0 : HA); if (Math.abs(y) > L) continue; const h = BOGI(v); p.push(new THREE.Vector3(Math.sin(h), y, Math.cos(h))) } if (p.length > 3) vir.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 30, 0.028, 6)) }
    return { arm: bord(), okkli: bord(), hl, hj, hjG: mjoslanga(hj, 100, () => 0.2, 20), net: mergeGeometries(vir)!, tappi: hnudur(3), kula: new THREE.SphereGeometry(1, 18, 12), thrad: VF.map(([, l]) => new THREE.CapsuleGeometry(0.165, l * 2 - 0.33, 10, 30).rotateZ(Math.PI / 2)), har: HF.map(([, l]) => new THREE.CylinderGeometry(0.05, 0.05, l * 2, 16).rotateZ(Math.PI / 2)) }
  }, [])
  /* Fóturinn er þrjú hörð stykki með mjúkum liðamótum. */
  const F = useMemo(() => {
    const b = [0, 1, 2].map(() => new THREE.Bone()); b[0].position.copy(H); b[1].position.copy(K).sub(H); b[2].position.copy(A).sub(K); b[0].add(b[1]); b[1].add(b[2])
    const sk = new THREE.Skeleton(b, [H, K, A].map((p) => new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z))), I = new THREE.Matrix4()
    const net = (g: THREE.BufferGeometry, e: THREE.Material, rod = 0) => { const m = new THREE.SkinnedMesh(g, e); m.bind(sk, I); m.frustumCulled = false; m.raycast = () => {}; m.renderOrder = rod; return m }
    const safn = (N: string[]) => mergeGeometries(N.filter((k) => Vo[k]).map((k) => hreint(Vo[k])))!, vo = klippt(safn(VODVAR)), ka = safn(KALFI), allt = mergeGeometries([vo, ka])!
    const be = mergeGeometries([['laerleggur', 0], ['hneskel', 0], ['skoflungur', 1], ['dalkur', 1], ['vala', 2], ['fotur', 2]].map(([k, f]) => vega(hreint(B[k as string]), f as number)))!
    const c = utAYfirbord(SLAGAED, allt), c1 = utAYfirbord(HLID1, allt), c2 = utAYfirbord(HLID2, allt), slanga = (k: THREE.Curve<THREE.Vector3>, r: (u: number) => number) => vega(mjoslanga(k, 120, r, 10))
    return { b, c, hlutar: [net(be, bein), net(vega(vo), vodvi), net(vega(ka), kalfi.e), net(slanga(c, (u) => lerp(0.1, 0.055, u)), aedE), net(slanga(c1, () => 0.035), aedE), net(slanga(c2, () => 0.035), aedE), net(hudin(Li.hud, true), hud.e), net(hudin(Li.hud, false), glaer.e, 3)] }
  }, [Vo, B, Li])
  /** Sama hreyfing og á fætinum, fyrir staka punkta. */
  const faera = useMemo(() => { const T = [0, 1, 2].map(() => new THREE.Matrix4()), O = [H, K, A], m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Vector3()
    return { stilla: (h: [number, number, number]) => { for (let i = 0; i < 3; i++) { T[i].makeTranslation(O[i].x, O[i].y, O[i].z).multiply(m.makeRotationX(h[i])).multiply(new THREE.Matrix4().makeTranslation(-O[i].x, -O[i].y, -O[i].z)); if (i) T[i].premultiply(T[i - 1]) } }, a: (v: THREE.Vector3) => { const [x, y] = hlutur(v.y); q.set(0, 0, 0); [1 - x, x * (1 - y), x * y].forEach((k, i) => { if (k) q.addScaledVector(p.copy(v).applyMatrix4(T[i]), k) }); return v.copy(q) } }
  }, [])
  const holR = (u: number, k = 0.5) => Math.max(0.02, (R0 * (1 + 0.07 * CI.current + 0.014 * Math.sin(st.current.t * 6.6 - u * 2))) * (1 - TH.current * lag(u) * (1.02 - 0.2 * k)))
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), q = st.current; q.t += dt
    // Súrefnisskuld safnast upp í göngu ef blóðið dugar ekki. Þá þarf að stoppa og jafna sig.
    const gengur = GE.current > 0.5 && !q.stopp; q.w += ((gengur ? 1 : 0) - q.w) * Math.min(1, dt * 3)
    if (GE.current > 0.5) { q.d = Math.min(1, Math.max(0, q.d + dt * (gengur ? (0.79 - FL.current) * 0.5 : -0.3))); if (q.d >= 1) q.stopp = true; else if (q.d < 0.08) q.stopp = false } else { q.stopp = false; q.d += (0.72 - q.d) * Math.min(1, dt) }
    q.f += dt * 3.1 * q.w; const m = q.w, h = q.th; h[0] = -m * (0.05 + 0.22 * Math.sin(q.f)); h[1] = m * (0.06 + 0.6 * Math.max(0, Math.cos(q.f + 0.35)) ** 1.6); h[2] = m * 0.16 * Math.sin(q.f + 2.4)
    F.b.forEach((b, i) => { b.rotation.x = h[i] }); faera.stilla(h)
    const pa = mjuk(0.35, 1, q.d); kalfi.u.kP.value = pa * (0.85 + 0.15 * Math.sin(q.t * 5)); kalfi.u.kF.value = FO.current; for (const e of [hud, glaer]) { e.u.kF.value = FO.current; e.u.kD.value = DR.current } thrad.u.kP.value = pa; thrad.u.kF.value = FO.current; thrad.u.kR.value = 1 + 0.12 * samdr()
    if (hringur.current) { F.c.getPointAt(0.36, hringur.current.position); faera.a(hringur.current.position); hringur.current.position.x -= 0.1; hringur.current.scale.setScalar(1 + 0.05 * Math.sin(q.t * 3)) }
    if (tappi.current) { const k = TA.current; tappi.current.visible = k > 0.03; tappi.current.scale.set(0.27 * k, 0.5 * k, 0.25 * k) }
    if (net.current) { const r = Math.max(0.05, holR(UM) - 0.02) * mjuk(0, 0.7, NE.current); net.current.visible = NE.current > 0.03; net.current.scale.set(r, 1, r) }
    M.aed.opacity = 0.5 * HJ.current; hlM.current.forEach((o) => { if (o?.morphTargetInfluences) o.morphTargetInfluences[0] = HL.current * (1 + 0.05 * Math.sin(q.t * 6.6)) })
    for (const [g, k, th, hl] of [[G.arm, 1, 0, 0], [G.okkli, AB.current, mjuk(0.95, 0.35, AB.current), 0.1]] as [THREE.BufferGeometry, number, number, number][]) {
      const P = g.attributes.position, y = (i: number) => -0.44 + 0.82 * k * (0.66 + 0.34 * bylgja((q.t * 0.95 - hl) - (1 - i / (NP - 1)) * 2.9, th))
      for (let i = 0; i < NP; i++) { const x = lerp(-0.93, 0.93, i / (NP - 1)), y1 = y(i), hal = (y(Math.min(NP - 1, i + 1)) - y(Math.max(0, i - 1))) / 0.0288, l = Math.min(0.07, 0.016 * Math.hypot(1, hal)); P.setXYZ(i * 2, x, y1 - l, 0.05 + hl * 0.1); P.setXYZ(i * 2 + 1, x, y1 + l, 0.05 + hl * 0.1) } P.needsUpdate = true
    }
  })
  const samdr = () => st.current.w * Math.max(0, Math.sin(st.current.f * 2)) ** 2
  const kl = () => TH.current * 3 + CI.current + Math.sin(st.current.t * 6.6) * 0.1, fr = (u: number, k: number) => Math.min(0.045, (R1 - holR(u, k)) * 0.35) + 0.012
  const blot = (u: number) => Math.min(1, u * 10, (1 - u) * 10), ferd = useMemo(() => Float32Array.from({ length: 90 }, (_, i) => slembi(i, 31)), []), fer2 = useMemo(() => Float32Array.from({ length: 34 }, (_, i) => slembi(i, 41)), []), virk = stig || s
  const IP: P3 = sima ? [-0.88, -2.3, 0] : [3.98, 0.95, 0], IK = sima ? 0.92 : 1.2, TP: P3 = sima ? [1.02, -2.22, 0] : [3.98, -1.95, 0], TK = sima ? 0.8 : 1.15
  return <group>
    <group position={sima ? [0.42, 1.12, 0] : [0, 0, 0]} scale={sima ? 0.64 : 1}>
      {/* Fóturinn séður innan frá */}
      <group position={[-2.5, 3.55, 0]} scale={0.57} rotation={[0, Math.PI / 2, 0]}>
        <primitive object={F.b[0]} />{F.hlutar.map((m, i) => <primitive key={i} object={m} />)}
        <mesh ref={hringur} material={M.hringur} rotation={[0, Math.PI / 2, 0]} raycast={() => null}><torusGeometry args={[0.52, 0.045, 12, 48]} /></mesh>
        <Agnir n={46} litur="#ffb0a0" ljos={0.5} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.16) % 1; if (u > 0.4 && slembi(i, 2) > FL.current) return false; F.c.getPointAt(u, o.position); o.position.x -= 0.1; faera.a(o.position); o.scale.setScalar(blot(u) * lerp(1, 0.7, u)) }}><sphereGeometry args={[0.062, 12, 9]} /></Agnir>
      </group>
      {/* Lærslagæðin skorin upp */}
      <Lag n={110} m={30} inn={(u, k) => holR(u, k)} ut={(u, k) => holR(u, k) + fr(u, k)} efni={hetta} lykill={kl} leid={leid} /><Lag n={110} m={30} inn={(u, k) => holR(u, k) + fr(u, k)} ut={() => R1} efni={fita} lykill={kl} leid={leid} />
      <Lag n={40} m={30} inn={() => R1} ut={() => R1 + 0.15} efni={media} lykill={() => 0} leid={leid} /><Lag n={40} m={24} inn={() => R1 + 0.15} ut={() => R1 + 0.2} efni={adv} lykill={() => 0} leid={leid} />
      <mesh ref={tappi} geometry={G.tappi} material={storka} position={[AX - 0.02, yU(0.39), 0.02]} raycast={() => null} />
      <group ref={net} position={[AX, yU(UM), 0]}><mesh geometry={G.net} material={M.stal} raycast={() => null} /></group>
      <Eintok n={90} geo={bf.raudkorn_ein} efni={M.rbk} f={(i, o, t) => {
        const lok = TA.current > 0.5, r0 = holR(ferd[i]), opid = lok ? 0.02 : Math.max(0.12, FL.current); ferd[i] += 0.016 * (0.09 + 0.13 * opid) * Math.min(2.6, (R0 / Math.max(0.12, r0)) ** 0.9); if (ferd[i] > 1) ferd[i] = 0.001
        const u = lok ? 0.02 + 0.24 * slembi(i, 21) + 0.008 * Math.sin(t * 1.3 + i) : ferd[i]; if (slembi(i, 3) > lerp(0.35, 1, opid) || (u > UM && slembi(i, 4) > opid + 0.15)) return false
        const r = holR(u), h = BOGI(0.08 + 0.84 * slembi(i, 5)), k = Math.sqrt(slembi(i, 6)) * Math.max(0, r - 0.14), hv = TH.current * 0.14 * mjuk(0.52, 0.62, u) * mjuk(0.92, 0.72, u); o.position.set(AX + Math.sin(h) * k + hv * Math.sin(t * 5 + i), yU(u), Math.cos(h) * k * 0.8 + 0.05); o.rotation.set(t * 0.9 + i, i * 2, t * 0.6); o.scale.setScalar(0.15 * Math.min(1, u * 14, (1 - u) * 14) * Math.min(1, (r + 0.03) / 0.2))
      }} />
      {/* Smærri æðar sem flytja blóð fram hjá þrengslunum */}
      {G.hl.map((q, j) => <mesh key={j} ref={(o) => { hlM.current[j] = o; o?.updateMorphTargets() }} geometry={q.g} material={M.hlid} raycast={() => null} />)}
      <Agnir n={44} litur="#ff6a5e" ljos={0.4} f={(i, t, o) => { if (slembi(i, 7) > HL.current) return false; const u = (slembi(i, 8) + t * 0.13) % 1; G.hl[i % 4].c.getPointAt(u, o.position); o.position.z += 0.1; o.scale.setScalar(0.055 * blot(u)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      {/* Hjáveita úr bláæð */}
      <mesh geometry={G.hjG} material={M.aed} renderOrder={4} raycast={() => null} />
      <Eintok n={34} geo={bf.raudkorn_ein} efni={M.rbk} f={(i, o, t) => { if (HJ.current < 0.4) return false; fer2[i] = (fer2[i] + 0.0036) % 1; const u = fer2[i]; G.hj.getPointAt(u, o.position); o.position.x += (slembi(i, 9) - 0.5) * 0.18; o.position.z += (slembi(i, 10) - 0.5) * 0.18; o.rotation.set(t + i, i * 2, t * 0.7); o.scale.setScalar(0.12 * blot(u)) }} />
      {/* cAMP í vöðvalaginu */}
      <Agnir n={40} litur="#6af0b0" ljos={0.5} f={(i, t, o) => { if (slembi(i, 11) > CI.current) return false; const h = i % 2 ? BOGI(0) : BOGI(1); o.position.set(AX + Math.sin(h) * (R1 + 0.075), yU((slembi(i, 12) + t * 0.01) % 1), Math.cos(h) * (R1 + 0.075) + 0.06); o.rotation.set(t, t + i, 0); o.scale.setScalar(0.05) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Merki position={[AX, YT + (sima ? 0.42 : 0.36), 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!sima && <Merki position={[-2.15, -3.05, 0.3]} texti={a.fot} flokkur={virk ? '' : 'daufur'} />}
      {!sima && n > 0 && n < 7 && n !== 5 && <Merki position={[AX - 0.45, yU(UM), 0.2]} hlid={-46} texti="Skella" flokkur="lina daufur" />}
      {!sima && n === 6 && <Merki position={[AX + 0.7, 1.3, 0.2]} hlid={40} texti="cAMP" flokkur="lina daufur" />}
      {!sima && n === 8 && <Merki position={[AX + 1.2, -2.05, 0.4]} hlid={0} texti="Bláæð" flokkur="daufur" />}
    </group>
    <Gluggi p={IP} k={IK} sima={sima} botn="#4a2a30">
      {VF.map(([y], i) => <mesh key={i} geometry={G.thrad[i]} material={thrad.e} position={[0, y, 0]} raycast={() => null} />)}
      {HF.map(([y], i) => <Haraed key={i} y={y} geo={G.har[i]} efni={M.har} syn={() => (i < 3 ? 1 : HL.current * 1.4 - 0.4)} />)}
      <Eintok n={42} geo={bf.raudkorn_ein} efni={M.rbk} f={(i, o, t) => { const j = i % 6, [y, l] = HF[j]; if (j > 2 && HL.current < 0.8) return false; if (slembi(i, 13) > 0.18 + 0.82 * FL.current) return false; const u = (slembi(i, 14) + t * (0.05 + 0.13 * FL.current)) % 1; o.position.set(lerp(-l, l, u), y, 0.17); o.rotation.set(1.2, 0.5 + 0.2 * Math.sin(t + i), 0); o.scale.setScalar(0.05 * blot(u)) }} />
      <Agnir n={90} litur="#5aa8ff" ljos={0.6} f={(i, t, o) => { if (slembi(i, 15) > FL.current * (1 - 0.75 * mjuk(0.2, 1, st.current.d))) return false; const [y, l] = HF[i % 3], u = (slembi(i, 16) + t * 0.32) % 1, m = i % 2 ? 1 : -1, x = (slembi(i, 17) - 0.5) * 1.7 * l * 0.9; o.position.set(x + 0.03 * Math.sin(t * 2 + i), y + m * lerp(0.03, 0.22, u), 0.22); if (Math.hypot(o.position.x, o.position.y) > 0.86) return false; o.scale.setScalar(0.02 * Math.min(1, u * 6, (1 - u) * 4)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={80} litur="#c8d84a" ljos={0.4} f={(i, t, o) => { if (slembi(i, 18) > mjuk(0.15, 1, st.current.d)) return false; const [y, l] = VF[i % 4]; o.position.set((slembi(i, 19) - 0.5) * 1.75 * l, y + (slembi(i, 20) - 0.5) * 0.26 + 0.015 * Math.sin(t * 2.4 + i), 0.2); if (Math.hypot(o.position.x, o.position.y) > 0.88) return false; o.rotation.set(t + i, i, 0); o.scale.setScalar(0.024) }}><dodecahedronGeometry args={[1, 0]} /></Agnir>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.2 : 1.17) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
    {/* Þrýstingur í handlegg og ökkla */}
    <group position={TP} scale={TK} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh material={M.rammi} position={[0, 0, -0.06]} raycast={() => null}><boxGeometry args={[2.08, 1.16, 0.08]} /></mesh><mesh material={M.skjar} position={[0, 0, -0.01]} raycast={() => null}><boxGeometry args={[1.96, 1.04, 0.04]} /></mesh>
      {[-0.44, -0.235, -0.03, 0.175, 0.38].map((q) => <mesh key={q} material={M.net} position={[0, q, 0.02]} raycast={() => null}><planeGeometry args={[1.86, 0.008]} /></mesh>)}
      <mesh geometry={G.arm} material={M.arm} frustumCulled={false} raycast={() => null} /><mesh geometry={G.okkli} material={M.okkli} frustumCulled={false} raycast={() => null} />
    </group>
    <Merki position={[TP[0], TP[1] - 0.76 * TK, 0.4]} texti={`Ökkli ${a.abi.toFixed(2).replace('.', ',').replace(/0$/, '')} af handlegg`} flokkur={virk ? '' : 'daufur'} />
  </group>
}
/** Háræð milli vöðvaþráða. syn: 0 falin og 1 fullvaxin. */
function Haraed({ y, geo, efni, syn }: { y: number; geo: THREE.BufferGeometry; efni: THREE.Material; syn: () => number }) {
  const r = useRef<THREE.Mesh>(null); useFrame(() => { if (r.current) { const k = Math.max(0, syn()); r.current.visible = k > 0.02; r.current.scale.set(1, k, k) } })
  return <mesh ref={r} geometry={geo} material={efni} position={[0, y, 0.17]} renderOrder={4} raycast={() => null} />
}
