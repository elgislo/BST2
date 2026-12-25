/** Lesröskun: leið orðsins um heilann, hljóð í orðum, lestrarhraði, lestrarnetið og stuðningur. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Leikeigindi, Senueigindi } from '../gerd'
import { Svid, ekki, lysa, useSima } from '../../raskanir/vefir/sameiginlegt/Heilanet'
import { useMjukt } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import { Hljod, Hljodbylgja, MALBRAUTIR as B, MALSTADIR as M, Malheili, Stafur } from './sameiginlegt/mal'

const SJON = '#7fb8ff', HLJOD = '#ffb45a', TAL = '#7fe0a0', MUNNUR = '#ff8fb0', LITIR = ['#ffb45a', '#ff8fb0', '#7fe0a0', '#7fb8ff', '#c9a8ff']

/* ---------- Leið orðsins ---------- */
/** Lítil sól, merking orðsins. */
function Sol({ syna }: { syna: number }) {
  const g = useRef<THREE.Group>(null), L = useMjukt(syna, 2.5), e = useMemo(() => lysa('#ffc83a', 0.45), [])
  useFrame(({ clock }) => { if (g.current) { g.current.scale.setScalar(Math.max(0.001, L.current)); g.current.rotation.z = clock.elapsedTime * 0.35 } })
  return <group ref={g}><mesh material={e} raycast={ekki}><sphereGeometry args={[0.3, 40, 28]} /></mesh>{Array.from({ length: 10 }, (_, i) => <group key={i} rotation={[0, 0, (i * Math.PI) / 5]}><mesh position={[0, 0.46, 0]} material={e} raycast={ekki}><capsuleGeometry args={[0.03, 0.14, 6, 12]} /></mesh></group>)}</group>
}
/** v = 0: stafirnir sjást. 1: hljóð og merking. 2: orðið mótað. 3: orðið sagt. */
export function Lesleid({ v }: Senueigindi) {
  const sima = useSima(), nu = (i: number) => (v === i ? 0.75 : v > i ? 0.14 : 0)
  return <Svid y={0.3}>
    <Malheili stadir={{ sjon: [SJON, v === 0 ? 1 : 0.2], ordmynd: [SJON, v === 0 ? 1 : v === 1 ? 0.7 : 0.2], angular: [HLJOD, v === 1 ? 0.9 : 0.15], wernicke: [HLJOD, v === 1 || v === 2 ? 1 : 0.15], broca: [TAL, v === 2 || v === 3 ? 1 : 0.1], munnur: [MUNNUR, v === 3 ? 1 : 0.05] }}
      leidir={[{ k: B.sjon, litur: SJON, magn: nu(0) }, { k: B.hljod, litur: HLJOD, magn: nu(1) }, { k: B.angular, litur: HLJOD, magn: nu(1) * 0.7 }, { k: B.boginn, litur: TAL, magn: nu(2) }, { k: B.munnur, litur: MUNNUR, magn: nu(3) }]}
      merki={([[{ p: M.sjon, t: 'Sjónbörkur', hlid: 60, sima: true }, { p: M.ordmynd, t: 'Þekkir orðmyndir', hlid: 90, f: 'fremst' }], [{ p: M.angular, t: 'Angular gyrus', hlid: 90, sima: true }, { p: M.wernicke, t: 'Wernicke-svæði', hlid: 130, f: 'fremst' }], [{ p: M.wernicke, t: 'Wernicke-svæði', hlid: 130 }, { p: M.broca, t: 'Broca-svæði', hlid: -90, f: 'fremst', sima: true }], [{ p: M.broca, t: 'Broca-svæði', hlid: -90 }, { p: M.munnur, t: 'Hreyfibörkur', hlid: -110, f: 'fremst', sima: true }]] as const)[v].map((m) => ({ ...m, p: [...m.p] as [number, number, number] }))} />
    <group position={[-0.1, -2.05, 0.6]}>
      {['S', 'Ó', 'L'].map((s, i) => <Stafur key={s} s={s} ljomi={SJON} f={(t) => ({ x: (i - 1) * (v >= 2 ? 0.78 : 0.95), l: v === 0 ? Math.max(0, Math.sin(t * 3 - i * 1.1)) * 0.6 : 0.04, y: v === 0 ? 0.08 * Math.max(0, Math.sin(t * 3 - i * 1.1)) : 0 })} />)}
      {[0, 1, 2].map((i) => <Hljod key={i} litur={LITIR[i]} r={0.15} f={(t) => ({ x: (i - 1) * (v >= 2 ? 0.78 : 0.95), y: v >= 1 ? -0.68 : -0.2, s: v >= 1 ? 1 : 0.001, l: v === 1 ? Math.max(0, Math.sin(t * 3 - i * 1.1)) : 0.25 })} />)}
      <group position={[-2, 0, 0]}><Sol syna={v >= 1 ? 1 : 0} /></group>
      <Hljodbylgja litur={MUNNUR} p={[1.45, 0, 0]} magn={v === 3 ? 1 : 0} lengd={sima ? 1.2 : 1.7} />
    </group>
  </Svid>
}

/* ---------- Hljóðin í orðunum ---------- */
interface Thraut { o: string; ur: number; rett: number; kostir: string[] }
const THRAUTIR: Thraut[] = [{ o: 'SLÓÐ', ur: 0, rett: 1, kostir: ['sóð', 'lóð', 'sló'] }, { o: 'GLAS', ur: 1, rett: 0, kostir: ['gas', 'las', 'gal'] }, { o: 'BRÚN', ur: 3, rett: 2, kostir: ['rún', 'bún', 'brú'] }]
/** l = [þraut, svar] þar sem svar er -1 á meðan beðið er. */
export function Hljodin({ l }: Senueigindi) {
  const n = l[0] ?? 0, svarad = (l[1] ?? -1) >= 0, q = THRAUTIR[n], N = q.o.length, sima = useSima()
  const x = (i: number) => { if (!svarad) return (i - (N - 1) / 2) * 1.2; const j = i > q.ur ? i - 1 : i; return (j - (N - 2) / 2) * 1.05 }
  return <Svid y={sima ? 0 : 0.5}><group key={n}>
    {[...q.o].map((s, i) => { const burt = svarad && i === q.ur; return <group key={i}>
      <Stafur s={s} ljomi={LITIR[i]} f={(t) => ({ x: x(i), y: burt ? 2.6 : 0.75, z: burt ? -0.5 : 0, s: burt ? 0.55 : 1.15, rz: burt ? 0.35 : 0, l: 0.35 * Math.max(0, Math.sin(t * 2.2 - i * 0.9)) })} />
      <Hljod litur={LITIR[i]} r={0.3} f={(t) => { const a = Math.max(0, Math.sin(t * 2.2 - i * 0.9)); return { x: x(i), y: burt ? 1.95 : -0.75 + 0.14 * a, z: burt ? -0.5 : 0, s: burt ? 0.55 : 1 + 0.12 * a, l: 0.15 + 0.6 * a } }} />
    </group> })}
    <Merki position={[(-(N - 1) / 2) * 1.2 - (sima ? 0 : 0.7), sima ? 1.85 : 0.75, 0]} hlid={sima ? 0 : -30} texti="Stafir" flokkur="daufur" /><Merki position={[(-(N - 1) / 2) * 1.2 - (sima ? 0 : 0.7), sima ? -1.5 : -0.75, 0]} hlid={sima ? 0 : -30} texti="Hljóð" flokkur="daufur" />
  </group></Svid>
}
export function Hljodaleikur({ l, setjaL }: Leikeigindi) {
  const n = l[0] ?? 0, svar = l[1] ?? -1, q = THRAUTIR[n], ord = q.o.toLowerCase()
  return <><p className="meginmal" aria-live="polite">{svar < 0 ? <>Segðu <b>{ord}</b> og taktu hljóðið <b>{ord[q.ur]}</b> burt. Hvað verður eftir?</> : <><b className={svar === q.rett ? 'rett' : 'rangt'}>{svar === q.rett ? 'Rétt.' : 'Ekki alveg.'}</b> Eftir verður <b>{q.kostir[q.rett]}</b>.</>}</p>
    <div className="takkar">{svar < 0 ? q.kostir.map((k, i) => <button key={k} type="button" onClick={() => setjaL([n, i])}>{k}</button>) : <button type="button" className="adal" onClick={() => setjaL([(n + 1) % THRAUTIR.length, -1])}>Næsta orð</button>}</div></>
}

/* ---------- Lestur í einu lagi eða hljóð fyrir hljóð ---------- */
const TEXTI = ['SÓLIN', 'SKÍN', 'Á', 'HAFIÐ'], RADIR = [[0, 1], [2, 3]]
const FLISAR = RADIR.flatMap((r, ri) => { const len = r.reduce((s, o) => s + TEXTI[o].length, 0) + (r.length - 1) * 0.7; let k = -(len - 1) / 2; return r.flatMap((o) => { const u = [...TEXTI[o]].map((s, i) => ({ s, o, i, x: (k + i) * 0.62, y: 0.95 - ri * 1.35 })); k += TEXTI[o].length + 0.7; return u }) }).map((q, n) => ({ ...q, n }))
/** v = 0: hvert orð þekkist í heilu lagi. v = 1: orðin eru lesin hljóð fyrir hljóð. */
export function Lestur({ v }: Senueigindi) {
  const T = useRef(0), S = useRef(v), sulur = useRef<(THREE.Mesh | null)[]>([]), e = useMemo(() => lysa(TAL, 0.3), []); if (S.current !== v) { S.current = v; T.current = 0 }
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); sulur.current.forEach((m, i) => { if (m) { const lesin = v ? nuna() > lok(i) : T.current % 5.6 > (i + 1) * 0.55; m.scale.setScalar(m.scale.x + ((lesin ? 1 : 0.001) - m.scale.x) * 0.15) } }) })
  const nuna = () => (T.current % 9.4) / 0.6, lok = (o: number) => FLISAR.filter((q) => q.o === o).at(-1)!.n
  return <Svid y={0.35}>
    {FLISAR.map((q) => <group key={q.n} scale={0.8}><Stafur s={q.s} ljomi={v ? HLJOD : SJON} f={() => {
      const a = v ? Math.floor(nuna()) === q.n : Math.floor((T.current % 5.6) / 0.55) === q.o
      return { x: q.x * 1.28, y: q.y * 1.28 + (a ? 0.12 : 0), l: a ? 0.75 : 0, z: a ? 0.2 : 0 }
    }} /></group>)}
    <group position={[0, -2, 0]}>{TEXTI.map((_, i) => <mesh key={i} ref={(m) => { sulur.current[i] = m }} position={[(i - 1.5) * 0.7, 0, 0]} material={e} raycast={ekki}><sphereGeometry args={[0.2, 32, 24]} /></mesh>)}<Merki position={[0, -0.6, 0]} texti="Orð sem eru lesin" flokkur="daufur" /></group>
  </Svid>
}

/* ---------- Lestrarnetið ---------- */
const HAEGRA = [-0.42, 7.12, 0.14] as [number, number, number]
/** v = 0: aðrir. v = 1: með lesröskun. v = 2: áður en lestrarnám hefst. */
export function Netid({ v }: Senueigindi) {
  const k = [1, 0.3, 0.3][v], tolur = v === 2 ? 0.25 : 1
  return <Svid y={0.1}><Malheili p={[0, 0.35, 0]} s={2.75} stadir={{ sjon: [SJON, 0.6 * tolur], ordmynd: [SJON, k * tolur], angular: [HLJOD, k * tolur], wernicke: [HLJOD, (v ? 0.45 : 1) * (v === 2 ? 0.7 : 1)], broca: [TAL, 0.7 * (v === 2 ? 0.6 : 1)] }}
    auka={[{ p: HAEGRA, litur: '#ff8fb0', ljos: v === 1 ? 0.9 : 0.05, r: 0.075 }]}
    leidir={[{ k: B.sjon, litur: SJON, magn: 0.6 * k * tolur }, { k: B.hljod, litur: HLJOD, magn: 0.6 * k * tolur }, { k: B.angular, litur: HLJOD, magn: 0.45 * k * tolur }, { k: B.boginn, litur: TAL, magn: (v ? 0.25 : 0.6) }]}
    merki={v === 0 ? [{ p: M.ordmynd, t: 'Orðmyndir', hlid: 90, sima: true }, { p: M.wernicke, t: 'Hljóð og merking', hlid: 130, f: 'fremst' }, { p: M.broca, t: 'Broca-svæði', hlid: -90 }] : v === 1 ? [{ p: M.ordmynd, t: 'Minni virkni', hlid: 100, f: 'fremst', sima: true }, { p: HAEGRA, t: 'Meira hægra megin', hlid: -120 }] : [{ p: B.boginn[2] as [number, number, number], t: 'Netið er að mótast', hlid: 0, f: 'fremst', sima: true }]} /></Svid>
}

/* ---------- Stuðningur ---------- */
const PAR = ['M', 'Á', 'S']
/** v = 0: hljóð og stafir. v = 1: brautirnar eftir átta vikur. v = 2: upplestur fer um eyrað. */
export function Studningur({ v }: Senueigindi) {
  const sima = useSima()
  if (v === 0) return <Svid y={0.4}>
    {PAR.map((s, i) => <group key={s}>
      <Stafur s={s} ljomi={LITIR[i]} f={(t) => { const u = (t % 7) / 7, a = u > 0.15 + i * 0.16, saman = u > 0.68; return { x: (i - 1) * (saman ? 0.9 : 1.6), y: 0.9, s: 1.2, l: saman ? 0.5 : a ? 0.45 : 0 } }} />
      <Hljod litur={LITIR[i]} r={0.3} f={(t) => { const u = (t % 7) / 7, a = u > 0.15 + i * 0.16, saman = u > 0.68; return { x: (i - 1) * (saman ? 0.9 : 1.6), y: a ? -0.15 : -1.7, l: a ? 0.7 : 0.1, s: a ? 1.1 : 0.9 } }} />
    </group>)}
    <Merki position={[0, 2, 0]} texti="Hver stafur fær sitt hljóð" flokkur="fremst" />
  </Svid>
  const eyra = v === 2
  return <Svid y={0.1}><Malheili p={[0, 0.35, 0]} s={2.75} stadir={eyra ? { sjon: [SJON, 0.1], ordmynd: [SJON, 0.1], heyrn: [HLJOD, 1], wernicke: [HLJOD, 1] } : { ordmynd: [SJON, 0.7], wernicke: [HLJOD, 0.8], broca: [TAL, 0.8] }}
    leidir={eyra ? [{ k: B.eyra, litur: HLJOD, magn: 0.8 }] : [{ k: B.boginn, litur: TAL, magn: 1, n: 90, dreif: 0.07 }, { k: B.sjon, litur: SJON, magn: 1, n: 80, dreif: 0.06 }, { k: B.hljod, litur: SJON, magn: 0.9, n: 60, dreif: 0.06 }]}
    merki={eyra ? [{ p: M.heyrn, t: 'Heyrnarbörkur', hlid: sima ? -40 : -130, sima: true }, { p: M.wernicke, t: 'Wernicke-svæði', hlid: 130, f: 'fremst' }] : [{ p: B.boginn[2] as [number, number, number], t: 'Arcuate fasciculus', hlid: -100, f: 'fremst', sima: true }]} /></Svid>
}
