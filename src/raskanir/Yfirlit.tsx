import { lazy, type ComponentType } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Vissumerki } from '../components/Vissumerki'
import type { Vissa } from '../heilkenni/gerd'
import type { Syn, Stada } from '../sjukdomar/Syn'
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
export const yfirlit = { n: 'Hvað er röskun?', skref: SKREF.map((s) => s.t), syn: ({ i, stig, breyta }: Omit<Stada, 's'>): Syn => {
  const s = SKREF[i], v = Math.min(stig, s.k.length - 1), k = s.k[v]
  return { horn: HORN, sena: <s.S key={s.t} v={v} />, blad: <>
    <div className="valkostir i-rod">{s.k.map((x, n) => <button key={x.n} type="button" aria-pressed={n === v} onClick={() => breyta({ stig: n })}>{x.n}</button>)}</div>
    <div aria-live="polite">{k.vissa && <Vissumerki v={k.vissa} />}<h2>{k.h}</h2><Mal>{k.x} <H b={k.b} r={k.r} /></Mal></div>{s.smatt && <Mal className="smatt">{s.smatt}</Mal>}</> }
} }
