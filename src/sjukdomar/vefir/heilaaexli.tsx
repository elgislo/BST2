import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { grein, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** ae: geisli æxlis. hola: holrúm eftir aðgerð. bj: bjúgur. inn: frumur sem hafa skriðið burt. dr: drep í miðju. th: þrýstingur. ge: geislar. ly: krabbalyf. ste: barksterar. dau: deyjandi frumur. */
const STIG = [
  { ae: 0, hola: 0, bj: 0, inn: 0, dr: 0, th: 0.24, ge: 0, ly: 0, ste: 0, dau: 0, merki: 'Hvelin eru jafnstór', nar: 'Stoðfrumur og taugafrumur' },
  { ae: 0.15, hola: 0, bj: 0.05, inn: 0.08, dr: 0, th: 0.25, ge: 0, ly: 0, ste: 0, dau: 0, merki: 'Lítið æxli', nar: 'Frumur skipta sér' },
  { ae: 0.32, hola: 0, bj: 0.35, inn: 0.45, dr: 0, th: 0.33, ge: 0, ly: 0, ste: 0, dau: 0, merki: 'Óskýr mörk', nar: 'Þær skríða á milli' },
  { ae: 0.53, hola: 0, bj: 0.75, inn: 0.75, dr: 1, th: 0.55, ge: 0, ly: 0, ste: 0, dau: 0, merki: 'Dauð miðja, lifandi jaðar', nar: 'Þéttar og ólíkar frumur' },
  { ae: 0.7, hola: 0, bj: 1, inn: 1, dr: 1, th: 1, ge: 0, ly: 0, ste: 0, dau: 0, merki: 'Heilinn ýtist til hliðar', nar: 'Taugafrumur víkja' },
  { ae: 0, hola: 0.36, bj: 0.3, inn: 0.6, dr: 0, th: 0.36, ge: 0, ly: 0, ste: 0, dau: 0, merki: 'Holrúm eftir aðgerð', nar: 'Stakar frumur eru eftir' },
  { ae: 0, hola: 0.33, bj: 0.22, inn: 0.32, dr: 0, th: 0.31, ge: 1, ly: 1, ste: 0, dau: 1, merki: 'Geislar úr mörgum áttum', nar: 'DNA skemmist og frumur deyja' },
  { ae: 0.62, hola: 0, bj: 0.3, inn: 1, dr: 1, th: 0.55, ge: 0, ly: 0, ste: 1, dau: 0, merki: 'Minni bjúgur', nar: 'Æxlið er enn til staðar' },
]
const PI = Math.PI, NT = 430, NH = 96, CX = 0.74, CY = 0.4
/** Útlína heilans í þversniði. */
const utl = (w: number) => { const c = Math.abs(Math.cos(w)) / 1.74, s = Math.sin(w), h = Math.abs(s) / (s > 0 ? 1.44 : 1.24); return (c ** 2.35 + h ** 2.35) ** (-1 / 2.35) * (1 + 0.012 * Math.sin(w * 9 + 1)) * (1 - 0.1 * Math.exp(-((((w > PI ? w - 2 * PI : w) + PI / 2) / 0.3) ** 2))) }
const hornmunur = (a: number, b: number) => { let d = a - b; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; return d }
/** Skorur í berkinum: horn, dýpt og bugða. Sú fyrsta er langa rifan milli heilahvela. */
const SKORUR = [{ w: PI / 2, d: 0.94, b: 0, v: 0.026 }, { w: -0.2, d: 0.66, b: 0.5, v: 0.026 }, { w: PI + 0.2, d: 0.66, b: -0.5, v: 0.026 }, ...Array.from({ length: 24 }, (_, i) => ({ w: (i / 24) * 2 * PI + 0.13 + 0.07 * (slembi(i, 1) - 0.5), d: 0.17 + 0.24 * slembi(i, 2), b: 0.5 * (slembi(i, 3) - 0.5), v: 0.017 })).filter((q) => Math.abs(hornmunur(q.w, PI / 2)) > 0.16 && Math.abs(hornmunur(q.w, -0.2)) > 0.14 && Math.abs(hornmunur(q.w, PI + 0.2)) > 0.14 && Math.abs(hornmunur(q.w, -PI / 2)) > 0.3)]
const spor = (x: number, y: number, a: number, b: number, w: number) => { const c = Math.cos(w), s = Math.sin(w); return Math.hypot((x * c + y * s) / a, (-x * s + y * c) / b) }
/** Hve langt er frá æxlismiðjunni út að útlínu í gefna átt. */
function lengd(dx: number, dy: number) { let a = 0, b = 4; for (let i = 0; i < 22; i++) { const m = (a + b) / 2, x = CX + dx * m, y = CY + dy * m; if (Math.hypot(x, y) < utl(Math.atan2(y, x))) a = m; else b = m } return a }
const jadar = (w: number) => 1 + 0.09 * Math.sin(w * 3 + 0.6) + 0.06 * Math.sin(w * 5 + 2)
/** Vefurinn ýtist frá æxlinu en útlínan stendur kyrr því höfuðkúpan gefur ekki eftir. */
const yta = (r: number, L: number, w: number, R: number) => { const q = Math.min(R * jadar(w), L * 0.9); return Math.sqrt(q * q + (1 - (q * q) / (L * L)) * r * r) }
/** Þversnið heilans sem eitt net. Litirnir segja hvað er börkur, hvítt efni, kjarnar og heilahólf. */
function buaHeila() {
  const W = NT + 1, n = W * (NH + 3), P = new Float32Array(n * 3), C = new Float32Array(n * 3), rad = new Float32Array(n), L = new Float32Array(n), horn = new Float32Array(n), Z = new Float32Array(n), hvitt = new Float32Array(n), ix: number[] = []
  const l = ['#b27a72', '#e2ccb2', '#b48a78', '#2f6496', '#3c1c22'].map((c) => new THREE.Color(c)), c = new THREE.Color()
  for (let j = 0; j < NH + 3; j++) for (let i = 0; i <= NT; i++) {
    const k = j * W + i, w = (i / NT) * 2 * PI, R = utl(w), q = Math.min(1, j / NH) ** 0.8, r = R * q, x = Math.cos(w) * r, y = Math.sin(w) * r, su = 0.5 + 0.25 * Math.sin(x * 21 + Math.sin(y * 17) * 2) + 0.25 * Math.sin(y * 23 + x * 9)
    let d = R - r, gap = 0
    for (const o of SKORUR) { const Ro = utl(o.w), s = Ro - r, h = Math.max(0, s), lat = Math.abs(hornmunur(w, o.w) - o.b * h * h - 0.05 * Math.sin(h * 11 + o.w * 5) * (o.b ? 1 : 0)) * r, m = s < o.d ? lat : Math.hypot(lat, s - o.d); if (Math.abs(hornmunur(w, o.w)) > 1.2) continue; d = Math.min(d, m); gap = Math.max(gap, 1 - mjuk(o.v * 0.6, o.v * 1.7, m)) }
    const X = Math.abs(x), hol = Math.max(1 - mjuk(0.82, 1.05, spor(X - 0.23, y - 0.24, 0.27, 0.095, 0.5)), (1 - mjuk(0.02, 0.05, X)) * (1 - mjuk(0.17, 0.22, Math.abs(y + 0.2)))), kj = Math.max(1 - mjuk(0.86, 1.05, spor(X - 0.25, y + 0.2, 0.2, 0.18, 0)), 1 - mjuk(0.86, 1.05, spor(X - 0.66, y + 0.12, 0.13, 0.26, -0.25)), 1 - mjuk(0.86, 1.05, spor(X - 0.53, y - 0.3, 0.08, 0.13, -0.5))), bork = 1 - mjuk(0.088, 0.115, d)
    c.copy(l[1]).offsetHSL(0, 0, (su - 0.5) * 0.045).lerp(l[2], kj * 0.9).lerp(l[0], bork).lerp(l[3], hol).lerp(l[4], gap * (1 - hol)); if (j > NH) c.copy(l[0]).multiplyScalar(0.8)
    C.set([c.r, c.g, c.b], k * 3); hvitt[k] = (1 - bork) * (1 - hol) * (1 - gap)
    Z[k] = j > NH ? (j === NH + 1 ? -0.12 : -0.62) : -0.34 * hol - 0.24 * gap + 0.03 * bork - 0.05 * mjuk(0.05, 0, R - r) + 0.012 * su
    const dx = x - CX, dy = y - CY, rr = Math.hypot(dx, dy) || 1e-4; rad[k] = rr; horn[k] = Math.atan2(dy, dx); L[k] = j >= NH ? rr : Math.max(rr, lengd(dx / rr, dy / rr)); P.set([x, y, Z[k]], k * 3)
    if (j < NH + 2 && i < NT) ix.push(k, k + W, k + 1, k + 1, k + W, k + W + 1)
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C.slice(), 3)); g.setIndex(ix); g.computeVertexNormals()
  return { g, C, rad, L, horn, Z, hvitt }
}
/** Hringur úr beini eða himnu sem fylgir útlínu heilans og er opinn niðri þar sem heilastofninn fer út. */
function hringur(inn: number, ut: number, dypt: number, op = 0.2) {
  const p = (d: number, n: number) => Array.from({ length: 141 }, (_, i) => { const w = -PI / 2 + op + (n ? 1 - i / 140 : i / 140) * (2 * PI - 2 * op), r = utl(w) * 1.045 + d; return new THREE.Vector2(Math.cos(w) * r, Math.sin(w) * r) })
  return new THREE.ExtrudeGeometry(new THREE.Shape([...p(ut, 0), ...p(inn, 1)]), { depth: dypt, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 1 })
}
const DREP = /* glsl */ `float r=length(vO.xy)+.16*(vs(vO*3.)-.5);float n=1.-smoothstep(.34,.62,r);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.55,.42,.16),vec3(.2,.13,.06),vs(vO*7.)),n*kD);float b=smoothstep(.62,.8,vs(vO*5.+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.02,.03),b*kD*.8*(1.-n));`
const NF = 170, NS = 26, BJ = new THREE.Color('#5688b4')
export function Fyrirferdin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height)
  const AE = useMjukt(a.ae, 0.5), HO = useMjukt(a.hola, 0.5), BU = useMjukt(a.bj, 0.5), INN = useMjukt(a.inn, 0.4), DR = useMjukt(a.dr, 0.5), TH = useMjukt(a.th, 0.5), GE = useMjukt(a.ge, 0.8), LY = useMjukt(a.ly, 0.8), SB = useMjukt(a.ste, 0.8), DA = useMjukt(a.dau, 0.6), T = useRef(0), sid = useRef(NaN), aexli = useRef<THREE.Group>(null), hola = useRef<THREE.Mesh>(null), sula = useRef<THREE.Mesh>(null)
  const H = useMemo(buaHeila, [])
  const { e: aex, u } = useBodefni({ a: '#a04c92', b: '#5e2458', tid: 3, hryf: 0.05, gljai: 0.6 }, 'heilaaexli', DREP, { kD: 0 })
  const bein = useVef({ a: '#dccaa4', b: '#a08a5e', tid: 7, hryf: 0.015, gljai: 0.25 }), fruma = useVef({ a: '#b058a0', b: '#6a2c62', tid: 5, hryf: 0.06, gljai: 0.5 }), taug = useVef({ a: '#d8b48c', b: '#9a7048', tid: 4, hryf: 0.03, gljai: 0.4 }), stod = useVef({ a: '#6fb0a4', b: '#38706a', tid: 4, hryf: 0.03, gljai: 0.4 }), kj = useVef({ a: '#3e1a50', b: '#220c30', tid: 5, hryf: 0.05 }), aedar = useVef({ a: '#d03038', b: '#86141c', tid: 5, hryf: 0.02, gljai: 0.7 })
  const M = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.4, ...x })
    return { heili: m('#ffffff', { vertexColors: true, roughness: 0.5, clearcoat: 0.55, clearcoatRoughness: 0.4 }), basti: m('#8a3440'), vokvi: m('#28588a', { roughness: 0.2, clearcoat: 1 }), hvitt: m('#d8c2a8'), gler: m('#c8dcec', { transparent: true, opacity: 0.12, roughness: 0.1, depthWrite: false }), sula: m('#e07a3a', { emissive: '#80300a', emissiveIntensity: 0.35 }), strik: m('#ffd060', { emissive: '#a07010', emissiveIntensity: 0.5 }), umgjord: m('#8a96a8', { metalness: 0.3 }), botn: m('#2c2230', { clearcoat: 0, roughness: 0.9 }), geisli: new THREE.MeshBasicMaterial({ color: '#8ec8ff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }) }
  }, [])
  const G = useMemo(() => {
    const kula = new THREE.IcosahedronGeometry(1, 28), P = kula.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), w = Math.atan2(y, x), k = lerp(1, jadar(w), Math.hypot(x, y)) * (1 + 0.05 * Math.sin(x * 9 + y * 7) * Math.cos(z * 8 + x * 3)); P.setXYZ(i, x * k, y * k, z * k) } kula.computeVertexNormals()
    const kr = (p: number[][], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], q[2]))), 40, r, 9)
    const krans = mergeGeometries(Array.from({ length: 13 }, (_, i) => { const w = i * 0.483; return kr([0, 1, 2, 3, 4].map((k) => { const r = 1.08 - k * 0.15, h = w + 0.16 * Math.sin(k * 2 + i) + k * 0.1; return [Math.cos(h) * r, Math.sin(h) * r, 0.16 + 0.7 * Math.sqrt(Math.max(0, 1 - Math.min(1, r) ** 2)) + 0.05] }), 0.02) }))
    const arma = (n: number, l: number, r: number, s: number) => mergeGeometries([new THREE.SphereGeometry(r, 26, 20).toNonIndexed(), ...Array.from({ length: n }, (_, i) => { const w = (i / n) * 2 * PI + s, q = l * (0.75 + 0.5 * slembi(i + n * 3, 4)); return grein([[Math.cos(w) * r * 0.6, Math.sin(w) * r * 0.6, 0], [Math.cos(w + 0.15) * q * 0.6, Math.sin(w + 0.15) * q * 0.6, 0.02], [Math.cos(w - 0.1) * q, Math.sin(w - 0.1) * q, -0.02]], r * 0.4, 0.008, 0.6).toNonIndexed() })])!
    const g = new THREE.CylinderGeometry(0.06, 0.34, 3.3, 28, 1, true).translate(0, 1.65, 0)
    const aexf = new THREE.IcosahedronGeometry(1, 8), Q = aexf.attributes.position; for (let i = 0; i < Q.count; i++) { const k = 1 + 0.16 * Math.sin(Q.getX(i) * 4 + 1) * Math.cos(Q.getY(i) * 5) + 0.1 * Math.sin(Q.getZ(i) * 6); Q.setXYZ(i, Q.getX(i) * k * 1.12, Q.getY(i) * k * 0.92, Q.getZ(i) * k * 0.8) } aexf.computeVertexNormals()
    return { kula, krans, kupa: hringur(0.05, 0.25, 0.62), himna: hringur(0.028, 0.05, 0.56), dypi: hringur(-0.5, 0.045, 0.04, 0.16), taug: arma(6, 0.5, 0.125, 0.3), stod: arma(8, 0.28, 0.07, 0), geisli: g, sula: new THREE.CylinderGeometry(0.062, 0.062, 1, 20).translate(0, 0.5, 0), stofn: new THREE.CapsuleGeometry(0.27, 0.75, 8, 28).scale(1, 1, 0.7), fruma: aexf, ball: new THREE.SphereGeometry(1, 18, 14) }
  }, [])
  /** Staður frumna sem skríða burt: horn, fjarlægð í óbreyttum heila og lengd út að útlínu. Sumar fara eftir hvíta efninu yfir í hitt hvelið. */
  const SKRID = useMemo(() => Array.from({ length: NF }, (_, i) => { const yfir = i % 5 === 0; let x: number, y: number; if (yfir) { const q = slembi(i, 5); x = lerp(0.45, -0.75, q); y = 0.42 + 0.06 * Math.sin(i) + 0.28 * mjuk(0.55, 1, q) } else { const w = slembi(i, 6) * 2 * PI, r = 0.12 + 0.72 * Math.sqrt(slembi(i, 7)); x = CX + Math.cos(w) * r * 1.05; y = CY + Math.sin(w) * r } const d = Math.hypot(x, y), R = utl(Math.atan2(y, x)); if (d > R - 0.12) { x *= (R - 0.12) / d; y *= (R - 0.12) / d } const dx = x - CX, dy = y - CY, r = Math.hypot(dx, dy) || 1e-3; return { r, L: lengd(dx / r, dy / r), w: Math.atan2(dy, dx) } }), [])
  const Rm = () => Math.max(AE.current, HO.current) * 0.94 + 0.09 * BU.current
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current, R = Rm(), B = BU.current; u.kD.value = DR.current
    const l = R * 7 + B * 13
    if (!(Math.abs(l - sid.current) < 0.004)) {
      sid.current = l; const P = H.g.attributes.position.array as Float32Array, C = H.g.attributes.color.array as Float32Array
      for (let k = 0; k < H.rad.length; k++) {
        const w = H.horn[k], r = yta(H.rad[k], H.L[k], w, R); P[k * 3] = CX + Math.cos(w) * r; P[k * 3 + 1] = CY + Math.sin(w) * r
        const f = H.hvitt[k] * B * 0.72 * (1 - mjuk(0.12, 0.42 + 0.6 * B + 0.16 * Math.sin(w * 6 + 1) + 0.08 * Math.sin(w * 11), H.rad[k])); C[k * 3] = lerp(H.C[k * 3], BJ.r, f); C[k * 3 + 1] = lerp(H.C[k * 3 + 1], BJ.g, f); C[k * 3 + 2] = lerp(H.C[k * 3 + 2], BJ.b, f)
      }
      H.g.attributes.position.needsUpdate = true; H.g.attributes.color.needsUpdate = true; H.g.computeVertexNormals()
    }
    if (aexli.current) { const k = Math.max(0.001, AE.current * (1.03 + 0.012 * Math.sin(t * 2))); aexli.current.scale.set(k, k, k * 0.55); aexli.current.visible = AE.current > 0.01 }
    if (hola.current) { const k = Math.max(0.001, HO.current * 1.05); hola.current.scale.set(k, k, 0.14); hola.current.visible = HO.current > 0.01 }
    if (sula.current) sula.current.scale.y = 2.5 * TH.current * (1 + 0.03 * Math.sin(t * 6))
    M.geisli.opacity = 0.16 * GE.current * (0.75 + 0.25 * Math.sin(t * 3))
  })
  const virk = stig || s, IP: [number, number, number] = sima ? [-0.95, -4.05, 0] : [4.2, 0.55, 0], IK = sima ? 1.25 : 1
  const skrid = (i: number, o: THREE.Object3D, t: number) => { const f = SKRID[i], r = yta(f.r + 0.015 * Math.sin(t * 0.8 + i), f.L, f.w, Rm()); o.position.set(CX + Math.cos(f.w) * r, CY + Math.sin(f.w) * r, 0.075) }
  /** Frumur í stækkuðu myndinni. */
  const inni = (i: number, o: THREE.Object3D, t: number) => { const w = i * 2.4 + 0.5, r = 0.82 * Math.sqrt((i + 0.4) / NS); o.position.set(Math.cos(w) * r + 0.02 * Math.sin(t * 0.7 + i), Math.sin(w) * r + 0.02 * Math.cos(t * 0.6 + i * 2), 0.2 + 0.05 * (i % 3)) }
  return <group position={sima ? [-0.12, 2.2, 0] : [-0.1, 0.05, 0]} scale={sima ? 0.72 : 1}>
    <group rotation={[0.1, 0.1, 0]} position={sima ? [0, 0, 0] : [-0.12, 0, 0]} scale={sima ? 1.08 : 1.13}>
      <mesh geometry={G.dypi} material={M.vokvi} position={[0, 0, -0.62]} raycast={() => null} />
      <mesh geometry={G.kupa} material={bein} position={[0, 0, -0.5]} raycast={() => null} /><mesh geometry={G.himna} material={M.basti} position={[0, 0, -0.42]} raycast={() => null} />
      <mesh geometry={G.stofn} material={M.hvitt} position={[0, -1.42, -0.32]} raycast={() => null} />
      <mesh geometry={H.g} material={M.heili} frustumCulled={false} raycast={() => null} />
      <mesh ref={hola} geometry={G.kula} material={M.vokvi} position={[CX, CY, -0.08]} raycast={() => null} />
      <group ref={aexli} position={[CX, CY, -0.02]}><mesh geometry={G.kula} material={aex} raycast={() => null} />{a.dr > 0 && <mesh geometry={G.krans} material={aedar} raycast={() => null} />}</group>
      <Eintok n={NF} geo={G.ball} efni={fruma} f={(i, o, t) => { const k = mjuk(slembi(i, 8) * 0.85, slembi(i, 8) * 0.85 + 0.15, INN.current); if (k < 0.03) return false; skrid(i, o, t); o.rotation.z = SKRID[i].w; o.scale.set(0.034 * k, 0.02 * k, 0.02 * k) }} />
      {/* Bjúgur: vökvi sem lekur úr æðunum í kring */}
      <Agnir n={70} litur="#9cd0f0" ljos={0.2} gegn={0.8} r={0.026} f={(i, t, o) => { if (slembi(i, 9) > BU.current) return false; const q = (slembi(i, 10) + t * 0.09) % 1, w = slembi(i, 11) * 2 * PI, L = 0.42 + 0.3 * BU.current, r = Rm() * 0.95 + q * L; const x = CX + Math.cos(w) * r, y = CY + Math.sin(w) * r; if (Math.hypot(x, y) > utl(Math.atan2(y, x)) - 0.1 || x < 0.05) return false; o.position.set(x, y, 0.09); o.scale.setScalar(Math.sin(PI * q)) }} />
      {a.ge > 0 && [0.35, 1.25, 2.3, 3.6, 5.3].map((w, i) => <mesh key={i} geometry={G.geisli} material={M.geisli} position={[CX, CY, 0.25]} rotation={[0, 0, w]} renderOrder={6} raycast={() => null} />)}
      <Agnir n={60} litur="#ffb040" ljos={0.45} f={(i, t, o) => { if (slembi(i, 12) > LY.current) return false; const q = (slembi(i, 13) + t * 0.1) % 1, f = SKRID[(i * 3) % NF], r = lerp(1.1, f.r, mjuk(0, 0.8, q)); const x = CX + Math.cos(f.w + 0.4 * (1 - q)) * r * 0.9, y = CY + Math.sin(f.w + 0.4 * (1 - q)) * r * 0.8; if (Math.hypot(x, y) > utl(Math.atan2(y, x))) return false; o.position.set(x, y, 0.14); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 7)) }}><octahedronGeometry args={[0.045, 0]} /></Agnir>
      <Agnir n={54} litur="#8ae070" ljos={0.35} f={(i, t, o) => { if (slembi(i, 14) > SB.current) return false; const w = i * 2.4, r = Rm() * (1.02 + 0.45 * slembi(i, 15)); const x = CX + Math.cos(w) * r, y = CY + Math.sin(w) * r; if (Math.hypot(x, y) > utl(Math.atan2(y, x)) - 0.05) return false; o.position.set(x, y, 0.16); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.8 + 0.25 * Math.sin(t * 2 + i)) }}><octahedronGeometry args={[0.04, 0]} /></Agnir>
    </group>
    {/* Þrýstingur í höfðinu. Strikið er venjulegt gildi. */}
    <group position={sima ? [1.75, -4, 0.2] : [2.68, 0, 0.2]}>
      <mesh position={[0, 0, 0]} material={M.gler} renderOrder={5} raycast={() => null}><capsuleGeometry args={[0.1, 2.5, 8, 24]} /></mesh>
      <mesh ref={sula} geometry={G.sula} material={M.sula} position={[0, -1.25, 0]} raycast={() => null} />
      <mesh position={[0, -1.25 + 2.5 * 0.27, 0]} rotation={[PI / 2, 0, 0]} material={M.strik} raycast={() => null}><torusGeometry args={[0.115, 0.014, 8, 32]} /></mesh>
    </group>
    {/* Smásjármynd af vefnum í kringum æxlið */}
    <group position={IP} scale={IK} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh material={M.botn} position={[0, 0, -0.12]} raycast={() => null}><circleGeometry args={[1, 60]} /></mesh><mesh material={M.umgjord} raycast={() => null}><torusGeometry args={[1.02, 0.045, 14, 80]} /></mesh>
      <Eintok n={4} geo={G.taug} efni={taug} f={(i, o, t) => { const p = [[-0.42, 0.35], [0.4, 0.42], [-0.3, -0.42], [0.45, -0.35]][i], k = 1 - 0.4 * mjuk(0.5, 1, INN.current) * (i % 2 ? 1 : 0.6); o.position.set(p[0], p[1], 0); o.rotation.z = i * 1.3 + 0.04 * Math.sin(t * 0.6 + i); o.scale.setScalar(0.92 * k) }} />
      <Eintok n={6} geo={G.stod} efni={stod} f={(i, o, t) => { const p = [[0.02, 0.08], [-0.74, -0.08], [0.76, 0.04], [0.05, 0.74], [0.08, -0.72], [-0.02, -0.28]][i]; o.position.set(p[0], p[1], 0.03); o.rotation.z = i + 0.05 * Math.sin(t * 0.5 + i); o.scale.setScalar(0.95) }} />
      {[0, 1].map((m) => <Eintok key={m} n={NS} geo={m ? G.ball : G.fruma} efni={m ? kj : fruma} f={(i, o, t) => { const k = mjuk(i / NS - 0.04, i / NS + 0.08, INN.current * 0.98); if (k < 0.03) return false; inni(i, o, t); const d = i % 3 === 0 ? DA.current : 0, sk = 1 - 0.62 * d * (0.6 + 0.4 * Math.sin(t * 1.5 + i)), st = 0.115 + 0.05 * slembi(i, 16); if (m) { o.position.z += st * 0.72; o.scale.set(st * 0.58 * k * sk, st * 0.46 * k * sk, st * 0.3 * k) } else o.scale.setScalar(st * k * sk); o.rotation.z = i * 1.7 + 0.1 * Math.sin(t * 0.5 + i) }} />)}
      <Eintok n={36} geo={G.ball} efni={fruma} f={(i, o, t) => { if (DA.current < 0.2) return false; const n = (i % 6) * 3; inni(n, o, t); const q = (t * 0.3 + slembi(n, 17)) % 1, w = i * 2.1; o.position.x += Math.cos(w) * 0.24 * q; o.position.y += Math.sin(w) * 0.24 * q; o.position.z += 0.1; o.scale.setScalar(0.034 * DA.current * (1 - q)) }} />
    </group>
    <Merki position={a.th > 0.8 ? [-0.55, 0.95, 0.4] : a.ae || a.hola ? [CX + 0.1, CY + 0.66 * Math.max(a.ae, a.hola) + 0.3, 0.6] : [0.02, 0.72, 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={sima ? [1.75, -5.55, 0.3] : [2.68, -1.62, 0.3]} texti="Þrýstingur" flokkur="daufur" />
    <Merki position={[IP[0], IP[1] - 1.22 * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
    {a.th < 0.5 && <Merki position={[-0.3, 0.12, 0.3]} hlid={sima ? 0 : -52} texti="Heilahólf" flokkur={sima ? 'daufur' : 'lina daufur'} />}{!sima && <Merki position={[-1.35, 1.42, 0.2]} texti="Höfuðkúpa" flokkur="daufur" />}
  </group>
}
