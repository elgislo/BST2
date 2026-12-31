import { ENNI, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const LYF = '#e0a050', HALS: [number, number, number] = [0.05, 6.45, 0.55]

export const botulin: Lyfjagogn = {
  id: 'botulin', n: 'Bótúlíneitur', efni: 'Bótúlíneitur A', serheiti: ['Botox', 'Dysport'], flokkur: 'heili', lina: 'Vöðvaspennutruflun og mígreni', litur: LYF,
  ferd: [
    { id: 'vodvi', n: 'Vöðvi', h: 'Sprautað beint í vöðvann', x: 'Eitrið er prótein úr bakteríunni Clostridium botulinum, sterkasta eitur sem þekkist. Örlitlu magni er sprautað í vöðvann eða húðina sem á að róa.', b: 'RD 191; GG 266', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'taugaendi', n: 'Taugaendi', h: 'Fer inn í taugaendann', x: 'Annar hluti eitursins sest á prótein á taugaendum sem losa asetýlkólín. Taugaendinn tekur eitrið inn. Hinn hlutinn er ensím sem klippir prótein sem blöðrurnar þurfa til að losa boðefnið.', b: 'RD 191; GG 186; Me 216', r: ['levbygg24'], vegur: 'frumur', merki: 'Taugaendi', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'endist', n: 'Endist', h: 'Vikur upp í 3 til 4 mánuði', x: 'Taugaendinn getur ekki lagað skemmdina. Áhrifin hverfa þegar taugin hefur myndað nýja anga að vöðvanum.', b: 'GG 266', vegur: 'frumur', merki: 'Vöðvi', fra: 'virkt', til: 'ovirkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Eitrið grípur SV2A', x: 'Bindihluti eitursins sest á stóra lykkju á SV2A, próteini í blöðrunum sem geyma boðefni. Lykkjan snýr út þegar blaðra hefur opnast við himnuna. Sykrur á lykkjunni halda líka í eitrið. Taugaendinn tekur það svo inn.', r: ['levbygg24'], b: 'RD 191', an: ['Blöðrur losa asetýlkólín', 'Taugaboð lætur blöðrur í taugaendanum renna saman við himnuna. Asetýlkólínið fer út og vöðvinn dregst saman. Til þess þarf prótein sem halda blöðrunni að himnunni.', 'GG 184, 186'], smatt: [['Raunveruleg bygging SV2A úr mönnum með bindihluta bótúlíneiturs A2. Hinn hlutinn, ensímið, er ekki sýndur.', ['levbygg24']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'botulin', teg: 'kyrr', mot: LYF, skali: 0.6, x: 0, y: -0.4, himna: 1.5, litir: ['#8fb0d0', '#34506e', '#cfe0f0'], n: ['SV2A', [1.2, -0.6, 0.4], 60], inn: ['#ffe27a', 'Asetýlkólín'], lyf: ['Bótúlíneitur', -120], uti: 'Utan taugaenda', inni: 'Inni í taugaenda' },
  ahrif: [
    { id: 'hals', n: 'Hálsinn', p: HALS, hl: 90, lif: [], d: 8, m: 'Hálsvöðvarnir slaka á', an: { h: 'Vöðvaspennutruflun í hálsi', x: 'Vöðvar dragast saman án þess að fólk ráði við það, svo höfuðið snýst eða hallast.', b: 'GG 266' }, med: { h: 'Um fimmtungi betra', x: 'Í átta rannsóknum á 1.010 manns var ástandið um 19% betra fjórum vikum eftir eina meðferð en á lyfleysu. Verkurinn minnkaði líka.', r: ['botdyst'] } },
    { id: 'sviti', n: 'Sviti', p: [1.0, 4.85, 0.2], hl: -90, lif: [], m: 'Minni sviti', med: { h: 'Kirtlarnir fá ekki boð', x: 'Svitakirtlar fá boð um asetýlkólín. Eitrið er notað við miklum svita í lófum og holhöndum.', b: 'GG 266; Me 216' } },
    { id: 'migreni', n: 'Mígreni', p: ENNI, hl: -90, lif: [], m: 'Við langvinnu mígreni', med: { h: 'Minna CGRP', x: 'Talið er að eitrið hindri líka að taugar losi CGRP og önnur taugapeptíð. Það er gefið til að fækka köstum.', b: 'RD 226; Me 216' } },
  ],
  auka: [
    { id: 'kynging', n: 'Kynging', p: MUNN, tala: '9%', h: 'Erfitt að kyngja', x: 'Kyngingarörðugleikar voru ein algengasta aukaverkunin þegar sprautað var í hálsinn.', r: ['botdyst'] },
    { id: 'thrott', n: 'Þróttleysi', p: [0.6, 5.6, 0.4], tala: '10%', h: 'Máttleysi og þreyta', x: 'Fleiri fundu fyrir máttleysi og þreytu en á lyfleysu.', r: ['botdyst'] },
    { id: 'dreif', n: 'Dreifing', p: [0, 5.2, 0.7], tala: 'Sjaldgæft', h: 'Getur lamað öndunina', x: 'Ef eitrið dreifist frá stungustaðnum geta aðrir vöðvar lamast, jafnvel öndunarvöðvar.', b: 'GG 266; RD 226' },
  ],
  spurn: [
    { q: 'Hvað hindrar bótúlíneitur?', o: ['Að taugaendar losi asetýlkólín', 'Að vöðvinn fái kalsíum', 'Asetýlkólínviðtakann', 'Niðurbrot asetýlkólíns'], x: 'Ensím í eitrinu klippir prótein sem blöðrurnar þurfa.', b: 'RD 191' },
    { q: 'Á hvaða prótein sest bindihluti eitursins?', o: ['SV2A', 'Asetýlkólínesterasa', 'Natríumgöng', 'Nikótínviðtaka'], x: 'Það grípur stóra lykkju sem snýr út þegar blaðran hefur opnast.', r: ['levbygg24'] },
    { q: 'Hvers vegna endist meðferðin í mánuði?', o: ['Taugin þarf að mynda nýja anga', 'Eitrið safnast í fitu', 'Nýrun skila því ekki út', 'Lifrin brýtur það hægt niður'], x: 'Skemmdin í taugaendanum lagast ekki.', b: 'GG 266' },
  ],
}
