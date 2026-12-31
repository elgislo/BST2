import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#e0c8ff'

export const grisofulvin: Lyfjagogn = {
  id: 'grisofulvin', n: 'Grísófúlvín', efni: 'Grísófúlvín', flokkur: 'syking', lina: 'Sveppasýking í hársverði', litur: LYF,
  ferd: [
    { ...munnur('Töflur eða mixtúra', 'Fitumikil máltíð getur aukið frásogið. Það er misjafnt hve mikið fer inn.'), b: '462; GG 1585' },
    { id: 'tharmar', n: 'Þarmar', h: 'Misjafnt frásog', x: 'Lyfið leysist illa upp, svo það er malað í örfínt duft til að meira frásogist.', b: 'GG 1585', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(), b: '367' },
    { id: 'hud', n: 'Húð og hár', h: 'Sest í keratín', x: 'Lyfið sest í frumur sem búa til keratín og verður fast í því. Það finnst í hornlagi húðarinnar 4 til 8 tímum eftir töflu.', b: 'GG 1585', vegur: 'hud', merki: 'Húð og hár', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'har', n: 'Hársvörður', p: [0, 7.9, 0], hl: -90, sv: 'har', m: 'Nýtt hár vex án svepps', an: { h: 'Sveppur í hári og húð', x: 'Sveppir sem lifa á keratíni sýkja húð, hár og neglur. Sýking í hársverði er algengust hjá börnum.', b: 'GG 1585' }, med: { h: 'Sveppurinn getur ekki skipt sér', x: 'Lyfið binst prótínum í örpíplum sveppsins og truflar frumuskiptinguna. Nýtt hár og ný húð með lyfinu standast sveppinn. Sýkta keratínið vex út og dettur af, svo meðferðin tekur vikur til mánaða.', b: 'GG 1585' } },
    { id: 'born', n: 'Börn', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Svipað og terbínafín', an: { h: 'Tvær tegundir sveppa', x: 'Í 25 rannsóknum á 4.449 börnum var borið saman hvaða lyf losaði þau við sveppinn.', r: ['grisekoch'] }, med: { h: 'Fer eftir sveppnum', x: 'Gegn Trichophyton læknuðust álíka mörg á grísófúlvíni og terbínafíni. Gegn Microsporum læknuðust fleiri á grísófúlvíni, 51 af 100 á móti 35 af 100.', r: ['grisekoch'] } },
  ],
  auka: [
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, tala: 'Allt að 15 af 100', h: 'Höfuðverkur', x: 'Höfuðverkurinn getur verið slæmur en hverfur oft þótt meðferð haldi áfram. Lyfið eykur líka áhrif áfengis.', b: 'GG 1585' },
    { id: 'hud', n: 'Ljósnæmi og útbrot', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Getur komið', h: 'Útbrot og viðkvæmni fyrir sól', x: 'Ýmis útbrot hafa sést, og húðin getur orðið viðkvæm fyrir sólarljósi.', b: 'GG 1585' },
    { id: 'lifur', n: 'Önnur lyf', p: [-0.6, 2.7, 0.75], tala: 'Milliverkun', h: 'Örvar ensím í lifrinni', x: 'Lyfið hraðar niðurbroti warfaríns og getur dregið úr virkni getnaðarvarnapillu.', b: 'GG 1586' },
  ],
  spurn: [
    { q: 'Hvernig verkar grísófúlvín á sveppinn?', o: ['Truflar örpíplur svo hann getur ekki skipt sér', 'Leysir upp himnu hans', 'Hemur glúkan-smíði', 'Stöðvar ríbósóm'], x: 'Frumuskiptingin truflast.', b: 'GG 1585' },
    { q: 'Hvers vegna tekur meðferðin langan tíma?', o: ['Sýkta keratínið þarf að vaxa út', 'Lyfið frásogast hægt', 'Sveppurinn er ónæmur', 'Nýrun skila því hratt'], x: 'Nýtt hár og ný húð með lyfinu standast sveppinn.', b: 'GG 1585' },
    { q: 'Gegn hvaða svepp reyndist grísófúlvín betra en terbínafín?', o: ['Microsporum', 'Trichophyton', 'Candida', 'Aspergillus'], x: '51 af 100 á móti 35 af 100.', r: ['grisekoch'] },
  ],
}
