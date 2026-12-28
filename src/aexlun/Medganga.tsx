import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, Slanga, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { gull, useMjukt, useNet, useVef, type P3 } from '../sjukdomar/Senur'
import { useGler } from '../hormon/Ahrif'

const lerp = THREE.MathUtils.lerp, NP = 58, NM = 44
interface Leglag { R: number; H: number; t: number; op: number; hals: number; bylgja: number }
/** Hálf legskel með skurðfleti. Netið er reiknað aftur þegar lögunin breytist. */
class Legskel {
  y = new THREE.BufferGeometry(); i = new THREE.BufferGeometry(); f = new THREE.BufferGeometry()
  P = Array.from({ length: NP }, () => [0, 0, 0, 0] as [number, number, number, number]); sidast = ''
  constructor() {
    for (const g of [this.y, this.i]) { g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * NM * 3), 3)); const k: number[] = []; for (let a = 0; a < NP - 1; a++) for (let b = 0; b < NM - 1; b++) { const q = a * NM + b; k.push(...(g === this.y ? [q, q + NM, q + 1, q + 1, q + NM, q + NM + 1] : [q, q + 1, q + NM, q + 1, q + NM + 1, q + NM])) } g.setIndex(k) }
    this.f.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 4 * 3), 3)); const n = new Float32Array(NP * 4 * 3); for (let a = 2; a < n.length; a += 3) n[a] = 1; this.f.setAttribute('normal', new THREE.BufferAttribute(n, 3))
    const k: number[] = []; for (let a = 0; a < NP - 1; a++) { const q = a * 4; k.push(q, q + 1, q + 4, q + 1, q + 5, q + 4, q + 2, q + 6, q + 3, q + 3, q + 6, q + 7) } this.f.setIndex(k)
  }
  stilla(L: Leglag) {
    const l = [L.R, L.H, L.t, L.op, L.hals, L.bylgja].map((x) => x.toFixed(3)).join(); if (l === this.sidast) return; this.sidast = l
    const { P } = this, nb = 44, w = L.bylgja
    for (let a = 0; a < NP; a++) {
      const b = a / (nb - 1), hr = w > 0 ? 0.2 * Math.exp(-(((b - w) / 0.13) ** 2)) * Math.min(1, w * 5, (1.15 - w) * 6) : 0, t = L.t * (1 + hr * 2.6)
      if (a < nb) { const o = b * Math.PI * 0.965, mj = 1 - 0.16 * mjuk(0.45, 1, b), c = L.op * mjuk(0.78, 1, b); P[a] = [Math.max(c, L.R * Math.sin(o) * mj - hr * 0.5), L.H * Math.cos(o), Math.max(c + L.t * 1.15, (L.R + t) * Math.sin(o) * mj), (L.H + t) * Math.cos(o)] }
      else { const u = (a - nb + 1) / (NP - nb), y0 = -L.H, y = y0 - L.hals * u; P[a] = [L.op * (1 - 0.1 * Math.sin(u * 3.14)), y, L.op + L.t * (1.15 - 0.35 * u ** 3), Math.min(y0 - L.t * 0.6 * (1 - u), y - 0)] }
    }
    P[0][0] = 0; P[0][2] = 0
    const A = this.y.attributes.position as THREE.BufferAttribute, B = this.i.attributes.position as THREE.BufferAttribute, F = this.f.attributes.position as THREE.BufferAttribute
    for (let a = 0; a < NP; a++) { const [ri, yi, ro, yo] = P[a]; for (let b = 0; b < NM; b++) { const v = (b / (NM - 1)) * Math.PI, c = Math.cos(v), s = -Math.sin(v) * 0.82; A.setXYZ(a * NM + b, ro * c, yo, ro * s); B.setXYZ(a * NM + b, ri * c, yi, ri * s) } F.setXYZ(a * 4, -ro, yo, 0); F.setXYZ(a * 4 + 1, -ri, yi, 0); F.setXYZ(a * 4 + 2, ro, yo, 0); F.setXYZ(a * 4 + 3, ri, yi, 0) }
    for (const g of [this.y, this.i]) { g.attributes.position.needsUpdate = true; g.computeVertexNormals() } F.needsUpdate = true
  }
}
/** Lengd og þyngd eftir vikum frá frjóvgun. Tafla 24.2 í bókinni, bls. 575. */
export const VIKUR: { fra: number; til: number; l: string; th: string; x: string; b?: string }[] = [
  { fra: 1, til: 4, l: '0,35 til 0,5 cm', th: '0,02 g', x: 'Kímlögin þrjú myndast. Hjartað byrjar að slá og útlimabrumar koma í ljós.' },
  { fra: 5, til: 8, l: '0,8 til 2,3 cm', th: '1 g', x: 'Heilinn stækkar hratt. Fingur og tær myndast, halinn hverfur og hjartað fær fjögur hólf.' },
  { fra: 9, til: 12, l: '2,3 til 5,4 cm', th: '2 til 14 g', x: 'Nú heitir það fóstur. Höfuðið er um helmingur af lengdinni. Fóstrið hreyfir sig en móðirin finnur það ekki.' },
  { fra: 13, til: 16, l: '7,4 til 11,6 cm', th: '23 til 100 g', x: 'Fæturnir lengjast og andlitið fær mannlegri svip.' },
  { fra: 17, til: 20, l: '13 til 16,4 cm', th: '140 til 300 g', x: 'Fósturfita og fósturhár þekja húðina. Móðirin fer að finna hreyfingar.' },
  { fra: 21, til: 25, l: '27 til 35 cm', th: '550 til 800 g', x: 'Við 24 vikur byrja lungun að mynda yfirborðsvirkt efni (surfactant). Það heldur lungnablöðrunum opnum eftir fæðingu. Börn sem fæðast áður en nóg er komið af því eiga erfitt með að anda.', b: '439, 453, 573 til 575; Gu 468' },
  { fra: 26, til: 29, l: '32 til 42 cm', th: '1.110 til 1.350 g', x: 'Augun opnast. Mörg börn sem fæðast nú lifa með gjörgæslu.' },
  { fra: 30, til: 34, l: '41 til 45 cm', th: '2.000 til 2.300 g', x: 'Fóstrið snýr sér á höfuð. Ljósop augans bregst við ljósi.' },
  { fra: 35, til: 38, l: '50 cm', th: '3.200 til 3.400 g', x: 'Vöxturinn hægir á sér. Eistun eru oftast komin niður í punginn.' },
]
const SKIPTI = [9, 17, 28]
/** Leg, fóstur, fylgja og naflastrengur. fae stýrir fæðingu: útvíkkun 0 til 1, samdráttur og hve langt barnið er komið. */
export function Legid({ vika, fae }: { vika: number; fae?: { utv: () => number; bylgja: () => number; ut: () => number; fylgja: () => number } }) {
  const g = useNet('aexlun'), W = useMjukt(vika, 3), L = useMemo(() => new Legskel(), []), vod = useVef({ a: '#c4606a', b: '#8a2f3e', tid: 1.1, hryf: 0.04 }), inn = useVef({ a: '#e08a86', b: '#a84a54', tid: 1.4, hryf: 0.03, tvihlida: true }), flt = useVef({ a: '#dc868a', b: '#b45a64', tid: 2.2, hryf: 0.015, gljai: 0.2 })
  const hud = useVef({ a: '#f0b8a0', b: '#d08a78', tid: 1.6, hryf: 0.012, gljai: 0.35, brun: 0.5 }), fv = useVef({ a: '#f2b0a0', b: '#cc7a70', tid: 2, hryf: 0.02, gljai: 0.7, brun: 0.8 }), fyl = useVef({ a: '#a83244', b: '#6a1626', tid: 3, hryf: 0.05 }), belg = useGler('#a8d0ff', 1.1), S = useMemo(() => [new Slanga(60, 12), new Slanga(60, 9), new Slanga(60, 9)], [])
  const b = useRef<THREE.Group>(null), fg = useRef<THREE.Group>(null), fm = useRef<(THREE.Object3D | null)[]>([]), be = useRef<THREE.Mesh>(null), lag = useRef<Leglag>({ R: 1, H: 1, t: 0.3, op: 0.05, hals: 0.5, bylgja: 0 }), v0 = useMemo(() => new THREE.Vector3(), []), v1 = useMemo(() => new THREE.Vector3(), []), v2 = useMemo(() => new THREE.Vector3(), []), n0 = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock }) => {
    const w = W.current, k = Math.min(1, Math.max(0, (w - 3) / 35)), t = clock.elapsedTime, G = lag.current, utv = fae?.utv() ?? 0, ut = fae?.ut() ?? 0, by = fae?.bylgja() ?? 0, minnkar = mjuk(0.75, 1, ut)
    G.R = lerp(lerp(0.95, 2.02, k ** 0.7), 1.25, minnkar); G.H = lerp(lerp(1.1, 2.62, k ** 0.7), 1.6, minnkar); G.t = lerp(lerp(0.52, 0.2, k ** 0.6), 0.5, minnkar); G.op = 0.05 + 0.98 * utv; G.hals = lerp(0.72, 0.25, utv); G.bylgja = by; L.stilla(G)
    const n = w < SKIPTI[0] ? 0 : w < SKIPTI[1] ? 1 : w < SKIPTI[2] ? 2 : 3; fm.current.forEach((m, i) => { if (m) m.visible = i === n })
    const sn = fae ? 1 : mjuk(29.5, 32, w), hr = n === 0 ? 1.25 : 2.7, s = Math.min(G.H * (fae ? 0.86 : 0.8), G.R * 1.02) / hr * (fae ? 0.98 : n === 0 ? lerp(0.35, 0.92, Math.min(1, (w - 3) / 5.5)) : lerp(0.62, 1, Math.min(1, (w - 9) / 22)))
    if (b.current) { b.current.scale.setScalar(fae ? 0.74 : s); b.current.rotation.set(0, lerp(-0.15, 0.25, sn) + 0.05 * Math.sin(t * 0.5) + ut * 1.1, sn * Math.PI + 0.06 * Math.sin(t * 0.7) - (fae ? 0 : 0.12) * (1 - sn)); b.current.position.set(0.06 * Math.sin(t * 0.6) - 0.1, (fae ? -0.05 - by * 0.0 - 0.32 * utv : -0.12 * G.H) - ut * 6.6 - (by > 0.4 && by < 1.1 ? 0.07 : 0), fae ? 0.1 : -0.1 * G.R); b.current.visible = ut < 0.97 }
    const al = -0.5, fk = fae?.fylgja() ?? 0; if (fg.current) { n0.set(Math.sin(al), Math.cos(al), 0).normalize(); fg.current.position.set(G.R * Math.sin(al) * 0.93 * (1 - fk), lerp(G.H * Math.cos(al) * 0.93, -5.2, fk), -0.18); fg.current.rotation.z = lerp(0.62, 0, fk); const fs = lerp(0.35, 1.02, Math.min(1, (w - 3) / 22)) * G.R / 2.02 * 1.12; fg.current.scale.set(fs * (1 - 0.45 * mjuk(0.2, 0.5, fk) * (1 - mjuk(0.75, 1, fk))), fs * 1.2, fs * 0.72); fg.current.visible = fk < 0.98 }
    if (be.current) { be.current.scale.set(G.R * 0.965, G.H * 0.965, G.R * 0.8); be.current.visible = utv < 0.5 && ut < 0.05 }
    // Naflastrengur
    if (b.current && fg.current) {
      v0.copy(fg.current.position).addScaledVector(n0, -0.12); v1.set(n === 0 ? -0.05 : 0.28, n === 0 ? -0.1 : 0.05, 0.05).applyEuler(b.current.rotation).multiplyScalar(b.current.scale.x).add(b.current.position); const kn = n === 0 ? 0.08 : 0.135 * Math.min(1, 0.4 + w / 40)
      S.forEach((q, j) => { for (let i = 0; i < q.n; i++) { const u = i / (q.n - 1), r = j ? kn * 0.62 : 0, a = u * 26 + (j - 1) * Math.PI; v2.copy(v0).lerp(v1, u); const bu = Math.sin(u * 3.14); v2.x += bu * (0.42 * G.R) * (n === 0 ? 0.5 : 1); v2.z += bu * 0.62 * G.R * 0.6; v2.y += 0.18 * Math.sin(u * 9 + t * 0.4) * bu; q.p[i * 3] = v2.x + Math.cos(a) * r; q.p[i * 3 + 1] = v2.y; q.p[i * 3 + 2] = v2.z + Math.sin(a) * r } q.uppfaera(j ? kn * 0.42 : kn) })
    }
  })
  const syna = !fae || fae.ut() < 0.9
  return <group>
    <mesh geometry={L.y} material={vod} frustumCulled={false} raycast={() => null} /><mesh geometry={L.i} material={inn} frustumCulled={false} raycast={() => null} /><mesh geometry={L.f} material={flt} frustumCulled={false} raycast={() => null} />
    <mesh ref={be} material={belg} renderOrder={7} raycast={() => null}><sphereGeometry args={[1, 64, 48]} /></mesh>
    <group ref={fg}><mesh geometry={g.fylgja} material={fyl} raycast={() => null} /><mesh geometry={g.fylgjuaedar} position={[0, -0.03, 0]} raycast={() => null}><meshPhysicalMaterial color="#5a78d8" roughness={0.4} /></mesh></group>
    <group ref={b}><group ref={(m) => { fm.current[0] = m }}><mesh geometry={g.fosturvisir} material={fv} raycast={() => null} /><mesh geometry={g.fosturvisir_augu} raycast={() => null}><meshPhysicalMaterial color="#1a1420" roughness={0.2} clearcoat={1} /></mesh></group>{['fostur1', 'fostur2', 'fostur3'].map((x, i) => <group key={x} position={[0, -0.8, 0]}><mesh ref={(m) => { fm.current[i + 1] = m }} geometry={g[x]} material={hud} raycast={() => null} /></group>)}</group>
    {syna && S.map((q, j) => <mesh key={j} geometry={q.geo} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial color={j === 0 ? '#e8d8e0' : j === 1 ? '#5a78d8' : '#d8404a'} roughness={0.3} clearcoat={0.8} transparent={j === 0} opacity={j === 0 ? 0.42 : 1} depthWrite={j > 0} /></mesh>)}
  </group>
}
export function MedgonguNofn({ vika }: { vika: number }) {
  const k = Math.min(1, Math.max(0, (vika - 3) / 35)) ** 0.7, R = lerp(0.95, 2.02, k), H = lerp(1.1, 2.62, k)
  return <><Merki position={[-R * 0.52, H * 0.86, 0]} hlid={-60} texti="Fylgja" flokkur="lina" /><Merki position={[R * 0.62, H * 0.3, R * 0.35]} hlid={90} texti="Naflastrengur" flokkur="lina" /><Merki position={[R * 0.75, -H * 0.55, 0.1]} hlid={90} texti="Líknarbelgur með legvatni" flokkur="lina daufur" /><Merki position={[0, -H - 0.75, 0.1]} hlid={90} texti="Legháls" flokkur="lina daufur" /></>
}

/* ---------- Fylgjan ---------- */
export type Efni = 'sur' | 'naer' | 'urg' | 'afengi' | 'bakt' | 'hiv'
export const EFNI: Record<Efni, { n: string; c: string; x: string; att: 'inn' | 'ut' | 'stopp' }> = {
  sur: { n: 'Súrefni', c: '#8fd8ff', att: 'inn', x: 'Súrefni flæðir úr blóði móður yfir í háræðar fóstursins.' },
  naer: { n: 'Næring', c: '#ffd84a', att: 'inn', x: 'Næringarefni fara til fóstursins. Fylgjan geymir líka kolvetni, prótein, kalsíum og járn og losar eftir þörfum.' },
  urg: { n: 'Koltvísýringur', c: '#a8b0a0', att: 'ut', x: 'Úrgangsefni fara í hina áttina, frá fóstri til móður. Líkami móðurinnar losar sig við þau.' },
  afengi: { n: 'Áfengi og lyf', c: '#ff8a5a', att: 'inn', x: 'Áfengi og mörg lyf komast í gegn. Sum geta valdið fæðingargöllum.' },
  bakt: { n: 'Flestir sýklar', c: '#7fd66a', att: 'stopp', x: 'Flestar örverur komast ekki í gegnum fylgjuna.' },
  hiv: { n: 'Sumar veirur', c: '#ff6ad0', att: 'inn', x: 'Sumar veirur komast yfir, til dæmis HIV, rauðir hundar, hlaupabóla og mislingar.' },
}
const GR: P3[][] = [[[0, 3.7, 0], [0, 1.6, 0.1], [0.1, -0.2, 0.2], [0, -1.9, 0.2]], [[0, 1.7, 0.1], [1.1, 1.3, 0.3], [2.1, 0.7, 0.2]], [[0, 1.2, 0.1], [-1.1, 0.8, 0.3], [-2, 0.1, 0.2]], [[0.05, 0.2, 0.15], [1, -0.4, 0.3], [1.8, -1.2, 0.2]], [[0.05, -0.2, 0.2], [-0.9, -0.8, 0.35], [-1.6, -1.7, 0.2]]]
/** Fylgjutota: háræðar fósturs baðaðar í blóði móður. Blóðið blandast ekki. */
export function Fylgjutota({ e }: { e: Efni }) {
  const rk = useNet('blodfrumur').raudkorn, sj = useNet('sjuk'), K = useMemo(() => GR.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))), []), gl = useMemo(() => glerefni('#ffb8a0', 1.5), []), hl = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0a090', transparent: true, opacity: 0.24, roughness: 0.25, clearcoat: 1, depthWrite: false }), [])
  const T = useMemo(() => K.map((k, i) => new THREE.TubeGeometry(k, 70, i ? 0.44 : 0.62, 26)), [K]), hringir = useMemo(() => K.map((k, i) => { const p: THREE.Vector3[] = [], w = i ? 0.17 : 0.26; for (let j = 0; j <= 20; j++) { const q = k.getPoint(j / 20 * 0.97), a = k.getTangent(j / 20 * 0.97); p.push(new THREE.Vector3(q.x - a.y * w, q.y + a.x * w, q.z)) } for (let j = 20; j >= 0; j--) { const q = k.getPoint(j / 20 * 0.97), a = k.getTangent(j / 20 * 0.97); p.push(new THREE.Vector3(q.x + a.y * w, q.y - a.x * w, q.z)) } return new THREE.CatmullRomCurve3(p) }), [K]), G = useMemo(() => hringir.map((c, i) => new THREE.TubeGeometry(c, 220, i ? 0.095 : 0.13, 10)), [hringir])
  const lit = useMemo(() => G.map((x) => { const n = x.attributes.position.count, a = new Float32Array(n * 3), b = new THREE.Color('#5a70d0'), r = new THREE.Color('#ff3a40'), c = new THREE.Color(); for (let i = 0; i < n; i++) { c.copy(b).lerp(r, mjuk(0.35, 0.65, Math.floor(i / 11) / 220)); c.toArray(a, i * 3) } x.setAttribute('color', new THREE.BufferAttribute(a, 3)); return x }), [G])
  const E = EFNI[e], endar = useMemo(() => { const u: { p: THREE.Vector3; n: THREE.Vector3 }[] = []; for (let i = 0; i < 60; i++) { const k = 1 + (i % 4), q = K[k].getPoint(0.35 + 0.6 * slembi(i, 1)), t = K[k].getTangent(0.6), v = new THREE.Vector3(slembi(i, 2) - 0.5, slembi(i, 3) - 0.5, slembi(i, 4) * 0.7).cross(t).normalize(); if (v.z < 0) v.multiplyScalar(-1); u.push({ p: q, n: v }) } return u }, [K])
  return <group position={[0.8, 0.1, 0]} scale={0.98}>
    <mesh position={[0, 3.75, -0.4]} raycast={() => null}><boxGeometry args={[14, 0.9, 3]} /><meshPhysicalMaterial color="#c8707a" roughness={0.6} /></mesh><mesh position={[0, -3.3, -0.4]} raycast={() => null}><boxGeometry args={[14, 0.8, 3]} /><meshPhysicalMaterial color="#8a2f3e" roughness={0.6} /></mesh>
    {T.map((x, i) => <mesh key={i} geometry={x} material={gl} renderOrder={6} raycast={() => null} />)}{T.map((x, i) => <mesh key={i} geometry={x} material={hl} renderOrder={5} raycast={() => null} />)}{K.slice(0).map((k, i) => { const p = k.getPoint(1); return <mesh key={i} position={p} material={hl} renderOrder={5}><sphereGeometry args={[i ? 0.44 : 0.62, 28, 20]} /></mesh> })}
    {lit.map((x, i) => <mesh key={i} geometry={x} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.6} emissive="#401018" emissiveIntensity={0.4} /></mesh>)}
    <Agnir n={76} litur="#c8202c" ljos={0.12} f={(i, t, o) => { const u = (slembi(i) + t * 0.035) % 1; let x = (u - 0.5) * 13; const y = (slembi(i, 1) - 0.5) * 5.4; o.position.set(x, y + 0.3 * Math.sin(u * 9 + i), -1.4 + (slembi(i, 2) - 0.2) * 1.2); if (Math.abs(x) > 2.9) o.position.z += 1.2 * slembi(i, 3); o.rotation.set(i + t * 0.5, i, 0); o.scale.setScalar(0.34 * Math.min(1, u * 10, (1 - u) * 10)) }}><primitive object={rk} attach="geometry" /></Agnir>
    <Agnir key={e} n={60} litur={E.c} ljos={e === 'urg' ? 0.5 : 0.85} f={(i, t, o) => { const { p, n } = endar[i], u = (slembi(i) + t * (e === 'bakt' ? 0.1 : 0.15)) % 1; let r: number; if (E.att === 'inn') r = lerp(1.9, 0.1, u); else if (E.att === 'ut') r = lerp(0.1, 1.9, u); else r = 0.62 + 1.3 * Math.abs(u - 0.5) * 2; o.position.copy(p).addScaledVector(n, r); o.rotation.set(t + i, i, 0); const s = Math.min(1, u * 7, (1 - u) * 7); if ((e === 'bakt' || e === 'hiv') && i % 2) return false; o.scale.setScalar(s * (e === 'bakt' ? 0.26 : e === 'hiv' ? 0.15 : 0.075)) }}>{e === 'bakt' ? <primitive object={sj.bakt} attach="geometry" /> : e === 'hiv' ? <primitive object={sj.hiv_gaddar} attach="geometry" /> : <sphereGeometry args={[1, 14, 10]} />}</Agnir>
    {e === 'hiv' && <Agnir n={60} litur="#e58a3c" ljos={0.2} f={(i, t, o) => { if (i % 2) return false; const { p, n } = endar[i], u = (slembi(i) + t * 0.15) % 1; o.position.copy(p).addScaledVector(n, lerp(1.9, 0.1, u)); o.scale.setScalar(0.15 * Math.min(1, u * 7, (1 - u) * 7)) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>}
    <Merki position={[0.4, 2.5, 0.4]} hlid={60} texti="Æðar fósturs í fylgjutotu" flokkur="lina" /><Merki position={[4.2, -1.1, 0.6]} texti="Blóð móður" flokkur="daufur" />
  </group>
}

/* ---------- Fæðing ---------- */
export const FAE = { utv: 0, ut: 0, fyl: 0, oxy: 0.1, t: 99, n: 0, stig: 1 as 1 | 2 | 3 | 4 }
export const nullaFae = () => Object.assign(FAE, { utv: 0, ut: 0, fyl: 0, oxy: 0.1, t: 99, n: 0, stig: 1 })
export const HRID = 5.2
const UTV = [0.06, 0.15, 0.3, 0.52, 0.78, 1]
/** Ein hríð: samdráttur, tog á leghálsi, boð til undirstúku, oxýtósín. */
export function hrid() { if (FAE.t < HRID || FAE.stig === 4) return; FAE.t = 0; FAE.n++ }
export const faeSkref = () => (FAE.t < 1.5 ? 0 : FAE.t < 2.5 ? 1 : FAE.t < 3.7 ? 2 : FAE.t < HRID ? 3 : -1)
export function Faeding() {
  const k = useNet('kirtlar'), af = useVef({ a: '#5ab0ff', b: '#2a5a9a', tid: 12, hryf: 0.01 }), fr = useVef({ a: '#b89a90', b: '#7a5a50', tid: 12, hryf: 0.01 }), mark = useRef({ utv: 0, ut: 0, fyl: 0 }), oxl = useRef(0.1)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), F = FAE, m = mark.current; if (F.t < 90) F.t += dt
    if (F.n === 0) { m.utv = 0; m.ut = 0; m.fyl = 0; F.utv = 0; F.ut = 0; F.fyl = 0; F.oxy = 0.1; return }
    if (F.stig === 1) { m.utv = F.t > 0.8 ? UTV[Math.min(5, F.n - 1)] : UTV[Math.min(5, F.n - 2)] ?? 0; if (F.utv > 0.985 && F.t >= HRID) F.stig = 2 }
    else if (F.stig === 2) { if (F.t < HRID && F.t > 0.6) m.ut = 1; if (F.ut > 0.985) F.stig = 3 }
    else if (F.stig === 3 && F.t < HRID && F.t > 0.6 && F.ut > 0.985) { m.fyl = 1; if (F.fyl > 0.985) F.stig = 4 }
    F.utv += (m.utv - F.utv) * Math.min(1, dt * 1.3); F.ut = Math.min(m.ut, F.ut + dt * 0.24 * (m.ut > F.ut ? 1 : 0)); if (m.ut === 1 && F.ut > 0.98) F.ut = 1; F.fyl = Math.min(m.fyl, F.fyl + dt * 0.3 * (m.fyl > F.fyl ? 1 : 0)); if (m.fyl === 1 && F.fyl > 0.98) F.fyl = 1
    const ox = F.stig === 1 ? 0.1 + 0.15 * Math.min(6, F.n) : F.stig === 2 ? 1 : 0.6; if (F.t > 2.5 || F.stig > 2) F.oxy += (ox - F.oxy) * Math.min(1, dt * 1.6); oxl.current = F.oxy
  })
  const TA: P3[] = [[1.35, -3.1, 0.3], [3.1, -2.6, 0.4], [4.3, -0.6, 0.3], [4.35, 1.6, 0.3], [4.05, 2.55, 0.3]], B: P3[] = [[4, 2.3, 0.4], [3.4, 1.6, 0.6], [2.6, 0.8, 0.6], [1.8, 0.2, 0.5]], ca = useMemo(() => new THREE.CatmullRomCurve3(TA.map((p) => new THREE.Vector3(...p))), []), cb = useMemo(() => new THREE.CatmullRomCurve3(B.map((p) => new THREE.Vector3(...p))), []), tg = useMemo(() => new THREE.TubeGeometry(ca, 80, 0.045, 10), [ca])
  return <group position={[0, 0.75, 0]}>
    <Legid vika={38} fae={{ utv: () => FAE.utv, ut: () => FAE.ut, fylgja: () => FAE.fyl, bylgja: () => { const u = FAE.t / 2.4; return u < 1.15 ? u : 0 } }} />
    <mesh geometry={tg} raycast={() => null}><meshPhysicalMaterial color="#f0dc8a" roughness={0.4} emissive="#a08030" emissiveIntensity={0.2} /></mesh>
    <Agnir n={7} litur="#ffe06a" ljos={2.4} r={0.13} f={(i, _t, o) => { const u = (FAE.t - 1.4 - i * 0.11) / 1.3; if (u < 0 || u > 1) return false; ca.getPoint(u, o.position) }} />
    <Agnir n={70} litur="#5ab0ff" ljos={1.1} r={0.07} f={(i, t, o) => { if (slembi(i, 3) > oxl.current) return false; const a = FAE.t < HRID ? FAE.t - 2.4 : 99, u = a > 90 ? (slembi(i) + t * 0.1) % 1 : (a - slembi(i) * 1.1) / 1.6; if (u < 0 || u > 1 || (a > 90 && slembi(i, 5) > 0.4)) return false; cb.getPoint(u, o.position); o.position.y += (slembi(i, 1) - 0.5) * (0.3 + 3.4 * u); o.position.x += (slembi(i, 2) - 0.5) * 0.4; o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <group position={[4.05, 2.75, 0.2]} scale={7}><group position={[0, -6.8, -0.15]} ><mesh geometry={k.framhluti} material={fr} raycast={() => null} /><mesh geometry={k.afturhluti} material={af} raycast={() => null} /><mesh geometry={k.stilkur} material={fr} raycast={() => null} /></group></group>
    <Merki position={[4.05, 3.55, 0.2]} texti="Undirstúka og heiladingull" /><Merki position={[-0.5, -2.95, 0.2]} hlid={-60} texti="Legháls" flokkur="lina" /><Merki position={[2.9, 1.75, 0.6]} texti="Oxýtósín" flokkur="daufur" />
  </group>
}

/* ---------- Brjóstagjöf ---------- */
export const MJOLK = { t: 99, fyllt: 0.6, n: 0 }
export const sjuga = () => { if (MJOLK.t > 5) { MJOLK.t = 0; MJOLK.n++ } }
const BL: { p: P3; r: number }[] = [{ p: [-1.1, 1.15, 0], r: 1.12 }, { p: [1.15, 1.75, -0.3], r: 0.98 }, { p: [-1.35, -1.35, -0.25], r: 0.95 }]
export function Mjolk() {
  const g = useNet('sjuk'), sk = useRef(0), fy = useRef(0.6), K = useMemo(() => BL.map((b) => new THREE.CatmullRomCurve3([new THREE.Vector3(b.p[0] + 0.3, b.p[1] - 0.1, 0.1), new THREE.Vector3(b.p[0] + 1.6, b.p[1] * 0.55, 0.2), new THREE.Vector3(2.3, 0.1, 0.25), new THREE.Vector3(5.6, -0.6, 0.25)])), []), T = useMemo(() => K.map((k) => new THREE.TubeGeometry(k, 80, 0.2, 18)), [K]), gl = useGler('#ffd8c8', 1.4), mj = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fffaf0', emissive: '#fff0d8', emissiveIntensity: 0.18, roughness: 0.2, clearcoat: 1 }), []), vod = useMemo(() => vefjaefni({ a: '#d8303a', b: '#8a1420', tid: 5, hryf: 0.015 }), []), G = useMemo(() => gull(120).filter((v) => v.z < 0.38), [])
  const net = useMemo(() => Array.from({ length: 6 }, (_, i) => { const a = new THREE.Euler(0.5 + i * 0.9, i * 1.1, 0), p = Array.from({ length: 26 }, (_, j) => { const w = Math.PI * 0.08 + (j / 25) * Math.PI * 0.95; return new THREE.Vector3(Math.cos(w), Math.sin(w), 0.08 * Math.sin(j)).applyEuler(a) }); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 50, 0.035, 8) }), [])
  const gr = useRef<(THREE.Group | null)[]>([]), ku = useRef<(THREE.Mesh | null)[]>([])
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05), M = MJOLK; if (M.t < 90) M.t += dt; const s = M.t > 1.8 && M.t < 4.6 ? 1 : 0; sk.current += (s - sk.current) * Math.min(1, dt * 3); M.fyllt = Math.min(1, Math.max(0.18, M.fyllt + dt * (s ? -0.3 : M.n ? 0.11 : 0.02))); fy.current = M.fyllt; gr.current.forEach((x) => x?.scale.setScalar(1 - 0.13 * sk.current)); ku.current.forEach((x) => x?.scale.setScalar(0.66 * (0.55 + 0.45 * fy.current))) })
  return <group position={[0.3, 0.45, 0]}>
    {BL.map((b, k) => <group key={k} position={b.p} scale={b.r}><group ref={(x) => { gr.current[k] = x }}>
      <Agnir n={G.length} litur="#f2a89a" ljos={0.06} f={(i, t, o) => { o.position.copy(G[i]).multiplyScalar(1 + 0.01 * Math.sin(t + i)); o.lookAt(b.p[0] + 0.3, b.p[1] + 0.45, 0); o.rotation.set(i, i, 0); o.scale.setScalar(0.2) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
      <mesh ref={(x) => { ku.current[k] = x }} material={mj} raycast={() => null}><sphereGeometry args={[1, 40, 30]} /></mesh>{net.map((n, i) => <mesh key={i} geometry={n} scale={1.2} material={vod} raycast={() => null} />)}</group></group>)}
    {T.map((x, i) => <mesh key={i} geometry={x} material={gl} renderOrder={6} raycast={() => null} />)}
    <Agnir n={90} litur="#fffaf0" ljos={0.35} r={0.085} f={(i, _t, o) => { if (MJOLK.n === 0) return false; const u = (MJOLK.t - 1.9 - slembi(i) * 2) / 1.5; if (u < 0 || u > 1) return false; K[i % 3].getPoint(u, o.position); o.position.x += (slembi(i, 1) - 0.5) * 0.16; o.position.y += (slembi(i, 2) - 0.5) * 0.16; o.scale.setScalar(Math.min(1, u * 8)) }} />
    <Agnir n={46} litur="#5ab0ff" ljos={1.1} r={0.065} f={(i, _t, o) => { const u = (MJOLK.t - 0.7 - slembi(i) * 0.8) / 1.2; if (u < 0 || u > 1) return false; const b = BL[i % 3]; o.position.set(lerp(-0.6 + slembi(i, 1) * 2, b.p[0] + (slembi(i, 2) - 0.5) * 1.8, u), lerp(4.3, b.p[1] + 0.4, u), 1); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Agnir n={46} litur="#ff8ab8" ljos={1} r={0.065} f={(i, _t, o) => { const u = (MJOLK.t - 1 - slembi(i) * 3) / 2.2; if (u < 0 || u > 1) return false; const b = BL[i % 3]; o.position.set(lerp(-2.4 + slembi(i, 1) * 1.4, b.p[0] + (slembi(i, 2) - 0.5) * 1.6, u), lerp(4.3, b.p[1], u), 0.9); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Merki position={[-1.1, 2.6, 0.6]} hlid={-30} texti="Mjólkurblaðra" flokkur="lina" /><Merki position={[1.9, 2.5, 0.6]} hlid={50} texti="Vöðvaþekjufrumur" flokkur="lina" /><Merki position={[4.1, -0.3, 0.6]} texti="Gangur að geirvörtu" flokkur="daufur" />
  </group>
}
