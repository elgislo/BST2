/** Senurnar í Þörmunum: tauganetið í líkamanum og veggurinn með lögunum flettum hverju af öðru. */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Aed, Hluti, ror } from '../lifur/efni'
import { UTAN } from '../magi/efni'
import { ILIKAMA, pipa, Skel } from '../magi/form'
import { SKREYJA, Utlina } from '../magi/Likami'
import { useNet, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { slembi } from '../svid/Leiksvid'
import { Garnir } from '../tharmar/efni'
import { geisli, HLUTAR, LEID, Pipa } from '../tharmar/form'
import { Renna } from '../tharmar/renna'

const TAKT = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.3 : 1

/* ---------- Netið í líkamanum ---------- */
/** Fíngert net sem er reiknað á yfirborðinu, með boðum sem ganga eftir þarminum. */
const netefni = (u: { t: { value: number }; k: { value: number } }) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: u,
  vertexShader: 'varying vec3 o,n,v;void main(){o=position;vec4 q=modelViewMatrix*vec4(position+normal*.006,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
  fragmentShader: `uniform float t,k;varying vec3 o,n,v;
    vec3 h(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
    void main(){vec3 p=o*10.,i=floor(p-.5),f=p-i;float a=9.,b=9.;
      for(int x=0;x<2;x++)for(int y=0;y<2;y++)for(int z=0;z<2;z++){vec3 g=vec3(x,y,z);float d=length(g+.2+.6*h(i+g)-f);if(d<a){b=a;a=d;}else b=min(b,d);}
      float l=1.-smoothstep(.03,.17,b-a),bod=.45+1.1*pow(.5+.5*sin(o.y*5.+o.x*3.-t*2.4),6.);
      float s=pow(max(0.,dot(normalize(n),normalize(v))),.6);gl_FragColor=vec4(vec3(1.,.62,.12)*l*bod*s*k*2.6,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
})
const DRIFTAUGAR: P3[][] = [
  ...[1, -1].map((h): P3[] => [[h * 0.3, 4.2, -0.4], [h * 0.29, 3.3, -0.36], [h * 0.2, 2.75, -0.1], [0.06, 2.5, 0.12]]),
  [[0.06, 2.5, 0.12], [0.25, 2.3, 0.35], [0.4, 2.2, 0.5]], [[0.06, 2.5, 0.12], [0.02, 1.9, 0.3], [0.12, 1.3, 0.5]], [[0.06, 2.5, 0.12], [-0.4, 2, 0.35], [-0.85, 1.5, 0.4]], [[0.06, 2.5, 0.12], [0.55, 1.9, 0.3], [0.85, 1.5, 0.3]],
]
const NIDUR: P3[][] = [[SKREYJA[1][8], [0.12, 2.15, 0.42], [0.2, 1.5, 0.62]], [SKREYJA[1][8], [-0.35, 2.1, 0.45], [-0.8, 1.7, 0.5]]]
/** Meltingarvegurinn með tauganetinu, flökkutaug og driftaugum. net, sef og drif eru birta hvers kerfis, 0 til 1. */
export function Thraedir({ net, sef, drif }: { net: number; sef: number; drif: number }) {
  const at = useNet('atlas'), u = useMemo(() => ({ t: { value: 0 }, k: { value: net } }), []) // eslint-disable-line react-hooks/exhaustive-deps
  const m = useMemo(() => netefni(u), [u])
  const pipur = useMemo(() => HLUTAR.map((h) => {
    const n = (h.id === 'dausgorn' || h.id === 'endatharmur' ? h.til - 1 : h.til) - h.fra, p = new Pipa(n, h.fra > 440 ? 36 : 16)
    p.uppfaera((i, ut) => { ut.copy(LEID[h.fra + i]) }, (i, w) => geisli(h.fra + i, w))
    return p.geo
  }), [])
  const magi = useMemo(() => { const s = new Skel({ geisli: UTAN }).geo, q = pipa().clone(); for (const x of [s, q]) { x.scale(ILIKAMA.scale, ILIKAMA.scale, ILIKAMA.scale); x.translate(...ILIKAMA.position) } return [s, q] }, [])
  const g = useMemo(() => ({ sef: [...SKREYJA, ...NIDUR].map((p) => ror(p, 0.026, 90, 10)), drif: DRIFTAUGAR.map((p) => ror(p, 0.026, 60, 10)) }), [])
  useEffect(() => () => { m.dispose(); [...pipur, ...magi].forEach((x) => x.dispose()) }, [m, pipur, magi])
  useFrame((_, dt) => { if (!HR.stopp) u.t.value += Math.min(dt, 0.05) * TAKT; u.k.value += (net - u.k.value) * Math.min(1, dt * 4) })
  return <group>
    <Utlina /><Garnir />
    <Hluti geo={at.velinda} gerd={{ a: '#c97868', b: '#96483f', tid: 9, hryf: 0.014 }} />{magi.map((x, i) => <Hluti key={i} geo={x} gerd={{ a: '#dc8f80', b: '#a85050', tid: 4, hryf: 0.012, gljai: 0.7 }} />)}
    {[...pipur, at.velinda, ...magi].map((x, i) => <mesh key={i} geometry={x} material={m} renderOrder={4} raycast={() => null} />)}
    {g.sef.map((x, i) => <Aed key={i} geo={x} litur="#2f8fd8" ljos="#bfe6ff" puls={0.8 * sef} birta={0.3 + 0.7 * sef} />)}
    {g.drif.map((x, i) => <Aed key={i} geo={x} litur="#e0703c" ljos="#ffd8b8" puls={0.8 * drif} birta={0.3 + 0.7 * drif} />)}
  </group>
}

/* ---------- Veggurinn ---------- */
export type Flaekja = 'my' | 'sub'
/** Hvert lag byrjar í X0 og endar þar sem næsta lag innar kemur í ljós. */
const X0 = -4.6, LOG = [
  { id: 'slim', til: 4.6, a: 0.95, b: 1.34 }, { id: 'bedur', til: 2.3, a: 1.34, b: 1.6 }, { id: 'hring', til: -0.1, a: 1.6, b: 2.05 }, { id: 'lang', til: -2.3, a: 2.05, b: 2.35 }, { id: 'hala', til: -3.6, a: 2.35, b: 2.45 },
] as const
const NET = { my: { a: -2.35, b: -0.2, r: 2.12 }, sub: { a: -0.1, b: 2.2, r: 1.66 } }
/** Punktur á sívalningi: x eftir þarminum, h horn þar sem 0 snýr fram. */
const a3 = (x: number, h: number, r: number): P3 => [x, Math.sin(h) * r, Math.cos(h) * r]

/** Net taugahnoða með þráðum á milli, lagt utan á lag í veggnum. */
function flaekja(f: Flaekja) {
  const { a, b, r } = NET[f], my = f === 'my', nx = my ? 5 : 7, nh = my ? 14 : 15, hlutar: THREE.BufferGeometry[] = [], leidir: [number, number, number, number][] = [], sa = my ? 0 : 500
  const P = Array.from({ length: nx }, (_, i) => Array.from({ length: nh }, (_, j) => [a + ((b - a) * (i + 0.5 + 0.45 * (slembi(sa + i * 31 + j, 1) - 0.5))) / nx, ((j + (i % 2) * 0.5 + 0.45 * (slembi(sa + i * 31 + j, 2) - 0.5)) / nh) * Math.PI * 2] as const))
  const tengja = (p: readonly [number, number], q: readonly [number, number]) => {
    let d = q[1] - p[1]; d -= Math.PI * 2 * Math.round(d / (Math.PI * 2)); leidir.push([p[0], p[1], q[0], p[1] + d])
    hlutar.push(ror([0, 0.33, 0.67, 1].map((u) => a3(p[0] + (q[0] - p[0]) * u, p[1] + d * u + 0.03 * Math.sin(u * Math.PI), r)), my ? 0.04 : 0.026, 10, 8))
  }
  P.forEach((R, i) => R.forEach((p, j) => {
    tengja(p, R[(j + 1) % nh]); if (i + 1 < nx) { const q = P[i + 1]; tengja(p, q[j]); tengja(p, q[(j + (i % 2 ? 1 : nh - 1)) % nh]) }
    const s = new THREE.SphereGeometry(1, 16, 12), A = s.attributes.position, st = (my ? 0.14 : 0.085) * (0.8 + 0.4 * slembi(sa + i * 31 + j, 3))
    for (let k = 0; k < A.count; k++) A.setXYZ(k, ...a3(p[0] + A.getX(k) * st * 1.25, p[1] + (A.getY(k) * st) / r, r + A.getZ(k) * st * 0.55))
    s.computeVertexNormals(); hlutar.push(s)
  }))
  const geo = mergeGeometries(hlutar)!; hlutar.forEach((x) => x.dispose())
  return { geo, grunnur: (geo.attributes.position.array as Float32Array).slice(), leidir, r }
}
/** Samdráttarbylgja sem gengur í átt að endaþarmi: þrenging og smá slökun fyrir framan hana. */
const bylgja = (x: number, t: number, A: number) => { const c = -7 + ((t * 1.25) % 14), d = x - c; return 1 - A * Math.exp(-((d / 0.95) ** 2)) + A * 0.22 * Math.exp(-(((d - 2.1) / 0.9) ** 2)) }

export function Veggur({ v }: { v: Flaekja | null }) {
  const lag = useMemo(() => LOG.map((l) => ({ ...l, n: Math.round((l.til - X0) * 13) })).map((l) => ({ ...l, g: l.id === 'slim' ? new Renna(l.n, 48, Math.PI * 0.34, Math.PI * 1.66) : new Renna(l.n, l.id === 'lang' ? 168 : 72, Math.PI, Math.PI * 3) })), [])
  const net = useMemo(() => ({ my: flaekja('my'), sub: flaekja('sub') }), [])
  const m = [useVef({ a: '#e88f80', b: '#b04a48', tid: 3, hryf: 0.03, gljai: 0.9, tvihlida: true }), useVef({ a: '#e8c8b0', b: '#c08a74', tid: 3, hryf: 0.03, gljai: 0.5, tvihlida: true }), useVef({ a: '#b8434a', b: '#701c26', tid: 5, hryf: 0.04, gljai: 0.4, tvihlida: true }), useVef({ a: '#a83a42', b: '#661822', tid: 5, hryf: 0.04, gljai: 0.4, tvihlida: true }), useVef({ a: '#dc8f80', b: '#a85050', tid: 1.4, hryf: 0.015, gljai: 0.8, tvihlida: true })]
  const e = useMemo(() => ({ my: new THREE.MeshStandardMaterial({ color: '#ffc23c', emissive: '#ff9d1e', roughness: 0.45 }), sub: new THREE.MeshStandardMaterial({ color: '#5fe0c8', emissive: '#1fb8a0', roughness: 0.45 }) }), [])
  const t = useRef(1.5), A = useRef(0.2), b = useRef({ my: 0.4, sub: 0.4 })
  useEffect(() => () => { lag.forEach((l) => l.g.geo.dispose()); net.my.geo.dispose(); net.sub.geo.dispose(); e.my.dispose(); e.sub.dispose() }, [lag, net, e])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = Math.min(1, dt * 3); if (!HR.stopp) t.current += dt * TAKT
    A.current += ((v === 'my' ? 0.34 : v === 'sub' ? 0.05 : 0.2) - A.current) * k
    const w = (x: number) => bylgja(x, t.current, A.current)
    for (const l of lag) {
      const x = (i: number) => X0 + ((l.til - X0) * i) / l.n
      l.g.uppfaera((i, ut) => { ut.set(x(i), 0, 0) }, (i, h) => (l.id === 'slim' ? l.a - 0.3 * Math.abs(Math.sin(x(i) * 3.1)) ** 0.5 + 0.02 * Math.sin(h * 40) : l.a) * w(x(i)), (i, h) => (l.b + (l.id === 'hring' ? 0.05 * Math.abs(Math.sin(x(i) * 7)) ** 0.6 - 0.05 : l.id === 'lang' ? 0.05 * Math.abs(Math.sin(h * 21)) ** 0.6 - 0.05 : 0)) * w(x(i)))
    }
    for (const f of ['my', 'sub'] as const) {
      const p = net[f].geo.attributes.position as THREE.BufferAttribute, P = p.array as Float32Array, G = net[f].grunnur
      for (let i = 0; i < P.length; i += 3) { const s = w(G[i]); P[i + 1] = G[i + 1] * s; P[i + 2] = G[i + 2] * s }
      p.needsUpdate = true; b.current[f] += ((v === f ? 1 : v ? 0.05 : 0.4) - b.current[f]) * k; e[f].emissiveIntensity = b.current[f] * 0.9
    }
  })
  const bod = (f: Flaekja, litur: string) => <Agnir n={60} litur={litur} ljos={1.6} r={f === 'my' ? 0.07 : 0.05} f={(i, _t, o) => {
    if (slembi(i, 6) > b.current[f]) return false
    const T = t.current * 0.8 + slembi(i, 7), L = net[f].leidir, l = L[Math.floor(slembi(i + Math.floor(T) * 61, 8) * L.length)], u = T % 1, x = l[0] + (l[2] - l[0]) * u
    o.position.set(...a3(x, l[1] + (l[3] - l[1]) * u, (net[f].r + 0.06) * bylgja(x, t.current, A.current))); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6))
  }} />
  return <group rotation={[0, -0.32, -0.62]}>
    {lag.map((l, i) => <mesh key={l.id} geometry={l.g.geo} material={m[i]} raycast={() => null} frustumCulled={false} />)}
    {(['my', 'sub'] as const).map((f) => <mesh key={f} geometry={net[f].geo} material={e[f]} raycast={() => null} frustumCulled={false} />)}
    {bod('my', '#fff0b8')}{bod('sub', '#d8fff4')}
    <Agnir n={90} litur="#8fdcff" ljos={0.5} r={0.05} f={(i, _t, o) => {
      if (v !== 'sub' || slembi(i, 1) > b.current.sub) return false
      const u = (t.current * 0.32 + slembi(i, 2)) % 1, h = Math.PI * (0.45 + 1.1 * slembi(i, 3)), x = 2.4 + 2 * slembi(i, 4)
      o.position.set(...a3(x + 0.7 * u * u, h, 0.92 * (1 - 0.85 * u))); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5) * (0.7 + 0.8 * slembi(i, 5)))
    }} />
  </group>
}
/** Staðir fyrir nöfnin, í hnitum veggjarins eftir snúninginn. */
const S = new THREE.Euler(0, -0.32, -0.62)
const vegg = (x: number, h: number, r: number) => new THREE.Vector3(...a3(x, h, r)).applyEuler(S).toArray() as P3
export const VEGGSTADIR = { hala: vegg(-4.1, 0.5, 2.45), lang: vegg(-2.9, 0.7, 2.35), my: vegg(-1.2, 0.9, 2.15), hring: vegg(-0.5, -0.5, 2.05), sub: vegg(1.1, 0.9, 1.7), bedur: vegg(2, -0.6, 1.6), slim: vegg(3.6, 1.35, 1.3) }
