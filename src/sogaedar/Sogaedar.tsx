import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof, type Spurn } from '../svid/Prof'
import { Kort, STADIR } from './Kort'
import { DAELA, dael, Eitill, Hurdin, Milta, Skolinn, Sogaed, Vefur, type Miltaverk, type Orsok } from './Vefur'

type Ham = 'vessi' | 'liffaeri' | 'bjugur' | 'mein' | 'kort' | 'prof'
const HORN: Record<string, Horn> = {
  vefur: { fra: [1.8, 0.8, 17], a: [0.9, -0.5, 0] }, hurd: { fra: [1.9, 0.9, 13.4], a: [0.9, -0.35, 0] }, dael: { fra: [1.6, 0.4, 15.6], a: [0.6, -0.55, 0] }, eitill: { fra: [1, 0.4, 13.4], a: [0.5, -0.35, 0] },
  bolur: { fra: [1.2, 2.6, 17], a: [0.2, 1.7, 0] }, allur: { fra: [1.4, 1.2, 28], a: [0.3, -1.3, 0] }, mot: { fra: [0.6, 5, 5.6], a: [0.05, 4.65, 0.1] }, haus: { fra: [2.6, 6.1, 5.2], a: [0.1, 5.75, 0.2] }, garnir: { fra: [0.9, 1.4, 7.4], a: [0.1, 0.55, 0.3] }, mergur: { fra: [1.2, 2.4, 15], a: [0.1, 1.6, 0] }, milta: { fra: [1.4, 0.7, 13], a: [0.7, -0.2, 0] }, brjost: { fra: [2.6, 4.2, 6.6], a: [0.85, 3.85, 0.4] }, dreift: { fra: [1.8, 3.4, 11.5], a: [0.1, 2.95, 0] },
}
const Strengur = ({ s, i, fara }: { s: string[]; i: number; fara: (n: number) => void }) => <ol className="leidarkort">{s.map((x, n) => <li key={x} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} onClick={() => fara(n)}>{x}</button></li>)}</ol>
const VESSI = ['Háræðin', 'Sogæðaháræðin', 'Sogæðin', 'Eitillinn', 'Rásirnar', 'Aftur í blóðið'], LIFF = ['Beinmergur', 'Hóstarkirtill', 'Eitlar', 'Milta', 'Eitlingar']
const BJ: Record<Orsok, { n: string; h: string; x: string }> = {
  engin: { n: 'Eðlilegt', h: 'Jafnvægi í vefnum', x: 'Sogæðarnar taka við því sem háræðarnar ná ekki til baka. Ekkert safnast fyrir.' },
  stifla: { n: 'Stífluð sogæð', h: 'Vessinn kemst ekki burt', x: 'Sýktur eitill eða stífluð sogæð lokar leiðinni. Vökvinn safnast fyrir á milli frumnanna.' },
  thrystingur: { n: 'Hár þrýstingur', h: 'Of mikið lekur út', x: 'Hækkaður þrýstingur í háræðum þrýstir meiri vökva út en sogæðar og háræðar ráða við.' },
  hreyfing: { n: 'Hreyfingarleysi', h: 'Dælan er stopp', x: 'Vöðvarnir dæla vessanum ekki áfram ef þeir hreyfast ekki, til dæmis við lömun.' },
}
const MEIN: { h: string; x: string }[] = [
  { h: 'Hvert fer vessi brjóstsins?', x: 'Um 75% hans fara í sogæðar hliðlægt í brjóstinu og þaðan í 20 til 40 holhandareitla. Megnið af afganginum fer að bringubeini.' },
  { h: 'Æxlið verður til', x: 'Flest brjóstakrabbamein byrja ofarlega og hliðlægt. Þaðan er stutt í holhöndina.' },
  { h: 'Fyrsti eitillinn', x: 'Krabbameinsfrumur losna og berast með vessanum. Eitillinn á að sía þær en þær geta sest þar að.' },
  { h: 'Eitil fyrir eitil', x: 'Frumurnar halda áfram í næsta eitil. Dreifing með sogæðum til annarra staða heitir meinvarp.' },
  { h: 'Fjarmeinvörp', x: 'Handan holhandareitlanna tala menn um fjarmeinvörp. Algengustu staðirnir eru lungu, lifur og bein.' },
]
const MV: Record<Miltaverk, { n: string; h: string; x: string }> = {
  syklar: { n: 'Sýklar', h: 'Hvíta kvikan verst', x: 'Blóðið fer fyrst í hvítu kvikuna. B- og T-frumur svara sýklum og stórætur éta þá.' },
  korn: { n: 'Gömul blóðkorn', h: 'Rauða kvikan hreinsar', x: 'Stórætur fjarlægja slitin og gölluð rauð blóðkorn og blóðflögur.' },
  flogur: { n: 'Blóðflögur', h: 'Rauða kvikan geymir', x: 'Hér getur allt að þriðjungur blóðflagna líkamans verið í geymslu.' },
}
const EITL: { n: string; h: string; x: string; lysa: string[]; nofn: string[]; horn: string }[] = [
  { n: 'Kokið', h: 'Hringur af hálskirtlum', x: 'Fimm eitlingar vakta það sem þú andar að þér og gleypir: einn kokeitill (nefkirtill), tveir gómeitlar og tveir tungueitlar. Gómeitlarnir eru oftast teknir í hálskirtlatöku.', lysa: ['halskirtlar'], nofn: ['halskirtlar'], horn: 'haus' },
  { n: 'Þarmarnir', h: 'Peyer-blettir og botnlangi', x: 'Stórir hópar eitlinga eru í dausgörn og í botnlanga. Smærri eitlingar eru í slímhúð öndunarvegar, þvagfæra og æxlunarfæra.', lysa: ['botnlangi', 'dausgorn'], nofn: ['botnlangi', 'peyer'], horn: 'garnir' },
]
const SPURN: Spurn[] = [
  { q: 'Hve mikill vökvi fer í sogæðarnar á dag?', o: ['Um 3 lítrar', 'Um 17 lítrar', 'Um 20 lítrar', 'Um 300 ml'], x: '20 lítrar síast út og 17 fara beint aftur í háræðarnar.', b: '406' },
  { q: 'Hvað heitir vökvinn þegar hann er kominn inn í sogæð?', o: ['Vessi', 'Millifrumuvökvi', 'Blóðvökvi', 'Sermi'], x: 'Þetta er sami vökvinn, nafnið fer eftir staðnum.', b: '406' },
  { q: 'Hvers vegna lekur vessi ekki aftur út úr sogæðaháræð?', o: ['Þelfrumurnar skarast og lokast innan frá', 'Þar eru vöðvar', 'Veggurinn er þykkur', 'Þrýstingurinn er alltaf núll'], x: 'Þær virka eins og hurð sem opnast bara inn.', b: '406' },
  { q: 'Hvaðan tekur hægri sogæðarásin við vessa?', o: ['Frá efri hluta líkamans hægra megin', 'Frá báðum fótleggjum', 'Frá öllum hægri helmingnum', 'Frá þörmunum'], x: 'Brjóstrásin sér um allt annað.', b: '406' },
  { q: 'Hvar tæmist brjóstrásin?', o: ['Á mótum vinstri innri hálsbláæðar og neðanviðbeinsbláæðar', 'Í hægri gátt', 'Í neðri holæð', 'Í miltisbláæð'], x: 'Hægri rásin tæmist á sama stað hægra megin.', b: '406' },
  { q: 'Hvað knýr vessann áfram?', o: ['Vöðvadæla og öndunardæla', 'Hjartað', 'Bifhár', 'Eitlarnir'], x: 'Lokur koma í veg fyrir að hann renni til baka.', b: '406' },
  { q: 'Hvaða líffæri eru fyrsta stigs eitillíffæri?', o: ['Rauður beinmergur og hóstarkirtill', 'Milta og eitlar', 'Eitlar og eitlingar', 'Milta og hóstarkirtill'], x: 'Þar þroskast B- og T-frumur. Ónæmissvarið fer mest fram í annars stigs líffærum.', b: '409' },
  { q: 'Hve stór hluti T-frumna kemst í gegnum hóstarkirtilinn?', o: ['Um 2%', 'Um 20%', 'Um 50%', 'Um 98%'], x: 'Hinar deyja með stýrðum frumudauða.', b: '409' },
  { q: 'Hvers vegna rennur vessinn hægt í gegnum eitil?', o: ['Margar sogæðar liggja inn en aðeins ein eða tvær út', 'Eitillinn er með vöðva', 'Vessinn er þykkari en blóð', 'Lokurnar eru lokaðar'], x: 'Þá gefst meiri tími til að sía.', b: '409' },
  { q: 'Hver er munurinn á eitli og eitlingi?', o: ['Eitlingur er ekki með hylki', 'Eitlingur er stærri', 'Eitlingur síar blóð', 'Eitlingur er bara í hálsi'], x: 'Hálskirtlar og Peyer-blettir eru eitlingar.', b: '409, 410' },
  { q: 'Hvað gerir hvíta kvika miltans?', o: ['Ónæmissvar gegn sýklum í blóði', 'Geymir blóðflögur', 'Fjarlægir gömul blóðkorn', 'Myndar vessa'], x: 'Rauða kvikan sér um blóðkornin og flögurnar.', b: '410' },
  { q: 'Hvað er bjúgur?', o: ['Of mikill millifrumuvökvi í vef', 'Stækkað milta', 'Bólga í eitli', 'Of lítill vessi'], x: 'Stífla, hár háræðaþrýstingur og hreyfingarleysi geta valdið honum.', b: '406' },
  { q: 'Hvernig er dæmigerður eitill með krabbameini?', o: ['Stækkaður, harður, aumur ekki og fastur', 'Mjúkur, aumur og hreyfanlegur', 'Lítill og mjúkur', 'Heitur og rauður'], x: 'Eitlar sem stækka vegna sýkingar eru frekar mjúkir, aumir og hreyfanlegir.', b: '410' },
  { q: 'Hvaða fæðuefni flytja sogæðarnar úr þörmunum?', o: ['Fitu og vítamínin A, D, E og K', 'Glúkósa', 'Amínósýrur', 'Vatnsleysanleg vítamín'], x: 'Þau fara með vessanum í blóðið.', b: '406' },
]
export default function Sogaedar({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('vessi'), [i, setI] = useState(0), [uti, setUti] = useState(true), [lokur, setLokur] = useState(true), [syk, setSyk] = useState(0), [ors, setOrs] = useState<Orsok>('engin'), [verk, setVerk] = useState<Miltaverk>('syklar'), [lota, setLota] = useState(0), [el, setEl] = useState(0), [valid, setValid] = useState<string | null>(null), [sv, setSv] = useState(false), [skil, setSkil] = useState(0)
  const leikur = useNafnaleikur(STADIR, { fjoldi: 12 }), daela = ham === 'vessi' && i === 2
  useEffect(() => { if (!daela) return; const id = setInterval(() => setSkil(DAELA.skil), 200); return () => clearInterval(id) }, [daela])
  const fara = (n: number) => { setI(n); setSyk(0); setLota(0); setUti(true); DAELA.skil = 0; DAELA.t = 9 }
  let blad: ReactNode, sena: ReactNode, horn = HORN.vefur, nidri: ReactNode = null, lyk = `${ham}${i}`
  if (ham === 'vessi') {
    nidri = <Strengur s={VESSI} i={i} fara={fara} />
    if (i === 0) { sena = <Vefur />; blad = <><h2>20 lítrar út, 17 til baka</h2><p className="meginmal">Vökvi síast stöðugt úr háræðum út í vefinn. Mest fer beint aftur í blóðið. Sogæðarnar sækja afganginn. <H b="406" /></p><div className="maelar"><div><span>Síast út á dag</span><b>20 lítrar</b></div><div><span>Aftur í háræðar</span><b>17 lítrar</b></div><div><span>Í sogæðar</span><b>3 lítrar</b></div></div><p className="smatt">Sogæðarnar skila líka próteinum sem leka út, flytja fitu frá þörmum og hýsa ónæmissvarið. <H b="406" /></p></> }
    else if (i === 1) { horn = HORN.hurd; lyk += uti; sena = <Hurdin uti={uti} />; blad = <><h2>{uti ? 'Hurðin opnast inn' : 'Hurðin lokast'}</h2><p className="meginmal">{uti ? 'Þrýstingurinn er hærri úti í vefnum. Þelfrumurnar gliðna og vökvinn rennur inn. Nú heitir hann vessi.' : 'Þrýstingurinn er hærri inni. Þelfrumurnar leggjast þétt saman og vessinn kemst ekki út.'} <H b="406" /></p><div className="takkar"><button type="button" aria-pressed={uti} onClick={() => setUti(true)}>Hærri þrýstingur úti</button><button type="button" aria-pressed={!uti} onClick={() => setUti(false)}>Hærri þrýstingur inni</button></div><p className="smatt">Sogæðaháræðar vantar í miðtaugakerfið, hluta miltans og rauðan beinmerg. <H b="408" /></p></> }
    else if (i === 2) { horn = HORN.dael; lyk += lokur; sena = <Sogaed lokur={lokur} />; blad = <><h2>Þú ert dælan</h2><p className="meginmal">{lokur ? 'Vöðvar kreista sogæðina. Innöndun lækkar þrýsting í brjóstholi og dregur vessann upp. Lokurnar hindra bakflæði.' : 'Án loka fer vessinn í báðar áttir og sígur svo niður aftur.'} <H b="406" /></p><div className="takkar"><button type="button" className="adal" onClick={() => dael('vodvi')}>Spenna vöðvann</button><button type="button" className="adal" onClick={() => dael('ondun')}>Anda inn</button></div><div className="takkar"><button type="button" aria-pressed={lokur} onClick={() => { setLokur(!lokur); DAELA.skil = 0 }}>Lokur</button></div><div className="maelar"><div><span>Vessi sem komst upp</span><b>{skil}</b></div></div><p className="smatt">Sogæðar líkjast bláæðum en hafa þynnri vegg og fleiri lokur. <H b="406" /></p></> }
    else if (i === 3) { horn = HORN.eitill; lyk += syk; sena = <Eitill syking={syk} />; blad = <><h2>{syk ? 'Eitillinn ver þig' : 'Sía á leiðinni'}</h2><p className="meginmal">{syk ? 'Þræðir í eitlinum halda bakteríunum. Stórætur éta þær. B-frumur verða að plasmafrumum og mótefni fara út með vessanum.' : 'Margar sogæðar liggja inn en aðeins ein eða tvær út. Vessinn rennur því hægt og síast vel.'} <H b="409" /></p><div className="takkar"><button type="button" className="adal" onClick={() => setSyk(syk + 1)}>{syk ? 'Aftur' : 'Hleypa bakteríum inn'}</button></div><p className="smatt">Eitlarnir eru um 600. Vessi fer í gegnum marga þeirra áður en hann nær í blóðið. <H b="409, 410" /></p></> }
    else if (i === 4) { horn = HORN.allur; sena = <Kort svaedi nofn={['brjostras', 'haegriras', 'cisterna']} />; blad = <><h2>Tvær rásir skipta líkamanum</h2><p className="meginmal">Hægri rásin tekur við efri hluta líkamans hægra megin. Brjóstrásin tekur við öllu hinu. <H b="406" /></p><ul className="lykill i-rod"><li><i style={{ background: '#7fe8a0' }} />Brjóstrás</li><li><i style={{ background: '#ffb45a' }} />Hægri sogæðarás</li></ul><p className="smatt">Fita og vítamínin A, D, E og K úr þörmunum fara líka þessa leið. <H b="406" /></p></> }
    else { horn = HORN.mot; sena = <Kort lysa={['brjostras', 'haegriras']} nofn={['mot']} />; blad = <><h2>Vessinn verður aftur blóðvökvi</h2><p className="meginmal">Rásirnar opnast þar sem innri hálsbláæð og neðanviðbeinsbláæð mætast, hvor sínum megin. <H b="406" /></p><ol className="radir">{['Blóðvökvi í háræð', 'Millifrumuvökvi', 'Vessi í sogæðaháræð', 'Sogæðar og eitlar', 'Rásirnar tvær', 'Blóðvökvi í bláæð'].map((x) => <li key={x} className="buid">{x}</li>)}</ol></> }
  } else if (ham === 'liffaeri') {
    nidri = <Strengur s={LIFF} i={i} fara={fara} />; const st = i < 2 ? 'Fyrsta stigs eitillíffæri' : 'Annars stigs eitillíffæri', T = ({ x }: { x: string }) => <><h2>{x}</h2><p className="undirtitill">{st}</p></>
    if (i === 0) { horn = HORN.mergur; sena = <Kort lysa={['beinmergur']} nofn={['beinmergur']} straumur={false} />; blad = <><T x="Þar sem allt byrjar" /><p className="meginmal">Stofnfrumur í rauðum beinmerg mynda bæði B- og T-frumur. B-frumurnar þroskast hér. T-frumurnar fara ungar í hóstarkirtilinn. <H b="409, 414" /></p><p className="smatt">Rauður mergur er í flötum beinum og endum langra beina hjá fullorðnum. <H b="409" /></p></> }
    else if (i === 1) { horn = HORN.eitill; lyk += lota; sena = <Skolinn lota={lota} />; blad = <><T x="Strangur skóli" /><p className="meginmal">{lota ? 'Af 100 T-frumum standast aðeins 2 prófið. Hinar deyja með stýrðum frumudauða og stórætur hreinsa leifarnar.' : 'Óþroskaðar T-frumur koma úr beinmergnum, fjölga sér og þroskast hér.'} <H b="409" /></p><div className="takkar"><button type="button" className="adal" onClick={() => setLota(lota + 1)}>{lota ? 'Næsti árgangur' : 'Senda inn 100 T-frumur'}</button></div>{lota > 0 && <ul className="lykill i-rod"><li><i style={{ background: '#ffd84a' }} />Stóðst</li><li><i style={{ background: '#7a7484' }} />Deyr</li></ul>}</> }
    else if (i === 2) { horn = HORN.eitill; lyk += syk; sena = <Eitill syking={syk} />; blad = <><T x="Um 600 baunir" /><p className="meginmal">Eitlar liggja í hópum meðfram sogæðum. Þéttast eru þeir við brjóst, í holhönd og í nára. Vessinn síast hér á leið sinni í blóðið. <H b="409" /></p><div className="takkar"><button type="button" className="adal" onClick={() => setSyk(syk + 1)}>Hleypa bakteríum inn</button><button type="button" onClick={() => { setHam('kort'); setI(0) }}>Sjá þá á kortinu</button></div></> }
    else if (i === 3) { const M = MV[verk]; horn = HORN.milta; lyk += verk; sena = <Milta hvad={verk} />; blad = <><T x={M.h} /><p className="meginmal">{M.x} <H b="410" /></p><div className="takkar">{(Object.keys(MV) as Miltaverk[]).map((k) => <button key={k} type="button" aria-pressed={k === verk} onClick={() => setVerk(k)}>{MV[k].n}</button>)}</div><p className="smatt">Miltað er stærsti eitilvefurinn. Ef það er fjarlægt taka beinmergur og lifur við verkum þess. <H b="410" /></p></> }
    else { const M = EITL[el]; horn = HORN[M.horn]; lyk += el; sena = <Kort lysa={M.lysa} nofn={M.nofn} straumur={false} />; blad = <><T x={M.h} /><p className="meginmal">{M.x} <H b="410" /></p><div className="takkar">{EITL.map((x, n) => <button key={x.n} type="button" aria-pressed={n === el} onClick={() => setEl(n)}>{x.n}</button>)}</div><p className="smatt">Eitlingar eru eitilvefur án hylkis. Eitlar eru með hylki. <H b="409, 410" /></p></> }
  } else if (ham === 'bjugur') {
    const O = BJ[ors]; lyk += ors; sena = <Vefur orsok={ors} />
    blad = <><h2>{O.h}</h2><p className="meginmal">{O.x} <H b="406" /></p><div className="kirtlaval"><h3>Hvað fer úrskeiðis?</h3><div>{(Object.keys(BJ) as Orsok[]).map((k) => <button key={k} type="button" aria-pressed={k === ors} onClick={() => setOrs(k)}>{BJ[k].n}</button>)}</div></div><p className="smatt">Bjúgur er of mikill vökvi á milli frumna. <H b="406" /></p></>
  } else if (ham === 'mein') {
    const M = MEIN[i]; horn = i === 4 ? HORN.dreift : HORN.brjost; sena = <Kort mein={i} lysa={['eitlar_holhond', 'eitlar_brjost']} straumur={false} />
    blad = <><p className="talning">{i + 1} / 5</p><h2>{M.h}</h2><p className="meginmal">{M.x} <H b="410" /></p><div className="takkar"><button type="button" className="adal" onClick={() => setI(i < 4 ? i + 1 : 0)}>{i < 4 ? 'Áfram' : 'Aftur frá byrjun'}</button>{i > 0 && i < 4 && <button type="button" onClick={() => setI(i - 1)}>Til baka</button>}</div>{(i === 2 || i === 3) && <div className="maelar"><div><span>Krabbamein í eitli</span><b>harður, fastur, ekki aumur</b></div><div><span>Sýking í eitli</span><b>mýkri, laus, aumur</b></div></div>}</>
  } else if (ham === 'kort') {
    const s = STADIR.find((x) => x.id === valid); horn = HORN.bolur; lyk = leikur.lykill || `kort${valid}${sv}`
    const kv = leikur.virkt ? leikur.lyst : valid
    sena = <Kort svaedi={sv && !leikur.virkt} valid={kv} nofn={leikur.virkt ? (leikur.nofn && leikur.nu ? [leikur.nu] : []) : valid ? [valid] : STADIR.map((x) => x.id)} onVelja={(id) => { if (leikur.virkt) leikur.smella(id); else setValid(valid === id ? null : id) }} />
    blad = leikur.virkt ? leikur.blad : s ? <><button type="button" className="til-baka" onClick={() => setValid(null)}>Allt kortið</button><h2>{s.n}</h2><p className="meginmal">{s.x} <H b={s.b} /></p><div className="takkar"><button type="button" className="adal" onClick={() => setValid(STADIR[(STADIR.indexOf(s) + 1) % STADIR.length].id)}>Næsti staður</button></div></> : <><h2>Smelltu á eitla, rásir og líffæri</h2><p className="meginmal">Hér eru nöfnin sem þú þarft að kunna. Grænu agnirnar eru vessi á leið í blóðið. <H b="407" /></p><div className="takkar"><button type="button" className="adal" onClick={() => { setValid(null); leikur.byrja() }}>Nafnaleikur</button><button type="button" aria-pressed={sv} onClick={() => setSv(!sv)}>Lita eftir rásum</button></div></>
  } else { blad = <Prof spurningar={SPURN} />; sena = <Kort />; horn = HORN.bolur }
  return (
    <Leiksvid titill="Sogæðar" heim={heim} ham={ham} hamir={[['vessi', 'Ferð vessans'], ['liffaeri', 'Eitillíffærin'], ['bjugur', 'Bjúgur'], ['mein', 'Meinvörp'], ['kort', 'Kortið'], ['prof', 'Prófa mig']]} onHam={(h) => { setHam(h); fara(0); setValid(null); leikur.haetta() }} lykill={lyk} blad={blad} nidri={nidri}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} max={36} min={1.5} lysing="Þrívíddarmynd af sogæðum og eitillíffærum"><Suspense fallback={null}><group key={`${ham === 'kort' || ham === 'prof' || ham === 'mein' ? 'k' : ham + i}`}>{sena}</group></Suspense></Strigi>
    </Leiksvid>
  )
}
