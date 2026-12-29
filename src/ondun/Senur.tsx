import { nu } from '../svid/hradi'
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import leidir from '../data/berkjuleid.json'
import { useGler } from '../hormon/Ahrif'
import { smellur } from '../lifur/efni'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
const v3 = (p: number[]) => new THREE.Vector3(p[0], p[1], p[2])
/** Loft í lungum, ml. Meðaltöl ungra karla úr Guyton bls. 469. */
export const RUM = { leif: 1200, hvild: 2300, toppur: 5800 }
/** Öndunin. V er loft í lungum, fl er flæði í ml/s (inn er jákvætt), hvatt er stýring notandans. */
export const AND = { V: RUM.hvild, fl: 0, t: 0, takt: 12, dypt: 500, hvatt: 0 as -1 | 0 | 1, bid: 0, halda: false, gat: 0, gatT: 0, saga: [] as number[], ts: 0, taug: 0, afl: 1 }
const uB = { value: 0 }, uG = { value: 0 }
export const blodrustr = () => 760 - Math.max(-9, Math.min(9, AND.fl / 165))
export const nullstilla = () => Object.assign(AND, { V: RUM.hvild, fl: 0, t: 0, takt: 12, dypt: 500, hvatt: 0, bid: 0, halda: false, gat: 0, saga: [], afl: 1 })
export function tifOndun(dt: number) {
  const A = AND, v0 = A.V
  let ny = A.V
  if (A.hvatt) { A.bid = 1.6; ny = A.V + ((A.hvatt > 0 ? RUM.toppur + 60 : RUM.leif - 60) - A.V) * Math.min(1, dt * 1.5 * A.afl); A.t = 0 }
  else if (A.halda) { A.t = 0 }
  else if (A.bid > 0) { A.bid -= dt; ny = A.V + (RUM.hvild - A.V) * Math.min(1, dt * 2.4); A.t = 0 }
  else {
    const T = 60 / A.takt, inn = T * 0.4; A.t = (A.t + dt) % T
    const m = RUM.hvild + A.dypt * (A.t < inn ? mjuk(0, inn, A.t) : 1 - mjuk(0, T - inn, (A.t - inn) * 1.15)); ny = A.V + (m - A.V) * Math.min(1, dt * 9)
  }
  A.V = Math.max(RUM.leif, Math.min(RUM.toppur, ny)); const f = (A.V - v0) / Math.max(dt, 0.001); A.fl += (f - A.fl) * Math.min(1, dt * 12)
  A.taug += ((f > 40 ? 1 : 0) - A.taug) * Math.min(1, dt * 8); A.gatT += (A.gat - A.gatT) * Math.min(1, dt * 1.2)
  uB.value = (A.V - RUM.hvild) / 2800; uG.value = A.gatT; A.ts += dt
  if (A.ts > 0.05) { A.ts = 0; A.saga.push(A.V); if (A.saga.length > 400) A.saga.shift() }
}
const HREYFING: Record<string, string> = {
  rif: 'float n=smoothstep(-.45,1.2,p.z);p.z+=uB*.17*n;p.y+=uB*.1*n;p.x*=1.+.05*uB;',
  thind: 'float n=smoothstep(-.45,1.2,p.z);p.z+=uB*.17*n;p.x*=1.+.05*uB;p.y-=uB*.42*smoothstep(2.1,2.95,p.y);',
  lunga: 'float n=smoothstep(-.45,1.2,p.z);p.z+=uB*.17*n;p.x*=1.+.05*uB;p.y-=uB*.42*smoothstep(4.5,2.8,p.y);float h=step(0.,p.x)*uG;p=mix(p,vec3(.34,3.85,-.05),h*.55);',
}
const hreyfa = <M extends THREE.Material>(m: M, h: string) => { m.onBeforeCompile = (s) => { s.uniforms.uB = uB; s.uniforms.uG = uG; s.vertexShader = 'uniform float uB,uG;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n{vec3 p=transformed;${HREYFING[h]}transformed=p;}`) }; m.customProgramCacheKey = () => h; return m }
const geo = (url: string) => { const { scene } = useLikanskra(url); return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene]) }
export const BLOD: Record<string, { n: string; l: string }> = { lungaHE: { n: 'Efra blað', l: '#d96f72' }, lungaHM: { n: 'Miðblað', l: '#e39a72' }, lungaHN: { n: 'Neðra blað', l: '#a9506a' }, lungaVE: { n: 'Efra blað', l: '#d96f72' }, lungaVN: { n: 'Neðra blað', l: '#a9506a' } }
const LEID: P3[] = [[0, 5.75, 2.2], [0, 6.15, 1.35], [0, 6.27, 1], [0, 6.42, 0.7], [0, 6.34, 0.34], [0, 6.05, 0.2], [0, 5.75, 0.2], [0, 5.5, 0.15], [0, 5.1, 0.05], [0, 4.7, -0.04], [0.02, 4.42, -0.06], ...(leidir.hn.slice(1) as P3[])]
export const ferill = new THREE.CatmullRomCurve3(LEID.map(v3), false, 'centripetal').getSpacedPoints(300).map((p) => p)
/** Staður w (0 til 1) á leið loftsins frá nefi niður í eitt af fjórum svæðum lungnanna. */
export function aleid(w: number, d: number, o: THREE.Vector3) {
  if (w < 0.5) return o.copy(ferill[Math.floor((Math.max(0, w) / 0.5) * 165)])
  const p = (leidir as Record<string, number[][]>)[['hn', 've', 'vn', 'he'][d % 4]], k = Math.min(1, (w - 0.5) / 0.5) * (p.length - 1.01), j = Math.floor(k), a = p[j], b = p[j + 1], t = k - j
  return o.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)
}
export const STOD: { t: string; u: number }[] = [{ t: 'nef', u: 0.27 }, { t: 'kok', u: 0.4 }, { t: 'barkakyli', u: 0.5 }, { t: 'barki', u: 0.62 }, { t: 'berkjur', u: 0.77 }, { t: 'berklingar', u: 0.965 }]

/** Brjóstkassinn. nerf sýnir taugaboð, leid sýnir loftkornið á ferð. */
export function Brjost({ rif = 0.5, lunga = 0.5, nofn, taugar, loft = true, stod, merktur, skinn, gler, stofn, valid, onVelja }: { /** Hluti sem lýsist upp í kynningunni. */ valid?: string; onVelja?: (id: string) => void; gler?: boolean; /** Aðeins heilastofninn og heilinn, án þindartauganna. */ stofn?: boolean; rif?: number; lunga?: number; nofn?: boolean; taugar?: boolean; loft?: boolean; stod?: number; merktur?: string; skinn?: boolean }) {
  const g = geo('./models/ondun.glb'), l = geo('./models/likami.glb'), h = geo('./models/heili.glb')
  const e = useMemo(() => {
    const g = (c: string, o: number, x: object = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.35, envMapIntensity: 0.3, transparent: o < 1, opacity: o, depthWrite: o >= 0.9, ...x })
    return { rif: hreyfa(g('#bfae94', rif, { side: THREE.DoubleSide }), 'rif'), thind: hreyfa(g('#b8423e', 0.94, { side: THREE.DoubleSide }), 'thind'), hryggur: g('#d8cbb4', 0.55), barki: g('#d9c79a', 1), kyli: g('#d9c79a', 1), berkjur: hreyfa(g('#e2c98f', 1), 'lunga'), lunga: Object.fromEntries(Object.keys(BLOD).map((n) => [n, hreyfa(g(BLOD[n].l, lunga, { emissive: BLOD[n].l, emissiveIntensity: 0.05, side: THREE.DoubleSide }), 'lunga')])) as Record<string, THREE.MeshPhysicalMaterial>, hud: glerefni('#9a7fd0', 0.55), heili: g('#c98882', 0.28), kylfa: g('#ffcf6a', 1, { emissive: '#ffb02e', emissiveIntensity: 0.3 }) }
  }, [])
  const taug = useMemo(() => [-1, 1].map((s) => new THREE.CatmullRomCurve3([[s * 0.06, 6.3, -0.25], [s * 0.15, 5.7, -0.2], [s * 0.3, 5.1, 0], [s * 0.42, 4.4, 0.25], [s * 0.5, 3.6, 0.45], [s * 0.55, 2.95, 0.3]].map(v3), false, 'centripetal')), [])
  const taugG = useMemo(() => taug.map((c) => new THREE.TubeGeometry(c, 60, 0.018, 8)), [taug]), s = useRef(0)
  useFrame((_, dt) => {
    tifOndun(Math.min(dt, 0.05)); const k = Math.min(1, dt * 5); s.current += ((stod === undefined ? 0 : STOD[stod].u) - s.current) * Math.min(1, dt * 1.3)
    e.rif.opacity += (rif - e.rif.opacity) * k; e.kylfa.emissiveIntensity = 0.2 + AND.taug * 1.6
    const gm = gler ? 0.32 : 1; for (const m of [e.barki, e.kyli, e.berkjur]) { m.opacity += (gm - m.opacity) * k; if (m.transparent !== (m.opacity < 0.97)) { m.transparent = m.opacity < 0.97; m.depthWrite = !m.transparent; m.needsUpdate = true } }
    for (const n in e.lunga) { const m = e.lunga[n]; m.opacity += ((merktur && merktur !== n ? lunga * 0.35 : lunga) - m.opacity) * k; m.emissiveIntensity += ((merktur === n ? 0.35 : 0.05) - m.emissiveIntensity) * k }
  })
  useFrame((_, dt) => { if (!onVelja) return; const k = Math.min(1, dt * 6), f = (m: THREE.MeshPhysicalMaterial, id: string, a = 0) => { m.emissive.copy(m.color); m.emissiveIntensity += ((valid === id ? 0.75 : a) - m.emissiveIntensity) * k }
    f(e.rif, 'rif'); f(e.thind, 'thind'); f(e.barki, 'barki'); f(e.kyli, 'barkakyli'); f(e.berkjur, 'berkjur'); for (const n in e.lunga) f(e.lunga[n], n[5] === 'H' ? 'haegra' : 'vinstra', 0.05) })
  const sm = (id: string) => smellur({ onVelja: onVelja && (() => onVelja(id)) })
  const v = useMemo(() => new THREE.Vector3(), [])
  return (
    <group>
      {skinn && <mesh geometry={l.hud} material={e.hud} renderOrder={5} raycast={() => null} />}
      <mesh geometry={g.hryggur} material={e.hryggur} /><mesh geometry={g.barki} material={e.barki} {...sm('barki')} /><mesh geometry={g.barkakyli} material={e.kyli} {...sm('barkakyli')} /><mesh geometry={g.speldi}><meshPhysicalMaterial color="#ffb45c" roughness={0.5} /></mesh>
      <mesh geometry={g.berkjur} material={e.berkjur} {...sm('berkjur')} />{Object.keys(BLOD).map((n) => <mesh key={n} geometry={g[n]} material={e.lunga[n]} renderOrder={2} {...sm(n[5] === 'H' ? 'haegra' : 'vinstra')} />)}
      <mesh geometry={g.thind} material={e.thind} renderOrder={1} {...sm('thind')} /><mesh geometry={g.rif} material={e.rif} renderOrder={3} {...sm('rif')} />
      {(taugar || stofn) && <><mesh geometry={h.maenukylfa} material={e.kylfa} /><mesh geometry={h.bru} material={e.kylfa} />{['ennisblad', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'hreyfiborkur', 'skynborkur', 'litliheili'].map((n) => <mesh key={n} geometry={h[n]} material={e.heili} renderOrder={4} />)}</>}
      {taugar && <>{taugG.map((x, i) => <mesh key={i} geometry={x}><meshPhysicalMaterial color="#ffe08a" emissive="#ffc94a" emissiveIntensity={0.35} /></mesh>)}
        <Agnir n={36} litur="#fff2b0" ljos={2.2} r={0.045} f={(i, t, o) => { if (AND.taug < 0.15) return false; const u = (i / 36 * 2 + t * 0.9) % 1; taug[i % 2].getPoint(u, o.position); o.scale.setScalar(AND.taug) }} /></>}
      {loft && stod === undefined && <Agnir n={70} litur="#9fe3ff" ljos={0.5} r={0.03} f={(i, t, o) => {
        const u = slembi(i), a = Math.min(1, Math.abs(AND.fl) / 220); if (a < 0.06) return false
        const ut = AND.fl < 0, q = (u + t * 0.32 * (0.6 + a)) % 1, w = ut ? 1 - q : q, d = i % 4, L = 10 + Math.floor(w * 100) / 100 * 1
        if (w < 0.5) o.position.copy(ferill[Math.floor((w / 0.5) * 165)]); else { const p = (leidir as Record<string, number[][]>)[['hn', 'he', 'vn', 've'][d]], k = ((w - 0.5) / 0.5) * (p.length - 1.01), j = Math.floor(k); o.position.set(p[j][0], p[j][1], p[j][2]).lerp(v.set(p[j + 1][0], p[j + 1][1], p[j + 1][2]), k - j); if (d > 1 && AND.gatT > 0.3) return false }
        o.position.x += (slembi(i, 3) - 0.5) * 0.09; o.position.z += (slembi(i, 4) - 0.5) * 0.09 + (L ? 0.05 : 0); o.scale.setScalar(a * Math.min(1, q / 0.05, (1 - q) / 0.05))
      }} />}
      {stod !== undefined && <Agnir n={26} litur="#7fd0ff" ljos={0.35} r={0.026} f={(i, t, o) => { const u = Math.max(0, Math.min(1, s.current - 0.045 + (((slembi(i) + t * 0.2) % 1) * 0.09))); o.position.copy(ferill[Math.floor(u * 299.9)]); const w = t * 2 + i; o.position.x += Math.sin(w) * 0.04 * (1 - u * 0.5); o.position.z += Math.cos(w * 1.3) * 0.04 * (1 - u * 0.5) }} />}
      {nofn && <><Merki position={[-1.05, 4.6, 0.6]} hlid={-50} texti="Hægra lunga, 3 blöð" flokkur="lina" /><Merki position={[1.05, 4.6, 0.6]} hlid={44} texti="Vinstra lunga, 2 blöð" flokkur="lina" /><Merki position={[0.55, 2.95, 0.6]} hlid={90} texti="Þind" flokkur="lina" /><Merki position={[-1.28, 3.1, 0.3]} hlid={-34} texti="Millirifjavöðvar milli rifja" flokkur="lina daufur" /><Merki position={[0.12, 5, 0.1]} hlid={60} texti="Barki" flokkur="lina daufur" /></>}
      {taugar && <><Merki position={[-0.1, 6.4, 0]} hlid={-70} texti="Öndunarstöð í mænukylfu" flokkur="lina" /><Merki position={[0.42, 4.4, 0.25]} hlid={110} texti="Þindartaug" flokkur="lina daufur" /></>}
      {stod === 2 && <Merki position={[0.08, 5.75, 0.25]} hlid={60} texti="Speldi" flokkur="lina" />}
    </group>
  )
}
/** Öndunarrit með rúmmálunum fjórum. bil lýsir upp valið bil í ml. */
export function Ondunarrit({ bil }: { bil?: [number, number] }) {
  const ref = useRef<HTMLCanvasElement>(null), val = useRef(bil); val.current = bil
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f); const c = ref.current; if (!c) return
      const d = Math.min(2, devicePixelRatio), W = c.clientWidth, H = c.clientHeight; if (c.width !== Math.round(W * d)) { c.width = W * d; c.height = H * d }
      const x = c.getContext('2d')!; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); const y = (v: number) => H - 4 - (v / 6000) * (H - 8), mjo = W < 700
      const B: [number, number, string, string][] = [[0, 1200, 'Loftleif 1200 ml', '#7a4450'], [1200, 2300, 'Varaloft 1100 ml', '#e2934a'], [2300, 2800, 'Öndunarloft 500 ml', '#7fe0b0'], [2800, 5800, 'Viðbótarloft 3000 ml', '#5cb8ff']]
      x.font = '13px "Schibsted Grotesk Variable", "Schibsted Grotesk", sans-serif'; x.textBaseline = 'middle'
      for (const [a, b, t, l] of B) { x.fillStyle = l; x.globalAlpha = val.current ? (a >= val.current[0] && b <= val.current[1] ? 0.4 : 0.07) : 0.16; x.fillRect(0, y(b), W, y(a) - y(b) - 1); x.globalAlpha = 1; x.fillStyle = l === '#7a4450' ? '#d9a0ac' : l; if (y(a) - y(b) > 14 || !mjo) x.fillText(t, b - a < 600 ? 160 : 10, (y(a) + y(b)) / 2) }
      const S = AND.saga, L = W - (mjo ? 130 : 190); x.strokeStyle = '#fff'; x.lineWidth = 2.5; x.lineJoin = 'round'; x.beginPath(); S.forEach((v, i) => { const px = W - 18 - ((S.length - 1 - i) / 400) * L; if (i) x.lineTo(px, y(v)); else x.moveTo(px, y(v)) }); x.stroke()
      if (S.length) { x.fillStyle = '#ffc45a'; x.beginPath(); x.arc(W - 18, y(S.at(-1)!), 5, 0, 7); x.fill() }
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={ref} className="rit ha" role="img" aria-label="Öndunarrit: loft í lungum yfir tíma" />
}

export type Astand = 'heil' | 'astmi' | 'berkjubolga' | 'themba' | 'bolga' | 'fjall' | 'vefur'
const AST: Record<Astand, { r: number; slim: number; vegg: number; vokvi: number; po2: number; blod: number }> = {
  heil: { r: 1, slim: 0, vegg: 1, vokvi: 0, po2: 1, blod: 1 }, astmi: { r: 0.32, slim: 0.35, vegg: 1, vokvi: 0, po2: 0.55, blod: 0.6 }, berkjubolga: { r: 0.62, slim: 1, vegg: 1, vokvi: 0, po2: 0.65, blod: 0.65 }, themba: { r: 0.85, slim: 0.15, vegg: 0, vokvi: 0, po2: 0.8, blod: 0.45 }, bolga: { r: 0.9, slim: 0.2, vegg: 1, vokvi: 1, po2: 0.5, blod: 0.35 }, fjall: { r: 1, slim: 0, vegg: 1, vokvi: 0, po2: 0.45, blod: 0.45 }, vefur: { r: 1, slim: 0, vegg: 1, vokvi: 0, po2: 1, blod: 1 },
}
const BL: [P3, number][] = [[[0, -0.6, 0], 1.02], [[-1.25, -0.25, 0.1], 0.86], [[1.25, -0.2, 0.05], 0.88], [[-0.75, -1.7, 0.2], 0.86], [[0.8, -1.7, 0.1], 0.9], [[0.05, -1.5, -0.95], 0.8], [[-0.7, -0.7, -1], 0.75], [[0.8, -0.6, -0.95], 0.78], [[0, -2.55, 0], 0.78]]
/** Berklingur sem endar í klasa af lungnablöðrum með háræðaneti. */
export function Klasi({ a }: { a: Astand }) {
  const A = useRef({ ...AST.heil }), hop = useRef<(THREE.Mesh | null)[]>([]), vod = useRef<(THREE.Mesh | null)[]>([]), slim = useRef<THREE.Group>(null), stor = useRef<THREE.Mesh>(null), vatn = useRef<(THREE.Mesh | null)[]>([]), pipa = useRef<THREE.Mesh>(null)
  const gl = useGler('#ffb9a8', 1), gl2 = useGler('#ffb9a8', 1), pg = useGler('#ffd7b0', 0.9), t0 = useRef(0)
  const net = useMemo(() => BL.slice(0, 5).flatMap(([c, r], b) => Array.from({ length: 3 }, (_, k) => { const n = new THREE.Vector3(Math.sin(b * 2 + k * 2.1), Math.cos(b + k * 1.7) * 0.7, 1.1).normalize(), u = new THREE.Vector3(1, 0, 0).cross(n).normalize(), w = n.clone().cross(u), p = Array.from({ length: 25 }, (_, i) => { const an = (i / 24) * Math.PI * 1.25 - 0.6 + k; return u.clone().multiplyScalar(Math.cos(an)).add(w.clone().multiplyScalar(Math.sin(an))).add(n.clone().multiplyScalar(0.35)).normalize().multiplyScalar(r * 1.04).add(v3(c)) }); return new THREE.CatmullRomCurve3(p) })), [])
  const ng = useMemo(() => net.map((c) => new THREE.TubeGeometry(c, 40, 0.075, 10)), [net]), c1 = useMemo(() => new THREE.Color('#5b6fd8'), []), c2 = useMemo(() => new THREE.Color('#ff3b34'), [])
  useFrame((_, dt) => {
    const k = Math.min(1, dt * 1.6); t0.current += dt; for (const n in AST.heil) A.current[n as 'r'] += (AST[a][n as 'r'] - A.current[n as 'r']) * k
    const s = 1 + 0.045 * Math.sin(t0.current * 1.5), x = A.current
    hop.current.forEach((m, i) => { if (!m) return; m.scale.setScalar(BL[i][1] * s * (i < 5 || x.vegg > 0.5 ? 1 : 1)); m.visible = x.vegg > 0.12; }); gl.uniforms.s.value = x.vegg
    if (stor.current) { stor.current.visible = x.vegg < 0.95; stor.current.scale.set(2 * s, 1.85 * s, 1.5 * s) } gl2.uniforms.s.value = 1 - x.vegg
    vod.current.forEach((m) => m?.scale.set(0.42 + 0.58 * x.r, 0.42 + 0.58 * x.r, 1.35 - 0.35 * x.r)); if (pipa.current) pipa.current.scale.set(0.3 + 0.7 * x.r, 1, 0.3 + 0.7 * x.r)
    if (slim.current) { slim.current.visible = x.slim > 0.05; slim.current.scale.set(0.3 + 0.7 * x.r, 1, 0.3 + 0.7 * x.r); slim.current.children.forEach((m, i) => m.scale.setScalar(Math.max(0.01, x.slim * (0.6 + slembi(i, 7) * 0.6)))) }
    vatn.current.forEach((m, i) => { if (m) { m.visible = x.vokvi > 0.03; m.scale.setScalar(BL[i][1] * 0.94 * Math.max(0.01, x.vokvi)) } })
  })
  return (
    <group position={[0, 0.5, 0]}>
      <mesh ref={pipa} position={[0, 2.1, 0]} material={pg} renderOrder={3}><cylinderGeometry args={[0.62, 0.5, 3.6, 40, 1, true]} /></mesh>
      {Array.from({ length: 9 }, (_, i) => <mesh key={i} ref={(m) => { vod.current[i] = m }} position={[0, 0.75 + i * 0.36, 0]} rotation={[Math.PI / 2 + 0.22, 0.1, 0]}><torusGeometry args={[0.7, 0.075, 12, 48]} /><meshPhysicalMaterial color="#c8473f" roughness={0.45} clearcoat={0.4} envMapIntensity={0.3} /></mesh>)}
      <group ref={slim} position={[0, 2.1, 0]}>{Array.from({ length: 26 }, (_, i) => { const an = slembi(i) * 6.28; return <mesh key={i} position={[Math.cos(an) * 0.42, slembi(i, 2) * 3.2 - 1.6, Math.sin(an) * 0.42]}><sphereGeometry args={[0.22, 16, 12]} /><meshPhysicalMaterial color="#c9d06a" roughness={0.15} clearcoat={1} transparent opacity={0.85} /></mesh> })}</group>
      {BL.map(([p], i) => <mesh key={i} ref={(m) => { hop.current[i] = m }} position={p} material={gl} renderOrder={4}><sphereGeometry args={[1, 40, 28]} /></mesh>)}<mesh ref={stor} position={[0, -1.15, -0.1]} material={gl2} renderOrder={4}><sphereGeometry args={[1, 48, 32]} /></mesh>
      {BL.map(([p, r], i) => <mesh key={i} ref={(m) => { vatn.current[i] = m }} position={[p[0], p[1] - r * 0.08, p[2]]}><sphereGeometry args={[1, 32, 20, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58]} /><meshPhysicalMaterial color="#d9d28a" roughness={0.2} transparent opacity={0.55} depthWrite={false} side={THREE.DoubleSide} /></mesh>)}
      {ng.map((x, i) => <mesh key={i} geometry={x}><meshPhysicalMaterial color="#a0303c" transparent opacity={0.4} depthWrite={false} roughness={0.4} /></mesh>)}
      <Agnir n={150} litur="#fff" lita={(i, c) => { const u = (slembi(i) + nu() * 0.07) % 1; c.copy(c1).lerp(c2, mjuk(0.15, 0.6, u) * A.current.blod) }} f={(i, _, o) => { const u = (slembi(i) + (performance.now() / 1000) * 0.07) % 1; if (A.current.vegg < 0.4 && i % 15 > 6) return false; net[i % 15].getPoint(u, o.position); o.rotation.set(i, u * 5, 0); o.scale.setScalar(Math.min(1, u / 0.05, (1 - u) / 0.05)) }}><sphereGeometry args={[0.062, 12, 8]} /></Agnir>
      <Agnir n={70} litur="#ff7a6a" ljos={0.6} r={0.05} f={(i, t, o) => { if (i / 70 > A.current.po2) return false; const u = (slembi(i) + t * 0.13) % 1, b = BL[i % 5], n = net[(i % 5) * 3 + (i % 3)]; if (u < 0.4) o.position.set((slembi(i, 1) - 0.5) * 0.5 * A.current.r, 3.9 - u * 9, (slembi(i, 2) - 0.5) * 0.5 * A.current.r); else { n.getPoint(0.2 + slembi(i, 3) * 0.6, o.position); const e = o.position.clone(); o.position.set(b[0][0] * mjuk(0.35, 0.55, u), 0.3 + (b[0][1] - 0.3) * mjuk(0.4, 0.62, u), b[0][2]).lerp(e, mjuk(0.66, 0.96, u)) } o.scale.setScalar(Math.min(1, u / 0.05, (1 - u) / 0.05)) }} />
      <Agnir n={48} litur="#7fb4ff" ljos={0.6} r={0.05} f={(i, t, o) => { if (i / 48 > 0.35 + 0.65 * A.current.blod) return false; const u = 1 - ((slembi(i, 9) + t * 0.12) % 1), b = BL[i % 5], n = net[(i % 5) * 3 + (i % 3)]; if (u < 0.4) o.position.set((slembi(i, 1) - 0.5) * 0.6 * A.current.r, 3.9 - u * 9, (slembi(i, 2) - 0.5) * 0.6 * A.current.r); else { n.getPoint(0.1 + slembi(i, 3) * 0.3, o.position); const e = o.position.clone(); o.position.set(b[0][0] * mjuk(0.35, 0.55, u), 0.3 + (b[0][1] - 0.3) * mjuk(0.4, 0.62, u), b[0][2]).lerp(e, mjuk(0.66, 0.96, u)) } o.scale.setScalar(Math.min(1, u / 0.05, (1 - u) / 0.05)) }} />
      <Merki position={[0.7, 2.4, 0]} hlid={60} texti="Berklingur með sléttum vöðva" flokkur="lina" /><Merki position={[1.9, -0.4, 0.4]} hlid={50} texti="Lungnablaðra" flokkur="lina" /><Merki position={[-1.2, -2, 0.9]} hlid={-50} texti="Háræð" flokkur="lina" />
    </group>
  )
}

/** Háræð í vef: súrefni út, koltvísýringur inn og þrjár leiðir hans í blóðinu. */
export function Vefur({ vinna }: { vinna: number }) {
  const g = useGler('#d8606a', 0.9), l = useRef(0.3)
  useFrame((_, dt) => { l.current += (vinna - l.current) * Math.min(1, dt * 2) })
  const RB = 7, rx = (i: number, t: number) => ((slembi(i) * 0.2 + i / RB + t * 0.035) % 1) * 13 - 6.5
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]} material={g} renderOrder={4}><cylinderGeometry args={[1.25, 1.25, 13, 48, 1, true]} /></mesh>
      {Array.from({ length: 7 }, (_, i) => <group key={i} position={[-5.4 + i * 1.85, -2.55 - (i % 2) * 0.12, 0]}><mesh scale={[0.95, 0.75, 0.8]}><sphereGeometry args={[1, 32, 24]} /><meshPhysicalMaterial color="#d99a78" roughness={0.5} transparent opacity={0.6} depthWrite={false} /></mesh><mesh scale={0.32}><sphereGeometry args={[1, 24, 16]} /><meshPhysicalMaterial color="#8a5a9a" /></mesh></group>)}
      <Agnir n={RB} litur="#fff" lita={(i, c) => { const x = rx(i, performance.now() / 1000); c.set('#ff4a40').lerp(new THREE.Color('#8a3a68'), mjuk(-5, 4, x) * (0.45 + 0.55 * l.current)) }} f={(i, _, o) => { o.position.set(rx(i, nu()), 0, 0); o.rotation.set(0.5, 0.3 + i, 1.2); o.scale.setScalar(Math.min(1, (6.5 - Math.abs(o.position.x)) / 0.6)) }}><torusGeometry args={[0.42, 0.24, 18, 32]} /></Agnir>
      <Agnir n={90} litur="#ff7a6a" ljos={0.7} r={0.06} f={(i, t, o) => { if (i / 90 > 0.3 + 0.7 * l.current) return false; const u = (slembi(i) + t * 0.16) % 1; o.position.set(slembi(i, 2) * 11 - 5.5 + u, -0.2 - mjuk(0.1, 0.95, u) * (1.9 + slembi(i, 4) * 0.5), (slembi(i, 3) - 0.5) * 0.9); o.scale.setScalar(Math.min(1, u / 0.1, (1 - u) / 0.12)) }} />
      <Agnir n={90} litur="#7fb4ff" ljos={0.7} r={0.06} f={(i, t, o) => { if (i / 90 > 0.3 + 0.7 * l.current) return false; const u = (slembi(i, 8) + t * 0.13) % 1, k = slembi(i, 5) < 0.3; o.position.set(slembi(i, 2) * 9 - 5.5 + u * 2.2, -2.4 + mjuk(0, 0.6, u) * (k ? 2.9 + slembi(i, 6) * 0.3 : 2.2), (slembi(i, 3) - 0.5) * 0.9); if (!k && u > 0.62) return false; o.scale.setScalar(Math.min(1, u / 0.1, (1 - u) / 0.12)) }} />
      <Agnir n={70} litur="#c9f06a" ljos={0.7} f={(i, t, o) => { if (i / 70 > 0.3 + 0.7 * l.current) return false; const u = (slembi(i, 8) + t * 0.13) % 1; if (u < 0.1) return false; o.position.set(slembi(i, 2) * 8 - 5 + u * 3.4, 0.1 + mjuk(0.1, 0.6, u) * (0.5 + slembi(i, 7) * 0.45), (slembi(i, 3) - 0.5) * 1.2); o.rotation.set(t + i, t, 0); o.scale.setScalar(Math.min(1, (u - 0.1) / 0.1, (1 - u) / 0.12)) }}><octahedronGeometry args={[0.095]} /></Agnir>
      <Merki position={[-3.4, 0.4, 1]} texti="Rautt blóðkorn" flokkur="daufur" /><Merki position={[3.6, -2.6, 0.8]} texti="Vefjafruma" flokkur="daufur" /><Merki position={[3.4, 0.95, 1]} texti="Bíkarbónat í plasma" flokkur="daufur" />
    </group>
  )
}
