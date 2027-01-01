import { useEffect, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { leidir, N } from '../hjarta/blod'
import { FASAR, FLAEDI, FRAMAN, LEID, NOFN, PROFHLUTAR, RAFBOD, YFIRLIT, type Skref } from '../hjarta/gogn'
import { Hjartamynd, type SenuStada } from '../hjarta/HjartaSena'
import { LITIR, Rit, useHljod } from '../hjarta/Hjarta'
import { astand, klukka, lengd, rummal, type Bilun, type Fasi } from '../hjarta/hringur'
import type { Horn } from '../svid/Leiksvid'
import * as A from './hjartastraumar'
import { litill as LITILL, stokka, stutt } from './hjalp'
import type { Grunnur, Spjald as Sp, Syn } from './Kaflasimi'

/** Spjöldin í Hjartanu fyrir síma. */
export interface Stada extends Grunnur { opid: boolean; gegn: boolean; valid: string; puls: number; hljod: boolean; stopp: boolean; /** Hringurinn: fasinn og staðurinn í slaginu. */ fasi: Fasi; t: number; /** Flugið. */ stod: number; /** Leikirnir. */ rod: string[]; svar: string; stig: number; kostir: string[] }
export const TOMT: Stada = { a: '', n: 0, l: [], snert: false, opid: false, gegn: false, valid: '', puls: 75, hljod: false, stopp: false, fasi: 'slokun', t: 0, stod: 0, rod: [], svar: '', stig: 0, kostir: [] }
type Spjald = Sp<Stada>
type Set = (b: Partial<Stada>) => void
export const HLUTAR = ['Líffærið', 'Blóðflæðið', 'Rafboðið', 'Hjartahringurinn', 'Prófaðu þig']

/** Hólfsheitin sem annars eru eins og veggurinn. */
const holf = (n: string) => n.replace(/gattveggur$/, 'gatt')

const SENA: SenuStada = { ham: 'hlutar', valid: null, opid: false, allt: false, flug: false, hofn: false, bil: null }
const FLUG = { current: 0 }
/** Hraði slagsins, púlsinn og bilunin á þessu spjaldi. */
function Slag({ hradi, puls = 75, bilun = '', stopp = false, hljod = false }: { hradi: number; puls?: number; bilun?: Bilun; stopp?: boolean; hljod?: boolean }) {
  useEffect(() => { Object.assign(klukka, { hradi, pulsslog: puls, bilun, stopp }) }, [hradi, puls, bilun, stopp])
  useEffect(() => () => { Object.assign(klukka, { hradi: 1, pulsslog: 75, bilun: '', stopp: false }) }, [])
  useHljod(hljod)
  return null
}
const ekkert = () => {}
type Slagstilling = Parameters<typeof Slag>[0]
const mynd = (syn: Partial<SenuStada>, horn: Horn, slag: Slagstilling, onVelja?: (n: string) => void, faersla: (i: number) => void = ekkert): Omit<Syn, 't' | 'x' | 'meira'> => ({
  sena: 'hjarta', svif: syn.flug ? 0 : 0.6, horn, maela: false, min: 0.8, max: 12, ljomi: syn.ham === 'rafbod' ? 0.4 : 0.22, mynd: <><Hjartamynd s={{ ...SENA, ...syn }} horn={horn} onVelja={onVelja} flug={FLUG} faersla={faersla} /><Slag {...slag} /></>,
})
/** Lína sem segir hvað hjartað er að gera núna. */
function Nuna() {
  const [f, setF] = useState<Fasi>(() => astand().fasi)
  useEffect(() => { const id = setInterval(() => setF(astand().fasi), 40); return () => clearInterval(id) }, [])
  const T: Record<Fasi, string> = { slokun: 'Slaknar. Blóð rennur í hvolfin', gattir: 'Gáttir dragast saman', hvolf: 'Hvolf dragast saman. Blóð fer út' }
  return <p className="n-nuna" style={{ color: LITIR[f] }}>{T[f]}</p>
}
/** Hornið á hlutann sem er valinn. */
const aHlut = (n: string) => FLAEDI.find((x) => x.valid === n || x.holf === n)?.horn ?? YFIRLIT
const Um = ({ n }: { n: string }) => { const v = NOFN[n]; return <Mal><b>{v.nafn}</b>{v.latina && <i> {v.latina}</i>}. {v.x} <H b={v.b} /></Mal> }
const SMATT = <Mal className="smatt">Blá blóðkorn eru súrefnissnauð og rauð súrefnisrík.</Mal>
const NUNAUM = <><h3>Í hverju slagi</h3><Mal><b>Hjartað slakar á.</b> Blóð rennur um opnar AV-lokur niður í hvolfin.</Mal><Mal><b>Gáttir dragast saman.</b> Síðasta blóðið þrýstist niður í hvolfin.</Mal><Mal><b>Hvolf dragast saman.</b> AV-lokur lokast og blóð fer út um hálfmánalokur.</Mal></>

const gegn = (s: Stada, set: Set): [string, boolean, () => void] => ['Gegnsætt', s.gegn, () => set({ gegn: !s.gegn })]
const BLODTEXTI: Record<number, string> = { 1: 'Blóð hefur safnast í gáttina. Um leið og þrýstingurinn í hvolfinu fellur ýtir það lokunni opinni og streymir niður.' }
const flaedi = (x: Skref, i: number): Spjald => ({ id: `blod-${i + 1}`, h: 1, n: x.k!, f: (s, set) => ({
  t: x.t, x: BLODTEXTI[i] ?? stutt(x.x), ...mynd({ ham: 'flaedi', bil: i, valid: x.valid, opid: s.gegn, allt: s.gegn }, x.horn, { hradi: 0.5 }), svif: 0.3, straumar: A.blodskref[i],
  inn: <Nuna />, rofar: [gegn(s, set)], meira: <><Mal>{x.x} <H b={x.b} /></Mal>{x.valid && x.valid !== x.holf && <Um n={x.valid} />}{x.holf && <Um n={x.holf} />}{SMATT}{NUNAUM}</> }) })
const RIT = <div className="n-rit"><Rit skrubba={false} /></div>
const RITUM = <Mal className="smatt">Sýnt á tíunda hluta hraðans. Leiðslukerfið er teiknað eftir lýsingu bókarinnar. Línuritið fylgir sömu klukku.</Mal>
const BODHORN = RAFBOD.map((r) => r.horn)
/** Styttri texti þar sem fyrstu setningarnar duga ekki einar. */
const BODTEXTI: Record<number, string> = { 0: 'Hér kviknar boð af sjálfu sér 70 til 80 sinnum á mínútu, oftar en annars staðar. Því ræður hnúturinn taktinum.', 2: 'Hér tefst boðið um rúmlega 0,1 sekúndu. Á meðan tæma gáttirnar sig, áður en hvolfin dragast saman.' }
/** Nær hjartanu, því línuritið tekur sitt pláss. */
const HRINGHORN: Horn = { a: YFIRLIT.a, fra: [YFIRLIT.fra[0] * 0.76, YFIRLIT.fra[1] * 0.76, YFIRLIT.fra[2] * 0.76] }
const rafbod = (x: Skref, i: number): Spjald => ({ id: `bod-${i + 1}`, h: 2, n: x.t, f: () => ({ t: x.t, x: BODTEXTI[i] ?? stutt(x.x), ...mynd({ ham: 'rafbod', valid: x.valid }, BODHORN[i], { hradi: 0.1 }), straumar: A.bodskref[i], inn: RIT, visa: 'Línuritið fylgir boðinu', meira: <><Mal>{x.x} <H b={x.b} /></Mal>{RITUM}</> }) })

/** Les stöðuna í slaginu svo textinn fylgi. */
function Lesa({ set }: { set: Set }) { useEffect(() => { const id = setInterval(() => { if (!klukka.stopp) set({ fasi: astand().fasi, t: klukka.t / lengd() }) }, 60); return () => clearInterval(id) }, []); return null }
function Blodmagn() {
  const [ml, setMl] = useState(() => rummal())
  useEffect(() => { const id = setInterval(() => setMl(rummal()), 50); return () => clearInterval(id) }, [])
  return <p className="n-magn"><span>Blóð í hvoru hvolfi</span><b>{Math.round(ml)} mL</b><i><u style={{ width: `${(ml / 130) * 100}%` }} /></i></p>
}
const hringur = (s: Stada, set: Set, bilun: Bilun): Omit<Syn, 't' | 'x' | 'meira'> => { const m = mynd({ ham: 'hringur', opid: true }, HRINGHORN, { hradi: 0.25, bilun, stopp: s.stopp }); return { ...m, straumar: A.blod, mynd: <>{m.mynd}<Lesa set={set} /></>, inn: <div className="n-rit"><Blodmagn /><Rit skrubba /></div>, snua: true,
  draga: { ord: 'Dragðu slagið fram og til baka', v: s.t, gildi: bilun ? 'Gáttirnar titra' : FASAR[s.fasi].t, set: (v) => { klukka.stopp = true; klukka.t = Math.min(0.999, v) * lengd(); set({ stopp: true, t: v, fasi: astand().fasi }) } }, rofar: [[s.stopp ? 'Spila' : 'Stöðva', false, () => set({ stopp: !s.stopp })]] } }
const HRINGUM = <><Mal className="smatt">Eitt slag í hvíld tekur 0,8 sekúndur. Á þeim tíma þarf hjartað bæði að fyllast og tæmast. <H b="Gu 105; 362" /></Mal><Mal className="smatt">Rúmmálið milli mældra gilda bókarinnar er teiknað.</Mal></>

/** Finndu hlutann: öll tólf nöfnin. */
const nyLeit = (): Partial<Stada> => ({ rod: stokka(PROFHLUTAR), n: 0, svar: '', stig: 0, valid: '' })
/** Hvert fer blóðið næst? */
const kostir = (n: number) => { const r = LEID[n + 1]; return r ? stokka([r, ...stokka(LEID.filter((x) => x !== r && x !== LEID[n])).slice(0, 2)]) : [] }
const STADIR = [0, 1, 2, 2, 3, 3, 4, 4, 5, 6, 6, 7]

export const SPJOLD: Spjald[] = [
  { id: 'hjartad', h: 0, n: 'Hjartað', f: (s, set) => {
    const v = s.valid ? NOFN[s.valid] : null
    return { t: v ? v.nafn : 'Hjartað er tvær dælur', x: v ? stutt(v.x) : 'Hægri helmingurinn sendir blóðið til lungnanna eftir súrefni og sá vinstri út um allan líkamann. Ýttu á hluta.',
      ...mynd({ valid: s.valid || null, opid: s.opid || s.gegn, allt: s.gegn }, v && !s.opid && !s.gegn ? aHlut(s.valid) : s.opid || s.gegn ? YFIRLIT : FRAMAN, { hradi: 1 }, (n) => set({ valid: n === s.valid ? '' : n })),
      rofar: [...(v ? [['Allt hjartað', false, () => set({ valid: '' })] as [string, boolean, () => void]] : []), [s.opid ? 'Loka hjartanu' : 'Skera í tvennt', s.opid, () => set({ opid: !s.opid, gegn: false, valid: '' })], gegn(s, set)],
      meira: v ? <Um n={s.valid} /> : <><Mal>Hægri helmingurinn sendir blóðið til lungnanna eftir súrefni og sá vinstri út um allan líkamann. Í hvorum helmingi er gátt sem tekur við blóðinu og hvolf sem dælir því áfram. <H b="Gu 101" /></Mal><Mal>Það liggur á milli lungnanna, á bak við bringubeinið. Hætti það að dæla fær heilinn ekkert blóð og fólk missir meðvitund á 5 til 10 sekúndum. <H b="Gr 128" r={['whinnery13', 'anoxia24']} /></Mal><Mal className="smatt">Ýttu á hluta til að sjá hvað hann gerir. Veggurinn opnast þar sem þú ýtir.</Mal></> } } },
  { id: 'puls', h: 0, n: 'Púlsinn og hljóðið', f: (s, set) => ({ t: 'Lokurnar búa til hljóðið', x: 'Þú heyrir lúbb þegar AV-lokurnar skellast aftur og dúbb þegar hálfmánalokurnar lokast. Breyttu púlsinum og kveiktu á hljóðinu.', ...mynd({ opid: true }, YFIRLIT, { hradi: 1, puls: s.puls, hljod: s.hljod }), straumar: A.blod, snua: true,
    draga: { ord: 'Breyttu púlsinum', v: (s.puls - 50) / 70, gildi: `${s.puls} slög á mínútu`, endar: ['50', '120'], set: (v) => set({ puls: Math.round(50 + v * 70) }) }, rofar: [['Hljóð', s.hljod, () => set({ hljod: !s.hljod })]],
    meira: <><Mal>Blóðið skellur á strekktum lokunum og kastast til baka. Titringurinn sem þá verður berst út í brjóstvegginn. <H b="Gu 265" /></Mal><Mal className="smatt">Hljóðið er búið til í símanum.</Mal></> }) },
  { id: 'blodid', h: 1, n: 'Blóðið', f: (s, set) => ({ t: 'Blóðið fer alltaf sömu leið', x: 'Lokurnar hleypa því aðeins í aðra áttina. Ef loka lekur rennur hluti þess til baka.', ...mynd({ ham: 'flaedi', valid: s.valid || null, opid: s.gegn, allt: s.gegn }, s.valid && !s.gegn ? aHlut(s.valid) : s.gegn ? YFIRLIT : FRAMAN, { hradi: 0.5 }, (n) => set({ valid: n === s.valid ? '' : n })), straumar: A.blod, inn: <Nuna />, rofar: [gegn(s, set)],
    meira: <><Mal>Blóðið fer alltaf sömu leið, því lokurnar hleypa því aðeins í aðra áttina. Leki loka rennur hluti þess til baka og hjartað þarf að dæla honum aftur. <H b="Gu 106, 268" /></Mal>{s.valid && <Um n={s.valid} />}{SMATT}{NUNAUM}</> }) },
  ...FLAEDI.map(flaedi),
  { id: 'flug', h: 1, n: 'Fljúgðu með blóðinu', fra: () => { FLUG.current = 0; return {} }, f: (s, set) => { const x = FLAEDI[s.stod], g = leidir[0].hlid, m = [g.gatt - 20, g.thri - 14, g.lungna - 40, g.lungna + 40, g.vgatt - 30, g.mitur - 16, g.osaed - 60, g.osaed + 14]
    return { t: x.t, x: BLODTEXTI[s.stod] ?? stutt(x.x), ...mynd({ ham: 'flaedi', bil: s.stod, flug: true }, x.horn, { hradi: 0.6, stopp: s.stopp }, undefined, (i) => { let r = 0; m.forEach((v, j) => { if (i >= v) r = j }); set({ stod: i > N ? 0 : r }) }), hreint: true, straumar: [],
      rofar: [[s.stopp ? 'Halda áfram' : 'Staldra við', s.stopp, () => set({ stopp: !s.stopp })], ['Byrja aftur', false, () => { FLUG.current = 0; set({ stopp: false, stod: 0 }) }]], meira: <Mal>{x.x} <H b={x.b} /></Mal> } } },
  { id: 'bodid', h: 2, n: 'Hvað lætur hjartað slá?', f: () => ({ t: 'Hjartað ræsir sig sjálft', x: 'Sérhæfðar vöðvafrumur kveikja boð aftur og aftur. Gáttirnar dragast fyrst saman og hvolfin rétt á eftir.', ...mynd({ ham: 'rafbod' }, FRAMAN, { hradi: 0.1 }), straumar: A.bod, inn: RIT, visa: 'Línuritið fylgir boðinu', meira: <><Mal>Hjartað ræsir sig sjálft. Sérhæfðar vöðvafrumur kveikja boð aftur og aftur og aðrar bera það hratt um hjartað. Röðin skiptir öllu: gáttirnar fyrst og hvolfin rétt á eftir. <H b="Gu 115" /></Mal>{RITUM}</> }) },
  ...RAFBOD.map(rafbod),
  { id: 'hvad-ef-sa', h: 2, n: 'Hvað ef SA-hnúturinn þagnar?', f: (s, set) => { const b = s.a === 'sa'
    return { t: b ? 'AV-hnúturinn tekur við' : 'Hvað ef SA-hnúturinn þagnar?', x: b ? 'Hann kveikir á sér 40 til 60 sinnum á mínútu. Hjartað slær áfram en hægar og P-takkinn hverfur af línuritinu.' : 'Venjulega er SA-hnúturinn alltaf á undan öðrum. Þaggaðu niður í honum og fylgstu með línuritinu.',
      ...mynd({ ham: 'rafbod', valid: b ? 'av' : 'sa' }, FRAMAN, { hradi: 0.1, bilun: b ? 'sa' : '' }), straumar: b ? A.bodAnSA : A.bod, inn: RIT, takki: [b ? 'Kveikja aftur á hnútnum' : 'Þagga niður í hnútnum', () => set({ a: b ? '' : 'sa' })],
      meira: <><Mal>Þá tekur AV-hnúturinn við. Hann getur líka kveikt á sér sjálfur, en aðeins 40 til 60 sinnum á mínútu. Venjulega er SA-hnúturinn alltaf á undan honum. <H b="Gu 119" /></Mal><Mal>Hjartað slær því áfram, en hægar. Gáttirnar standa kyrrar og P-takkinn hverfur af línuritinu. Þetta er sjaldgæft. <H b="Gu 144" /></Mal>{RITUM}</> } } },
  { id: 'hvad-ef-av', h: 2, n: 'Hvað ef boðið kemst ekki niður?', f: (s, set) => { const b = s.a === 'av'
    return { t: b ? 'Hvolfin slá ein og hægt' : 'Hvað ef boðið kemst ekki niður?', x: b ? 'Gáttirnar slá á sínum hraða. Purkinje-þræðirnir taka við í hvolfunum og slá 15 til 40 sinnum á mínútu.' : 'AV-hnúturinn er eina leiðin niður í hvolfin. Stöðvaðu boðið þar.',
      ...mynd({ ham: 'rafbod', valid: 'av' }, FRAMAN, { hradi: 0.1, bilun: b ? 'av' : '' }), straumar: b ? A.bodAnAV : A.bod, inn: RIT, takki: [b ? 'Opna leiðina aftur' : 'Stöðva boðið', () => set({ a: b ? '' : 'av' })],
      meira: <><Mal>Gáttirnar slá áfram á sínum hraða en boðið stoppar hjá AV-hnútnum. Purkinje-þræðirnir í hvolfunum taka þá við og slá 15 til 40 sinnum á mínútu, óháð gáttunum. <H b="Gu 119, 145" /></Mal><Mal>Það tekur þá 5 til 20 sekúndur að fara af stað. Á meðan fær heilinn ekkert blóð og það líður yfir fólk. Þetta gerist til dæmis þegar kransæð þrengist eða ör þrýstir á leiðina. Flestir fá gangráð. <H b="Gu 119, 144, 145" /></Mal>{RITUM}</> } } },
  { id: 'hringurinn', h: 3, n: 'Eitt slag', f: (s, set) => { const f = FASAR[s.fasi]; return { t: f.t, x: stutt(f.x, 125), ...hringur(s, set, ''), meira: <>{(['slokun', 'gattir', 'hvolf'] as Fasi[]).map((k) => <Mal key={k}><b>{FASAR[k].t}.</b> {FASAR[k].x} <H b={FASAR[k].b} r={FASAR[k].r} /></Mal>)}{HRINGUM}</> } } },
  { id: 'tif', h: 3, n: 'Hvað ef gáttirnar titra?', f: (s, set) => { const b = s.a === 'tif', m = hringur(s, set, b ? 'tif' : ''); return { t: b ? 'Gáttirnar titra' : 'Hvað ef gáttirnar titra?', x: b ? 'Boðin hringsóla um gáttirnar. Blóðið rennur aðeins sjálft niður og hjartað dælir 20 til 30% minna.' : 'Gáttirnar bæta síðasta blóðinu við rétt fyrir slagið. Láttu þær titra og berðu saman hve fullt hvolfið verður.', ...m, rofar: [...m.rofar!, [b ? 'Láta þær slá' : 'Láta þær titra', b, () => set({ a: b ? '' : 'tif' })]],
    meira: <><Mal>Rafboðin hringsóla um gáttirnar svo þær titra í stað þess að dragast saman. Blóðið rennur þá aðeins sjálft niður og hjartað dælir 20 til 30% minna. <H b="Gu 152" /></Mal><Mal>Þetta heitir gáttatif. Fólk getur lifað með því árum saman, en púlsinn verður óreglulegur. Blóðið stendur kyrrt í gáttunum og getur storknað þar. <H b="Gu 152; Ro 86, 87" /></Mal>{HRINGUM}</> } } },
  { id: 'finna', h: 4, n: 'Finndu hlutann', fra: nyLeit, f: (s, set) => {
    const nu = s.rod[s.n], buid = s.n >= s.rod.length, v = nu ? NOFN[nu] : null, rett = s.svar === nu
    return { t: buid ? `${s.stig} af ${s.rod.length} rétt` : !s.svar ? `Ýttu á: ${LITILL(v!.nafn)}` : rett ? `Rétt, ${LITILL(v!.nafn)}` : `Þetta var ${LITILL(NOFN[s.svar]?.nafn ?? 'annar hluti')}`, x: buid ? 'Allir hlutarnir eru búnir.' : !s.svar ? `Hluti ${s.n + 1} af ${s.rod.length}. ${s.stig} rétt.` : rett ? stutt(v!.x) : `Rétti hlutinn lýsist upp: ${LITILL(v!.nafn)}.`,
      ...mynd({ ham: 'prof', opid: true, valid: s.valid || null, hofn: !s.svar }, YFIRLIT, { hradi: 1 }, buid || s.svar ? undefined : (n) => { const m = holf(n); set({ svar: m, valid: nu, stig: s.stig + (m === nu ? 1 : 0) }) }),
      ...(buid ? { takki: ['Byrja aftur', () => set(nyLeit())] as [string, () => void] } : s.svar ? { takki: [s.n === s.rod.length - 1 ? 'Sjá stigin' : 'Næsti hluti', () => set({ n: s.n + 1, svar: '', valid: '' })] as [string, () => void] } : { visa: 'Snúðu hjartanu og ýttu á hlutann' }),
      meira: v && s.svar ? <Um n={nu} /> : <Mal>Ýttu á réttan stað á hjartanu. Hér eru tólf hlutar: fjögur hólf, fjórar lokur og fjórar stórar æðar.</Mal> } } },
  { id: 'naest', h: 4, n: 'Hvert næst?', fra: () => ({ n: 0, stig: 0, svar: '', kostir: kostir(0) }), f: (s, set) => {
    const buid = s.n >= LEID.length - 1, nu = LEID[s.n], r = LEID[s.n + 1]
    const svara = (x: string) => { if (x === r) set({ n: s.n + 1, stig: s.stig + (s.svar ? 0 : 1), svar: '', kostir: kostir(s.n + 1) }); else set({ svar: x }) }
    return { t: buid ? 'Hringnum er lokað' : `Blóðið er hér: ${LITILL(NOFN[nu].nafn)}`, x: buid ? `${s.stig} af ${LEID.length - 1} rétt í fyrstu tilraun. Úr ósæðinni fer blóðið um líkamann og aftur í hægri gátt.` : s.svar ? 'Ekki þangað. Reyndu aftur.' : `Hvert fer það næst? Skref ${s.n + 1} af ${LEID.length - 1}.`,
      ...mynd({ ham: 'prof', valid: nu, bil: STADIR[s.n] }, aHlut(nu), { hradi: 0.5 }), straumar: A.blodskref[STADIR[s.n]],
      ...(buid ? { takki: ['Byrja aftur', () => set({ n: 0, stig: 0, svar: '', kostir: kostir(0) })] as [string, () => void] } : { rofar: s.kostir.map((x): [string, boolean, () => void] => [NOFN[x].nafn.replace(' (tvíblöðkuloka)', ''), s.svar === x, () => svara(x)]) }),
      meira: <><Um n={nu} />{buid && <Mal>Úr ósæðinni fer blóðið um líkamann og aftur í hægri gátt. <H b="Gu 101" /></Mal>}</> } } },
]
