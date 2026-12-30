import { lazy, Suspense, useState, type ComponentType, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Vissumerki } from '../components/Vissumerki'
import type { Vissa } from '../heilkenni/gerd'
import { Takkar, undirslod } from '../lifur/efni'
import type { Aukaeigindi } from '../sjukdomar/Skrarkafli'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { HORN } from './horn'

const vefur = (n: 'Rofid' | 'Ordin' | 'Vissan' | 'Tankurinn') => lazy(async () => ({ default: (await import('./vefir/yfirlit'))[n] as ComponentType<{ v: number }> }))
interface Kostur { n: string; h: string; x: string; b?: string; r?: string[]; vissa?: Vissa }
const SKREF: { t: string; S: ComponentType<{ v: number }>; k: Kostur[]; smatt?: string }[] = [
  { t: 'Rófið', S: vefur('Rofid'), smatt: 'Skýringarmynd. Dreifingin er ekki mæling á einni ákveðinni röskun.', k: [
    { n: 'Gagnlegt', h: 'Ótti, sorg og vani eru gagnleg', x: 'Kvíði fyrir próf fær okkur til að lesa. Allir hafa þessi viðbrögð í einhverjum mæli.', b: 'Me 560' },
    { n: 'Nálægt mörkunum', h: 'Hvar liggja mörkin?', x: 'Engin blóðprufa sker úr um það. Mörkin eru samkomulag fagfólks og hafa færst til með árunum.', r: ['rask_yf_def'] },
    { n: 'Hamlar', h: 'Röskun hamlar lífinu', x: 'Talað er um röskun þegar einkennin valda verulegri vanlíðan eða skerða nám, vinnu eða tengsl. Væntanleg viðbrögð við missi teljast ekki röskun.', r: ['rask_yf_def', 'rask_yf_harm'] },
  ] },
  { t: 'Þrjú orð', S: vefur('Ordin'), smatt: 'Skilin eru ekki alltaf skörp og orðin eru stundum notuð hvert um annað.', k: [
    { n: 'Sjúkdómur', h: 'Þekkt skemmd eða orsök', x: 'Í Parkinsonsveiki deyja frumur í sortukjarna. Það sést í vefnum.', b: 'Ro 839' },
    { n: 'Röskun', h: 'Mynstur sem hamlar', x: 'Röskun er greind út frá líðan, hugsun og hegðun. Oft vinna mörg kerfi í heilanum öðruvísi saman en ekkert eitt er skemmt.', b: 'Me 603, 641', r: ['rask_yf_def'] },
    { n: 'Heilkenni', h: 'Einkenni sem fylgjast að', x: 'Heilkenni er safn einkenna sem koma oft saman. Orsökin getur verið þekkt, eins og í Downs-heilkenni, eða óþekkt.', b: 'Ro 237' },
  ] },
  { t: 'Vissumerkin', S: vefur('Vissan'), smatt: 'Merkin eru mat síðunnar á heimildunum sem vísað er í.', k: [
    { n: 'Vel staðfest', vissa: 'stadfest', h: 'Margar góðar rannsóknir', x: 'Ólíkir hópar hafa fundið það sama. Dæmi: órexínfrumur vantar í drómasýki af gerð 1.', b: 'Me 88' },
    { n: 'Líklegt', vissa: 'liklegt', h: 'Bendir flest í sömu átt', x: 'Góð rök eru fyrir því en eitthvað vantar upp á. Dæmi: ónæmiskerfið eyðir órexínfrumunum.', r: ['rask_dro_tfr'] },
    { n: 'Óvíst', vissa: 'ovist', h: 'Tilgáta', x: 'Fáar rannsóknir eða ósammála. Þá er best að muna að svarið getur breyst.' },
  ] },
  { t: 'Margt kemur saman', S: vefur('Tankurinn'), smatt: 'Skýringarmynd af hugmyndinni um næmi og álag. Hlutföllin eru misjöfn milli fólks og raskana.', k: [
    { n: 'Pláss eftir', h: 'Erfðir einar ráða ekki', x: 'Fólk fæðist misnæmt. Margir með mikið næmi fá aldrei einkenni.', r: ['rask_yf_gxe'] },
    { n: 'Flæðir yfir', h: 'Álagið bætist ofan á', x: 'Stór rannsókn á þunglyndi fann að erfðir og álag bættu hvort annað upp. Einkennin urðu meiri en búast mátti við af hvoru fyrir sig.', r: ['rask_yf_gxe'], vissa: 'liklegt' },
    { n: 'Lækkar aftur', h: 'Hægt er að lækka í tanknum', x: 'Svefn, stuðningur og meðferð lækka álagið þótt erfðirnar séu þær sömu. Ein röskun eykur líkur á annarri og því er oft hugað að fleiru en einu í einu.', r: ['rask_yf_como'] },
  ] },
]
/** Sýnin í slóðinni þegar flipinn opnast. */
const syn0 = <T extends string>(synir: T[]) => undirslod(synir, synir[0])
/** Sýnirnar og skrefin sem þær sýna. */
const SYNIR = { rofid: 0, ordin: 1, vissan: 2, tankurinn: 3 } as const
const LISTI = 'Raskanirnar'
/** Kosturinn sem er valinn fyrst í sýninni. Í Þrjú orð er það orð kaflans, Röskun. */
const FYRST: Partial<Record<keyof typeof SYNIR, number>> = { ordin: 1 }
/** Þrjú orð: sjúkdómur, röskun og heilkenni. Kynning hvers kafla sýnir hana með orð kaflans valið. 0 sjúkdómur, 1 röskun, 2 heilkenni. */
export const THRJU_ORD = { ...SKREF[1], horn: HORN }
/** Röðin neðst á síðunni með öllum röskununum: sömu sýnir og í kynningunni, og listinn valinn. */
export const RodListans = () => <Takkar merki="Sýn" kostir={[['rofid', SKREF[0].t], ['ordin', SKREF[1].t], ['listi', LISTI]]} gildi="listi" velja={(x) => { if (x !== 'listi') location.hash = `/raskanir/roskunin/${x}` }} />
/** Kynningin opnast á þessu: hvað röskun er, til hvers viðbrögðin eru og hvar þau eiga sér stað. */
const HEILD = { h: 'Gagnleg viðbrögð sem fara að hamla',
  x: <><Mal>Ótti, sorg og vani hjálpa okkur dags daglega. Þegar slík einkenni valda verulegri vanlíðan eða skerða nám, vinnu eða tengsl er talað um röskun. <H b="Me 560, 603" r={['rask_yf_def']} /></Mal>
    <Mal>Einkennin eiga upptök í heilanum, en hvað gerist þar er enn að miklu leyti óljóst. Engin blóðprufa eða mynd sker úr, svo röskun er greind út frá einkennunum. <H b="Me 120, 641" /></Mal></>,
  smatt: 'Veldu stað á rófinu og sjáðu hvar mörkin liggja. Skýringarmynd, dreifingin er ekki mæling á einni ákveðinni röskun.' }
/** Eitt efni í kynningunni. Sýnirnar eru í röðinni neðst og kostirnir koma á eftir textanum, eins og í Auganu. */
function Flipi({ synir, lysing, heild, ...R }: Aukaeigindi & { synir: (keyof typeof SYNIR)[]; lysing: string; /** Spjaldið áður en kostur er valinn, í fyrstu sýninni. */ heild?: { h: string; x: ReactNode; smatt: string } }) {
  const [syn, setSyn] = useState(() => undirslod(synir, synir[0])), [v, setV] = useState(() => heild && syn0(synir) === synir[0] ? -1 : FYRST[syn0(synir)] ?? 0), s = SKREF[SYNIR[syn]], k = v < 0 ? undefined : s.k[Math.min(v, s.k.length - 1)]
  return <Leiksvid {...R} lykill={`${syn}${v}`} blad={<>
    {synir.length > 1 && <Takkar merki="Sýn" kostir={[...synir.map((n) => [n, SKREF[SYNIR[n]].t] as [string, string]), ...(heild ? [['listi', LISTI] as [string, string]] : [])]} gildi={syn} velja={(x) => { if (x === 'listi') { R.onHam('listi'); return } setSyn(x as typeof syn); setV(heild && x === synir[0] ? -1 : FYRST[x as typeof syn] ?? 0) }} />}
    <div aria-live="polite">{k ? <>{k.vissa && <Vissumerki v={k.vissa} />}<h2>{k.h}</h2><Mal>{k.x} <H b={k.b} r={k.r} /></Mal></> : <><h2>{heild!.h}</h2>{heild!.x}</>}</div>
    <Takkar merki={s.t} kostir={s.k.map((x, n) => [String(n), x.n] as [string, string])} gildi={v < 0 ? null : String(v)} velja={(x) => setV(+x === v && heild && syn === synir[0] ? -1 : +x)} />
    {k && heild && syn === synir[0] && <div className="takkar"><button type="button" onClick={() => setV(-1)}>Hvað er röskun?</button></div>}
    {k ? s.smatt && <Mal className="smatt">{s.smatt}</Mal> : <Mal className="smatt">{heild!.smatt}</Mal>}</>}>
    <Strigi horn={HORN} hlidrun={0.1} ljomi={0.35} lysing={`${lysing}: ${s.t.toLowerCase()}${k ? `, ${k.n.toLowerCase()}` : ''}`}><Suspense fallback={null}><s.S key={s.t} v={Math.max(v, 0)} /></Suspense></Strigi>
    <p className="heimildarlina">Fræðsla, ekki greining.</p>
  </Leiksvid>
}
/** Flipar fremst í kaflanum, á undan listanum. Fyrsti flipinn er kynningin. */
export const KYNNING = [
  { id: 'roskunin', n: 'Röskunin', Sida: (R: Aukaeigindi) => <Flipi {...R} synir={['rofid', 'ordin']} lysing="Hvað er röskun" heild={HEILD} /> },
  { id: 'orsakir', n: 'Margt kemur saman', Sida: (R: Aukaeigindi) => <Flipi {...R} synir={['tankurinn']} lysing="Hvers vegna verður röskun" /> },
  { id: 'vissan', n: 'Vissumerkin', Sida: (R: Aukaeigindi) => <Flipi {...R} synir={['vissan']} lysing="Hve víst er það sem við vitum" /> },
]
