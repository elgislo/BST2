import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#a8e07a'

export const flusytosin: Lyfjagogn = {
  id: 'flusytosin', n: 'Flúsýtósín', efni: 'Flúsýtósín', flokkur: 'syking', lina: 'Heilahimnubólga af völdum sveppa', litur: LYF,
  ferd: [
    { ...munnur('Töflur', 'Flúsýtósín er nær alltaf gefið með amfóterisíni. Eitt og sér verður sveppurinn fljótt ónæmur.'), b: '462; GG 1575, 1576' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyfið frásogast hratt og vel og binst lítið prótínum í blóðinu.', b: 'GG 1575', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það dreifist um allan líkamsvökvann.'), b: '367; GG 1575' },
    { id: 'heili', n: 'Heili', h: 'Kemst vel í mænuvökvann', x: 'Í mænuvökvanum verður 65 til 90% af magninu í blóðinu. Þess vegna nýtist það við heilahimnubólgu.', b: 'GG 1575', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila því óbreyttu', x: 'Um 80% fara óbreytt út með þvaginu. Magnið í blóði helmingast á 3 til 6 tímum, en á allt að 200 tímum ef nýrun bila.', b: 'GG 1575', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heilahimnur', p: [0, 7.6, 0.4], hl: 90, lif: ['heili'], m: 'Sveppurinn hverfur hraðar úr mænuvökva', an: { h: 'Cryptococcus í heilahimnum', x: 'Sveppurinn Cryptococcus veldur heilahimnubólgu, oftast hjá fólki með langt gengið HIV.', r: ['flucday'] }, med: { h: 'Sveppurinn býr til eitrið sjálfur', x: 'Sveppurinn breytir flúsýtósíni í flúoróúrasíl, sem stöðvar DNA-smíði hans. Frumur okkar hafa ekki ensímið sem gerir þessa breytingu og sleppa því.', b: 'GG 1575' } },
    { id: 'medferd', n: 'Meðferðin', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Fleiri lifðu', an: { h: 'Amfóterisín eitt', x: 'Í rannsókn á 299 manns með HIV og þessa heilahimnubólgu dóu 44 á 70 dögum af þeim sem fengu amfóterisín eitt.', r: ['flucday'] }, med: { h: 'Með flúsýtósíni', x: 'Af þeim sem fengu líka flúsýtósín dóu 30. Sveppurinn hvarf líka hraðar úr mænuvökvanum.', r: ['flucday'] } },
  ],
  auka: [
    { id: 'mergur', n: 'Beinmergur', p: [0.85, -2.6, 0.5], kort: 'mergur', alv: true, tala: 'Algengara með HIV eða nýrnabilun', h: 'Færri hvít blóðkorn og blóðflögur', x: 'Lyfið getur bælt beinmerginn. Hættan eykst ef nýrun skila því illa, til dæmis vegna amfóterisíns, og magnið í blóði verður of mikið.', b: 'GG 1576', r: ['flucday'] },
    { id: 'kvidur', n: 'Niðurgangur', p: KVID, tala: 'Getur komið', h: 'Ógleði, uppköst og bólga í ristli', x: 'Bakteríur í þörmunum geta breytt lyfinu í flúoróúrasíl, sem skaðar slímhúðina.', b: 'GG 1576' },
    { id: 'lifur', n: 'Lifrargildi', p: [-0.6, 2.7, 0.75], tala: '5 af 100', h: 'Lifrarensím hækka', x: 'Það gengur til baka þegar lyfinu er hætt.', b: 'GG 1576' },
  ],
  spurn: [
    { q: 'Hvers vegna skaðar flúsýtósín sveppinn en síður okkur?', o: ['Aðeins sveppurinn breytir því í flúoróúrasíl', 'Það kemst ekki inn í frumur okkar', 'Lifrin brýtur það niður', 'Það binst ergósteróli'], x: 'Frumur okkar vantar ensímið.', b: 'GG 1575' },
    { q: 'Hvers vegna er það gefið með amfóterisíni?', o: ['Sveppurinn verður fljótt ónæmur fyrir því einu', 'Til að vernda nýrun', 'Til að það frásogist', 'Það er ódýrara'], x: 'Ónæmi er algeng ástæða þess að meðferð bregst.', b: 'GG 1575' },
    { q: 'Hvað gerðist þegar flúsýtósíni var bætt við amfóterisín?', o: ['Færri dóu', 'Fleiri dóu', 'Enginn munur', 'Rannsókninni var hætt'], x: '30 á móti 44 dóu á 70 dögum.', r: ['flucday'] },
  ],
}
