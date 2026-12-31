import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#7ad07a'

export const kvitamin: Lyfjagogn = {
  id: 'kvitamin', n: 'K-vítamín', efni: 'Fýtómenadíón (K1-vítamín)', serheiti: ['Konakion'], flokkur: 'hjarta', lina: 'Blæðingar og K-vítamínskortur', litur: LYF,
  ferd: [
    { ...munnur('Tafla eða sprauta', 'K1-vítamín er fituleysanlegt. Nýfædd börn fá það í sprautu í vöðva.'), b: 'GG 873' },
    { id: 'tharmar', n: 'Smáþarmar', h: 'Gall þarf til', x: 'Vítamínið sogast aðeins upp með hjálp gallsölta. Ef gallið kemst ekki í þarmana, til dæmis við gallteppu, nær líkaminn ekki vítamíninu úr fæðunni.', b: 'GG 873, 874', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Vítamínið berst með fitukornum til lifrarinnar.'),
    { id: 'lifur', n: 'Lifur', h: 'Hér er það notað', x: 'Vítamínið safnast í lifrinni, þar sem storkuþættirnir eru búnir til. Líkaminn geymir lítið af því, og það brotnar hratt niður.', b: 'GG 873', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Endurvinnslan', g: 'mark', h: 'VKOR gerir vítamínið nothæft aftur', x: 'Ensím í lifrinni notar virkt K-vítamín til að setja karboxýlhóp á storkuþætti II, VII, IX og X. Þá verður vítamínið að epoxíði. VKOR breytir epoxíðinu aftur í virkt vítamín, svo sama sameindin nýtist aftur og aftur. Warfarín stíflar VKOR.', b: 'GG 861; RD 322', r: ['vkorbygg'], an: ['Án karboxýlhópa virka þættirnir ekki', 'Storkuþættir án karboxýlhópa ná ekki að bindast kalsíum og festast á blóðflögur. Blóðið storknar þá illa.', 'GG 861, 873'], smatt: [['Raunveruleg bygging VKOR úr mönnum með K1-vítamínepoxíði, notaða forminu sem VKOR tekur við.', ['vkorbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'kvitamin', teg: 'kyrr', skali: 0.86, y: -0.1, himna: 1.7, litir: ['#9ad08a', '#3a6a2e', '#d8f0cc'], n: ['VKOR', [0.9, 1.7, 0.4], 50], inn: ['#8a94a8', 'Notað K-vítamín'], lyf: ['K1-vítamínepoxíð', -120], uti: 'Inni í frymisneti', inni: 'Umfrymi lifrarfrumu' },
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.7, 2.7, 0.7], hl: -90, lif: ['lifur'], d: 8, m: 'Storkuþættir virka', an: { h: 'Of lítið K-vítamín', x: 'Lifrin býr til storkuþætti sem virka ekki. Blóðið storknar illa og fólki blæðir auðveldlega.', b: 'GG 873' }, med: { h: 'Blóðið storknar aftur', x: 'Vítamínið leiðréttir blæðingarhneigð sem stafar af skorti.', b: 'GG 873' } },
    { id: 'barn', n: 'Nýfædd börn', p: [0, 4.2, 0.8], hl: 90, lif: [], d: 8, m: 'Kemur í veg fyrir blæðingu', an: { h: 'Nýfædd börn hafa lítið K-vítamín', x: 'Brjóstamjólk inniheldur lítið af vítamíninu og þarmabakteríurnar sem búa það til eru ekki komnar. Storkuþættirnir eru því lágir fyrstu dagana.', b: 'GG 873' }, med: { h: 'Blæðingin stöðvast á um 6 tímum', x: 'Vítamínið hækkar storkuþættina upp í eðlilegt gildi fyrir nýbura. Þess vegna fá nýfædd börn sprautu við fæðingu.', b: 'GG 873' } },
    { id: 'warfarin', n: 'Á warfaríni', p: [0.4, 2.2, 0.8], hl: 90, lif: ['lifur'], d: 8, m: 'Vinnur á móti warfaríni', med: { h: 'Önnur leið framhjá stíflunni', x: 'Annað ensím, DT-diaphorase, getur líka gert vítamínið virkt. Warfarín hemur það lítið. Nóg K-vítamín getur því snúið við áhrifum warfaríns.', b: 'GG 861, 872' } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Í æð', p: [1.15, 3.5, 0.3], alv: true, tala: 'Sjaldgæft', h: 'Alvarleg ofnæmislík viðbrögð', x: 'Sum lyfjaform hafa valdið alvarlegum viðbrögðum þegar þau voru gefin í æð. Þess vegna er oftar gefið í vöðva, undir húð eða í töflu.', b: 'GG 873' },
    { id: 'lifur', n: 'Lifrarbilun', p: [-0.7, 2.7, 0.7], tala: 'Ef lifrin er skemmd', h: 'Hjálpar lítið', x: 'Skemmd lifur getur ekki búið til storkuþættina þó að nóg sé af vítamíninu.', b: 'GG 874' },
  ],
  spurn: [
    { q: 'Hvað gerir VKOR?', o: ['Breytir notuðu K-vítamíni aftur í virkt', 'Brýtur niður storkuþætti', 'Býr til gall', 'Flytur K-vítamín í blóðinu'], x: 'Þannig nýtist sama vítamínið aftur og aftur.', b: 'GG 861' },
    { q: 'Hvers vegna fá nýfædd börn K-vítamín?', o: ['Þau hafa lítið af því og storkuþættir eru lágir', 'Til að styrkja beinin', 'Til að bæta sjónina', 'Til að verja gegn sýkingum'], x: 'Brjóstamjólk hefur lítið K-vítamín.', b: 'GG 873' },
    { q: 'Hvað þarf til að K-vítamín sogist úr þörmunum?', o: ['Gallsölt', 'Magasýru', 'Insúlín', 'C-vítamín'], x: 'Vítamínið er fituleysanlegt.', b: 'GG 874' },
  ],
}
