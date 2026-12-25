import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import leidir from '../data/leidir.json'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import { klukka } from '../hjarta/hringur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
const useGeo = (u: string) => { const { scene } = useLikanskra(u); return useMemo(() => { const m: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) m[o.name] = (o as THREE.Mesh).geometry }); return m }, [scene]) }

/* ---------- Heilinn ---------- */
export type Syn = 'utan' | 'midja' | 'sundur'
const HL: Record<string, { c: string; o: P3 }> = {
  ennisblad: { c: '#e8907c', o: [0, 0.18, 0.62] }, hreyfiborkur: { c: '#f2b93e', o: [0, 0.52, 0.24] }, skynborkur: { c: '#62bfe6', o: [0, 0.6, -0.12] }, hvirfilblad: { c: '#a98be0', o: [0, 0.42, -0.55] }, gagnaugablad: { c: '#7fcf95', o: [0, -0.55, 0.42] }, hnakkablad: { c: '#f07fa6', o: [0, 0.05, -0.85] },
  gyrdill: { c: '#d271b4', o: [0, 0.24, 0] }, hvelatengsl: { c: '#f7e9cf', o: [0, 0.1, 0] }, djupkjarnar: { c: '#7f98f5', o: [0, 0, 0.1] }, stuka: { c: '#ff944d', o: [0, -0.06, 0] }, dreki: { c: '#3fb8a4', o: [0, -0.2, -0.06] }, mandla: { c: '#ff5a4d', o: [0, -0.28, 0.12] },
  undirstuka: { c: '#46d6c0', o: [0, -0.3, 0.02] }, heiladingull: { c: '#ff7fb0', o: [0, -0.4, 0.06] }, heilakongull: { c: '#c8b0ff', o: [0, -0.1, -0.14] }, midheili: { c: '#c5e06a', o: [0, -0.42, -0.04] }, bru: { c: '#f0a94e', o: [0, -0.58, -0.02] }, maenukylfa: { c: '#eed873', o: [0, -0.76, -0.04] }, litliheili: { c: '#dd8a58', o: [0, -0.55, -0.5] },
}
const MIDJA = new THREE.Vector3(0, 7, -0.08)
const Hluti = ({ n, g, syn, valid, daufur, onVelja, onYfir }: { n: string; g: THREE.BufferGeometry; syn: Syn; valid: boolean; daufur: boolean; onVelja: (n: string) => void; onYfir: (n: string | null) => void }) => {
  const ref = useRef<THREE.Mesh>(null), [yfir, setYfir] = useState(false)
  const plan = useMemo(() => new THREE.Plane(new THREE.Vector3(-1, 0, 0), 5), [])
  const { m, ljos } = useMemo(() => {
    const c = new THREE.Color('#d8a096').lerp(new THREE.Color(HL[n].c), 0.62), ljos = { value: 0 }, snid = { value: c.clone().lerp(new THREE.Color('#fff1e2'), 0.42).multiplyScalar(0.82) }
    const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.46, clearcoat: 0.55, clearcoatRoughness: 0.3, envMapIntensity: 0.4, side: THREE.DoubleSide, clippingPlanes: [plan] })
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { ljos, snid }); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float ljos;uniform vec3 snid;').replace('#include <emissivemap_fragment>', 'float fb=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.);totalEmissiveRadiance+=diffuseColor.rgb*(ljos*(.45+fb*1.6)+fb*.1);').replace('#include <opaque_fragment>', '#include <opaque_fragment>\nif(!gl_FrontFacing) gl_FragColor=vec4(snid*(1.+ljos*.9),1.);') }
    return { m, ljos }
  }, [n, plan])
  const lit = useMemo(() => m.color.clone(), [m]), dimm = useMemo(() => lit.clone().multiplyScalar(0.28), [lit])
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * 5), o = ref.current; if (!o) return
    const s = syn === 'sundur' ? 1.12 : 0
    o.position.x += (HL[n].o[0] * s - o.position.x) * k; o.position.y += (HL[n].o[1] * s - o.position.y) * k; o.position.z += (HL[n].o[2] * s - o.position.z) * k
    plan.constant += ((syn === 'midja' ? 0.012 : 1.6) - plan.constant) * (syn === 'midja' ? k * 0.7 : k)
    ljos.value += ((valid ? 0.55 : yfir ? 0.32 : 0) - ljos.value) * k; m.color.lerp(daufur && !valid && !yfir ? dimm : lit, k)
  })
  const iKlippu = (e: ThreeEvent<PointerEvent | MouseEvent>) => syn === 'midja' && e.point.x > 0.03
  return <mesh ref={ref} geometry={g} material={m}
    onClick={(e) => { if (e.delta > 6 || iKlippu(e)) return; e.stopPropagation(); onVelja(n) }}
    onPointerMove={(e) => { if (iKlippu(e)) { if (yfir) { setYfir(false); onYfir(null) } return } e.stopPropagation(); if (!yfir) { setYfir(true); onYfir(n); document.body.style.cursor = 'pointer' } }}
    onPointerOut={() => { setYfir(false); onYfir(null); document.body.style.cursor = '' }} />
}
export function Heilinn({ syn, valid, nofn, onVelja, stadir = false }: { syn: Syn; valid: string[]; nofn: Record<string, string>; onVelja: (n: string) => void; stadir?: boolean }) {
  const g = useGeo('./models/heili.glb'), gl = useThree((s) => s.gl), [yfir, setYfir] = useState<string | null>(null)
  useEffect(() => { gl.localClippingEnabled = true; return () => { document.body.style.cursor = '' } }, [gl])
  const mid = useMemo(() => Object.fromEntries(Object.entries(g).map(([n, x]) => { x.computeBoundingBox(); const b = x.boundingBox!; return [n, b.getCenter(new THREE.Vector3()).setX(b.max.x * 0.55).setY(b.min.y * 0.35 + b.max.y * 0.65)] })), [g])
  const synd = [...new Set([...valid, ...(yfir ? [yfir] : [])])].filter((n) => nofn[n])
  return (
    <group position={[-MIDJA.x, -MIDJA.y, -MIDJA.z]}>
      {Object.keys(HL).filter((n) => g[n]).map((n) => <Hluti key={n} n={n} g={g[n]} syn={syn} valid={valid.includes(n)} daufur={valid.length > 0} onVelja={onVelja} onYfir={setYfir} />)}
      {synd.map((n) => { const s = syn === 'sundur' ? 1.12 : 0, o = HL[n].o; return <Merki key={n + syn} position={[syn === 'midja' ? 0.05 : mid[n].x, mid[n].y + o[1] * s, mid[n].z + o[2] * s]} texti={nofn[n]} flokkur={valid.includes(n) ? 'fremst' : ''} /> })}
      {stadir && syn === 'utan' && valid.length === 0 && !yfir && <><Merki position={[0.6, 7.08, 0.4]} texti="Broca-svæði" flokkur="daufur" onSmell={() => onVelja('broca')} /><Merki position={[0.66, 7.16, -0.4]} texti="Wernicke-svæði" flokkur="daufur" onSmell={() => onVelja('wernicke')} /></>}
    </group>
  )
}

/* ---------- Taugar um líkamann ---------- */
const MZ: [number, number][] = [[6.4, -0.2], [6, -0.3], [5.5, -0.38], [5, -0.44], [4.5, -0.52], [4, -0.6], [3.5, -0.56], [3, -0.46], [2.5, -0.33], [2, -0.2], [1.5, -0.2], [1, -0.28], [0.5, -0.45], [0, -0.75]]
/** Miðja mænuganga í hæð y, lesin úr hryggjarlíkaninu. */
const maena = (y: number): P3 => { let i = 0; while (i < MZ.length - 2 && MZ[i + 1][0] > y) i++; const [a, p] = MZ[i], [b, q] = MZ[i + 1]; return [0, y, p + ((q - p) * (a - y)) / (a - b)] }
interface Leid { p: P3[]; r: number; f?: number; inn?: boolean }
const uTi = { value: 0 }
/** Margar taugar í einni rúmfræði, með tölu sem segir hvar á leiðinni hver punktur er. */
function mengi(L: Leid[]) {
  const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = []
  L.forEach((l, li) => {
    const k = new THREE.CatmullRomCurve3(l.p.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), len = k.getLength(), n = Math.max(8, Math.ceil(len * 9)), g = new THREE.TubeGeometry(k, n, l.r, 7), b = P.length / 3, p = g.attributes.position, nn = g.attributes.normal, uv = g.attributes.uv
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(nn.getX(i), nn.getY(i), nn.getZ(i)); U.push((l.inn ? 1 - uv.getX(i) : uv.getX(i)) * len, l.f ?? slembi(li, 9)) }
    for (const i of g.index!.array) I.push(b + i); g.dispose()
  })
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('leid', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g
}
function Taugar({ g, litur, s, hradi = 1 }: { g: THREE.BufferGeometry; litur: string; s: number; hradi?: number }) {
  const m = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, uniforms: { c: { value: new THREE.Color(litur) }, s: { value: 0 }, t: uTi, h: { value: hradi } },
    vertexShader: 'attribute vec2 leid;varying vec2 l;varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);l=leid;n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 c;uniform float s,t,h;varying vec2 l;varying vec3 n,v;void main(){float d=max(0.,dot(normalize(n),normalize(v)));float x=fract(l.x*.42-t*h+l.y);float b=smoothstep(.72,.97,x)*(1.-smoothstep(.97,1.,x));vec3 k=c*(.35+.55*d)+c*b*2.4+vec3(b*.5);gl_FragColor=vec4(k,s);if(s<.02)discard;\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  }), [litur, hradi])
  useFrame((_, dt) => { m.uniforms.s.value += (s - m.uniforms.s.value) * (1 - Math.exp(-dt * 6)); m.depthWrite = m.uniforms.s.value > 0.6 })
  return <mesh geometry={g} material={m} renderOrder={6} raycast={() => null} />
}
const spegla = (L: Leid[]): Leid[] => [...L, ...L.map((l) => ({ ...l, p: l.p.map(([x, y, z]) => [-x, y, z] as P3) }))]
const HEILASTOFN: P3 = [0.06, 6.62, -0.06]
const HANDLEGGUR = (leidir as unknown as { blaa: Record<string, P3[]> }).blaa.handv.filter((p) => p[0] > 1.35).reverse()
const maenutaugar = () => {
  const L: Leid[] = []
  // Háls- og armtaugar
  for (let i = 0; i < 5; i++) { const y = 5.5 - i * 0.2, m = maena(y); L.push({ p: [m, [0.22, y - 0.06, m[2] + 0.06], [0.7, 4.95 - i * 0.06, -0.15], [1.35, 4.62 - i * 0.03, -0.05 - i * 0.03], ...HANDLEGGUR.map((p, j) => [p[0] - 0.05 * (i - 2) * (j > 3 ? 1 : 0.4), p[1], p[2] - 0.08 + 0.05 * (i - 2)] as P3)], r: 0.022, inn: i % 2 === 1 }) }
  for (let i = 0; i < 3; i++) { const y = 6 - i * 0.18, m = maena(y); L.push({ p: [m, [0.2, y - 0.04, m[2] + 0.1], [0.42, y - 0.2, 0], [0.5 + i * 0.1, y - 0.55, 0.22]], r: 0.016 }) }
  // Brjósttaugar milli rifja
  for (let i = 0; i < 12; i++) { const y = 4.45 - i * 0.215, m = maena(y), b = 0.95 + 0.38 * Math.sin(Math.min(1, (i + 2) / 8) * 1.5), a: P3[] = [m]; for (let k = 0; k <= 7; k++) { const w = -1.15 + (k / 7) * 2.35; a.push([Math.cos(w) * b, y - 0.04 - 0.095 * k, m[2] * 0.4 + 0.12 + Math.sin(w) * 0.82]) } L.push({ p: a, r: 0.014, inn: i % 2 === 0 }) }
  // Lendar- og spjaldtaugar
  const laeri: P3[] = [[0.42, 0.5, -0.1], [0.72, -0.35, 0.28], [0.82, -1.6, 0.4], [0.84, -3, 0.38], [0.82, -4.3, 0.3], [0.78, -5.2, 0.24]], sett: P3[] = [[0.3, 0.2, -0.75], [0.72, -0.5, -0.75], [0.86, -1.8, -0.62], [0.88, -3.4, -0.5], [0.86, -4.8, -0.42], [0.92, -6.2, -0.4], [0.96, -7.6, -0.34], [0.98, -8.5, -0.15], [1.08, -8.95, 0.5]]
  for (let i = 0; i < 3; i++) { const e = (i - 1) * 0.05; L.push({ p: [maena(1.95), maena(1.5 - i * 0.2), ...laeri.map(([x, y, z]) => [x + e, y, z] as P3)], r: 0.02, inn: i === 1 }); L.push({ p: [maena(1.9), maena(1.1), maena(0.3 - i * 0.1), ...sett.map(([x, y, z], j) => [x + e * (j > 4 ? 2 : 1), y, z] as P3)], r: 0.026, inn: i !== 1 }) }
  return spegla(L)
}
const heilataugar = () => spegla([
  { p: [[0.05, 6.9, 0.15], [0.16, 6.78, 0.45], [0.32, 6.72, 0.72]], r: 0.026, inn: true }, { p: [[0.1, 6.66, 0], [0.32, 6.6, 0.28], [0.42, 6.5, 0.66]], r: 0.02 }, { p: [[0.12, 6.62, -0.02], [0.42, 6.45, 0.3], [0.5, 6.1, 0.62]], r: 0.022, inn: true }, { p: [[0.12, 6.62, -0.04], [0.5, 6.55, 0.02], [0.66, 6.6, 0]], r: 0.02, inn: true },
  { p: [[0.08, 6.48, -0.1], [0.34, 6.2, 0.1], [0.3, 6, 0.42]], r: 0.018 }, { p: [[0.08, 6.4, -0.14], [0.28, 5.9, 0.05], [0.26, 5.2, 0.05], [0.2, 4.4, -0.05], [0.16, 3.4, 0.05], [0.24, 2.6, 0.2]], r: 0.022 },
])
export interface Efling { n: string; o: P3; y: number; hl: 1 | -1; sef: 'haus' | 'vagus' | 'spjald' | null; svid?: string[]; beint?: boolean; m?: P3 }
export const LIFF: Record<string, Efling> = {
  auga: { n: 'Sjáaldur', o: [0.33, 6.7, 0.78], y: 4.4, hl: 1, sef: 'haus' }, munnvatn: { n: 'Munnvatnskirtlar', o: [0.5, 6.25, 0.3], y: 4.3, hl: 1, sef: 'haus' }, hjarta: { n: 'Hjarta', o: [0.25, 3.95, 0.36], y: 4.1, hl: 1, sef: 'vagus', svid: ['hjarta'] }, berkjur: { n: 'Berkjur', o: [-0.42, 4.05, 0.02], y: 3.9, hl: -1, sef: 'vagus', svid: ['berkjur'] },
  lifur: { n: 'Lifur', o: [-0.5, 2.75, 0.4], y: 3.2, hl: -1, sef: 'vagus', svid: ['lifur'] }, magi: { n: 'Magi og þarmar', o: [0.42, 2.45, 0.45], y: 3.1, hl: 1, sef: 'vagus', svid: ['magi', 'smatharmar', 'ristill'] }, bris: { n: 'Bris', o: [0.12, 2.02, 0.32], y: 2.95, hl: 1, sef: 'vagus', svid: ['bris'] },
  merg: { n: 'Nýrnahettumergur', o: [-0.45, 2.38, -0.05], y: 2.7, hl: -1, sef: null, svid: ['nyrnahettur'], beint: true }, bladra: { n: 'Þvagblaðra', o: [0.05, 0.02, 0.2], y: 2.05, hl: 1, sef: 'spjald', svid: ['thvagbladra'] }, sviti: { n: 'Svitakirtlar', o: [-1.42, 4.2, 0.35], y: 4, hl: -1, sef: null },
}
const l3 = (a: P3, b: P3, u: number): P3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]
const kedja = (y: number, h: number): P3 => { const m = maena(y); return [h * 0.27, y, m[2] + 0.2] }
/** Driftaugar: stutt fyrirhnoðafruma að hnoði við hrygg, löng eftirhnoðafruma þaðan. */
function drift(E: Efling): { f: Leid; e: Leid | null; h: P3 } {
  const m = maena(E.y), k = kedja(E.y - 0.05, E.hl)
  if (E.beint) return { f: { p: [m, k, [E.hl * 0.36, E.o[1] + 0.2, -0.12], E.o], r: 0.04, f: 0 }, e: null, h: k }
  const kvid = E.o[1] < 3 && E.n !== 'Svitakirtlar', h: P3 = kvid ? [E.hl * 0.1, Math.max(1, E.y - 0.55), 0.12] : E.o[1] > 5 ? kedja(5.5, E.hl) : k
  const f: P3[] = kvid ? [m, k, h] : E.o[1] > 5 ? [m, k, kedja(5, E.hl), h] : [m, h]
  const e: P3[] = E.o[1] > 5 ? [h, [E.hl * 0.4, 6.05, 0], E.o] : E.n === 'Þvagblaðra' ? [h, [0.1, 0.8, 0.05], E.o] : [h, [...l3(h, E.o, 0.5).slice(0, 2), Math.max(h[2], E.o[2]) * 0.8] as P3, E.o]
  return { f: { p: f, r: 0.04, f: 0 }, e: { p: e, r: 0.03, f: 0.4 }, h }
}
/** Seftaugar: löng fyrirhnoðafruma, hnoð við líffærið og stutt eftirhnoðafruma. */
function sef(E: Efling): { f: Leid; e: Leid; h: P3 } | null {
  if (!E.sef) return null
  const s = E.hl
  const l: P3[] = E.sef === 'haus' ? [HEILASTOFN, [s * 0.2, 6.6, 0.2]] : E.sef === 'vagus' ? [[s * 0.06, 6.4, -0.12], [s * 0.26, 5.9, 0.06], [s * 0.24, 5.1, 0.1], ...(E.o[1] < 3 ? [[s * 0.16, 4.3, -0.02], [s * 0.12, 3.4, 0.1]] as P3[] : [])] : [maena(2.0), maena(1.2), maena(0.35), [0.22, 0.15, -0.4]]
  const fr = l.at(-1)!, h = l3(fr, E.o, E.sef === 'haus' ? 0.62 : E.o[1] < 3 && E.sef === 'vagus' ? 0.8 : 0.72)
  return { f: { p: [...l, h], r: 0.04, f: 0 }, e: { p: [h, E.o], r: 0.03, f: 0.5 }, h }
}
export const LIT_T = { heili: '#ffb3a0', maena: '#ffe08a', heilat: '#7fe0b0', maenut: '#ffb347', driftF: '#ff5a4a', driftE: '#ffa07a', sefF: '#4aa8ff', sefE: '#9ad6ff', ens: '#c98cff' }
export type Taugahopur = 'heili' | 'maena' | 'heilat' | 'maenut' | 'drift' | 'sef' | 'ens'
export function Taugalikami({ synd, valid, stada, svar, hud = 1, onVelja }: { hud?: number; synd: Partial<Record<Taugahopur, number>>; valid: string | null; stada: 'drif' | 'sef' | null; svar: boolean; onVelja?: (n: string) => void }) {
  const G = useMemo(() => {
    const D = Object.entries(LIFF).map(([k, e]) => ({ k, ...drift(e) })), S = Object.entries(LIFF).flatMap(([k, e]) => { const x = sef(e); return x ? [{ k, ...x }] : [] })
    const stofn: Leid[] = [1, -1].map((h) => ({ p: Array.from({ length: 24 }, (_, i) => kedja(5.6 - i * 0.2, h)), r: 0.018, f: 0 }))
    const ens: Leid[] = Array.from({ length: 26 }, (_, i) => { const c: P3 = [(slembi(i) - 0.5) * 1.5, 0.35 + slembi(i, 1) * 1.3, 0.55 + slembi(i, 2) * 0.25]; return { p: Array.from({ length: 6 }, (_, j) => { const w = j * 1.1 + slembi(i, 3) * 6; return [c[0] + Math.cos(w) * 0.24, c[1] + Math.sin(w) * 0.18, c[2] + Math.sin(w * 1.7) * 0.08] as P3 }), r: 0.012 } })
    return {
      D, S, stofn: mengi(stofn), driftF: mengi(D.map((x) => x.f)), driftE: mengi(D.flatMap((x) => (x.e ? [x.e] : []))), sefF: mengi(S.map((x) => x.f)), sefE: mengi(S.map((x) => x.e)), ens: mengi(ens), heilat: mengi(heilataugar()), maenut: mengi(maenutaugar()),
      maena: mengi([{ p: Array.from({ length: 20 }, (_, i) => maena(6.45 - i * 0.24)), r: 0.075, f: 0 }]),
      ein: Object.fromEntries(Object.keys(LIFF).map((k) => { const d = D.find((x) => x.k === k), s = S.find((x) => x.k === k); return [k, { d: d && [mengi([d.f]), d.e && mengi([d.e])], s: s && [mengi([s.f]), mengi([s.e])] }] })),
      hnod: [...Array.from({ length: 22 }, (_, i) => [1, -1].map((h) => kedja(5.6 - i * 0.21, h))).flat()],
    }
  }, [])
  const E = valid ? LIFF[valid] : null, virk = E?.svid ?? [], alls = Object.keys(synd).length > 0
  const s: KroppStada = useMemo(() => ({ birta: (n) => (n === 'heili' ? synd.heili ?? 0.32 : virk.includes(n) ? 1 : synd.ens && ['smatharmar', 'ristill', 'magi'].includes(n) ? 0.55 : alls ? 0.1 : 0.13), valid: [...(synd.heili === 1 ? ['heili'] : []), ...(svar ? virk : [])], aed: () => [0, 0], merki: false, hud }), [synd, valid, svar, hud])
  useFrame((_, dt) => { uTi.value += dt * 0.55; klukka.pulsslog += ((stada === 'drif' ? 125 : stada === 'sef' ? 58 : 75) - klukka.pulsslog) * Math.min(1, dt * 1.5) })
  useEffect(() => () => { klukka.pulsslog = 75 }, [])
  const dimm = E ? 0.1 : 0.85, dD = stada === 'drif' ? dimm : stada === 'sef' ? 0 : synd.drift ?? 0, dS = stada === 'sef' ? dimm : stada === 'drif' ? 0 : synd.sef ?? 0
  const e = valid ? G.ein[valid] : null, par = stada === 'drif' ? e?.d : e?.s
  const hn = stada === 'drif' ? G.D.find((x) => x.k === valid) : G.S.find((x) => x.k === valid)
  return (
    <group>
      <Kroppur s={s} />
      <Taugar g={G.maena} litur={LIT_T.maena} s={synd.maena ?? (stada ? 0.55 : 0.12)} hradi={0.5} /><Taugar g={G.heilat} litur={LIT_T.heilat} s={synd.heilat ?? 0} /><Taugar g={G.maenut} litur={LIT_T.maenut} s={synd.maenut ?? 0} />
      <Taugar g={G.stofn} litur={LIT_T.driftF} s={dD ? Math.max(0.45, dD) : 0} hradi={0} /><Taugar g={G.driftF} litur={LIT_T.driftF} s={dD} /><Taugar g={G.driftE} litur={LIT_T.driftE} s={dD} /><Taugar g={G.sefF} litur={LIT_T.sefF} s={dS} /><Taugar g={G.sefE} litur={LIT_T.sefE} s={dS} /><Taugar g={G.ens} litur={LIT_T.ens} s={synd.ens ?? 0} hradi={0.7} />
      <Agnir n={G.hnod.length} litur="#ff8a6a" r={0.042} ljos={0.5} f={(i, _t, o) => { if (!dD) return false; o.position.set(...G.hnod[i]) }} />
      {par?.[0] && <Taugar key={`${valid}${stada}f`} g={par[0]} litur={stada === 'drif' ? LIT_T.driftF : LIT_T.sefF} s={1} hradi={1.4} />}{par?.[1] && <Taugar key={`${valid}${stada}e`} g={par[1]} litur={stada === 'drif' ? LIT_T.driftE : LIT_T.sefE} s={1} hradi={1.4} />}
      {hn && !(stada === 'drif' && E?.beint) && <><mesh position={hn.h}><sphereGeometry args={[0.075, 20, 14]} /><meshPhysicalMaterial color="#fff2c9" emissive="#ffc45a" emissiveIntensity={0.9} /></mesh><Merki position={hn.h} hlid={E!.hl * 34} flokkur="lina" texti="Taugahnoð" /></>}
      {E && <Lysa stad={E.o} litur={stada === 'drif' ? LIT_T.driftE : LIT_T.sefE} a={svar} />}
      {valid === 'auga' && <Auga stada={svar ? stada : null} />}
      {stada && !onVelja && E && <Merki position={[E.o[0], E.o[1] + 0.42, E.o[2]]} texti={E.n} flokkur="fremst" />}
      {onVelja && Object.entries(LIFF).map(([k, x]) => <Merki key={k} position={x.o} hlid={x.hl * (k === 'bladra' ? 60 : 70)} flokkur={k === valid ? 'fremst' : 'lina'} texti={x.n} onSmell={() => onVelja(k)} />)}
    </group>
  )
}
function Lysa({ stad, litur, a }: { stad: P3; litur: string; a: boolean }) {
  const m = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const o = m.current; if (!o) return; const u = (clock.elapsedTime * 0.9) % 1; o.visible = a; o.scale.setScalar(0.12 + u * 0.4); (o.material as THREE.MeshBasicMaterial).opacity = 0.4 * (1 - u) })
  return <mesh ref={m} position={stad} renderOrder={8}><sphereGeometry args={[1, 28, 20]} /><meshBasicMaterial color={litur} transparent depthWrite={false} toneMapped={false} /></mesh>
}
function Auga({ stada }: { stada: 'drif' | 'sef' | null }) {
  const p = useRef<THREE.Mesh[]>([]), r = useRef(0.4)
  useFrame((_, dt) => { r.current += ((stada === 'drif' ? 0.72 : stada === 'sef' ? 0.2 : 0.42) - r.current) * Math.min(1, dt * 2.5); p.current.forEach((m) => m?.scale.setScalar(r.current)) })
  return <>{[-1, 1].map((s, i) => <group key={s} position={[s * 0.31, 6.68, 0.8]}><mesh><sphereGeometry args={[0.13, 28, 20]} /><meshPhysicalMaterial color="#f4efe8" roughness={0.25} clearcoat={1} /></mesh><mesh position={[0, 0, 0.118]}><circleGeometry args={[0.068, 36]} /><meshBasicMaterial color="#4f9fd8" /></mesh><mesh ref={(m) => { if (m) p.current[i] = m }} position={[0, 0, 0.122]}><circleGeometry args={[0.068, 36]} /><meshBasicMaterial color="#050308" /></mesh></group>)}</>
}

/* ---------- Hnéviðbragðið ---------- */
export type Skadi = 'enginn' | 'skyn' | 'hreyfi' | 'heili'
export const RV = { t: 99, skadi: 'enginn' as Skadi }
export const rvSkref = (t: number) => (t < 0.45 ? 0 : t < 1.1 ? 1 : t < 2.6 ? 2 : t < 3.3 ? 3 : t < 4.8 ? 4 : t < 7 ? 5 : 6)
const HNE = new THREE.Vector3(-0.82, -4.9, -0.12), X0 = -0.42
const SN: P3 = [X0, 2.75, -3.2] // miðja maenusneidar
const SKYN: P3[] = [[X0, 0.55, -1.9], [X0, 1.25, -1.25], [X0, 2.1, -0.85], [X0, 2.85, -0.95], [X0, 3.5, -1.55], [X0, 3.62, -2.05], [X0, 3.32, -2.55], [X0, 2.9, -2.72]]
const HREYFI: P3[] = [[X0, 2.32, -2.72], [X0, 1.98, -2.25], [X0, 2.05, -1.6], [X0, 2.5, -1.02], [X0, 2.1, -0.65], [X0, 1.3, -0.95], [X0, 0.62, -1.45]]
const TILHEILA: P3[] = [[X0, 3.32, -2.55], [X0, 3.75, -2.9], [X0, 4.4, -3], [X0, 5.6, -3.05]]
function maenusneid() {
  const h = new THREE.Shape(); h.absellipse(0, 0, 1.18, 1.02, 0, Math.PI * 2, false, 0); const grop = new THREE.Path(); grop.absellipse(0, 0, 0.05, 0.05, 0, Math.PI * 2, true, 0); h.holes.push(grop)
  const g = new THREE.Shape(), H: [number, number][] = [[0.09, 0.12], [0.3, 0.18], [0.42, 0.55], [0.62, 0.86], [0.72, 0.8], [0.6, 0.45], [0.56, 0.1], [0.72, -0.28], [0.7, -0.6], [0.45, -0.68], [0.28, -0.4], [0.16, -0.12], [0.09, -0.1]]
  g.moveTo(0, 0.12); g.splineThru(H.map(([x, y]) => new THREE.Vector2(x, y))); g.lineTo(-0.09, -0.1); g.splineThru([...H].reverse().map(([x, y]) => new THREE.Vector2(-x, y))); g.lineTo(0, 0.12)
  const b = { bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 48 }
  return { hvitt: new THREE.ExtrudeGeometry(h, { depth: 0.34, ...b }), gratt: new THREE.ExtrudeGeometry(g, { depth: 0.4, ...b }) }
}
function Taugathradur({ p, litur, a, b, r = 0.045, skorid }: { p: P3[]; litur: string; a: number; b: number; r?: number; skorid?: number }) {
  const k = useMemo(() => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), [p]), hl = useRef<THREE.Mesh>(null)
  const g = useMemo(() => new THREE.TubeGeometry(k, 90, r, 10), [k]), u = useMemo(() => ({ s: { value: -1 }, sk: { value: 9 }, c: { value: new THREE.Color(litur) } }), [litur])
  const m = useMemo(() => { const m = new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.4 }); m.defines = { USE_UV: '' }; m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float s,sk;uniform vec3 c;').replace('#include <emissivemap_fragment>', 'if(abs(vUv.x-sk)<.022) discard; float q=s-vUv.x;totalEmissiveRadiance+=c*.18+(vec3(1.,.75,.35)*2.6)*smoothstep(-.03,.01,q)*(1.-smoothstep(.02,.2,q));') }; return m }, [litur, u])
  useFrame(() => { const x = (RV.t - a) / (b - a); u.sk.value = skorid ?? 9; const st = skorid ? Math.min(x, skorid - 0.02) : x; u.s.value = x > (skorid ? skorid + 0.15 : 1.2) ? -1 : st; if (hl.current) { hl.current.visible = x > 0 && x < (skorid ?? 1); if (hl.current.visible) k.getPoint(x, hl.current.position) } })
  return <><mesh geometry={g} material={m} /><mesh ref={hl}><sphereGeometry args={[0.11, 20, 14]} /><meshBasicMaterial color={[3.2, 1.8, 0.6]} toneMapped={false} /></mesh></>
}
export function Hnevidbragd({ skadi, nofn = true }: { skadi: Skadi; nofn?: boolean }) {
  const g = useGeo('./models/hne.glb'), leggur = useRef<THREE.Group>(null), skel = useRef<THREE.Group>(null), vodvi = useRef<THREE.Group>(null), hamar = useRef<THREE.Group>(null), hr = useRef(0), sin = useRef<THREE.Mesh>(null), sp = useRef<THREE.Mesh>(null)
  const E = useMemo(() => { const m = (c: string, r = 0.5) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: 0.4, envMapIntensity: 0.4 }); return { bein: m('#e9dcc0'), vodvi: m('#a8342f', 0.45), vod2: m('#8d2a28', 0.5), kalfi: m('#93302c', 0.5), sin: m('#efe6d6', 0.35), hvitt: m('#efe3d2', 0.6), gratt: m('#b58f98', 0.6) } }, [])
  const sn = useMemo(maenusneid, []), v = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), d: new THREE.Vector3() }), []), sinM = useMemo(() => new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(), new THREE.Vector3(0, 1, 0)), 24, 0.1, 10), [])
  useEffect(() => { RV.skadi = skadi; RV.t = 99 }, [skadi])
  useFrame((_, dt) => {
    RV.t += Math.min(dt, 0.05); const t = RV.t, virkt = skadi === 'enginn' || skadi === 'heili'
    const spark = virkt ? mjuk(4.75, 5.15, t) * (1 - mjuk(5.5, 6.8, t)) * (1 + 0.12 * Math.sin((t - 5.1) * 9) * (t > 5.1 ? 1 : 0)) : 0, hogg = 0.05 * mjuk(0.38, 0.45, t) * (1 - mjuk(0.5, 1, t))
    const h = spark * 0.72 + hogg * 0.15; hr.current = h
    if (leggur.current) leggur.current.rotation.x = -h; if (skel.current) skel.current.rotation.x = -Math.PI / 2 + (Math.PI / 2 - h) * 0.52
    if (vodvi.current) vodvi.current.scale.set(1 + spark * 0.09, 1 + spark * 0.13, 1)
    E.vodvi.emissive.set('#ff5a3a'); E.vodvi.emissiveIntensity = spark * 0.45
    if (hamar.current) { const s = t < 0.42 ? mjuk(0, 0.42, t) : 1 - mjuk(0.5, 1.4, t); hamar.current.rotation.x = -1.05 + s * 1.05 }
    if (sin.current && leggur.current && skel.current) {
      v.a.set(0, 0.36, -1.0); v.b.set(0, 0.22, 0.42).applyAxisAngle(v.d.set(1, 0, 0), 0); const s = skel.current.rotation.x
      const y0 = 0.2, z0 = 0.34; v.b.set(0, y0 * Math.cos(s) - z0 * Math.sin(s), y0 * Math.sin(s) + z0 * Math.cos(s)); const yt = -0.62, zt = 0.36; v.c.set(0, yt * Math.cos(h) + zt * Math.sin(h), -yt * Math.sin(h) + zt * Math.cos(h))
      const c = new THREE.CatmullRomCurve3([v.a.clone(), v.a.clone().lerp(v.b, 0.6).add(new THREE.Vector3(0, 0.1, 0)), v.b.clone(), v.c.clone()], false, 'centripetal'), ge = new THREE.TubeGeometry(c, 40, 0.085, 10); sin.current.geometry.dispose(); sin.current.geometry = ge
    }
    if (sp.current) { const s = mjuk(0.42, 0.6, t) * (1 - mjuk(1, 1.6, t)); sp.current.scale.set(1, 1, 1 + s * 0.35); (sp.current.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.3 + s * 2.4 }
  })
  const fr: P3 = [-HNE.x, -HNE.y, -HNE.z]
  return (
    <group>
      <group rotation={[-Math.PI / 2, 0, 0]}><group position={fr}><mesh geometry={g.laerleggur} material={E.bein} /><mesh geometry={g.mjadmabein} material={E.bein} /></group>
        <group ref={vodvi}><group position={fr}><mesh geometry={g.beinlaervodvi} material={E.vodvi} /><mesh geometry={g.vidfadmar} material={E.vod2} /></group></group></group>
      <group ref={skel}><group position={fr}><mesh geometry={g.hnjeskel} material={E.bein} /></group></group>
      <group ref={leggur}><group position={fr}><mesh geometry={g.leggur} material={E.bein} /><mesh geometry={g.kalfi} material={E.kalfi} /></group></group>
      <mesh ref={sin} geometry={sinM} material={E.sin} />
      {/* Hamar */}
      <group position={[0, 1.55, 1.95]}><group ref={hamar}><mesh position={[0, -0.9, -0.55]} rotation={[0.55, 0, 0]}><cylinderGeometry args={[0.045, 0.06, 2.1, 16]} /><meshPhysicalMaterial color="#cfd6e0" metalness={0.7} roughness={0.25} /></mesh><mesh position={[0, -1.78, -1.16]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.2, 0.2, 0.34, 3]} /><meshPhysicalMaterial color="#c8452f" roughness={0.6} clearcoat={0.3} /></mesh></group></group>
      {/* Mænusneið */}
      <group position={[SN[0] + 0.05, SN[1], SN[2]]} rotation={[0, -Math.PI / 2, 0]}><mesh geometry={sn.hvitt} material={E.hvitt} position={[0, 0, -0.45]} /><mesh geometry={sn.gratt} material={E.gratt} position={[0, 0, -0.46]} /></group>
      <mesh ref={sp} position={[X0 + 0.02, 0.52, -1.9]}><capsuleGeometry args={[0.1, 0.34, 10, 20]} /><meshPhysicalMaterial color="#8fe0ff" emissive="#4fc0ff" emissiveIntensity={0.3} /></mesh>
      <Taugathradur p={SKYN} litur="#4fb0ff" a={1.1} b={2.7} skorid={skadi === 'skyn' ? 0.36 : undefined} /><Taugathradur p={HREYFI} litur="#ff6a4a" a={3.2} b={4.8} skorid={skadi === 'hreyfi' ? 0.55 : undefined} /><Taugathradur p={TILHEILA} litur="#8fa6d8" a={2.5} b={3.9} r={0.03} skorid={skadi === 'heili' ? 0.45 : undefined} />
      <mesh position={[X0, 3.6, -1.75]} scale={[0.17, 0.2, 0.32]}><sphereGeometry args={[1, 28, 20]} /><meshPhysicalMaterial color="#4fb0ff" transparent opacity={0.75} roughness={0.4} clearcoat={0.5} /></mesh>
      <mesh position={[X0 - 0.03, 2.38, -2.72]}><icosahedronGeometry args={[0.15, 2]} /><meshPhysicalMaterial color="#ff6a4a" emissive="#ff5a2a" emissiveIntensity={0.3} /></mesh>
      {nofn && <><Merki position={[X0, 0.6, -2.05]} hlid={-40} flokkur="lina" texti="Vöðvaspóla" /><Merki position={[X0, 1.6, -1.05]} hlid={40} flokkur="lina" texti="Mænutaug" /><Merki position={[X0, 3.75, -1.65]} hlid={30} flokkur="lina" texti="Skyntaugahnoð" /><Merki position={[X0, 2.0, -2.0]} hlid={-46} flokkur="lina" texti="Framrót, hreyfitaug" /><Merki position={[X0, 3.4, -3.9]} hlid={-24} flokkur="lina" texti="Mæna" /><Merki position={[X0, 5.1, -3.05]} hlid={24} flokkur="lina" texti="Til heilans" /><Merki position={[-0.4, -0.72, -2.7]} texti="Fjórhöfði læris" /><Merki position={[-0.3, -0.35, 0.5]} hlid={34} flokkur="lina" texti="Hnéskeljarband" /></>}
    </group>
  )
}
