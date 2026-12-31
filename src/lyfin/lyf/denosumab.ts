import { KVID, LAERI } from '../aukaverkanir'
import { hjarta } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#7fd0ff'
const HAETT = '1.001 kona sem hætti á lyfinu eftir minnst tvo skammta.'

export const denosumab: Lyfjagogn = {
  id: 'denosumab', n: 'Denósúmab', efni: 'Denósúmab', serheiti: ['Prolia', 'Xgeva'], flokkur: 'gigt', lina: 'Beinþynning', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er mótefni úr mönnum, stórt prótein sem maginn myndi melta. Það er því gefið með sprautu.', b: 'RD 70, 477', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mótefnið síast hægt úr húðinni í blóðið.'),
    { id: 'bein', n: 'Beinin', h: 'Grípur boðefnið RANKL', x: 'Beinmyndunarfrumur senda frá sér RANKL. Mótefnið grípur það áður en það nær til forvera beinætna.', b: 'GG 1299; RD 471, 477', vegur: 'laeri', merki: 'Bein', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nidur', n: 'Niðurbrot', h: 'Nýrun skipta ekki máli', x: 'Mótefnið fer ekki út um nýrun. Hjá fólki með skerta nýrnastarfsemi var jafn mikið af því í blóði og hjá öðrum.', r: ['dennyru'], vegur: 'frumur', merki: 'Blóðrás', fra: 'virkt', til: 'ovirkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Beinið', g: 'vefur', sena: 'Beinid', horn: { fra: [1, 1, 14], a: [0.45, 0, 0] }, h: 'Færri beinætur verða til', x: 'RANKL nær ekki að setjast á viðtakann RANK. Forverarnir þroskast þá ekki í beinætur og þær sem fyrir eru starfa síður. Minna er brotið niður og beinþéttnin eykst.', b: 'GG 1299; RD 472, 477', an: ['Tvö boð ráða ferðinni', 'Beinmyndunarfrumur senda frá sér RANKL, sem lætur forvera þroskast í beinætur. Þær senda líka OPG, sem grípur RANKL og stöðvar það. Hlutfallið milli þeirra ræður hve mikið er brotið niður.', 'RD 472; GG 1170; Gu 959'], lykill: [['#e6d3aa', 'Bein'], ['#e86a72', 'Beinæta'], ['#7ac8d8', 'Beinmyndunarfruma'], ['#ffffff', 'Kalk']], smatt: 'Myndin er fengin að láni frá alendrónati og sýnir ekki denósúmab. Hún sýnir almennt hvernig beini er skipt út og að minna sé brotið niður. Mótefnið og RANKL sjást ekki á henni.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hryggur', n: 'Hryggur', p: [0.02, 1.6, -0.3], hl: -90, sv: 'blettur', d: 10, m: 'Færri liðir falla saman', an: { h: 'Um 3 af 100 fengu brot með einkennum', x: 'Þetta voru konur með beinþynningu á lyfleysu í þrjú ár.', r: ['denhta'] }, med: { h: 'Innan við 1 af 100', x: 'Á röntgenmyndum voru samföll um tveimur þriðju færri en á lyfleysu.', b: 'GG 1299', r: ['denfree', 'denhta'] } },
    { id: 'mjodm', n: 'Mjöðm', p: [0.95, -0.4, 0], hl: 90, sv: 'blettur', d: 9, m: 'Færri mjaðmabrot', an: { h: '1,2 af 100 brotnuðu', x: 'Á lyfleysu í þrjú ár.', r: ['denhta'] }, med: { h: '0,7 af 100', x: 'Um 40% færri mjaðmabrot en á lyfleysu.', b: 'GG 1299', r: ['denfree', 'denhta'] } },
    { id: 'eftir', n: 'Þegar lyfinu er hætt', p: [-0.72, 0.5, 0.25], hl: -90, sv: 'blettur', d: 10, m: 'Áhrifin hverfa hratt', an: { h: 'Ekkert situr eftir í beininu', x: 'Ólíkt alendrónati sest mótefnið ekki í beinið. Þegar það er horfið úr blóðinu fær RANKL að verka aftur.', b: 'RD 475, 477' }, med: { h: 'Beinið tapar ávinningnum á einu ári', x: 'Þremur mánuðum eftir að skammtur féll niður jókst niðurbrotið. Eftir hálft ár var það meira en áður en meðferð hófst, og eftir ár var beinþéttnin orðin eins og í upphafi.', r: ['denhaett'] } },
    { id: 'kalk', n: 'Kalsíum í blóði', p: [0.5, 3.2, 0.6], hl: 90, sv: 'aedar', d: 9, m: 'Minna losnar úr beinum', an: { h: 'Beinið er kalkbanki', x: 'Líkaminn sækir kalsíum í beinin þegar það vantar í blóðið.', b: '122; Gu 957' }, med: { h: 'Bankinn lokast að hluta', x: 'Þegar beinæturnar losa minna getur kalsíum í blóði lækkað.', b: 'RD 477', r: ['dennyru'] } },
  ],
  auka: [
    { id: 'kalklagt', n: 'Of lítið kalsíum í blóði', p: [0.5, 3.2, 0.6], tala: '15 af 100', hopur: '55 manns með misgóða nýrnastarfsemi, eftir einn skammt. Enginn sem fékk nóg af kalsíum og D-vítamíni fékk það. Fjórir af fimm sem fóru lægst voru með langt gengna nýrnabilun.', rh: ['dennyru'], h: 'Beinin losa minna kalsíum', x: 'Blóðið fær venjulega kalsíum úr beinunum. Þegar það lokast getur kalsíum fallið, mest hjá þeim sem hafa lítinn forða eða veik nýru.', b: 'RD 477', r: ['dennyru'] },
    { id: 'sykingar', n: 'Sýkingar', p: [0.1, 2.9, 0.5], tala: 'Tíðni ekki gefin upp', h: 'Í öndunarvegi, eyrum og húð', x: 'Þar á meðal er netjubólga, sýking í húð og undirhúð.', b: 'RD 477' },
    { id: 'kvid', n: 'Breyttar hægðir', p: KVID, tala: 'Tíðni ekki gefin upp', h: 'Niðurgangur eða hægðatregða', x: 'Hvort tveggja er nefnt meðal aukaverkana.', b: 'RD 477' },
    { id: 'verkir', n: 'Verkir í útlimum', p: LAERI, tala: '15 af 100', hopur: '55 manns með misgóða nýrnastarfsemi, eftir einn skammt.', rh: ['dennyru'], h: 'Verkir í handleggjum eða fótleggjum', x: 'Þeir voru meðal algengustu aukaverkana í rannsókninni.', r: ['dennyru'] },
    { id: 'kjalki', n: 'Beindrep í kjálka', p: [0.05, 5.85, 0.7], alv: true, tala: 'Sjaldgæft', h: 'Bein sem grær ekki', x: 'Sama hætta og af öflugum bisfosfónötum. Beinið í kjálkanum er lengi að endurnýjast þegar beinæturnar eru bældar.', b: 'RD 476, 477' },
    { id: 'samfoll', n: 'Mörg samföll eftir að lyfinu er hætt', p: [0.02, 1.6, -0.3], alv: true, tala: '3,4 af 100', hopur: HAETT + ' Hjá konum sem hættu á lyfleysu var það 2,2 af 100.', rh: ['denhaett'], h: 'Fleiri en einn liður í einu', x: 'Brotin urðu jafn tíð og hjá konum sem höfðu aldrei fengið lyfið. En oftar féllu margir liðir saman í einu, sérstaklega hjá þeim sem höfðu brotnað áður.', r: ['denhaett'] },
  ],
  spurn: [
    { q: 'Hvað grípur denósúmab?', o: ['RANKL', 'Viðtakann RANK', 'Kalsíum á beininu', 'FPP-synþasa'], x: 'Mótefnið grípur boðefnið svo það nær ekki að setjast á RANK.', b: 'GG 1299; RD 477' },
    { q: 'Hvaða efni líkamans verkar eins og denósúmab?', o: ['OPG', 'Kalkkirtlahormón', 'Kalsítríól', 'Estrógen'], x: 'OPG grípur RANKL á sama hátt og stöðvar myndun beinætna.', b: 'GG 1170, 1299' },
    { q: 'Af hverju hverfa áhrifin hraðar en af alendrónati þegar lyfinu er hætt?', o: ['Mótefnið sest ekki í beinið', 'Nýrun skila því hraðar', 'Lifrin brýtur það niður', 'Beinæturnar verða ónæmar'], x: 'Alendrónat situr í beininu árum saman. Mótefnið hverfur úr blóðinu og þá fær RANKL að verka aftur.', b: 'RD 476, 477', r: ['denhaett'] },
    { q: 'Hvers vegna getur kalsíum í blóði lækkað?', o: ['Beinin losa minna kalsíum', 'Nýrun skila meira kalsíum', 'Þarmarnir hætta að taka það upp', 'Mótefnið bindur kalsíum'], x: 'Beinin eru kalkbanki líkamans og lyfið lokar honum að hluta.', b: 'RD 477', r: ['dennyru'] },
  ],
}
