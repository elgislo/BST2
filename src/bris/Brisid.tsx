import { Suspense, useState } from 'react'
import { H } from '../components/Smatt'
import { BRISHLUTAR } from '../data/organs'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Nagrannar, Safar, type Bilun, type Sjonarhorn } from './BrisidSena'
import { SPURN } from './spurnbris'

type Ham = 'hlutar' | 'safi' | 'bilun' | 'prof'
const MJO = innerWidth < 760
const HORN: Record<'hlutar' | 'safi' | 'krabbi', Horn> = MJO
  ? { hlutar: { fra: [0.3, 0.8, 5.2], a: [0.02, -0.4, 0] }, safi: { fra: [0.1, 0.6, 4.1], a: [-0.14, -0.32, 0] }, krabbi: { fra: [0.2, 0.8, 5.2], a: [-0.1, -0.2, 0] } }
  : { hlutar: { fra: [0.5, 0.9, 5], a: [-0.28, 0.02, 0] }, safi: { fra: [0.1, 0.55, 3.7], a: [-0.38, 0.06, 0] }, krabbi: { fra: [0.3, 0.8, 5], a: [-0.5, 0.25, 0] } }
const FYRST: Record<Sjonarhorn, string> = { allt: 'bris', gangar: 'brisras', slag: 'miltisslagaed', blaa: 'portaed' }
const BIL: Record<Bilun, { n: string; x: string; b?: string; r?: string[]; y: string; yb?: string; yr?: string[] }> = {
  steinn: { n: 'Gallsteinn', x: 'Kólesteról getur kristallast í gallinu. Steinninn stíflar rásina og gallið kemst ekki niður.', b: '470', y: 'Gallsteinar (38%) og áfengi (36%) eru algengustu orsakir bráðrar brisbólgu í þróuðum löndum.', yr: ['walk'] },
  bolga: { n: 'Brisbólga', x: 'Trypsín virkjast inni í brisinu og varnir þess gegn eigin ensímum ráða ekki við það.', r: ['walk'], y: 'Greining krefst tveggja af þremur: dæmigerðra kviðverkja, lípasa eða amýlasa yfir þreföldum efri mörkum, eða einkennandi myndar.', yr: ['wang19'] },
  krabbi: { n: 'Krabbamein', x: 'Algengast eftir fimmtugt og oftar í körlum. Einkenni eru fá þar til það er langt gengið, oft komið í eitla, lifur eða lungu.', b: '467', y: 'Tengist feitum mat, miklu áfengi, erfðum, reykingum og langvinnri brisbólgu.', yb: '467' },
  hring: { n: 'Hringbris', x: 'Meðfæddur galli. Brisvefur umlykur skeifugörnina og getur þrengt að henni. Um eitt af hverjum 12.000 til 15.000 börnum.', r: ['ojo', 'takase'], y: 'Algengara er klofið bris, sem fannst hjá 4,5% af 8.260 manns. Þar renna gangar fósturbrumanna tveggja ekki saman.', yr: ['ojo', 'takase'] },
}
export default function Brisid({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('hlutar'), [syn, setSyn] = useState<Sjonarhorn>('allt'), [valid, setValid] = useState('bris'), [nofn, setNofn] = useState(!MJO), [bordar, setBordar] = useState(false), [bilun, setBilun] = useState<Bilun>('steinn')
  const v = BRISHLUTAR.find((h) => h.id === valid)!, B = BIL[bilun]
  const blad = ham === 'hlutar' ? <><h2>{v.nafn}</h2><p className="latina">{v.latina}</p><p className="meginmal">{v.texti} <H b={v.bls} r={v.refs} /></p>
    <div className="takkar">{([['allt', 'Yfirlit'], ['gangar', 'Gangar'], ['slag', 'Slagæðar'], ['blaa', 'Bláæðar']] as [Sjonarhorn, string][]).map(([k, t]) => <button key={k} type="button" aria-pressed={k === syn} onClick={() => { setSyn(k); setValid(FYRST[k]) }}>{t}</button>)}</div>
    <div className="takkar"><button type="button" aria-pressed={nofn} onClick={() => setNofn(!nofn)}>Sýna nöfn</button></div></>
    : ham === 'safi' ? <><h2>{bordar ? 'Eftir máltíð' : 'Milli mála'}</h2><p className="meginmal">{bordar ? <>Mauk úr maga kemur í skeifugörn. Hún losar CCK og sekretín. Gallblaðran dregst saman og brissafinn streymir. <H b="480" /></> : <>Hringvöðvinn við skeifugörn er lokaður. Gallið frá lifrinni leitar upp í gallblöðruna og bíður þar. <H b="469" /></>}</p>
      <div className="takkar"><button type="button" className="adal" onClick={() => setBordar(!bordar)}>{bordar ? 'Fasta' : 'Borða'}</button><button type="button" aria-pressed={nofn} onClick={() => setNofn(!nofn)}>Sýna nöfn</button></div>
      <ul className="lykill i-rod"><li><i style={{ background: '#7ce0ff' }} />Brissafi, pH 7,1 til 8,2</li><li><i style={{ background: '#c8f03a' }} />Gall</li></ul>
      <p className="smatt">Brissafinn stöðvar pepsín og flytur ensím. Gallsölt dreifa fitunni í örsmáa dropa. <H b="467, 469" /></p></>
      : ham === 'bilun' ? <><h2>{B.n}</h2><p className="meginmal">{B.x} <H b={B.b} r={B.r} /></p><p className="smatt">{B.y} <H b={B.yb} r={B.yr} /></p>
        <div className="takkar">{(Object.keys(BIL) as Bilun[]).map((k) => <button key={k} type="button" aria-pressed={k === bilun} onClick={() => setBilun(k)}>{BIL[k].n}</button>)}</div>
        {bilun === 'bolga' && <p className="smatt">Í arfgengri brisbólgu getur brisið líklega ekki óvirkjað trypsín eins og það á að gera. <H r={['whit']} /></p>}
        {!MJO && <div className="takkar"><button type="button" aria-pressed={nofn} onClick={() => setNofn(!nofn)}>Sýna nöfn</button></div>}</>
        : <Prof spurningar={SPURN} />
  return (
    <Leiksvid titill="Brisið" heim={heim} ham={ham} hamir={[['hlutar', 'Nágrannar'], ['safi', 'Safarnir'], ['bilun', 'Þegar það bregst'], ['prof', 'Prófa mig']]} onHam={setHam} lykill={ham + (ham === 'hlutar' ? valid : ham === 'safi' ? bordar : ham === 'bilun' ? bilun : '')} blad={blad}>
      {ham === 'safi' || ham === 'bilun'
        ? <Strigi key="s" horn={ham === 'bilun' && bilun === 'krabbi' ? HORN.krabbi : HORN.safi} hlidrun={0.1} ljomi={0.3} min={1.2} max={9} lysing="Bris, gallrásir og skeifugörn með flæði galls og brissafa"><Suspense fallback={null}><Safar bordar={ham === 'safi' ? bordar : bilun === 'steinn'} bilun={ham === 'bilun' ? bilun : null} nofn={nofn} /></Suspense></Strigi>
        : <Strigi key="h" horn={HORN.hlutar} hlidrun={0.1} ljomi={0.25} min={1.2} max={11} lysing="Bris með æðum og nágrannalíffærum"><Suspense fallback={null}><Nagrannar syn={syn} valid={valid} onVelja={setValid} nofn={nofn && ham === 'hlutar'} merki={ham === 'hlutar'} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
