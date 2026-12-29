import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { elta, HVILD, nyStada, type Stada } from './hreyfing'
import { MJO, Snid, stadur } from './Likon'
import { MUNNLEID, NEFLEID } from './Loft'
import { Rodd } from './rodd'
import { HORN } from './Snidid'

type Hljod = 'í' | 'e' | 'a' | 'o' | 'ú' | 'm'
const UPP: Partial<Stada> = { gomur: [-6.4, 9], radd: 1 }
/** Stelling talfæranna og nálguð hljómtíðni holrúmanna. Tölurnar eru stilltar eftir eyranu og eru ekki mælingar á íslensku. */
const HLJOD: Record<Hljod, { s: Partial<Stada>; f: number[]; h: string; x: ReactNode; m: [string, number, number, number] }> = {
  'í': { s: { ...UPP, tunga: [[6, 0], [4, 5], [3, 7], [2, 7.5], [1, 3]], varir: [1.6, 2, -0.6], kjalki: 0.015 }, f: [300, 2250, 2950], h: 'Tungan er framarlega og hátt', x: <>Tungan fyllir næstum munninn að framan en kokið opnast fyrir aftan. Varirnar eru gleiðar. <H b="Gu 475" r={['mouratai23']} /></>, m: ['Þröngt að framan', 70, -37, -80] },
  e: { s: { ...UPP, tunga: [[4, 0], [2, 3], [2, 4], [1, 3], [0, 0]], varir: [2.6, 2.6, -0.4], kjalki: 0.075 }, f: [560, 1850, 2550], h: 'Kjálkinn sígur aðeins', x: <>Tungan er enn framarlega en lægri en í í. Munnurinn opnast meira. <H r={['mouratai23']} b="Gu 475" /></>, m: ['Tungan lægri', 66, -38, -80] },
  a: { s: { ...UPP, tunga: [[-7, -3], [-5, -2], [-2, -5], [0, -6], [0, -3]], varir: [3.4, 3, 0], kjalki: 0.17 }, f: [760, 1250, 2550], h: 'Munnurinn galopinn', x: <>Kjálkinn sígur og tungan liggur lágt og aftarlega. Kokið þrengist en munnurinn verður stórt hol. <H b="Gu 475" r={['mouratai23']} /></>, m: ['Þröngt í koki', 23, -62, 90] },
  o: { s: { ...UPP, tunga: [[-6, 1], [-6, 4], [-5, 0], [-5, -4], [-6, -3]], varir: [2.2, 2, 4], kjalki: 0.09 }, f: [580, 950, 2500], h: 'Tungan dregst aftur', x: <>Tungan er aftarlega og varirnar mynda hring. <H b="Gu 475" r={['mouratai23']} /></>, m: ['Tungan aftarlega', 38, -44, 90] },
  'ú': { s: { ...UPP, tunga: [[0, 3], [-3, 10], [-7, 6], [-9, -1], [-11, -2]], varir: [0.2, 0.6, 8], kjalki: 0.03 }, f: [330, 850, 2350], h: 'Tungan hátt að aftan og stútur á vörum', x: <>Þröngt er bæði aftast í munninum og við varirnar. Stúturinn lengir leið hljóðsins. <H b="Gu 475" r={['mouratai23']} /></>, m: ['Stútur á vörum', 116, -47, -50] },
  m: { s: { radd: 1, gomur: [3, -4], tunga: [[0, 0], [2, 3], [0, 1], [0, 0], [0, 0]], varir: [-0.4, -0.4, 0] }, f: [270, 1000, 2200], h: 'Hljóðið fer út um nefið', x: <>Varirnar lokast og mjúki gómurinn hangir niðri. Þess vegna breytist röddin þegar nefið er stíflað. <H b="Gu 475" /></>, m: ['Mjúki gómurinn er niðri', 28, -34, 90] },
}
/** Bylgjur sem ferðast frá raddböndunum og út. */
function Bylgjur({ nef, virkt }: { nef: boolean; virkt: MutableRefObject<number> }) {
  const c = useMemo(() => new THREE.CatmullRomCurve3((nef ? NEFLEID : MUNNLEID).slice(0, -3).reverse().map(([z, y]) => new THREE.Vector3(...stadur(z, y, -3))), false, 'centripetal').getSpacedPoints(140), [nef]), q = useMemo(() => new THREE.Vector3(), []), z = useMemo(() => new THREE.Vector3(0, 0, 1), [])
  return <Agnir n={16} litur="#ffe08a" gegn={0.75} ljos={1.1} f={(i, t, o) => { const u = (i / 16 + t * 0.32) % 1; if (virkt.current < 0.05) return false; const k = u * 138, a = Math.floor(k); o.position.copy(c[a]).lerp(c[a + 1], k - a); q.copy(c[Math.min(140, a + 2)]).sub(c[Math.max(0, a - 1)]).normalize(); o.quaternion.setFromUnitVectors(z, q); o.scale.setScalar((0.45 + 0.75 * u * u) * Math.min(1, u * 9, (1 - u) * 6) * virkt.current) }}><torusGeometry args={[0.42, 0.035, 12, 40]} /></Agnir>
}
/** Tónarnir úr raddböndunum (súlur) og hvernig holrúmin velja úr þeim (lína). */
function Rof({ f0, f }: { f0: number; f: number[] }) {
  const B = [90, 130, 200], G = [1, 0.75, 0.45], W = 236, L = 74, sia = (x: number) => f.reduce((a, c, i) => a + G[i] / (1 + ((x - c) / B[i]) ** 2), 0.05), X = (x: number) => (Math.log(x / 90) / Math.log(4000 / 90)) * W, n = Math.floor(3900 / f0)
  const lina = Array.from({ length: 119 }, (_, i) => { const x = 90 * (4000 / 90) ** (i / 118); return `${i * 2},${L - 62 * Math.min(1, sia(x)) ** 0.6}` }).join(' ')
  return <svg viewBox={`0 0 ${W} 92`} width="100%" role="img" aria-label={`Hljómar: ${f.slice(0, 2).map((x) => `um ${x} sveiflur á sekúndu`).join(' og ')}`} style={{ display: 'block', maxWidth: 300, margin: '6px 0' }}>
    {Array.from({ length: n }, (_, i) => { const x = f0 * (i + 1), h = 60 * (Math.min(1, sia(x)) * (1 / (i + 1) ** 0.25)) ** 0.6; return <rect key={i} x={X(x) - 0.9} width={1.8} y={L - h} height={h} rx={0.9} fill="#ffe08a" /> })}
    <polyline points={lina} fill="none" stroke="#ff8a7a" strokeWidth={1.6} /><line x1={0} x2={W} y1={L} y2={L} stroke="#ffffff33" />
    {[['dimmt', 0, 'start'], ['bjart', W, 'end']].map(([t, x, a]) => <text key={t} x={x} y={89} style={{ fill: '#cdb8b8' }} fontSize={10} textAnchor={a as 'start'}>{t}</text>)}
  </svg>
}
export default function Talid({ ramma }: { ramma: Rammi }) {
  const [k, setK] = useState<Hljod>('a'), [f0, setF] = useState(130), [hljod, setHljod] = useState(false), s = useRef(nyStada()), r = useRef<Rodd | null>(null), virkt = useRef(1), O = HLJOD[k]
  useEffect(() => { if (hljod) { r.current ??= new Rodd(f0, O.f, 0.5); r.current.formantar(O.f); r.current.tidni(f0) } else { r.current?.haetta(); r.current = null } }, [hljod, k, f0])
  useEffect(() => () => r.current?.haetta(), [])
  return <Leiksvid {...ramma} lykill={k} blad={<><Mal className="smatt">Raddböndin búa til suð. Munnurinn, tungan og kokið móta það svo í hljóð sem aðrir skilja. Veldu hljóð og fylgstu með tungunni. <H b="Gu 474, 475" /></Mal><Takkar merki="Hljóð" kostir={(Object.keys(HLJOD) as Hljod[]).map((x) => [x, x])} gildi={k} velja={setK} /><h2>{O.h}</h2><Mal>{O.x}</Mal>
    <Rof f0={f0} f={O.f} />
    <Sledi n="Tónhæð raddbandanna" v={f0} min={85} max={320} step={1} set={setF} gildi={`${f0} á sekúndu`} />
    <div className="takkar"><button type="button" className="adal" aria-pressed={hljod} onClick={() => setHljod(!hljod)}>{hljod ? 'Slökkva á hljóðinu' : 'Heyra'}</button></div>
    <Mal className="smatt">Raddböndin gefa alltaf sams konar suð (ljósu súlurnar). Lögun munns og koks velur hvaða tónar heyrast best (rauða línan). Fyrri toppurinn færist mest með kjálkanum en sá seinni með því hvort tungan er framarlega eða aftarlega. Hjá tíu frönskum konum mældist fyrri toppurinn um 270 í hljóðinu í en 805 í a. Hljóðið er búið til í vafranum. <H r={['mouratai23', 'paillereau16']} b="Gu 475" /></Mal></>}>
    <Strigi horn={HORN} hlidrun={0.145} min={7} max={90} ljomi={0.2} lysing="Talfærin í þversniði"><Suspense fallback={null}>
      <Hreyfa s={s} mark={O.s} /><Snid s={s} /><Bylgjur key={String(k === 'm')} nef={k === 'm'} virkt={virkt} />
      <Merki key={k} position={stadur(O.m[1], O.m[2], 4)} hlid={O.m[3]} texti={O.m[0]} flokkur="lina" />{!MJO && <Merki position={stadur(26, -103.4, 3)} hlid={-120} texti="Raddbönd titra" flokkur="lina" />}
    </Suspense></Strigi>
  </Leiksvid>
}
function Hreyfa({ s, mark }: { s: MutableRefObject<Stada>; mark: Partial<Stada> }) { useFrame((_, dt) => elta(s.current, { ...HVILD, ...mark }, Math.min(1, Math.min(dt, 0.05) * 7))); return null }
