import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8fe05a', 'Baktería'], ['#f0dfae', 'Daufkyrningur'], ['#e8b06a', 'Vökvi'], ['#bfe8ff', 'Súrefni'], ['#ff3a3a', 'Rautt blóðkorn']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.8, 0.2, 14.5], a: [0.3, -0.3, 0] }
export const lunga: Sjukdomur = {
  id: 'lunga', n: 'Lungnabólga', flokkur: 'syking', lina: 'Lungnablöðrurnar fyllast af vökva', litur: '#e8b06a', leit: 'pneumonia pneumókokkar streptococcus pneumoniae hósti hiti mæði lungu takverkur sýklalyf',
  hvar: {
    h: 'Yst í lungunum', x: 'Sýkingin sest í lungnablöðrurnar, þar sem súrefnið fer yfir í blóðið. Smelltu á stað.', b: '451',
    stadir: [
      { id: 'kok', n: 'Nef og kok', p: [0.05, 5.9, 0.7], hl: 90, sv: 'blettur', d: 7, m: 'Hér byrjar það oft', an: { h: 'Pneumókokkar án einkenna', x: 'Um 6 til 10% fullorðinna eru með bakteríuna í nefi eða koki. Hún er algengari hjá þeim sem umgangast ung börn.', r: ['safadi25', 'tinggaard26'] }, med: { h: 'Kvef á undan', x: 'Veirusýking í efri öndunarvegi kemur oft á undan. Svo berst bakterían niður, til dæmis í svefni.', b: '451; Ro 486, 488' } },
      { id: 'blodrur', n: 'Lungnablöðrur', p: [-0.95, 3.6, 0.5], hl: -90, lif: ['lungu'], m: 'Fyllast af vökva', an: { h: 'Þunnur veggur milli lofts og blóðs', x: 'Átfrumur éta það sem kemst alla leið hingað.', b: '435' }, med: { h: 'Lungað verður þétt', x: 'Vökvi, frumur og fíbrín koma í stað loftsins. Þetta er oftast neðarlega í lunganu.', b: '451; Ro 488' } },
      { id: 'fleidra', n: 'Fleiðra', p: [1.15, 3, 0.55], hl: 90, sv: 'blettur', d: 8, m: 'Takverkur', med: { h: 'Bólgan nær út í fleiðruna', x: 'Þá stingur við djúpan andardrátt. Stundum safnast gröftur á milli laganna.', b: 'Ro 486, 488' } },
    ],
  },
  bilun: {
    sena: 'Blodrur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Súrefnið á stutta leið', x: 'Það fer í gegnum þunna veggi blöðrunnar og háræðarinnar og sest á rauðu blóðkornin.', b: '435; Gu 489' },
    sjuk: { h: 'Vökvinn stendur í vegi', x: 'Blóð sem fer hjá fullum blöðrum tekur ekki upp súrefni. Það blandast hinu og mettunin fellur.', b: '451; Gu 518, 519' },
  },
  framvinda: {
    sena: 'Blodrur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Opnar blöðrur', x: 'Slím, bifhár og átfrumur halda lungunum hreinum.', b: 'Ro 486, 487' },
      { n: 'Smit', h: 'Bakteríur setjast að', x: 'Pneumókokkar eru algengasta orsökin. Aðrar bakteríur, veirur og sveppir geta líka valdið lungnabólgu.', b: '451; Ro 487, 488' },
      { n: 'Bólga', h: 'Háræðarnar fara að leka', x: 'Þær víkka og hleypa út vökva. Daufkyrningar streyma inn í blöðrurnar og éta bakteríurnar.', b: 'Ro 487, 488; Gu 518' },
      { n: 'Þétting', h: 'Blöðrurnar eru fullar', x: 'Frumur og fíbrín fylla þær. Lungað verður rautt og þétt viðkomu eins og lifur.', b: 'Ro 488; Gu 518' },
      { n: 'Bati', h: 'Vökvinn er hreinsaður burt', x: 'Ensím leysa fíbrínið upp, átfrumur éta leifarnar og hluta er hóstað upp. Vefurinn jafnar sig oftast alveg.', b: 'Ro 488' },
    ],
    smatt: 'Mikil mæði, rugl eða bláleitar varir þurfa læknishjálp strax. Þá er hringt í 112.',
  },
  einkenni: [
    { id: 'hiti', n: 'Hiti og hrollur', p: [0.1, 7.5, 0.75], x: 'Hann kemur oft snögglega.', kedja: ['Boðefni hækka hitastillinn í heilanum.', 'Átfrumur losa þau þegar þær mæta bakteríum.', 'Bakteríur fjölga sér í lungnablöðrunum.'], b: '451; Ro 486; Ja 119, 120' },
    { id: 'hosti', n: 'Hósti með uppgangi', p: [0.05, 4.9, 0.5], x: 'Slímið er oft graftarlitað og stundum er blóð í því.', kedja: ['Hóstinn flytur vökva og dauðar frumur upp.', 'Daufkyrningar hafa safnast í blöðrurnar.'], b: '451; Ro 486, 487' },
    { id: 'tak', n: 'Takverkur', p: [1.15, 3.3, 0.6], x: 'Stingur sem versnar við djúpan andardrátt.', kedja: ['Fleiðran er bólgin.', 'Bólgan er komin út að yfirborði lungans.'], b: 'Ro 486, 488' },
    { id: 'maedi', n: 'Mæði', p: [-0.95, 4.1, 0.6], x: 'Fólki finnst það ekki ná andanum.', kedja: ['Minna súrefni er í blóðinu.', 'Það kemst ekki í gegnum vökvann.', 'Blöðrurnar eru fullar.'], b: '451; Gu 518, 519' },
  ],
  maeling: {
    h: 'Hvernig greinist hún?', x: 'Myndin sýnir hvar bólgan er. Sýni getur sýnt hvaða sýkill er á ferð.', b: 'Ro 486, 488',
    lidir: [
      { id: 'mynd', n: 'Röntgenmynd', heil: 'Lungun eru dökk því þau eru full af lofti.', x: 'Ljós skuggi er þar sem vökvi er kominn í stað lofts. Hann getur náð yfir heilt lungnablað eða verið í dreifðum blettum.', b: 'Ro 486', s: 0.75 },
      { id: 'mettun', n: 'Súrefnismettun', heil: 'Blóðið er um 97% mettað.', x: 'Hún lækkar. Í dæmi úr kennslubók er blóð frá þétta lunganu aðeins 60% mettað og blandan í ósæðinni 78%.', b: 'Gu 519', s: 0.75 },
      { id: 'hraki', n: 'Hrákasýni', heil: 'Bakteríur geta verið í kokinu án þess að valda veikindum.', x: 'Smásjáin sýnir daufkyrninga með pneumókokkum, tveimur og tveimur saman. Næmispróf sýnir hvaða sýklalyf virka.', b: 'Ro 488', s: 0.5 },
      { id: 'blod', n: 'Blóðræktun', heil: 'Ekkert vex.', x: 'Hún er jákvæð hjá um 7% fullorðinna með lungnabólgu utan spítala. Þá er bakterían komin í blóðið.', b: 'Ro 488', r: ['wu25'], s: 0.5 },
    ],
  },
  kedja: ['Bakteríur berast í lungnablöðrur', 'Þær fjölga sér', 'Bólgan fyllir blöðrurnar', 'Minna súrefni fer í blóðið'],
  lyf: [{ id: 'amoxicillin', skref: 'Veggurinn', hlekkur: 1 }, { id: 'azitromycin', skref: 'Netkornið', hlekkur: 1 }],
  inngrip: [
    { id: 'surefni', n: 'Súrefni', hlekkur: 3, an: 3, med: 5, h: 'Meira súrefni í hverjum andardrætti', x: 'Þá fer meira súrefni í blóðið. Sýkingin sjálf er áfram og vökvinn líka.', b: '451' },
    { id: 'bolusetning', n: 'Bólusetning', hlekkur: 0, an: 3, med: 6, h: 'Mótefni gegn hjúpi pneumókokka', x: 'Bóluefnið er gert úr sykrum af yfirborði algengra stofna. Mótefni merkja bakteríurnar svo átfrumur éta þær fljótt.', b: 'Ro 487, 488' },
  ],
  spurn: [
    { q: 'Af hverju fellur súrefnismettunin í lungnabólgu?', o: ['Vökvi og frumur fylla lungnablöðrurnar', 'Þindin lamast', 'Rauð blóðkorn springa', 'Barkinn lokast'], x: 'Blóðið fer þá fram hjá blöðrum sem hafa ekkert loft.', b: '451; Gu 518, 519' },
    { q: 'Hver er algengasta orsökin?', o: ['Pneumókokkar', 'Inflúensuveira', 'Sveppir', 'Ofnæmi'], x: 'Bakterían heitir Streptococcus pneumoniae.', b: '451; Ro 487' },
    { q: 'Hvað kemur oft á undan lungnabólgu?', o: ['Kvef eða önnur sýking í efri öndunarvegi', 'Magasár', 'Beinbrot', 'Gula'], x: 'Hún er oft af völdum veiru.', b: '451; Ro 486' },
    { q: 'Hvað veldur takverk?', o: ['Bólga í fleiðrunni', 'Bakteríur í hjartanu', 'Tognun í þind', 'Loft í maganum'], x: 'Verkurinn versnar þegar andað er djúpt.', b: 'Ro 486, 488' },
  ],
  visb: ['Ég kem oft í kjölfar kvefs.', 'Mér fylgja hrollur, hiti og hósti.', 'Það stingur þegar andað er djúpt.', 'Á röntgenmynd sést ljós skuggi þar sem á að vera loft.'],
}
