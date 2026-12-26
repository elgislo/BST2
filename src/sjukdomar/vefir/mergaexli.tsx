import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi, hnudur } from './sameiginlegt/gluggi'

/** pl: hlutfall mergsins sem æxlisfrumur fylla. ho: stærð gata í beininu. br: samfall. oc: beinátfrumur. mp: M-prótein. fj: fjölbreytt mótefni. hi: tappar í nýrnapíplu. bz, le, da, ny, zo, ct: meðferð. */
const STIG = [
  { pl: 0.02, ho: 0, br: 0, oc: 0.25, mp: 0, fj: 1, hi: 0, bz: 0, le: 0, da: 0, ny: 0, zo: 0, ct: 0, merki: 'Örfáar plasmafrumur', nyra: 'Hrein nýrnapípla' },
  { pl: 0.08, ho: 0, br: 0, oc: 0.25, mp: 0.22, fj: 0.85, hi: 0, bz: 0, le: 0, da: 0, ny: 0, zo: 0, ct: 0, merki: 'Einn stofn plasmafrumna', nyra: 'Hrein nýrnapípla' },
  { pl: 0.32, ho: 0.12, br: 0, oc: 0.35, mp: 0.55, fj: 0.5, hi: 0.08, bz: 0, le: 0, da: 0, ny: 0, zo: 0, ct: 0, merki: 'Stofninn stækkar', nyra: 'Fáar léttar keðjur' },
  { pl: 0.72, ho: 0.85, br: 0, oc: 1, mp: 0.9, fj: 0.22, hi: 0.65, bz: 0, le: 0, da: 0, ny: 0, zo: 0, ct: 0, merki: 'Göt í beininu', nyra: 'Tappar í nýrnapíplu' },
  { pl: 0.88, ho: 1, br: 1, oc: 1, mp: 1, fj: 0.12, hi: 1, bz: 0, le: 0, da: 0, ny: 0, zo: 0, ct: 0, merki: 'Hryggjarliður fellur saman', nyra: 'Tappar loka píplunni' },
  { pl: 0.16, ho: 0.75, br: 0, oc: 0.35, mp: 0.2, fj: 0.5, hi: 0.15, bz: 1, le: 0, da: 0, ny: 0, zo: 0, ct: 0, merki: 'Æxlisfrumur deyja', nyra: 'Færri tappar' },
  { pl: 0.18, ho: 0.75, br: 0, oc: 0.4, mp: 0.22, fj: 0.5, hi: 0.15, bz: 0, le: 1, da: 0, ny: 0, zo: 0, ct: 0, merki: 'Vöxturinn stöðvast', nyra: 'Færri tappar' },
  { pl: 0.12, ho: 0.75, br: 0, oc: 0.35, mp: 0.15, fj: 0.4, hi: 0.12, bz: 0, le: 0, da: 1, ny: 0, zo: 0, ct: 0, merki: 'Mótefni merkja frumurnar', nyra: 'Færri tappar' },
  { pl: 0.04, ho: 0.7, br: 0, oc: 0.3, mp: 0.07, fj: 0.75, hi: 0.08, bz: 0, le: 0, da: 0, ny: 1, zo: 0, ct: 0, merki: 'Mergurinn byggist upp', nyra: 'Færri tappar' },
  { pl: 0.68, ho: 0.6, br: 0, oc: 0.12, mp: 0.85, fj: 0.22, hi: 0.6, bz: 0, le: 0, da: 0, ny: 0, zo: 1, ct: 0, merki: 'Beinátið hægir á sér', nyra: 'Tapparnir eru óbreyttir' },
  { pl: 0.06, ho: 0.75, br: 0, oc: 0.35, mp: 0.08, fj: 0.3, hi: 0.1, bz: 0, le: 0, da: 0, ny: 0, zo: 0, ct: 1, merki: 'T-frumur ráðast á æxlið', nyra: 'Færri tappar' },
]
const W = 1.95, H = 1.38, TH = 0.17, DI = 0.52
const LITIR = ['#5ab4ff', '#8ae07a', '#ffd05a', '#ff8a5a', '#b89aff']
/** Hálf breidd liðbolsins í hæð y. Hliðarnar eru aðeins íhvolfar. */
const br = (y: number, w = W, h = H) => { const t = Math.min(1, Math.abs(y) / h); return w * (0.86 + 0.14 * t * t) - 0.24 * mjuk(0.86, 1, t) ** 2 }
const utlina = (d: number, h = H, h0 = -H) => { const p: [number, number][] = [], n = 40; for (let i = 0; i <= n; i++) { const y = lerp(h0 + d, h - d, i / n); p.push([br(y) - d, y]) } for (let i = n; i >= 0; i--) { const y = lerp(h0 + d, h - d, i / n); p.push([-(br(y) - d), y]) } return p }
const form = (p: [number, number][], gat?: [number, number][]) => { const s = new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x, y))); if (gat) s.holes.push(new THREE.Path(gat.slice().reverse().map(([x, y]) => new THREE.Vector2(x, y)))); return s }
/** Götin sem beinátfrumurnar éta. */
const GOT = [{ x: -0.95, y: 0.3, r: 0.68 }, { x: 0.8, y: -0.42, r: 0.66 }, { x: 0.45, y: 0.72, r: 0.46 }, { x: -0.55, y: -0.78, r: 0.44 }]
const nanast = (x: number, y: number) => Math.min(...GOT.map((q) => Math.hypot(q.x - x, q.y - y) - q.r))
/** Net beinbjálka: hver bjálki tengir tvo hnúta. */
const net = (h0: number, h1: number, fra: number) => {
  const nx = 12, ny = Math.round((h1 - h0) / 0.34), B: [number, number, number, number, number, number][] = [], hn = (i: number, j: number) => { const y = lerp(h0, h1, j / ny), w = br(y) - TH; return [lerp(-w, w, i / nx) + (i && i < nx ? 0.2 * (slembi(i * 31 + j, fra) - 0.5) : 0), y + (j && j < ny ? 0.18 * (slembi(i * 17 + j, fra + 1) - 0.5) : 0), -0.12 - 0.4 * slembi(i * 7 + j * 3, fra + 2)] as P3 }
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const a = hn(i, j); if (i < nx && j && j < ny && slembi(i * 13 + j, fra + 3) < 0.7) B.push([...a, ...hn(i + 1, j)]); if (j < ny && slembi(i * 5 + j * 11, fra + 4) < 0.92) B.push([...a, ...hn(i, j + 1)]) }
  return B
}
const NET = net(-H + TH, H - TH, 50)
/** Sæti fyrir frumur í mergnum. Þau sem eru næst götunum fyllast fyrst af æxlisfrumum. */
const S: { x: number; y: number; z: number; d: number }[] = []
for (let i = 0; i < 6000 && S.length < 135; i++) { const y = (slembi(i, 61) - 0.5) * 2 * (H - TH - 0.17), x = (slembi(i, 62) - 0.5) * 2 * (br(y) - TH - 0.18), z = 0.02 - 0.3 * slembi(i, 63); if (S.every((q) => Math.hypot(q.x - x, q.y - y) > 0.262)) S.push({ x, y, z, d: nanast(x, y) + 0.25 * slembi(i, 64) }) }
S.sort((p, q) => p.d - q.d)
const NS = S.length, NP = 190
const ATF: { g: number; w: number }[] = [{ g: 0, w: 2.3 }, { g: 1, w: -0.5 }, { g: 0, w: 4.2 }, { g: 2, w: 0.9 }, { g: 1, w: 3.9 }, { g: 3, w: 3.6 }, { g: 0, w: 0.4 }, { g: 1, w: 1.5 }]
const PIP = 9
/** Liðbolur í hrygg skorinn í tvennt, nýrnapípla í glugga og prótein í blóði sem lína. */
export function Mergaexli({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), T = useRef(0), efri = useRef<THREE.Group>(null), sidBr = useRef(NaN)
  const PL = useMjukt(a.pl, 0.5), HO = useMjukt(a.ho, 0.45), BR = useMjukt(a.br, 1.6), OC = useMjukt(a.oc, 0.7), MP = useMjukt(a.mp, 0.6), FJ = useMjukt(a.fj, 0.6), HI = useMjukt(a.hi, 0.5), BZ = useMjukt(a.bz, 0.8), LE = useMjukt(a.le, 0.8), DA = useMjukt(a.da, 0.8), NY = useMjukt(a.ny, 0.6), ZO = useMjukt(a.zo, 0.8), CT = useMjukt(a.ct, 0.8)
  const bein = useVef({ a: '#cdb890', b: '#967c52', tid: 4, hryf: 0.03, gljai: 0.3, tvihlida: true }), bjalki = useVef({ a: '#d2bd94', b: '#9a8056', tid: 5, hryf: 0.02, gljai: 0.3 }), mergur = useVef({ a: '#7c2c30', b: '#4a161c', tid: 3, hryf: 0.03, gljai: 0.2, tvihlida: true }), brjosk = useVef({ a: '#8fa8b8', b: '#5e7686', tid: 3, hryf: 0.02, gljai: 0.5 }), maena = useVef({ a: '#e0c060', b: '#b8923c', tid: 1.5, hryf: 0.006, gljai: 0.7 })
  const plasma = useVef({ a: '#b07ae0', b: '#6432a4', tid: 3.5, hryf: 0.03, gljai: 0.5 }), raud = useVef({ a: '#c85a58', b: '#8c2c34', tid: 5, hryf: 0.02, gljai: 0.4 }), hvit = useVef({ a: '#d8c49c', b: '#a08658', tid: 5, hryf: 0.03, gljai: 0.4 }), nyfr = useVef({ a: '#7ccc98', b: '#3c8a5c', tid: 4, hryf: 0.03, gljai: 0.4 }), at = useVef({ a: '#d87848', b: '#8c3a20', tid: 4, hryf: 0.05, gljai: 0.5 }), tfr = useVef({ a: '#6aa8e8', b: '#2c5ca8', tid: 4, hryf: 0.04, gljai: 0.4 })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.35, ...x }); return { kj: m('#3a1a68'), atkj: m('#5a2030'), pipla: m('#b87468'), pkj: m('#5a3464'), tappi: m('#c08a38', { roughness: 0.35 }), grunn: m('#8a5a70'), skjar: m('#141b26', { roughness: 0.9 }), rammi: m('#8a96a8', { metalness: 0.3 }), net: new THREE.MeshBasicMaterial({ color: '#2c3a4c' }), lina: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }) } }, [])
  const G = useMemo(() => {
    const e = { depth: 1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 8 }
    const skel = new THREE.ExtrudeGeometry(form(utlina(0), utlina(TH)), e).translate(0, 0, -1), bak = new THREE.ShapeGeometry(form(utlina(TH - 0.02)))
    const hv = 1.05, halfur = new THREE.ExtrudeGeometry(form([...utlina(0, H, H - hv), ...utlina(TH, H, H - hv - TH).reverse()]), e).translate(0, -H, -1), hbak = new THREE.ShapeGeometry(form(utlina(TH - 0.02, H, H - hv - 0.12))).translate(0, -H, 0)
    const di = new THREE.CapsuleGeometry(DI / 2, 2 * W - 0.75, 10, 28).rotateZ(Math.PI / 2).scale(1, 1, 1.9)
    const lina = new THREE.BufferGeometry(), ix: number[] = []; for (let i = 0; i < NP - 1; i++) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3) } lina.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 6), 3)); lina.setAttribute('color', new THREE.BufferAttribute(new Float32Array(NP * 6), 3)); lina.setIndex(ix)
    return { skel, skel0: (skel.attributes.position.array as Float32Array).slice(), bak, bak0: (bak.attributes.position.array as Float32Array).slice(), halfur, hbak, di, lina, bj: new THREE.CylinderGeometry(1, 1, 1, 10), hn: hnudur(3), kula: new THREE.SphereGeometry(1, 20, 14), maena: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([-3.1, -1.6, 0, 1.6, 3.1].map((y) => new THREE.Vector3(0, y, 0))), 60, 0.3, 24) }
  }, [])
  const maenaRef = useRef<THREE.Mesh>(null), maena0 = useMemo(() => (G.maena.attributes.position.array as Float32Array).slice(), [G]), NEF = useMemo(() => net(-1.05 + TH * 0.4, -TH, 70), []), V = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), d: new THREE.Vector3(), upp: new THREE.Vector3(0, 1, 0), c1: new THREE.Color('#7ab8ff'), c2: new THREE.Color('#ff4ab0'), c: new THREE.Color() }), [])
  /** Framhliðin (vinstra megin) sígur mest og aftari brúnin bungar að mænunni. */
  const lag = (x: number, y: number): [number, number] => { const b = BR.current, f = lerp(1, 0.3, (x + W) / (2 * W)); return [x + b * 0.24 * mjuk(W * 0.6, W, x) * Math.exp(-((y / 0.8) ** 2)) - b * 0.12 * mjuk(-W * 0.6, -W, x) * Math.exp(-((y / 0.8) ** 2)), -H + (y + H) * (1 - 0.46 * b * f)] }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const b = BR.current
    if (!(Math.abs(b - sidBr.current) < 0.002)) {
      sidBr.current = b
      for (const [g, o] of [[G.skel, G.skel0], [G.bak, G.bak0]] as const) { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const [x, y] = lag(o[i * 3], o[i * 3 + 1]); P.setXY(i, x, y) } P.needsUpdate = true; g.computeVertexNormals() }
      const P = G.maena.attributes.position; for (let i = 0; i < P.count; i++) { const y = maena0[i * 3 + 1], k = Math.exp(-(((y + 0.35) / 0.8) ** 2)) * b; P.setX(i, maena0[i * 3] * (1 - 0.3 * k) + 0.2 * k) } P.needsUpdate = true
      if (efri.current) { const f0 = 2 * H * 0.46 * b; efri.current.position.y = H - f0 * 0.65; efri.current.rotation.z = Math.atan((f0 * 0.7) / (2 * W)) }
    }
    // Rafdráttur: albúmín vinstra megin, mótefnin lengst til hægri. M-prótein kemur fram sem mjór toppur.
    const g = (x: number, m: number, w: number) => Math.exp(-(((x - m) / w) ** 2)), f = (x: number) => 0.03 + 0.72 * g(x, 0.13, 0.042) + 0.1 * g(x, 0.3, 0.03) + 0.17 * g(x, 0.43, 0.04) + 0.2 * g(x, 0.58, 0.045) + 0.24 * FJ.current * g(x, 0.8, 0.085) + 0.66 * MP.current * g(x, 0.79, 0.02), P = G.lina.attributes.position, C = G.lina.attributes.color
    for (let i = 0; i < NP; i++) { const u = i / (NP - 1), x = lerp(-0.9, 0.9, u), y = f(u), s = (f(u + 0.004) - f(u - 0.004)) / 0.0144, q = 0.016 / Math.hypot(1, s); P.setXYZ(i * 2, x + q * s, -0.42 + y - q, 0.06); P.setXYZ(i * 2 + 1, x - q * s, -0.42 + y + q, 0.06); V.c.copy(V.c1).lerp(V.c2, mjuk(0.05, 0.3, MP.current * g(u, 0.79, 0.045))); C.setXYZ(i * 2, V.c.r, V.c.g, V.c.b); C.setXYZ(i * 2 + 1, V.c.r, V.c.g, V.c.b) } P.needsUpdate = true; C.needsUpdate = true
  })
  const bjalkar = (B: typeof NET, eytt: boolean) => (i: number, o: THREE.Object3D) => {
    const q = B[i]; let k = 1; if (eytt) { const mx = (q[0] + q[3]) / 2, my = (q[1] + q[4]) / 2; k = HO.current < 0.02 ? 1 : 1 - mjuk(0.1, -0.08, Math.min(...GOT.map((p) => Math.hypot(p.x - mx, p.y - my) - p.r * HO.current))); if (k < 0.05) return false }
    if (eytt) { const [x, y] = lag(q[0], q[1]), [x2, y2] = lag(q[3], q[4]); V.a.set(x, y, q[2]); V.b.set(x2, y2, q[5]) } else { V.a.set(q[0], q[1], q[2]); V.b.set(q[3], q[4], q[5]) }
    V.d.subVectors(V.b, V.a); const L = V.d.length(); o.position.addVectors(V.a, V.b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V.upp, V.d.normalize()); o.scale.set(0.045 * k, L, 0.045 * k)
  }
  const tekin = (i: number) => mjuk((i + 0.5) / NS - 0.02, (i + 0.5) / NS + 0.03, PL.current * 1.04 - 0.015), nyr = (i: number) => mjuk(slembi(i, 71) * 0.9, slembi(i, 71) * 0.9 + 0.1, NY.current * 0.6)
  const saeti = (i: number, t: number, o: THREE.Object3D, k: number) => { const q = S[i], [x, y] = lag(q.x, q.y); o.position.set(x + 0.012 * Math.sin(t * 0.9 + i), y + 0.012 * Math.cos(t * 0.8 + i * 2), q.z); o.rotation.set(0.4 * Math.sin(i), 0.4 * Math.cos(i * 2), i); o.scale.setScalar(Math.max(0.0001, k)) }
  const atf = (i: number, t: number): [number, number, number] => { const q = ATF[i], g = GOT[q.g], w = q.w + 0.12 * Math.sin(t * 0.35 + i), r = Math.max(0.18, g.r * HO.current) + 0.02, [x, y] = lag(g.x + Math.cos(w) * r, g.y + Math.sin(w) * r); return [x, y, w] }
  const atK = (i: number) => mjuk(i / ATF.length, i / ATF.length + 0.1, OC.current)
  /** Y-laga mótefni úr þremur hylkjum. */
  const ypsilon = (p: number, x: number, y: number, z: number, sn: number, k: number, o: THREE.Object3D) => { const w = [0, 2.2, -2.2][p] + sn; o.position.set(x + 0.052 * k * Math.sin(w), y + 0.052 * k * Math.cos(w), z); o.rotation.z = -w; o.scale.setScalar(k) }
  const virk = stig || s, IP: P3 = sima ? [-0.9, -2.55, 0] : [3.98, 0.95, 0], IK = sima ? 0.92 : 1.2, TP: P3 = sima ? [1.02, -2.45, 0] : [3.98, -1.95, 0], TK = sima ? 0.8 : 1.15, YY = <capsuleGeometry args={[0.016, 0.066, 4, 8]} />
  return <group>
    <group position={sima ? [-0.12, 1.12, 0] : [-0.95, -0.1, 0]} rotation={[0.04, 0.1, 0]} scale={sima ? 0.62 : 1}>
      {/* Liðbolurinn í miðjunni */}
      <mesh geometry={G.skel} material={bein} raycast={() => null} /><mesh geometry={G.bak} material={mergur} position={[0, 0, -0.6]} raycast={() => null} />
      <Eintok n={NET.length} geo={G.bj} efni={bjalki} f={bjalkar(NET, true)} />
      {/* Næsti liður fyrir ofan og neðan, með brjóski á milli */}
      <group ref={efri} position={[0, H, 0]}><mesh geometry={G.di} material={brjosk} position={[0, DI / 2, -0.52]} raycast={() => null} /><group position={[0, DI, 0]} scale={[1, -1, 1]}><mesh geometry={G.halfur} material={bein} raycast={() => null} /><mesh geometry={G.hbak} material={mergur} position={[0, 0, -0.6]} raycast={() => null} /><Eintok n={NEF.length} geo={G.bj} efni={bjalki} f={bjalkar(NEF, false)} kyrr /></group></group>
      <group position={[0, -H, 0]}><mesh geometry={G.di} material={brjosk} position={[0, -DI / 2, -0.52]} raycast={() => null} /><group position={[0, -DI, 0]}><mesh geometry={G.halfur} material={bein} raycast={() => null} /><mesh geometry={G.hbak} material={mergur} position={[0, 0, -0.6]} raycast={() => null} /><Eintok n={NEF.length} geo={G.bj} efni={bjalki} f={bjalkar(NEF, false)} kyrr /></group></group>
      <mesh ref={maenaRef} geometry={G.maena} material={maena} position={[W + 0.62, 0, -0.5]} raycast={() => null} />
      {/* Frumurnar í mergnum */}
      <Blodrur n={NS} e={raud} f={(i, t, o) => saeti(i, t, o, slembi(i, 72) < 0.55 ? 0.46 * (1 - Math.max(tekin(i), nyr(i))) : 0)} /><Blodrur n={NS} e={hvit} f={(i, t, o) => saeti(i, t, o, slembi(i, 72) >= 0.55 ? 0.54 * (1 - Math.max(tekin(i), nyr(i))) : 0)} /><Blodrur n={NS} e={nyfr} f={(i, t, o) => saeti(i, t, o, 0.55 * nyr(i) * (1 - tekin(i)))} />
      <Blodrur n={NS} e={plasma} f={(i, t, o) => { saeti(i, t, o, 0.78 * tekin(i) * (1 + 0.03 * Math.sin(t * 2 + i))); o.scale.x *= 1.12 }} />
      <Eintok n={NS} geo={G.kula} efni={M.kj} f={(i, o, t) => { const k = tekin(i); if (k < 0.05) return false; saeti(i, t, o, 1); o.position.x += 0.055 * Math.cos(i * 2.4); o.position.y += 0.055 * Math.sin(i * 2.4); o.position.z += 0.155; o.scale.setScalar(0.068 * k) }} />
      {/* Beinátfrumur við brún gatanna */}
      <Eintok n={ATF.length} geo={G.hn} efni={at} f={(i, o, t) => { const k = atK(i); if (k < 0.03) return false; const [x, y, w] = atf(i, t); o.position.set(x, y, 0.1); o.rotation.z = w + Math.PI / 2; o.scale.set(0.27, 0.16, 0.14).multiplyScalar(k * (1 + 0.04 * Math.sin(t * 2.2 + i))) }} />
      <Eintok n={ATF.length * 4} geo={G.kula} efni={M.atkj} f={(i, o, t) => { const j = Math.floor(i / 4), k = atK(j); if (k < 0.03) return false; const [x, y, w] = atf(j, t), u = ((i % 4) - 1.5) * 0.095; o.position.set(x - Math.sin(w) * u, y + Math.cos(w) * u, 0.215); o.scale.setScalar(0.042 * k) }} />
      <Agnir n={40} litur="#7ce0ff" ljos={0.4} f={(i, t, o) => { if (slembi(i, 73) > ZO.current) return false; const j = i % ATF.length, [x, y, w] = atf(j, t), u = (slembi(i, 74) - 0.5) * 0.7; o.position.set(x + Math.cos(w) * 0.16 - Math.sin(w) * u, y + Math.sin(w) * 0.16 + Math.cos(w) * u, 0.12); o.rotation.set(i, t, 0); o.scale.setScalar(0.035) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      {/* Boð frá æxlisfrumum til beinátfrumna */}
      <Agnir n={34} litur="#ffb04a" ljos={0.5} f={(i, t, o) => { if (slembi(i, 75) > OC.current * mjuk(0.2, 0.7, PL.current) * (1 - ZO.current * 0.5)) return false; const j = i % ATF.length, g = GOT[ATF[j].g], [x, y] = atf(j, t), [x0, y0] = lag(g.x, g.y), u = (slembi(i, 76) + t * 0.35) % 1; o.position.set(lerp(x0, x, u), lerp(y0, y, u) + 0.05 * Math.sin(u * 6 + i), 0.26); o.scale.setScalar(0.032 * Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      {/* Mótefni sem berast út úr mergnum: M-prótein er allt eins, hin eru af ýmsum gerðum */}
      <Agnir n={46 * 3} litur="#ff4ab0" ljos={0.35} f={(i, t, o) => { const j = Math.floor(i / 3); if (slembi(j, 77) > MP.current) return false; const q = S[Math.floor(slembi(j, 78) * Math.max(4, NS * PL.current * 0.9))], [x, y] = lag(q.x, q.y), u = (slembi(j, 79) + t * 0.09) % 1; ypsilon(i % 3, x + (0.8 * slembi(j, 80) - 0.2) * u, y + (slembi(j, 81) - 0.4) * 1.3 * u, 0.25 + 0.7 * u, t * 0.4 + j, 0.95 * Math.min(1, u * 8, (1 - u) * 6), o) }}>{YY}</Agnir>
      <Agnir n={18 * 3} litur="#fff" lita={(i, c) => { c.set(LITIR[Math.floor(i / 3) % 5]) }} f={(i, t, o) => { const j = Math.floor(i / 3); if (slembi(j, 82) > FJ.current) return false; const q = S[Math.floor(slembi(j, 83) * NS)], u = (slembi(j, 84) + t * 0.09) % 1; ypsilon(i % 3, q.x + (0.8 * slembi(j, 85) - 0.2) * u, q.y + (slembi(j, 86) - 0.4) * 1.2 * u, 0.25 + 0.7 * u, t * 0.4 + j, 0.9 * Math.min(1, u * 8, (1 - u) * 6), o) }}>{YY}</Agnir>
      {/* Meðferð */}
      <Agnir n={44} litur="#ffe05a" ljos={0.5} f={(i, t, o) => { if (slembi(i, 87) > BZ.current) return false; const j = i % 22; saeti(j, t, o, 1); const w = i * 2.4 + t * 0.6; o.position.x += 0.15 * Math.cos(w); o.position.y += 0.15 * Math.sin(w); o.position.z += 0.2; o.scale.setScalar(0.04) }}><boxGeometry args={[1.4, 1.4, 1.4]} /></Agnir>
      <Agnir n={44} litur="#5ae0c0" ljos={0.45} f={(i, t, o) => { if (slembi(i, 88) > LE.current) return false; const j = i % 25; saeti(j, t, o, 1); const w = i * 2.4 + t * 0.5; o.position.x += 0.14 * Math.cos(w); o.position.y += 0.14 * Math.sin(w); o.position.z += 0.2; o.scale.setScalar(0.045) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Agnir n={40 * 3} litur="#8af07a" ljos={0.35} f={(i, t, o) => { const j = Math.floor(i / 3); if (slembi(j, 89) > DA.current) return false; const q = S[j % 18], [x, y] = lag(q.x, q.y), w = j * 2.1; ypsilon(i % 3, x + 0.23 * Math.cos(w), y + 0.23 * Math.sin(w), 0.22 + 0.01 * Math.sin(t + j), Math.PI / 2 - w, 0.9, o) }}>{YY}</Agnir>
      <Blodrur n={12} e={tfr} f={(i, t, o) => { const k = mjuk(i / 12, i / 12 + 0.1, CT.current * 1.1), q = S[i * 2 % 14], [x, y] = lag(q.x, q.y), w = i * 2.4 + 0.2 * Math.sin(t * 0.6 + i); o.position.set(x + 0.3 * Math.cos(w), y + 0.3 * Math.sin(w), 0.22 + 0.8 * (1 - k)); o.scale.setScalar(Math.max(0.0001, 0.62 * k)) }} />
      <Agnir n={12 * 7} litur="#ffd05a" ljos={0.3} f={(i, t, o) => { const j = i % 12, k = mjuk(j / 12, j / 12 + 0.1, CT.current * 1.1); if (k < 0.5) return false; const q = S[j * 2 % 14], [x, y] = lag(q.x, q.y), w = j * 2.4 + 0.2 * Math.sin(t * 0.6 + j), v = (Math.floor(i / 12) / 7) * 6.283; o.position.set(x + 0.3 * Math.cos(w) + 0.14 * Math.cos(v), y + 0.3 * Math.sin(w) + 0.14 * Math.sin(v), 0.26); o.scale.setScalar(0.024) }}><sphereGeometry args={[1, 8, 6]} /></Agnir>
      <Merki position={[0, H + DI + 1.42, 0.2]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!sima && <Merki position={[-W - 0.02, -H + 0.45, 0.1]} hlid={-60} texti="Liðbolur" flokkur="lina daufur" />}
      {!sima && <Merki position={[W + 0.75, -1.9, 0]} hlid={40} texti="Mæna" flokkur="lina daufur" />}
    </group>
    <Gluggi p={IP} k={IK} sima={sima} botn="#5a3038">
      {/* Nýrnapípla langskorin: þekja uppi og niðri, þvag á milli */}
      {[1, -1].map((m) => <group key={m}>
        <Eintok n={PIP} geo={G.kula} efni={M.pipla} f={(i, o, t) => { const x = (i - (PIP - 1) / 2) * 0.215, k = 1 - 0.45 * HI.current * (0.5 + 0.5 * slembi(i, 90 + m)); if (Math.abs(x) > 0.84) return false; o.position.set(x, m * (0.6 - 0.06 * k), 0.05); o.scale.set(0.115, 0.17 * k * (1 + 0.02 * Math.sin(t + i)), 0.09) }} />
        <Eintok n={PIP} geo={G.kula} efni={M.pkj} f={(i, o) => { const x = (i - (PIP - 1) / 2) * 0.215; if (Math.abs(x) > 0.84) return false; o.position.set(x, m * 0.58, 0.13); o.scale.set(0.05, 0.045, 0.03) }} />
        <mesh position={[0, m * 0.76, 0]} raycast={() => null}><boxGeometry args={[1.2, 0.03, 0.06]} /><meshPhysicalMaterial color="#d0a890" roughness={0.6} /></mesh>
      </group>)}
      <Agnir n={26} litur="#e8c84a" ljos={0.25} f={(i, t, o) => { if (slembi(i, 91) < HI.current * 0.85) return false; const u = (slembi(i, 92) + t * 0.14) % 1; o.position.set(lerp(-0.86, 0.86, u), (slembi(i, 93) - 0.5) * 0.55, 0.05); o.scale.setScalar(0.025 * Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={40} litur="#ff4ab0" ljos={0.35} f={(i, t, o) => { if (slembi(i, 94) > MP.current * 0.9) return false; const u = (slembi(i, 95) + t * lerp(0.14, 0.03, HI.current)) % 1; o.position.set(lerp(-0.86, 0.86, u), (slembi(i, 96) - 0.5) * 0.6, 0.16); o.rotation.z = t * 0.5 + i; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.014, 0.05, 4, 8]} /></Agnir>
      <Eintok n={7} geo={G.hn} efni={M.tappi} f={(i, o, t) => { const k = mjuk(i / 7, i / 7 + 0.2, HI.current * 1.15); if (k < 0.03) return false; const x = [0.05, 0.42, -0.35, 0.68, -0.66, 0.24, -0.14][i]; o.position.set(x + 0.01 * Math.sin(t * 0.5 + i), 0.05 * Math.sin(i * 2.3), 0.04); o.rotation.z = i; o.scale.set(0.21, 0.27, 0.12).multiplyScalar(k * (0.85 + 0.25 * slembi(i, 97))) }} />
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.2 : 1.17) * IK, 0.4]} texti={a.nyra} flokkur={virk ? '' : 'daufur'} />
    {/* Rafdráttur próteina í blóði */}
    <group position={TP} scale={TK} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh material={M.rammi} position={[0, 0, -0.06]} raycast={() => null}><boxGeometry args={[2.08, 1.16, 0.08]} /></mesh><mesh material={M.skjar} position={[0, 0, -0.01]} raycast={() => null}><boxGeometry args={[1.96, 1.04, 0.04]} /></mesh>
      {[-0.4, -0.15, 0.1, 0.35].map((q) => <mesh key={q} material={M.net} position={[0, q, 0.02]} raycast={() => null}><planeGeometry args={[1.86, 0.008]} /></mesh>)}
      <mesh geometry={G.lina} material={M.lina} frustumCulled={false} raycast={() => null} />
    </group>
    <Merki position={[TP[0], TP[1] - 0.76 * TK, 0.4]} texti="Prótein í blóði" flokkur="daufur" />
    {a.mp > 0.5 && <Merki position={[TP[0] - 0.02 * TK, TP[1] + 0.34 * TK, 0.5]} texti="M-prótein" />}
  </group>
}
