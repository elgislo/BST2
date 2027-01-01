import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur } from '../gogn'

const LYF = '#ff8f6a'

export const bedakvilin: Lyfjagogn = {
  id: 'bedakvilin', n: 'Bedakvilín', efni: 'Bedakvilín', serheiti: ['Sirturo'], flokkur: 'syking', lina: 'Berklar sem eru ónæmir fyrir lyfjum', litur: LYF,
  systur: [['Delamaníð', 'Sýklóserín', 'Terisídón', 'Pretómaníð'], 'RD 673', ['terizcs', 'pretorev']],
  ferd: [
    { ...munnur('Töflur', 'Bedakvilín er gefið með öðrum berklalyfjum, aldrei eitt og sér.'), b: '462; RD 673' },
    hjarta(),
    { id: 'lungu', n: 'Lungu', h: 'Berklabakteríurnar', x: 'Berklabakterían sest oftast að í lungunum. Lyfið verkar bæði á bakteríur sem eru næmar og ónæmar fyrir eldri lyfjum.', r: ['bdqfund'], vegur: 'lungu', merki: 'Lungun', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Bakteríurnar fá ekki orku', an: { h: 'Bakterían þarf ATP', x: 'Eins og allar frumur þarf berklabakterían ATP sem orku. Ensímið ATP-syntasi býr það til. Hringur í ensíminu snýst þegar róteindir fara gegnum himnuna.', r: ['bdqbygg'] }, med: { h: 'Hringurinn stöðvast', x: 'Bedakvilín leggst utan á hringinn og hylur staðina þar sem róteindirnar fara í gegn. Þá snýst hann ekki og ekkert ATP verður til. Lyfið hittir ensím berklabaktería, ekki okkar.', r: ['bdqbygg', 'bdqfund'] } },
    { id: 'medferd', n: 'Meðferðin', p: [0.75, 3.9, 0.4], hl: 80, lif: ['lungu'], m: 'Styttri meðferð', an: { h: 'Löng og erfið meðferð', x: 'Berklar sem rífampisín vinnur ekki á voru meðhöndlaðir í 9 til 20 mánuði með mörgum lyfjum.', r: ['bdqpract'] }, med: { h: 'Hálft ár með fjórum lyfjum', x: 'Í rannsókn var bedakvilín gefið með pretómaníði, línezólíði og moxífloxacíni í 24 vikur. Hjá 11 af 100 fór illa, til dæmis dauði, bakslag eða að meðferð var hætt. Á eldri meðferð voru það 48 af 100.', r: ['bdqpract'] } },
  ],
  auka: [
    { id: 'alvarlegt', n: 'Alvarleg aukaverkun', p: [0.25, 3.8, 0.6], tala: '19 af 100', hopur: 'Fólk á fjögurra lyfja meðferðinni með bedakvilíni. Á eldri meðferð voru það 59 af 100.', rh: ['bdqpract'], h: 'Færri en á eldri meðferð', x: 'Eldri lyfin við ónæmum berklum valda mörgum aukaverkunum.', r: ['bdqpract'] },
    { id: 'daudi', n: 'Dauðsföll', p: [-0.95, 3.9, 0.4], alv: true, tala: '10 á móti 2', hopur: '160 manns með fjölónæma berkla. 10 dóu á bedakvilíni og 2 á lyfleysu.', rh: ['bdqc208'], h: 'Fleiri dóu í fyrstu rannsókninni', x: 'Ekkert mynstur fannst sem benti til að lyfið hefði valdið dauðsföllunum. Samt læknuðust fleiri á lyfinu: 58 af 100 á móti 32 af 100.', r: ['bdqc208'] },
  ],
  spurn: [
    { q: 'Á hvað verkar bedakvilín?', o: ['ATP-syntasa berklabakteríunnar', 'Frumuvegg bakteríunnar', 'Ríbósóm bakteríunnar', 'DNA-gýrasa'], x: 'Hringur ensímsins hættir að snúast.', r: ['bdqbygg'] },
    { q: 'Hvers vegna er það gefið með öðrum lyfjum?', o: ['Til að draga úr líkum á ónæmi', 'Það virkar ekki eitt', 'Til að minnka aukaverkanir', 'Til að það frásogist'], x: 'Berklalyf eru alltaf gefin saman.', b: 'RD 673' },
    { q: 'Hvað styttist meðferðin í, með bedakvilíni og þremur öðrum lyfjum?', o: ['24 vikur', '2 vikur', '5 ár', 'Hún styttist ekki'], x: 'Eldri meðferð tók 9 til 20 mánuði.', r: ['bdqpract'] },
  ],
}
