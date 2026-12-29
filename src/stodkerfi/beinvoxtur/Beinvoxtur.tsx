import { Suspense, useEffect, useRef, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { MJO, useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Merki } from '../../svid/Merki'
import { Sagarit } from '../sameiginlegt/Sagarit'
import { useTif } from '../sameiginlegt/tif'
import { BA, nullBanki } from './bankalikan'
import { Banki } from './Banki'
import { Brot, dagar, GR, styrkur } from './Brot'
import { KU, Kupa } from './Kupa'
import { ME, Mergur } from './Mergur'
import { nyPlata, PL, Plata } from './Plata'
import { Vaxa, VX } from './Vaxa'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/beinvoxtur'
import { Takkar } from '../../lifur/efni'
import '../stod.css'

type Ham = 'heild' | 'vaxa' | 'kupa' | 'mergur' | 'banki' | 'brot'
const simi = matchMedia('(max-width: 760px)').matches
const VAX: Horn = simi ? { fra: [0.8, 0.6, 27], a: [0.75, -1.7, 0] } : { fra: [0.4, 0.5, 12.4], a: [0, 0, 0] }
const PLA: Horn = simi ? { fra: [1, 1.2, 27], a: [0.95, -2.0, 0] } : { fra: [0.5, 0.9, 12.6], a: [0.1, -0.35, 0] }
const KUP: Horn = simi ? { fra: [0.8, 0.8, 18], a: [0.75, -1.5, 0] } : { fra: [0.4, 0.5, 9.6], a: [0.1, -0.1, 0] }
const MER: Horn = simi ? { fra: [0.8, 0.6, 30], a: [0.75, -1.9, 0] } : { fra: [0.4, 0.3, 15.5], a: [0, -0.1, 0] }
const BAN: Horn = simi ? { fra: [0.95, 2.4, 25], a: [0.95, -1.3, 0] } : { fra: [0.5, 1.7, 14], a: [-0.2, 0.15, 0] }
const BRO: Horn = simi ? { fra: [0.9, 0.6, 26], a: [0.85, -1.8, 0] } : { fra: [0.4, 0.5, 12.2], a: [0, 0, 0] }
const KYN: Hluti[] = [
  { id: 'kjarni', n: 'Beinkjarni', x: 'Um fæðingu kviknar bein inni í brjóskinu á endunum. Það breiðist út þar til brjósk er aðeins eftir á liðfletinum og í vaxtarplötunni.', b: '118', p: [-0.55, 2.18, 0], hl: -70 },
  { id: 'himna', n: 'Beinhimna', x: 'Seig himna utan um beinið. Frumur innst í henni bæta beini utan á svo það gildnar, og þær byrja að græða það ef það brotnar.', b: '112; Gu 900; Ro 772', p: [0.0, 0.75, 0.1], hl: -80 },
  { id: 'hol', n: 'Mergholur', x: 'Beinbrjótar éta innan úr skaftinu á meðan bein bætist við að utan. Þess vegna gildnar beinið án þess að verða gegnheilt.', b: '118; Gu 900', p: [0.05, 0, 0], hl: 80 },
  { id: 'plata', n: 'Vaxtarplata', x: 'Hér lengist beinið. Nýtt brjósk verður til og breytist svo í bein. Þegar brjóskið er uppurið í lok unglingsáranna gróa endarnir við skaftið og þú hættir að hækka.', b: 'Gu 900', p: [0.3, -1.93, 0], hl: 70 },
]
const tala = (x: number, n = 1) => x.toFixed(n).replace('.', ',')
const aldur = (a: number) => (a < 30 ? `Fóstur, ${Math.round(8 + (a / 30) * 32)} vikur` : a < 34 ? 'Nýfætt barn' : a < 60 ? `${Math.max(1, Math.round(((a - 34) / 26) * 6))} ára` : a < 82 ? `${Math.round(6 + ((a - 60) / 22) * 9)} ára` : `${Math.round(15 + ((a - 82) / 18) * 10)} ára`)
const kupuAldur = (a: number) => (a < 28 ? 'Fóstur' : a < 34 ? 'Nýfætt barn' : a < 58 ? `${Math.max(1, Math.round(((a - 34) / 24) * 14))} mánaða` : a < 72 ? 'Um 2 ára' : a < 92 ? `${Math.round(3 + ((a - 72) / 20) * 13)} ára` : 'Fullorðinn')
const timi = (d: number) => (d < 1 ? 'Rétt eftir brotið' : d < 14 ? `${Math.round(d)} ${Math.round(d) % 10 === 1 && Math.round(d) !== 11 ? 'dagur' : 'dagar'}` : d < 90 ? `${Math.round(d / 7)} vikur` : d < 540 ? `${Math.round(d / 30)} mánuðir` : 'Tvö ár')
const Stika = ({ n, v, l }: { n: string; v: number; l: string }) => <div className="fordi"><span>{n}</span><i><b style={{ width: `${Math.min(100, v * 100)}%`, background: l }} /></i></div>

/** Byrjun og endir hvers skrefs þegar brotið grær, á kvarða sleðans. */
const GROA: [number, number][] = [[0, 13], [17, 42], [47, 64], [72, 100]]

export default function Beinvoxtur({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('heild', SPURN), { ham, setHam } = PS, [a, setA] = useState(45), [plata, setPlata] = useState(false), [gh, setGh] = useState(50), [kyn, setKyn] = useState(false), [fgfr, setFgfr] = useState(false)
  const [ka, setKa] = useState(31), [mot, setMot] = useState(false), [ar, setAr] = useState(25), [st, setSt] = useState({ kalk: 100, dvit: true, est: true, kirtlar: true })
  const [t, setT] = useState(0), [hreyf, setHreyf] = useState(false), [stig, setStig] = useState(false), [spilar, setSpilar] = useState(false), stopp = useRef(100)
  const kynning = useKynning(KYN, { n: 'Bein endurnýjast alla ævi', allt: 'Allt beinið', texti: <><Mal>Beinbrjótar éta gamalt bein og beinmyndunarfrumur leggja nýtt í staðinn. Gamalt bein verður stökkt og veikt, svo endurnýjunin heldur því sterku. <H b="111; Gu 959, 960" /></Mal>
    <Mal>Sömu frumur láta beinið vaxa, þykkna undan álagi og gróa eftir brot. Ef niðurbrotið verður meira en uppbyggingin þynnist beinið og brotnar frekar. <H b="Gu 959, 960; Ro 769, 772" /></Mal></> })
  useTif(ham === 'banki' || (ham === 'vaxa' && plata) ? 300 : 0)
  const nyP = () => { nyPlata(); setKyn(false) }, nyB = () => { nullBanki(); setSt({ kalk: 100, dvit: true, est: true, kirtlar: true }) }
  useEffect(() => { nyP(); setPlata(false); setGh(50); setFgfr(false); setMot(false); nyB(); setT(0); setHreyf(false); setStig(false); stopp.current = GROA[0][1]; setSpilar(ham === 'brot' && !PS.profa) }, [ham, PS.T]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { VX.a = ham === 'heild' ? 0.5 : a / 100 }, [a, ham]); useEffect(() => { PL.gh = gh / 100; PL.kyn = kyn ? 1 : 0; PL.fgfr = fgfr ? 1 : 0 }, [gh, kyn, fgfr])
  useEffect(() => { KU.a = ka / 100; KU.mot = mot ? 1 : 0 }, [ka, mot]); useEffect(() => { ME.ar = ar }, [ar])
  useEffect(() => { Object.assign(BA, { kalk: st.kalk / 100, dvit: st.dvit ? 1 : 0.15, est: st.est ? 1 : 0, kirtlar: st.kirtlar ? 1 : 0 }) }, [st])
  useEffect(() => { GR.d = dagar(t); GR.hreyfing = hreyf ? 1 : 0; GR.stig = stig ? 1 : 0 }, [t, hreyf, stig])
  useEffect(() => { if (!spilar) return; const id = setInterval(() => setT((x) => { const til = stopp.current; if (x >= til) { setSpilar(false); return x } return Math.min(til, x + 0.5) }), 60); return () => clearInterval(id) }, [spilar])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h, x) => {
    if (h === 'vaxa') { if (Number.isNaN(parseInt(x))) { setPlata(true); setKyn(x === 'kyn'); setFgfr(x === 'fgfr') } else setA(+x) }
    if (h === 'kupa') { setMot(x === 'mot'); setKa(x === 'mot' ? 31 : +x) }
    if (h === 'mergur') setAr(+x)
    if (h === 'banki') setSt({ kalk: x === 'kalk' ? 10 : 100, dvit: true, est: x !== 'est', kirtlar: x !== 'kirtlar' })
    if (h === 'brot') { setT(x === 'hreyf' ? 64 : x === 'stig' ? 38 : +x); setHreyf(x === 'hreyf'); setStig(x === 'stig') }
  })

  const vaxaVal = <div className="valkostir i-rod"><button type="button" aria-pressed={!plata} onClick={() => setPlata(false)}>Allt beinið</button><button type="button" aria-pressed={plata} onClick={() => { nyP(); setPlata(true) }}>Inn í vaxtarplötuna</button></div>
  const lokud = PL.H < 0.03
  const vaxa = plata ? <>
    <Mal className="smatt">Hér ræðst hve langt beinið verður. Breyttu hormónunum og sjáðu hvað það gerir við plötuna. <H b="Gu 900" /></Mal>
    {vaxaVal}
    <h2>{lokud ? 'Platan er uppurin' : fgfr ? 'Frumurnar fá ekki að skipta sér' : kyn ? 'Kippur og svo lok' : 'Hér lengist beinið'}</h2>
    <Mal className="meginmal lagmark">{lokud ? <>Brjóskið er búið og beinendinn gróinn við skaftið. Vaxtarhormón getur ekki lengt beinið lengur. <H b="Gu 899, 900" /></>
      : fgfr ? <>Í brjóskkyrkingi (achondroplasia) er FGFR3-viðtakinn alltaf í gangi og heldur aftur af brjóskfrumunum. Löng bein verða stutt. <H b="Ro 767" /></>
        : kyn ? <>Kynhormón valda vaxtarkipp en láta plötuna líka lokast. Estrógen gerir það hraðar en testósterón og þess vegna hætta stelpur fyrr að vaxa. <H b="Gu 994, 1027" /></>
          : <>Nýtt brjósk bætist við efst og ýtir beinendanum frá skaftinu. Neðst breytist brjóskið í bein. <H b="Gu 900" /></>}</Mal>
    <div className="styrkur"><label>Vaxtarhormón: {gh < 20 ? 'lítið' : gh < 70 ? 'eðlilegt' : 'mikið'}<input type="range" min={0} max={100} value={gh} onChange={(x) => setGh(+x.target.value)} /></label></div>
    <div className="takkar"><button type="button" aria-pressed={kyn} disabled={lokud} onClick={() => setKyn(!kyn)}>{kyn ? 'Stöðva kynþroskann' : 'Hvað ef kynþroskinn byrjar?'}</button><button type="button" aria-pressed={fgfr} disabled={lokud} onClick={() => setFgfr(!fgfr)}>{fgfr ? 'Laga FGFR3' : 'Hvað ef FGFR3 er gallaður?'}</button>{lokud ? <button type="button" className="adal" onClick={nyP}>Byrja aftur</button> : <button type="button" onClick={() => { PL.merki = [...PL.merki.slice(-3), PL.L] }}>Stinga pinna í beinið</button>}</div>
    <div className="maelar thett"><div><span>Hraði</span><b>{lokud ? 'stopp' : `${tala(PL.v)}-faldur`}</b></div><div><span>Hefur lengst um</span><b>{tala(PL.L * 1.2)} mm</b></div></div>
    <Mal className="smatt">Pinni í beininu situr kyrr í því. Hann fjarlægist plötuna af því að nýtt bein bætist við fyrir ofan hann. Tölurnar eru til samanburðar, ekki mælingar.</Mal>
  </> : <>
    <Mal className="smatt">Beinagrind fósturs er að mestu brjósk. Láttu árin líða og sjáðu hvernig það breytist í bein án þess að beinið hætti að lengjast. <H b="118" /></Mal>
    {vaxaVal}
    <h2>{a < 9 ? 'Fyrst er bara brjósk' : a < 27 ? 'Bein tekur við í miðjunni' : a < 40 ? 'Endarnir eru enn brjósk' : a < 82 ? 'Vex við plöturnar' : 'Fullvaxið'}</h2>
    <Mal className="meginmal lagmark">{a < 9 ? <>Lærleggurinn byrjar sem lítið mót úr glærbrjóski. Frumurnar skipta sér og mótið stækkar með fóstrinu. <H b="118; Gr 13" /></>
      : a < 27 ? <>Fyrsti beinkjarninn myndast í miðju skaftinu. Beinbrjótar éta svo innan úr honum og mergholið verður til. <H b="118; Gr 13" /></>
        : a < 40 ? <>Beinkjarnar kvikna líka í endunum. Eftir verður brjósk á tveimur stöðum: á liðfletinum og í vaxtarplötunni. <H b="118" /></>
          : a < 82 ? <>Skaftið er orðið bein og getur ekki teygst. Öll lenging verður í plötunum við endana. Beinið gildnar hins vegar utan frá, undir beinhimnunni. <H b="112; Gu 900" /></>
            : <>Plöturnar hafa breyst í bein og eftir stendur vaxtarlína. Beinagrindin er fullþroska við 20–25 ára aldur. <H b="112; Gr 14" /></>}</Mal>
    <div className="styrkur"><label>{aldur(a)}<input type="range" min={0} max={100} value={a} onChange={(x) => setA(+x.target.value)} /></label></div>
    <ul className="lykill i-rod"><li><i style={{ background: '#7fb0c4' }} />Brjósk</li><li><i style={{ background: '#e6cf9f' }} />Bein</li><li><i style={{ background: '#8f1a22' }} />Rauður mergur</li>{a > 60 && <li><i style={{ background: '#e0b13a' }} />Gulur mergur</li>}</ul>
    <Mal className="smatt">Yngri beinin eru stækkuð svo þau sjáist og lögunin er einfölduð. Aldur beinkjarnanna er áætlaður og læknar nota hann til að meta beinaldur barna. <H b="Gr 14" /></Mal>
  </>
  const kupa = <>
    <Mal className="smatt">Höfuðið þarf að komast út í fæðingu og heilinn á svo eftir að stækka mikið. Hér sérðu af hverju bein höfuðsins eru laus í byrjun. <H b="Gr 842" /></Mal>
    <h2>{mot ? 'Höfuðið lagar sig að' : ka < 28 ? 'Bein beint úr himnu' : ka < 34 ? 'Beinin ná ekki saman' : ka < 72 ? 'Bilin lokast' : ka < 92 ? 'Saumarnir halda' : 'Læstar plötur'}</h2>
    <Mal className="meginmal lagmark">{mot ? <>Beinin renna saman og höfuðið lengist svo það komist um fæðingarveginn. Það er hægt af því að beinin eru ekki föst saman. <H b="Gr 842" /></>
      : ka < 28 ? <>Flötu beinin sleppa brjóskinu. Bein myndast beint í himnu og breiðist út frá kjarna í hverju beini. <H b="Gr 13" /></>
        : ka < 34 ? <>Þar sem hornin mætast eru himnuklædd bil sem heita höfuðmót. Læknir getur ómað heilann í gegnum þau. <H b="Gr 842, 871" /></>
          : ka < 72 ? <>Heilinn stækkar og beinin elta hann með því að bæta við sig á brúnunum. Flest höfuðmótin lokast á fyrsta árinu. <H b="Gr 842" /></>
            : ka < 92 ? <>Eftir verða saumar, þunnt lag af bandvef á milli tenntra brúna. Þeir hreyfast ekki en leyfa beinunum enn að stækka. <H b="Gr 842" /></>
              : <>Saumarnir fara að gróa saman undir þrítugt og eru oftast orðnir að beini á fimmtugsaldri. <H b="Gr 842" /></>}</Mal>
    <div className="styrkur"><label>{kupuAldur(ka)}<input type="range" min={0} max={100} value={ka} onChange={(x) => { setKa(+x.target.value); setMot(false) }} /></label></div>
    <div className="takkar"><button type="button" aria-pressed={mot} disabled={ka < 26 || ka > 36} onClick={() => setMot(!mot)}>Þrýsta á eins og í fæðingu</button></div>
    <ul className="lykill i-rod"><li><i style={{ background: '#e2cc9f' }} />Bein</li><li><i style={{ background: '#a84c43' }} />Himna</li></ul>
    <Mal className="smatt">Byggt á höfuðkúpu fullorðins sem er löguð til. Barnatennur eru ekki sýndar.</Mal>
  </>
  const mergur = <>
    <Mal className="smatt">Blóðkorn verða til inni í beinum, en ekki í þeim sömu alla ævi. Dragðu aldurinn til að sjá hvar. <H b="Gu 414" /></Mal>
    <h2>{ar < 5 ? 'Allt er rautt' : ar < 20 ? 'Fitan tekur við' : ar < 60 ? 'Rautt í búk og mjöðmum' : 'Hægir á'}</h2>
    <Mal className="meginmal lagmark">{ar < 5 ? <>Rauður mergur býr til blóðkorn. Fram að fimm ára aldri gera nær öll bein það. <H b="Gu 414" /></>
      : ar < 20 ? <>Mergurinn í löngu beinunum fyllist smám saman af fitu og verður gulur. Hann hættir þá að mynda rauð blóðkorn. <H b="Gu 414; Gr 15" /></>
        : ar < 60 ? <>Blóðið verður nú til í hryggjarliðum, bringubeini, rifjum og mjaðmabeinum, og efst í stærstu útlimabeinunum. <H b="Gu 414; 112" /></>
          : <>Rauði mergurinn verður afkastaminni með aldrinum, líka í búknum. <H b="Gu 414" /></>}</Mal>
    <div className="styrkur"><label>{ar < 1 ? 'Nýfætt barn' : `${ar} ára`}<input type="range" min={0} max={85} value={ar} onChange={(x) => setAr(+x.target.value)} /></label></div>
    <ul className="lykill i-rod"><li><i style={{ background: '#c5202c' }} />Rauður mergur</li><li><i style={{ background: '#e0b13a' }} />Gulur mergur</li></ul>
    <Mal className="smatt">Mergsýni er oft tekið úr mjaðmakambinum. Hann liggur grunnt undir húðinni og þar er rauður mergur alla ævi. Börn eru sýnd með hlutföll fullorðinna. <H b="Gr 444" /></Mal>
  </>
  const mm = BA.C * 2.4, krampi = mm < 1.55
  const banki = <>
    <Mal className="smatt">Taugar og vöðvar þurfa alltaf jafn mikið kalk í blóðinu. Beinin eru forðinn sem það er sótt í. Taktu eitthvað burt og sjáðu hver borgar. <H b="Gu 955, 964" /></Mal>
    <h2>{krampi ? 'Taugarnar kveikja á sér sjálfar' : !st.kirtlar ? 'Enginn les af mælinum' : !st.dvit ? 'Kalkið kemst ekki úr matnum' : BA.massi < 60 ? 'Bankinn er að tæmast' : !st.est ? 'Bremsan er farin' : st.kalk < 40 ? 'Beinin borga' : 'Bein er kalkbanki'}</h2>
    <Mal className="meginmal lagmark">{krampi ? <>Undir um 1,5 mmól/L fara taugar að senda boð án tilefnis og vöðvar krampa, oftast fyrst í höndunum. <H b="Gu 956" /></>
      : !st.kirtlar ? <>Kalkkirtlarnir skynja kalkið og svara með kalkkirtlahormóni (PTH). Án þess sækir enginn kalk í beinin og blóðkalkið fellur. <H b="Gu 963, 965" /></>
        : !st.dvit ? <>Án D-vítamíns taka þarmarnir upp lítið kalk, sama hve mikið er í matnum. Það er þá sótt í beinin og þau linast. <H b="Gu 956, 960; Ro 299–301" /></>
          : !st.est ? <>Estrógen ýtir undir OPG, sem grípur RANKL áður en það nær til forveranna. Án þess verða beinbrjótarnir fleiri en uppbyggingin ræður við. <H b="Gu 959; Ro 766, 769" /></>
          : st.kalk < 40 ? <>Blóðkalkið hreyfist varla því PTH sækir það sem vantar í beinin. Beinmassinn borgar fyrir það, hægt og hljótt. <H b="Gu 964, 965" /></>
            : <>Beinbrjótar grafa í um þrjár vikur og beinmyndunarfrumur fylla upp næstu mánuði. Um 99% af kalki líkamans eru í beinunum. <H b="Gu 955, 959" /></>}</Mal>
    <div className="styrkur"><label>Kalk í mat: {st.kalk}%<input type="range" min={0} max={200} step={5} value={st.kalk} onChange={(x) => setSt({ ...st, kalk: +x.target.value })} /></label></div>
    <div className="takkar">{([['dvit', 'Hvað ef D-vítamín vantar?'], ['est', 'Hvað ef estrógen vantar?'], ['kirtlar', 'Hvað ef kalkkirtlana vantar?']] as const).map(([k, n]) => <button key={k} type="button" aria-pressed={!st[k]} onClick={() => setSt({ ...st, [k]: !st[k] })}>{n}</button>)}<button type="button" onClick={nyB}>Núllstilla</button></div>
    <Stika n="Beinmassi" v={BA.massi / 108} l="#e2cc9f" /><Stika n="PTH í blóði" v={BA.P / 5} l="#c58fe0" /><Stika n="Niðurbrot" v={BA.OC / 4} l="#d8698f" /><Stika n="Uppbygging" v={BA.OB / 4} l="#f29a35" />
    <ul className="lykill i-rod"><li><i style={{ background: '#ffc93c' }} />RANKL</li><li><i style={{ background: '#4f8dff' }} />OPG</li><li><i style={{ background: '#e8fbff' }} />Kalk</li></ul>
    <Mal className="smatt">Einfalt líkan á margföldum hraða. Kalsítónín lækkar kalk en hefur lítil áhrif hjá fullorðnum. <H b="Gu 966" /></Mal>
  </>
  const d = dagar(t), S = styrkur(d, hreyf ? 1 : 0), skref = d < 5 ? 0 : d < 25 ? 1 : d < 95 ? 2 : 3, mein = hreyf || stig
  /** Leikur eitt skref. `strax` byrjar á því, annars líður tíminn áfram þangað. */
  const leika = (j: number, strax = false) => { if (strax || t > GROA[j][1]) setT(GROA[j][0]); stopp.current = GROA[j][1]; setSpilar(true) }
  const heilt = () => { setHreyf(false); setStig(false); leika(0, true) }
  const brot = <>
    <h2>{hreyf ? 'Hvað ef endarnir eru á hreyfingu?' : stig ? 'Hvað ef þú stígur í fótinn?' : simi ? 'Hvernig grær brotið?' : 'Hvernig grær brotið bein saman?'}</h2>
    {!mein && <Takkar merki="Skref" kostir={['Blóðkökkur', 'Mjúkur hnúður', 'Harður hnúður', 'Slípað til'].map((n, j): [string, string] => [String(j), `${j + 1}. ${n}`])} gildi={String(skref)} velja={(x) => leika(+x, true)} />}
    <Mal className="meginmal lagmark">{hreyf ? <>Brotið grær ekki. Endarnir nuddast og beinfrumurnar ná aldrei að brúa bilið. Eftir verður bandvefur og brjósk, og stundum falskur liður. <H b="Ro 773" /></>
      : stig ? (S < 0.3 ? <>Það gefur sig undan þér. Hnúðurinn heldur endunum saman en er enn að mestu ókalkaður og ber ekki líkamann. <H b="Ro 772" /></> : <>Nú þolir það þungann, því beinhnúðurinn brúar brotið. Hæfilegt álag örvar beinmyndunarfrumur og flýtir fyrir. <H b="Gu 960" /></>)
        : d < 5 ? <>Æðar rifna og blóðið storknar í bilinu. Kökkurinn er net sem frumur geta skriðið eftir og hann kallar á þær með boðefnum. <H b="Ro 772" /></>
          : d < 25 ? <>Æðar vaxa inn og stofnfrumur úr beinhimnunni mynda brjósk utan um brotið. Þetta er mest áberandi eftir tvær til þrjár vikur. <H b="Ro 772, 773" /></>
            : d < 95 ? <>Brjóskið breytist í bein á sama hátt og í vaxtarplötunni. Beinið er enn óreglulegt og hnúðurinn stendur út úr. <H b="Ro 773" /></>
              : <>Beinbrjótar taka það sem ekkert reynir á og bein bætist við þar sem álagið er. Mergholið opnast aftur. <H b="Ro 773; Gu 960" /></>}</Mal>
    <div className="styrkur"><label>{timi(d)}<input type="range" min={0} max={100} step={0.5} value={t} onChange={(x) => { setSpilar(false); setT(+x.target.value) }} /></label></div>
    <div className="takkar"><button type="button" className="adal" onClick={() => (mein ? heilt() : leika((skref + 1) % 4))}>{mein ? 'Til baka í skrefin' : skref < 3 ? 'Næsta skref' : 'Byrja aftur'}</button>{!stig && <button type="button" onClick={() => { setSpilar(false); setHreyf(false); setStig(true); setT(38) }}>Hvað ef þú stígur í fótinn?</button>}{!hreyf && <button type="button" onClick={() => { setSpilar(false); setStig(false); setHreyf(true); setT(64) }}>Hvað ef endarnir eru á hreyfingu?</button>}</div>
    <Stika n="Styrkur" v={S} l={S < 0.3 ? '#ff7a4a' : '#8fd08a'} />
    <Mal className="smatt">Tímarnir og styrkurinn eru einfölduð. Brot gróa mishratt og hægar í gömlu eða veiku beini. Hjá börnum brotnar skaftið oft bara öðrum megin, eins og grænn kvistur. <H b="Ro 773; Gr 16" /></Mal>
  </>
  return (
    <Leiksvid titill="Vöxtur og viðgerð" heim={heim} ham={PS.flipi} hamir={[['heild', 'Beinið'], ['vaxa', 'Brjósk verður bein'], ['kupa', 'Höfuð nýbura'], ['mergur', 'Rauði mergurinn'], ['banki', 'Kalkbankinn'], ['brot', 'Beinbrot'], ['profa', 'Prófa mig']]} onHam={(x) => { kynning.nulla(); setHam(x) }} lykill={PS.profa ? 'profa' : ham === 'heild' ? kynning.lykill : `${ham}${plata ? 'p' : ''}`} blad={PS.blad ?? { heild: kynning.blad, vaxa, kupa, mergur, banki, brot }[ham]}
      nidri={ham === 'banki' ? <Sagarit rodir={[{ saga: () => BA.saga, litur: '#e8fbff' }]} bil={[1.1, 3]} linur={[{ v: 2.4, t: 'Eðlilegt, 2,4', litur: '#8fd08a' }, { v: 1.5, t: 'Krampar byrja', litur: '#ff7a4a' }]} eining={(v) => tala(v, 2)} nafn="Kalk í blóði, mmól/L" /> : undefined}>
      {ham === 'heild' ? <Strigi key="h" horn={VAX} hlidrun={0.12} ljomi={0.3} lysing="Lærleggur barns, skorinn svo sést inn í hann"><Suspense fallback={null}><Vaxa>{KYN.filter((x) => kynning.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kynning.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kynning.smella(x.id)} />)}</Vaxa></Suspense></Strigi>
        : ham === 'vaxa' ? (plata ? <Strigi key="p" horn={PLA} hlidrun={0.12} ljomi={0.3} lysing="Vaxtarplata í nærmynd með súlum af brjóskfrumum"><Plata /></Strigi> : <Strigi key="v" horn={VAX} hlidrun={0.12} ljomi={0.3} lysing="Lærleggur sem breytist úr brjóski í bein"><Suspense fallback={null}><Vaxa /></Suspense></Strigi>)
        : ham === 'kupa' ? <Strigi key="k" horn={KUP} hlidrun={0.12} ljomi={0.3} lysing="Höfuðkúpa sem vex frá fóstri til fullorðins með höfuðmótum og saumum"><Suspense fallback={null}><Kupa /></Suspense></Strigi>
          : ham === 'mergur' ? <Strigi key="m" horn={MER} hlidrun={0.12} ljomi={0.35} lysing="Gegnsæ beinagrind með rauðum og gulum merg"><Suspense fallback={null}><Mergur /></Suspense></Strigi>
            : ham === 'banki' ? <Strigi key="b" horn={BAN} hlidrun={0.12} ljomi={0.35} lysing="Beinbrjótar og beinmyndunarfrumur að verki undir æð"><Banki /></Strigi>
              : <Strigi key="r" horn={BRO} hlidrun={0.12} ljomi={0.3} lysing="Brotið bein sem grær, skorið í miðju"><Brot /></Strigi>}
    </Leiksvid>
  )
}
