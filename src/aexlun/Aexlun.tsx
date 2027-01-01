import { tifa } from '../svid/hradi'
import { stokkva } from '../svid/leid'
import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Merki } from '../svid/Merki'
import { Takkar } from '../lifur/efni'
import { MJO, useKynning, type Hluti } from '../liffaerin/Kynning'
import { hallaP } from './halli'
import { HK, KS, Karl, Kona, Pipla, PIPLA, type Syn, type Vorn } from './Liffaeri'
import { Dagarit, gildi, Hringrasin, KURFUR, LITIR } from './Hringur'
import { Aevi, Blodrustig, Bolfesta, eggfjoldi, Egglos, Frjovgun, Klofnun } from './Egg'
import { EFNI, FAE, Faeding, faeSkref, Fylgjutota, HRID, hrid, Legid, MedgonguNofn, MJOLK, Mjolk, nullaFae, sjuga, VIKUR, type Efni } from './Medganga'
import { aevitexti, EGG, FRJ, hringtexti, KLO, KVEN, MED, SAD, SPURN, VARNIR } from './gogn'

type Ham = 'heild' | 'sad' | 'kven' | 'hringur' | 'egg' | 'medganga' | 'varnir' | 'prof'
/** Kynningin fremst: hvert er hlutverk líffæranna hjá konu og karli. */
const KONA: Hluti[] = [
  { id: 'stokkur', n: 'Eggjastokkar', la: 'Ovaria', x: 'Geyma eggin og láta oftast eitt losna í mánuði. Þeir mynda líka estrógen og prógesterón, sem segja leginu að búa sig undir þungun.', b: 'Gu 987, 989', p: [4.82, -0.28, -0.11], hl: 110 },
  { id: 'leidari', n: 'Eggjaleiðarar', la: 'Tubae uterinae', x: 'Grípa eggið þegar það losnar og flytja það í legið. Sáðfrumurnar koma á móti, svo hér verður frjóvgunin oftast. Lokist leiðararnir komast þær ekki að egginu.', b: 'Gu 1003; Gr 478; 555', p: [6.29, 0.81, -0.92], hl: 60 },
  { id: 'leg', n: 'Leg', la: 'Uterus', x: 'Slímhúðin þykknar í hverjum mánuði svo frjóvgað egg geti fest sig þar og fengið næringu. Vöðvinn utan um heldur á fóstrinu í níu mánuði og ýtir því svo út í fæðingu.', b: 'Gu 987, 1005, 1012', p: [-0.9, -2.2, 1.3], hl: -150 },
  { id: 'leggong', n: 'Leggöng', la: 'Vagina', x: 'Leiðin inn fyrir sáðfrumurnar og út fyrir barnið. Umhverfið er súrt og sáðfrumurnar komast þar varla áfram fyrr en sæðisvökvinn hefur jafnað sýruna.', b: 'Gu 976; Gr 480', p: [1.2, -10.4, 0.6], hl: 110 },
]
/** Röðin er sú sama og stod í Karl: 0 er eistað og 5 þvagrásin. */
const KARL: Hluti[] = [
  { id: 'eista', n: 'Eistu', la: 'Testes', x: 'Mynda allt að 120 milljónir sáðfrumna á dag og hormónið testósterón. Þau hanga utan við kviðinn þar sem er um 2 °C svalara, því of mikill hiti stöðvar myndunina.', b: 'Gu 975, 977', p: [4.7, -6.8, 0.3], hl: 80 },
  { id: 'lyppa', n: 'Eistnalyppur', la: 'Epididymides', x: 'Nýjar sáðfrumur geta ekki synt og ekki frjóvgað egg. Þær eru nokkra daga á leið um sex metra langa píplu hér og fá þá getuna til þess.', b: 'Gu 975', p: [1, -6.6, 0.4], hl: -60 },
  { id: 'sadras', n: 'Sáðrásir', la: 'Ductus deferentes', x: 'Bera sáðfrumurnar úr pungnum og upp að blöðruhálskirtlinum. Sé skorið á þær komast sáðfrumurnar ekki út. Þannig virkar ófrjósemisaðgerð karla.', b: 'Gu 973; 555', p: [4.8, 5.5, 2.6], hl: 50 },
  { id: 'bladra', n: 'Sáðblöðrur', la: 'Vesiculae seminales', x: 'Hér verða til um 60% af sæðinu. Vökvinn er með frúktósa sem sáðfrumurnar nærast á þar til ein þeirra nær egginu.', b: 'Gu 976', p: [-2.3, 6.4, 0.9], hl: -30 },
  { id: 'hals', n: 'Blöðruhálskirtill', la: 'Prostata', x: 'Bætir við um 30% af sæðinu. Vökvinn er örlítið basískur og jafnar sýruna í leggöngunum, svo sáðfrumurnar komist af stað.', b: 'Gu 976', p: [1.7, 2.6, 0.3], hl: 150 },
  { id: 'ras', n: 'Þvagrás', la: 'Urethra', x: 'Síðasti spölurinn út. Smáir kirtlar meðfram henni gera hana hála með slími.', b: 'Gu 973', p: [5.85, -4.4, 0.3], hl: 80 },
]
const HORN: Record<string, Horn> = {
  karlk: { fra: [1.3, 0.9, 17], a: [0.6, 0.15, 0] }, karl: { fra: [1.4, 0.5, 14.4], a: [0.7, -0.6, 0] }, kn: { fra: [2.6, -1.6, 8.4], a: [1.6, -2.15, 0] }, ku: { fra: [0.6, 1.8, 8.6], a: [0.4, 1.1, 0] }, pipla: { fra: [1.4, 0.4, 14], a: [0.9, -0.6, 0] },
  kona: { fra: [1, 0.2, 17.6], a: [0.4, -0.7, 0] }, kven: { fra: [2.6, 1.6, 20.4], a: [0.4, -0.85, 0] }, leg: { fra: [1, 0.8, 12.8], a: [0.35, 0.75, 0] }, leid: { fra: [2.7, 3, 8.2], a: [2, 2.6, 0] },
  kutan: { fra: [10.4, 2.6, 15.6], a: [0.4, -0.25, 0.4], }, kutans: { fra: [10, 3, 16.4], a: [0.4, 0.4, 0.4] }, khlid: { fra: [16.5, 1.4, 4.2], a: [0, -0.4, 0.1] }, khlids: { fra: [17.6, 2, 4.4], a: [0, 0.3, 0.1] },
  kvens: { fra: [1.6, 1.4, 19.8], a: [0.35, 0.45, 0] }, kvenv: { fra: [1.6, 0.7, 19.8], a: [0.35, -0.35, 0] },
  hringur: { fra: [2.4, 1.6, 15.6], a: [1.75, -0.6, 0] }, aevi: { fra: [1, 0.9, 12], a: [0.7, -0.35, 0] }, los: { fra: [2.3, 3.2, 6.4], a: [2, 2.75, 0] }, egg: { fra: [1.4, 0.7, 11], a: [0.75, -0.25, 0] }, bol: { fra: [1.4, 2, 12.5], a: [0.7, -0.55, 0] },
  fut: { fra: [2.2, -1.2, 20], a: [1.1, -2.3, 0] }, vika: { fra: [1.4, 0.2, 14.6], a: [0.4, -1, 0] }, tota: { fra: [1.4, 0.4, 13.6], a: [0.8, -0.55, 0] }, faed: { fra: [2.2, 0.6, 18.6], a: [1.1, -0.75, 0] }, mjolk: { fra: [1.8, 0.6, 14], a: [1.3, -0.45, 0] },
}
const Strengur = ({ s, i, fara }: { s: string[]; i: number; fara: (n: number) => void }) => <ol className="leidarkort">{s.map((x, n) => <li key={x} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} onClick={() => fara(n)}>{x}</button></li>)}</ol>
const Maelir = ({ n, g, c, t }: { n: string; g: number; c: string; t?: string }) => <div><span>{n}</span><b>{t}</b><i><u style={{ width: `${Math.round(Math.min(1, g) * 100)}%`, background: c }} /></i></div>
const VH: Record<string, [number, number][]> = { hcg: [[0, 0], [2, 0.05], [5, 0.5], [9, 1], [13, 0.6], [17, 0.22], [21, 0.14], [38, 0.12]], est: [[0, 0.02], [8, 0.06], [16, 0.25], [28, 0.65], [38, 0.98]], pro: [[0, 0.04], [8, 0.1], [16, 0.3], [28, 0.62], [38, 0.82]] }
function Medgraf({ v }: { v: number }) {
  const X = (w: number) => 8 + (w / 38) * 322, d = (f: [number, number][]) => Array.from({ length: 77 }, (_, i) => i / 2).map((w, i) => `${i ? 'L' : 'M'}${X(w).toFixed(1)},${(82 - gildi(f, w) * 68).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 100" className="ferilgraf" role="img" aria-label="hCG nær hámarki í níundu viku, estrógen og prógesterón hækka fram að fæðingu"><path className="as" d="M8 82H330" /><path d={d(VH.hcg)} fill="none" stroke="#7fffd0" strokeWidth="3" /><path d={d(VH.est)} fill="none" stroke={LITIR.est} strokeWidth="3" /><path d={d(VH.pro)} fill="none" stroke={LITIR.pro} strokeWidth="3" /><path d={`M${X(v)} 6V82`} stroke="#fff" strokeWidth="2" /><text x={X(10.5)} y="16" style={{ fill: '#7fffd0' }}>hCG</text><text x="236" y="20" textAnchor="end" style={{ fill: LITIR.est }}>Estrógen</text><text x="326" y="66" textAnchor="end" style={{ fill: LITIR.pro }}>Prógesterón</text><text x="8" y="97">Vika 0</text><text x="330" y="97" textAnchor="end">38</text></svg>
}

export default function Aexlun({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('heild'), [i, setI] = useState(0), [lota, setLota] = useState(0), [, tik] = useState(0)
  const [d, setD] = useState(3), [spilar, setSpilar] = useState(false), [aldur, setAldur] = useState(0), [fas, setFas] = useState(0), [klo, setKlo] = useState(0)
  const [vika, setVika] = useState(6), [efni, setEfni] = useState<Efni>('sur'), [vorn, setVorn] = useState(0), [lh, setLh] = useState(true), [fsh, setFsh] = useState(true), [frumur, setFrumur] = useState(true), [syn, setSyn] = useState<Syn>('utan'), [hl, setHl] = useState<string | null>(null)
  const lif = (ham === 'sad' && i === 1) || (ham === 'medganga' && i > 1)
  useEffect(() => { if (!lif) return; const id = setInterval(() => tik((n) => n + 1), 120); return () => clearInterval(id) }, [lif])
  useEffect(() => { if (!spilar || ham !== 'hringur') return; return tifa(() => setD((x) => (x >= 28 ? 0 : Math.min(28, x + 0.08))), 40) }, [spilar, ham])
  const [ef, setEf] = useState<'' | 'pilla' | 'frj'>('')
  const [kyn, setKyn] = useState<'kona' | 'karl'>('kona')
  const konan = useKynning(KONA, { n: 'Hér getur nýtt líf orðið til', texti: <><Mal>Einu sinni í mánuði losnar egg úr eggjastokki og fer um eggjaleiðarann í átt að leginu. Hitti það sáðfrumu á leiðinni festist það í leginu og verður að fóstri. <H b="Gu 987" /></Mal><Mal>Frjóvgist það ekki falla hormónin sem héldu slímhúð legsins við. Þá losnar hún og það eru blæðingarnar. <H b="Gu 993, 998" /></Mal></> })
  const karlinn = useKynning(KARL, { n: 'Hér verða sáðfrumurnar til', texti: <><Mal>Sáðfrumurnar myndast í eistunum og þroskast í lyppunum. Sáðrásin ber þær upp í grindarholið, þar sem þær fá með sér vökva áður en þær fara út um þvagrásina. <H b="Gu 973, 975" /></Mal><Mal>Án vökvans kæmust þær stutt. Hann nærir þær og jafnar sýruna í leggöngunum. <H b="Gu 976" /></Mal></> })
  const K = kyn === 'kona' ? konan : karlinn
  const fara = (n: number) => { setI(n); setLota(lota + 1); setKlo(0); nullaFae(); MJOLK.t = 99; MJOLK.n = 0 }
  let blad: ReactNode, sena: ReactNode, horn = HORN.karl, nidri: ReactNode = null, lyk = `${ham}${i}`
  if (ham === 'heild') {
    const M = (kyn === 'kona' ? KONA : KARL).filter((x) => K.sest(x.id)).map((x) => <Merki key={x.id} position={kyn === 'kona' ? hallaP(x.p!, 1) : x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={K.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => K.smella(x.id)} />)
    lyk = `${kyn}${K.lykill}`; horn = kyn === 'kona' ? HORN[MJO ? 'kutans' : 'kutan'] : HORN.karlk
    blad = <><Takkar merki="Líkami" kostir={[['kona', 'Konan'], ['karl', 'Karlinn']]} gildi={kyn} velja={(x) => { setKyn(x); konan.nulla(); karlinn.nulla() }} />{K.blad}</>
    sena = kyn === 'kona' ? <Kona key="heild" syn="utan" val={K.valid} nofn={false}>{M}</Kona> : <><Karl stod={KARL.findIndex((x) => x.id === K.valid)} nofn={false} /><group scale={KS} position={[0.1, 0, 0]}>{M}</group></>
  } else if (ham === 'sad') {
    const s = SAD[i]; nidri = <Strengur s={SAD.map((x) => x.t)} i={i} fara={fara} />
    blad = <><h2>{s.h}</h2>{s.x && <Mal>{s.x} <H b={s.b} /></Mal>}</>
    if (i === 0) blad = <>{blad}<Mal className="smatt">Fylgdu sáðfrumunni frá eistanu að egginu. Hún getur hvorki synt né frjóvgað egg í byrjun en fær það sem hana vantar á leiðinni. <H b="Gu 975, 976" /></Mal></>
    if (i === 1) {
      horn = HORN.pipla; sena = <Pipla lh={lh} fsh={fsh} nofn={frumur} />; lyk += `${lh}${fsh}`
      const k = lh && fsh ? 'LH lætur Leydig-frumur mynda testósterón. FSH og testósterón vinna saman á Sertoli-frumum og þá þroskast sáðfrumur.' : lh ? 'Testósterónið er nóg en Sertoli-frumurnar fá ekki fulla örvun. Þess vegna þroskast fáar sáðfrumur.' : fsh ? 'Leydig-frumurnar mynda þá lítið testósterón. FSH eitt og sér dugar ekki til að sáðfrumur þroskist.' : 'Eistað fer þá í hvíld. Þetta getur gerst hjá þeim sem taka testósterón eða önnur andrógen. Hormónið hemur undirstúkuna, svo LH og FSH falla og ófrjósemi getur fylgt.'
      blad = <><h2>{lh && fsh ? s.h : lh ? 'Hvað ef FSH vantar?' : fsh ? 'Hvað ef LH vantar?' : 'Hvað ef bæði hormónin vantar?'}</h2><Mal>{k} <H b={lh || fsh ? 'Gu 980, 984' : 'Gu 984; RD 461'} /></Mal>
        <div className="takkar"><button type="button" onClick={() => setLh(!lh)}><i className="doppa" style={{ background: '#5ab0ff' }} />{lh ? 'Hvað ef LH vantar?' : 'Setja LH aftur'}</button><button type="button" onClick={() => setFsh(!fsh)}><i className="doppa" style={{ background: '#c48aff' }} />{fsh ? 'Hvað ef FSH vantar?' : 'Setja FSH aftur'}</button><button type="button" aria-pressed={frumur} onClick={() => setFrumur(!frumur)}>Nöfn frumna</button></div>
        <div className="maelar blodmaelir"><Maelir n="Testósterón" g={PIPLA.test} c="#ffd84a" /><Maelir n="Sáðfrumumyndun" g={PIPLA.sad} c="#dfe9ff" /><Maelir n="Inhibín" g={PIPLA.inh} c="#7fe0b0" /></div>
        <Mal className="smatt">Inhibín hemur FSH og testósterón hemur GnRH og LH. Þannig helst jafnvægi. <H b="Gu 984" /></Mal></>
    } else if (i < 7) {
      sena = <Karl stod={i === 0 ? 0 : i - 1} />; horn = i === 0 || i === 2 ? HORN.kn : i === 4 || i === 5 ? HORN.ku : HORN.karl
      if (i === 6) blad = <>{blad}<div className="maelar"><div><span>Eðlilegt sýrustig</span><b>pH 7,2 til 7,7</b></div><div><span>Neðri viðmiðunarmörk</span><b>16 millj./ml</b></div></div><Mal className="smatt">Aðeins 5 af hverjum 100 nýbökuðum feðrum voru undir þessum mörkum. Þau skilja þó ekki skýrt á milli frjórra og ófrjórra. <H r={['campbell21', 'paffoni22']} /></Mal></>
    } else { sena = <Kona key="k" stod={i - 7} />; horn = [HORN.kona, HORN.leg, HORN.leid][i - 7] }
    blad = <>{blad}<div className="takkar"><button type="button" className="adal" onClick={() => fara((i + 1) % SAD.length)}>{i === SAD.length - 1 ? 'Byrja aftur' : 'Næsti staður'}</button></div></>
  } else if (ham === 'kven') {
    const mk = (x: (typeof KVEN)[number]) => (syn === 'utan' ? x.u : syn === 'hlid' ? x.m : x.s), L = KVEN.filter(mk), s = L.find((x) => x.id === hl), M = L.filter((x) => syn !== 'utan' || x.id !== 'snipur' || x === s), velja = (id: string) => setHl(hl === id ? null : id)
    horn = syn === 'framan' ? (innerWidth >= 760 ? HORN.kven : s ? HORN.kvenv : HORN.kvens) : HORN[`k${syn}${innerWidth >= 760 ? '' : 's'}`]; lyk += `${syn}${s?.id}`
    sena = <Kona key={syn} syn={syn} val={s?.id ?? null} nofn={false}>{M.map((x) => { const [p, h] = mk(x)!; return <Merki key={x.id} position={x.bein ? p : hallaP(p, syn === 'framan' ? HK : 1)} hlid={h} texti={x.n} flokkur={`lina ${s ? (s === x ? 'fremst' : 'daufur') : ''}`} onSmell={() => velja(x.id)} /> })}</Kona>
    blad = <><h2>{s ? s.n : syn === 'utan' ? 'Kvenlíffærin að utan' : syn === 'hlid' ? 'Skorið eftir miðju' : 'Skorið að framan'}</h2><Mal>{s ? <>{s.x} <H b={s.b} r={s.r} /></> : syn === 'utan' ? <>Leggöngin halla aftur og legið fram, eins og hjá flestum. Dragðu til að snúa og smelltu á heiti. <H b="Gr 475–480" r={['luo16', 'appelbaum', 'xholli']} /></> : syn === 'hlid' ? <>Séð frá hlið og framhlið líkamans er til vinstri. Legið liggur ofan á þvagblöðrunni og endaþarmurinn er fyrir aftan. <H b="Gr 424, 477" r={['appelbaum']} /></> : <>Framhlutinn er tekinn af svo holið sjáist. Hér er rétt úr leginu, í líkamanum hallar það meira fram. <H b="Gr 477, 478" /></>}</Mal>
      <div className="takkar">{([['utan', 'Að utan'], ['hlid', 'Frá hlið'], ['framan', 'Að framan']] as [Syn, string][]).map(([x, t]) => <button key={x} type="button" aria-pressed={syn === x} onClick={() => setSyn(x)}>{t}</button>)}</div>
      <div className="kirtlaval breidur"><h3>Hlutar</h3><div>{L.map((x) => <button key={x.id} type="button" aria-pressed={x === s} onClick={() => velja(x.id)}>{x.n}</button>)}</div></div></>
  } else if (ham === 'hringur') {
    const s = hringtexti(d); horn = HORN.hringur; sena = <Hringrasin d={d} pilla={ef === 'pilla'} />; lyk += ef || s.h; if (!ef) nidri = <Dagarit d={d} onD={(x) => { setSpilar(false); setD(x) }} />
    blad = <><p className="talning">Dagur {Math.max(1, Math.round(d))}</p><h2>{ef === 'pilla' ? 'Hvað ef þú tekur pilluna?' : ef === 'frj' ? 'Hvað ef eggið frjóvgast?' : s.h}</h2>
      <Mal>{ef === 'pilla' ? <>Þá losnar ekkert egg. Estrógenið í samsettu pillunni heldur FSH niðri svo eggbúið þroskast ekki. Prógestínið heldur LH niðri svo toppurinn kemur ekki. Blæðing kemur samt í töfluhléinu því þá falla hormónin. <H b="RD 464; Gu 1001" /></>
        : ef === 'frj' ? <>Þá koma engar blæðingar. Fósturvísirinn festist í legslímunni og losar hCG. Það heldur gulbúinu á lífi, svo prógesterón og estrógen falla ekki og slímhúðin helst þykk. Fari gulbúið á fyrstu sjö vikunum endar þungunin næstum alltaf með fósturláti. <H b="Gu 1008" /></>
          : <>{s.x} <H b={s.b} r={s.r} /></>}</Mal>
      {!ef && !spilar && d === 3 && <Mal className="smatt">Í hverjum hring þroskast oftast eitt egg og legið býr sig undir að taka á móti því. Fjögur hormón stýra þessu. Spilaðu hringinn og fylgdu ferlunum. <H b="Gu 987" /></Mal>}
      <div className="takkar">{ef ? <button type="button" className="adal" onClick={() => { setEf(''); setSpilar(false); setD(3) }}>Til baka í hringinn</button> : <><button type="button" className="adal" onClick={() => setSpilar(!spilar)}>{spilar ? 'Stöðva' : 'Spila hringinn'}</button><button type="button" onClick={() => { setSpilar(false); setD(13.9) }}>Egglos</button></>}
        {ef !== 'frj' && <button type="button" onClick={() => { setEf('frj'); setSpilar(false); setD(22) }}>Hvað ef eggið frjóvgast?</button>}{ef !== 'pilla' && <button type="button" onClick={() => { setEf('pilla'); setD(3); setSpilar(true) }}>Hvað ef þú tekur pilluna?</button>}</div>
      {!ef && (spilar || d !== 3) && <Mal className="smatt">Miðað við 28 daga. Meðallengdin er um 29 dagar og oftast er hringurinn 24 til 36 dagar. <H b="551, 552" r={['bull19']} /> Hormónaferlarnir fylgja miðgildum úr mælingum á heilbrigðum konum. Hæðin er hlutfallsleg. <H r={['anckaert', 'salmi', 'egglos26']} /></Mal>}</>
  } else if (ham === 'egg') {
    const s = EGG[i]; nidri = <Strengur s={EGG.map((x) => x.t)} i={i} fara={fara} />; horn = [HORN.aevi, HORN.los, HORN.egg, HORN.egg, HORN.egg, HORN.bol][i]
    if (i === 0) {
      const [h, x, b, r] = aevitexti(aldur), n = eggfjoldi(aldur); sena = <Aevi aldur={aldur} />; lyk += h
      blad = <><h2>{h}</h2><Mal>{x} <H b={b} r={r} /></Mal><label className="styrkur"><span>{aldur < 1 ? 'Fæðing' : `${aldur} ára`}</span><input type="range" min={0} max={55} step={1} value={aldur} onChange={(e) => setAldur(+e.target.value)} aria-label="Aldur" /></label>
        <div className="takkar">{([[0, 'Fæðing'], [12, 'Kynþroski'], [30, '30 ára'], [52, 'Tíðahvörf']] as [number, string][]).map(([a, t]) => <button key={t} type="button" aria-pressed={aldur === a} onClick={() => setAldur(a)}>{t}</button>)}</div>{aldur === 0 && <Mal className="smatt">Fylgdu egginu úr eggjastokknum og þar til það festist í leginu. Dragðu aldurinn fyrst og sjáðu hve mörg egg eru eftir.</Mal>}{n > 0 && aldur > 0 && aldur !== 12 && aldur < 51 && <Mal className="smatt">Punktarnir sýna fækkunina. Milli þekktra talna er hún áætluð.</Mal>}<div className="takkar"><button type="button" className="adal" onClick={() => fara(1)}>Áfram að egglosi</button></div></>
    } else if (i === 2) { sena = <Frjovgun lota={lota} onFasi={setFas} />; lyk += fas; blad = <><p className="talning">{fas + 1} / 5</p><h2>{FRJ[fas][0]}</h2><Mal>{FRJ[fas][1]} <H b="Gu 977, 1003" r={FRJ[fas][2]} /></Mal><div className="takkar">{fas === 4 && <button type="button" className="adal" onClick={() => fara(3)}>Áfram að klofnun</button>}<button type="button" onClick={() => setLota(lota + 1)}>Spila aftur</button></div></> }
    else if (i === 3) { sena = <Klofnun st={klo} />; lyk += klo; blad = <><h2>{KLO[klo][0]}</h2><Mal>{KLO[klo][1]} <H b={KLO[klo][2]} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => (klo < 4 ? setKlo(klo + 1) : fara(4))}>{klo < 4 ? 'Skipta' : 'Áfram að blöðrustigi'}</button>{klo > 0 && <button type="button" onClick={() => setKlo(klo - 1)}>Til baka</button>}</div></> }
    else {
      sena = i === 1 ? <Egglos /> : i === 4 ? <Blodrustig /> : <Bolfesta />
      blad = <><h2>{s.h}</h2><Mal>{s.x} <H b={s.b} /></Mal>{i === 1 && <Mal className="smatt">Eggið losnar sem annars stigs eggfruma (23 litningar) og lýkur meiósu II aðeins við frjóvgun. <H b="Gu 1003" /></Mal>}{i === 4 && <Mal className="smatt">Skorið í sundur til að sjá inn.</Mal>}{i === 5 && <Mal className="smatt">Næringarhýðið losar hCG fljótt eftir bólfestu og það er hormónið sem þungunarpróf greina. <H b="Gu 1008; 568" /></Mal>}
        <div className="takkar"><button type="button" className="adal" onClick={() => fara((i + 1) % EGG.length)}>{i === 1 ? 'Áfram að frjóvgun' : i === 4 ? 'Áfram að bólfestu' : 'Byrja aftur'}</button></div></>
    }
  } else if (ham === 'medganga') {
    nidri = <Strengur s={MED} i={i} fara={fara} />
    if (i === 0) {
      const v = VIKUR.find((q) => vika <= q.til) ?? VIKUR[8]; horn = HORN.vika; sena = <><Legid vika={vika} /><MedgonguNofn vika={vika} /></>; lyk += v.fra
      blad = <><h2>Vika {vika}: {vika < 9 ? 'fósturvísir' : 'fóstur'}</h2><Mal>{v.x} <H b={v.b ?? '573 til 575'} /></Mal><label className="styrkur"><input type="range" min={4} max={38} step={1} value={vika} onChange={(e) => setVika(+e.target.value)} aria-label="Vikur frá frjóvgun" /></label>
        <div className="maelar"><div><span>Lengd í viku {v.fra} til {v.til}</span><b>{v.l}</b></div><div><span>Þyngd</span><b>{v.th}</b></div></div><Medgraf v={vika} />
        {vika === 6 && <Mal className="smatt">Úr einni frumu verður barn á 38 vikum. Dragðu sleðann og fylgdu því eftir. <H b="573 til 575" /></Mal>}
        <Mal className="smatt">{vika < 13 ? 'Fyrstu mánuðina heldur hCG gulbúinu gangandi svo það myndi prógesterón og estrógen.' : 'Fylgjan hefur tekið við stærstum hluta hormónaframleiðslunnar. Prógesterón heldur leginu rólegu fram að fæðingu.'} <H b="Gu 1008, 1009" /></Mal></>
    } else if (i === 1) {
      const E = EFNI[efni]; horn = HORN.tota; sena = <Fylgjutota e={efni} />; lyk += efni
      blad = <><h2>{E.att === 'stopp' ? 'Kemst ekki í gegn' : E.att === 'ut' ? 'Frá fóstri til móður' : 'Frá móður til fósturs'}</h2><Mal>{E.x} <H b="Gu 1006, 1007; 571" /></Mal>
        {efni === 'sur' && <Mal className="smatt">Fóstrið andar ekki og borðar ekki sjálft. Fylgjan sér um hvort tveggja og losar úrganginn líka. Veldu efni og sjáðu hvert það fer. <H b="Gu 1006, 1007" /></Mal>}
        <div className="kirtlaval"><h3>Hvað kemst yfir?</h3><div>{(Object.keys(EFNI) as Efni[]).map((k) => <button key={k} type="button" aria-pressed={k === efni} onClick={() => setEfni(k)}><i style={{ background: EFNI[k].c }} />{EFNI[k].n}</button>)}</div></div>
        <Mal className="smatt">Blóð móður og fósturs blandast ekki. Tvær naflaslagæðar flytja súrefnissnautt blóð til fylgjunnar og ein naflabláæð ber súrefnisríkt blóð til baka. <H b="Gu 1006, 1007; 571" /></Mal></>
    } else if (i === 2) {
      const F = FAE, sk = faeSkref(); horn = F.stig === 2 ? HORN.fut : HORN.faed; sena = <Faeding key={lota} />; lyk += F.stig
      blad = <><h2>{['Fyrsta stig: útvíkkun', 'Annað stig: barnið fæðist', 'Þriðja stig: fylgjan', 'Hringurinn er rofinn'][F.stig - 1]}</h2>
        {F.stig === 1 ? <Mal sem="ol" className="radir">{['Samdráttur þrýstir höfðinu niður', 'Teygist á leghálsinum', 'Boð fara til undirstúku', 'Heiladingull losar oxýtósín'].map((x, n) => <li key={x} className={sk === n ? 'nu' : n < sk ? 'buid' : ''}>{x}</li>)}</Mal>
          : <Mal>{F.stig === 2 ? 'Leghálsinn er fullvíkkaður og kröftugar hríðir á 1 til 3 mínútna fresti ásamt kviðvöðvasamdrætti ýta barninu út.' : F.stig === 3 ? 'Legið dregst áfram saman og ýtir fylgjunni út.' : 'Ekkert teygir lengur á leghálsinum. Boðin til undirstúku hætta og jákvæða afturvirknin stöðvast.'} <H b="Gu 1012, 1013; 577" /></Mal>}
        <div className="maelar blodmaelir"><Maelir n="Útvíkkun" g={F.utv} c="#ffc45a" t={`${Math.round(F.utv * 10)} cm`} /><Maelir n="Oxýtósín" g={F.stig === 4 ? 0.12 : F.oxy} c="#5ab0ff" /></div>
        <div className="takkar">{F.stig < 4 ? <button type="button" className="adal" disabled={F.t < HRID} onClick={() => hrid()}>{F.n ? 'Næsta hríð' : 'Fyrsta hríð'}</button> : <button type="button" className="adal" onClick={() => { nullaFae(); setLota(lota + 1) }}>Aftur frá byrjun</button>}</div>{F.stig === 1 && <Mal className="smatt">{F.n ? <>Hver hríð þarf að vera sterkari en sú síðasta. Annars fjara þær út og fæðingin fer ekki af stað. Útvíkkunin tekur oftast 6 til 12 klukkustundir en getur tekið lengri tíma við fyrstu fæðingu. <H b="Gu 1013; 577" r={['abalos18', 'tilden19']} /></> : <>Legið þarf að opnast og ýta barninu út. Hver hríð kallar á þá næstu og þær styrkjast þar til barnið er fætt. Smelltu á „Fyrsta hríð“. <H b="Gu 1013" /></>}</Mal>}</>
    } else {
      const M = MJOLK; horn = HORN.mjolk; sena = <Mjolk />; lyk += M.t < 1.8 ? 'a' : M.t < 4.6 ? 'b' : 'c'
      blad = <><h2>{M.t < 1.8 ? 'Boðin fara til heilans' : M.t < 4.6 ? 'Mjólkin losnar' : 'Tvö hormón, tvö verk'}</h2><Mal>{M.t < 1.8 ? 'Sog á geirvörtu sendir taugaboð til undirstúku sem örvar losun bæði oxýtósíns og prólaktíns.' : M.t < 4.6 ? 'Oxýtósín úr afturhluta heiladinguls fær vöðvaþekjufrumur í brjóstinu til að kreista mjólkina út í gangana.' : 'Prólaktín örvar kirtilfrumurnar til að mynda mjólk en oxýtósín losar hana út. Sog barnsins heldur báðum gangandi.'} <H b="Gu 905, 1014, 1015" /></Mal>
        <div className="takkar"><button type="button" className="adal" disabled={M.t < 5} onClick={() => sjuga()}>Barnið sýgur</button></div><ul className="lykill i-rod"><li><i style={{ background: '#5ab0ff' }} />Oxýtósín</li><li><i style={{ background: '#ff8ab8' }} />Prólaktín</li></ul>
        <Mal className="smatt">Hátt estrógen og prógesterón hamla mjólkurmyndun á meðgöngu. Fyrstu dagana kemur næringarríkur broddur með mikilvægum IgA-mótefnum. <H b="Gu 1014, 1015; Ja 426" /></Mal>
        <div className="takkar"><button type="button" onClick={() => stokkva('/brjostid/losun')}>Sjá allt um brjóstið og mjólkina</button></div></>
    }
  } else if (ham === 'varnir') {
    const v = VARNIR[vorn]; lyk += vorn; horn = v.id === 'karl' ? HORN.karl : HORN.kona; sena = v.id === 'karl' ? <Karl stod={-1} rofin /> : <Kona key={v.id} vorn={v.id as Vorn} />
    blad = <><h2>{v.h}</h2><Mal>{v.x} <H b={v.b} /></Mal>
      {vorn === 0 && <Mal className="smatt">Til að þungun verði þurfa egg og sáðfruma að hittast og fósturvísir að festast í leginu. Veldu aðferð og sjáðu hvar hún rýfur þá leið. <H b="Gu 1003, 1005" /></Mal>}
      <div className="maelar blodmaelir"><Maelir n="Þunganir, rétt notkun" g={v.r[0] / 100} c="#7fe0b0" t={`${String(v.r[0]).replace('.', ',')}%`} /><Maelir n="Þunganir, venjuleg notkun" g={parseFloat(v.r[1].split(' ').pop()!.replace(',', '.')) / 100} c="#ffc45a" t={`${v.r[1]}%`} /></div>
      <div className="kirtlaval"><h3>Veldu aðferð</h3><div>{VARNIR.map((x, n) => <button key={x.n} type="button" aria-pressed={n === vorn} onClick={() => setVorn(n)}>{x.n}</button>)}</div></div><Mal className="smatt">Hlutfall þungana á fyrsta ári. <H b="555" /></Mal></>
  } else { blad = <Prof spurningar={SPURN} />; sena = <Kona stod={-1} nofn={false} />; horn = HORN.kona }
  return (
    <Leiksvid titill="Æxlunin" heim={heim} ham={ham} hamir={[['heild', 'Æxlunarfærin'], ['sad', 'Sáðfruman'], ['kven', 'Kvenlíffærin'], ['hringur', 'Tíðahringurinn'], ['egg', 'Eggið'], ['medganga', 'Meðgangan'], ['varnir', 'Getnaðarvarnir'], ['prof', 'Prófa mig']]} onHam={(h) => { setHam(h); konan.nulla(); karlinn.nulla(); fara(0); setSpilar(false); setEf('') }} lykill={lyk} blad={blad} nidri={nidri}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} max={ham === 'kven' ? 34 : 26} lysing="Þrívíddarmynd af æxlunarfærum og fósturþroska"><Suspense fallback={null}>{sena}</Suspense></Strigi>
    </Leiksvid>
  )
}
