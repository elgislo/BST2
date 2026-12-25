import { useEffect, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { LinaGraf } from '../sameiginlegt/LinaGraf'
import { Sagarit } from '../sameiginlegt/Sagarit'
import { useTif } from '../sameiginlegt/tif'
import { INN_HORN, InnISarkomer } from './Inn'
import { LIT, SA, Sarkomer, spenna, SPENNUFERILL } from './Sarkomer'
import { EC, ecSkref, naest, nullEC, Tenging, type Bilun } from './Tenging'
import { Haushringur, HS, naestaSkref, nullHaus } from './Haus'
import { Kippir, KP, nullKippir } from './Kippir'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/samdrattur'
import '../stod.css'

type Ham = 'inn' | 'bod' | 'haus' | 'lengd' | 'tidni'
const STIG: { n: string; t: string; b: string }[] = [
  { n: 'Vöðvi', t: 'Um 40% líkamans eru beinagrindarvöðvar. Bandvefur skiptir vöðvanum í knippi og rennur saman í sin sem festir hann við bein.', b: 'Gu 71' },
  { n: 'Knippi', t: 'Í hverju knippi liggja vöðvaþræðir hlið við hlið. Einn þráður er ein fruma, 10 til 80 µm í þvermál, og nær oftast eftir endilöngum vöðvanum.', b: 'Gu 71' },
  { n: 'Þráður', t: 'Þráðurinn er fullur af vöðvatreflum, frá nokkrum hundruðum upp í nokkur þúsund. Á milli þeirra liggja raðir af hvatberum sem framleiða ATP.', b: 'Gu 71, 73' },
  { n: 'Trefill', t: 'Rendurnar verða til af því að þykkir og þunnir þræðir skarast. Frymisnetið vefst um hvern trefil og geymir Ca²⁺. T-píplurnar bera rafboðið inn að því.', b: 'Gu 71, 73, 87' },
  { n: 'Sarkómer', t: 'Bilið á milli tveggja Z-lína. Þegar vöðvinn styttist renna þræðirnir hvor inn á milli annars, en enginn þeirra styttist sjálfur.', b: 'Gu 71, 74' },
]
const BILUN: [Bilun, string][] = [['heilt', 'Heilbrigt'], ['botox', 'Bótox'], ['kurare', 'Kúrare'], ['mg', 'Vöðvaslensfár'], ['mglyf', 'Vöðvaslensfár og neóstigmín']]
const SKYR: Record<Bilun, { t: string; b: string }> = {
  heilt: { t: 'Hvert boð gefur um þrefalt sterkari endaplötuspennu en þarf. Þess vegna bregst heilbrigt taugavöðvamót nánast aldrei.', b: 'Gu 85' },
  botox: { t: 'Bótúlíneitur dregur úr losun asetýlkólíns. Endaplötuspennan nær ekki þröskuldi og þráðurinn hreyfist ekki.', b: 'Gu 85' },
  kurare: { t: 'Kúrare keppir við asetýlkólín um viðtakana. Boðefnið losnar eðlilega en kemst ekki að.', b: 'Gu 85, 86' },
  mg: { t: 'Í vöðvaslensfári (myasthenia gravis) loka mótefni asetýlkólínviðtökunum eða eyða þeim. Boðin verða oft of veik til að kveikja boðspennu.', b: 'Gu 86' },
  mglyf: { t: 'Neóstigmín hindrar ensímið sem brýtur asetýlkólín niður. Boðefnið situr lengur í bilinu og dugir þótt viðtakarnir séu fáir.', b: 'Gu 86, 87' },
}
const ECSKREF: { h: string; t: string; b: string }[] = [
  { h: 'Taugaboðið kemur', t: 'Boðspenna berst niður hreyfitaugina og opnar spennustýrð Ca²⁺-göng í taugaendanum.', b: 'Gu 83' },
  { h: 'Asetýlkólín losnar', t: 'Ca²⁺ fær blöðrurnar til að renna saman við himnuna. Um 125 blöðrur tæmast við hvert boð.', b: 'Gu 83' },
  { h: 'Viðtakarnir opnast', t: 'Tvær sameindir af asetýlkólíni opna hvern viðtaka. Na⁺ streymir inn og myndar endaplötuspennu.', b: 'Gu 84' },
  { h: 'Boðspennan fer inn í þráðinn', t: 'Hún breiðist út eftir himnunni og niður T-píplurnar, djúpt inn á milli vöðvatreflanna.', b: 'Gu 87, 88' },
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
  const [bilun, setBilun] = useState<Bilun>('heilt'), [L, setL] = useState(2.1), [hz, setHz] = useState(5), [ca, setCa] = useState(true), [atp, setAtp] = useState(true), [spila, setSpila] = useState(true)
  useTif(ham === 'bod' || ham === 'haus' ? 100 : 0)
  useEffect(() => {
    if (ham === 'inn') { SA.mL = stig === 4 && stytt ? 1.9 : 2.6; SA.mVirkni = stig === 4 && stytt ? 1 : 0 }
    if (ham === 'lengd') { SA.mL = L; SA.mVirkni = 1 }
  }, [ham, stig, stytt, L])
  useEffect(() => { if (ham === 'bod') { EC.saga = []; nullEC(bilun) } if (ham === 'haus') { nullHaus(); setCa(true); setAtp(true); setSpila(true) } if (ham === 'tidni') nullKippir() }, [ham, PS.T])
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
  const S = STIG[stig], e = ecSkref(), E = ECSKREF[e], stodvad = !EC.beint && !naest(bilun) && EC.t > 3.9
  const h = HAUS[HS.skref], rig = !atp && HS.atp < 0.3
  const blad = ham === 'inn' ? (
    <><p className="talning">{stig + 1} af 5</p><h2>{S.n}</h2><Mal className="meginmal lagmark">{S.t} <H b={S.b} /></Mal>
      <div className="valkostir i-rod">{STIG.map((x, i) => <button key={x.n} type="button" aria-pressed={i === stig} onClick={() => setStig(i)}>{x.n}</button>)}</div>
      {stig < 4 ? <div className="takkar"><button type="button" className="adal" onClick={() => setStig(stig + 1)}>Lengra inn</button></div>
        : <><div className="takkar"><button type="button" className="adal" onClick={() => setStytt(!stytt)}>{stytt ? 'Slaka á' : 'Draga saman'}</button></div>
          <Mal>{stytt ? 'I-bandið og H-svæðið styttust. A-bandið er jafn langt og áður, því það er lengd mýósínþráðanna.' : 'Fylgstu með stikunum þegar vöðvinn dregst saman.'} <H b="Gu 71, 74, 75" /></Mal></>}
      <Mal className="smatt">Hlutföllin eru einfölduð svo hvert lag sjáist.</Mal></>
  ) : ham === 'bod' ? (
    <><div className="valkostir i-rod">{BILUN.map(([k, t]) => <button key={k} type="button" aria-pressed={k === bilun} onClick={() => { setBilun(k); nullEC(k) }}>{t}</button>)}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => nullEC(bilun)}>Senda taugaboð</button><button type="button" onClick={() => nullEC(bilun, true)}>Erta vöðvann beint</button></div>
      <Mal>{SKYR[bilun].t} <H b={SKYR[bilun].b} /></Mal>
      <div className="skrefid">{stodvad ? <><h2>Boðið stoppar hér</h2><Mal>Endaplötuspennan nær ekki þröskuldi. Prófaðu að erta vöðvann beint: þá sést að bilunin er í mótunum en ekki í vöðvanum. <H b="Gu 85, 86" /></Mal></> : <><h2>{E.h}</h2><Mal>{E.t} <H b={E.b} /></Mal></>}</div></>
  ) : ham === 'haus' ? (
    <><div className="skrefid"><h2>{!ca ? 'Festistaðirnir eru huldir' : rig ? 'Hausarnir sitja fastir' : h.h}</h2><Mal>{!ca ? <>Án Ca²⁺ liggur trópómýósín yfir festistöðunum á aktíni. Hausarnir eru spenntir en ná ekki taki. Vöðvinn er slakur. <H b="Gu 75, 76" /></> : rig ? <>Hausarnir geta ekki sleppt aktíninu án ATP. Þess vegna stirðnar líkaminn nokkrum tímum eftir dauða (rigor mortis). <H b="Gu 82" /></> : <>{h.t} <H b={h.b} /></>}</Mal></div>
      <div className="takkar"><button type="button" className="adal" disabled={!ca || !atp} onClick={() => { setSpila(false); naestaSkref() }}>Næsta skref</button><button type="button" disabled={!ca || !atp} onClick={() => { HS.spila = !spila; HS.mark = -1; setSpila(!spila) }}>{spila ? 'Stöðva' : 'Spila'}</button></div>
      <div className="valkostir i-rod"><button type="button" aria-pressed={!ca} onClick={() => { HS.mCa = !!!ca; setCa(!ca) }}>Án Ca²⁺</button><button type="button" aria-pressed={!atp} onClick={() => { HS.mAtp = !atp; if (atp) { HS.spila = true; setSpila(true); HS.mark = -1 } setAtp(!atp) }}>Án ATP</button></div>
      <ul className="lykill"><li><i style={{ background: '#8fd0ff' }} />Adenósín</li><li><i style={{ background: '#ffd24a' }} />Fosfat í ADP</li><li><i style={{ background: '#ff8a3a' }} />Fosfatið sem klofnar af</li><li><i style={{ background: LIT.ca }} />Ca²⁺ á trópóníni</li></ul></>
  ) : ham === 'lengd' ? (() => { const [a, t, b] = lengdartexti(L); return (
    <><h2>{a}</h2><Mal className="meginmal lagmark">{t} <H b={b} /></Mal>
      <LinaGraf x={[1.2, 3.8]} y={[0, 1.08]} linur={[{ p: SPENNUFERILL, litur: '#ff9ac8' }]} nu={() => [SA.L, spenna(SA.L)]} svaedi={[2, 2.25]} asar={['Lengd sarkómers (µm)', 'Kraftur']} merki={[1.5, 2, 2.5, 3, 3.5].map((x) => ({ x, t: tala(x) }))} lysing="Kraftur eftir lengd sarkómers" onDrag={setL} />
      <div className="styrkur"><label>Lengd: {tala(L, 2)} µm<input type="range" min={1.3} max={3.75} step={0.01} value={L} onChange={(x) => setL(+x.target.value)} /></label></div>
      <div className="maelar thett"><div><span>Kraftur</span><b>{Math.round(spenna(L) * 100)}%</b></div><div><span>Skörun hvorum megin</span><b>{tala(Math.max(0, Math.min(0.7, 1.8 - L / 2)), 2)} µm</b></div></div>
      <Mal className="smatt">Gyllt höfuð hafa náð taki. Ferillinn er mældur í stökum vöðvaþráðum úr froski. <H r={['gordon66']} /></Mal></>) })()
    : (() => { const [a, t, b] = tidnitexti(hz); return (
      <><h2>{a}</h2><Mal className="meginmal lagmark">{t} <H b={b} /></Mal>
        <div className="styrkur"><label>Boð frá tauginni: {hz} á sekúndu<input type="range" min={2} max={60} value={hz} onChange={(x) => setHz(+x.target.value)} /></label></div>
        <div className="valkostir i-rod">{([[4, 'Kippir'], [16, 'Samlagning'], [45, 'Stífkrampi']] as const).map(([k, n]) => <button key={k} type="button" aria-pressed={hz === k} onClick={() => setHz(k)}>{n}</button>)}</div>
        <Mal className="smatt">Sýnt á fjórðungshraða. Kippurinn hér er um 0,1 s. Í augnvöðva tekur hann innan við 1/50 úr sekúndu en um 1/5 í sólavöðva, svo tíðnin sem þarf er misjöfn. <H b="Gu 79" /></Mal></>) })()
  return (
    <Leiksvid titill="Vöðvasamdráttur" heim={heim} ham={PS.flipi} hamir={[['inn', 'Inn í vöðvann'], ['bod', 'Frá taug til vöðva'], ['haus', 'Mýósínhausinn'], ['lengd', 'Lengd og kraftur'], ['tidni', 'Tíðni boða'], ['profa', 'Prófa mig']]} onHam={setHam} lykill={PS.profa ? 'profa' : ham + (ham === 'inn' ? stig : '')} blad={PS.blad ?? blad}
      nidri={ham === 'bod' ? <Sagarit key="e" nafn="Himnuspenna vöðvaþráðarins við endaplötuna" bil={[-95, 45]} rodir={[{ saga: () => EC.saga, litur: '#fdeee9' }]} linur={[{ v: -60, t: 'Þröskuldur', litur: '#ffc45a' }, { v: -85, t: 'Hvíld −85 mV', litur: '#a98e8a' }]} eining={(v) => `${v > 0 ? '+' : '−'}${Math.abs(Math.round(v))} mV`} />
        : ham === 'tidni' ? <Sagarit key="k" nafn="Kraftur og kalsíum yfir tíma" bil={[-0.12, 1.08]} rodir={[{ saga: () => KP.saga, litur: '#ff9ac8' }, { saga: () => KP.sagaCa, litur: LIT.ca }]} linur={[{ v: 1, t: 'Mesti kraftur', litur: '#ffc45a' }]} eining={(v) => `${Math.round(Math.max(0, v) * 100)}%`} /> : undefined}>
      {ham === 'inn' ? <Strigi key="i" horn={INN_HORN[stig]} hlidrun={0.1} min={0.09} max={30} ljomi={0.3} lysing="Vöðvi sem opnast inn í knippi, þráð, vöðvatrefil og sarkómer"><InnISarkomer stig={stig} /></Strigi>
        : ham === 'bod' ? <Strigi key="b" horn={BODH} hlidrun={0.1} ljomi={0.35} lysing="Taugavöðvamót, T-pípla, frymisnet og vöðvatreflar í sneið"><Tenging bilun={bilun} /></Strigi>
          : ham === 'haus' ? <Strigi key="h" horn={HAUSH} hlidrun={0.12} ljomi={0.35} lysing="Mýósínhausar sem ganga eftir aktínþræði"><Haushringur /></Strigi>
            : <Strigi key="s" horn={matchMedia('(max-width: 760px)').matches ? { fra: [0, 0.5, 31], a: [0, -3.2, 0] } : ham === 'lengd' && L > 3 ? L2LANGT : L2} hlidrun={0.12} ljomi={0.3} lysing="Sarkómer með aktíni, mýósíni og títíni">{ham === 'tidni' && <Kippir />}<Sarkomer /></Strigi>}
    </Leiksvid>
  )
}
