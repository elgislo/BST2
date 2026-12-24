import { Suspense, useEffect, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurn'
import { BL, Bladra, hosta, nullaBl } from './Bladra'
import { EFNI, HLUTAR, NYRA, Nyrungur, type EfniId, type Hluti } from './Nyrungur'
import { PARTAR, Sneid, Thrystisvid } from './Senur'

type Ham = 'efni' | 'vatn' | 'thryst' | 'sneid' | 'bladra' | 'prof'
const SPA: Record<EfniId, { rett: number; t: string; tala: string; b: string }> = {
  vatn: { rett: 1, t: 'Um 180 lítrar síast á dag en aðeins 1 til 2 enda í þvagi. Mest fer til baka í bugapíplu nær, um 65%.', tala: '180 l síaðir, 178 til 179 l teknir upp', b: '510, 512' },
  glukosi: { rett: 0, t: 'Bugapípla nær tekur allan glúkósann upp aftur. Í sykursýki hafa ferjurnar ekki undan og afgangurinn fer í þvagið.', tala: '162 g síuð, 162 g tekin upp', b: '510, 512, 513' },
  protein: { rett: 0, t: 'Flest plasmaprótein eru of stór til að komast um síuna. Þau halda áfram með blóðinu.', tala: '2 g síuð, 1,9 g tekin upp', b: '510' },
  natrium: { rett: 1, t: 'Nær allt natríum fer til baka. Aldósterón stillir síðustu prósenturnar í safnpíplunni.', tala: '579 g síuð, 575 g tekin upp', b: '510, 512, 513' },
  urea: { rett: 2, t: 'Þvagefni er úrgangur úr niðurbroti amínósýra. Rúmur helmingur af því sem síast fer út.', tala: '54 g síuð, 24 g tekin upp, 30 g í þvag', b: '510, 513' },
  kalium: { rett: 1, t: 'Allt sem síast er tekið upp. Safnpíplan seytir svo því kalíum sem líkaminn þarf að losna við.', tala: '29,6 g síuð og tekin upp, 2 g seytt', b: '510, 512, 513' },
  kreatinin: { rett: 2, t: 'Kreatínín kemur úr kreatíni í vöðvum. Ekkert af því er tekið upp aftur.', tala: '1,6 g síuð, ekkert tekið upp', b: '510, 513' },
}
const SVOR = ['Nánast ekkert', 'Lítill hluti', 'Helmingur eða meira']
const HL: Record<Hluti, { t: string; b: string }> = {
  hnodri: { t: 'Hér síast vatn og smáar sameindir úr blóðinu. Fráfærsluslagæðlingurinn er þrengri en aðfærsluslagæðlingurinn og það heldur þrýstingnum uppi.', b: '509, 510' },
  bnaer: { t: 'Tekur upp allan glúkósa og amínósýrur og um 65% af vatninu.', b: '512' },
  nidur: { t: 'Leiðin niður í merginn. Henle-lykkjan tekur upp um 15% af vatninu.', b: '508, 512' },
  upp: { t: 'Leiðin aftur upp í börkinn. Jónir halda áfram að fara upp úr pípluvökvanum.', b: '508, 512' },
  bfjaer: { t: 'Tekur upp 10 til 15% af vatninu og um 5% af natríum. PTH eykur upptöku kalsíums hér.', b: '512, 514' },
  safn: { t: 'Fínstillingin. ADH ræður vatninu, aldósterón ræður natríum og kalíum.', b: '512, 513' },
}
const TILVIK: { n: string; q: string; o: [string, number][]; rett: number; adh: number; t: string; b: string }[] = [
  { n: 'Maraþon án vatns', q: 'Þú svitnar og drekkur ekkert. Hvað gerir ADH?', o: [['Eykst', 1], ['Minnkar', 0]], rett: 0, adh: 1, t: 'Osmónemar í undirstúku nema strax 1% fall í vatnsstyrk blóðsins. ADH eykst, vatnsgöngum fjölgar og þvagið verður lítið og dökkt.', b: '513' },
  { n: '2 lítrar af vatni', q: 'Blóðið þynnist. Hvað gerir ADH?', o: [['Eykst', 1], ['Minnkar', 0]], rett: 1, adh: 0.03, t: 'Vatnsgöngin eru tekin úr himnunni. Safnpíplan hleypir þá litlu vatni í gegn og þvagið verður mikið og þunnt.', b: '513' },
  { n: 'Áfengi', q: 'Þú færð þér í glas. Hvað gerir ADH?', o: [['Eykst', 1], ['Minnkar', 0]], rett: 1, adh: 0.12, t: 'Áfengi hamlar losun ADH. Þú missir meira vatn en líkaminn vill.', b: '312, 513' },
  { n: 'Blæðing', q: 'Blóðmagnið fellur. Hvað gerir ADH?', o: [['Eykst', 1], ['Minnkar', 0]], rett: 0, adh: 0.95, t: 'Minna blóðmagn er annað sterkt áreiti á ADH. Það heldur í vatnið og þrengir líka æðar.', b: '377, 513' },
]
interface Skref { q: string; rett: string; t: string; b: string; str?: { fra: string; til: string; litur: string; n: string }[]; bth: number }
const KEDJA: Record<'lagur' | 'har', { n: string; x: string; s: Skref[]; lok: string }> = {
  lagur: { n: 'Of lágur', x: 'Þú hefur misst blóð. Náðu þrýstingnum upp.', lok: 'Taugarnar brugðust við strax. Hormónin og nýrun halda þrýstingnum uppi til lengri tíma.', s: [
    { q: 'Þrýstinemar í hálsi og ósæð teygjast minna. Hvert berast boðin?', rett: 'heili', t: 'Stillistöð hjarta og æða er í mænukylfu. Hún eykur driftaugaboð og minnkar sefboð.', b: '376', str: [{ fra: 'heili', til: 'hjarta', litur: '#ffd34d', n: 'Driftaugaboð' }], bth: 0.34 },
    { q: 'Minna blóð rennur um eitt líffærið og það losar renín. Hvaða?', rett: 'nyru', t: 'Renín er ensím. Það kemur af stað hvarfi í blóðinu sem myndar óvirkt angíótensín I.', b: '322, 377', str: [{ fra: 'nyru', til: 'berkjur', litur: '#ff9a4d', n: 'Renín og angíótensín I' }], bth: 0.38 },
    { q: 'Hvar breytir ACE angíótensíni I í angíótensín II?', rett: 'berkjur', t: 'Það gerist þegar blóðið rennur um lungun. Angíótensín II þrengir slagæðlinga.', b: '322, 377', str: [{ fra: 'berkjur', til: 'nyrnahettur', litur: '#ff5a55', n: 'Angíótensín II' }], bth: 0.55 },
    { q: 'Angíótensín II örvar líka kirtil. Hvaða?', rett: 'nyrnahettur', t: 'Börkur nýrnahettnanna losar aldósterón.', b: '322, 377', str: [{ fra: 'nyrnahettur', til: 'nyru', litur: '#ffc84d', n: 'Aldósterón' }], bth: 0.62 },
    { q: 'Hvert fer aldósterón til að halda í salt?', rett: 'nyru', t: 'Safnpíplurnar taka upp meira natríum. Vatn eltir og blóðmagnið eykst.', b: '377, 513', bth: 0.72 },
    { q: 'Eitt hormón enn heldur í vatn. Hvaðan losnar ADH?', rett: 'heiladingull', t: 'Undirstúkan myndar ADH og aftari heiladingull losar það. Það þrengir líka æðar.', b: '312, 377', str: [{ fra: 'heiladingull', til: 'nyru', litur: '#5ccfff', n: 'ADH' }], bth: 0.8 }] },
  har: { n: 'Of hár', x: 'Blóðmagnið er of mikið og þrýstingurinn hár. Náðu honum niður.', lok: 'Hjartað slær hægar, æðar víkka og nýrun losa salt og vatn.', s: [
    { q: 'Þrýstinemarnir senda örari boð. Hvert?', rett: 'heili', t: 'Stillistöðin eykur sefboð um flökkutaug og dregur úr driftaugaboðum. Hjartað hægir á sér og æðar víkka.', b: '376', str: [{ fra: 'heili', til: 'hjarta', litur: '#7fe0b0', n: 'Flökkutaug' }], bth: 1.1 },
    { q: 'Gáttir eins líffæris losa hormón sem lækkar þrýsting. Hvaða líffæri?', rett: 'hjarta', t: 'Frumur í gáttunum losa ANP. Það víkkar æðar.', b: '377', str: [{ fra: 'hjarta', til: 'nyru', litur: '#b98aff', n: 'ANP' }], bth: 0.98 },
    { q: 'Hvar veldur ANP því að salt og vatn tapast?', rett: 'nyru', t: 'Síunin eykst og minna natríum er tekið upp. Blóðmagnið minnkar.', b: '377, 511, 513', bth: 0.84 }] },
}
const TOMT: NonNullable<Skref['str']> = []
const NOFN: Record<string, string> = { nyru: 'Nýrun', lifur: 'Lifrin', berkjur: 'Lungun', nyrnahettur: 'Nýrnahetturnar', heiladingull: 'Heiladingullinn', hjarta: 'Hjartað', heili: 'Heilinn' }
/** Myndavélin fer að hlutanum sem er valinn. */
const NAER: Record<Hluti, Horn> = { hnodri: { fra: [-2.6, 4.7, 7.2], a: [-3.5, 3.6, 0.2] }, bnaer: { fra: [-0.2, 5, 8.5], a: [-0.8, 3.9, 0] }, nidur: { fra: [1.2, -0.6, 11], a: [0.7, -1.4, 0] }, upp: { fra: [2, -0.6, 11], a: [1.1, -1, 0] }, bfjaer: { fra: [2.8, 5, 8.5], a: [2.3, 3.9, 0] }, safn: { fra: [4.8, -0.4, 10.5], a: [4.1, -1, 0] } }
const LANGT: Horn = innerWidth < 760 ? { fra: [-0.1, 0.9, 32], a: [-0.2, -0.1, 0] } : { fra: [0.6, 0.2, 21], a: [0.4, 0, 0] }, VATN: Horn = { fra: [4.2, -2.9, 18.5], a: [2.2, -3, 0] }, SN: Horn = { fra: [1.6, 0.6, 14.6], a: [0.3, 0, 0] }, KR: Horn = { fra: [0.4, 4.3, 14.5], a: [0.15, 4.3, 0] }
const BLH: Horn = innerWidth < 760 ? { fra: [0.4, 0.4, 15.5], a: [0, -0.7, 0] } : { fra: [0.8, 0.9, 15.5], a: [0.5, 0.35, 0] }
const magn = (a: number) => (a > 0.85 ? 'um 0,5 l á dag' : a < 0.2 ? 'mikið og þunnt' : '1 til 2 l á dag')

export default function Nyrun({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('efni'), [efni, setEfni] = useState<EfniId>('vatn'), [spa, setSpa] = useState<number | null>(null), [syki, setSyki] = useState(false), [hl, setHl] = useState<Hluti | null>(null), [buid, setBuid] = useState<EfniId[]>([])
  const [adh, setAdh] = useState(0.5), [til, setTil] = useState<number | null>(null), [sv, setSv] = useState<number | null>(null), [part, setPart] = useState('borkur')
  const [ked, setKed] = useState<'lagur' | 'har' | null>(null), [k, setK] = useState(0), [sm, setSm] = useState(''), [vill, setVill] = useState(0)
  NYRA.adh = ham === 'vatn' ? adh : 0.5; NYRA.syki = syki
  const E = SPA[efni], nyttEfni = (e: EfniId) => { setEfni(e); setSpa(null); setSyki(false); setHl(null) }
  const eBlad = (
    <><div className="valkostir i-rod">{(Object.keys(EFNI) as EfniId[]).map((e) => <button key={e} type="button" aria-pressed={e === efni} onClick={() => nyttEfni(e)}><i className="doppa" style={{ background: EFNI[e].litur }} />{EFNI[e].n}{buid.includes(e) ? ' ✓' : ''}</button>)}</div>
      {hl ? <><h2>{HLUTAR[hl].n}</h2><p className="meginmal">{HL[hl].t} <H b={HL[hl].b} /></p><div className="takkar"><button type="button" onClick={() => setHl(null)}>Aftur að efninu</button></div></>
        : spa === null ? <><h2>Hve mikið af því sem síast endar í þvagi?</h2><div className="valkostir">{SVOR.map((x, i) => <button key={x} type="button" onClick={() => { setSpa(i); setBuid([...new Set([...buid, efni])]) }}>{x}</button>)}</div></>
          : <><p className={`domur ${spa === E.rett ? 'rett' : 'rangt'}`}>{spa === E.rett ? 'Rétt' : `Nei. Svarið er: ${SVOR[E.rett].toLowerCase()}`}</p><p className="meginmal">{E.t} <H b={E.b} /></p><p className="talning">{E.tala}</p>{efni === 'glukosi' && <div className="takkar"><button type="button" aria-pressed={syki} onClick={() => setSyki(!syki)}>Of hár blóðsykur</button></div>}</>}
      {!hl && <div className="valkostir i-rod">{(Object.keys(HLUTAR) as Hluti[]).map((h) => <button key={h} type="button" onClick={() => setHl(h)}>{HLUTAR[h].n}</button>)}</div>}</>
  )
  const T = til === null ? null : TILVIK[til]
  const vBlad = (
    <><div className="valkostir i-rod">{TILVIK.map((x, i) => <button key={x.n} type="button" aria-pressed={i === til} onClick={() => { setTil(i); setSv(null); setAdh(0.5) }}>{x.n}</button>)}</div>
      {!T ? <><h2>Hve mikið vatn viltu halda í?</h2><p className="meginmal">Bláu droparnir eru vatn. Það kemst til baka í blóðið um vatnsgöngin og ADH ræður hve mörg þau eru. <H b="513" /></p></>
        : sv === null ? <><h2>{T.q}</h2><div className="valkostir">{T.o.map(([x], i) => <button key={x} type="button" onClick={() => { setSv(i); setAdh(T.adh) }}>{x}</button>)}</div></>
          : <><p className={`domur ${sv === T.rett ? 'rett' : 'rangt'}`}>{sv === T.rett ? 'Rétt' : `Nei, það ${T.o[T.rett][0].toLowerCase()}`}</p><p className="meginmal">{T.t} <H b={T.b} /></p></>}
      <div className="styrkur"><label>ADH í blóði<input type="range" min={0} max={1} step={0.01} value={adh} onChange={(e) => { setAdh(+e.target.value); if (sv === null) setTil(null) }} /></label></div>
      <div className="maelar"><div><span>Þvag</span><b>{magn(adh)}</b></div><div><span>Litur</span><b>{adh > 0.7 ? 'dökkur' : adh < 0.3 ? 'nær glær' : 'gulur'}</b></div></div></>
  )
  const K = ked ? KEDJA[ked] : null, S = K?.s[k], rett = !!S && sm === S.rett, bth = !K ? 0.8 : S && !rett ? (k ? K.s[k - 1].bth : ked === 'lagur' ? 0.3 : 1.25) : (S ?? K.s.at(-1)!).bth
  const mael = <div className="maelistikur"><div><span>Blóðþrýstingur{bth < 0.7 ? ', of lágur' : bth > 0.92 ? ', of hár' : ', eðlilegur'}</span><i className="bth"><u style={{ width: `${bth * 64}%`, background: bth < 0.7 || bth > 0.92 ? '#ffc45a' : '#7fe0b0' }} /></i></div></div>
  const byrja = (x: 'lagur' | 'har') => { setKed(x); setK(0); setSm(''); setVill(0) }
  const kveikja = <div className="takkar"><button type="button" className={ked ? '' : 'adal'} onClick={() => byrja('lagur')}>Of lágur</button><button type="button" className={ked ? '' : 'adal'} onClick={() => byrja('har')}>Of hár</button></div>
  const kBlad = !K ? <><h2>Náðu jafnvægi</h2><p className="meginmal">Taugar, hormón og nýru halda blóðþrýstingnum réttum. Hvernig er hann núna?</p>{kveikja}</>
    : !S ? <><h2>Aftur í jafnvægi</h2>{mael}<p className="meginmal">{K.lok}</p>{kveikja}</> : (
      <><p className="talning">{K.n}, {k + 1} / {K.s.length}</p>{mael}<h2>{S.q}</h2>{k === 0 && !sm && <p className="meginmal">{K.x}</p>}
        {sm && !rett && <p className="domur rangt">{NOFN[sm]} er ekki rétt svar. {vill > 1 ? 'Rétta líffærið blikkar núna.' : 'Reyndu aftur.'}</p>}
        {!sm && <p className="smatt">Líffærin sem blikka eru svarmöguleikarnir. Smelltu á eitt þeirra.</p>}
        {rett && <><p className="domur rett">{NOFN[S.rett]}</p><p className="meginmal">{S.t} <H b={S.b} /></p><div className="takkar"><button type="button" className="adal" onClick={() => { setK(k + 1); setSm(''); setVill(0) }}>Áfram</button></div></>}</>
    )
  const P = PARTAR[part], sBlad = <><h2>{P.n}</h2><p className="meginmal">{P.x} <H b={P.b} /></p><div className="maelar"><div><span>Blóð inn</span><b>um 1,2 l á mínútu</b></div><div><span>Þvag út</span><b>1 til 2 l á dag</b></div></div><div className="valkostir i-rod">{Object.entries(PARTAR).map(([n, x]) => <button key={n} type="button" aria-pressed={n === part} onClick={() => setPart(n)}>{x.n}</button>)}</div></>
  const [, tikk] = useState(0)
  useEffect(() => { if (ham !== 'bladra') return; nullaBl(); const id = setInterval(() => tikk((x) => x + 1), 120); return () => clearInterval(id) }, [ham])
  const B = BL, sk = B.laeti ? 3 : B.v < 200 ? 0 : B.v < 420 ? 1 : 2
  const blBlad = <><h2>Þvagblaðran</h2><p className="meginmal">{[
    'Blaðran fyllist. Þvagið kemur með þvagleiðurum frá nýrunum og fellingar í slímhúðinni sléttast.', 'Tognemar í veggnum senda boð til mænunnar þegar þvagið fer yfir 200 til 400 ml. Þú finnur þörfina.', 'Þú heldur ytri hringvöðvanum lokuðum með viljanum. Það lærist á fyrstu árunum.', 'Mænan sendir sefboð. Blöðruveggurinn dregst saman, innri hringvöðvinn slaknar og sá ytri slaknar um leið.'][sk]} <H b="517, 518" /></p>
    <div className="maelar thett"><div><span>Þvag</span><b>{Math.round(B.v / 10) * 10} ml</b></div><div><span>Innri</span><b>{B.i > 0.3 ? 'opinn' : 'lokaður'}</b></div><div><span>Ytri</span><b>{B.e > 0.3 ? 'opinn' : 'lokaður'}</b></div></div>
    <div className="maelistikur"><div><span>Fylling</span><i><u style={{ width: `${Math.min(100, B.v / 8)}%`, background: B.v > 420 ? '#ffc45a' : '#ffe06a' }} /></i></div></div>
    <div className="takkar"><button type="button" className="adal" disabled={B.barn || (!B.laeti && B.v < 110)} onClick={() => { B.halda = B.laeti }}>{B.laeti ? 'Halda í sér' : 'Pissa'}</button><button type="button" onClick={hosta}>Hósta</button></div>
    <div className="takkar"><button type="button" aria-pressed={B.barn} onClick={() => nullaBl({ barn: !B.barn })}>Ungbarn</button><button type="button" aria-pressed={B.veik} onClick={() => { B.veik = !B.veik }}>Veikir hringvöðvar</button></div>
    {(B.barn || B.veik) && <p className="smatt">{B.barn ? 'Taugarnar til ytri hringvöðvans eru ekki fullþroskaðar. Blaðran tæmist sjálfkrafa þegar hún er nógu full.' : 'Áreynsluþvagleki. Hósti, hlátur eða lyftingar auka þrýsting í kviðnum og þvag lekur.'} <H b="518" /></p>}</>
  const lyst = ['nyru', 'lifur', 'berkjur', 'nyrnahettur', 'heiladingull', 'hjarta', 'heili']
  return (
    <Leiksvid titill="Nýrun" heim={heim} ham={ham} hamir={[['efni', 'Fylgdu efninu'], ['vatn', 'Stýrðu vatninu'], ['thryst', 'Blóðþrýstingur'], ['sneid', 'Nýrað í sneið'], ['bladra', 'Þvagblaðran'], ['prof', 'Prófa mig']]} onHam={setHam} lykill={ham + (ham === 'efni' ? `${efni}${spa}${hl}` : ham === 'vatn' ? `${til}${sv}` : ham === 'thryst' ? `${ked}${k}${rett}` : ham === 'sneid' ? part : '')} blad={ham === 'efni' ? eBlad : ham === 'vatn' ? vBlad : ham === 'thryst' ? kBlad : ham === 'sneid' ? sBlad : ham === 'bladra' ? blBlad : <Prof spurningar={SPURN} />}>
      {ham === 'thryst' ? <Strigi key="t" horn={KR} hlidrun={0.12} ljomi={0.35} lysing="Líffærin sem stýra blóðþrýstingi"><Suspense fallback={null}><Thrystisvid lyst={lyst} bida={!!S && !rett} hjalp={S && !rett && vill > 1 ? S.rett : undefined} onVelja={(n) => { if (S && !rett && NOFN[n]) { setSm(n); if (n !== S.rett) setVill(vill + 1) } }} straumar={rett ? S!.str ?? TOMT : TOMT} /></Suspense></Strigi>
        : ham === 'bladra' ? <Strigi key="b" horn={BLH} hlidrun={0.12} ljomi={0.35} lysing="Þvagblaðra í sneið með taugum og hringvöðvum"><Suspense fallback={null}><Bladra /></Suspense></Strigi>
        : ham === 'sneid' ? <Strigi key="s" horn={SN} hlidrun={0.1} ljomi={0.3} lysing="Nýra skorið í tvennt"><Suspense fallback={null}><Sneid valid={part} onVelja={setPart} /></Suspense></Strigi>
          : <Strigi key="n" horn={ham === 'vatn' ? VATN : hl ? NAER[hl] : LANGT} hlidrun={0.13} ljomi={0.35} lysing="Nýrungur með vökva og blóði á ferð"><Nyrungur efni={ham === 'efni' ? [efni] : ham === 'vatn' ? ['vatn'] : ['vatn', 'natrium', 'glukosi', 'urea', 'protein']} merktur={hl} vatnslag={ham === 'vatn'} /></Strigi>}
    </Leiksvid>
  )
}
