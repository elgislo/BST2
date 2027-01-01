import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta } from '../gogn'

const LYF = '#ffb3c7'

export const pentamidin: Lyfjagogn = {
  id: 'pentamidin', n: 'Pentamídín', efni: 'Pentamídín', flokkur: 'syking', lina: 'Pneumocystis og svefnsýki', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Í æð eða sem úði', x: 'Lyfið frásogast illa úr þörmum, svo það er gefið í æð. Til að fyrirbyggja lungnabólgu er því andað að sér sem úða.', b: 'GG 1434, 1435', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það fer hratt úr blóðinu inn í vefi.'), b: '367; GG 1434' },
    { id: 'lifur', n: 'Líffæri', h: 'Safnast í líffæri', x: 'Mest safnast í lifur, nýru, nýrnahettur og milta. Lyfið losnar þaðan á vikum eða mánuðum. Það kemst ekki inn í heilann.', b: 'GG 1434', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur', 'nyru', 'milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [0.75, 3.9, 0.4], hl: 80, lif: ['lungu'], m: 'Ver gegn lungnabólgu', an: { h: 'Pneumocystis-lungnabólga', x: 'Sveppurinn Pneumocystis jirovecii veldur lífshættulegri lungnabólgu hjá fólki með veikt ónæmiskerfi, til dæmis með alnæmi.', b: 'GG 1435; RD 708' }, med: { h: 'Til vara', x: 'Önnur lyf eru notuð fyrst. Pentamídín er gefið í æð þeim sem þola þau ekki. Sem úði ver það lungun en ekki aðra staði í líkamanum.', b: 'GG 1435; RD 708' } },
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Drepur sníkjudýrin í blóðinu', an: { h: 'Afrísk svefnsýki', x: 'Trypanosoma brucei gambiense berst með biti tsetse-flugu. Fyrst er sníkjudýrið í blóði og eitlum en fer síðar í heilann.', b: 'GG 1421, 1434' }, med: { h: 'Sníkjudýrið safnar lyfinu', x: 'Sníkjudýrið dregur lyfið inn í sig með eigin flutningspróteinum og safnar því upp. Ekki er vitað nákvæmlega hvað drepur það. Lyfið kemst inn um adenósínflytjanda og um himnugöngin AQP2. Vanti AQP2 verður sníkjudýrið ónæmt bæði fyrir pentamídíni og melarsópróli.', b: 'GG 1434', r: ['pentaqp'] } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Kemst ekki í heilann', an: { h: 'Seinna stigið', x: 'Þegar sníkjudýrið kemst í heilann ruglast svefninn og fólk sljóvgast.', b: 'GG 1421, 1422' }, med: { h: 'Gagnast aðeins á fyrra stigi', x: 'Lyfið er með hleðslu og kemst ekki yfir í heilann. Því verkar það ekki þegar sjúkdómurinn er kominn þangað.', b: 'GG 1434' } },
  ],
  auka: [
    { id: 'sykur', n: 'Of lágur blóðsykur', p: [0.2, 2.2, 0.8], alv: true, tala: 'Getur komið hvenær sem er', h: 'Lyfið var hannað til að lækka sykur', x: 'Í upphafi var leitað að efnum í þessum flokki sem lækkuðu blóðsykur. Blóðsykurinn getur fallið lífshættulega, jafnvel eftir vikur á lyfinu. Síðar getur sykursýki komið.', b: 'GG 1434, 1435' },
    { id: 'thrystingur', n: 'Blóðþrýstingur fellur', p: HJ, alv: true, tala: 'Við gjöf í æð', h: 'Ef gefið hratt', x: 'Blóðþrýstingur fellur, hjartað slær hraðar og höfuðverkur kemur. Hægari gjöf dregur úr því.', b: 'GG 1435' },
    { id: 'nyru', n: 'Nýrun', p: [0.55, 2.35, 0.1], alv: true, tala: 'Um 25 af 100', h: 'Nýrun skaðast', x: 'Um fjórðungur fær merki um skerta nýrnastarfsemi. Þá er hættan á lágum blóðsykri meiri.', b: 'GG 1435' },
    { id: 'almennt', n: 'Aukaverkanir almennt', p: HOFUD, tala: 'Um 50 af 100', h: 'Eitrað lyf', x: 'Um helmingur fær einhverja aukaverkun. Úðinn veldur fáum aukaverkunum.', b: 'GG 1435' },
  ],
  spurn: [
    { q: 'Hvers vegna gagnast pentamídín ekki þegar svefnsýkin er komin í heilann?', o: ['Það kemst ekki yfir í heilann', 'Sníkjudýrið breytir sér', 'Lifrin brýtur það niður', 'Það verkar aðeins í lungum'], x: 'Lyfið er með hleðslu og fer ekki yfir.', b: 'GG 1434' },
    { q: 'Hvaða aukaverkun tengist upphaflegum tilgangi lyfjaflokksins?', o: ['Of lágur blóðsykur', 'Hárlos', 'Hósti', 'Eyrnasuð'], x: 'Leitað var að efnum sem lækka blóðsykur.', b: 'GG 1434, 1435' },
    { q: 'Hvers vegna er pentamídín gefið sem úði?', o: ['Til að fyrirbyggja lungnabólgu með færri aukaverkunum', 'Til að það komist í heilann', 'Það er ódýrara', 'Það frásogast betur úr nefi'], x: 'Lítið fer út í líkamann.', b: 'GG 1434, 1435' },
  ],
}
