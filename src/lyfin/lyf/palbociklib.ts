import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffb02e'

export const palbociklib: Lyfjagogn = {
  id: 'palbociklib', n: 'Palbósíklíb', efni: 'Palbósíklíb', serheiti: ['Ibrance'], flokkur: 'krabbi', lina: 'Brjóstakrabbamein með estrógenviðtaka', litur: LYF,
  ferd: [
    munnur('Tekið með hormónalyfi', 'Palbósíklíb er gefið með lyfi sem dregur úr áhrifum estrógens, til dæmis letrózóli.', ['palpaloma']),
    { id: 'lifur', n: 'Lifur', h: 'CYP3A og SULT2A1 brjóta það niður', x: 'Lyf sem auka virkni CYP3A minnka magn palbósíklíbs mikið. Rífampisín minnkaði það um 85% hjá heilbrigðum.', r: ['palspring'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Lyfið þarf að komast inn í frumurnar, því kínasinn er inni í þeim.'),
    { id: 'tharmar', n: 'Út aftur', h: 'Mest með hægðum', x: 'Um 74% fara út með hægðum og um 18% með þvagi, mest sem niðurbrotsefni.', r: ['palsoli'], vegur: 'tharmar', fra: 'virkt', til: 'ovirkt', lif: SMA },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Kínasinn', g: 'mark', h: 'Fruman stöðvast í G1', x: 'Palbósíklíb sest í ATP-vasa CDK4 og CDK6. Þá setja kínasarnir ekki fosfathópa á Rb. Rb heldur áfram í E2F, genin fyrir DNA-eftirmyndun eru þögul og fruman fer ekki úr G1 í S.', b: 'Ro 181, 184', r: ['palbygg', 'palmerg'], an: ['Bremsan losnar', 'Vaxtarboð auka sýklín D, sem virkjar CDK4 og CDK6. Kínasarnir setja fosfat á Rb og það sleppir E2F. Í brjóstakrabbameini er oft of mikið af sýklíni D, svo bremsan er alltaf laus.', 'Ro 182, 184'], smatt: [['Raunveruleg bygging CDK6 úr mönnum með palbósíklíbi. Sýklín D er ekki með í byggingunni.', ['palbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'palbociklib', teg: 'ensim', skali: 0.9, y: 0, litir: ['#9a8ad8', '#3a2e6a', '#d8d0f4'], n: ['CDK6', [-1.3, 1.6, 0.4], -60], inn: ['#ffd24a', 'Rb'], ut: ['#7fe3c0', 'Rb með fosfati'], lyf: ['Palbósíklíb', 40], fra: [-3, -1.3, 1.4], til: [3, -1.2, 1.4] },
  ahrif: [
    { id: 'brjost', n: 'Brjóst', p: [0.55, 4.05, 0.95], hl: 90, sv: 'blettur', d: 8, m: 'Meinið versnar seinna', an: { h: '14,5 mánuðir', x: 'Svo lengi liðu að jafnaði þar til útbreitt mein versnaði hjá konum á letrózóli einu.', r: ['palpaloma', 'palrugo'] }, med: { h: '24,8 mánuðir', x: 'Með palbósíklíbi og letrózóli. Konurnar höfðu ekki fengið lyf við útbreidda meininu áður.', r: ['palpaloma', 'palrugo'] } },
  ],
  auka: [
    { id: 'hvit', n: 'Fáir daufkyrningar', p: [0.95, -2.3, 0.2], ley: 1, lyf: 66, hopur: 'Alvarleg fækkun hjá konum í PALOMA-2, á letrózóli einu eða með palbósíklíbi.', rh: ['palpaloma', 'palgong'], h: 'Mergurinn hvílir sig', x: 'Lyfið stöðvar forvera blóðkorna í G1 en drepur þá ekki. Þegar hlé er gert jafnar mergurinn sig. Sýkingar eru því sjaldgæfari en fjöldinn gefur til kynna.', r: ['palmerg', 'palneut'] },
    { id: 'threyta', n: 'Þreyta og ógleði', p: KVID, tala: '37 af 100', hopur: 'Þreyta hjá konum á palbósíklíbi og letrózóli í PALOMA-2. Ógleði fengu 35 af 100 og liðverki 33 af 100.', rh: ['palgong'], h: 'Algengustu kvartanirnar utan blóðsins', x: 'Tölurnar ná yfir öll stig, líka væg einkenni.', r: ['palgong'] },
    { id: 'lifur', n: 'Önnur lyf', p: [-0.55, 2.7, 0.8], tala: 'Milliverkun', h: 'CYP3A ræður magninu', x: 'Lyf sem hamla CYP3A auka magn palbósíklíbs og lyf sem örva það minnka það. Palbósíklíb hamlar CYP3A líka sjálft, en vægt.', r: ['palspring'] },
  ],
  spurn: [
    { q: 'Hvaða prótein fær ekki fosfathóp þegar palbósíklíb hindrar CDK4 og CDK6?', o: ['Rb', 'E2F', 'Sýklín D', 'Estrógenviðtakinn'], x: 'Rb heldur þá áfram í E2F.', b: 'Ro 184' },
    { q: 'Í hvaða fasa stöðvast fruman?', o: ['G1', 'S', 'G2', 'M'], x: 'Hún fer ekki yfir í S, þar sem DNA er eftirmyndað.', b: 'Ro 181, 184' },
    { q: 'Af hverju valda fáir daufkyrningar sjaldan sýkingum á þessu lyfi?', o: ['Forverarnir stöðvast en deyja ekki', 'Lyfið drepur bakteríur', 'Daufkyrningar hafa ekki CDK6', 'Lyfið eykur mótefni'], x: 'Mergurinn jafnar sig þegar hlé er gert.', r: ['palmerg', 'palneut'] },
  ],
}
