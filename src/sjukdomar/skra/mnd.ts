import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#7ad0ff', 'Boð að vöðva'], ['#ff9a4a', 'Efri hreyfitaugafruma'], ['#ffd84a', 'Neðri hreyfitaugafruma'], ['#c83a78', 'Próteinkekkir']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const mnd: Sjukdomur = {
  id: 'mnd', n: 'MND', flokkur: 'heili', lina: 'Taugarnar sem stjórna vöðvum deyja', litur: '#7a9ad0', leit: 'als amyotrophic lateral sclerosis motor neuron disease hreyfitaugahrörnun hreyfitaugungahrörnun lou gehrig máttleysi vöðvakippir ríluzól',
  hvar: {
    h: 'Frá heilaberki út í vöðva', x: 'Tvær taugafrumur flytja boðin alla leið og báðar skemmast. Smelltu á stað.', b: '256; Ro 841',
    stadir: [
      { id: 'heili', n: 'Hreyfibörkur', p: [0.1, 7.5, 0.55], hl: 90, lif: ['heili'], m: 'Efri frumur deyja', an: { h: 'Boðin byrja hér', x: 'Efri hreyfitaugafruman nær niður í heilastofn eða mænu.', b: '256' }, med: { h: 'Vöðvar stífna', x: 'Hömlun að ofan dettur út og viðbrögð verða ýkt.', b: 'Ro 841; GG 624–625' } },
      { id: 'stofn', n: 'Mænukylfa', p: [0.02, 6.3, 0.2], hl: -90, sv: 'heilastofn', m: 'Tal og kynging', med: { h: 'Fyrst í tali hjá sumum', x: 'Hjá 25–30% byrjar þetta í vöðvum sem stýra tali og kyngingu.', b: 'Ro 841', r: ['mnd_yfir'] } },
      { id: 'maena', n: 'Framhorn mænu', p: [0.02, 2.4, -0.3], hl: 90, sv: 'taugar', m: 'Neðri frumur deyja', an: { h: 'Síðasti leggurinn', x: 'Neðri hreyfitaugafruman nær úr mænunni alla leið í vöðvann.', b: '256' }, med: { h: 'Vöðvinn missir sambandið', x: 'Hann verður máttlaus og rýrnar.', b: 'Ro 841' } },
      { id: 'hond', n: 'Hönd', p: [2.85, -1.6, 0.5], hl: -90, sv: 'blettur', m: 'Byrjar oft hér', med: { h: 'Oftast öðrum megin fyrst', x: 'Fínar hreyfingar verða erfiðar og hlutir detta úr hendi.', b: 'Ro 841' } },
    ],
  },
  bilun: {
    sena: 'Hreyfitaugar', horn: HORN, lykill: LYKILL,
    heil: { h: 'Boðin komast alla leið', x: 'Frá berki, yfir á hina hliðina við mænukylfu og út í vöðva.', b: '256' },
    sjuk: { h: 'Leiðin rofnar', x: 'Frumurnar deyja ein af annarri og vöðvinn rýrnar.', b: 'Ro 841' },
  },
  framvinda: {
    sena: 'Hreyfitaugar', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'TDP-43 er í kjarnanum', x: 'Próteinið hjálpar til við að vinna úr RNA.', r: ['mnd_tdp'] },
      { n: 'Byrjun', h: 'Kekkir í frumunni', x: 'TDP-43 fer út úr kjarnanum og kekkjast. Það sést hjá meira en 95%.', r: ['mnd_yfir'] },
      { n: 'Kippir', h: 'Vöðvar kippast til', x: 'Taug sem er að deyja sendir boð af sjálfu sér. Vöðvinn byrjar að rýrna.', b: '217; Ro 841' },
      { n: 'Útbreiðsla', h: 'Fleiri vöðvar bætast við', x: 'Fætur, tal og kynging. Augnvöðvar sleppa oftast, og snerting finnst áfram.', b: 'Ro 841; GG 624' },
      { n: 'Öndun', h: 'Öndunarvöðvar veikjast', x: 'Loftskiptin minnka, fyrst á nóttunni. Það er algengasta dánarorsökin.', b: 'GG 624', r: ['mnd_ond'] },
    ],
    smatt: 'Helmingur lifir um þrjú ár eða lengur frá fyrstu einkennum, en sumir lifa mörg ár. Hjá 5 til 10 af hverjum 100 gengur MND í ættir. Hjá flestum er orsökin óþekkt.',
  },
  einkenni: [
    { id: 'mattleysi', n: 'Máttlaus hönd', p: [2.85, -1.6, 0.5], x: 'Erfitt að hneppa eða snúa lykli.', kedja: ['Vöðvarnir fá of fá boð.', 'Neðri hreyfitaugafrumur deyja.'], b: 'Ro 841' },
    { id: 'kippir', n: 'Vöðvakippir', p: [2.1, 1.9, 0.6], x: 'Litlir kippir sjást undir húðinni. Heilbrigt fólk fær líka slíka kippi.', kedja: ['Heil hreyfieining dregst óvart saman.', 'Skemmd taug sendir boð af sjálfu sér.'], b: '217; Ro 841', r: ['mnd_kippir'] },
    { id: 'stifni', n: 'Stífir fætur', p: [0.75, -4.2, 0.5], x: 'Göngulagið verður stirt.', kedja: ['Viðbrögðin í mænunni eru óhamin.', 'Hömlun frá heilanum vantar.', 'Efri hreyfitaugafrumur deyja.'], b: 'Ro 841; GG 625' },
    { id: 'tal', n: 'Þvoglumælgi', p: [0.05, 5.95, 0.75], x: 'Kynging verður líka erfið.', kedja: ['Tunga og kok eru máttlaus.', 'Frumur í mænukylfu deyja.'], b: 'Ro 841' },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Ekkert eitt próf staðfestir MND. Greiningin tekur oft allt að ár.', r: ['mnd_yfir'],
    lidir: [
      { id: 'skodun', n: 'Taugaskoðun', heil: 'Eðlileg viðbrögð og kraftur.', x: 'Rýrnun og ýkt viðbrögð í sama útlim benda til að báðar frumurnar séu skemmdar.', b: 'Ro 841', r: ['mnd_yfir'], s: 0.5 },
      { id: 'emg', n: 'Vöðvarit (EMG)', heil: 'Þögn þegar vöðvinn hvílist.', x: 'Fín nál nemur rafboð. Hvíldarvöðvi sem sendir boð hefur misst taugasamband.', r: ['mnd_yfir'], s: 0.5 },
      { id: 'mynd', n: 'Segulómun', heil: 'Mænan hefur nóg rými.', x: 'Hún er tekin til að útiloka annað, til dæmis þrýsting á mænuna.', r: ['mnd_yfir'], s: 0.75 },
    ],
  },
  kedja: ['Prótein kekkjast í frumunni', 'Hreyfitaugafrumur deyja', 'Vöðvar missa taugasambandið og rýrna', 'Öndunarvöðvar veikjast'],
  lyf: [],
  inngrip: [
    { id: 'riluzol', n: 'Ríluzól', hlekkur: 1, an: 3, med: 5, h: 'Minna glútamat', x: 'Of mikið glútamat getur skaðað taugafrumur. Lyfið dregur úr losun þess. Eftir ár voru 58 af 100 á lífi en 49 án lyfsins.', b: 'GG 625; RD 528', r: ['mnd_ril'] },
    { id: 'tofersen', n: 'Tofersen', hlekkur: 0, an: 3, med: 6, h: 'Færri skemmd prótein', x: 'Aðeins fyrir þá sem eru með breytingu í SOD1-geninu. Það eyðir RNA-inu sem próteinið SOD1 er smíðað eftir. Próteinið minnkaði en munur á færni var ekki marktækur eftir 28 vikur.', r: ['mnd_tof'] },
    { id: 'ondun', n: 'Öndunarstuðningur', hlekkur: 3, an: 4, med: 7, h: 'Vél hjálpar til við að anda', x: 'Gríma ýtir lofti niður í lungun. Fólk með væg einkenni í tali og kyngingu lifði um 205 dögum lengur og leið betur.', r: ['mnd_ond'] },
  ],
  spurn: [
    { q: 'Hvaða frumur deyja í MND?', o: ['Efri og neðri hreyfitaugafrumur', 'Skyntaugafrumur', 'Vöðvafrumur í hjarta', 'Stafir og keilur'], x: 'Þess vegna verða vöðvar bæði máttlausir og stífir.', b: 'Ro 841' },
    { q: 'Hvers vegna stífna vöðvarnir?', o: ['Hömlun frá efri frumunum hverfur', 'Kalk sest í þá', 'Skynboðin tvöfaldast', 'Blóðið þykknar'], x: 'Viðbrögðin í mænunni verða þá óhamin.', b: 'GG 625' },
    { q: 'Hvaða vöðvar sleppa oftast?', o: ['Augnvöðvar', 'Handarvöðvar', 'Tungan', 'Þindin'], x: 'Þess vegna geta margir skrifað með augunum þegar röddin er farin.', b: 'Ro 841; GG 624', r: ['mnd_augu'] },
    { q: 'Hvað gerist með próteinið TDP-43?', o: ['Það fer úr kjarnanum og kekkjast', 'Það sest á rauð blóðkorn', 'Það eyðir hreyfiberkinum', 'Það breytist í glútamat'], x: 'Þetta sést hjá meira en 95% þeirra sem fá MND.', r: ['mnd_yfir'] },
  ],
  visb: ['Hann getur ekki lengur snúið lyklinum í skránni.', 'Snerting og sjón eru eðlileg.', 'Litlir kippir sjást undir húðinni á handleggnum.', 'Vöðvar rýrna en viðbrögðin eru samt ýkt.'],
}
