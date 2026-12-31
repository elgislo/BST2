import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'

const LYF = '#b8e07a'

export const karbimazol: Lyfjagogn = {
  id: 'karbimazol', n: 'Karbímazól', efni: 'Karbímazól', serheiti: ['Neo-Mercazole'], flokkur: 'hormon', lina: 'Ofvirkur skjaldkirtill', litur: LYF,
  systur: [['Própýlþíóúrasíl', 'Tíamazól'], 'RD 453; GG 1147'],
  ferd: [
    { ...munnur('Tafla sem er kyngt', 'Karbímazól gerir ekkert sjálft. Líkaminn breytir því í metímazól, virka efnið.'), b: 'GG 1148' },
    { id: 'tharmar', n: 'Þarmar', h: 'Verður að metímazóli', x: 'Strax eftir frásog breytist karbímazól í metímazól.', b: 'GG 1148, 1149', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Metímazól binst nær ekkert próteinum í blóðinu.'), b: '367; GG 1148' },
    { id: 'skjaldkirtill', n: 'Skjaldkirtill', h: 'Safnast í kirtlinum', x: 'Skjaldkirtillinn safnar lyfinu í sig. Þar á það að verka.', b: 'GG 1148, 1149', vegur: 'kok', merki: 'Skjaldkirtill', fra: 'virkt', til: 'virkt', lif: ['skjaldkirtill'] },
    { id: 'nyru', n: 'Út aftur', h: 'Með þvagi', x: 'Magnið í blóði helmingast á 4 til 6 tímum, en ein tafla getur hamlað kirtlinum í sólarhring. Lyfið fer líka yfir fylgju og í brjóstamjólk.', b: 'GG 1148, 1149', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Joðið kemst ekki á', x: 'Metímazól sest við hem í peroxíðasa skjaldkirtilsins. Ensímið getur þá ekki virkjað joð og fest það á týrósín. Kirtillinn hættir að búa til nýtt T3 og T4.', b: 'GG 1132, 1148', r: ['karbbygg'], an: ['Ensímið festir joð á prótein', 'Í skjaldkirtlinum virkjar peroxíðasi joð og festir það á týrósín í stóru próteini. Úr því verða T3 og T4 til.', 'GG 1132'], smatt: [['Ensímið á myndinni er ekki peroxíðasi skjaldkirtilsins. Enginn hefur kortlagt hann með lyfinu, svo hér er laktóperoxíðasi úr kú, náskylt ensím, með metímazóli.', ['karbbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'karbimazol', teg: 'ensim', skali: 0.9, y: 0, litir: ['#d6b87f', '#7a5a2f', '#f0e0c0'], n: ['Laktóperoxíðasi, skylt ensím', [-1.4, 1.8, 0.4], -60], inn: ['#c8a0ff', 'Joðíð'], ut: ['#ffd24a', 'Joð á týrósín'], lyf: ['Metímazól', 40], fra: [-3, -1.3, 1.4], til: [3, -1.2, 1.4] },
  ahrif: [
    { id: 'kirtill', n: 'Skjaldkirtill', p: [0, 5.15, 0.55], hl: 90, lif: ['skjaldkirtill'], d: 8, m: 'Minna hormón eftir nokkrar vikur', an: { h: 'Ofvirkur skjaldkirtill', x: 'Kirtillinn býr til of mikið T3 og T4. Hjartað slær hratt, fólk skelfur, svitnar og léttist.', b: 'RD 452' }, med: { h: 'Birgðirnar klárast fyrst', x: 'Kirtillinn á birgðir af hormóni. Áhrifin koma ekki fram fyrr en þær eru búnar og hormónið í blóðinu fer að lækka.', b: 'GG 1148' } },
    { id: 'hjarta', n: 'Hjartað', p: HJ, hl: -90, lif: ['hjarta'], m: 'Hægari hjartsláttur', med: { h: 'Betablokki fyrstu vikurnar', x: 'Á meðan lyfið er að byrja að verka er oft gefinn betablokki sem róar hraðan hjartslátt og skjálfta.', b: 'RD 212, 453' } },
  ],
  auka: [
    { id: 'utbrot', n: 'Útbrot', p: [0.5, 4.2, 0.6], tala: 'Algengast', h: 'Kláði og útbrot', x: 'Algengasta aukaverkunin. Hún hverfur oft af sjálfu sér.', b: 'GG 1149' },
    { id: 'kyrningar', n: 'Hvít blóðkorn', p: [-0.3, 3.4, 0.6], tala: 'Um 0,1%', h: 'Kyrningaleysi', x: 'Sjaldgæft en alvarlegt. Kyrningum fækkar hratt, oftast á fyrstu vikum eða mánuðum. Hálsbólga eða hiti geta verið fyrstu merkin. Það gengur til baka þegar lyfinu er hætt.', b: 'GG 1149; RD 742' },
    { id: 'ogledi', n: 'Höfuð og liðir', p: HOFUD, tala: 'Sjaldnar', h: 'Liðverkir, höfuðverkur, ógleði', x: 'Líka geta komið náladofi, hárlos og breyttur húðlitur.', b: 'GG 1149; RD 453' },
  ],
  spurn: [
    { q: 'Hvað gerir líkaminn við karbímazól?', o: ['Breytir því í metímazól', 'Skilar því strax út', 'Breytir því í T4', 'Geymir það í fitu'], x: 'Metímazól er virka efnið.', b: 'GG 1148' },
    { q: 'Hvers vegna líða vikur þar til lyfið verkar?', o: ['Kirtillinn á birgðir af hormóni', 'Lyfið frásogast hægt', 'Lyfið þarf að safnast í lifur', 'Ónæmiskerfið þarf að venjast því'], x: 'Hormónið sem þegar er til fer út í blóðið þar til það klárast.', b: 'GG 1148' },
    { q: 'Hver er alvarlegasta aukaverkun lyfsins?', o: ['Kyrningaleysi', 'Útbrot', 'Hárlos', 'Ógleði'], x: 'Hún er sjaldgæf og gengur til baka þegar lyfinu er hætt.', b: 'GG 1149' },
  ],
}
