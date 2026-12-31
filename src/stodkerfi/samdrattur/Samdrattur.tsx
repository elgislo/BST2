import { useEffect, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { LinaGraf } from '../sameiginlegt/LinaGraf'
import { Sagarit } from '../sameiginlegt/Sagarit'
import { useTif } from '../sameiginlegt/tif'
import { INN_HORN, InnISarkomer } from './Inn'
import { LIT, SA, Sarkomer, spenna, SPENNUFERILL } from './Sarkomer'
import { EC, ecSkref, leikaEC, naest, nullEC, Tenging, type Bilun } from './Tenging'
import { Haushringur, hausSkref, HS, naestaSkref, nullHaus } from './Haus'
import { Kippir, KP, nullKippir } from './Kippir'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/samdrattur'
import { MJO, useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Takkar } from '../../lifur/efni'
import '../stod.css'

type Ham = 'inn' | 'bod' | 'haus' | 'lengd' | 'tidni'
/** Hlutar vöðvans í kynningunni. Hver þeirra á sér stig í InnISarkomer þar sem myndavélin fer inn að honum. */
const KYN: Hluti[] = [
  { id: 'sin', n: 'Sin', x: 'Endarnir á vöðvaþráðunum renna saman við þræði í sininni. Þess vegna berst togið frá þeim öllum áfram í beinið.', b: 'Gu 71' },
  { id: 'knippi', n: 'Knippi', x: 'Bandvefur bindur vöðvaþræðina saman í knippi. Hver þráður í því er ein fruma, 10 til 80 µm í þvermál, og nær oftast eftir endilöngum vöðvanum.', b: '174–175; Gu 71' },
  { id: 'thradur', n: 'Vöðvaþráður', s: 'Þráður', x: 'Þetta er vöðvafruman sjálf. Hún er full af vöðvatreflum sem toga og hvatberum sem framleiða ATP. Ef ATP klárast geta treflarnir hvorki togað né sleppt takinu.', b: 'Gu 71, 73, 82' },
  { id: 'trefill', n: 'Vöðvatrefill', s: 'Trefill', x: 'Frymisnetið vefst um trefilinn og geymir Ca²⁺. T-píplurnar bera rafboðið inn að því. Þegar Ca²⁺ losnar dregst trefillinn saman og þegar því er dælt til baka slaknar á honum.', b: 'Gu 73, 87–89' },
  { id: 'sarkomer', n: 'Sarkómer', x: 'Minnsta einingin sem togar, bilið á milli tveggja Z-lína. Aktínþræðirnir renna inn á milli mýósínþráðanna en enginn þráður styttist sjálfur. Þess vegna styttast I-bandið og H-svæðið en A-bandið er alltaf jafn langt.', b: 'Gu 71, 74–75' },
]
const STIGIN: Record<string, number> = { sin: 0, knippi: 1, thradur: 2, trefill: 3, sarkomer: 4 }
const BILUN: [Bilun, string][] = [['botox', 'Hvað ef taugin fær bótox?'], ['kurare', 'Hvað ef eitur lokar viðtökunum?'], ['mg', 'Hvað ef mótefni ráðast á viðtakana?']]
const SKYR: Record<Bilun, { t: string; b: string; r?: string[] }> = {
  heilt: { t: 'Hvert boð gefur um þrefalt sterkari endaplötuspennu en þarf. Þess vegna bregst heilbrigt taugavöðvamót nánast aldrei.', b: 'Gu 85' },
  botox: { t: 'Vöðvinn lamast. Bótúlíneitur hindrar að taugin losi asetýlkólín, svo boðið nær ekki yfir bilið. Þetta gerist í matareitrun og þá geta öndunarvöðvarnir líka lamast. Bótox er sama eitur, sprautað á einn stað til að slaka á fáum vöðvum í nokkra mánuði.', b: 'Gu 85; RD 191–192' },
  kurare: { t: 'Vöðvinn lamast. Kúrare sest í viðtakana, svo boðefnið losnar eðlilega en kemst ekki að. Kúrare er gamalt örvaeitur. Lyf sem virka eins eru notuð til að slaka á vöðvum í skurðaðgerðum.', b: 'Gu 85, 86; RD 187–188' },
  mg: { t: 'Vöðvinn verður máttlaus. Mótefni loka viðtökunum eða eyða þeim og þá er boðið oft of veikt til að kveikja boðspennu. Þetta er vöðvaslensfár (myasthenia gravis). Það er hjá um einum af hverjum 6.000 til 8.000.', b: 'Gu 86', r: ['salari21', 'sciancalepore24'] },
  mglyf: { t: 'Nú kemst boðið í gegn. Neóstigmín hindrar ensímið sem brýtur asetýlkólín niður. Boðefnið situr lengur í bilinu og dugir þótt viðtakarnir séu fáir.', b: 'Gu 86, 87' },
}
const ECSKREF: { h: string; t: string; b: string; r?: string[] }[] = [
  { h: 'Boðið kemur', t: 'Boðspenna berst niður hreyfitaugina og opnar spennustýrð Ca²⁺-göng í taugaendanum.', b: 'Gu 83' },
  { h: 'Boðefnið losnar', t: 'Ca²⁺ fær blöðrurnar til að renna saman við himnuna. Hjá fólki tæmast um 20 til 30 blöðrur við hvert boð, færri en hjá flestum dýrum. Djúpar fellingar í vöðvahimnunni magna boðið. Það er því sterkara en þarf og heilbrigð mót bregðast nánast aldrei.', b: 'Gu 83, 85', r: ['slater17'] },
  { h: 'Viðtakarnir opnast', t: 'Boðefnið er asetýlkólín. Tvær sameindir af því opna hvern viðtaka. Na⁺ streymir inn og myndar endaplötuspennu.', b: 'Gu 84' },
  { h: 'Boðið fer inn', t: 'Boðspenna kviknar í vöðvanum. Hún breiðist út eftir himnunni og niður T-píplurnar, djúpt inn á milli vöðvatreflanna.', b: 'Gu 87, 88' },
  { h: 'Ca²⁺ losnar', t: 'Spennunemar (DHP-viðtakar) í T-píplunni opna ryanódíngöngin á endablöðrum frymisnetsins.', b: 'Gu 88' },
  { h: 'Vöðvinn styttist', t: 'Ca²⁺ umlykur vöðvatreflana og ræsir samdráttinn. Ljósu böndin styttast en þau dökku ekki.', b: 'Gu 74, 88' },
  { h: 'Slökun', t: 'Dæla í himnu frymisnetsins sækir Ca²⁺ aftur. Allur púlsinn varir um 1/20 úr sekúndu.', b: 'Gu 88, 89' },
]
const HAUS: { h: string; t: string; b: string }[] = [
  { h: 'Hausinn grípur', t: 'Ca²⁺ situr á trópóníni og trópómýósín hefur færst frá festistöðunum á aktíni. Spenntur hausinn festist við aktín.', b: 'Gu 76' },
  { h: 'Kraftslagið', t: 'Fosfat og svo ADP losna af hausnum. Hann hallast og dregur aktínið með sér inn að miðju sarkómersins.', b: 'Gu 76; Al 595' },
  { h: 'Nýtt ATP losar takið', t: 'Hausinn sleppir aktíninu um leið og nýtt ATP binst honum. Án ATP situr hann fastur.', b: 'Gu 76; Al 595' },
  { h: 'ATP klofnar', t: 'Orkan fer í að rétta hausinn upp aftur, eins og þegar gormur er spenntur. ADP og fosfat sitja áfram í honum.', b: 'Gu 76' },
  { h: 'Tilbúinn aftur', t: 'Hausinn er spenntur og leitar að næsta festistað, nær Z-línunni en síðast.', b: 'Gu 76' },
]
const L2: Horn = { fra: [2, 1.9, 17.5], a: [0.35, -0.1, 0] }, L2LANGT: Horn = { fra: [2, 2.2, 22.5], a: [0.1, -0.1, 0] }, BODH: Horn = { fra: [2.4, 1.9, 16.2], a: [0.1, 0.15, 0] }, HAUSH: Horn = { fra: [1.4, 1, 13.4], a: [0.2, 0.1, 0] }
/** Í síma er skjárinn mjór, svo myndavélin fer aftar. */
const innhorn = (i: number): Horn => { const h = INN_HORN[i]; if (!MJO) return h; const k = [1.42, 1.25, 1.2, 1.35, 1.55][i]; return { ...h, fra: h.fra.map((v, j) => h.a[j] + (v - h.a[j]) * k) as Horn['fra'] } }
const tala = (x: number, n = 1) => x.toFixed(n).replace('.', ',')

function lengdartexti(L: number): [string, string, string] {
  if (L > 3.58) return ['Engin skörun', 'Mýósínhausarnir ná ekki í aktínið. Vöðvinn getur ekkert togað þótt Ca²⁺ og ATP séu til staðar.', 'Gu 77']
  if (L > 2.27) return ['Of teygður', 'Aðeins hluti hausanna nær í aktín. Krafturinn minnkar jafnt og þétt eftir því sem skörunin minnkar.', 'Gu 77']
  if (L >= 1.98) return ['Fullur kraftur', 'Allir hausarnir ná í aktín. Vöðvi í hvíld er nálægt þessari lengd.', 'Gu 77']
  if (L > 1.63) return ['Aktínþræðirnir rekast á', 'Þræðirnir úr hvorum enda skarast í miðjunni og trufla hver annan. Krafturinn fellur.', 'Gu 77']
  return ['Z-línurnar rekast á mýósínið', 'Mýósínþræðirnir kremjast við Z-línurnar og krafturinn hverfur hratt.', 'Gu 77']
}
function tidnitexti(hz: number): [string, string, string] {
  if (hz < 10) return ['Stakir kippir', 'Vöðvinn nær að slaka að fullu á milli boða. Hver kippur er jafn stór.', 'Gu 80']
  if (hz < 34) return ['Kippirnir leggjast saman', 'Næsta boð kemur áður en vöðvinn er slakur. Krafturinn vex með tíðninni en titrar enn.', 'Gu 80']
  return ['Stífkrampi (tetanus)', 'Ca²⁺ helst hátt á milli boða. Kippirnir renna saman í sléttan samdrátt og meiri tíðni bætir litlu við.', 'Gu 80']
}

export default function Samdrattur({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('inn', SPURN), { ham, setHam } = PS, [stig, setStig] = useState(0), [stytt, setStytt] = useState(false)
  const [bilun, setBilun] = useState<Bilun>('heilt'), [L, setL] = useState(2.1), [hz, setHz] = useState(5), [ca, setCa] = useState(true), [atp, setAtp] = useState(true)
  useTif(ham === 'bod' || ham === 'haus' ? 100 : 0)
  const kynning = useKynning(KYN, { n: 'Vöðvi er búnt af löngum frumum', allt: 'Allur vöðvinn', smatt: 'Smelltu á hluta til að fara inn í vöðvann.', texti: <>
    <Mal>Beinagrindarvöðvar hreyfa líkamann, halda honum uppréttum og mynda hita. Þeir eru um 38% af þyngd karla og 31% af þyngd kvenna. <H b="174; Gu 71" r={['janssen00']} /></Mal>
    <Mal>Vöðvinn skiptist í knippi, knippin í þræði og hver þráður í trefla. Treflarnir toga, en aðeins þegar boð berst frá taug. Ef boðið kemst ekki til skila lamast vöðvinn. <H b="Gu 71, 73, 85–86" /></Mal>
  </> })
  const stigid = PS.profa ? stig : STIGIN[kynning.valid ?? 'sin']
  // Í kynningunni dregst sarkómerinn saman og slaknar af sjálfu sér.
  useEffect(() => {
    if (ham !== 'inn') return
    const set = (x: boolean) => { SA.mL = x ? 1.9 : 2.6; SA.mVirkni = x ? 1 : 0 }
    if (PS.profa || stigid < 4) { set(stigid === 4 && stytt); return }
    let x = false; set(x); const id = setInterval(() => { x = !x; set(x) }, 2600); return () => clearInterval(id)
  }, [ham, stigid, stytt, PS.profa])
  useEffect(() => {
    if (ham === 'lengd') { SA.mL = L; SA.mVirkni = 1 }
  }, [ham, L])
  useEffect(() => { if (ham === 'bod') { EC.saga = []; if (PS.profa) nullEC(bilun); else { setBilun('heilt'); nullEC('heilt'); leikaEC(0) } } if (ham === 'haus') { nullHaus(); setCa(true); setAtp(true); if (!PS.profa) hausSkref(0) } if (ham === 'tidni') nullKippir() }, [ham, PS.T])
  useEffect(() => { KP.hz = hz }, [hz])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h, x, y) => {
    if (h === 'inn') { setStig(+x); setStytt(y === 'stytt') }
    if (h === 'bod') { setBilun(x as Bilun); nullEC(x as Bilun) }
    if (h === 'haus' && x === 'atp') { HS.mAtp = false; HS.spila = true; HS.mark = -1; setAtp(false) }
    // Fyrst án kalsíums, svo kemur það og trópómýósínið færist frá.
    if (h === 'haus' && x === 'ca') { HS.mCa = false; setCa(false); const id = setTimeout(() => { HS.mCa = true; setCa(true) }, 2600); return () => clearTimeout(id) }
    if (h === 'lengd') setL(+x)
    if (h === 'tidni') setHz(+x)
  })
  const e = ecSkref(), E = ECSKREF[e], biladBod = BILUN.find(([k]) => k === (bilun === 'mglyf' ? 'mg' : bilun))
  const heilt = () => { setBilun('heilt'); leikaEC(0, true) }, hausHeill = () => { HS.mCa = true; HS.mAtp = true; setCa(true); setAtp(true); hausSkref(0) }
  const h = HAUS[HS.skref], rig = !atp && HS.atp < 0.3
  const blad = ham === 'inn' ? (
    <>{kynning.blad}
      {!MJO && <Takkar merki="Hlutar" kostir={KYN.map((x): [string, string] => [x.id, x.s ?? x.n])} gildi={kynning.valid ?? ''} velja={(x) => { if (x !== kynning.valid) kynning.smella(x) }} />}
      {kynning.valid && <Mal className="smatt">Hlutföllin eru einfölduð svo hvert lag sjáist.</Mal>}</>
  ) : ham === 'bod' ? (
    <><h2>{biladBod ? biladBod[1] : MJO ? 'Hvernig berst boðið?' : 'Hvernig fær taugin vöðva til að toga?'}</h2>
      {!biladBod && <Takkar merki="Skref" kostir={ECSKREF.map((x, j): [string, string] => [String(j), `${j + 1}. ${x.h}`])} gildi={String(e)} velja={(x) => leikaEC(+x, true)} />}
      <div className="skrefid"><Mal className="meginmal">{biladBod ? <>{SKYR[bilun].t} <H b={SKYR[bilun].b} r={SKYR[bilun].r} /></> : <>{E.t} <H b={E.b} r={E.r} /></>}</Mal>
        {biladBod && EC.beint && <Mal>Vöðvinn svarar þegar hann er ertur beint. Bilunin er því í taugavöðvamótunum en ekki í vöðvanum. <H b="Gu 85, 86" /></Mal>}</div>
      {biladBod ? <div className="takkar"><button type="button" className="adal" onClick={heilt}>Til baka í skrefin</button><button type="button" onClick={() => nullEC(bilun)}>Senda boðið aftur</button><button type="button" onClick={() => nullEC(bilun, true)}>Erta vöðvann beint</button>{(bilun === 'mg' || bilun === 'mglyf') && <button type="button" onClick={() => { const n = bilun === 'mg' ? 'mglyf' : 'mg'; setBilun(n); nullEC(n) }}>{bilun === 'mg' ? 'Gefa neóstigmín' : 'Taka lyfið burt'}</button>}</div>
        : <div className="takkar"><button type="button" className="adal" onClick={() => leikaEC((e + 1) % ECSKREF.length)}>{e + 1 < ECSKREF.length ? 'Næsta skref' : 'Byrja aftur'}</button>{BILUN.map(([k, t]) => <button key={k} type="button" onClick={() => { setBilun(k); nullEC(k) }}>{t}</button>)}</div>}</>
  ) : ham === 'haus' ? (
    <><h2>{!ca ? 'Hvað ef Ca²⁺ vantar?' : !atp ? 'Hvað ef ATP klárast?' : MJO ? 'Hvernig togar hann?' : 'Hvernig dregur mýósínhausinn aktínið?'}</h2>
      {ca && atp && <Takkar merki="Skref" kostir={HAUS.map((x, j): [string, string] => [String(j), `${j + 1}. ${x.h}`])} gildi={String(HS.skref)} velja={(x) => hausSkref(+x)} />}
      <div className="skrefid"><Mal className="meginmal">{!ca ? <>Án Ca²⁺ liggur trópómýósín yfir festistöðunum á aktíni. Hausarnir eru spenntir en ná ekki taki og vöðvinn er slakur. Þannig er vöðvi í hvíld, á meðan ekkert taugaboð berst. <H b="Gu 75, 76" /></> : rig ? <>Hausarnir sitja fastir, því þeir geta ekki sleppt aktíninu án ATP. Þess vegna stirðnar líkaminn nokkrum tímum eftir dauða (rigor mortis). <H b="Gu 82" /></> : <>{h.t} <H b={h.b} /></>}</Mal></div>
      {ca && atp ? <div className="takkar"><button type="button" className="adal" onClick={naestaSkref}>{HS.skref < 4 ? 'Næsta skref' : 'Byrja aftur'}</button><button type="button" onClick={() => { HS.mark = -1; HS.mAtp = false; setAtp(false) }}>Hvað ef ATP klárast?</button><button type="button" onClick={() => { HS.mark = -1; HS.mCa = false; setCa(false) }}>Hvað ef Ca²⁺ vantar?</button></div>
        : <div className="takkar"><button type="button" className="adal" onClick={hausHeill}>Til baka í skrefin</button></div>}
      <ul className="lykill"><li><i style={{ background: '#8fd0ff' }} />Adenósín</li><li><i style={{ background: '#ffd24a' }} />Fosfat í ADP</li><li><i style={{ background: '#ff8a3a' }} />Fosfatið sem klofnar af</li><li><i style={{ background: LIT.ca }} />Ca²⁺ á trópóníni</li></ul></>
  ) : ham === 'lengd' ? (() => { const [a, t, b] = lengdartexti(L); return (
    <><Mal className="smatt">Sami vöðvinn togar misfast eftir því hve teygður hann er. Breyttu lengdinni og sjáðu af hverju. <H b="Gu 77" /></Mal><h2>{a}</h2><Mal className="meginmal lagmark">{t} <H b={b} /></Mal>
      <LinaGraf x={[1.2, 3.8]} y={[0, 1.08]} linur={[{ p: SPENNUFERILL, litur: '#ff9ac8' }]} nu={() => [SA.L, spenna(SA.L)]} svaedi={[2, 2.25]} asar={['Lengd sarkómers (µm)', 'Kraftur']} merki={[1.5, 2, 2.5, 3, 3.5].map((x) => ({ x, t: tala(x) }))} lysing="Kraftur eftir lengd sarkómers" onDrag={setL} />
      <div className="styrkur"><label>Lengd: {tala(L, 2)} µm<input type="range" min={1.3} max={3.75} step={0.01} value={L} onChange={(x) => setL(+x.target.value)} /></label></div>
      <div className="maelar thett"><div><span>Kraftur</span><b>{Math.round(spenna(L) * 100)}%</b></div><div><span>Skörun hvorum megin</span><b>{tala(Math.max(0, Math.min(0.7, 1.8 - L / 2)), 2)} µm</b></div></div>
      <Mal className="smatt">Gyllt höfuð hafa náð taki. Ferillinn er mældur í stökum vöðvaþráðum úr froski. <H r={['gordon66']} /></Mal></>) })()
    : (() => { const [a, t, b] = tidnitexti(hz); return (
      <><Mal className="smatt">Eitt taugaboð gefur aðeins einn stuttan kipp. Hér sérðu hvernig taugin gerir úr kippunum jafnt og sterkt tog. <H b="Gu 80" /></Mal><h2>{a}</h2><Mal className="meginmal lagmark">{t} <H b={b} /></Mal>
        <div className="styrkur"><label>Boð frá tauginni: {hz} á sekúndu<input type="range" min={2} max={60} value={hz} onChange={(x) => setHz(+x.target.value)} /></label></div>
        <div className="valkostir i-rod">{([[4, 'Kippir'], [16, 'Samlagning'], [45, 'Stífkrampi']] as const).map(([k, n]) => <button key={k} type="button" aria-pressed={hz === k} onClick={() => setHz(k)}>{n}</button>)}</div>
        <ul className="lykill i-rod"><li><i style={{ background: '#ff9ac8' }} />Kraftur</li><li><i style={{ background: LIT.ca }} />Ca²⁺</li></ul>
        <Mal className="smatt">Sýnt á fjórðungshraða. Kippurinn hér er um 0,1 s. Í augnvöðva tekur hann innan við 1/50 úr sekúndu en um 1/5 í sólavöðva, svo tíðnin sem þarf er misjöfn. <H b="Gu 79" /></Mal></>) })()
  return (
    <Leiksvid titill="Vöðvasamdráttur" heim={heim} ham={PS.flipi} hamir={[['inn', 'Vöðvinn'], ['bod', 'Frá taug til vöðva'], ['haus', 'Mýósínhausinn'], ['lengd', 'Lengd og kraftur'], ['tidni', 'Tíðni boða'], ['profa', 'Prófa mig']]} onHam={(x) => { kynning.nulla(); setHam(x) }} lykill={PS.profa ? 'profa' : ham === 'inn' ? kynning.lykill : ham} blad={PS.blad ?? blad}
      nidri={ham === 'bod' ? <Sagarit key="e" nafn="Himnuspenna við endaplötu" bil={[-95, 45]} rodir={[{ saga: () => EC.saga, litur: '#fdeee9' }]} linur={[{ v: -60, t: 'Þröskuldur', litur: '#ffc45a' }, { v: -85, t: 'Hvíld −85 mV', litur: '#a98e8a' }]} eining={(v) => `${v > 0 ? '+' : '−'}${Math.abs(Math.round(v))} mV`} />
        : ham === 'tidni' ? <Sagarit key="k" nafn="Kraftur og kalsíum yfir tíma" bil={[-0.12, 1.08]} rodir={[{ saga: () => KP.saga, litur: '#ff9ac8' }, { saga: () => KP.sagaCa, litur: LIT.ca }]} linur={[{ v: 1, t: 'Mesti kraftur', litur: '#ffc45a' }]} eining={(v) => `${Math.round(Math.max(0, v) * 100)}%`} /> : undefined}>
      {ham === 'inn' ? <Strigi key="i" horn={innhorn(stigid)} hlidrun={0.1} min={0.09} max={30} ljomi={0.3} lysing="Vöðvi sem opnast inn í knippi, þráð, vöðvatrefil og sarkómer"><InnISarkomer stig={stigid} smella={PS.profa ? undefined : kynning.smella} valid={kynning.valid} /></Strigi>
        : ham === 'bod' ? <Strigi key="b" horn={BODH} hlidrun={0.1} ljomi={0.35} lysing="Taugavöðvamót, T-pípla, frymisnet og vöðvatreflar í sneið"><Tenging bilun={bilun} /></Strigi>
          : ham === 'haus' ? <Strigi key="h" horn={HAUSH} hlidrun={0.12} ljomi={0.35} lysing="Mýósínhausar sem ganga eftir aktínþræði"><Haushringur /></Strigi>
            : <Strigi key="s" horn={matchMedia('(max-width: 760px)').matches ? { fra: [0, 0.5, 31], a: [0, -3.2, 0] } : ham === 'lengd' && L > 3 ? L2LANGT : L2} hlidrun={0.12} ljomi={0.3} lysing="Sarkómer með aktíni, mýósíni og títíni">{ham === 'tidni' && <Kippir />}<Sarkomer /></Strigi>}
    </Leiksvid>
  )
}
