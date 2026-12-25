import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffb05a', 'Hvetur'], ['#6fa8ff', 'Bremsar'], ['#8fe0b0', 'Nituroxíð opnar æðina'], ['#d8303a', 'Blóðflæði']]
export const kynlif: Roskun = {
  id: 'kynlif', n: 'Kynlífsrangstarfsemi', flokkur: 'kynlif', lina: 'Heili, taugar og æðar þurfa að vera samtaka', litur: '#f09a8a', leit: 'raskanir á kynsvörun kynlífsvandi ristruflun risvandi getuleysi brátt sáðlát fullnæging kynlöngun kynhvöt samfarasársauki leggangakrampi vaginismus sexual dysfunction', hjalp: 'lidan', tenglar: [['Síldenafíl', '#/lyf/sildenafil'], ['Þunglyndi', '#/raskanir/thunglyndi'], ['Kvíðaraskanir', '#/raskanir/kvidi']],
  hvar: {
    h: 'Allt frá heila niður í æð', x: 'Vandi í kynlífi er mjög algengur. Hann er röskun þegar hann er viðvarandi og veldur manneskjunni sjálfri vanlíðan. Smelltu á stað.', r: ['rask_kyn_algengi', 'rask_kyn_bretland'],
    stadir: [
      stad('framheili', 'Hvatning og bremsa', { h: 'Vegur aðstæður', x: 'Áhugi og öryggi hvetja. Áhyggjur og álag bremsa. Jafnvægið er ólíkt milli fólks.', r: ['rask_kyn_bremsa'] }, { h: 'Bremsan vinnur', x: 'Sterk innri bremsa tengist vanda í kynlífi í mörgum rannsóknum.', r: ['rask_kyn_bremsa'], vissa: 'liklegt' }),
      stad('maena', 'Viðbrögðin neðst í mænunni', { h: 'Boð frá heila og snertingu mætast', x: 'Seftaugar úr spjaldhluta mænu víkka æðar. Driftaugar stýra sáðláti.', b: 'Gu 978, 979' }, { h: 'Taugar geta skaddast', x: 'Mænuskaði, sykursýki og aðgerðir í grindarholi geta truflað boðin.', r: ['rask_kyn_ris'], vissa: 'stadfest' }),
      stad('botn', 'Æðar og vöðvar', { h: 'Æðar víkka og vöðvar slaka', x: 'Taugar losa nituroxíð sem slakar á sléttum vöðvum í æðaveggnum.', b: 'Gu 979' }, { h: 'Þröngar æðar eða spenntir vöðvar', x: 'Eftir fertugt eru æðar algengasta orsök risvanda. Spenna í grindarbotni getur valdið sársauka.', b: 'Gu 986', r: ['rask_kyn_ham'], vissa: 'stadfest' }),
      stad('hjarta', 'Fyrsta merki um æðavanda', { h: 'Dælir í allar æðar', x: 'Sömu áhættuþættir skemma stórar og litlar æðar.', b: 'Gu 986' }, { h: 'Risvandi getur verið viðvörun', x: 'Hann tengist háþrýstingi, sykursýki, blóðfitu og reykingum.', r: ['rask_kyn_ris'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Vogin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hvatning meiri en bremsa', x: 'Boð fara niður mænuna. Æðin víkkar og blóðið streymir.', b: 'Gu 978, 979' },
    sjuk: { h: 'Kvíðinn ýtir á bremsuna', x: 'Noradrenalín dregur æðina saman þótt ekkert sé að henni sjálfri.', r: ['rask_kyn_ris', 'rask_kyn_bremsa'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Vogin', horn: HORN, lykill: LYKILL, heiti: 'Ólíkar ástæður',
    stig: [
      { n: 'Í jafnvægi', h: 'Löngun, svörun, slökun', x: 'Löngun er mismikil hjá fólki og breytist með aldri og aðstæðum. Það er ekki röskun.', r: ['rask_kyn_bretland'], vissa: 'stadfest' },
      { n: 'Kvíði', h: 'Áhyggjur af frammistöðu', x: 'Ein slæm reynsla vekur ótta við þá næstu. Óttinn sjálfur hindrar svörunina.', r: ['rask_kyn_ris'], vissa: 'stadfest' },
      { n: 'Dauf löngun', h: 'Hvatningin dvínar', x: 'Algengasta röskunin hjá konum, um 7%. Þunglyndi, veikindi og vandi í sambandi vega þungt.', r: ['rask_kyn_algengi', 'rask_kyn_bretland'], vissa: 'stadfest' },
      { n: 'Æðarnar', h: 'Boðin koma en æðin opnast illa', x: 'Skemmt æðaþel losar minna nituroxíð. Risvandi er algengasta röskunin hjá körlum, um 7%.', b: 'Gu 986', r: ['rask_kyn_algengi'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Létt á bremsunni', x: 'Samtal, fræðsla og æfingar. Stundum lyf eða sjúkraþjálfun fyrir grindarbotn.', r: ['rask_kyn_ham', 'rask_kyn_salris'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Um 13% karla og 18% kvenna sem stunduðu kynlíf voru með röskun sem olli mikilli vanlíðan í þýskri könnun.',
  },
  einkenni: [
    { id: 'longun', n: 'Lítil löngun', p: pt('framheili'), x: 'Áhuginn hverfur og manneskjan saknar hans.', kedja: ['Bremsan er sterk eða hvatningin dauf.', 'Þunglyndi, streita, veikindi eða lyf.'], r: ['rask_kyn_bremsa', 'rask_kyn_bretland'] },
    { id: 'ris', n: 'Risvandi', p: pt('botn'), x: 'Ris næst ekki eða helst ekki.', kedja: ['Of lítið blóð safnast fyrir.', 'Æðavandi, kvíði, taugar, hormón eða lyf.'], b: 'Gu 986', r: ['rask_kyn_ris'] },
    { id: 'full', n: 'Fullnæging of fljótt eða ekki', p: pt('maena'), x: 'Sáðlát kemur of brátt eða fullnæging lætur bíða eftir sér.', kedja: ['Viðbragðið í mænunni fer of snemma af stað eða seint.', 'Lyf sem auka serótónín geta seinkað því.'], b: 'Gu 979; GG 411' },
    { id: 'sarsauki', n: 'Sársauki', p: pt('botn'), x: 'Samfarir eru sárar eða ómögulegar.', kedja: ['Vöðvar í grindarbotni spennast ósjálfrátt.', 'Óttinn við sársauka eykur spennuna. Líka þarf að leita að líkamlegri orsök.'], r: ['rask_kyn_algengi', 'rask_kyn_ham'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Samtal í trúnaði. Aðalspurningin er hvort þetta truflar manneskjuna sjálfa.', r: ['rask_kyn_algengi'],
    lidir: [
      { id: 'lidan', n: 'Vanlíðan', heil: 'Sátt með sitt.', x: 'Þriðjungur karla og nær helmingur kvenna nefndi einhvern vanda. Miklu færri höfðu af honum mikla vanlíðan.', r: ['rask_kyn_algengi'], s: 0.25 },
      { id: 'likami', n: 'Líkaminn', heil: 'Æðar og hormón í lagi.', x: 'Blóðþrýstingur, blóðsykur, blóðfita og stundum testósterón.', b: 'Gu 986', r: ['rask_kyn_ris'], s: 0.75 },
      { id: 'lyf', n: 'Lyfin', heil: 'Engin tengsl.', x: 'Mörg þunglyndislyf hafa áhrif á löngun og fullnægingu. Það má ræða við lækni.', b: 'GG 411', r: ['rask_kyn_lyf'], s: 0.5 },
    ],
  },
  kedja: ['Streita, veikindi, lyf eða vond reynsla', 'Bremsan verður sterkari en hvatningin', 'Boð til æða og vöðva breytast', 'Svörun bregst og kvíðinn eykst'],
  lyf: [{ id: 'sildenafil', skref: 'Boðin', hlekkur: 2 }, { id: 'bupropion', skref: 'Taugamótin', hlekkur: 1 }],
  inngrip: [
    { id: 'samtal', n: 'Samtalsmeðferð', hlekkur: 3, an: 1, med: 4, h: 'Rýfur vítahring kvíða', x: 'Hugræn atferlismeðferð bætti kynlíf kvenna meira en bið. Hópmeðferð hjálpaði körlum með risvanda.', r: ['rask_kyn_ham', 'rask_kyn_salris'], vissa: 'liklegt' },
    { id: 'pde5', n: 'PDE5-hemlar', hlekkur: 2, an: 3, med: 4, h: 'Lengja boðin frá nituroxíði', x: 'Æðin helst opin lengur. Boðin þurfa samt að byrja í heila eða við snertingu. Hættulegt með nítrötum.', b: 'Gu 986', r: ['rask_kyn_ris'], vissa: 'stadfest' },
    { id: 'orsok', n: 'Orsökin', hlekkur: 0, an: 2, med: 4, h: 'Þunglyndi, lyf og hjartaheilsa', x: 'Ef þunglyndislyf á þátt í vandanum er hægt að bregðast við því. Aldrei hætta skyndilega á eigin spýtur.', r: ['rask_kyn_lyf', 'rask_kyn_bretland'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Allt í hausnum', adur: 'Risvandi er sálrænn.', nu: 'Oftast eru æðar, taugar eða hormón með í spilinu. Hjá ungum körlum vegur kvíði þyngra.', vissa: 'stadfest', b: 'Gu 986', r: ['rask_kyn_ris'] },
    { n: 'Allir eiga að vilja það sama', adur: 'Lítil löngun er alltaf röskun.', nu: 'Aðeins ef hún veldur manneskjunni sjálfri vanlíðan. Flestir sem stunduðu ekki kynlíf í heilt ár voru ekki ósáttir við það.', vissa: 'stadfest', r: ['rask_kyn_bretland'] },
  ],
  spurn: [
    { q: 'Hvaða efni úr taugum víkkar æðarnar?', o: ['Nituroxíð', 'Noradrenalín', 'Kortisól', 'Insúlín'], x: 'Það eykur cGMP sem slakar á sléttum vöðvum.', b: 'Gu 979' },
    { q: 'Hvað þarf til að vandi í kynlífi teljist röskun?', o: ['Að hann valdi manneskjunni sjálfri vanlíðan', 'Að makinn kvarti', 'Að hann sjáist í blóðprufu', 'Að viðkomandi sé eldri en fimmtug'], x: 'Einkenni ein og sér eru miklu algengari en röskunin.', r: ['rask_kyn_algengi'] },
    { q: 'Hvers vegna getur kvíði hindrað ris?', o: ['Noradrenalín dregur æðar saman', 'Blóðið þykknar', 'Mænan sofnar', 'Hjartað stöðvast'], x: 'Bremsan vinnur þótt æðarnar séu heilbrigðar.', r: ['rask_kyn_ris'] },
    { q: 'Hvaða veikindi getur risvandi varað við?', o: ['Hjarta- og æðasjúkdómum', 'Kvefi', 'Eyrnabólgu', 'Gláku'], x: 'Sömu áhættuþættir skemma litlar og stórar æðar.', b: 'Gu 986', r: ['rask_kyn_ris'] },
  ],
  visb: ['Par hættir að ræða ákveðinn hluta sambandsins.', 'Annað þeirra kvíðir hverju kvöldi.', 'Líkaminn svarar ekki þótt áhuginn sé til staðar.', 'Þegar kvíðinn minnkar lagast það.'],
}
