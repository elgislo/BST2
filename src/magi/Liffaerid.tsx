import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import type { Hlutur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { GERD, Lag, Magaop, MJO, Nagrannar, Opinn, Sar, UTAN } from './efni'
import { HVILD, PORT, utan, type P3, type Skelval } from './form'

type Syn = 'utan' | 'login' | 'inni'
const st = (s: number, h: number, a = 0.03): P3 => utan(s, h, HVILD, undefined, a).toArray() as P3
export const HLUTAR: (Hlutur & { l: string; p: P3; hit: (s: number, h: number) => boolean })[] = [
  { id: 'botn', n: 'Magabotn', l: 'fundus gastricus', p: st(0.1, 5.4), hit: (s) => s < 0.17, x: 'Geymir mat. Fáar bylgjur ná hingað, svo maturinn liggur hér að mestu kyrr. Þetta er hvelfingin efst í maganum, ofan við magaopið, þótt nafnið bendi til annars.', b: 'Gr 310; 464, 465' },
  { id: 'op', n: 'Magaop', l: 'cardia', p: st(0.17, 1.5), hit: (s, h) => s < 0.28 && Math.abs(h - 1.7) < 0.8, x: 'Hér kemur maturinn inn úr vélindanu. Hringvöðvi neðst í vélindanu er spenntur á milli þess sem við kyngjum og heldur súru magainnihaldinu niðri. Bregðist hann kemst sýran upp og særir vélindað, sem þolir hana illa.', b: 'Gr 310; Gu 765' },
  { id: 'bolur', n: 'Magabolur', l: 'corpus gastricum', p: st(0.42, 0.1), hit: (s) => s < 0.66, x: 'Býr til magasýruna og hnoðar matinn. Hér eru kirtlarnir sem mynda sýruna og hér byrja flestar bylgjurnar, á 15 til 20 sekúndna fresti. Þetta er stærsti hluti magans.', b: 'Gr 310; Gu 766, 777; 465' },
  { id: 'hellir', n: 'Portvarðarhluti', l: 'antrum pyloricum', p: st(0.76, 5.9), hit: (s) => s < 0.86, x: 'Malar matinn og ýtir honum að portverðinum. Bylgjurnar eru sterkastar hér. Of stórir bitar kastast til baka upp í bolinn og hnoðast aftur. Kirtlarnir losa slím og hormónið gastrín, sem eykur sýruna.', b: 'Gu 766, 767, 777; 466' },
  { id: 'port', n: 'Portvörður', l: 'pylorus', p: st(PORT, 0.2), hit: () => true, x: 'Hleypir aðeins þunnu mauki niður í skeifugörnina, um 3 ml í einu. Annars fengi hún meira en hún ræður við. Hringvöðvinn er 50 til 100% þykkari en vöðvinn ofar og er næstum alltaf dálítið spenntur.', b: 'Gr 311; Gu 767; 466' },
  { id: 'minni', n: 'Lesser curvature', l: 'curvatura minor', p: st(0.5, 1.57), hit: () => false, x: 'Hér festist minni netjan sem tengir magann við lifrina. Þetta er stutti, innhverfi kanturinn.', b: 'Gr 311, 312' },
  { id: 'staerri', n: 'Greater curvature', l: 'curvatura major', p: st(0.5, 4.71), hit: () => false, x: 'Hér festist stóra netjan sem hangir niður yfir þarmana. Þetta er langi, úthverfi kanturinn.', b: 'Gr 311' },
]
/** Hluturinn undir punkti á veggnum (s, h). Portvörðurinn tekur allt sem er neðst og eftir stendur. */
const finna = (s: number, h: number) => HLUTAR.find((x) => x.hit(s, h))!.id
const LOG: { id: string; n: string; l: string; x: string; b: string; gerd: keyof typeof GERD; thr: 0 | 1 | 2 | 3; gl: number; d: number }[] = [
  { id: 'hala', n: 'Hála', l: 'tunica serosa', gerd: 'hala', thr: 0, gl: 1.3, d: 0, x: 'Þunn og hál himna yst, hluti af lífhimnunni. Maginn rennur því auðveldlega við líffærin í kring.', b: '465' },
  { id: 'lang', n: 'Langvöðvalag', l: 'stratum longitudinale', gerd: 'lang', thr: 1, gl: 1.02, d: 0.07, x: 'Þræðirnir liggja eftir endilöngum maganum. Þetta er ysta vöðvalagið.', b: '465, 466' },
  { id: 'hring', n: 'Hringvöðvalag', l: 'stratum circulare', gerd: 'hring', thr: 2, gl: 0.74, d: 0.15, x: 'Þræðirnir liggja hringinn og þrengja magann. Neðst þykknar lagið og verður að hringvöðva portvarðarins.', b: 'Gr 311; Gu 767; 465' },
  { id: 'ska', n: 'Skávöðvalag', l: 'fibrae obliquae', gerd: 'ska', thr: 3, gl: 0.48, d: 0.23, x: 'Þetta lag er aðeins í maganum. Annars staðar í meltingarveginum eru vöðvalögin tvö, hér eru þau þrjú.', b: '465' },
  { id: 'und', n: 'Slímhúðarbeður', l: 'tela submucosa', gerd: 'und', thr: 0, gl: 0.24, d: 0.31, x: 'Laus bandvefur með æðum og taugum. Hann tengir slímhúðina við vöðvana.', b: '465, 466' },
  { id: 'slim', n: 'Slímhúð', l: 'tunica mucosa', gerd: 'slim', thr: 0, gl: 0, d: 0.39, x: 'Innsta lagið. Það leggst í stórar fellingar þegar maginn er tómur og í því eru milljónir kirtla.', b: 'Gu 777; 464' },
]
const offs = (d: number): Skelval['geisli'] => (_s, _h, R) => R - Math.min(d, R * (d / 0.8))
const TAU = Math.PI * 2
/** Lögin flett eitt af öðru, eins og laukur. */
function Login({ valid, onVelja }: { valid: string; onVelja: (id: string) => void }) {
  return <group>{LOG.map((l, i) => { const fullt = l.gl === 0, h: [number, number] = fullt ? [0, TAU] : [l.gl, TAU - l.gl]
    return <group key={l.id}>
      <Lag val={{ geisli: offs(l.d), h }} gerd={GERD[l.gerd]} thradur={l.thr} valid={valid === l.id} onVelja={() => onVelja(l.id)} />
      {!fullt && h.map((x) => <Sar key={x} h={x} ytri={offs(l.d)} inn={offs(LOG[i + 1].d)} gerd={GERD[l.gerd]} />)}
    </group> })}</group>
}
const INNLIT: Record<string, { n: string; x: string; b: string }> = {
  fell: { n: 'Magafellingar', x: 'Þegar maginn er tómur leggst slímhúðin í stórar fellingar. Þær sléttast út þegar hann fyllist og gefa honum rými til að stækka.', b: '464, 465' },
  port: { n: 'Hringvöðvi portvarðarins', x: 'Opið er oftast nógu vítt fyrir vatn og þunnan vökva. Matarbitar komast ekki í gegn fyrr en þeir eru orðnir að mauki.', b: 'Gu 767' },
}
export const HORN: Record<Syn, Horn> = { utan: { fra: [1.4, 1.2, MJO ? 24 : 14], a: [0, MJO ? -2.6 : 0.1, 0.2] }, login: { fra: [1.6, 2.2, MJO ? 21 : 12.6], a: [MJO ? -0.7 : 0, MJO ? -0.8 : 0, 0.2] }, inni: { fra: [2.6, 2.2, MJO ? 21 : 12.4], a: [MJO ? -0.7 : 0, MJO ? -0.8 : 0, 0.2] } }
/** Nöfnin á hlutunum. Með `alla` sést hvert nafn, annars aðeins það sem er valið. Með `spurt` er nafnið falið með spurningarmerki. */
export function Nafnasyn({ valid, alla, spurt = false, onSmell }: { valid: string | null; alla: boolean; spurt?: boolean; onSmell: (id: string) => void }) {
  return <Nofn listi={HLUTAR.filter((h) => alla || h.id === valid).map((h) => ({ id: h.id, p: h.p, texti: spurt ? '?' : h.n, bent: h.id === valid }))} onSmell={onSmell} jadar={44} />
}
/** Maginn utan frá. Smellur á vegginn segir hvaða hluti er þar. Notað í kynningunni og í nafnaleiknum. */
export function Utan({ onVelja }: { onVelja: (id: string) => void }) {
  return <group><Lag val={{ geisli: UTAN }} gerd={GERD.hala} onVelja={(a, b) => onVelja(finna(a, b))} /><Nagrannar /></group>
}
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['utan', 'login', 'inni'] as const, 'utan')), [valid, setValid] = useState('allt'), [lag, setLag] = useState('hala'), [inni, setInni] = useState('fell')
  const v = HLUTAR.find((h) => h.id === valid), L = LOG.find((l) => l.id === lag)!, I = INNLIT[inni]
  // Sami hlutur smelltur aftur fer í heildina.
  const smella = (id: string) => setValid(id === valid ? 'allt' : id)
  const blad = <><Takkar merki="Sýn á magann" kostir={[['utan', 'Utan frá'], ['login', 'Lögin'], ['inni', 'Að innan']]} gildi={syn} velja={(s) => { setSyn(s); setValid('allt') }} />
    {syn === 'utan' ? <>{v ? <><h2>{v.n}</h2><p className="latina">{v.l}</p><Mal>{v.x} <H b={v.b} /></Mal></>
      : <><h2>Maginn geymir matinn og breytir honum í mauk</h2>
        <Mal>Við borðum hraðar en þarmarnir ná að melta. Maginn geymir því matinn, blandar hann súrum magasafa og hleypir litlu í einu niður í skeifugörnina. Sýran drepur margar bakteríur og ensímið pepsín byrjar að melta prótein. <H b="464, 465, 466" /></Mal>
        <Mal>Maginn er J-laga og víðasti hluti meltingarvegarins. Hann liggur ofarlega í kviðnum, beint undir þindinni, á milli vélindans og skeifugarnarinnar. Hann slaknar þegar hann fyllist og rúmar 0,8 til 1,5 lítra áður en þrýstingurinn fer að hækka. <H b="Gr 310; Gu 766; 464" /></Mal></>}
      {MJO && <Takkar merki="Hlutar" kostir={[['allt', 'Allur maginn'], ...HLUTAR.map((h) => [h.id, h.n] as [string, string])]} gildi={valid} velja={setValid} />}
      {!MJO && v && <div className="takkar s-val"><button type="button" onClick={() => setValid('allt')}>Allur maginn</button></div>}
      {!v && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir.</Mal>}</>
      : syn === 'login' ? <><h2>{L.n}</h2><p className="latina">{L.l}</p><Mal>{L.x} <H b={L.b} /></Mal><Takkar merki="Lag í magaveggnum" kostir={LOG.map((l) => [l.id, l.n] as [string, string])} gildi={lag} velja={setLag} /><Mal className="smatt">Lögin eru sýnd þykkari en þau eru, svo þræðirnir sjáist.</Mal></>
        : <><h2>{I.n}</h2><Mal>{I.x} <H b={I.b} /></Mal><Takkar merki="Hluti að innan" kostir={Object.entries(INNLIT).map(([k, x]) => [k, x.n] as [string, string])} gildi={inni} velja={setInni} /></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${valid}${lag}${inni}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} lysing="Maginn í þrívídd"><Suspense fallback={null}>
      {syn === 'utan' && <group><Utan onVelja={smella} /><Nafnasyn valid={valid} alla={!MJO} onSmell={smella} /></group>}
      {syn === 'login' && <group><Login valid={lag} onVelja={setLag} /><Nagrannar /></group>}
      {syn === 'inni' && <group><Opinn stada={() => TOMUR} onVelja={(a) => setInni(a > 0.84 ? 'port' : 'fell')} /><Magaop stada={() => TOMUR} /><Nagrannar opin /></group>}
    </Suspense></Strigi>
  </Leiksvid>
}
const TOMUR = { ...HVILD, fylling: 0.3 }
