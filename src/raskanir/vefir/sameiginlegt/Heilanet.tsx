/** Sameiginlegar einingar fyrir senur raskana. Sena í vefir/<id>.tsx raðar þeim saman og setur sitt eigið með. */
import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { P3 } from '../../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../../svid/Agnir'
import { slembi } from '../../../svid/Leiksvid'
import { Merki } from '../../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../../sjukdomar/Senur'

export type { P3 }
export const useSima = () => useThree((q) => q.size.width < q.size.height)
export const kurva = (k: P3[], lokad = false) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)), lokad)
/** Skrefið „Hvað breytist“ sendir s = 1 og stig = 1. Þá á að sýna það stig sem einkennin eru mest. */
export const stada = <T,>(S: readonly T[], { s, stig }: { s: number; stig: number }, mest = 2) => S[s === 1 && stig === 1 ? mest : Math.min(stig, S.length - 1)]
/** Efni sem lýsir í eigin lit. */
export const lysa = (c: string, i = 0.15) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.4, clearcoat: 0.5 })
export const gler = (c = '#c79ab8', o = 0.05) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0, transparent: true, opacity: o, roughness: 0.4, clearcoat: 0.5, depthWrite: false })
export const ekki = () => null
/** Mjúkur toppur með miðju í m. */
export const toppur = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))

/** Allt sviðið. Hliðrað til hægri á tölvu svo spjaldið sjáist, minna og ofar á síma. */
export function Svid({ children, y = 0.2, x = 0.85 }: { children: ReactNode; y?: number; x?: number }) {
  const sima = useSima(); return <group position={sima ? [0.05, 0.95, 0] : [x, y, 0]} scale={sima ? 0.52 : 0.94}>{children}</group>
}

const BORKUR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'], STOFN = ['bru', 'midheili', 'maenukylfa']
export interface Leid { k: P3[]; litur: string; magn: number; hradi?: number; n?: number; dreif?: number }
export interface Heilamerki { p: P3; t: string; hlid?: number; f?: string; /** Sést líka á síma. */ sima?: boolean }
/** Svæði sem lýsir. ljos er 0 til 1 og eltir mjúklega. */
function Svaedi({ g, litur, ljos, blik }: { g: THREE.BufferGeometry; litur: string; ljos: number; blik: number }) {
  const e = useMemo(() => lysa(litur, 0.05), [litur]), L = useMjukt(ljos, 1.1)
  useFrame(({ clock }) => { e.emissiveIntensity = 0.04 + L.current * (0.75 + blik * 0.45 * Math.sin(clock.elapsedTime * 5)) }); return <mesh geometry={g} material={e} raycast={ekki} />
}
function Blad({ g, litur, ljos }: { g: THREE.BufferGeometry; litur: string; ljos: number }) {
  const e = useMemo(() => gler(litur, 0.11), [litur]), c = useMemo(() => [new THREE.Color('#c79ab8'), new THREE.Color(litur)], [litur]), L = useMjukt(ljos, 1.1)
  useFrame(() => { e.color.lerpColors(c[0], c[1], Math.min(1, L.current * 2)); e.emissiveIntensity = 0.55 * L.current; e.opacity = 0.055 + 0.13 * L.current }); return <mesh geometry={g} material={e} raycast={ekki} renderOrder={3} />
}
/** Boð sem berast eftir braut. */
export function Braut({ l, i = 0, r = 0.02, rorR = 0.01 }: { l: Leid; i?: number; r?: number; rorR?: number }) {
  const M = useMjukt(l.magn, 0.9), c = useMemo(() => kurva(l.k), [JSON.stringify(l.k)]), g = useMemo(() => new THREE.TubeGeometry(c, 50, rorR, 8), [c]), e = useMemo(() => new THREE.MeshStandardMaterial({ color: new THREE.Color(l.litur).multiplyScalar(0.45), roughness: 0.6 }), [l.litur]), d = l.dreif ?? 0.03, F = useRef(0)
  useFrame((_, dt) => { F.current += Math.min(dt, 0.05) * (l.hradi ?? 0.26) })
  return <>{rorR > 0 && <mesh geometry={g} material={e} raycast={ekki} />}<Agnir n={l.n ?? 46} litur={l.litur} ljos={0.95} r={r} f={(j, _t, o) => { if (slembi(j, 1 + i * 7) > M.current) return false; const u = (slembi(j, 2 + i * 7) + F.current) % 1; c.getPointAt(u, o.position); o.position.x += (slembi(j, 3) - 0.5) * d; o.position.y += (slembi(j, 4) - 0.5) * d; o.position.z += (slembi(j, 5) - 0.5) * d; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} /></>
}
/** Heilinn, gegnsær, með svæðum sem lýsa og brautum á milli. Hnit staða eru þau sömu og í heili.glb. */
export function Heili({ ljos = {}, leidir = [], merki = [], p = [0, 1.65, 0], s = 2.5, snun = [0.05, -1.15, 0], stofn = true, blik = 1, children }: { ljos?: Record<string, [string, number]>; leidir?: Leid[]; merki?: Heilamerki[]; p?: P3; s?: number; snun?: P3; stofn?: boolean; blik?: number; children?: ReactNode }) {
  const h = useNet('heili'), sima = useSima(), g = useMemo(() => gler(), []), sv = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 })
  return <group position={p} rotation={snun} scale={s}><group position={[0, -7.02, 0.05]}>
    {BORKUR.map((k) => ljos[k] ? <Blad key={k} g={h[k]} litur={ljos[k][0]} ljos={ljos[k][1]} /> : <mesh key={k} geometry={h[k]} material={g} raycast={ekki} renderOrder={3} />)}
    {stofn && STOFN.map((k) => !ljos[k] && <mesh key={k} geometry={h[k]} material={sv} raycast={ekki} />)}
    {Object.entries(ljos).map(([k, [c, l]]) => !BORKUR.includes(k) && <Svaedi key={k} g={h[k]} litur={c} ljos={l} blik={blik} />)}
    {leidir.map((l, i) => <Braut key={i} l={l} i={i} />)}
    {merki.map((m, i) => (!sima || m.sima) && <Merki key={i} position={m.p} hlid={sima ? Math.sign(m.hlid ?? 0) * 20 : m.hlid ?? 0} texti={m.t} flokkur={`lina ${m.f ?? 'daufur'}`} />)}
    {children}
  </group></group>
}

/** Lína sem breytir um lögun. f er hæð 0 til 1 í hverjum punkti og u þess er 0 til 1. */
export function Ferill({ f, lit, x = [-4.6, 4.6], y = -3, h = 2, z = 0, r = 0.055, kula, lota = 12, fylling = 0.16, n = 150 }: { f: (u: number) => number; lit: string; x?: [number, number]; y?: number; h?: number; z?: number; r?: number; kula?: string; lota?: number; fylling?: number; n?: number }) {
  const nu = useRef<Float32Array | null>(null), F = useRef(f), k = useRef<THREE.Mesh>(null), T = useRef(0), e = useMemo(() => lysa(kula ?? '#fff4d0', 0.7), [kula]); F.current = f
  if (!nu.current) nu.current = Float32Array.from({ length: n }, (_, i) => f(i / (n - 1)))
  const v = nu.current, X = (i: number) => x[0] + ((x[1] - x[0]) * i) / (n - 1), br = (x[1] - x[0]) / n
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); T.current = (T.current + d / lota) % 1; for (let i = 0; i < n; i++) v[i] += (F.current(i / (n - 1)) - v[i]) * Math.min(1, d * 2.6); if (k.current) { const u = T.current, j = Math.min(n - 1, Math.round(u * (n - 1))); k.current.position.set(X(j), y + v[j] * h, z + 0.12); k.current.scale.setScalar(Math.max(0.001, Math.min(1, u * 25, (1 - u) * 25))) } })
  return <>
    <Agnir n={n * 2} litur={lit} ljos={0.45} f={(i, _t, o) => { const q = i / 2, a = Math.floor(q), b = Math.min(n - 1, a + 1), w = q - a; o.position.set(X(a) + br * w, y + (v[a] + (v[b] - v[a]) * w) * h, z) }}><sphereGeometry args={[r, 12, 10]} /></Agnir>
    {fylling > 0 && <Agnir n={n} litur={lit} ljos={0.2} gegn={fylling} f={(i, _t, o) => { o.position.set(X(i), y + (v[i] * h) / 2, z); o.scale.set(br, Math.max(0.001, v[i] * h), 0.3) }}><boxGeometry args={[1, 1, 1]} /></Agnir>}
    {kula && <mesh ref={k} material={e} raycast={ekki}><sphereGeometry args={[0.16, 28, 20]} /></mesh>}
  </>
}
/** Bein grunnlína undir ferli. */
export const Grunnlina = ({ y = -3, x = [-4.6, 4.6], z = 0, litur = '#6a5a7a' }: { y?: number; x?: [number, number]; z?: number; litur?: string }) => <mesh position={[(x[0] + x[1]) / 2, y, z]} rotation={[0, 0, Math.PI / 2]} raycast={ekki}><capsuleGeometry args={[0.035, x[1] - x[0], 8, 16]} /><meshPhysicalMaterial color={litur} roughness={0.5} clearcoat={0.4} /></mesh>

export interface Stod { t: string; litur: string; m?: number }
/** Vítahringur: kúla fer milli stöðva réttsælis. rof er stöðin þar sem hringurinn rofnar og kúlan fer þá út. */
export function Hringras({ stodvar, lota = 6, rof = null, kraftur = 1, p = [0, -1.75, 0.3], rx = 2.7, ry = 0.95, kula = '#fff0c8', rofmerki }: { stodvar: Stod[]; lota?: number; rof?: number | null; kraftur?: number; p?: P3; rx?: number; ry?: number; kula?: string; rofmerki?: string }) {
  const N = stodvar.length, k = useRef<THREE.Group>(null), T = useRef(0), K = useMjukt(kraftur, 1), R = useRef(rof), st = useRef<(THREE.Mesh | null)[]>([]); if (R.current !== rof) { R.current = rof; T.current = 0 }
  const horn = (i: number) => Math.PI * 0.75 - (i / N) * Math.PI * 2, stad = (a: number): P3 => [rx * Math.cos(a), ry * Math.sin(a), 0.35 * Math.sin(a)]
  const g = useMemo(() => new THREE.TubeGeometry(kurva(Array.from({ length: 48 }, (_, i) => stad((-i / 48) * Math.PI * 2)), true), 180, 0.045, 12, true), [rx, ry]), e = useMemo(() => ({ hr: lysa('#5a4a68', 0.05), ku: lysa(kula, 0.65), st: stodvar.map((q) => lysa(q.litur, 0.15)) }), [JSON.stringify(stodvar.map((q) => q.litur))])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05) / lota; const u = rof === null ? T.current % 1 : (T.current % 1) * ((rof + 0.55) / N), a = horn(u * N), q = k.current, ut = rof === null ? 0 : Math.max(0, (u * N - rof - 0.05) / 0.5)
    if (q) { const [x, y, z] = stad(a); q.position.set(x * (1 + 0.35 * ut), y + 0.9 * ut, z + 0.2); q.scale.setScalar(Math.max(0.001, Math.min(1, T.current * 8) * (1 - ut))) }
    st.current.forEach((m, i) => { if (!m) return; let d = Math.abs(u * N - i); d = Math.min(d, N - d); const l = toppur(d, 0, 0.3) * K.current * (rof !== null && i > rof ? 0 : 1); m.scale.setScalar((rof !== null && i > rof ? 0.65 : 0.85) + 0.35 * l); e.st[i].emissiveIntensity = (rof !== null && i > rof ? 0.02 : 0.12) + 0.75 * l })
  })
  return <group position={p} rotation={[-0.1, 0, 0]}>
    <mesh geometry={g} material={e.hr} raycast={ekki} />
    {stodvar.map((q, i) => { const s = stad(horn(i)); return <group key={i} position={s}><mesh ref={(m) => { st.current[i] = m }} material={e.st[i]} raycast={ekki}><sphereGeometry args={[0.27, 36, 26]} /></mesh><Merki position={[0, s[1] >= 0 ? 0.52 : -0.52, 0]} texti={q.t} flokkur={rof !== null && i > rof ? 'daufur' : ''} /></group> })}
    <group ref={k}><mesh material={e.ku} raycast={ekki}><sphereGeometry args={[0.15, 28, 20]} /></mesh></group>
    {rofmerki && rof !== null && <Merki position={[stad(horn(rof + 0.5))[0] * 1.15, stad(horn(rof + 0.5))[1] + 0.1, 0.4]} texti={rofmerki} flokkur="fremst" />}
  </group>
}

/** Vogarás. halli -1 til 1, jákvæður hallar til hægri. */
export function Vog({ halli, vinstri, haegri, litir, p = [0, -2.1, 0.2], b = 2.3, titra = 0, rot }: { halli: number; vinstri: string; haegri: string; litir: [string, string]; p?: P3; b?: number; titra?: number; /** Merki undir ásnum. */ rot?: string }) {
  const r = useRef<THREE.Group>(null), H = useMjukt(halli, 1.5), V = useMjukt(titra, 1), e = useMemo(() => ({ as: lysa('#d8cfe8', 0.05), f: lysa('#6a5a7a', 0.05), v: lysa(litir[0], 0.2), h: lysa(litir[1], 0.2) }), [litir.join()]), T = useRef(0)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); if (!r.current) return; const t = T.current, q = V.current > 0.02 ? Math.sign(Math.sin(t * 1.9) + 0.6 * Math.sin(t * 3.1)) * V.current : 0; const m = -0.3 * THREE.MathUtils.clamp(H.current + q, -1, 1); r.current.rotation.z += (m - r.current.rotation.z) * 0.09; const l = r.current.rotation.z / 0.3; e.v.emissiveIntensity = 0.12 + 0.6 * Math.max(0, l); e.h.emissiveIntensity = 0.12 + 0.6 * Math.max(0, -l) })
  return <group position={p}>
    <mesh position={[0, -0.42, 0]} material={e.f} raycast={ekki}><coneGeometry args={[0.36, 0.78, 40]} /></mesh>
    <group ref={r}><mesh rotation={[0, 0, Math.PI / 2]} material={e.as} raycast={ekki}><capsuleGeometry args={[0.07, b * 2, 10, 24]} /></mesh>
      {([[-b, e.v, vinstri], [b, e.h, haegri]] as const).map(([x, m, t]) => <group key={t} position={[x, 0.38, 0]}><mesh material={m} raycast={ekki}><sphereGeometry args={[0.36, 40, 28]} /></mesh><Merki position={[0, 0.62, 0]} texti={t} /></group>)}</group>
    {rot && <Merki position={[0, -1.05, 0]} texti={rot} flokkur="daufur" />}
  </group>
}
/** Slétt net úr líkani með eigin efni, til dæmis hjarta eða auga. */
export function Liffaeri({ skra, net, a, b, p = [0, 0, 0], s = 1, snun = [0, 0, 0], f, tid = 3 }: { skra: string; net: string; a: string; b: string; p?: P3; s?: number; snun?: P3; tid?: number; f?: (m: THREE.Group, t: number, e: THREE.MeshPhysicalMaterial, dt: number) => void }) {
  const g = useNet(skra)[net], e = useVef({ a, b, tid, hryf: 0.012, gljai: 0.6 }) as THREE.MeshPhysicalMaterial, r = useRef<THREE.Group>(null), T = useRef(0), c = useMemo(() => { g.computeBoundingBox(); return g.boundingBox!.getCenter(new THREE.Vector3()).negate() }, [g])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); if (r.current) f?.(r.current, T.current, e, Math.min(dt, 0.05)) })
  return <group position={p} rotation={snun} scale={s}><group ref={r}><mesh geometry={g} material={e} position={c} raycast={ekki} /></group></group>
}
/** Hjarta sem slær. pu eru slög á sekúndu í myndinni, ojafn 0 til 1 gerir bilið milli slaga misjafnt. */
export function Hjarta({ p, s = 1.5, pu, merki, ojafn = 0 }: { p: P3; s?: number; pu: number; merki?: string; ojafn?: number }) {
  const P = useMjukt(pu, 0.8), F = useRef(0)
  return <><Liffaeri skra="liffaeri" net="hjarta" a="#d0584e" b="#8a2a2c" p={p} s={s} f={(m, _t, _e, dt) => { F.current += dt * P.current * (1 + ojafn * 1.3 * (slembi(Math.floor(F.current), 11) - 0.42)); const q = F.current % 1; m.scale.setScalar(1 + 0.075 * (toppur(q, 0.12, 0.07) + 0.45 * toppur(q, 0.36, 0.08))) }} />{merki && <Merki position={[p[0], p[1] - 0.6 * s, p[2] + 0.4]} texti={merki} flokkur={pu > 1.5 ? 'fremst' : ''} />}</>
}

/** Hreyfing mannsins, allt í radíönum nema titr. l er fram og aftur, u er út til hliðar. */
export interface Stelling { haegri?: number; vinstri?: number; armarU?: number; armarF?: number; hofud?: number; titr?: number }
/** Manneskja úr folk.glb sem getur hreyft fætur, handleggi og höfuð. stelling fær tímann og er kölluð í hverjum ramma. */
export function Manneskja({ stelling, p = [0, 0, 0], snun = [0, 0, 0], s = 0.16, litur = '#b9a3cf', glod = '#000000', gegn = 1, net = 'mid', hreyfa, children }: { stelling?: (t: number) => Stelling; p?: P3; snun?: P3; s?: number; litur?: string; glod?: string; gegn?: number; net?: 'stor' | 'mid' | 'litil'; hreyfa?: (g: THREE.Group, t: number, dt: number) => void; children?: ReactNode }) {
  const g = useNet('folk')[net], r = useRef<THREE.Group>(null), T = useRef(0), nu = useRef<Required<Stelling>>({ haegri: 0, vinstri: 0, armarU: 0, armarF: 0, hofud: 0, titr: 0 })
  const [e, u] = useMemo(() => {
    const u = { fot: { value: new THREE.Vector2() }, arm: { value: new THREE.Vector2() }, hof: { value: 0 }, tt: { value: new THREE.Vector2() } }, m = new THREE.MeshPhysicalMaterial({ color: litur, emissive: glod, emissiveIntensity: 0.35, roughness: 0.55, clearcoat: 0.35, transparent: gegn < 1, opacity: gegn, depthWrite: gegn >= 1 })
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = `uniform vec2 fot,arm,tt;uniform float hof;\nvec3 snuYZ(vec3 q,vec2 m,float a){vec2 d=q.yz-m;float c=cos(a),s=sin(a);return vec3(q.x,m+vec2(c*d.x-s*d.y,s*d.x+c*d.y));}\nvec3 snuXY(vec3 q,vec2 m,float a){vec2 d=q.xy-m;float c=cos(a),s=sin(a);return vec3(m+vec2(c*d.x-s*d.y,s*d.x+c*d.y),q.z);}\nvec3 beygja(vec3 q,vec3 o){float h=sign(o.x);float mm=1.5+.095*max(0.,3.5-o.y),br=mix(.1,.25,smoothstep(2.,3.5,o.y));float ua=smoothstep(mm-br,mm+br,abs(o.x))*(1.-smoothstep(5.1,5.6,o.y));float fo=(1.-smoothstep(-1.6,-.2,o.y))*(1.-ua);float a=o.x>0.?fot.x:fot.y;q=snuYZ(q,vec2(-.4,0.),a*fo);q=snuXY(q,vec2(h*1.35,4.7),h*arm.x*ua);q=snuYZ(q,vec2(4.7,0.),-arm.y*ua);q=snuYZ(q,vec2(5.4,0.),hof*smoothstep(5.1,5.9,o.y));q.x+=tt.x*sin(tt.y*31.+o.y*2.)*.05;return q;}\n` + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=beygja(position,position);') }
    return [m, u] as const
  }, [litur, glod, gegn])
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current, m = stelling?.(t) ?? {}, n = nu.current, k = Math.min(1, dt * 9); for (const q of Object.keys(n) as (keyof Stelling)[]) n[q] += ((m[q] ?? 0) - n[q]) * k; u.fot.value.set(n.vinstri, n.haegri); u.arm.value.set(n.armarU, n.armarF); u.hof.value = n.hofud; u.tt.value.set(n.titr, t); if (r.current) hreyfa?.(r.current, t, dt) })
  return <group position={p} rotation={snun} scale={s}><group ref={r}><mesh geometry={g} material={e} raycast={ekki} />{children}</group></group>
}
/** Fætur og kviður klippt úr mannslíkamanum, hvor hlið sér. */
export function useFaetur(yMax = -0.3) {
  const g = useNet('likami').hud
  return useMemo(() => [1, -1].map((h) => { const n = g.index ? g.toNonIndexed() : g.clone(), p = n.attributes.position, l: number[] = []; for (let i = 0; i < p.count; i += 3) { const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3; if (x * h > 0 && Math.abs(x) < 1.75 && y < yMax) l.push(i) } const q = new THREE.BufferGeometry(); for (const k of ['position', 'normal']) { const a = n.attributes[k], v = new Float32Array(l.length * 9); l.forEach((i, j) => { for (let c = 0; c < 3; c++) { v[j * 9 + c * 3] = a.getX(i + c); v[j * 9 + c * 3 + 1] = a.getY(i + c); v[j * 9 + c * 3 + 2] = a.getZ(i + c) } }); q.setAttribute(k, new THREE.BufferAttribute(v, 3)) } return q }), [g, yMax])
}
