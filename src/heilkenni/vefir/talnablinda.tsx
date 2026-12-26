/** Talnablinda: talnaskyn, samanburður á hópum, heilinn, talnalínan, að telja eða muna og stuðningur. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import type { Leikeigindi, Senueigindi } from '../gerd'
import { Svid, ekki, lysa, useSima, type P3 } from '../../raskanir/vefir/sameiginlegt/Heilanet'
import { Barn } from '../../raskanir/vefir/sameiginlegt/Barn'
import { useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Malheili, Stafur } from './sameiginlegt/mal'
import { HAR, HUD, Tiu } from './sameiginlegt/hopur'

const MAGN = '#6fdcc0', ATH = '#ffb45a', MINNI = '#c9a8ff', TAKN = '#7fb8ff', BLEIKT = '#ff8fb0'
const VIPS: P3 = [0.3, 7.52, -0.52], HIPS: P3 = [-0.3, 7.52, -0.52]

/* ---------- Kúlur sem færast milli staða ---------- */
interface Kula { p: P3; s?: number }
/** Kúlur sem renna á nýja staði. Þær sem vantar stað hverfa. */
function Kulur({ k, n, litur, r = 0.2, ljos = 0.25, syna, hradi = 5 }: { k: Kula[]; n: number; litur: string; r?: number; ljos?: number; syna?: () => number; hradi?: number }) {
  const S = useRef<Float32Array | null>(null)
  if (!S.current) S.current = Float32Array.from({ length: n * 4 }, (_, i) => { const q = k[i >> 2]; return i % 4 === 3 ? 0 : q ? q.p[i % 4] : 0 })
  const v = S.current, dt = useRef(0)
  useFrame((_, d) => { dt.current = Math.min(1, Math.min(d, 0.05) * hradi) })
  return <Agnir n={n} litur={litur} ljos={ljos} f={(i, t, o) => {
    const q = k[i], a = dt.current; if (q) for (let j = 0; j < 3; j++) v[i * 4 + j] += (q.p[j] - v[i * 4 + j]) * a
    const m = q ? (q.s ?? 1) * (syna?.() ?? 1) : 0; v[i * 4 + 3] += (m - v[i * 4 + 3]) * a
    if (v[i * 4 + 3] < 0.01) return false
    o.position.set(v[i * 4], v[i * 4 + 1] + 0.03 * Math.sin(t * 1.4 + i), v[i * 4 + 2]); o.scale.setScalar(v[i * 4 + 3])
  }}><sphereGeometry args={[r, 32, 24]} /></Agnir>
}
/** n kúlur á dreif innan ferhyrnings án þess að þær snertist. */
function dreift(n: number, b: number, h: number, fra: number, bil = 0.52): P3[] {
  const u: P3[] = []; for (let i = 0; u.length < n && i < 4000; i++) { const x = (slembi(i, fra) - 0.5) * b, y = (slembi(i, fra + 1) - 0.5) * h; if (u.every((q) => Math.hypot(q[0] - x, q[1] - y) > bil)) u.push([x, y, (slembi(i, fra + 2) - 0.5) * 0.5]) } return u
}

/* ---------- Talnaskyn ---------- */
const FAIR: P3[] = [[-0.95, -0.35, 0], [0.15, 0.75, 0.1], [0.95, -0.5, 0]], MARGIR = dreift(13, 4, 3, 41, 0.62), SJO: P3[] = Array.from({ length: 7 }, (_, i) => [(i - 3) * 0.62, -1.25, 0])
/** v = 0: þrír hlutir. 1: margir hlutir. 2: tölustafur og magn. */
export function Skynjun({ v }: Senueigindi) {
  const k = [FAIR, MARGIR, SJO][v]
  return <Svid y={0.3}>
    <Kulur n={13} litur={MAGN} r={0.25} k={k.map((p) => ({ p, s: v === 0 ? 1.35 : 1 }))} hradi={3.5} />
    <Stafur s="7" ljomi={TAKN} f={(t) => ({ y: 0.75, s: v === 2 ? 1.9 : 0.001, l: v === 2 ? 0.35 + 0.2 * Math.sin(t * 2) : 0 })} />
    <Merki key={v} position={[0, [1.75, 2.1, -2][v], 0]} texti={['Þrír, séð strax', 'Hvað eru þetta margir?', 'Táknið og magnið'][v]} flokkur="fremst" />
  </Svid>
}

/* ---------- Hvor er fleiri? ---------- */
const PAR: [number, number][] = [[8, 16], [12, 8], [9, 14], [15, 13]], SYNT = 1.6
const HOPAR = PAR.map(([a, b], i) => [dreift(a, 2.7, 3, 60 + i * 9), dreift(b, 2.7, 3, 90 + i * 9)])
const rod = (n: number): P3[] => Array.from({ length: n }, (_, i) => [((i % 5) - 2) * 0.5, 1.1 - Math.floor(i / 5) * 0.55, 0])
/** l = [þraut, svar, hve oft sýnt] þar sem svar er -1 á meðan beðið er. */
export function Fleiri({ l }: Senueigindi) {
  const n = l[0] ?? 0, svar = l[1] ?? -1, T = useTimi(`${n}/${l[2] ?? 0}`), sima = useSima()
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#3a2c48', roughness: 0.55, clearcoat: 0.4 }), [])
  const lok = useRef<(THREE.Group | null)[]>([]), syna = () => (svar >= 0 || T.current < SYNT ? 1 : 0)
  useFrame((_, dt) => lok.current.forEach((g) => { if (g) { const m = syna() ? 0.001 : 1; g.scale.y += (m - g.scale.y) * Math.min(1, dt * 9); g.visible = g.scale.y > 0.02 } }))
  return <Svid y={0.3}><group scale={sima ? 0.72 : 1}>{[0, 1].map((h) => <group key={h} position={[h ? 1.75 : -1.75, 0, 0]}>
    <Kulur n={16} litur={h ? ATH : MAGN} r={0.2} hradi={7} syna={syna} k={(svar >= 0 ? rod(PAR[n][h]) : HOPAR[n][h]).map((p, i) => ({ p, s: svar >= 0 ? 1 : 0.7 + 0.5 * slembi(i, 7 + h) }))} />
    <group ref={(g) => { lok.current[h] = g }} position={[0, 0, 0.5]}><RoundedBox args={[3, 3.4, 0.2]} radius={0.09} smoothness={4} material={e} raycast={ekki} /></group>
    <Merki position={[0, sima ? -2.3 : -2.05, 0]} texti={svar >= 0 ? `${PAR[n][h]}` : h ? 'Hægri' : 'Vinstri'} flokkur={svar >= 0 && PAR[n][h] > PAR[n][1 - h] ? 'fremst' : ''} />
  </group>)}</group></Svid>
}
export function Fleirileikur({ l, setjaL }: Leikeigindi) {
  const n = l[0] ?? 0, svar = l[1] ?? -1, k = l[2] ?? 0, rett = PAR[n][0] > PAR[n][1] ? 0 : 1
  return <><p className="meginmal" aria-live="polite">{svar < 0 ? 'Hvorum megin eru fleiri kúlur?' : <><b className={svar === rett ? 'rett' : 'rangt'}>{svar === rett ? 'Rétt.' : 'Ekki í þetta sinn.'}</b> {PAR[n][0]} á móti {PAR[n][1]}.</>}</p>
    <div className="takkar" key={`${n}/${svar < 0}`}>{svar < 0 ? <><button type="button" onClick={() => setjaL([n, 0, k])}>Vinstri</button><button type="button" onClick={() => setjaL([n, 1, k])}>Hægri</button><button type="button" onClick={() => setjaL([n, -1, k + 1])}>Sýna aftur</button></> : <button type="button" className="adal" onClick={() => setjaL([(n + 1) % PAR.length, -1, k])}>{n + 1 < PAR.length ? 'Líkari hópar' : 'Byrja aftur'}</button>}</div></>
}

/* ---------- Heilinn ---------- */
const FRUMUR: P3[] = [[0.32, 6.86, 0.12], [0.36, 6.82, -0.06], [0.3, 6.9, 0.26], [-0.32, 6.86, 0.12], [-0.36, 6.82, -0.06], [-0.3, 6.9, 0.26]]
/** v = 0: aðrir. 1: með talnablindu. 2: tölufrumur. */
export function Heilinn({ v }: Senueigindi) {
  return <Svid y={0.1}><Malheili p={[0, 0.3, 0]} s={2.8} snun={v === 2 ? [0.1, -0.75, 0] : [0.42, -2.65, 0]} stadir={{}} ljos={{ ennisblad: [ATH, v === 1 ? 0.75 : v === 0 ? 0.25 : 0], dreki: [MINNI, v === 2 ? 0.45 : 0] }}
    auka={[{ p: VIPS, litur: MAGN, ljos: v === 2 ? 0.05 : v ? 0.55 : 0.75, r: 0.08 }, { p: HIPS, litur: MAGN, ljos: v === 0 ? 0.75 : v === 1 ? 0.1 : 0.05, r: 0.08 }, ...FRUMUR.map((p, i) => ({ p, litur: i % 2 ? TAKN : MAGN, ljos: v === 2 ? 1 : 0, r: 0.045 }))]}
    merki={v === 2 ? [{ p: FRUMUR[0], t: 'Stakar tölufrumur', hlid: 110, f: 'fremst', sima: true }] : v === 1 ? [{ p: HIPS, t: 'Frávik oftast hér', hlid: 110, f: 'fremst', sima: true }, { p: [0.2, 7.3, 0.8], t: 'Meiri virkni', hlid: -100 }] : [{ p: HIPS, t: 'Intraparietal sulcus', hlid: 110, f: 'fremst', sima: true }]} /></Svid>
}

/* ---------- Talnalínan ---------- */
const TOLUR = [0, 20, 40, 60, 80, 100], BR = 5.6
const jafnt = (n: number) => n / 100, thjappad = (n: number) => Math.log(1 + n * 0.14) / Math.log(15), SKEKKJA = [0, 0.05, -0.085, -0.045, 0.03, 0]
/** v = 0: þjöppuð lína. 1: jafnt bil. 2: þjöppuð og ónákvæm. */
export function Talnalina({ v }: Senueigindi) {
  const X = (n: number, i: number) => ((v === 1 ? jafnt(n) : thjappad(n)) + (v === 2 ? SKEKKJA[i] : 0) - 0.5) * BR
  const e = useMemo(() => ({ s: lysa('#5a4a68', 0.05) }), []), sima = useSima()
  return <Svid y={0.4} x={1.05}><group scale={sima ? 0.74 : 1}>
    <mesh position={[0, -0.75, 0]} rotation={[0, 0, Math.PI / 2]} material={e.s} raycast={ekki}><capsuleGeometry args={[0.07, BR + 0.5, 10, 24]} /></mesh>
    {TOLUR.map((n, i) => <Stafur key={n} s={String(n)} b={n === 100 ? 1.5 : n ? 1.15 : 0.9} ljomi={n === 40 ? ATH : TAKN} f={(t) => ({ x: X(n, i) + (v === 2 && n && n < 100 ? 0.07 * Math.sin(t * 1.3 + i * 2) : 0), y: i % 2 ? 0.95 : 0.05, s: 0.92, l: n === 40 ? 0.6 : 0.08 })} />)}
    <Kulur n={11} litur={MAGN} r={0.115} hradi={6} k={Array.from({ length: 11 }, (_, j) => ({ p: [((v === 1 ? jafnt(j * 10) : thjappad(j * 10)) - 0.5) * BR, -0.75, 0.05] as P3 }))} />
    <Merki key={v} position={[0, -1.5, 0]} texti={['Háu tölurnar þjappast saman', 'Jafnt bil', 'Þjappað og ónákvæmt'][v]} flokkur="fremst" />
  </group></Svid>
}

/* ---------- Að telja eða muna ---------- */
const LOTA = 7.5
/** v = 0: talið upp í átta. 1: svarið kemur úr minni. */
export function TeljaMuna({ v }: Senueigindi) {
  const T = useTimi(v), sima = useSima(), nu = () => (T.current % LOTA) / 0.62, svar = () => (v ? T.current % LOTA > 0.9 : nu() > 8.4)
  const e = useMemo(() => [lysa(MAGN, 0.1), lysa(ATH, 0.1)], []), kul = useRef<(THREE.Mesh | null)[]>([])
  useFrame(() => kul.current.forEach((m, i) => { if (!m) return; const a = v ? 0 : nu() > i ? 1 : 0, topp = !v && Math.floor(nu()) === i ? 0.3 : 0; m.position.y += (-2.45 + topp - m.position.y) * 0.25; const s = v ? 0.001 : 0.75 + 0.35 * a; m.scale.setScalar(m.scale.x + (s - m.scale.x) * 0.2) }))
  return <Svid y={0.3}>
    <Malheili p={[0, 1.15, 0]} s={2.15} snun={[0.05, -1.05, 0]} stadir={{}} ljos={{ ennisblad: [ATH, v ? 0.12 : 0.9], hvirfilblad: [MAGN, v ? 0.12 : 0.8], dreki: [MINNI, v ? 1 : 0.1] }}
      merki={v ? [{ p: [0.34, 6.85, 0], t: 'Drekinn', hlid: 100, f: 'fremst', sima: true }] : [{ p: [0.3, 7.25, 0.7], t: 'Ennisblað', hlid: -90, f: 'fremst', sima: true }, { p: [0.35, 7.6, -0.45], t: 'Hvirfilblað', hlid: 90 }]} />
    {['5', '+', '3', '='].map((s, i) => <Stafur key={s} s={s} ljomi={TAKN} f={() => ({ x: (i - 2) * 0.82, y: -1.3, l: 0.1 })} />)}
    <Stafur s="8" ljomi={BLEIKT} f={() => ({ x: 1.64, y: -1.3, s: svar() ? 1.12 : 0.001, l: svar() ? 0.6 : 0 })} />
    {Array.from({ length: 8 }, (_, i) => <mesh key={i} ref={(m) => { kul.current[i] = m }} position={[(i - 3.5) * 0.5 + (i > 4 ? 0.15 : 0), -2.45, 0]} material={e[i > 4 ? 1 : 0]} raycast={ekki}><sphereGeometry args={[0.17, 32, 24]} /></mesh>)}
    {!sima && v === 1 && <Merki position={[0, -2.35, 0]} texti="Svarið kemur strax" flokkur="daufur" />}
  </Svid>
}

/* ---------- Hve margir ---------- */
/** Átján börn, eitt í lit. */
const Bekkur = () => <Svid y={0.35}>{Array.from({ length: 18 }, (_, i) => { const r = Math.floor(i / 6), k = i % 6; return <Barn key={i} s={1.35} p={[(k - 2.5) * 1.02 + (r % 2 ? 0.28 : -0.12), 0.75 - r * 1.75, r * 0.7 - 0.7]} snun={[0, (slembi(i, 3) - 0.5) * 0.7, 0]} bolur={i === 8 ? MAGN : '#5a6a88'} buxur={i % 2 ? '#3a4a68' : '#4a4058'} har={HAR[(i * 3) % 5]} hud={HUD[(i * 2) % 5]} stelling={(t) => ({ hofud: 0.06 * Math.sin(t * 1.3 + i), armarF: 0.16 * Math.sin(t * 1.1 + i * 2), armarU: 0.05 })} /> })}</Svid>
export const Hopur = ({ v }: Senueigindi) => v === 0 ? <Bekkur /> : <Tiu merkt={v === 1 ? [0, 3, 4, 6, 7] : [1, 4, 5, 8]} litur={MAGN} vaxin={v} />

/* ---------- Stuðningur ---------- */
const REITUR: P3[] = Array.from({ length: 10 }, (_, i) => [((i % 5) - 2) * 0.72, i < 5 ? 0.36 : -0.36, 0])
function Tiurammi() {
  const T = useTimi(0), e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#4a3c5a', roughness: 0.5, clearcoat: 0.4 }), [])
  const n = () => Math.min(8, Math.max(0, Math.floor((T.current % 8) / 0.55)))
  const g = useRef<(THREE.Mesh | null)[]>([]), m = useMemo(() => [lysa(MAGN, 0.3), lysa(ATH, 0.3)], [])
  useFrame(() => g.current.forEach((q, i) => { if (!q) return; const inni = i < n(), [x, y] = REITUR[i]; q.position.x += ((inni ? x : (i - 3.5) * 0.6) - q.position.x) * 0.1; q.position.y += ((inni ? y + 0.2 : -2) - q.position.y) * 0.1; q.position.z += ((inni ? 0.22 : 0) - q.position.z) * 0.1 }))
  return <Svid y={0.4}>
    <group position={[0, 0.2, 0]}>{REITUR.map((p, i) => <RoundedBox key={i} position={p} args={[0.66, 0.66, 0.14]} radius={0.06} smoothness={4} material={e} raycast={ekki} />)}</group>
    {Array.from({ length: 8 }, (_, i) => <mesh key={i} ref={(q) => { g.current[i] = q }} position={[(i - 3.5) * 0.6, -2, 0]} material={m[i > 4 ? 1 : 0]} raycast={ekki}><sphereGeometry args={[0.23, 36, 26]} /></mesh>)}
    <Stafur s="8" ljomi={TAKN} f={() => ({ y: 1.75, s: n() >= 8 ? 1.3 : 0.001, l: 0.5 })} />
    <Merki position={[0, -1.15, 0]} texti="Fimm og þrír eru átta" flokkur="fremst" />
  </Svid>
}
function Spil() {
  const T = useTimi(0), sima = useSima(), e = useMemo(() => Array.from({ length: 10 }, (_, i) => new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#33506a').lerp(new THREE.Color(MAGN), i / 11), roughness: 0.45, clearcoat: 0.5 })), []), p = useRef<THREE.Group>(null), b = useMemo(() => lysa(BLEIKT, 0.25), [])
  const S = (i: number): P3 => [(i - 4.5) * 0.66, -0.55 + i * 0.13, 0]
  useFrame(() => { const u = Math.min(9, ((T.current % 9) / 0.75)), i = Math.floor(u), f = Math.min(1, (u - i) * 1.6), a = S(i), c = S(Math.min(9, i + 1)); p.current?.position.set(a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f + 0.17 + 0.5 * Math.sin(Math.PI * f) * (i < 9 ? 1 : 0), 0.1) })
  return <Svid y={0.3} x={1}><group rotation={[0.35, 0, 0]} scale={sima ? 0.78 : 1}>
    {e.map((m, i) => <group key={i} position={S(i)}><RoundedBox args={[0.61, 0.24, 1]} radius={0.06} smoothness={4} material={m} raycast={ekki} /><group position={[0, -0.02, 0.62]} scale={0.62}><Stafur s={String(i + 1)} b={i === 9 ? 1.2 : 1} ljomi={TAKN} f={() => ({ l: 0.1, y: -0.35 })} /></group></group>)}
    <group ref={p}><mesh material={b} position={[0, 0.13, 0]} raycast={ekki}><coneGeometry args={[0.17, 0.42, 32]} /></mesh><mesh material={b} position={[0, 0.4, 0]} raycast={ekki}><sphereGeometry args={[0.13, 32, 24]} /></mesh></group>
  </group><Merki position={[0, 1.7, 0]} texti="Hærri tala er lengra í burtu" flokkur="fremst" /></Svid>
}
/** v = 0: grunnurinn. 1: heilinn eftir kennslu. 2: spil á talnalínu. */
export function Studningur({ v }: Senueigindi) {
  if (v === 0) return <Tiurammi />
  if (v === 2) return <Spil />
  return <Svid y={0.1}><Malheili p={[0, 0.3, 0]} s={2.8} snun={[0.42, -2.65, 0]} stadir={{}} ljos={{ ennisblad: [ATH, 0.25] }} auka={[{ p: VIPS, litur: MAGN, ljos: 0.75, r: 0.08 }, { p: HIPS, litur: MAGN, ljos: 0.75, r: 0.08 }]} merki={[{ p: HIPS, t: 'Eftir kennslu', hlid: 110, f: 'fremst', sima: true }]} /></Svid>
}
