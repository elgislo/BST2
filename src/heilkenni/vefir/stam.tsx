/** Stam: taktur talsins, tímasetning í heilanum, gangur með aldri, það sem sést ekki og stuðningur. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Senueigindi } from '../gerd'
import { Grunnlina, Svid, ekki, lysa, useSima, type P3 } from '../../raskanir/vefir/sameiginlegt/Heilanet'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Fullordin, Tiu } from './sameiginlegt/hopur'
import { Hljod, Hljodbylgja, MALSTADIR as M, Malheili, Stafur } from './sameiginlegt/mal'

const TAL = '#5fd0b8', STAM = '#ff9a5a', BOD = '#8fa4ff', EYRA = '#ffd84a'

/* ---------- Hvernig stam hljómar ---------- */
/** Atburðir á tímalínu: [byrjun, endir, flís]. Flís 3 er stakt s og flís 4 er orðið sól. */
type Atburdur = [number, number, number]
const BYRJUN: Atburdur[] = [[0.4, 0.8, 0], [1, 1.35, 1], [1.45, 1.8, 2]]
const LINUR: Atburdur[][] = [
  [...BYRJUN, [2.1, 2.8, 4]],
  [...BYRJUN, [2.1, 2.3, 3], [2.55, 2.75, 3], [3, 3.2, 3], [3.45, 4.15, 4]],
  [...BYRJUN, [2.1, 3.6, 3], [3.6, 4.3, 4]],
  [...BYRJUN, [3.8, 4.5, 4]],
]
const LOTA = 6, FLIS: [string, number, number][] = [['ÉG', 1.5, -3.1], ['HEI', 1.9, -1.75], ['TI', 1.3, -0.5], ['S', 1, 0.85], ['SÓL', 2.1, 2.4]], NS = 110
/** v = 0: rennur. 1: endurtekning. 2: lenging. 3: stopp. */
export function Taktur({ v }: Senueigindi) {
  const T = useRef(0), S = useRef(v), L = LINUR[v], bil = useRef<THREE.Group>(null), e = useMemo(() => lysa(STAM, 0.4), []); if (S.current !== v) { S.current = v; T.current = 0 }
  const nu = () => T.current % LOTA, bida = () => v === 3 && nu() > 2.1 && nu() < 3.8
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); if (bil.current) { const k = bida() ? 1 : 0, s = bil.current.scale.x; bil.current.scale.setScalar(Math.max(0.001, s + (k - s) * 0.14)) } })
  const haed = (t: number) => { const q = L.find(([a, b]) => t >= a && t <= b); if (!q) return 0.03; const [a, b, n] = q, u = Math.min(1, (t - a) * 9, (b - t) * 9); return u * (n === 3 ? 0.3 + 0.16 * slembi(Math.round(t * 30), 4) : 0.45 + 0.55 * slembi(Math.round(t * 30), 5)) }
  return <Svid y={0.35}>
    {FLIS.map(([s, b, x], i) => <Stafur key={s} s={s} b={b} ljomi={i === 3 ? STAM : TAL} f={() => { const t = nu(), a = L.some(([p, q, n]) => n === i && t >= p && t <= q), synt = i !== 3 || v === 1 || v === 2, skjalf = bida() && i === 4 ? 0.035 * Math.sin(t * 45) : 0; return { x: x + skjalf, y: 1.15 + (a ? 0.16 : 0), l: a ? 0.8 : 0, s: synt ? (i === 3 ? (a ? 1.1 : 0.8) : 1) : 0.001 } }} />)}
    <group position={[0.85, 1.15, 0]}><group ref={bil}>{[-0.18, 0.18].map((x) => <mesh key={x} position={[x, 0, 0]} material={e} raycast={ekki}><capsuleGeometry args={[0.09, 0.5, 8, 18]} /></mesh>)}</group></group>
    <Grunnlina y={-1.2} x={[-4, 4]} />
    <Agnir n={NS} litur="#fff" ljos={0.35} lita={(i, c) => { const t = (i / NS) * LOTA, q = L.find(([a, b]) => t >= a && t <= b); c.set(q?.[2] === 3 ? STAM : TAL) }} f={(i, _t, o) => { const t = (i / NS) * LOTA; if (t > nu()) return false; o.position.set(-4 + (i / NS) * 8, -1.2, 0); o.scale.set(1, 0.06 + haed(t) * 1.7, 1) }}><boxGeometry args={[0.045, 1, 0.12]} /></Agnir>
    <Merki position={[0, -2.45, 0]} texti="Hljóðið í tímaröð" flokkur="daufur" />
    {v === 3 && <Merki position={[0.85, 2.05, 0]} texti="Ekkert hljóð kemur" flokkur="fremst" />}
  </Svid>
}

/* ---------- Tímasetningin í heilanum ---------- */
const RAK: P3 = [0.21, 7.12, 0.13], STUKA: P3 = [0.1, 7.05, -0.13], UPPHOF = [[0.5, 1.2, 1.9], [0.5, 2.5, 3.2], [0.5, 1.2, 1.9]], ORD: [string, number, number][] = [['SÓ', 1.5, -1.5], ['LIN', 1.8, -0.15], ['SKÍN', 2.3, 1.45]]
/** v = 0: talið rennur. 1: startmerkið kemur seint. 2: taktur að utan hjálpar. */
export function Taktgjafi({ v }: Senueigindi) {
  const T = useRef(0), S = useRef(v), sima = useSima(); if (S.current !== v) { S.current = v; T.current = 0 } useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  const nu = () => T.current % 4.4, U = UPPHOF[v], puls = (i: number) => { const d = nu() - U[i]; return d > -0.35 && d < 0.1 ? 1 : 0 }
  return <Svid y={0.3}>
    <Malheili ljos={{ djupkjarnar: [BOD, v === 1 ? 0.25 : 0.75], stuka: ['#c9a8ff', 0.3] }} stadir={{ broca: ['#7fe0a0', 0.8], munnur: ['#ff8fb0', v === 1 ? 0.4 : 0.9], heyrn: [EYRA, v === 2 ? 1 : 0.1] }}
      leidir={[{ k: [M.broca, [0.36, 7.1, 0.32], RAK], litur: '#7fe0a0', magn: 0.6 }, { k: [RAK, STUKA, [0.3, 7.22, -0.08], M.munnur], litur: BOD, magn: v === 1 ? 0.16 : 0.75 }, { k: [M.heyrn, [0.6, 7.2, 0.02], M.munnur], litur: EYRA, magn: v === 2 ? 0.8 : 0 }]}
      merki={[{ p: RAK, t: 'Djúpkjarnar', hlid: -170, f: v === 1 ? 'fremst' : 'daufur', sima: v !== 2 }, { p: M.munnur, t: 'Hreyfibörkur', hlid: 170 }, ...(v === 2 ? [{ p: M.heyrn, t: 'Heyrnarbörkur', hlid: 150, f: 'fremst', sima: true }] : [])]} />
    <group position={[-0.1, -2.15, 0.6]}>
      {ORD.map(([s, b, x], i) => <Stafur key={s} s={s} b={b} ljomi={TAL} f={() => { const d = nu() - U[i], a = d > 0 && d < 0.55; return { x, y: a ? 0.12 : 0, l: a ? 0.85 : 0 } }} />)}
      {ORD.map(([s, , x], i) => <Hljod key={s} litur={v === 2 ? EYRA : BOD} r={0.13} f={() => ({ x, y: 0.72, s: 0.6 + 0.8 * puls(i), l: puls(i) })} />)}
      <Merki position={[sima ? 0 : -2.5, sima ? 1.15 : 0.72, 0]} hlid={0} texti={v === 1 ? 'Merkið kemur seint' : v === 2 ? 'Takturinn gefur merki' : 'Merki um að byrja'} flokkur={v === 1 ? 'fremst' : 'daufur'} />
    </group>
  </Svid>
}

/* ---------- Tíu börn sem byrja að stama ---------- */
const STAMA = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 5, 7, 8], [2, 7]]
export const Aldur = ({ v }: Senueigindi) => <Tiu merkt={STAMA[v]} litur={STAM} vaxin={v} />

/* ---------- Það sem sést ekki ---------- */
function jaki() {
  const g = new THREE.IcosahedronGeometry(1, 5), p = g.attributes.position, q = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); const n = 0.11 * Math.sin(q.x * 5.1 + q.y * 3.7) + 0.09 * Math.sin(q.z * 6.3 - q.y * 4.2 + 1) + 0.06 * Math.sin(q.x * 9 + q.z * 8); const k = q.y > 0 ? 1 : 1.25; q.multiplyScalar(1 + n); p.setXYZ(i, q.x * 1.75 * k, q.y > 0 ? q.y * 1.35 : q.y * 2.5, q.z * 1.2 * k) }
  const h = g.toNonIndexed(); h.computeVertexNormals(); return h
}
/** v = 0: það sem heyrist, ofan vatns. v = 1: það sem heyrist ekki. */
export function Jakinn({ v }: Senueigindi) {
  const g = useMemo(jaki, []), r = useRef<THREE.Group>(null), L = useMjukt(v, 1.6), sima = useSima()
  const e = useMemo(() => new THREE.ShaderMaterial({ uniforms: { v: { value: 0 } }, vertexShader: 'varying vec3 n,q;varying vec3 s;void main(){q=position;n=normalize(normalMatrix*normal);vec4 e=modelViewMatrix*vec4(position,1.);s=normalize(-e.xyz);gl_Position=projectionMatrix*e;}', fragmentShader: `uniform float v;varying vec3 n,q,s;void main(){vec3 k=normalize(n);float d=.35+.65*max(0.,dot(k,normalize(vec3(-.4,.8,.6)))),f=pow(1.-max(0.,dot(k,normalize(s))),2.);float o=smoothstep(-.06,.06,q.y);vec3 a=mix(vec3(.16,.3,.42),vec3(.78,.88,.92),o);float l=mix(o,1.-o,v);vec3 g=mix(vec3(.37,.82,.72),vec3(1.,.6,.35),v);gl_FragColor=vec4(a*d*(.32+.42*l)+g*l*(.1+.35*f),1.);#include <colorspace_fragment>
}`.replace(';#include', ';\n#include') }), [])
  useFrame(({ clock }) => { e.uniforms.v.value = L.current; if (r.current) { r.current.position.y = 0.55 + 0.06 * Math.sin(clock.elapsedTime * 0.9); r.current.rotation.z = 0.025 * Math.sin(clock.elapsedTime * 0.7) } })
  const m: [P3, string, number][] = v ? [[[1.2, -0.75, 0.9], 'Að finna stamið koma', 70], [[1.1, -1.5, 0.8], 'Að skipta um orð', 90], [[0.7, -2.2, 0.6], 'Kvíði við að tala', 110]] : [[[0.9, 1.15, 0.5], 'Endurtekning', 70], [[1.2, 0.72, 0.6], 'Lenging', 90], [[1.4, 0.28, 0.6], 'Stopp', 110]]
  return <Svid y={0.3}><group rotation={[0.13, 0, 0]}><group ref={r}><mesh geometry={g} material={e} raycast={ekki} />{m.map(([p, t, h]) => <Merki key={t} position={p} texti={t} hlid={sima ? 12 : h} flokkur={sima ? '' : 'lina'} />)}</group>
    <mesh position={[0, 0.55, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={ekki} renderOrder={4}><circleGeometry args={[3.7, 72]} /><meshPhysicalMaterial color="#3f8fb8" emissive="#1c4a68" emissiveIntensity={0.25} transparent opacity={0.3} roughness={0.15} side={THREE.DoubleSide} depthWrite={false} /></mesh></group></Svid>
}

/* ---------- Stuðningur ---------- */
const STEYPT = [[3, 'Með þjálfun', TAL], [8, 'Án þjálfunar', '#8f9ab0']] as const
/** v = 0: hlutfall atkvæða með stami. 1: talþjálfun. 2: segja frá stami. 3: hópur. */
export function Studningur({ v }: Senueigindi) {
  if (v === 0) return <Svid y={0.3}>{STEYPT.map(([n, t], k) => <group key={t} position={[0, k ? -1.2 : 1.2, 0]}>
    <Agnir n={200} litur="#fff" r={0.085} ljos={0.3} lita={(i, c) => { let a = false; for (let j = 0; j < n; j++) if (Math.floor(((j + 0.3 + 0.4 * slembi(j, 7 + k)) / n) * 200) === i) a = true; c.set(a ? STAM : '#5a7a88') }} f={(i, tt, o) => { o.position.set(((i % 25) - 12) * 0.25, (3.5 - Math.floor(i / 25)) * 0.21, 0); o.scale.setScalar(0.94 + 0.06 * Math.sin(tt * 2 + i * 0.4)) }} />
    <Merki position={[0, 1.02, 0]} texti={t} flokkur={k ? 'daufur' : 'fremst'} /></group>)}</Svid>
  if (v === 3) return <Svid y={0.1}>{Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.26; return <Fullordin key={i} i={i} p={[Math.sin(a) * 2.7, -1.5 - Math.cos(a) * 0.65, Math.cos(a) * 1.7]} y={a + Math.PI + (Math.cos(a) > 0 ? (Math.sin(a) > 0 ? 0.5 : -0.5) : 0)} bolur={['#5fd0b8', '#ff9a5a', '#8fa4ff', '#d86a8a', '#e0b84a', '#6aa0c8'][i]} /> })}</Svid>
  return <Svid y={0.1}><Fullordin i={1} p={[-1.7, -2.1, 0.2]} y={1.1} bolur={STAM} /><Fullordin i={3} p={[1.7, -2.1, 0.2]} y={-1.1} bolur="#6a7ab8" />
    <Hljodbylgja litur={STAM} p={[-1.05, 0.62, 0.45]} lengd={1.7} r={0.24} /><Merki position={[-1.7, 1.75, 0.2]} texti={v === 1 ? 'Æfir mýkri byrjun' : 'Ég stama'} flokkur="fremst" />{v === 1 && <Merki position={[1.7, 1.75, 0.2]} texti="Talmeinafræðingur" flokkur="daufur" />}</Svid>
}
