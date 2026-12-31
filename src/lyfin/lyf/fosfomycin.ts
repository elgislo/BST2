import { KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#7fd8ff'

export const fosfomycin: Lyfjagogn = {
  id: 'fosfomycin', n: 'Fosfómýcín', efni: 'Fosfómýcín', flokkur: 'syking', lina: 'Blöðrubólga', litur: LYF,
  ferd: [
    { ...munnur('Einn skammtur', 'Við blöðrubólgu hjá konum er oft aðeins gefinn einn skammtur.'), r: ['fosnitro'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Um fjórðungur fer inn', x: 'Aðeins um 28% af lyfinu frásogast úr þörmunum.', b: 'GG 1934', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Lyfið binst nær ekkert prótínum í blóðinu.'), b: '367; GG 1934' },
    { id: 'nyru', n: 'Þvagið', h: 'Safnast í þvaginu', x: 'Um 82% fara óbreytt út með þvaginu og magnið í blóði helmingast á um tveimur tímum. Þess vegna verður mikið af lyfinu í þvagblöðrunni.', b: 'GG 1934', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'thvag', n: 'Þvagblaðra', p: [0, -0.45, 0.6], hl: 80, lif: ['thvagbladra'], d: 8, m: 'Bakteríur geta ekki byggt vegg', an: { h: 'Bakteríur í þvagblöðrunni', x: 'Í rannsókn á 513 konum með blöðrubólgu losnuðu 58 af 100 alveg við einkennin innan mánaðar eftir einn skammt af fosfómýcíni. Eftir fimm daga af nítrófúrantóíni voru það 70 af 100.', r: ['fosnitro'] }, med: { h: 'Eitt ensím er gert óvirkt', x: 'Fosfómýcín gerir ensímið MurA óvirkt. Án þess getur bakterían ekki smíðað frumuvegginn. Lyfið virkar á margar gram-jákvæðar og gram-neikvæðar bakteríur.', b: 'RD 666, 669' } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði', p: MAGI, tala: '2 af 100', hopur: '247 konur sem fengu einn skammt við blöðrubólgu. Með nítrófúrantóíni voru það 3 af 100.', rh: ['fosnitro'], h: 'Fáar aukaverkanir', x: 'Aukaverkanir voru fáar og flestar í meltingarvegi.', r: ['fosnitro'] },
    { id: 'kvidur', n: 'Niðurgangur', p: KVID, tala: '2 af 100', hopur: '247 konur sem fengu einn skammt við blöðrubólgu. Með nítrófúrantóíni voru það 1 af 100.', rh: ['fosnitro'], h: 'Lausar hægðir', x: 'Niðurgangur var meðal algengustu aukaverkananna.', r: ['fosnitro'] },
  ],
  spurn: [
    { q: 'Hvað gerir fosfómýcín í bakteríunni?', o: ['Gerir ensímið MurA óvirkt', 'Leysir upp ytri himnuna', 'Stöðvar ríbósóm', 'Skemmir DNA'], x: 'Bakterían getur þá ekki smíðað frumuvegginn.', b: 'RD 666' },
    { q: 'Hvers vegna nýtist lyfið við blöðrubólgu?', o: ['Mikið af því fer óbreytt í þvagið', 'Það safnast í lifrinni', 'Það frásogast allt', 'Það binst prótínum í blóði'], x: 'Um 82% fara óbreytt í þvagið.', b: 'GG 1934' },
    { q: 'Hvort lyfið læknaði fleiri konur í rannsókninni?', o: ['Nítrófúrantóín í fimm daga', 'Fosfómýcín í einum skammti', 'Enginn munur', 'Hvorugt virkaði'], x: '70 af 100 á móti 58 af 100.', r: ['fosnitro'] },
  ],
}
