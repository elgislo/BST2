import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Leid } from '../hormon/Ferd'
import { Eitt, useLikan } from '../liffaerin/Senur'
import { LIFFAERI } from '../liffaerin/gogn'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { TEGUNDIR } from './gogn'
import { L, Passa, ror, useNet, useVef, type P3 } from './grunnur'
import { Gler, SLOD } from './Leidir'

export type Teg = 'frjo' | 'maur' | 'kottur' | 'hneta' | 'stunga' | 'lyf' | 'nikkel'
export const TEG = ['frjo', 'maur', 'kottur', 'hneta', 'stunga', 'lyf', 'nikkel'] as const
export const DALKAR = ['Nef og augu', 'Berkjur', 'Munnur', 'Magi og þarmar', 'Húð', 'Allur líkaminn']

/* ---------- Hvar einkennin koma ---------- */
interface Stadur { p: P3; r: number }
const S: Record<string, Stadur[]> = {
  nef: [{ p: [0, 6.36, 0.75], r: 0.3 }], augu: [{ p: [-0.27, 6.76, 0.7], r: 0.2 }, { p: [0.27, 6.76, 0.7], r: 0.2 }], munnur: [{ p: [0, 6.06, 0.75], r: 0.28 }], berkjur: [{ p: [-0.72, 4.05, 0.2], r: 0.66 }, { p: [0.72, 4.05, 0.2], r: 0.66 }], magi: [{ p: [0.25, 1.5, 0.45], r: 0.78 }],
  hud: [{ p: [-1.95, 3.3, 0.1], r: 0.32 }, { p: [1.62, 4.1, 0.1], r: 0.26 }, { p: [-0.75, 2.6, 0.7], r: 0.26 }, { p: [0.8, 3.1, 0.75], r: 0.22 }, { p: [-1.5, 4.5, 0.1], r: 0.22 }], hond: [{ p: [2.14, 2.86, 0.18], r: 0.36 }],
}
interface Uppl { heitt: string[]; stundum: string[]; allur?: boolean; upptok: P3; leid: P3[][]; merki: { p: P3; h: number; t: string }[]; lif: string[] }
const U: Record<Teg, Uppl> = {
  frjo: { heitt: ['nef', 'augu'], stundum: ['berkjur'], upptok: [1.85, 6.6, 1], leid: SLOD.innondun, lif: ['lungu'], merki: [{ p: [0.3, 6.78, 0.8], h: -70, t: 'Kláði í augum' }, { p: [0, 6.32, 0.9], h: -90, t: 'Hnerri og nefrennsli' }, { p: [-0.72, 4.05, 0.3], h: -80, t: 'Stundum astmi' }] },
  maur: { heitt: ['nef', 'berkjur'], stundum: ['augu'], upptok: [1.85, 6.6, 1], leid: SLOD.innondun, lif: ['lungu'], merki: [{ p: [0, 6.32, 0.9], h: -90, t: 'Stíflað nef' }, { p: [-0.72, 4.05, 0.3], h: -80, t: 'Astmi' }] },
  kottur: { heitt: ['nef', 'augu', 'berkjur'], stundum: ['hud'], upptok: [1.85, 6.6, 1], leid: SLOD.innondun, lif: ['lungu'], merki: [{ p: [0, 6.4, 0.9], h: -90, t: 'Nef og augu' }, { p: [-0.72, 4.05, 0.3], h: -80, t: 'Astmi' }, { p: [-1.95, 3.3, 0.1], h: -40, t: 'Stundum ofsakláði' }] },
  hneta: { heitt: ['munnur', 'magi'], stundum: ['hud', 'berkjur'], allur: true, upptok: [1.8, 6.1, 1.1], leid: SLOD.inntaka, lif: ['magi', 'skeifugorn', 'asgorn', 'dausgorn'], merki: [{ p: [0, 6.02, 0.9], h: -90, t: 'Varir bólgna' }, { p: [0.4, 1.5, 0.6], h: 100, t: 'Uppköst og niðurgangur' }, { p: [-1.95, 3.3, 0.1], h: -40, t: 'Ofsakláði' }, { p: [0.1, 3.6, 0.6], h: 110, t: 'Getur orðið að losti' }] },
  stunga: { heitt: ['hond'], stundum: ['hud'], allur: true, upptok: [2.75, 3.35, 0.65], leid: SLOD.blod.map((p) => p.map(([x, y, z]) => [-x, y, z] as P3)), lif: ['hjarta'], merki: [{ p: [2.2, 2.75, 0.3], h: 40, t: 'Þroti á staðnum' }, { p: [-0.1, 3.6, 0.6], h: -110, t: 'Getur orðið að losti' }] },
  lyf: { heitt: ['hud'], stundum: [], allur: true, upptok: [-2.6, 3.5, 0.6], leid: SLOD.blod, lif: ['hjarta'], merki: [{ p: [1.62, 4.1, 0.1], h: 50, t: 'Ofsakláði' }, { p: [0.1, 3.6, 0.6], h: 110, t: 'Getur orðið að losti' }] },
  nikkel: { heitt: ['hond'], stundum: [], upptok: [2.7, 3.2, 0.6], leid: [[[2.45, 3.05, 0.45], [2.3, 2.95, 0.3], [2.16, 2.88, 0.2]]], lif: [], merki: [{ p: [2.2, 2.75, 0.3], h: 40, t: 'Útbrot undir málminum' }] },
}

/* ---------- Vakarnir sjálfir ---------- */
const Net = ({ g, m, s = 1, r }: { g: THREE.BufferGeometry; m: THREE.Material; s?: number; r?: P3 }) => <mesh geometry={g} material={m} scale={s} rotation={r} raycast={() => null} />
function Frjo() { const g = useNet('ofnaemi'), m = useVef({ a: '#e8c25a', b: '#a87a24', tid: 5, hryf: 0.02, gljai: 0.3 }); return <Net g={g.frjo_birki} m={m} s={0.5} /> }
function Maur() { const g = useNet('ofnaemi'), m = useVef({ a: '#e6d2b4', b: '#a5805a', tid: 4, hryf: 0.02, gljai: 0.6 }); return <Net g={g.rykmaur} m={m} s={0.42} r={[0.5, 0, 0]} /> }
function Hneta() { const g = useNet('ofnaemi'), m = useVef({ a: '#d9a566', b: '#94622e', tid: 5, hryf: 0.03 }); return <Net g={g.hneta} m={m} s={0.5} r={[0, 0, 0.5]} /> }
/** Kattarhár með flösuflögum. */
function Har() {
  const [h, f] = useMemo(() => [mergeGeometries(Array.from({ length: 11 }, (_, i) => { const a = i * 0.57, x = (slembi(i, 901) - 0.5) * 0.5, y = (slembi(i, 902) - 0.5) * 0.5, l = 0.55 + 0.3 * slembi(i, 903); return ror([-1, -0.35, 0.35, 1].map((u) => [x + Math.cos(a) * u * l, y + Math.sin(a) * u * l + 0.2 * Math.sin(u * 2 + i), (slembi(i, 904) - 0.5) * 0.4 + 0.12 * u] as P3), 0.016, 30, 8) })), mergeGeometries(Array.from({ length: 16 }, (_, i) => { const q = new THREE.CylinderGeometry(0.075 + 0.05 * slembi(i, 905), 0.065 + 0.05 * slembi(i, 905), 0.018, 7); q.rotateX(slembi(i, 906) * 3); q.rotateZ(slembi(i, 907) * 3); q.translate((slembi(i, 908) - 0.5) * 1.1, (slembi(i, 909) - 0.5) * 1.1, (slembi(i, 910) - 0.5) * 0.5); return q }))], [])
  return <><mesh geometry={h} raycast={() => null}><meshPhysicalMaterial color="#c98a4c" roughness={0.45} sheen={1} /></mesh><mesh geometry={f} raycast={() => null}><meshPhysicalMaterial color="#f3e6d4" roughness={0.8} flatShading /></mesh></>
}
/** Býfluga á flugi, broddurinn snýr niður að hendinni. */
function Byfluga() {
  const v = useRef<THREE.Group>(null), b = useMemo(() => { const g = new THREE.SphereGeometry(1, 48, 36), p = g.attributes.position, c = new Float32Array(p.count * 3), d = new THREE.Color('#2a1a12'), l = new THREE.Color('#f0a828'), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { const x = p.getX(i); q.copy(d).lerp(l, mjuk(-0.2, 0.2, Math.sin(x * 9.5 + 0.6))); c.set([q.r, q.g, q.b], i * 3); const k = x < 0 ? 1 + 0.35 * x * -x : 1; p.setXYZ(i, x * 0.4, p.getY(i) * 0.2 * k, p.getZ(i) * 0.2 * k) } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); return g }, [])
  const lo = useMemo(() => mergeGeometries([new THREE.SphereGeometry(0.19, 28, 20).translate(0.42, 0.03, 0)]), []), haus = useMemo(() => mergeGeometries([new THREE.SphereGeometry(0.135, 24, 18).translate(0.66, 0, 0), ror([[0.74, 0.08, 0.05], [0.84, 0.2, 0.08], [0.94, 0.2, 0.1]], 0.012, 14, 8), ror([[0.74, 0.08, -0.05], [0.84, 0.2, -0.08], [0.94, 0.2, -0.1]], 0.012, 14, 8), new THREE.ConeGeometry(0.025, 0.2, 12).rotateZ(Math.PI / 2).translate(-0.47, -0.01, 0), ...[0, 1, 2].flatMap((i) => [1, -1].map((s) => ror([[0.32 + i * 0.1, -0.1, s * 0.1], [0.28 + i * 0.12, -0.24, s * 0.24], [0.22 + i * 0.13, -0.38, s * 0.22]], 0.014, 14, 8)))]), [])
  useFrame(({ clock }) => { v.current?.children.forEach((m, i) => { m.rotation.x = (i ? -1 : 1) * (0.5 + 0.55 * Math.sin(clock.elapsedTime * 38)) }) })
  return <group rotation={[0.2, -0.5, 0.75]} scale={0.95}><mesh geometry={b} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.5} clearcoat={0.4} /></mesh><mesh geometry={lo} raycast={() => null}><meshPhysicalMaterial color="#c98a2c" roughness={1} sheen={1} sheenColor="#ffd890" /></mesh><mesh geometry={haus} raycast={() => null}><meshPhysicalMaterial color="#2a1a12" roughness={0.4} clearcoat={0.5} /></mesh>
    <group ref={v} position={[0.4, 0.16, 0]}>{[1, -1].map((s) => <group key={s}><mesh position={[-0.12, 0, s * 0.32]} scale={[0.17, 0.008, 0.34]} raycast={() => null}><sphereGeometry args={[1, 28, 16]} /><meshPhysicalMaterial color="#e8f2ff" transparent opacity={0.4} roughness={0.15} depthWrite={false} /></mesh></group>)}</group></group>
}
function Hylki() { return <group rotation={[0.3, 0, 0.9]}>{[1, -1].map((s) => <mesh key={s} position={[0, s * 0.17, 0]} raycast={() => null}><capsuleGeometry args={[s > 0 ? 0.2 : 0.185, 0.3, 16, 36]} /><meshPhysicalMaterial color={s > 0 ? '#e8463f' : '#f3e6d4'} roughness={0.25} clearcoat={0.9} /></mesh>)}</group> }
function Hringur() { return <mesh rotation={[1.1, 0.3, 0]} raycast={() => null}><torusGeometry args={[0.34, 0.075, 28, 90]} /><meshStandardMaterial color="#d8dce4" metalness={1} roughness={0.22} envMapIntensity={1.7} /></mesh> }
const VAKAR: Record<Teg, () => ReactNode> = { frjo: Frjo, maur: Maur, kottur: Har, hneta: Hneta, stunga: Byfluga, lyf: Hylki, nikkel: Hringur }

const glod = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { s: { value: 0 } }, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float s;varying vec3 n,v;void main(){float f=pow(max(0.,dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(1.,.32,.14)*f*s,1.);}' })
/** Líkaminn með einu ofnæmi: vakinn, leiðin inn og staðirnir þar sem einkennin koma. */
function Einn({ k, merki = true, hlid }: { k: Teg; merki?: boolean; hlid?: 1 | -1 }) {
  const { g } = useLikan(), u = U[k], V = VAKAR[k], t0 = useRef(0), hl = useRef<THREE.Group>(null), le = useMemo(() => u.leid.map((p) => new Leid([u.upptok, ...p], 260)), [u])
  const st = useMemo(() => [...u.heitt.flatMap((x) => S[x].map((q) => ({ ...q, s: 0.95 }))), ...u.stundum.flatMap((x) => S[x].map((q) => ({ ...q, s: 0.4 })))].map((q) => ({ ...q, m: glod() })), [u])
  useFrame(({ clock }, dt) => { t0.current += Math.min(dt, 0.05); const e = clock.elapsedTime; st.forEach((q, i) => { q.m.uniforms.s.value = q.s * mjuk(1 + i * 0.12, 2.2 + i * 0.12, t0.current) * (0.85 + 0.17 * Math.sin(e * 2.6 + i)) }); if (hl.current) { hl.current.position.set(u.upptok[0], u.upptok[1] + 0.06 * Math.sin(e * 1.1), u.upptok[2]); hl.current.rotation.y = k === 'stunga' ? 0.15 * Math.sin(e) : 0.5 * Math.sin(e * 0.5) } })
  return <group><Gler g={g['likami/hud']} litur={u.allur ? '#cf8fa8' : '#a98ac8'} s={0.52} rod={6} /><Gler g={g['aedar/slagaedar']} litur="#ff4a42" s={u.allur ? 0.55 : 0.12} slag={u.allur} rod={4} /><Gler g={g['aedar/blaaedar']} litur="#4a80ff" s={u.allur ? 0.3 : 0.08} rod={4} />
    {LIFFAERI.filter((l) => ['hjarta', 'lungu', 'magi', 'skeifugorn', 'asgorn', 'dausgorn'].includes(l.id)).map((l) => <Eitt key={l.id} l={l} g={g} birta={u.lif.includes(l.id) ? 0.42 : 0.07} valid={u.lif.includes(l.id)} />)}
    {st.map((q, i) => <mesh key={i} position={q.p} material={q.m} renderOrder={8} raycast={() => null}><sphereGeometry args={[q.r, 32, 24]} /></mesh>)}
    <group ref={hl} position={u.upptok}><V /></group>
    <Agnir n={k === 'nikkel' ? 18 : 90} litur={k === 'nikkel' ? '#a8f0c0' : L.vaki} ljos={0.9} r={0.034} f={(i, t, q) => { const x = le[i % le.length], w = (slembi(i, 921) + t * (0.75 + 0.3 * slembi(i, 922)) / x.l) % 1; x.a(w, q.position); q.position.x += (slembi(i, 923) - 0.5) * 0.1; q.position.y += (slembi(i, 924) - 0.5) * 0.1; q.position.z += (slembi(i, 925) - 0.5) * 0.1; q.scale.setScalar(Math.min(1, w * 14, (1 - w) * 10)) }} />
    {/* Hlið við hlið vísa merkin um lost út til hliðanna svo þau rekist ekki saman */}
    {merki && u.merki.map((m) => <Merki key={m.t} position={m.p} hlid={hlid && m.t.endsWith('losti') ? hlid * Math.abs(m.h) : m.h} texti={m.t} flokkur="lina fremst" />)}
  </group>
}
export function Tegundin({ a, b }: { a: Teg; b: Teg | null }) {
  const mjo = useThree((s) => s.size.width < 760)
  if (!b) return <group position={[0, mjo ? -0.55 : 0, 0]} scale={mjo ? 0.86 : 1}><Einn key={a} k={a} /></group>
  return <Passa b={12.4} d={20} y={0.9}>{([a, b] as const).map((k, i) => <group key={`${i}${k}`} position={[i ? 3.1 : -3.1, 0, 0]}><Einn k={k} merki={!mjo} hlid={i ? undefined : -1} /><Merki position={[0, 8, 0]} texti={TEGUNDIR[k].n} flokkur="fremst" /></group>)}</Passa>
}

/* ---------- Taflan ---------- */
/** Hvar einkennin koma í hverju ofnæmi. Hægt er að smella á röð. */
export function Einkennatafla({ valin, onVelja }: { valin: Teg[]; onVelja: (k: Teg) => void }) {
  return <div className="einkennatafla"><table><thead><tr><td />{DALKAR.map((d) => <th key={d} scope="col">{d}</th>)}</tr></thead>
    <tbody>{TEG.map((k) => <tr key={k} className={valin.includes(k) ? 'valin' : ''} onClick={() => onVelja(k)}><th scope="row"><button type="button" aria-pressed={valin.includes(k)} onClick={(e) => { e.stopPropagation(); onVelja(k) }}>{TEGUNDIR[k].n}</button></th>{TEGUNDIR[k].hvar.map((v, i) => <td key={i}>{v > 0 && <i className={v > 1 ? 'helst' : 'stundum'}><span>{v > 1 ? 'Helst' : 'Stundum'}</span></i>}</td>)}</tr>)}</tbody></table>
    <p><i className="helst" /> Helst hér <i className="stundum" /> Stundum <H b="Ja 602, 619–625, 631–633" /></p></div>
}
const RADIR: [string, 'vaki' | 'inn' | 'svar' | 'timi' | 'verst'][] = [['Vakinn', 'vaki'], ['Fer inn um', 'inn'], ['Hvað svarar', 'svar'], ['Hvenær', 'timi'], ['Versta útkoma', 'verst']]
export function Tvotafla({ a, b }: { a: Teg; b: Teg }) {
  return <Mal sem="div" className="tvotafluhylki"><table className="partafla tvotafla"><thead><tr><th /><th scope="col">{TEGUNDIR[a].n}</th><th scope="col">{TEGUNDIR[b].n}</th></tr></thead><tbody>{RADIR.map(([n, r]) => <tr key={r}><th scope="row">{n}</th><td>{TEGUNDIR[a][r]}</td><td>{TEGUNDIR[b][r]}</td></tr>)}</tbody></table></Mal>
}
