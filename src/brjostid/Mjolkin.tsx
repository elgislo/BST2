import { Suspense, useMemo, useState } from 'react'
import { CapsuleGeometry, CircleGeometry, SphereGeometry, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { frumusnid, SKURD, SNIDMID as M, ut } from '../utkirtlar/frumur'
import { MJO } from './Likon'

type Leid = 'allt' | 'protein' | 'fita' | 'motefni' | 'smatt'; type Timi = 'medganga' | 'gjof'
const FITA = '#ffd25a', PROT = '#f4ecff', IGA = '#8ad0ff', SMA = '#7ee0b0', LEKI = '#ffb070'
const LEIDIR: Record<Exclude<Leid, 'allt'>, { n: string; h: string; x: string; b: string; r?: string[] }> = {
  protein: { n: 'Prótein og sykur', h: 'Prótein og mjólkursykur fara í blöðrum', x: 'Golgi-kerfið pakkar kaseini og mjólkursykri í seytiblöðrur. Þær renna saman við himnuna og tæmast í holið.', b: '', r: ['monks16'] },
  fita: { n: 'Fita', h: 'Fitudropinn tekur himnuna með sér', x: 'Dropinn þrýstist á himnuna og klípst af með hana utan um sig. Stundum fylgir smávegis af umfryminu.', b: '', r: ['monks16'] },
  motefni: { n: 'Mótefni', h: 'Mótefnin eru ferjuð í gegn', x: 'Plasmafrumur undir þekjunni búa til IgA. Viðtaki á botninum grípur það, fer með það þvert yfir frumuna og sleppir því í mjólkina.', b: 'Ja 507' },
  smatt: { n: 'Smáar sameindir', h: 'Ferjur og göng fyrir það smæsta', x: 'Smáar sameindir komast yfir himnurnar með ferjupróteinum. Á milli frumnanna er líka leið sem þéttitengin stjórna.', b: '', r: ['monks16'] },
}
/** Tvö Y-laga mótefni hala við hala. */
const iga = () => mergeGeometries([1, -1].flatMap((s) => [new CapsuleGeometry(0.035, 0.12, 4, 8).translate(0, 0.09 * s, 0), ...[-1, 1].map((k) => new CapsuleGeometry(0.032, 0.13, 4, 8).rotateZ(-0.7 * k * s).translate(0.065 * k, 0.24 * s, 0))]))!
function Senan({ l, t }: { l: Leid; t: Timi }) {
  const f = useMemo(frumusnid, []), Y = useMemo(iga, []), a = t === 'gjof', virk = (k: Leid) => (l === 'allt' || l === k ? 1 : 0.06)
  const golgi = useMemo(() => [0, 1, 2, 3].map((i) => ror([[-0.95 + i * 0.09, 0.1 + i * 0.24, SKURD], [-0.35, 0.42 + i * 0.24, SKURD + 0.04], [0.35, 0.42 + i * 0.24, SKURD + 0.04], [0.95 - i * 0.09, 0.1 + i * 0.24, SKURD]], 0.09, 40, 12)), []), ae = useMemo(() => ror([[-9, -5.6, -0.6], [-4, -5.95, -0.2], [1, -5.8, 0], [5, -5.5, -0.3], [9, -4.8, -1]], 0.6, 80, 18), []), kj = useMemo(() => new SphereGeometry(0.95, 40, 28), []), pl = useMemo(() => new SphereGeometry(0.62, 36, 26).scale(1.15, 1, 1), []), hol = useMemo(() => new CircleGeometry(3.32, 60), [])
  const G = { p: useMjukt((a ? 1 : 0.08) * virk('protein'), 1), f: useMjukt((a ? 1 : 0.05) * virk('fita'), 1), m: useMjukt((a ? 0.9 : 0.5) * virk('motefni'), 1), s: useMjukt((a ? 0.8 : 0.1) * virk('smatt'), 1), leki: useMjukt(a ? 0 : 1, 1) }
  /** Ferðalag blöðru frá Golgi-kerfi að holinu. Hún stækkar opið við himnuna og hverfur. */
  return <group position={[0, -1.4, 0]}>
    {f.map((x, i) => <Hluti key={i} geo={x.geo} gerd={i === 4 ? { a: '#f0b49c', b: '#d08a78', tid: 1.1, hryf: 0.01, gljai: 0.5 } : { a: '#c88672', b: '#905444', tid: 1.1, hryf: 0.014, gljai: 0.4 }} />)}
    <mesh geometry={hol} position={[M.x, M.y, -0.4]} raycast={() => null}><meshPhysicalMaterial color={a ? '#e8dcc4' : '#a88a6a'} roughness={0.25} clearcoat={1} envMapIntensity={0.3} transparent opacity={a ? 0.85 : 0.35} /></mesh>
    <Hluti geo={kj} gerd={{ a: '#7a5ab8', b: '#4a2e84', tid: 2.4, hryf: 0.02 }} stad={[0, -1.95, SKURD - 0.1]} />{golgi.map((g, i) => <Hluti key={i} geo={g} gerd={{ a: '#f0a0c8', b: '#a85084', tid: 3 }} valid={l === 'protein'} />)}
    <Aed geo={ae} litur="#c03a3a" dokk="#7a1a1e" ljos="#ff8a7a" puls={0.4} hradi={0.6} />
    <Hluti geo={pl} gerd={{ a: '#7a9ad8', b: '#48609c', tid: 3, hryf: 0.02 }} stad={[-3.4, -4.55, 0.3]} valid={l === 'motefni'} />
    {/* Prótein: hver blaðra ber nokkur kaseinkorn */}
    <Agnir n={20} litur="#c8a0e8" gegn={0.42} ljos={0.25} f={(i, t, o) => { const u = (slembi(i) + t * 0.07) % 1; if (slembi(i, 3) > G.p.current || u > 0.8) return false; o.position.copy(ut((slembi(i, 1) - 0.5) * 0.4 * (1 - 0.2 * u), 6.2 - (u / 0.8) * 2.75, SKURD + 0.16)); o.scale.setScalar(Math.min(1, u * 8) * mjuk(0.8, 0.72, u)) }}><sphereGeometry args={[0.25, 24, 18]} /></Agnir>
    <Agnir n={120} litur={PROT} ljos={0.5} f={(i, t, o) => { const j = i % 20, k = Math.floor(i / 20), u = (slembi(j) + t * 0.07) % 1; if (slembi(j, 3) > G.p.current) return false; const w = (slembi(j, 1) - 0.5) * 0.4 * (1 - 0.2 * Math.min(u, 0.8)), laus = Math.max(0, (u - 0.76) / 0.24), r = 6.2 - (Math.min(u, 0.8) / 0.8) * 2.75 - laus * (1.4 + 1.2 * slembi(i, 5)); o.position.copy(ut(w * (1 + laus * 1.5), r, SKURD + 0.2)); o.position.x += Math.cos(k * 2.1 + i) * (0.12 + laus * 0.5); o.position.y += Math.sin(k * 2.1 + i) * (0.12 + laus * 0.4); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 10)) }}><icosahedronGeometry args={[0.065, 1]} /></Agnir>
    {/* Fita: dropinn stækkar á leiðinni og fer út umvafinn himnu */}
    {[false, true].map((him) => <Agnir key={`${him}`} n={11} litur={him ? '#ffd0c0' : FITA} gegn={him ? 0.35 : 1} ljos={0.2} f={(i, t, o) => { const u = (i / 11 + t * 0.035) % 1; if (slembi(i, 7) > G.f.current * 1.05) return false; const r = 9 - u * 7.6, w = 0.16 * (i % 2 ? 1 : -1) * (0.6 + 0.6 * slembi(i, 8)); if (him && r > 3.75) return false; const s = 0.1 + 0.28 * mjuk(0, 0.7, u); o.position.copy(ut(w * (r < 3.4 ? 1 + (3.4 - r) * 0.7 : 1), r, SKURD + 0.18)); const k = Math.min(1, u * 8, (1 - u) * 9) * s; o.scale.set(k, k * (1 + 0.3 * Math.max(0, 1 - Math.abs(r - 3.5) * 2)), k).multiplyScalar(him ? 1.16 : 1) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>)}
    {/* Mótefni: úr plasmafrumu, í gegnum frumuna og út */}
    <Fljot leid={[[-3.2, -4.4, 1], [-2.2, -4.4, 1], [-1.35, -3.9, 1], [-1.3, -3, 1], [-1.05, -0.6, 1.02], [-0.72, 1.8, 1.02], [-0.55, 3.6, 1.02], [-0.8, 5, 0.8], [-1.3, 6.8, 0.4]]} n={34} litur={IGA} magn={() => G.m.current} hradi={0.055} dreif={0.1} ljos={0.45}><primitive object={Y} attach="geometry" /></Fljot>
    <Fljot leid={[[1.7, -5.2, 0.8], [1.35, -3.9, 1], [1.2, -1, 1], [0.95, 1.4, 1], [0.62, 3.8, 1], [0.9, 5.6, 0.6], [1.6, 7.4, 0.2]]} n={60} litur={SMA} magn={() => G.s.current} r={0.055} hradi={0.12} dreif={0.13} />
    {/* Leki á milli frumna þar til þéttitengin lokast */}
    <Fljot leid={[12.2, 11, 8, 5, 3.2, 1.6].map((r) => ut(0.3, r, SKURD + 0.12).toArray() as P3)} n={30} litur={LEKI} magn={() => G.leki.current * (l === 'allt' || l === 'smatt' ? 1 : 0.3)} r={0.075} hradi={0.1} dreif={0.05} />
    {[-0.3, 0.3].map((w) => <Agnir key={w} n={4} litur={a ? '#ffe07a' : '#8a6a4a'} ljos={a ? 0.5 : 0.05} f={(i, _t, o) => { o.position.copy(ut(w, 3.75 + i * 0.2, SKURD + 0.1)); o.rotation.z = w; o.scale.set(a ? 1 : 0.45, 1, 1) }}><capsuleGeometry args={[0.055, 0.16, 6, 10]} /></Agnir>)}
    {!MJO && <><Merki position={ut(0.3, 4, 1)} hlid={110} texti="Þéttitengi" flokkur="lina" /><Merki position={[0.9, 0.55, 1]} hlid={140} texti="Golgi-kerfi" flokkur="lina" /><Merki position={[-3.6, -4.6, 0.9]} hlid={-60} texti="Plasmafruma" flokkur="lina" /><Merki position={new Vector3(0, 6.3, 0.2)} texti={a ? 'Mjólk' : 'Holið'} flokkur="daufur" /><Merki position={[4.4, -5.6, 0]} texti="Háræð" flokkur="daufur" /></>}
  </group>
}
/** Tafla 82-1 í Guyton: hlutfall af þyngd. */
const SAMAN: [string, number, number, string][] = [['Fita', 3.3, 3.5, FITA], ['Mjólkursykur', 6.8, 4.8, '#c8e8ff'], ['Kasein', 0.9, 2.7, PROT], ['Steinefni', 0.2, 0.7, SMA]]
export default function Mjolkin({ ramma }: { ramma: Rammi }) {
  const [l, setL] = useState<Leid>('allt'), [t, setT] = useState<Timi>('gjof'), L = l === 'allt' ? null : LEIDIR[l], tala = (x: number) => x.toFixed(1).replace('.', ',')
  return <Leiksvid {...ramma} lykill={`${l}${t}`} blad={<><Takkar merki="Tími" kostir={[['medganga', 'Lok meðgöngu'], ['gjof', 'Brjóstagjöf']]} gildi={t} velja={setT} />
    <h2>{t === 'medganga' ? 'Fruman bíður eftir fæðingu' : L ? L.h : 'Fimm leiðir út í mjólkina'}</h2>
    <Mal>{t === 'medganga' ? <>Prógesterón heldur aftur af frumunni og þéttitengin leka enn. Í músum lokast þau um hálfum sólarhring eftir að prógesterón hverfur. <H b="Gu 1014; 578" r={['nguyen01']} /></> : L ? <>{L.x} <H b={L.b} r={L.r} /></> : <>Sama fruman losar fitu, prótein, mjólkursykur og mótefni, hvert eftir sinni leið. Tvær þeirra eru fyrir smáar sameindir. <H b="" r={['monks16']} /></>}</Mal>
    <div className="valkostir i-rod" role="group" aria-label="Leið">{(['allt', 'protein', 'fita', 'motefni', 'smatt'] as Leid[]).map((k) => <button key={k} type="button" aria-pressed={k === l && t === 'gjof'} onClick={() => { setL(k); setT('gjof') }}>{k === 'allt' ? 'Allar' : LEIDIR[k].n}</button>)}</div>
    <div className="lifrarmaelar">{SAMAN.map(([n, m, k, c]) => <div key={n}><span>{n} <b style={{ color: c }}>{tala(m)}%</b></span><i><em style={{ width: `${(m / 7) * 100}%`, background: c, opacity: 0.65 }} /><u style={{ left: `${(k / 7) * 100 - 1}%`, width: 4, background: '#ff8a6a' }} /></i></div>)}</div>
    <Mal className="smatt">Lituðu stikurnar sýna brjóstamjólk og rauða strikið kúamjólk. Lítri af brjóstamjólk gefur um 600 til 700 hitaeiningar. <H r={['mjolknz', 'mjolkkina']} /></Mal></>}>
    <Strigi horn={{ fra: MJO ? [-2, 2, 31] : [-3.2, 1.8, 25], a: [0, MJO ? -3.4 : -1.6, 0] }} hlidrun={0.12} min={4} max={60} ljomi={0.2} lysing="Mjólkurfruma skorin eftir endilöngu, með háræð neðan við og mjólkurholi ofan við"><Suspense fallback={null}><Senan l={l} t={t} /></Suspense></Strigi>
  </Leiksvid>
}
