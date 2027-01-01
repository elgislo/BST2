import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffb0d0'

export const merkaptopurin: Lyfjagogn = {
  id: 'merkaptopurin', n: 'Merkaptópúrín', efni: 'Merkaptópúrín', flokkur: 'krabbi', lina: 'Bráðahvítblæði', litur: LYF,
  systur: [['Tíóguanín'], 'RD 724; GG 1702'],
  ferd: [
    { ...munnur('Töflur', 'Lyfið er tekið inn sem töflur.'), b: '462; GG 1702' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast illa', x: 'Aðeins 10 til 50 af hundraði frásogast. Matur dregur úr því.', b: 'GG 1702', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Xanþínoxíðasi brýtur það niður', x: 'Ensímið xanþínoxíðasi brýtur stóran hluta niður strax í lifrinni. Allópúrínól hemur þetta ensím, svo þá verður miklu meira af lyfinu í blóðinu.', b: 'GG 1702', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { ...hjarta(' Annað ensím, TPMT, brýtur það líka niður. Sumir erfa lítið af TPMT og fá þá miklu meiri eitrun.'), b: '367; GG 1702' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'puri', n: 'Púrín', p: [0.15, 2.2, 0.5], hl: 100, lif: [], m: 'Fruman getur ekki smíðað púrín', an: { h: 'Púrín í DNA', x: 'Fruman smíðar púrín, adenín og gúanín, til að búa til nýtt DNA.', b: 'GG 1702' }, med: { h: 'Falskt púrín', x: 'Fruman breytir lyfinu í falskt núkleótíð. Það hindrar fyrsta skrefið í púrínsmíði. Hluti fer inn í DNA og veldur brotum og rangri pörun.', b: 'GG 1702' } },
    { id: 'mergur', n: 'Beinmergur', p: [0.85, -2.6, 0.5], hl: -90, lif: ['beinmergur'], m: 'Viðhaldsmeðferð við hvítblæði', an: { h: 'Bráðahvítblæði í eitilfrumum', x: 'Lyfið er einkum notað við hvítblæði.', b: 'RD 724' }, med: { h: 'Með metótrexati', x: 'Metótrexat hindrar fyrri skref í púrínsmíði. Þá safnast efni sem merkaptópúrín þarf til að virkjast. Saman verka lyfin betur en hvort í sínu lagi.', b: 'GG 1702' } },
  ],
  auka: [
    { id: 'blod', n: 'Mergbæling', p: [0.25, 3.8, 0.6], alv: true, tala: 'Helsta aukaverkunin', h: 'Kemur hægt', x: 'Blóðfrumum fækkar hægar en með metótrexati. Það getur tekið nokkrar vikur að koma fram. Hjá þeim sem hafa lítið TPMT getur bælingin orðið alvarleg og langvinn. Hjá kínverskum börnum spáði afbrigði í geninu NUDT15 betur fyrir um bælinguna. Börn með afbrigðið voru um fjórfalt líklegri til að fá fá hvít blóðkorn.', b: 'GG 1702', r: ['mpnudt'] },
    { id: 'lifur', n: 'Gula', p: [-0.6, 2.7, 0.75], alv: true, tala: 'Allt að þriðjungur fullorðinna', h: 'Gallstasi', x: 'Gall getur stíflast í lifrinni og húðin gulnað. Það lagast oftast þegar lyfinu er hætt.', b: 'GG 1702' },
    { id: 'magi', n: 'Ógleði', p: KVID, tala: 'Um 25 af 100 fullorðnum', h: 'Lystarleysi og ógleði', x: 'Börn fá þetta sjaldnar en fullorðnir.', b: 'GG 1702' },
    { id: 'syking', n: 'Sýkingar', p: [0.15, 2.2, 0.5], alv: true, tala: 'Kemur fyrir', h: 'Ónæmiskerfið veikist', x: 'Sýkingar sem heilbrigt ónæmiskerfi heldur í skefjum geta blossað upp, til dæmis sveppasýkingar og lifrarbólga B.', b: 'GG 1702' },
  ],
  spurn: [
    { q: 'Hvers vegna verður meira af merkaptópúríni í blóðinu ef allópúrínól er gefið með?', o: ['Allópúrínól hemur xanþínoxíðasa sem brýtur það niður', 'Allópúrínól eykur frásog', 'Allópúrínól hindrar útskilnað í nýrum', 'Allópúrínól virkjar lyfið'], x: 'Niðurbrotsleiðin lokast.', b: 'GG 1702' },
    { q: 'Hvaða erfðabreytileiki eykur eitrun merkaptópúríns?', o: ['Lítið TPMT', 'Lítið CYP2D6', 'Mikið HGPRT', 'Lítið G6PD'], x: 'TPMT brýtur lyfið niður.', b: 'GG 1702' },
  ],
}
