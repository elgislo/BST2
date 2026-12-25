import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c8262c', 'Rautt blóðkorn'], ['#5f86d8', 'Sníkjudýr'], ['#8e4030', 'Lifrarfruma'], ['#4a2a12', 'Brúnn kristall']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const malaria: Sjukdomur = {
  id: 'malaria', n: 'Malaría', flokkur: 'syking', iBlodi: true, lina: 'Sníkjudýr fjölgar sér í rauðum blóðkornum og sprengir þau', litur: '#5f86d8', leit: 'malaria plasmodium falciparum vivax mýrakalda moskító mosquito anopheles hitabeltissjúkdómur flugnanet bóluefni',
  hvar: {
    h: 'Frá húð til lifrar og í blóðið', x: 'Sníkjudýrið skiptir um stað og útlit á leiðinni. Smelltu á stað.', b: 'Ro 418–419; RD 698',
    stadir: [
      { id: 'hud', n: 'Húð', p: [2.2, 1.15, 0.35], hl: 90, sv: 'blettur', d: 9, m: 'Stungan', med: { h: 'Kvenfluga sýgur blóð', x: 'Sníkjudýr fara með munnvatni hennar inn í blóðið.', b: 'Ro 418' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.9, 0.6], hl: -90, lif: ['lifur'], m: 'Felustaður í viku eða lengur', med: { h: 'Fjölgun án einkenna', x: 'Ein lifrarfruma getur fyllst af þúsundum nýrra sníkjudýra.', b: 'Ro 419; RD 698' } },
      { id: 'milta', n: 'Milta', p: [0.85, 2.4, 0.1], hl: 90, lif: ['milta'], m: 'Stækkar mikið', an: { h: 'Síar blóðið', x: 'Átfrumur fjarlægja gömul blóðkorn.', b: '337, 410' }, med: { h: 'Fullt af átfrumum', x: 'Þær hreinsa sýkt og sprungin blóðkorn. Brúnt litarefni sest í vefinn.', b: 'Ro 419' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Hættulegasta myndin', med: { h: 'Smáæðar stíflast', x: 'Blóðkorn með P. falciparum festast við æðaveggi. Það gerist hjá fáum en getur valdið dái.', b: 'Ro 419', r: ['artheili'] } },
    ],
  },
  bilun: {
    sena: 'Hringrasin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Blóðkornin renna frjáls', x: 'Þau eru mjúk og festast ekki við æðavegginn.', b: 'Ro 419; 340' },
    sjuk: { h: 'Mörg springa í einu', x: 'Ný sníkjudýr losna á um tveggja sólarhringa fresti og fara í næstu blóðkorn. Þá kemur hitakast.', b: 'Ro 419' },
  },
  framvinda: {
    sena: 'Hringrasin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Ekkert sníkjudýr í blóðinu', x: 'Rauðu blóðkornin flytja súrefni.', b: '340' },
      { n: 'Bitið', h: 'Úr flugu í lifur á hálftíma', x: 'Sníkjudýrin hverfa fljótt úr blóðinu og fara inn í lifrarfrumur.', b: 'RD 698; Ro 419' },
      { n: 'Lifrin', h: 'Þúsundir verða til', x: 'Lifrarfruman springur eftir 10–14 daga. P. vivax og P. ovale geta legið í dvala í lifrinni og vaknað síðar.', b: 'RD 697–699' },
      { n: 'Blóðið', h: 'Blóðkorn springa', x: 'Sníkjudýrið étur blóðrauðann og skiptir sér. Hver bylgja veldur hita, hrolli og blóðleysi.', b: 'Ro 419; RD 698' },
      { n: 'Alvarleg', h: 'Sýkt blóðkorn stífla smáæðar', x: 'Sníkjudýrið setur límprótein á yfirborð kornsins. Þá berst minna blóð til heilans.', b: 'Ro 419', r: ['artheili'] },
    ],
    smatt: 'Myndin sýnir P. falciparum, sem veldur flestum dauðsföllum. Tímasetning hitakasta er sjaldan svona regluleg í raun.',
  },
  einkenni: [
    { id: 'hiti', n: 'Hiti og hrollur', p: [0.25, 6.4, 0.85], x: 'Hiti eftir ferð á malaríusvæði þarf skoðun samdægurs.', kedja: ['Ónæmiskerfið hækkar hitann.', 'Leifar af sprungnum blóðkornum dreifast.', 'Sníkjudýr losna mörg í einu.'], b: 'Ro 419; RD 697' },
    { id: 'verkir', n: 'Höfuðverkur og beinverkir', p: [0.82, -4.5, 0.2], x: 'Líkist flensu í byrjun.', kedja: ['Bólguboðefni berast um allan líkamann.', 'Ónæmiskerfið bregst við sníkjudýrinu.'], b: 'RD 697' },
    { id: 'blodleysi', n: 'Þreyta og fölvi', p: [2.35, -0.6, 0.35], x: 'Merki um blóðleysi.', kedja: ['Minna súrefni berst um líkamann.', 'Rauðum blóðkornum fækkar.', 'Þau springa eða eyðast í milta.'], b: 'Ro 419' },
    { id: 'gula', n: 'Gula', p: [0.27, 6.72, 0.85], x: 'Sést stundum í augum.', kedja: ['Gallrauði safnast fyrir.', 'Hann verður til úr blóðrauða.', 'Mörg blóðkorn springa í einu.'], b: 'Ro 419' },
    { id: 'krampar', n: 'Krampar og dá', p: [0.4, 7.2, 0.4], x: 'Lífshættulegt og algengast hjá ungum börnum.', kedja: ['Heilinn fær of lítið blóð.', 'Smáæðar stíflast.', 'Sýkt blóðkorn loða við æðavegginn.'], b: 'Ro 419', r: ['artheili'] },
  ],
  maeling: {
    h: 'Hvernig finnst hún?', x: 'Einkennin ein duga ekki. Það þarf að finna sníkjudýrið í blóðinu.', b: 'Ro 419', r: ['mal_lancet'],
    lidir: [
      { id: 'dropi', n: 'Blóðdropi í smásjá', heil: 'Jöfn rauð blóðkorn.', x: 'Litað sníkjudýr sést inni í blóðkornum. Útlitið sýnir líka tegundina.', b: 'Ro 419', s: 0.75 },
      { id: 'hb', n: 'Blóðrauði', heil: 'Rauð blóðkorn lifa í um 120 daga.', x: 'Hann lækkar þegar blóðkornin springa.', b: '340; Ro 419', s: 0.75 },
      { id: 'milta', n: 'Stærð milta', heil: 'Finnst yfirleitt ekki við þreifingu.', x: 'Það stækkar þegar átfrumum fjölgar.', b: 'Ro 419', s: 1 },
    ],
  },
  kedja: ['Fluga ber sníkjudýr í blóðið', 'Það fjölgar sér í lifrinni', 'Rauð blóðkorn sýkjast og springa', 'Sýkt blóðkorn stífla smáæðar'],
  lyf: [{ id: 'artemeter', skref: 'Rauðkornið', hlekkur: 2 }, { id: 'doxycyklin', skref: 'Netkornið', hlekkur: 2 }],
  inngrip: [
    { id: 'net', n: 'Flugnanet', hlekkur: 0, an: 1, med: 5, h: 'Flugan kemst ekki að húðinni', x: 'Með skordýraeitri í netinu fækkaði malaríuköstum um næstum helming og dauðsföllum barna um 17%.', r: ['mal_net'] },
    { id: 'boluefni', n: 'Bóluefni', hlekkur: 0, an: 2, med: 6, h: 'Mótefni bíða í blóðinu', x: 'Þau setjast á sníkjudýrið áður en það kemst í lifrina. Bóluefnið R21 fækkaði köstum barna um 75% fyrsta árið.', r: ['mal_bol'] },
  ],
  spurn: [
    { q: 'Hvers vegna kemur hitinn í köstum?', o: ['Mörg blóðkorn springa á sama tíma', 'Flugan stingur aftur', 'Miltað skreppur saman', 'Lifrin hættir að starfa á nóttunni'], x: 'Ný sníkjudýr losna í bylgjum, oft á um 48 stunda fresti.', b: 'Ro 419' },
    { q: 'Hvert fer sníkjudýrið fyrst eftir bitið?', o: ['Í lifrarfrumur', 'Í heilann', 'Í rauð blóðkorn', 'Í húðfrumur'], x: 'Þar fjölgar það sér áður en það ræðst á blóðkornin.', b: 'Ro 419' },
    { q: 'Hvers vegna getur P. vivax valdið kasti löngu eftir ferðalag?', o: ['Það liggur í dvala í lifur', 'Það lifir í húðinni', 'Mótefni vekja það', 'Það sest að í beinum'], x: 'Dvalarformið getur vaknað mánuðum eða árum síðar.', b: 'RD 699' },
    { q: 'Hvernig stíflar P. falciparum smáæðar?', o: ['Sýkt blóðkorn límast við vegginn', 'Það býr til fitu', 'Það kælir blóðið', 'Það drepur blóðflögur'], x: 'Límprótein frá sníkjudýrinu bindast æðaþelinu.', b: 'Ro 419' },
  ],
  visb: ['Hún kom heim úr ferðalagi fyrir hálfum mánuði.', 'Hitinn fellur og rýkur svo upp aftur.', 'Miltað er stækkað.', 'Í blóðdropa sjást litlir hringir inni í rauðum blóðkornum.'],
}
