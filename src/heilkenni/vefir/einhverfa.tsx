import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Leikeigindi, Senueigindi } from '../gerd'

const useSima = () => useThree((q) => q.size.width < q.size.height)
const FJOLUR = '#b98cf0', GRAENN = '#5fd0b8', GULUR = '#ffd84a', BLAR = '#6fc4f0'
/** Fólk í einni teikningu. f fær hæð líkamans í hlut og setur manneskjuna með fæturna í y = 0. */
function Folk({ n, k = 0.075, f, lita }: { n: number; k?: number; f: (i: number, t: number, o: THREE.Object3D) => number | void; lita: (i: number, c: THREE.Color) => void }) {
  const g = useNet('folk')
  return <Agnir n={n} litur="#fff" lita={lita} f={(i, t, o) => { const s = f(i, t, o) ?? 1; if (s <= 0.01) return false; o.scale.setScalar(k * s); o.position.y += 8.4 * k * s }}><primitive object={g.mid} attach="geometry" /></Agnir>
}
function Golf({ r, y = 0 }: { r: number; y?: number }) { return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y - 0.03, 0]} raycast={() => null}><circleGeometry args={[r, 72]} /><shaderMaterial transparent depthWrite={false} vertexShader="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" fragmentShader="varying vec2 u;void main(){gl_FragColor=vec4(.2,.12,.26,.8*smoothstep(.5,.2,length(u-.5)));}" /></mesh> }

/* ---------- Ólíkt fólk ---------- */
const THAETTIR = ['Hljóð', 'Ljós', 'Snerting', 'Tal', 'Breytingar', 'Áhugamál'], DAEMI = [[0.2, 0.3, 0.35, 0.3, 0.95, 1], [1, 0.4, 0.9, 1, 0.6, 0.5], [0.35, 0.95, 0.3, 0.2, 0.45, 0.7]]
const TLITIR = [BLAR, GULUR, '#7fe0b0', '#ff9ac0', '#ff9a4a', FJOLUR]
/** Ein manneskja í miðju og sex súlur í kring. Hver manneskja á sitt mynstur. Dæmin eru tilbúin. */
export function Skifa({ v }: Senueigindi) {
  const sima = useSima(), H = useRef(DAEMI[v].map(() => 0.02)), sulur = useRef<(THREE.Mesh | null)[]>([]), toppar = useRef<(THREE.Group | null)[]>([]), litur = useMemo(() => [GRAENN, '#ffb84a', FJOLUR].map((c) => new THREE.Color(c)), [])
  useFrame((_, dt) => { THAETTIR.forEach((_x, i) => { H.current[i] += (DAEMI[v][i] - H.current[i]) * Math.min(1, dt * 2.6); const m = sulur.current[i], h = 0.1 + 2.6 * H.current[i]; if (m) { m.scale.y = h; m.position.y = h / 2 } const g = toppar.current[i]; if (g) g.position.y = h + 0.32 }) })
  return <group position={sima ? [0.1, 0.35, 0] : [1, -1.35, 0]} scale={sima ? 0.44 : 0.86} rotation={[0.42, 0, 0]}><group>
    <Golf r={5.5} />
    <mesh position={[0, -0.02, 0]} raycast={() => null}><cylinderGeometry args={[3.1, 3.2, 0.14, 96]} /><meshPhysicalMaterial color="#33233f" roughness={0.5} clearcoat={0.5} /></mesh>
    <group position={[0, 0.05, 0]}><Folk n={1} k={0.12} f={(_i, t, o) => { o.rotation.y = 0.35 * Math.sin(t * 0.6) }} lita={(_i, c) => { c.lerp(litur[v], 1) }} /></group>
    {THAETTIR.map((n, i) => { const a = (i / 6) * Math.PI * 2 + Math.PI / 6, x = Math.sin(a) * 2.45, z = Math.cos(a) * 2.45; return <group key={n} position={[x, 0.05, z]}>
      <mesh ref={(m) => { sulur.current[i] = m }} raycast={() => null}><cylinderGeometry args={[0.36, 0.36, 1, 40]} /><meshPhysicalMaterial color={TLITIR[i]} emissive={TLITIR[i]} emissiveIntensity={0.12} roughness={0.35} clearcoat={0.6} /></mesh>
      <group ref={(m) => { toppar.current[i] = m }}><Merki position={[0, 0, 0]} texti={n} flokkur="daufur" /></group></group> })}
  </group></group>
}

/* ---------- Skynjunin ---------- */
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)), false, 'centripetal')
/** Ljós, hljóð og snerting. ut er leiðin að líkamanum og inn er leiðin áfram upp í heilabörk. */
const LEIDIR = [
  { c: GULUR, ut: [[2.6, 6.95, 3], [1.2, 6.8, 1.9], [0.22, 6.67, 0.78]], inn: [[0.22, 6.67, 0.6], [0.14, 6.98, 0.1], [0.12, 7.02, -0.25], [0.1, 7.05, -0.75]], h: 'hnakkablad' },
  { c: BLAR, ut: [[-3, 6.95, 0.8], [-1.8, 6.8, 0.4], [-0.68, 6.75, 0]], inn: [[-0.6, 6.75, 0], [-0.3, 6.72, -0.12], [-0.12, 7, -0.1], [-0.5, 7.05, 0]], h: 'gagnaugablad' },
  { c: '#7fe0b0', ut: [[2.6, 5.9, 1], [1.9, 5.5, 0.6], [1.25, 5.1, 0.2]], inn: [[1.1, 5, 0], [0.1, 5.3, -0.25], [0.03, 6.4, -0.2], [0.12, 7.05, -0.1], [0.35, 7.6, -0.2]], h: 'skynborkur' },
] as { c: string; ut: P3[]; inn: P3[]; h: string }[]
/** v: 0 algengust, 1 ofsvörun, 2 vansvörun. l: [ljós, hljóð, snerting], 1 þegar búið er að deyfa áreitið. */
export function Skynjun({ v, l }: Senueigindi) {
  const sima = useSima(), h = useNet('heili'), b = useNet('likami'), G = useMjukt([0.42, 1, 0.12][v], 1.6), S = [useMjukt(l[0] ? 0.2 : 1, 2), useMjukt(l[1] ? 0.2 : 1, 2), useMjukt(l[2] ? 0.2 : 1, 2)]
  const L = useMemo(() => LEIDIR.map((q) => ({ ut: kurva(q.ut), inn: kurva(q.inn) })), [])
  const e = useMemo(() => { const gl = (c: string, o: number) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0, transparent: true, opacity: o, roughness: 0.45, clearcoat: 0.4, depthWrite: false }); return { gler: gl('#c79ab8', 0.1), sv: LEIDIR.map((q) => gl(q.c, 0.16)) } }, [])
  const hud = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 n,v;varying float y;void main(){y=position.y;vec4 e=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}', fragmentShader: 'varying vec3 n,v;varying float y;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(.62,.46,.8)*(.35+f),(.1+.75*f)*smoothstep(3.6,4.8,y));}' }), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; e.sv.forEach((m, i) => { const a = G.current * S[i].current; m.emissiveIntensity = 1.1 * a * (0.8 + 0.2 * Math.sin(t * (3 + i) + i)); m.opacity = 0.14 + 0.4 * a }) })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.1, 0]} scale={sima ? 0.92 : 1.9} rotation={[0, -0.3, 0]}><group position={[0, -6.55, 0]}>
    <mesh geometry={b.hud} material={hud} raycast={() => null} renderOrder={6} />
    {['ennisblad', 'hreyfiborkur', 'hvirfilblad', 'litliheili', 'midheili', 'bru', 'maenukylfa'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={4} />)}
    {LEIDIR.map((q, i) => <mesh key={q.h} geometry={h[q.h]} material={e.sv[i]} raycast={() => null} renderOrder={4} />)}
    {LEIDIR.map((q, j) => <group key={j}>
      {/* Utan líkamans er áreitið eins hjá öllum */}
      <Agnir n={26} litur={q.c} ljos={0.8} r={0.045} f={(i, t, o) => { if (slembi(i, 1 + j) > S[j].current) return false; const u = (i / 26 + t * 0.2) % 1; L[j].ut.getPointAt(u, o.position); const d = 0.28 * (1 - u); o.position.x += (slembi(i, 4) - 0.5) * d; o.position.y += (slembi(i, 5) - 0.5) * d * 2; o.position.z += (slembi(i, 6) - 0.5) * d; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 12)) }} />
      {/* Innan líkamans ræður svörunin stærðinni */}
      <Agnir n={20} litur={q.c} ljos={1} r={0.05} f={(i, t, o) => { if (slembi(i, 7 + j) > S[j].current) return false; const u = (i / 20 + t * 0.2) % 1; L[j].inn.getPointAt(u, o.position); o.scale.setScalar((0.25 + 1.35 * G.current) * Math.min(1, u * 9, (1 - u) * 9)) }} />
    </group>)}
    <Merki position={[1.6, 7.4, 1.9]} texti="Ljós" flokkur="daufur" /><Merki position={[-1.95, 7.15, 0.4]} texti="Hljóð" flokkur="daufur" /><Merki position={[2.2, 6.05, 0.8]} texti="Snerting" flokkur="daufur" />
    <Merki position={[0, 8.12, 0]} texti={['Hluti er dempaður', 'Allt nær sterkt í gegn', 'Lítið nær í gegn'][v]} flokkur="fremst" />
  </group></group>
}
const HNAPPAR = [['Dempa ljósið', 'Kveikja ljósið'], ['Lækka hljóðið', 'Hækka hljóðið'], ['Mýkri föt', 'Hrjúf föt']]
/** Lesandinn breytir umhverfinu en ekki manneskjunni. */
export function Umhverfi({ l, setjaL }: Leikeigindi) {
  const s = [0, 1, 2].map((i) => l[i] ?? 0), n = s.reduce((a, b) => a + b, 0)
  return <><p className="meginmal" aria-live="polite">{n === 0 ? 'Breyttu umhverfinu og sjáðu hvað gerist í heilanum.' : n < 3 ? 'Minna berst inn. Manneskjan er sú sama, umhverfið breyttist.' : 'Nú er rólegt. Fyrirsjáanlegt umhverfi og hvíld skipta líka máli.'}</p>
    <div className="takkar">{HNAPPAR.map((h, i) => <button key={i} type="button" aria-pressed={!!s[i]} onClick={() => setjaL(s.map((x, j) => (j === i ? 1 - x : x)))}>{h[s[i]]}</button>)}</div></>
}

/* ---------- Sagan sem gengur á milli ---------- */
const RADIR = [{ n: 'Einhverfir saman', e: () => true }, { n: 'Aðrir saman', e: () => false }, { n: 'Blandaður hópur', e: (i: number) => i % 2 === 0 }], ATR = 14
/** Hlutfall atriða sem eftir er hjá manneskju nr. i. Tilbúið, en röð hópanna er úr rannsóknunum. */
const eftir = (rod: number, i: number, v: number) => Math.exp(-i * (rod === 2 && v === 0 ? 0.24 : 0.1))
export function Kedja({ v }: Senueigindi) {
  const sima = useSima(), T = useRef(0), sidast = useRef(v), lE = useMemo(() => new THREE.Color(FJOLUR), []), lA = useMemo(() => new THREE.Color(GRAENN), []), X = (i: number) => (i - 3.5) * 1.02
  useFrame((_, dt) => { if (sidast.current !== v) { sidast.current = v; T.current = 0 } T.current += Math.min(dt, 0.05) })
  const stada = () => Math.min(7, ((T.current * 0.75) % 9.5))
  return <group position={sima ? [0.15, 0.75, 0] : [1.05, 0, 0]} scale={sima ? 0.42 : 0.92} rotation={[0.12, 0, 0]}>
    {RADIR.map((q, r) => <group key={r} position={[0, 1.25 - r * 2, -r * -0.35]}>
      <Folk n={8} k={0.068} f={(i, t, o) => { const u = stada(); o.position.set(X(i), 0, 0); const nu = Math.max(0, 1 - Math.abs(u - i) * 1.4); o.position.y = 0.05 * nu * Math.abs(Math.sin(t * 7)); o.rotation.y = 0.5 * Math.max(0, 1 - Math.abs(u - i - 0.5) * 2) - 0.5 * Math.max(0, 1 - Math.abs(u - i + 0.5) * 2) }} lita={(i, c) => { c.copy(q.e(i) ? lE : lA) }} />
      <Agnir n={ATR} litur={GULUR} ljos={0.7} r={0.075} f={(i, t, o) => { const u = stada(), a = Math.floor(u), w = u - a, m = THREE.MathUtils.smoothstep(w, 0.45, 1), e0 = eftir(r, a, v) * ATR, e1 = eftir(r, Math.min(7, a + 1), v) * ATR; const x = X(a) + (X(Math.min(7, a + 1)) - X(a)) * m, g = i * 2.4, R = 0.1 + 0.055 * Math.sqrt(i) * 1.4; o.position.set(x + Math.cos(g + t) * R, 1.42 + 0.22 * Math.sin(m * Math.PI) + Math.sin(g + t) * R * 0.75, 0.25)
        if (i >= e0) return false; if (i >= e1) { o.position.y -= m * m * 1.3; o.scale.setScalar(1 - m) } }} />
      <Merki position={[-3.55, 1.72, 0]} texti={q.n} flokkur="daufur" />
    </group>)}
  </group>
}

/* ---------- Hóparnir fjórir ---------- */
const HLUT = [37, 34, 19, 10], HLIT = ['#7fe0b0', '#ffb84a', BLAR, '#e07ad0'].map((c) => new THREE.Color(c)), GRATT = new THREE.Color('#5d5066'), MID: P3[] = [[-2.35, 0, 1.4], [2.3, 0, 1.45], [-1.9, 0, -2.1], [2.05, 0, -2.1]]
const FOLKID = HLUT.flatMap((n, h) => Array.from({ length: n }, (_, i) => { const r = 0.32 * Math.sqrt(i + 0.4), a = i * 2.399963; return { h, x: MID[h][0] + Math.cos(a) * r * 1.02, z: MID[h][2] + Math.sin(a) * r * 0.9 } }))
export function Hopar({ v }: Senueigindi) {
  const sima = useSima(), K = [useMjukt(v === 0 ? 1 : 0, 3), useMjukt(v === 1 ? 1 : 0, 3), useMjukt(v === 2 ? 1 : 0, 3), useMjukt(v === 3 ? 1 : 0, 3)], T = useRef(0)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  return <group position={sima ? [0.1, 0.75, 0] : [0.85, -0.9, 0]} scale={sima ? 0.45 : 0.84} rotation={[0.42, 0, 0]}>
    <Golf r={6.5} />
    <Folk n={100} k={0.062} f={(i, t, o) => { const q = FOLKID[i], s = THREE.MathUtils.smoothstep(T.current, 0.3 + 0.8 * slembi(i, 1), 1.6 + 0.8 * slembi(i, 1)), x0 = (slembi(i, 2) - 0.5) * 7, z0 = (slembi(i, 3) - 0.5) * 5; o.position.set(x0 + (q.x - x0) * s, 0.35 * K[q.h].current + 0.03 * Math.sin(t * 2 + i), z0 + (q.z - z0) * s); o.rotation.y = (slembi(i, 4) - 0.5) * 0.7 }} lita={(i, c) => { const q = FOLKID[i]; c.copy(GRATT).lerp(HLIT[q.h], 0.3 + 0.7 * K[q.h].current) }} />
    <Merki key={v} position={[MID[v][0], 1.95, MID[v][2]]} texti={['Félagslíf og hegðun', 'Minni áskoranir', 'Seinni þroski', 'Áhrif á flest'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Stuðningur ---------- */
const HJALP = Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.39; return new THREE.Vector3(Math.sin(a) * 2.5, 0, Math.cos(a) * 1.9) }), ROD8 = [0, 4, 2, 6, 1, 5, 3, 7]
/** Manneskja í miðju og stuðningur í kring. v: 0 mikill, 1 lítill, 2 breytilegur, 3 þjálfun barns. */
export function Studningur({ v }: Senueigindi) {
  const sima = useSima(), T = useRef(0), N = useRef(0), S = useRef(new Float32Array(8)), barn = useMjukt(v === 3 ? 0.62 : 1, 2.5), einn = useMemo(() => new THREE.Color(FJOLUR), []), hinir = useMemo(() => new THREE.Color('#ffb84a'), [])
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05); T.current += dt; N.current = [8, 1, 4 + 3.9 * Math.sin(T.current * 0.7), 2][v]; for (let i = 0; i < 8; i++) S.current[i] += ((ROD8.indexOf(i) < Math.round(N.current) ? 1 : 0) - S.current[i]) * Math.min(1, dt * 4) })
  return <group position={sima ? [0.1, 0.65, 0] : [1.05, -1.4, 0]} scale={sima ? 0.52 : 1.05} rotation={[0.35, 0, 0]}>
    <Golf r={5.2} />
    <Folk n={1} k={0.13} f={(_i, t, o) => { o.rotation.y = 0.25 * Math.sin(t * 0.7); return barn.current }} lita={(_i, c) => { c.copy(einn) }} />
    <Folk n={8} k={0.105} f={(i, t, o) => { const s = S.current[i], p = HJALP[i], d = 1 + 0.35 * (1 - s); o.position.set(p.x * d, 0.02 * Math.sin(t * 2 + i), p.z * d); o.rotation.y = Math.atan2(-p.x, -p.z); return s }} lita={(_i, c) => { c.copy(hinir) }} />
    <Agnir n={96} litur="#ffd08a" ljos={0.7} r={0.045} f={(i, t, o) => { const j = i % 8, u = (Math.floor(i / 8) / 12 + t * 0.22) % 1; if (S.current[j] < 0.3) return false; const p = HJALP[j]; o.position.set(p.x * (1 - u * 0.9), 1.15 + 0.35 * Math.sin(u * Math.PI), p.z * (1 - u * 0.9)); o.scale.setScalar(S.current[j] * Math.min(1, u * 7, (1 - u) * 7)) }} />
    <Merki position={[0, 2.55, 0]} texti={['Margir hjálpast að', 'Stuðningur við og við', 'Þörfin breytist', 'Leikur með fullorðnum'][v]} flokkur="fremst" />
  </group>
}
