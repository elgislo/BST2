import { Suspense, useEffect, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { MJO, useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Merki } from '../../svid/Merki'
import { useTif } from '../sameiginlegt/tif'
import { AS, As, type Svaedi } from './As'
import { FO, Fotur } from './Fotur'
import { SU, Hryggur } from './Hryggur'
import { KJ, Kjalki } from './Kjalki'
import { MJ, Mjodm } from './Mjodm'
import { OND, Rif } from './Rif'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/beinagrind'
import '../stod.css'

type Ham = 'heild' | 'as' | 'hryggur' | 'rif' | 'kjalki' | 'mjodm' | 'fotur'
const simi = matchMedia('(max-width: 760px)').matches
const HORN: Record<Ham, Horn> = simi ? {
  heild: { fra: [0.9, 0.4, 27], a: [0.9, -2.1, 0] },
  as: { fra: [0.9, 0.4, 27], a: [0.9, -2.1, 0] }, hryggur: { fra: [0.8, 0.6, 28.5], a: [0.8, -2.1, 0] }, rif: { fra: [0.8, 0.6, 30], a: [0.8, -2.75, 0] },
  kjalki: { fra: [0.8, 0.4, 21], a: [0.8, -1.7, 0] }, mjodm: { fra: [0.8, 0.8, 22], a: [0.75, -2.2, 0] }, fotur: { fra: [0.75, 1.2, 15.5], a: [0.65, -2.15, 0] },
} : {
  heild: { fra: [0.4, 0.3, 13.4], a: [0, -0.05, 0] }, as: { fra: [0.4, 0.3, 13.4], a: [0, -0.05, 0] }, hryggur: { fra: [0.4, 0.8, 13], a: [0, -0.05, 0] }, rif: { fra: [0.4, 0.8, 12.4], a: [0, 0, 0] },
  kjalki: { fra: [0.4, 0.2, 10.2], a: [0, -0.1, 0] }, mjodm: { fra: [0.4, 0.7, 11.4], a: [0, -0.5, 0] }, fotur: { fra: [0.4, 1.5, 10.6], a: [0, -0.3, 0] },
}
const UM: Record<Svaedi, [string, number, string, string]> = {
  hofudkupa: ['Höfuðkúpa', 22, '8 bein umlykja heilann og 14 mynda andlitið. Aðeins kjálkinn hreyfist.', '123; Gr 842'],
  hryggur: ['Hryggur', 26, '24 lausir liðir, spjaldbein og rófubein. Hann ber höfuð og búk og ver mænuna.', '123, 132'],
  brjostkassi: ['Brjóstkassi', 25, '12 rifjapör og bringubein. Hann ver hjarta og lungu en þarf samt að geta þanist út.', '123; Gr 144'],
  axlargrind: ['Axlargrind', 4, 'Tvö viðbein og tvö herðablöð. Viðbeinið er eina beinið sem tengir handlegginn við búkinn, herðablaðið er hengt upp í vöðva.', '123; Gr 702'],
  armleggir: ['Armleggir', 6, 'Upphandleggur, öln og geislabein hvorum megin. Geislabeinið snýst um ölnina þegar lófanum er snúið.', '123'],
  hendur: ['Hendur', 54, '8 úlnliðsbein, 5 miðhandarbein og 14 kjúkur í hvorri hönd.', '123'],
  mjadmagrind: ['Mjaðmabein', 2, 'Hvort um sig er þrjú bein sem runnu saman í æsku. Þau eru föst við spjaldbeinið og bera allan líkamann.', '123; Gr 551'],
  laerleggir: ['Lærleggir og hnéskeljar', 4, 'Lærleggurinn er lengsta og þyngsta bein líkamans.', '123, 144'],
  fotleggir: ['Fótleggir', 4, 'Sköflungurinn ber þungann. Dálkurinn myndar ytri hlið ökklans og ber engan þunga.', '123; Gr 539, 588'],
  faetur: ['Fætur', 52, '7 ökklabein, 5 ristarbein og 14 kjúkur í hvorum fæti.', '123'],
}
const KYN: Hluti[] = [
  { id: 'hofudkupa', n: 'Höfuðkúpa', x: 'Átta bein lykja um heilann og verja hann höggum. Fjórtán mynda andlitið. Aðeins kjálkinn hreyfist, hin eru föst saman.', b: '111, 123; Gr 842', p: [0.3, 6.6, 0.6], hl: 80 },
  { id: 'hryggur', n: 'Hryggur', x: 'Súla úr liðum sem ber höfuð og búk. Mænan liggur niður eftir henni í beingöngum. Rifni þófi milli liða getur hann þrýst á taug.', b: '111, 123, 152', p: [0, 1.6, 0], hl: -120 },
  { id: 'brjostkassi', n: 'Brjóstkassi', x: 'Rif og bringubein verja hjarta og lungu en gefa samt eftir svo þú getir andað. Brotni mörg rif á tveimur stöðum nær lungað ekki að þenjast alveg út.', b: '123; Gr 152', p: [0.8, 3.2, 0.5], hl: 100 },
  { id: 'axlargrind', n: 'Axlargrind', x: 'Viðbein og herðablað festa handlegginn við búkinn. Viðbeinið er eina beinið þar á milli og tekur við högginu þegar þú dettur á útrétta hönd. Þess vegna brotnar það oft.', b: '138; Gr 702, 711', p: [-0.9, 4.75, 0.4], hl: -80 },
  { id: 'armleggir', n: 'Armleggir', x: 'Upphandleggur, öln og geislabein hvorum megin. Vöðvarnir toga í þau þegar þú lyftir. Geislabeinið snýst um ölnina þegar þú snýrð lófanum.', b: '111, 123', p: [1.9, 2.4, 0], hl: 70 },
  { id: 'hendur', n: 'Hendur', x: '27 lítil bein í hvorri hönd. Mörg bein og margir liðir gera fingurna hreyfanlega. Algengasta brotið í úlnliðnum er í litlu beini þumalmegin, og þá getur hluti þess misst blóðflæðið og dáið.', b: '123, 142; Gr 797', p: [-2.7, -0.9, 0.3], hl: -60 },
  { id: 'mjadmagrind', n: 'Mjaðmagrind', x: 'Hringur sem flytur þungann úr hryggnum út í fótleggina og ver líffærin fyrir innan. Hringurinn er stífur, svo brotni hann á einum stað er hann oftast skemmdur á öðrum.', b: '123; Gr 446', p: [0.8, 0.4, 0.3], hl: 120 },
  { id: 'laerleggir', n: 'Lærleggir', x: 'Lengstu, þyngstu og sterkustu bein líkamans. Þeir bera þungann frá mjöðm niður í hné. Þynnist beinið með aldrinum getur lærleggurinn brotnað við mjöðmina í einu falli.', b: '144, 152', p: [-0.9, -2.8, 0.2], hl: -80 },
  { id: 'fotleggir', n: 'Fótleggir', x: 'Sköflungurinn ber þungann. Dálkurinn utan við hann ber engan þunga en myndar ytri hlið ökklans.', b: '146; Gr 539, 588', p: [0.9, -6, 0.1], hl: 80 },
  { id: 'faetur', n: 'Fætur', x: '26 bein í hvorum fæti raðast í boga sem gefur eftir undan þunga. Slakni liðböndin sem halda honum sígur boginn og úr verður plattfótur.', b: '123, 148', p: [-0.9, -8.7, 0.5], hl: -80 },
]
const Stika = ({ n, v, l }: { n: string; v: number; l: string }) => <div className="fordi"><span>{n}</span><i><b style={{ width: `${Math.min(100, Math.max(0, v * 100))}%`, background: l }} /></i></div>
const tala = (x: number, n = 1) => x.toFixed(n).replace('.', ',')
const aldur = (a: number) => (a < 28 ? 'Fóstur' : a < 38 ? 'Nýfætt barn' : a < 56 ? 'Heldur höfði' : a < 74 ? 'Situr' : a < 92 ? 'Stendur og gengur' : 'Fullorðinn')

export default function Beinagrind({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('heild', SPURN), { ham, setHam } = PS
  const kynning = useKynning(KYN, { n: 'Ber, ver og hreyfir', allt: 'Öll grindin', texti: <><Mal>Beinin 206 bera líkamann uppi og verja það sem er viðkvæmt: heilann, mænuna, hjartað og lungun. Vöðvarnir toga í beinin og þannig verður hreyfing. <H b="111, 123" /></Mal>
    <Mal>Grindin er lifandi og getur þynnst með aldrinum. Þá brotnar hún við minna högg, oft í mjöðm eða hrygg. <H b="151, 152" /></Mal></> })
  const [sundur, setSundur] = useState(0), [val, setVal] = useState<Svaedi | ''>('')
  const [ald, setAld] = useState(100), [lag, setLag] = useState<'' | 'beint' | 'skekkja' | 'kryppa' | 'fetta'>('')
  const [hl, setHl] = useState<'allt' | 'pumpa' | 'fata'>('allt'), [inn, setInn] = useState(-1)
  const [op, setOp] = useState(0), [kj, setKj] = useState({ lom: false, tyggja: false, bita: false, glaer: false })
  const [kyn, setKyn] = useState(0), [mj, setMj] = useState({ sitja: false, brot: false }), [fae, setFae] = useState(-1)
  const [alag, setAlag] = useState(35), [fo, setFo] = useState({ flatur: false, fell: true, hlaup: false })
  useTif(ham === 'as' || ham === 'heild' ? 0 : 160)
  useEffect(() => {
    setSundur(0); setVal(''); setAld(100); setLag(''); setHl('allt'); setInn(-1); setOp(0); setKj({ lom: false, tyggja: false, bita: false, glaer: false }); setKyn(0); setMj({ sitja: false, brot: false }); setFae(-1); setAlag(35); setFo({ flatur: false, fell: true, hlaup: false }); SU.topp = 0
  }, [ham, PS.T])
  useEffect(() => { AS.sundur = sundur / 100; AS.valid = ham === 'heild' ? (kynning.valid as Svaedi) ?? '' : val }, [sundur, val, ham, kynning.valid])
  useEffect(() => { SU.ald = ald / 100; for (const k of ['beint', 'skekkja', 'kryppa', 'fetta'] as const) SU[k] = lag === k ? 1 : 0; SU.topp = 0 }, [ald, lag])
  useEffect(() => { OND.inn = inn < 0 ? -1 : inn / 100; OND.hlutur = hl }, [inn, hl])
  useEffect(() => { KJ.op = op / 100; KJ.lom = kj.lom ? 1 : 0; KJ.tyggja = kj.tyggja ? 1 : 0; KJ.bita = kj.bita ? 1 : 0; KJ.glaer = kj.glaer ? 1 : 0 }, [op, kj])
  useEffect(() => { MJ.kyn = kyn / 100; MJ.sitja = mj.sitja ? 1 : 0; MJ.brot = mj.brot ? 1 : 0; MJ.faeding = fae < 0 ? -1 : fae / 100 }, [kyn, mj, fae])
  useEffect(() => { FO.alag = alag / 100; FO.flatur = fo.flatur ? 1 : 0; FO.fell = fo.fell ? 1 : 0; FO.hlaup = fo.hlaup ? 1 : 0 }, [alag, fo])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h, x) => {
    if (h === 'as') setVal(x as Svaedi)
    if (h === 'hryggur') { if (+x) setAld(+x); else setLag(x as 'skekkja' | 'fetta') }
    if (h === 'rif') setHl(x as 'allt' | 'pumpa')
    if (h === 'kjalki') { setOp(80); setKj({ lom: x === 'lom', tyggja: false, bita: false, glaer: x === 'opna' }) }
    if (h === 'mjodm') { setKyn(100); setMj({ sitja: x === 'sitja', brot: x === 'brot' }) }
    if (h === 'fotur') setAlag(80)
  })

  const u = val ? UM[val] : null
  const as = <>
    <Mal className="smatt">Beinin skiptast í tvo hópa. Annar ber og ver, hinn hreyfir. Taktu grindina í sundur til að sjá hvar þeir mætast. <H b="123" /></Mal>
    <h2>{u ? u[0] : sundur > 40 ? 'Fjórir liðir tengja útlimina við ásinn' : 'Ás og útlimir'}</h2>
    <Mal className="meginmal lagmark">{u ? <>{u[2]} <H b={u[3]} /></>
      : sundur > 40 ? <>Handleggirnir tengjast ásnum bara við innri enda viðbeinanna. Fæturnir eru festir við spjaldbeinið með stórum og stífum liðum. <H b="Gr 446, 702" /></>
        : <>Ásinn ber og ver: höfuðkúpa, hryggur, rif og bringubein. Útlimirnir og grindurnar sem festa þá sjá um hreyfingu. <H b="123; Gr 12" /></>}</Mal>
    <div className="styrkur"><label>Taka í sundur<input type="range" min={0} max={100} value={sundur} onChange={(x) => setSundur(+x.target.value)} /></label></div>
    <div className="skipting"><span style={{ flexGrow: 80, background: '#dfae5e' }}>80</span><span style={{ flexGrow: 126, background: '#93b0c8' }}>126</span></div>
    <ul className="lykill i-rod"><li><i style={{ background: '#dfae5e' }} />Ásgrind</li><li><i style={{ background: '#93b0c8' }} />Útlimagrind</li></ul>
    {u ? <div className="maelar thett"><div><span>Fjöldi beina</span><b>{u[1]}</b></div><div><span>Af 206</span><b>{Math.round((u[1] / 206) * 100)}%</b></div></div> : <Mal className="smatt">Ýttu á hluta beinagrindarinnar. Meira en helmingur beinanna er í höndum og fótum. Tungubein og heyrnarbein teljast með ásnum en sjást ekki hér. <H b="123" /></Mal>}
  </>
  const fost = ald < 90, erf = SU.vinna
  const hryggur = <>
    <Mal className="smatt">Hryggurinn þarf bæði að bera þungann og gefa eftir. Hér sérðu hvenær sveigjurnar verða til og hvað þær spara vöðvunum. <H b="132" /></Mal>
    <h2>{lag === 'skekkja' ? 'Hryggskekkja' : lag === 'kryppa' ? 'Herðakistill' : lag === 'fetta' ? 'Aukin mjóbaksfetta' : lag === 'beint' ? 'Beinn staur' : ald < 38 ? 'Ein sveigja' : ald < 74 ? 'Hálsinn sveigist fyrst' : ald < 92 ? 'Mjóbakið fylgir' : 'Fjórar sveigjur'}</h2>
    <Mal className="meginmal lagmark">{lag === 'skekkja' ? <>Hryggurinn sveigist til hliðar og liðirnir snúast um leið. Rifin fylgja með og mynda hnúð á bakinu. Oftast finnst engin orsök. <H b="Gr 75" /></>
      : lag === 'kryppa' ? <>Brjóstsveigjan eykst og höfuðið færist fram fyrir þyngdarlínuna. Beinþynning og slitnir þófar geta valdið þessu. <H b="152; Gr 76" /></>
        : lag === 'fetta' ? <>Þyngd framan á kviðnum, til dæmis á meðgöngu, togar mjóbakið fram. <H b="152; Gr 76" /></>
          : lag === 'beint' ? <>Án sveigja er ekkert sem gefur eftir. Láttu stökkva og fylgstu með höfðinu. <H b="132" /></>
            : ald < 38 ? <>Fóstrið er kengbogið og hryggurinn með því. Þessi upphaflega sveigja helst alla ævi í brjóst- og spjaldhrygg. <H b="Gr 54" /></>
              : ald < 74 ? <>Um þriggja mánaða aldur fer barnið að halda höfði og þá verður hálssveigjan til. <H b="132" /></>
                : ald < 92 ? <>Lendasveigjan verður til þegar barnið fer að sitja, standa og ganga. Hún færir þungann aftur yfir fæturna. <H b="132; Gr 54" /></>
                  : <>Sveigjurnar setja þungann í lóðlínu svo það kostar litla orku að standa. Þær gefa líka eftir eins og gormur. Verði sveigja of mikil lendir þunginn framan við línuna og vöðvarnir þurfa að halda á móti. <H b="132, 152; Gr 54" /></>}</Mal>
    <div className="styrkur"><label>{aldur(ald)}<input type="range" min={0} max={100} value={ald} onChange={(x) => { setAld(+x.target.value); setLag('') }} /></label></div>
    <div className="takkar"><button type="button" className="adal" disabled={fost} onClick={() => { SU.stokk++ }}>Stökkva</button>{([['beint', 'Hvað ef hryggurinn væri beinn?'], ['skekkja', 'Hryggskekkja'], ['kryppa', 'Herðakistill'], ['fetta', 'Fetta']] as const).map(([k, n]) => <button key={k} type="button" disabled={fost} aria-pressed={lag === k} onClick={() => setLag(lag === k ? '' : k)}>{n}</button>)}</div>
    {!fost && <><Stika n="Vöðvavinna við að standa" v={erf} l={erf > 0.4 ? '#ff7a4a' : '#8fd08a'} /><Stika n="Högg upp í höfuð" v={SU.topp} l={SU.topp > 0.6 ? '#ff7a4a' : '#8fd08a'} /></>}
    <Mal className="smatt">{lag === 'skekkja' ? `Hornið er um ${SU.cobb}° hér. ` : ''}Þófarnir roðna eftir því sem meira hvílir á þeim, mest neðst. Hreyfingin er ýkt og börnin eru sýnd með liðum fullorðinna. <H b="Gr 54" /></Mal>
  </>
  const rif = <>
    <Mal className="smatt">Loft fer inn í lungun þegar rýmið í kringum þau stækkar. Hér sérðu hvernig rifin gera það. <H b="Gu 465" /></Mal>
    <h2>{hl === 'pumpa' ? 'Dæluskaft' : hl === 'fata' ? 'Fötuhald' : 'Rifin lyftast og rýmið stækkar'}</h2>
    <Mal className="meginmal lagmark">{hl === 'pumpa' ? <>Efri rifin halla niður og fram. Þegar framendinn lyftist ýtist bringubeinið upp og fram. <H b="Gr 162" /></>
      : hl === 'fata' ? <>Miðja rifjanna hangir neðar en endarnir, eins og hald á fötu. Þegar haldið lyftist fer það út til hliðar. <H b="Gr 162" /></>
        : <>Hvert rif snýst um liðina við hrygginn. Við fulla innöndun dýpkar brjóstkassinn um 20%. Brotni mörg rif á tveimur stöðum sogast laus bútur inn á við og lungað þenst ekki að fullu. <H b="Gu 465; Gr 152, 162" /></>}</Mal>
    <div className="valkostir i-rod">{([['allt', 'Bæði'], ['pumpa', 'Fram'], ['fata', 'Til hliðar']] as const).map(([k, n]) => <button key={k} type="button" aria-pressed={hl === k} onClick={() => setHl(k)}>{n}</button>)}</div>
    <div className="styrkur"><label>{inn < 0 ? 'Andar sjálf' : 'Þú stýrir'}<input type="range" min={0} max={100} value={inn < 0 ? Math.round(OND.b * 100) : inn} onChange={(x) => setInn(+x.target.value)} /></label></div>
    {inn >= 0 && <div className="takkar"><button type="button" onClick={() => setInn(-1)}>Láta anda sjálfa</button></div>}
    <Stika n="Dýpt" v={OND.dypt} l="#ffc45a" /><Stika n="Breidd" v={OND.breidd} l="#8fd0ff" />
    <ul className="lykill i-rod"><li><i style={{ background: '#d9ab58' }} />Heilrif 1–7</li><li><i style={{ background: '#cf7549' }} />Skammrif 8–10</li><li><i style={{ background: '#a55f80' }} />Lausarif 11–12</li><li><i style={{ background: '#7fb0c8' }} />Brjósk</li></ul>
    <Mal className="smatt">Skammrifin festast við brjóskið fyrir ofan en lausarifin enda í vöðvum. Glæri skugginn sýnir útöndun. Í hvíld sér þindin um nær alla vinnuna. <H b="Gr 144; Gu 465" /></Mal>
  </>
  const sn = KJ.snert > 0.35
  const kjalki = <>
    <Mal className="smatt">Kjálkinn þarf að opnast vítt án þess að rekast í hálsinn. Hér sérðu hvernig liðurinn leysir það. <H b="Gr 976" /></Mal>
    <h2>{sn ? 'Hornið rekst í hálsinn' : kj.bita ? 'Bitið saman' : kj.tyggja ? 'Hliðarnar skiptast á' : kj.lom ? 'Bara löm' : op > 25 ? 'Löm og sleði í einu' : 'Liður sem fer úr skálinni'}</h2>
    <Mal className="meginmal lagmark">{sn ? <>Ef liðhausinn sæti kyrr í skálinni færi kjálkahornið aftur í æðar og vefi hálsins. <H b="Gr 976" /></>
      : kj.bita ? <>Gagnaugavöðvinn, tyggivöðvinn og miðlægi vængvöðvinn loka munninum. <H b="Gr 976, 977" /></>
        : kj.tyggja ? <>Við tyggingu rennur kjálkinn fram öðrum megin og helst á sínum stað hinum megin. Svo skipta hliðarnar. <H b="Gr 976" /></>
          : kj.lom ? <>Hér er framskriðið tekið af. Opnaðu munninn og fylgstu með kjálkahorninu. <H b="Gr 976" /></>
            : op > 25 ? <>Neðri hluti liðarins er löm en í efri hlutanum rennur diskurinn fram með liðhausnum. Vængvöðvinn togar hann fram. <H b="Gr 976, 977" /></>
              : <>Flest bein höfuðkúpunnar eru saumuð föst. Kjálkaliðurinn hreyfist og diskur skiptir honum í tvo hluta. Þess vegna getur liðhausinn runnið fram þegar þú opnar munninn. Annars rækist kjálkahornið í hálsinn. <H b="Gr 842, 976" /></>}</Mal>
    <div className="styrkur"><label>Opna munninn<input type="range" min={0} max={100} value={op} disabled={kj.tyggja} onChange={(x) => { setOp(+x.target.value); setKj({ ...kj, bita: false }) }} /></label></div>
    <div className="takkar"><button type="button" aria-pressed={kj.lom} onClick={() => { setKj({ ...kj, lom: !kj.lom, tyggja: false, bita: false }); if (!kj.lom) setOp(Math.max(op, 80)) }}>{kj.lom ? 'Leyfa honum að renna fram' : 'Hvað ef hann væri bara löm?'}</button><button type="button" aria-pressed={kj.tyggja} onClick={() => setKj({ ...kj, tyggja: !kj.tyggja, bita: false, lom: false })}>Tyggja</button><button type="button" aria-pressed={kj.bita} onClick={() => { setOp(0); setKj({ ...kj, bita: !kj.bita, tyggja: false }) }}>Bíta fast</button><button type="button" aria-pressed={kj.glaer} onClick={() => setKj({ ...kj, glaer: !kj.glaer })}>Gegnsæ bein</button></div>
    <ul className="lykill i-rod"><li><i style={{ background: '#ff6a5a' }} />Loka</li><li><i style={{ background: '#ffb04a' }} />Opna</li><li><i style={{ background: '#7fd4ee' }} />Liðdiskur</li></ul>
    <Mal className="smatt">Miðlægi vængvöðvinn er ekki sýndur og vöðvarnir eru einfaldaðir. Þyngdaraflið hjálpar líka til við að opna. <H b="Gr 976" /></Mal>
  </>
  const mjodm = <>
    <Mal className="smatt">Mjaðmagrindin ber efri hluta líkamans og hjá konum þarf barn að komast út um hana. Hér sérðu hvernig hún er löguð að hvoru tveggja. <H b="Gr 446, 448" /></Mal>
    <h2>{fae >= 0 ? 'Leiðin út' : mj.brot ? 'Hringur brotnar á tveimur stöðum' : mj.sitja ? 'Setið á beinhnúðum' : kyn > 60 ? 'Víðari og grynnri' : 'Hringur sem ber þungann'}</h2>
    <Mal className="meginmal lagmark">{fae >= 0 ? <>Höfuðið þarf inn um efra grindaropið, fram hjá setbeinsþyrnunum og undir skambogann. Kvengrindin er víðari á öllum þessum stöðum. <H b="Gr 426, 448" /></>
      : mj.brot ? <>Það er erfitt að brjóta stífan hring á einum stað. Ef ein hlið gefur sig er nær alltaf önnur skemmd annars staðar í hringnum. <H b="Gr 446" /></>
        : mj.sitja ? <>Þegar setið er fer þunginn beint niður í setbeinshnjóskana og sneiðir hjá mjöðmunum. <H b="Gr 444, 553" /></>
          : kyn > 60 ? <>Hjá konum er opið hringlaga, setbeinsþyrnarnir skaga minna inn og skamboginn er 80–85°. <H b="Gr 448" /></>
            : <>Þunginn fer úr hryggnum, um spjaldliðina og út í mjaðmarskálarnar. Hringurinn er stífur, svo brotni hann á einum stað er oftast önnur skemmd. Hjá körlum er opið hjartalaga og skamboginn 50–60°. <H b="Gr 446, 448" /></>}</Mal>
    <div className="styrkur"><label>{kyn < 35 ? 'Karl' : kyn > 65 ? 'Kona' : 'Þar á milli'}<input type="range" min={0} max={100} value={kyn} onChange={(x) => setKyn(+x.target.value)} /></label></div>
    <div className="takkar"><button type="button" aria-pressed={mj.sitja} disabled={fae >= 0} onClick={() => setMj({ sitja: !mj.sitja, brot: false })}>Setjast</button><button type="button" aria-pressed={mj.brot} disabled={fae >= 0} onClick={() => setMj({ sitja: false, brot: !mj.brot })}>Hvað ef hringurinn brotnar?</button><button type="button" aria-pressed={fae >= 0} onClick={() => { setMj({ sitja: false, brot: false }); if (fae < 0) setKyn(100); setFae(fae < 0 ? 0 : -1) }}>{fae >= 0 ? 'Taka barnshöfuðið burt' : 'Færa barnshöfuð í gegn'}</button></div>
    {fae >= 0 ? <div className="styrkur"><label>Færa höfuðið niður<input type="range" min={0} max={100} value={fae} onChange={(x) => setFae(+x.target.value)} /></label></div> : <><div className="maelar thett"><div><span>Skambogi</span><b>{MJ.horn}°</b></div></div><ul className="lykill i-rod"><li><i style={{ background: '#ff9a3a' }} />Þungi líkamans</li><li><i style={{ background: '#7fe0ff' }} />Efra grindarop</li><li><i style={{ background: '#ffd15a' }} />Skambogi</li></ul></>}
    <Mal className="smatt">Kvengrindin er löguð til út frá karlgrind og munur milli einstaklinga er mikill. Höfuðið er í réttri stærð en leið þess er einfölduð.</Mal>
  </>
  const kg = fo.hlaup ? 'Hlaupið' : alag < 12 ? 'Fóturinn á lofti' : alag < 45 ? 'Staðið í báða fætur' : alag < 75 ? 'Staðið í annan fótinn' : 'Lent eftir stökk'
  const fotur = <>
    <Mal className="smatt">Fótboginn tekur við þunga líkamans í hverju skrefi. Breyttu þunganum og sjáðu hvað heldur boganum uppi. <H b="148; Gr 648" /></Mal>
    <h2>{fo.flatur ? 'Plattfótur' : !fo.fell ? 'Strengurinn slitinn' : fo.hlaup ? 'Gormur í hverju skrefi' : alag > 60 ? 'Boginn sígur' : 'Bogi með streng'}</h2>
    <Mal className="meginmal lagmark">{fo.flatur ? <>Þegar liðbönd og sinar slakna sígur boginn og öll ilin snertir gólfið. Fótsporið breikkar í miðjunni. <H b="148" /></>
      : !fo.fell ? <>Iljarfellið tengir hæl og tær eins og strengur í boga. Án þess verða liðböndin og vöðvarnir ein um að halda honum uppi. <H b="Gr 648, 649" /></>
        : fo.hlaup ? <>Boginn sígur undan þunganum og réttir sig aftur þegar fóturinn losnar. Þannig dempar hann högg. <H b="148; Gr 648" /></>
          : <>Frá völubeininu fer um helmingur þungans aftur í hælinn og hinn helmingurinn fram í ristina. Iljarfellið strekkist og heldur endunum saman. Slakni liðböndin sígur boginn og úr verður plattfótur. <H b="148; Gr 648" /></>}</Mal>
    <div className="styrkur"><label>{kg}<input type="range" min={0} max={100} value={alag} disabled={fo.hlaup} onChange={(x) => setAlag(+x.target.value)} /></label></div>
    <div className="takkar"><button type="button" className="adal" aria-pressed={fo.hlaup} onClick={() => setFo({ ...fo, hlaup: !fo.hlaup })}>Hlaupa</button><button type="button" aria-pressed={fo.flatur} onClick={() => setFo({ ...fo, flatur: !fo.flatur })}>Hvað ef liðböndin slakna?</button><button type="button" aria-pressed={!fo.fell} onClick={() => setFo({ ...fo, fell: !fo.fell })}>Hvað ef iljarfellið slitnar?</button></div>
    <Stika n="Tog í iljarfelli" v={FO.tog} l={FO.tog > 0.7 ? '#ff7a4a' : '#ffc45a'} /><div className="maelar thett"><div><span>Boginn hefur sigið</span><b>{tala(FO.sig)} mm</b></div></div>
    <Mal className="smatt">Hreyfingin á myndinni er ýkt og tölurnar eru til samanburðar. Boginn er hæstur innanvert á fætinum. Þverbogi liggur auk þess þvert yfir ristina. <H b="Gr 648" /></Mal>
  </>
  const LY: Record<Ham, string> = { heild: 'Beinagrind í heilu lagi', as: 'Beinagrind þar sem ásinn og útlimirnir eru í tveimur litum', hryggur: 'Hryggur með mjaðmagrind og höfuðkúpu séð frá hlið', rif: 'Brjóstkassi sem andar', kjalki: 'Höfuðkúpa með kjálka sem opnast og lokast', mjodm: 'Mjaðmagrind með leið þungans', fotur: 'Fótur með boga sem gefur eftir undir þunga' }
  return (
    <Leiksvid titill="Burðargrindin" heim={heim} ham={PS.flipi} hamir={[['heild', 'Beinagrindin'], ['as', 'Ás og útlimir'], ['hryggur', 'Hryggur'], ['rif', 'Rif'], ['kjalki', 'Kjálki'], ['mjodm', 'Mjaðmagrind'], ['fotur', 'Fótbogi'], ['profa', 'Prófa mig']]} onHam={(x) => { kynning.nulla(); setHam(x) }} lykill={PS.profa ? 'profa' : ham === 'heild' ? kynning.lykill : ham} blad={PS.blad ?? { heild: kynning.blad, as, hryggur, rif, kjalki, mjodm, fotur }[ham]}>
      <Strigi key={ham} horn={HORN[ham]} hlidrun={0.12} ljomi={0.3} lysing={LY[ham]}><Suspense fallback={null}>{{ heild: <As nofn={false} onVal={(s) => !PS.profa && kynning.smella(s)}>{KYN.filter((x) => kynning.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kynning.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kynning.smella(x.id)} />)}</As>, as: <As onVal={(s) => setVal((x) => (x === s ? '' : s))} />, hryggur: <Hryggur />, rif: <Rif />, kjalki: <Kjalki />, mjodm: <Mjodm />, fotur: <Fotur /> }[ham]}</Suspense></Strigi>
    </Leiksvid>
  )
}
