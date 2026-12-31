import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA } from '../gogn'

const LYF = '#c6e88a'

export const dietylkarbamasin: Lyfjagogn = {
  id: 'dietylkarbamasin', n: 'Díetýlkarbamasín', efni: 'Díetýlkarbamasín (DEC)', flokkur: 'syking', lina: 'Ormar í sogæðum', litur: LYF,
  ferd: [
    { ...munnur('Töflur eða í salti', 'Lyfið er bragð- og lyktarlaust. Því hefur það líka verið sett í matarsalt til að ná til heilla svæða.'), b: '462; GG 1453, 1454' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer hratt inn', x: 'Lyfið frásogast hratt og nær hámarki í blóði eftir eina til tvær klukkustundir.', b: 'GG 1453', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(), b: '367' },
    { id: 'nyru', n: 'Nýru', h: 'Súrt þvag flýtir fyrir', x: 'Yfir helmingur fer óbreyttur út með súru þvagi. Sé þvagið basískt fer minna út, meira verður eftir í blóði og bæði áhrif og aukaverkanir aukast.', b: 'GG 1453', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], m: 'Lirfurnar hverfa úr blóðinu', an: { h: 'Lirfur í blóðinu', x: 'Ormurinn lifir í sogæðunum og sendir lirfur út í blóðið. Moskítóflugur taka þær upp og bera á milli fólks.', b: 'GG 1453; RD 712' }, med: { h: 'Ónæmiskerfið nær þeim', x: 'Lirfurnar hverfa hratt úr blóðinu. Lyfið virðist breyta þeim svo ónæmiskerfið ræðst á þær, því í tilraunaglasi drepur það þær varla.', b: 'GG 1453; RD 713' } },
    { id: 'sogaed', n: 'Fótleggur', p: [0.85, -2.6, 0.5], hl: 90, sv: 'blettur', d: 8, m: 'Nýjar skemmdir koma síður', an: { h: 'Fílaveiki', x: 'Fullorðnir ormar í sogæðum skemma þær. Vökvi safnast í vefinn og fótleggir geta bólgnað mikið.', b: 'GG 1453; RD 712' }, med: { h: 'Gamlar skemmdir hverfa ekki', x: 'Lyfið drepur suma fullorðna orma. Það lagar oftast ekki skemmdir sem orðnar eru, en snemma gefið getur það varið sogæðarnar.', b: 'GG 1453' } },
    { id: 'thrjuf', n: 'Þrjú lyf saman', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: '96 af 100 lausir við lirfur', an: { h: 'Gefið heilum þorpum', x: 'Í Papúa Nýju-Gíneu fengu 182 fullorðnir með lirfur í blóði ýmist tvö eða þrjú lyf.', r: ['decida'] }, med: { h: 'Með ívermektíni og albendazóli', x: 'Ein gjöf af þremur lyfjum hélt blóðinu lausu við lirfur hjá 96 af 100 í þrjú ár. Ein gjöf af tveimur lyfjum náði 83 af 100.', r: ['decida'] } },
  ],
  auka: [
    { id: 'magi', n: 'Lystarleysi og ógleði', p: KVID, tala: 'Gengur yfir á fáum dögum', h: 'Bein áhrif lyfsins', x: 'Lystarleysi, ógleði og höfuðverkur hverfa oftast á nokkrum dögum.', b: 'GG 1454' },
    { id: 'daudir', n: 'Viðbrögð við dauðum lirfum', p: [2.1, 0.2, 0.5], kort: 'hud', alv: true, tala: 'Fer eftir fjölda orma', h: 'Kláði, útbrot og hiti', x: 'Ónæmiskerfið bregst við efnum úr dauðum lirfum. Viðbrögðin eru verst hjá fólki með mikið af Onchocerca volvulus, og augun geta skaðast. Því er lyfið ekki gefið þar sem sá ormur er.', b: 'GG 1454' },
    { id: 'heili', n: 'Heilinn', p: HOFUD, alv: true, tala: 'Sjaldgæft', h: 'Við mikið af Loa loa', x: 'Deyi margar Loa loa-lirfur í einu getur heilinn bólgnað og fólk misst meðvitund.', b: 'GG 1454' },
    { id: 'thrir', n: 'Meðalslæmar aukaverkanir', p: HJ, tala: '27 af 100 á þremur lyfjum', hopur: '182 fullorðnir, á móti 5 af 100 á tveimur', rh: ['decida'], h: 'Fleiri á þremur lyfjum', x: 'Engin alvarleg aukaverkun kom fram.', r: ['decida'] },
  ],
  spurn: [
    { q: 'Hvers vegna hverfa lirfurnar úr blóðinu?', o: ['Lyfið gerir þær auðveldari bráð fyrir ónæmiskerfið', 'Lyfið leysir þær upp í blóðinu', 'Nýrun sía þær út', 'Þær flytja sig í lifrina'], x: 'Í tilraunaglasi drepur lyfið þær varla.', b: 'GG 1453; RD 713' },
    { q: 'Hvað gerist ef þvagið er basískt?', o: ['Meira lyf helst í blóðinu', 'Lyfið verður óvirkt', 'Lyfið fer hraðar út', 'Ekkert breytist'], x: 'Bæði áhrif og aukaverkanir aukast.', b: 'GG 1453' },
    { q: 'Hvers vegna er lyfið ekki gefið þar sem Onchocerca volvulus er algengur?', o: ['Viðbrögð við dauðum lirfum geta skaðað augun', 'Ormurinn er ónæmur', 'Það skemmir lifrina', 'Það eyðir ívermektíni'], x: 'Þar er ívermektín notað.', b: 'GG 1454' },
  ],
}
