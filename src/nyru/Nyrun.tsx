import { Suspense, useEffect, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Bolur, MJO, useKynning, type Hluti as Kynningarhluti } from '../liffaerin/Kynning'
import { SPURN } from './spurn'
import { BL, Bladra, hosta, nullaBl } from './Bladra'
import { EFNI, HLUTAR, NYRA, Nyrungur, type EfniId, type Hluti } from './Nyrungur'
import { PARTAR, Sneid, Thrystisvid } from './Senur'
import { styrkurUr, UTSKILJA, vatnslikan } from './Vatnslikan'
import { Sledi } from '../lifur/efni'

type Ham = 'lif' | 'efni' | 'vatn' | 'thryst' | 'sneid' | 'bladra' | 'prof'
const SPA: Record<EfniId, { rett: number; t: string; tala: string; b: string; r?: string[] }> = {
  vatn: { rett: 1, t: 'Allur blóðvökvinn, um 3 lítrar, fer um síuna 50 til 60 sinnum á dag. Það verða um 150 lítrar hjá konum og 180 hjá körlum. Munurinn er mest vegna líkamsstærðar. Bugapípla nær sækir strax 65% af vatninu og Henle-lykkjan um 20%. Örlögin á restinni ráðast í safnpíplunni og um 1,5 lítrar verða að þvagi. Þetta virðist sóun en hraðinn borgar sig: úrgangsefnin komast fljótt út og nýrun geta leiðrétt vatn og sölt í blóðinu jafnóðum.', tala: 'Hjá körlum: 180 l síaðir, 178,5 l teknir upp', b: '510; Gu 312, 319, 329, 330', r: ['berg06'] },
  glukosi: { rett: 0, t: 'Glúkósi síast auðveldlega en er sóttur strax í bugapíplu nær. Ferjan SGLT2 tekur um 90% af honum. Ferjurnar ráða við um 375 mg á mínútu, þrefalt meira en berst venjulega. Í sykursýki getur blóðsykurinn farið yfir þau mörk og þá endar afgangurinn í þvaginu.', tala: '180 g síuð, 180 g tekin upp', b: 'Gu 323, 326, 397; RD 408' },
  protein: { rett: 0, t: 'Albúmín kæmist naumlega um götin í síunni. Það er hins vegar neikvætt hlaðið eins og síuveggurinn og hrindist frá. Sleppi prótein samt í gegn gleypa frumur í bugapíplu nær þau og brjóta í amínósýrur. Prótein í þvagi bendir því til að sían sé skemmd.', tala: 'Albúmín síast 200 sinnum verr en vatn', b: 'Gu 313, 314, 326' },
  natrium: { rett: 1, t: 'Bugapípla nær sækir um 65% af natríum, Henle-lykkjan um 25% og byrjun bugapíplu fjær um 5%. Aldósterón ræður svo hve mikið safnpíplan tekur af því litla sem er eftir. Aðeins um 0,6% enda í þvagi.', tala: '99,4% tekin upp', b: 'Gu 324, 329, 331, 337' },
  urea: { rett: 2, t: 'Þegar amínósýrur brotna niður losnar ammoníak, sem er eitrað. Lifrin breytir því í þvagefni og nýrun losa það út. Píplurnar taka þvagefni illa upp og um helmingur af því sem síast fer í þvagið.', tala: '46,8 g síuð, 23,4 g í þvag', b: 'Gu 324, 835, 859' },
  kalium: { rett: 1, t: 'Bugapípla nær og Henle-lykkjan sækja um 90% af kalíum. Safnpíplan bætir svo kalíum út í þvagið eftir þörfum og um þriðjungur af kalíum í þvagi kemur þaðan. Þannig helst styrkurinn í blóði réttur, sem hjartað er mjög háð.', tala: 'Um 12% af því sem síast enda í þvagi', b: 'Gu 361, 362, 363; GG 676' },
  kreatinin: { rett: 2, t: 'Kreatínín er úrgangur úr kreatíni í vöðvum. Sameindin er of stór til að komast til baka um pípluvegginn. Nánast allt sem síast fer því í þvagið og þess vegna má nota kreatínín til að meta hve vel nýrun sía.', tala: '1,8 g síuð, 1,8 g í þvag', b: 'Gu 303, 324, 329, 341' },
}
const SVOR = ['Nánast ekkert', 'Lítill hluti', 'Helmingur eða meira']
const HL: Record<Hluti, { t: string; b: string }> = {
  hnodri: { t: 'Hér byrjar þvagið. Þrýstingurinn í hnoðranum er um 60 mmHg og ýtir vatni og smáum sameindum út. Blóðfrumur og prótein verða eftir. Fráfærsluslagæðlingurinn veitir viðnám á leiðinni út og heldur þrýstingnum uppi. Ef blóðflæðið minnkar mikið og þrýstingurinn fellur safnast vatn og úrgangsefni fyrir í líkamanum, og eftir nokkra tíma geta nýrnafrumur dáið.', b: 'Gu 312, 314, 315, 399, 400' },
  bnaer: { t: 'Fyrsti viðkomustaðurinn eftir síuna og sá afkastamesti. Um 65% af vatni og natríum fara aftur í blóðið og nær allur glúkósi og amínósýrur líka. Frumurnar seyta um leið úrgangi og sumum lyfjum út í pípluna.', b: 'Gu 326, 329, 330' },
  nidur: { t: 'Vökvinn fer nú niður í merginn, þar sem umhverfið er mjög salt. Veggurinn hleypir vatni greiðlega í gegn, svo saltið í kring dregur um 20% af síaða vatninu út.', b: 'Gu 330, 349, 350' },
  upp: { t: 'Á uppleið snýst þetta við. Veggurinn er vatnsheldur en sterki hlutinn dælir út natríum, kalíum og klóri, um 25% af því sem síaðist. Vökvinn þynnist og saltið sem fer út heldur mergnum söltum.', b: 'Gu 331, 348, 349' },
  bfjaer: { t: 'Fyrri hlutinn heldur áfram að þynna vökvann. Um 5% af natríum fara út en vatnið situr eftir. PTH eykur upptöku kalsíums hér. Seinni hlutinn hagar sér eins og safnpíplan.', b: 'Gu 331, 332, 339' },
  safn: { t: 'Síðasti viðkomustaðurinn og hér er fínstillt. ADH ræður hve mikið vatn fer til baka. Aldósterón ræður hve mikið natríum er sótt og hve miklu kalíum er seytt.', b: 'Gu 332, 337, 339' },
}
const TILVIK: { n: string; q: string; o: [string, number][]; rett: number; adh: number; t: string; b: string }[] = [
  { n: 'Maraþon án vatns', q: 'Þú svitnar og drekkur ekkert. Hvað gerir ADH?', o: [['Eykst', 1], ['Minnkar', 0]], rett: 0, adh: 1, t: 'Þú tapar vatni og blóðið verður saltara. Um 1% breyting dugar til að osmónemar í undirstúku auki ADH. Vatnsgöngum fjölgar þá í safnpíplunni, meira vatn fer til baka og þvagið verður lítið og dökkt. Þorstinn vaknar af sömu ástæðu.', b: 'Gu 339, 356, 357' },
  { n: '2 lítrar af vatni', q: 'Blóðið þynnist. Hvað gerir ADH?', o: [['Eykst', 1], ['Minnkar', 0]], rett: 1, adh: 0.03, t: 'Blóðið þynnist og osmónemarnir róast, svo minna ADH losnar. Vatnsgöngin eru dregin aftur inn í frumurnar og vatnið kemst ekki til baka. Þvagið verður mikið og getur orðið sex sinnum þynnra en blóðvökvinn.', b: 'Gu 339, 345, 356' },
  { n: 'Áfengi', q: 'Þú færð þér í glas. Hvað gerir ADH?', o: [['Eykst', 1], ['Minnkar', 0]], rett: 1, adh: 0.12, t: 'Áfengi hamlar losun ADH þótt ekkert umframvatn sé í líkamanum. Vatnsgöngum fækkar eins og þú hefðir drukkið mikið vatn. Þú pissar því meira en líkaminn hefur efni á.', b: 'Gu 339, 357' },
  { n: 'Blæðing', q: 'Blóðmagnið fellur. Hvað gerir ADH?', o: [['Eykst', 1], ['Minnkar', 0]], rett: 0, adh: 0.95, t: 'Hér er blóðið ekki of salt heldur of lítið. Þegar um 10% af blóðmagninu eru farin eykst ADH hratt. Nýrun halda þá fast í vatnið og hormónið þrengir líka æðar.', b: 'Gu 275, 357' },
]
interface Skref { q: string; rett: string; t: string; b: string; str?: { fra: string; til: string; litur: string; n: string }[]; bth: number }
const KEDJA: Record<'lagur' | 'har', { n: string; x: string; s: Skref[]; lok: string }> = {
  lagur: { n: 'Of lágur', x: 'Þú hefur misst blóð. Náðu þrýstingnum upp.', lok: 'Taugarnar brugðust við á sekúndum og renínkerfið á um 20 mínútum. Nýrun ljúka verkinu á klukkustundum og dögum með því að halda í salt og vatn.', s: [
    { q: 'Þrýstinemar í hálsi og ósæð teygjast minna. Hvert berast boðin?', rett: 'heili', t: 'Mænukylfan fær nú færri boð frá nemunum og skilur það sem þrýstingsfall. Hún eykur driftaugaboð og dregur úr boðum um flökkutaug. Hjartað slær hraðar og æðar þrengjast.', b: 'Gu 206', str: [{ fra: 'heili', til: 'hjarta', litur: '#ffd34d', n: 'Driftaugaboð' }], bth: 0.34 },
    { q: 'Minna blóð rennur um eitt líffærið og það losar renín. Hvaða?', rett: 'nyru', t: 'Taugarnar vinna tíma en blóðið vantar enn. Nýrun finna líka þrýstingsfallið og losa renín. Það er ensím sem klippir angíótensín I úr próteini í blóðvökvanum.', b: 'Gu 220', str: [{ fra: 'nyru', til: 'berkjur', litur: '#ff9a4d', n: 'Renín og angíótensín I' }], bth: 0.38 },
    { q: 'Hvar breytir ACE angíótensíni I í angíótensín II?', rett: 'berkjur', t: 'Angíótensín I gerir lítið sjálft. Þegar blóðið rennur um lungun klippir ACE í æðaveggnum tvær amínósýrur af því. Þá verður til angíótensín II, sem þrengir slagæðlinga kröftuglega.', b: 'Gu 220, 221', str: [{ fra: 'berkjur', til: 'nyrnahettur', litur: '#ff5a55', n: 'Angíótensín II' }], bth: 0.55 },
    { q: 'Angíótensín II örvar líka kirtil. Hvaða?', rett: 'nyrnahettur', t: 'Æðarnar eru orðnar þrengri en blóðmagnið er enn of lítið. Angíótensín II lætur því börk nýrnahettnanna losa aldósterón.', b: 'Gu 221', str: [{ fra: 'nyrnahettur', til: 'nyru', litur: '#ffc84d', n: 'Aldósterón' }], bth: 0.62 },
    { q: 'Hvert fer aldósterón til að halda í salt?', rett: 'nyru', t: 'Aldósterón berst til safnpíplanna. Þær taka upp meira natríum og vatn eltir saltið. Blóðmagnið vex á klukkustundum og dögum.', b: 'Gu 221, 337', bth: 0.72 },
    { q: 'Eitt hormón enn heldur í vatn. Hvaðan losnar ADH?', rett: 'heiladingull', t: 'Aldósterón sparar salt en ADH sparar vatnið sjálft. Undirstúkan myndar hormónið og aftari hluti heiladinguls losar það þegar þrýstingur eða blóðmagn fellur. Það þrengir líka æðar.', b: 'Gu 275, 356, 357', str: [{ fra: 'heiladingull', til: 'nyru', litur: '#5ccfff', n: 'ADH' }], bth: 0.8 }] },
  har: { n: 'Of hár', x: 'Blóðmagnið er of mikið og þrýstingurinn hár. Náðu honum niður.', lok: 'Hjartað slær hægar, æðar víkka og nýrun losa salt og vatn.', s: [
    { q: 'Þrýstinemarnir senda örari boð. Hvert?', rett: 'heili', t: 'Meiri teygja á æðaveggnum þýðir fleiri boð til mænukylfu. Hún dregur úr driftaugaboðum og örvar flökkutaug. Æðar víkka og hjartað slær hægar og veikar.', b: 'Gu 206', str: [{ fra: 'heili', til: 'hjarta', litur: '#7fe0b0', n: 'Flökkutaug' }], bth: 1.1 },
    { q: 'Gáttir eins líffæris losa hormón sem lækkar þrýsting. Hvaða líffæri?', rett: 'hjarta', t: 'Taugarnar lækka þrýstinginn strax en blóðmagnið er enn of mikið. Það þenur gáttirnar og við það losa þær ANP út í blóðið.', b: 'Gu 339, 376', str: [{ fra: 'hjarta', til: 'nyru', litur: '#b98aff', n: 'ANP' }], bth: 0.98 },
    { q: 'Hvar veldur ANP því að salt og vatn tapast?', rett: 'nyru', t: 'ANP eykur síunina aðeins, dregur úr upptöku natríums í safnpíplum og hemur renín. Salt og vatn fara í þvagið og blóðmagnið minnkar.', b: 'Gu 339, 376', bth: 0.84 }] },
}
const TOMT: NonNullable<Skref['str']> = []
const NOFN: Record<string, string> = { nyru: 'Nýrun', lifur: 'Lifrin', berkjur: 'Lungun', nyrnahettur: 'Nýrnahetturnar', heiladingull: 'Heiladingullinn', hjarta: 'Hjartað', heili: 'Heilinn' }
/** Myndavélin fer að hlutanum sem er valinn. */
const NAER: Record<Hluti, Horn> = { hnodri: { fra: [-2.6, 4.7, 7.2], a: [-3.5, 3.6, 0.2] }, bnaer: { fra: [-0.2, 5, 8.5], a: [-0.8, 3.9, 0] }, nidur: { fra: [1.2, -0.6, 11], a: [0.7, -1.4, 0] }, upp: { fra: [2, -0.6, 11], a: [1.1, -1, 0] }, bfjaer: { fra: [2.8, 5, 8.5], a: [2.3, 3.9, 0] }, safn: { fra: [4.8, -0.4, 10.5], a: [4.1, -1, 0] } }
const LANGT: Horn = innerWidth < 760 ? { fra: [-0.1, 0.9, 32], a: [-0.2, -0.1, 0] } : { fra: [0.6, 0.2, 21], a: [0.4, 0, 0] }, VATN: Horn = { fra: [4.2, -2.9, 18.5], a: [2.2, -3, 0] }, SN: Horn = { fra: [1.6, 0.6, 14.6], a: [0.3, 0, 0] }, KR: Horn = { fra: [0.4, 4.3, 14.5], a: [0.15, 4.3, 0] }
const BLH: Horn = innerWidth < 760 ? { fra: [0.4, 0.4, 15.5], a: [0, -0.7, 0] } : { fra: [0.8, 0.9, 15.5], a: [0.5, 0.35, 0] }

const KYN: Kynningarhluti[] = [
  { id: 'nyru', n: 'Nýrun', la: 'Renes', x: 'Sía vökva úr blóðinu í sífellu, skila því nýtilega aftur og láta úrganginn fara. Þau liggja aftan við lífhimnuna, sitt hvorum megin við hrygginn.', b: 'Gu 303; Gr 373', net: ['nyru'], p: [-0.75, 1.85, 0], hl: -120 },
  { id: 'aedar', n: 'Ósæð og neðri holæð', s: 'Æðarnar', la: 'Aorta, vena cava inferior', x: 'Um fimmtungur þess blóðs sem hjartað dælir fer úr ósæðinni í nýrun. Það er miklu meira en þau þurfa sjálf, en svona ná þau að hreinsa allt blóðið oft á dag. Hreinsað fer það í neðri holæð og aftur til hjartans.', b: 'Gu 157, 312, 316; Gr 378', net: ['osaed', 'holaedar'], p: [0.12, 2.6, 0], hl: 130 },
  { id: 'leidarar', n: 'Þvagleiðarar', la: 'Ureteres', x: 'Vöðvar í veggnum dragast saman í bylgjum og ýta þvaginu niður í blöðruna. Þeir fara á ská í gegnum blöðruvegginn og klemmast saman þegar blaðran þrýstir á, svo þvagið kemst ekki aftur upp í nýrun.', b: 'Gu 309', net: ['thvagleidarar'], p: [0.42, 0.8, 0], hl: 120 },
  { id: 'bladra', n: 'Þvagblaðran', la: 'Vesica urinaria', x: 'Safnar þvaginu sem kemur jafnt og þétt frá nýrunum, svo ekki þurfi að losa það nema nokkrum sinnum á dag. Vöðvinn í veggnum tæmir hana.', b: 'Gu 307, 308', net: ['thvagbladra'], p: [-0.2, -0.15, 0.3], hl: -120 },
]
const KYNH: Horn = MJO ? { fra: [0.4, 1.2, 15], a: [0, 0.4, 0] } : { fra: [1.2, 2, 12.5], a: [0, 1.25, 0] }

export default function Nyrun({ heim }: { heim: () => void }) {
  const kyn = useKynning(KYN, { n: 'Nýrun halda blóðinu hreinu', allt: 'Allt', texti: <><Mal>Frumurnar búa til úrgang allan sólarhringinn. Nýrun taka hann úr blóðinu og ráða líka hve mikið af vatni og söltum verður eftir í líkamanum. <H b="Gu 303" /></Mal><Mal>Hætti þau alveg að starfa safnast vatn, sölt og úrgangur fyrir í blóðinu. Það verður fólki að bana á 8 til 14 dögum ef það kemst ekki í blóðskilun. <H b="Gu 401" /></Mal></> })
  const [ham, setHam] = useState<Ham>('lif'), [efni, setEfni] = useState<EfniId>('vatn'), [spa, setSpa] = useState<number | null>(null), [syki, setSyki] = useState(false), [hl, setHl] = useState<Hluti | null>(null), [buid, setBuid] = useState<EfniId[]>([])
  const [drukkid, setDrukkid] = useState(2.1), [bilud, setBilud] = useState(false), [til, setTil] = useState<number | null>(null), [sv, setSv] = useState<number | null>(null), [part, setPart] = useState('borkur')
  const [ked, setKed] = useState<'lagur' | 'har' | null>(null), [k, setK] = useState(0), [sm, setSm] = useState(''), [vill, setVill] = useState(0)
  NYRA.adh = ham === 'vatn' ? (bilud ? 0.5 : til !== null && sv !== null ? TILVIK[til].adh : vatnslikan(drukkid, false).adh) : 0.5; NYRA.syki = syki
  const E = SPA[efni], nyttEfni = (e: EfniId) => { setEfni(e); setSpa(null); setSyki(false); setHl(null) }
  const eBlad = (
    <><div className="valkostir i-rod">{(Object.keys(EFNI) as EfniId[]).map((e) => <button key={e} type="button" aria-pressed={e === efni} onClick={() => nyttEfni(e)}><i className="doppa" style={{ background: EFNI[e].litur }} />{EFNI[e].n}{buid.includes(e) ? ' ✓' : ''}</button>)}</div>
      {!hl && spa === null && <Mal className="smatt">Nýrun sía fyrst mikið af vatni og smáum efnum úr blóðinu og sækja svo aftur það sem líkaminn þarf. Veldu efni og giskaðu. <H b="Gu 303, 324" /></Mal>}
      {hl ? <><h2>{HLUTAR[hl].n}</h2><Mal>{HL[hl].t} <H b={HL[hl].b} /></Mal><div className="takkar"><button type="button" onClick={() => setHl(null)}>Aftur að efninu</button></div></>
        : spa === null ? <><h2>Hve mikið af því sem síast endar í þvagi?</h2><div className="valkostir">{SVOR.map((x, i) => <button key={x} type="button" onClick={() => { setSpa(i); setBuid([...new Set([...buid, efni])]) }}>{x}</button>)}</div></>
          : syki ? <><h2>Hvað ef blóðsykurinn er of hár?</h2><Mal>Ferjurnar ráða ekki við meira. Glúkósinn sem kemst ekki að endar í þvaginu og heldur vatni hjá sér. Þess vegna pissar fólk með ómeðhöndlaða sykursýki mikið og verður þyrst. <H b="Gu 326, 950" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => setSyki(false)}>Til baka</button></div></>
          : <><p className={`domur ${spa === E.rett ? 'rett' : 'rangt'}`}>{spa === E.rett ? 'Rétt' : `Nei. Svarið er: ${SVOR[E.rett].toLowerCase()}`}</p><Mal>{E.t} <H b={E.b} r={E.r} /></Mal><p className="talning">{E.tala}</p>{efni === 'glukosi' && <div className="takkar"><button type="button" onClick={() => setSyki(true)}>Hvað ef blóðsykurinn er of hár?</button></div>}</>}
      {!hl && <div className="valkostir i-rod">{(Object.keys(HLUTAR) as Hluti[]).map((h) => <button key={h} type="button" onClick={() => setHl(h)}>{HLUTAR[h].n}</button>)}</div>}</>
  )
  const T = til === null ? null : TILVIK[til], V = vatnslikan(drukkid, bilud), yfir = !!T && sv !== null && !bilud
  // Tilvikin stilla ADH beint. Annars ræður drykkjan, og í skemmdum nýrum skiptir ADH engu.
  const styrkur = yfir ? styrkurUr(T.adh) : V.styrkur, magnNu = yfir ? UTSKILJA / styrkur : V.magn
  const fyrir = bilud ? (V.halli < -0.1 ? 'Nýrun geta ekki sparað vatn' : V.halli > 0.1 ? 'Nýrun geta ekki losað umframvatn' : 'Þvagið er alltaf eins')
    : V.halli < -0.05 ? 'Of lítið vatn: nýrun spara allt sem þau geta' : V.styrkur > 600 ? 'Nýrun halda í vatnið' : V.styrkur < 150 ? 'Nýrun losa umframvatnið' : 'Vatnið í jafnvægi'
  const skyring = bilud ? <Mal>Í skemmdum nýrum streymir vökvinn of hratt um þá nýrunga sem eftir eru. Þeir ná hvorki að þykkja þvagið né þynna það, svo það verður álíka sterkt og blóðvökvinn hvað sem þú drekkur. Drekki fólk lítið þornar það og drekki það mikið safnast vatnið fyrir. <H b="Gu 406" r={['nyru_thetta', 'nyru_thynna']} /></Mal>
    : V.halli < -0.05 ? <Mal>Þú missir um 0,9 l á dag með andardrætti, húð og hægðum. Nýrun þykkja þvagið mest fjórfalt miðað við blóðið en verða samt að losa um hálfan lítra til að koma úrganginum út. Það sem vantar upp á tekur líkaminn úr sjálfum sér og þorstinn vaknar. <H b="Gu 285, 347, 357" /></Mal>
      : V.styrkur < 150 ? <Mal>ADH fellur og vatnsgöngin í safnpíplunni lokast. Þvagið getur orðið sex sinnum þynnra en blóðið, svo umframvatnið fer út án þess að söltin fylgi. <H b="Gu 339, 345, 346" /></Mal>
        : <Mal>Sami úrgangur, um 600 mOsm á dag, fer út hvort sem þvagið er mikið eða lítið. ADH ræður hve mikið vatn fylgir honum, og því sést vatnsbúskapurinn á litnum. <H b="Gu 339, 347" r={['thvag_litur']} /></Mal>
  const vBlad = (
    <>{!T ? <><h2>{fyrir}</h2>{skyring}</>
        : sv === null ? <><h2>{T.q}</h2><div className="valkostir">{T.o.map(([x], i) => <button key={x} type="button" onClick={() => setSv(i)}>{x}</button>)}</div></>
          : <><p className={`domur ${sv === T.rett ? 'rett' : 'rangt'}`}>{sv === T.rett ? 'Rétt' : `Nei, það ${T.o[T.rett][0].toLowerCase()}`}</p><Mal>{T.t} <H b={T.b} /></Mal></>}
      <Sledi n="Drukkið á dag" min={0.3} max={6} step={0.1} v={drukkid} set={(v) => { setDrukkid(v); setTil(null); setSv(null) }} gildi={`${drukkid.toFixed(1).replace('.', ',')} l`} />
      <div className="maelar"><div><span>Þvag</span><b>{magnNu.toFixed(1).replace('.', ',')} l á dag</b></div><div><span>Styrkur</span><b>{Math.round(styrkur / 10) * 10} mOsm/L</b></div>{!yfir && <div><span>Líkaminn</span><b>{Math.abs(V.halli) < 0.05 ? 'í jafnvægi' : `${V.halli < 0 ? 'tapar' : 'safnar'} ${Math.abs(V.halli).toFixed(1).replace('.', ',')} l á dag`}</b></div>}</div>
      <div className="takkar"><button type="button" aria-pressed={bilud} onClick={() => { setBilud(!bilud); setTil(null); setSv(null) }}>{bilud ? 'Heil nýru' : 'Hvað ef nýrun eru illa farin?'}</button></div>
      {!bilud && <div className="valkostir i-rod">{TILVIK.map((x, i) => <button key={x.n} type="button" aria-pressed={i === til} onClick={() => { setTil(i); setSv(null) }}>{x.n}</button>)}</div>}
      <Mal className="smatt">Einfaldað líkan af 70 kg fullorðnum. Tapið utan nýrna er látið vera fast, 0,9 l á dag, og um 0,2 l myndast við bruna. Heil nýru ná styrknum frá 50 upp í 1200 mOsm/L. <H b="Gu 285, 345, 347" /></Mal></>
  )
  const K = ked ? KEDJA[ked] : null, S = K?.s[k], rett = !!S && sm === S.rett, bth = !K ? 0.8 : S && !rett ? (k ? K.s[k - 1].bth : ked === 'lagur' ? 0.3 : 1.25) : (S ?? K.s.at(-1)!).bth
  const mael = <div className="maelistikur"><div><span>Blóðþrýstingur{bth < 0.7 ? ', of lágur' : bth > 0.92 ? ', of hár' : ', eðlilegur'}</span><i className="bth"><u style={{ width: `${bth * 64}%`, background: bth < 0.7 || bth > 0.92 ? '#ffc45a' : '#7fe0b0' }} /></i></div></div>
  const byrja = (x: 'lagur' | 'har') => { setKed(x); setK(0); setSm(''); setVill(0) }
  const kveikja = <div className="takkar"><button type="button" className={ked ? '' : 'adal'} onClick={() => byrja('lagur')}>Of lágur</button><button type="button" className={ked ? '' : 'adal'} onClick={() => byrja('har')}>Of hár</button></div>
  const kBlad = !K ? <><h2>Náðu jafnvægi</h2><Mal>Taugar, hormón og nýru halda blóðþrýstingnum réttum. Hvernig er hann núna?</Mal>{kveikja}</>
    : !S ? <><h2>Aftur í jafnvægi</h2>{mael}<Mal>{K.lok}</Mal>{kveikja}</> : (
      <><p className="talning">{K.n}, {k + 1} / {K.s.length}</p>{mael}<h2>{S.q}</h2>{k === 0 && !sm && <Mal>{K.x}</Mal>}
        {sm && !rett && <p className="domur rangt">{NOFN[sm]} er ekki rétt svar. {vill > 1 ? 'Rétta líffærið blikkar núna.' : 'Reyndu aftur.'}</p>}
        {!sm && <Mal className="smatt">Líffærin sem blikka eru svarmöguleikarnir. Smelltu á eitt þeirra.</Mal>}
        {rett && <><p className="domur rett">{NOFN[S.rett]}</p><Mal>{S.t} <H b={S.b} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setK(k + 1); setSm(''); setVill(0) }}>Áfram</button></div></>}</>
    )
  const P = PARTAR[part], sBlad = <>{part === 'borkur' && <Mal className="smatt">Börkurinn síar blóðið, mergurinn þykkir þvagið og skjóðan safnar því saman. Smelltu á hluta. <H b="Gu 306, 307; Gr 379" /></Mal>}<h2>{P.n}</h2><Mal>{P.x} <H b={P.b} /></Mal><div className="maelar"><div><span>Blóð inn</span><b>um 1,1 l á mínútu</b></div><div><span>Þvag út</span><b>1 til 2 l á dag</b></div></div><div className="valkostir i-rod">{Object.entries(PARTAR).map(([n, x]) => <button key={n} type="button" aria-pressed={n === part} onClick={() => setPart(n)}>{x.n}</button>)}</div></>
  const [, tikk] = useState(0)
  useEffect(() => { if (ham !== 'bladra') return; nullaBl(); const id = setInterval(() => tikk((x) => x + 1), 120); return () => clearInterval(id) }, [ham])
  const B = BL, sk = B.laeti ? 3 : B.v < 200 ? 0 : B.v < 420 ? 1 : 2
  const blBlad = <>{B.barn || B.veik ? <><h2>{B.barn ? 'Hvað ef þetta er ungbarn?' : 'Hvað ef hringvöðvarnir eru veikir?'}</h2><Mal>{B.barn ? 'Þá tæmist blaðran sjálfkrafa þegar hún er nógu full. Taugarnar til ytri hringvöðvans eru ekki fullþroskaðar og barnið getur því ekki haldið í sér.' : 'Þá lekur þvag þegar þrýstingur hækkar í kviðnum, til dæmis við hósta, hlátur eða lyftingar. Þetta kallast áreynsluþvagleki. Ýttu á Hósta til að sjá það.'} <H b="518" /></Mal></>
    : <>{sk === 0 && <Mal className="smatt">Nýrun búa til þvag allan sólarhringinn. Blaðran safnar því svo þú getir valið hvenær þú losar það. <H b="Gu 303, 307, 308" /></Mal>}<h2>Þvagblaðran</h2><Mal>{[
    'Þvagið kemur í bylgjum niður þvagleiðarana. Fellingar í slímhúðinni gefa eftir og blaðran stækkar, svo þrýstingurinn hækkar lítið í fyrstu.', 'Nú teygist á veggnum og nemar þar senda boð til mænunnar. Blaðran herpist í stuttum hviðum sem ganga yfir. Þær þéttast eftir því sem hún fyllist og þú finnur þörfina.', 'Yfir 300 til 400 ml hækkar þrýstingurinn hratt og viðbragðið er orðið sterkt. Samt lekur ekkert, því heilinn hemur það og þú heldur ytri hringvöðvanum lokuðum með viljanum.', 'Heilinn gefur leyfi og sefboð frá mænunni draga blöðruvöðvann saman. Það teygir enn meira á nemunum, svo viðbragðið magnar sjálft sig. Ytri hringvöðvinn slaknar og blaðran tæmist nánast alveg.'][sk]} <H b="Gu 308, 309, 310" /></Mal></>}
    <div className="maelar thett"><div><span>Þvag</span><b>{Math.round(B.v / 10) * 10} ml</b></div><div><span>Innri</span><b>{B.i > 0.3 ? 'opinn' : 'lokaður'}</b></div><div><span>Ytri</span><b>{B.e > 0.3 ? 'opinn' : 'lokaður'}</b></div></div>
    <div className="maelistikur"><div><span>Fylling</span><i><u style={{ width: `${Math.min(100, B.v / 8)}%`, background: B.v > 420 ? '#ffc45a' : '#ffe06a' }} /></i></div></div>
    <div className="takkar"><button type="button" className="adal" disabled={B.barn || (!B.laeti && B.v < 110)} onClick={() => { B.halda = B.laeti }}>{B.laeti ? 'Halda í sér' : 'Pissa'}</button><button type="button" onClick={hosta}>Hósta</button></div>
    <div className="takkar"><button type="button" aria-pressed={B.barn} onClick={() => nullaBl({ barn: !B.barn })}>{B.barn ? 'Aftur í fullorðna' : 'Hvað ef þetta er ungbarn?'}</button><button type="button" aria-pressed={B.veik} onClick={() => { B.barn = false; B.veik = !B.veik }}>{B.veik ? 'Styrkja hringvöðvana' : 'Hvað ef hringvöðvarnir eru veikir?'}</button></div></>
  const lyst = ['nyru', 'lifur', 'berkjur', 'nyrnahettur', 'heiladingull', 'hjarta', 'heili']
  return (
    <Leiksvid titill="Nýrun" heim={heim} ham={ham} hamir={[['lif', 'Líffærið'], ['efni', 'Fylgdu efninu'], ['vatn', 'Stýrðu vatninu'], ['thryst', 'Blóðþrýstingur'], ['sneid', 'Nýrað í sneið'], ['bladra', 'Þvagblaðran'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); kyn.nulla() }} lykill={ham === 'lif' ? kyn.lykill : ham + (ham === 'efni' ? `${efni}${spa}${hl}` : ham === 'vatn' ? `${til}${sv}${bilud}${vatnslikan(drukkid, bilud).halli < -0.05}` : ham === 'thryst' ? `${ked}${k}${rett}` : ham === 'sneid' ? part : '')} blad={ham === 'lif' ? kyn.blad : ham === 'efni' ? eBlad : ham === 'vatn' ? vBlad : ham === 'thryst' ? kBlad : ham === 'sneid' ? sBlad : ham === 'bladra' ? blBlad : <Prof spurningar={SPURN} />}>
      {ham === 'lif' ? <Strigi key="k" horn={KYNH} hlidrun={0.1} ljomi={0.3} lysing="Nýrun, þvagleiðararnir og þvagblaðran á sínum stað í líkamanum"><Suspense fallback={null}><Bolur hlutar={KYN} valid={kyn.valid} onVelja={kyn.smella} sest={kyn.sest} /></Suspense></Strigi>
        : ham === 'thryst' ? <Strigi key="t" horn={KR} hlidrun={0.12} ljomi={0.35} lysing="Líffærin sem stýra blóðþrýstingi"><Suspense fallback={null}><Thrystisvid lyst={lyst} bida={!!S && !rett} hjalp={S && !rett && vill > 1 ? S.rett : undefined} onVelja={(n) => { if (S && !rett && NOFN[n]) { setSm(n); if (n !== S.rett) setVill(vill + 1) } }} straumar={rett ? S!.str ?? TOMT : TOMT} /></Suspense></Strigi>
        : ham === 'bladra' ? <Strigi key="b" horn={BLH} hlidrun={0.12} ljomi={0.35} lysing="Þvagblaðra í sneið með taugum og hringvöðvum"><Suspense fallback={null}><Bladra /></Suspense></Strigi>
        : ham === 'sneid' ? <Strigi key="s" horn={SN} hlidrun={0.1} ljomi={0.3} lysing="Nýra skorið í tvennt"><Suspense fallback={null}><Sneid valid={part} onVelja={setPart} /></Suspense></Strigi>
          : <Strigi key="n" horn={ham === 'vatn' ? VATN : hl ? NAER[hl] : LANGT} hlidrun={0.13} ljomi={0.35} lysing="Nýrungur með vökva og blóði á ferð"><Nyrungur efni={ham === 'efni' ? [efni] : ham === 'vatn' ? ['vatn'] : ['vatn', 'natrium', 'glukosi', 'urea', 'protein']} merktur={hl} vatnslag={ham === 'vatn'} /></Strigi>}
    </Leiksvid>
  )
}
