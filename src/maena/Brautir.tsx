import { Suspense, useMemo, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokkva } from '../svid/leid'
import { HVITT, Sneid, stadir } from './Sneid'

/* Mænan er stækkuð og klippt í þrjár sneiðar svo leiðirnar sjáist. Hægri hlið líkamans er við -x og aftur er við -z. */
const YL = -3.3, YH = -1.55, YK = 0.1, YS = -2.42, K = 0.78, HS = 5, LS = 23
type Braut = 'snerting' | 'sarsauki' | 'hreyfing'
type Hlid = 'H' | 'V'
type Skurdur = 'enginn' | 'halfur' | 'alveg'
const LITUR: Record<Braut, string> = { snerting: '#5fb4ff', sarsauki: '#ffc04a', hreyfing: '#ff5f6a' }
const BK = 1.7, h2 = (x: number, y: number, z: number): P3 => [x * BK, (y - 6.52) * BK + 0.95, (z + 0.1) * BK]
const s3 = (p: [number, number], y: number): P3 => [p[0] * K, y, -p[1] * K]
/** Leiðin frá húð til heila eða frá heila til vöðva. */
function leid(b: Braut, fot: boolean, h: number): { p: P3[]; mot: P3[] } {
  const y = fot ? YL : YH, i = fot ? LS : HS, a = stadir(i, h), g = stadir(i, -h), c = stadir(HS, h), cg = stadir(HS, -h), rx = (fot ? 1.16 : 1.42) * K, endi: P3[] = [[h * (rx + 1.55), y - 0.32, 0.35], [h * (rx + 0.95), y - 0.06, 0.1]]
  if (b === 'hreyfing') { const mk: P3 = [h * -0.17, YK, 0.36]; return { p: [fot ? h2(-h * 0.05, 7.68, -0.16) : h2(-h * 0.42, 7.55, -0.1), h2(-h * 0.2, 7.15, -0.02), h2(-h * 0.08, 6.7, 0.02), mk, [h * 0.1, YK - 0.42, 0.12], [c.hreyfi[0] * K * 0.8, YK - 0.85, -c.hreyfi[1] * K], s3(c.hreyfi, YH), ...(fot ? [s3(a.hreyfi, YL + 0.25), s3([a.hreyfi[0] * 0.9, a.hreyfi[1] * 0.5], YL)] : []), s3(a.framhorn, y), s3(a.rotF, y), endi[1], endi[0]], mot: [s3(a.framhorn, y)] } }
  const inn: P3[] = [endi[0], endi[1], s3(a.rotA, y)], sk = fot ? h2(-h * 0.05, 7.68, -0.42) : h2(-h * 0.44, 7.53, -0.34), st = h2(-h * 0.13, 7.05, -0.1)
  if (b === 'snerting') { const q = fot ? 'innst' : 'utar'; return { p: [...inn, s3(a[q], y), ...(fot ? [s3(c.innst, YH)] : []), [h * (fot ? 0.1 : 0.2), YK - 0.1, -0.34], [0, YK + 0.12, 0.02], [-h * 0.12, YK + 0.45, 0.16], h2(-h * 0.06, 6.75, -0.1), st, sk], mot: [[h * (fot ? 0.1 : 0.2), YK - 0.1, -0.34], st] } }
  return { p: [...inn, s3(a.afturhorn, y), s3([0, -0.14], y + 0.04), s3(g.verkja, y + 0.12), ...(fot ? [s3(cg.verkja, YH)] : []), [-h * 0.42, YK, 0.08], h2(-h * 0.1, 6.75, -0.08), st, sk], mot: [s3(a.afturhorn, y), st] }
}
function Leidin({ b, fot, hl, sk }: { b: Braut; fot: boolean; hl: Hlid; sk: Skurdur }) {
  const G = useMemo(() => { const { p, mot } = leid(b, fot, hl === 'H' ? -1 : 1), c = new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal'); let stopp = 2; if (sk !== 'enginn') for (let i = 1; i <= 400; i++) { const q = c.getPointAt(i / 400), r = c.getPointAt((i - 1) / 400); if (q.y > YS !== r.y > YS && (sk === 'alveg' || q.x < 0)) { stopp = i / 400; break } } return { c, mot, stopp, g: new THREE.TubeGeometry(c, 220, 0.034, 9) } }, [b, fot, hl, sk])
  const kula = useMemo(() => new THREE.SphereGeometry(0.085, 20, 16), []), n = 16
  return <><Hluti key={b + fot + hl} geo={G.g} gerd={{ a: LITUR[b], tid: 8, hryf: 0.004, gljai: 0.6 }} birta={0.86} />{G.mot.map((m, i) => <mesh key={i} position={m} geometry={kula}><meshStandardMaterial color="#fff" emissive={LITUR[b]} emissiveIntensity={0.9} /></mesh>)}
    <Agnir n={n} litur="#ffffff" ljos={0.7} f={(i, t, o) => { const u = (i / n + t * (b === 'sarsauki' ? 0.06 : 0.12)) % 1; if (u > G.stopp) return false; G.c.getPointAt(u, o.position); o.scale.setScalar(Math.min(1, u * 20, (1 - u) * 20) * (G.stopp - u < 0.02 ? 1.9 : 1)) }}><sphereGeometry args={[0.05, 12, 10]} /></Agnir></>
}
function Heilinn() {
  const g = useNet('heili')
  return <group scale={BK} position={[0, -6.52 * BK + 0.95, 0.1 * BK]}>{(['ennisblad', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#d8a8a0', b: '#a06a6a', tid: 5, hryf: 0.02 }} birta={0.11} />)}<Hluti geo={g.hreyfiborkur} gerd={{ a: '#ff8a8a', b: '#b04a50', tid: 5, hryf: 0.02 }} birta={0.36} /><Hluti geo={g.skynborkur} gerd={{ a: '#8ac4ff', b: '#4a7ab0', tid: 5, hryf: 0.02 }} birta={0.36} /><Hluti geo={g.stuka} gerd={{ a: '#f0c8a0', b: '#b08a60', tid: 6, hryf: 0.02 }} birta={0.4} />{['midheili', 'bru'].map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#e6cdb0', b: '#a88a6a', tid: 6, hryf: 0.02 }} birta={0.26} />)}</group>
}
/** Sneið úr mænukylfu með pýramídunum tveimur að framan. */
function Kylfan() {
  const g = useMemo(() => { const s = new THREE.Shape(), n = 90; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, x = Math.sin(a), y = Math.cos(a), p = 1 + 0.13 * Math.exp(-(((Math.abs(a - Math.PI) - 0.42) / 0.2) ** 2)) - 0.16 * Math.exp(-(((a - Math.PI) / 0.12) ** 2)) - 0.07 * Math.exp(-((Math.min(a, Math.PI * 2 - a) / 0.14) ** 2)); if (i) s.lineTo(x * 0.62 * p, y * 0.47 * p); else s.moveTo(x * 0.62 * p, y * 0.47 * p) } const e = new THREE.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }); e.translate(0, 0, -0.18); return e }, [])
  return <group position={[0, YK, 0]} rotation={[-Math.PI / 2, 0, 0]}><Hluti geo={g} gerd={HVITT} birta={0.42} /></group>
}
const TEXTI: Record<Braut, { h: string; x: ReactNode; s: ReactNode }> = {
  snerting: { h: 'Snertingin fer yfir í mænukylfu', x: <>Boðin fara beint upp posterior column sömu megin. Þau skipta um taugafrumu í mænukylfunni og fara þar yfir miðjuna. <H b="Gu 573, 574" /></>, s: <>Hér fara líka titringur og stöðuskyn. Símarnir eru gildir og boðin ferðast á 30 til 110 metrum á sekúndu. <H b="Gu 573" /></> },
  sarsauki: { h: 'Sársaukinn fer strax yfir', x: <>Boðin skipta um taugafrumu í afturhorninu og fara svo yfir miðjuna í mænunni sjálfri. Þau fara upp hinum megin. <H b="Gu 573, 580" /></>, s: <>Hiti, kuldi, kláði og gróf snerting fara sömu leið. Boðin eru hægari, um 8 til 40 metrar á sekúndu. <H b="Gu 581" /></> },
  hreyfing: { h: 'Skipunin fer yfir neðst í mænukylfu', x: <>Hreyfibörkurinn sendir boðin niður. Flestir símarnir fara yfir miðjuna neðst í mænukylfunni. Vinstra heilahvelið stjórnar því hægri hendi. <H b="Gu 669" /></>, s: <>Meira en milljón símar eru í hvorri braut. Þeir gildustu bera boðin á um 70 metrum á sekúndu. <H b="Gu 669" /></> },
}
export default function Brautir({ ramma }: { ramma: Rammi }) {
  const [b, setB] = useState<Braut>(() => undirslod(['snerting', 'sarsauki', 'hreyfing'] as const, 'snerting')), [hl, setHl] = useState<Hlid>('V'), [fot, setFot] = useState<'fotur' | 'hond'>('fotur'), [sk, setSk] = useState<Skurdur>('enginn'), h = hl === 'H' ? -1 : 1, F = fot === 'fotur'
  const megin = b === 'sarsauki' ? -h : h, stopp = F && (sk === 'alveg' || (sk === 'halfur' && megin < 0)), hlutur = `${hl === 'H' ? 'hægri' : 'vinstri'} ${F ? 'fæti' : 'hendi'}`
  const nid: ReactNode = sk === 'enginn' ? null : !F ? <>Höndin er tengd fyrir ofan skurðinn. Boðin sleppa því alveg við hann.</> : stopp ? b === 'hreyfing' ? <>Skipunin stoppar við skurðinn og {hl === 'H' ? 'hægri' : 'vinstri'} fóturinn lamast. <H b="Gu 590" /></> : <>Boðin stoppa við skurðinn. {b === 'snerting' ? 'Snerting' : 'Sársauki'} í {hlutur} finnst ekki. <H b="Gu 590" /></> : <>Boðin fara upp hinum megin við skurðinn og komast alla leið. <H b="Gu 590" /></>
  return <Leiksvid {...ramma} lykill={b + hl + fot + sk} blad={<><Takkar merki="Boð" kostir={[['snerting', 'Snerting'], ['sarsauki', 'Sársauki'], ['hreyfing', 'Hreyfing']]} gildi={b} velja={setB} /><h2>{sk === 'enginn' ? TEXTI[b].h : stopp ? 'Boðin komast ekki í gegn' : 'Boðin komast í gegn'}</h2><Mal>{sk === 'enginn' ? TEXTI[b].x : nid}</Mal>
    <Takkar merki="Hvar" kostir={[['fotur', 'Fótur'], ['hond', 'Hönd']]} gildi={fot} velja={setFot} /><Takkar merki="Hlið" kostir={[['H', 'Hægri'], ['V', 'Vinstri']]} gildi={hl} velja={setHl} /><Takkar merki="Skurður" kostir={[['enginn', 'Heil mæna'], ['halfur', 'Skera hægri helming'], ['alveg', 'Skera alveg']]} gildi={sk} velja={setSk} />
    <Mal className="smatt">{sk === 'halfur' ? <>Þetta kallast Brown-Séquard-heilkenni. Hreyfing og fín snerting tapast sömu megin og skurðurinn en sársauki og hiti hinum megin. <H b="Gu 590" /></> : TEXTI[b].s}</Mal>
    <div className="takkar">{b === 'hreyfing' ? <button type="button" onClick={() => stokkva('/heilinn/hreyfing')}>Hreyfingin í heilanum</button> : <button type="button" onClick={() => stokkva('/heilinn/skynjun')}>Skynjunin í heilanum</button>}</div></>}>
    <Strigi horn={{ fra: [5, 1.6, 13.2], a: [0, -0.75, 0] }} hlidrun={0.12} min={2.5} max={22} ljomi={0.3} lysing="Taugabrautir frá mænu til heila"><Suspense fallback={null}>
      <Heilinn /><Kylfan />{([[YH, HS], [YL, LS]] as const).map(([y, i]) => <group key={y} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={K}><Sneid i={i} d={0.3} birta={(q) => (q === 'gratt' ? 0.6 : 0.34)} /></group>)}
      <Leidin b={b} fot={F} hl={hl} sk={sk} />
      {sk !== 'enginn' && <mesh position={[0, YS, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.12, 60, sk === 'halfur' ? Math.PI / 2 : 0, sk === 'halfur' ? Math.PI : Math.PI * 2]} /><meshBasicMaterial color="#ff3040" transparent opacity={0.5} side={THREE.DoubleSide} depthWrite={false} /></mesh>}
      <Merki position={[h * ((F ? 1.16 : 1.42) * K + 1.5), (F ? YL : YH) - 0.32, 0.35]} hlid={h * 40} texti={`${hl === 'H' ? 'Hægri' : 'Vinstri'} ${F ? 'fótur' : 'hönd'}`} flokkur="lina fremst" />
      {!MJO && <><Merki position={[-0.6, YK, 0]} hlid={-90} texti="Mænukylfa" flokkur="lina" /><Merki position={[-1.05, YH, 0]} hlid={-90} texti="Mæna við háls" flokkur="lina" /><Merki position={[-0.85, YL, 0]} hlid={-90} texti="Mæna við mjóbak" flokkur="lina" /><Merki position={b === 'hreyfing' ? h2(-0.45, 7.55, -0.1) : h2(-0.5, 7.5, -0.35)} hlid={-90} texti={b === 'hreyfing' ? 'Hreyfibörkur' : 'Skynbörkur'} flokkur="lina" />{b !== 'hreyfing' && <Merki position={h2(0.2, 7.05, -0.1)} hlid={130} texti="Stúka" flokkur="lina" />}</>}
      {sk !== 'enginn' && <Merki position={[-0.9, YS, 0.3]} hlid={-110} texti="Skurður" flokkur="lina" />}
    </Suspense></Strigi>
  </Leiksvid>
}
