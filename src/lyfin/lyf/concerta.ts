import { ENNI, HOFUD, MAGI, MUNN } from '../aukaverkanir'
import { adhd, AEAN, athygli, DOP, FERJA, gedrof, HJAN, HJARTALANGT, JON, LYST, LYSTARLEYSI, svefn, THURR } from '../efni/adhd'
import type { Lyfjagogn } from '../gerd'
import { HJ, munnur, hjarta, SMA, THVAG } from '../gogn'

const FANGAR = '200 karlar á aldrinum 16 til 25 ára í fangelsi, í 8 vikur. Þeir tóku aðeins um helming skammtanna.'

export const concerta: Lyfjagogn = {
  id: 'concerta', n: 'Concerta', efni: 'Metýlfenídat', serheiti: ['Ritalin'], flokkur: 'heili', lina: 'ADHD', litur: '#ff6a78',
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti. Lyfið er enn í töflunni.'),
    { id: 'magi', n: 'Magi', h: 'Húðin leysist upp', x: 'Um 22% af lyfinu eru í húð töflunnar og losna fyrst. Lítið af því brotnar niður í maganum. Fyrsti toppur í blóði kemur eftir um klukkustund.', r: ['childress'], vegur: 'magi', fra: 'tafla', til: 'virkt', hlut: 0.22, lif: ['magi'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Taflan dælir lyfinu út', x: 'Vatn dregst inn í töfluna og þrýstir hinum 78% smám saman út. Lyfið er fituleysanlegt og smýgur gegnum þarmavegginn út í blóðið. Tóm skelin fer út með hægðum.', b: '64', r: ['childress'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin tekur sinn toll', x: 'Blóð frá þörmum fer fyrst um portæð til lifrar. Ensímið CES1 breytir mestu af lyfinu í ritalínsýru, sem er óvirk. Í rannsókn komust aðeins um 23% af virka hlutanum, d-metýlfenídati, áfram.', b: '396', r: ['childress', 'arvidsson'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.77, lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Gegnum blóð-heila-þröskuldinn', x: 'Háræðar heilans eru svo þéttar að mörg efni komast ekki í gegn. Fituleysanleg efni sleppa þó auðveldlega yfir og metýlfenídat er eitt þeirra. Nú kemst það að taugamótunum.', b: '245', r: ['childress'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Um 60 til 80% af skammtinum skila sér sem ritalínsýra, mest í þvagi. Innan við 1% fer óbreytt. Helmingunartími lyfsins er um 3,5 tímar hjá fullorðnum.', r: ['childress'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Taugamótin', g: 'vefur', sena: 'Mot', horn: { fra: [1.5, 2.4, 15], a: [0.2, 0.55, 0] }, ked: 'dop', h: 'Dópamínið staldrar lengur við', x: 'Lyfið býr ekki til ný boð. Það magnar þau sem taugafrumurnar senda hvort sem er.', r: ['volkow'], an: ['Venjuleg endurupptaka', 'Dópamín tekur þátt í tilfinningum, ánægju og stjórn vöðva. Endurupptakan ræður hve lengi hvert boð varir.', '234, 235'], endurtaka: true, lykill: [[DOP, 'Dópamín'], [FERJA, 'Ferja'], ['#ff4a5a', 'Lyfið', { medLyfi: true }]] },
    { t: 'Ferjan', g: 'vefur', sena: 'Ferjan', horn: { fra: [1.6, 0.4, 13], a: [0.6, -0.5, 0] }, h: 'Tappi í ferjunni', x: 'Metýlfenídat er virka efnið í Concerta. Það sest í miðju dópamínferjunnar. Lyfið lokar líka noradrenalínferjunni.', r: ['volkow', 'hannestad'], an: ['Dópamínferjan', 'Próteinið situr í himnu símahnúðsins. Það flytur dópamín inn með hjálp natríumjóna.', undefined, ['wang13']], lykill: [[DOP, 'Dópamín'], [JON, 'Jónir']], smatt: 'Raunveruleg bygging, skorin í tvennt.' },
    { t: 'Heilinn', g: 'heili' }, { t: 'Áhrifin', g: 'ahrif' },
    { t: 'Dagurinn', g: 'timi', h: 'Einn dagur með Concerta', hluti: 'Dagslina', timi: { eining: 'klukka', bil: [
      { fra: 0, x: 'Taflan er gleypt klukkan 8. Áhrifin byrja eftir 1 til 2 tíma.', r: ['swanson'], lysa: [{ id: 'heili', texti: 'Lyfið er að frásogast', hlid: 120 }] },
      { fra: 1, x: 'Einkenni ADHD minnka að meðaltali meira en með lyfleysu. Púls hækkar um 5,7 slög og efri mörk blóðþrýstings um 2,0 mmHg hjá fullorðnum.', r: ['cortese', 'mick'], lysa: [{ id: 'heili', texti: 'Betri athygli', hlid: 120 }, { id: 'hjarta', texti: 'Púls um 6 slögum hraðari', hlid: 120 }, { id: 'magi', texti: 'Minni matarlyst', hlid: 120 }] },
      { fra: 12.5, x: 'Áhrifin endast í 10 til 12 tíma. Svefnvandi er þekkt aukaverkun, þess vegna er lyfið tekið að morgni.', r: ['swanson', 'faraone'], lysa: [{ id: 'heili', texti: 'Áhrifin dvína', hlid: 120 }] },
    ] }, smatt: [['Lystarleysi og kviðverkir eru algengari en með lyfleysu hjá börnum.', ['holmskov']]] },
  ],
  brautir: adhd(true),
  kedjur: {
    dop: [['Boð kemur niður símann.', 'Dópamín losnar og sest á viðtaka.', 'Ferjur sækja dópamínið aftur.', 'Boðið stöðvast.'], ['Boð kemur og dópamín losnar eins og áður.', 'Ferjurnar eru lokaðar, svo dópamínið safnast fyrir.', 'Það sest oftar á viðtakana.', 'Næsta taugafruma fær sterkara boð.']],
  },
  ahrif: [
    athygli(['arnsten', 'cortese']), svefn,
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Um 6 slögum hraðari', an: HJAN, med: { h: 'Hjartað slær aðeins hraðar', x: 'Lyfið virkar ekki bara í heilanum. Meira noradrenalín er talið örva beta1-viðtaka hjartans. Púls hækkar að meðaltali um 5,7 slög á mínútu hjá fullorðnum.', r: ['garcia', 'mick'] } },
    { id: 'aedar', n: 'Æðar', p: [-0.45, 3.2, 0.2], hl: -90, sv: 'aedar', d: 11, m: 'Þrýstingur hækkar lítillega', an: AEAN, med: { h: 'Æðarnar þrengjast lítillega', x: 'Noradrenalín í blóði er talið draga æðarnar saman. Efri mörk blóðþrýstings hækka um 2,0 mmHg að meðaltali hjá fullorðnum.', r: ['garcia', 'mick'] } },
    { id: 'lyst', n: 'Matarlyst', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Minni matarlyst', an: LYST, med: { h: 'Matur freistar minna', x: 'Lyfið virðist breyta því hvernig umbunarkerfi heilans bregst við mat. Áhrifin byrja því í höfðinu en ekki maganum. Kviðverkir eru líka algengari en með lyfleysu hjá börnum.', r: ['vedrenne', 'holmskov'] } },
  ],
  auka: [
    { id: 'lyst', n: 'Minni matarlyst', p: MAGI, ley: 19, lyf: 35, hopur: FANGAR, rh: ['asherson'], ...LYSTARLEYSI('Metýlfenídat') },
    { id: 'munnur', n: 'Munnþurrkur', p: MUNN, ley: 10, lyf: 20, hopur: FANGAR, rh: ['asherson'], ...THURR('Metýlfenídat') },
    { id: 'sviti', n: 'Sviti', p: ENNI, ley: 8, lyf: 20, hopur: FANGAR, rh: ['asherson'], h: 'Svitakirtlar hlýða bara semjuhlutanum', x: 'Flest líffæri fá boð frá bæði semjuhluta og utansemjuhluta. Svitakirtlar fá þau aðeins frá semjuhlutanum. Lyf sem ýta undir hann geta því aukið svita.', b: '271, 272' },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 10, lyf: 18, hopur: FANGAR, rh: ['asherson'], h: 'Höfuðverkur er líka algengur án lyfs', x: 'Tíu af hverjum 100 fengu höfuðverk þótt þeir tækju gervilyf. Munurinn á hópunum sýnir hvað lyfið bætir við. Rannsóknin svarar ekki af hverju verkurinn kemur.', r: ['asherson'] },
    { id: 'svefn', n: 'Svefnvandi', kort: 'svefn' },
    gedrof(1, 'metýlfenídati'), HJARTALANGT,
  ],
  spurn: [
    { q: 'Hvernig virkar Concerta á taugamótin?', o: ['Það lokar ferjum sem taka upp dópamín og noradrenalín', 'Það örvar dópamínviðtaka beint', 'Það brýtur niður dópamín', 'Það lokar kalsíumgöngum'], x: 'Boðefnið er þá lengur í taugamótabilinu.', r: ['volkow', 'hannestad'] },
    { q: 'Hvaða áhrif hefur metýlfenídat á hjarta og æðar að meðaltali?', o: ['Púls og blóðþrýstingur hækka lítillega', 'Púlsinn lækkar mikið', 'Engin mælanleg', 'Blóðþrýstingur hrynur'], x: 'Meðaltalið í rannsóknum á fullorðnum var 5,7 slög og 2,0 mmHg.', r: ['mick'] },
    { q: 'Hvað er algeng aukaverkun metýlfenídats?', o: ['Minni matarlyst', 'Hárlos', 'Magablæðing', 'Hósti'], x: 'Lystarleysi, kviðverkir og svefnvandi sjást oftar en með lyfleysu.', r: ['holmskov', 'faraone'] },
    { q: 'Hvað drífur lyfið út úr Concerta-töflu?', o: ['Vatn sem dregst inn og þrýstir á', 'Hitinn í maganum', 'Rafboð frá þörmum', 'Bakteríur í ristli'], x: 'Þetta er osmósudæla. Um 22% lyfsins eru í húð töflunnar og losna strax.', r: ['schapperer', 'keraliya'] },
    { q: 'Hvað verður um mest af metýlfenídati í fyrstu ferð um lifrina?', o: ['Ensímið CES1 breytir því í óvirka ritalínsýru', 'Það er geymt sem glýkógen', 'Það breytist í dópamín', 'Það fer óbreytt út með galli'], x: 'Blóð frá þörmum fer um portæð til lifrar á undan öllum öðrum líffærum.', b: '396', r: ['childress', 'arvidsson'] },
    { q: 'Af hverju kemst metýlfenídat yfir blóð-heila-þröskuldinn?', o: ['Það er fituleysanlegt', 'Það er stórt prótein', 'Það opnar göt á æðarnar', 'Það fer með mænuvökva'], x: 'Fituleysanleg efni sleppa auðveldlega gegnum þéttar háræðar heilans.', b: '245', r: ['childress'] },
    { q: 'Af hverju getur lyf við ADHD hraðað hjartslætti?', o: ['Noradrenalín örvar beta1-viðtaka hjartans', 'Lyfið lokar kransæðum', 'Hjartað fær meira insúlín', 'Dópamín breytist í asetýlkólín'], x: 'Lyfið fer um allan líkamann, ekki bara til heilans.', b: '272', r: ['garcia'] },
    { q: 'Hvaða braut tengist einbeitingu mest?', o: ['Dópamínbraut úr miðheila til framheilabarkar', 'Hreyfibraut niður mænu', 'Sjónbraut til hnakkablaðs', 'Verkjabraut til stúku'], x: 'Hóflegt magn dópamíns og noradrenalíns í framheila styrkir athyglina.', r: ['engert', 'arnsten'] },
  ],
}
