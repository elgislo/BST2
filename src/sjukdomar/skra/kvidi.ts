import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ff6a5a', 'Viðvörun frá möndlu'], ['#6fc4f0', 'Bremsa úr framheila'], ['#ffc24a', 'Adrenalín'], ['#e07a6a', 'Mandla'], ['#6fd08a', 'Dreki']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const kvidi: Sjukdomur = {
  id: 'kvidi', n: 'Kvíðaraskanir', flokkur: 'gedheilsa', lina: 'Viðvörunarkerfið fer í gang án hættu', litur: '#ff7a6a', iBlodi: true, leit: 'kvíði kvíðakast ofsakvíði felmtur fælni félagsfælni mandla adrenalín hræðsla',
  hvar: {
    h: 'Heilinn kveikir og líkaminn svarar', x: 'Kvíði er eðlilegt viðbragð sem ver okkur. Hann er röskun þegar hann truflar daglegt líf. Smelltu á stað.', b: 'Me 560; RD 569',
    stadir: [
      { id: 'mandla', n: 'Mandla', p: [0.35, 6.86, 0.3], hl: 90, lif: ['mandla'], d: 7, m: 'Of næm fyrir hættu', an: { h: 'Metur hvort hætta sé á ferð', x: 'Hún fær myndir og hljóð og sendir út viðvörun ef þarf.', b: 'Me 561' }, med: { h: 'Hringir of auðveldlega', x: 'Mandlan svarar neikvæðu áreiti sterkar hjá fólki með kvíðaröskun.', b: 'Me 561' } },
      { id: 'ennis', n: 'Framheili', p: [0.2, 7.35, 0.75], hl: -90, lif: ['heili'], d: 7, m: 'Bremsan er veik', an: { h: 'Róar viðvörunina', x: 'Hann hjálpar til við að meta að allt sé í lagi.', b: 'Me 564, 569' }, med: { h: 'Nær ekki að stöðva', x: 'Talið er að jafnvægið milli tilfinningakerfa og barkar raskist.', b: 'Me 564' } },
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: 90, lif: ['hjarta'], d: 9, m: 'Slær hraðar', an: { h: 'Fylgir þörfinni', x: 'Hjartað herðir á sér við áreynslu og hægir svo á.', b: '271' }, med: { h: 'Hraður hjartsláttur', x: 'Hjartað býr sig undir flótta þótt þú sitjir kyrr.', b: '271; Me 560' } },
      { id: 'nyrnahettur', n: 'Nýrnahettur', p: [0.55, 2.35, -0.1], hl: 90, lif: ['nyrnahettur'], d: 9, m: 'Losa adrenalín', an: { h: 'Bíða eftir boðum', x: 'Mergurinn geymir adrenalín sem losnar þegar mikið liggur við.', b: '324' }, med: { h: 'Adrenalín í blóðið', x: 'Adrenalín og noradrenalín auka blóðflæði til vöðva og víkka öndunarveginn.', b: '271, 324' } },
    ],
  },
  bilun: {
    sena: 'Ottanet', horn: HORN, lykill: LYKILL,
    heil: { h: 'Viðvörun og svo ró', x: 'Mandlan kveikir þegar hætta birtist. Framheilinn slekkur þegar hún er liðin hjá.', b: 'Me 560, 561, 564' },
    sjuk: { h: 'Viðvörun án hættu', x: 'Viðbragðið fer af stað fyrirfram eða að ástæðulausu. Hjartað hamast og bremsan nær ekki í gegn.', b: 'RD 569; Me 564' },
  },
  framvinda: {
    sena: 'Ottanet', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Gagnlegur kvíði', h: 'Hjálpar okkur', x: 'Dálítill kvíði skerpir athyglina, til dæmis fyrir próf.', b: 'Me 560' },
      { n: 'Stöðugar áhyggjur', h: 'Alltaf á verði', x: 'Í almennri kvíðaröskun er spennan stöðug og án skýrrar ástæðu.', b: 'RD 569; Me 563' },
      { n: 'Kvíðakast', h: 'Allt fer í gang', x: 'Yfirþyrmandi ótti skellur á með svita, skjálfta og verk fyrir brjósti.', b: 'RD 569' },
      { n: 'Vítahringur', h: 'Óttinn breiðist út', x: 'Mandlan lærir að tengja ótta við staði og hljóð. Fólk fer þá að forðast sífellt fleira.', b: 'Me 559, 561, 563' },
      { n: 'Bati', h: 'Bremsan styrkist', x: 'Hugræn atferlismeðferð hjálpar mörgum. Lyf sem hafa áhrif á serótónín eru oft notuð og virka eftir nokkrar vikur.', b: 'Me 596, 597' },
    ],
    smatt: 'Þetta eru ólíkar myndir kvíða, ekki stig sem allir ganga í gegnum. Ef þér líður illa er Hjálparsími Rauða krossins, 1717, opinn allan sólarhringinn. Nýr brjóstverkur getur komið frá hjarta og þá á að hringja í 112.',
  },
  einkenni: [
    { id: 'hjartslattur', n: 'Hraður hjartsláttur', p: [0.2, 3.95, 0.8], x: 'Hjartað berst um þótt þú sitjir kyrr.', kedja: ['Adrenalín og semjutaugar örva hjartað.', 'Undirstúkan ræsti viðbragðið.', 'Mandlan sendi viðvörun.'], b: '271; Me 561, 562' },
    { id: 'ondun', n: 'Grunn og hröð öndun', p: [0, 4.75, 0.55], x: 'Eins og loftið dugi ekki.', kedja: ['Öndunin eykst til að undirbúa átök.', 'Mandlan sendir boð í öndunarstöðvar.', 'Heilinn metur stöðuna sem hættu.'], b: 'Me 561, 562' },
    { id: 'magi', n: 'Hnútur í maga', p: [0.6, 2.5, 0.8], x: 'Lystin hverfur og maginn ólgar.', kedja: ['Æðar í meltingarvegi dragast saman.', 'Blóðið fer frekar í vöðvana.', 'Semjukerfið er í gangi.'], b: '271; Me 561' },
    { id: 'sviti', n: 'Sviti og skjálfti', p: [2.88, -1.35, 0.45], x: 'Lófarnir verða rakir.', kedja: ['Semjutaugar örva svitakirtla.', 'Vöðvarnir eru spenntir og tilbúnir.', 'Viðvörunin er í gangi.'], b: '272; RD 569; Me 560' },
  ],
  maeling: {
    h: 'Hvenær er kvíði röskun?', x: 'Mörkin eru ekki skýr. Spurt er hvort kvíðinn trufli lífið.', b: 'RD 569',
    lidir: [
      { id: 'ahrif', n: 'Áhrif á daglegt líf', heil: 'Kvíðinn kemur og fer eftir aðstæðum.', x: 'Kvíðinn hindrar vinnu, nám eða samveru.', b: 'RD 569', s: 0.25 },
      { id: 'gerd', n: 'Hvaða mynd?', heil: 'Á ekki við.', x: 'Kvíðaköst, fælni, félagskvíði og almenn kvíðaröskun haga sér ólíkt.', b: 'RD 569', s: 0.5 },
      { id: 'annad', n: 'Líkamleg skýring', heil: 'Engin önnur skýring.', x: 'Ofvirkur skjaldkirtill, koffein og fráhvörf geta líkst kvíða.', b: 'Gu 916; Me 459; RD 576', s: 0.5 },
      { id: 'thung', n: 'Þunglyndi með', heil: 'Skapið er stöðugt.', x: 'Um 58% fólks með djúpt þunglyndi eru líka með einkenni kvíðaröskunar.', b: 'Me 560', s: 0.75 },
    ],
  },
  kedja: ['Erfðir og reynsla', 'Mandlan er of næm', 'Bremsan úr framheila er veik', 'Adrenalín og hraður hjartsláttur'],
  lyf: [{ id: 'escitalopram', skref: 'Ferjan', hlekkur: 1 }, { id: 'venlafaxin', skref: 'Ferjan', hlekkur: 1 }, { id: 'diazepam', skref: 'Viðtakinn', hlekkur: 2 }],
  spurn: [
    { q: 'Hvaða svæði er í miðju óttaviðbragðsins?', o: ['Mandlan', 'Litli heili', 'Hnakkablaðið', 'Heilaköngullinn'], x: 'Hún tekur við upplýsingum og ræsir viðbragðið.', b: 'Me 561' },
    { q: 'Hvað losar nýrnahettumergurinn í hættu?', o: ['Adrenalín og noradrenalín', 'Insúlín', 'Melatónín', 'EPO'], x: 'Efnin hraða hjartslætti og víkka berkjur.', b: '271, 324' },
    { q: 'Hvenær telst kvíði vera röskun?', o: ['Þegar hann truflar daglegt líf', 'Alltaf þegar hans verður vart', 'Aðeins ef púlsinn er yfir 100', 'Aðeins eftir áfall'], x: 'Kvíði í hófi er gagnlegur.', b: 'RD 569; Me 560' },
    { q: 'Hvernig róa bensódíazepín taugafrumur?', o: ['Þau styrkja áhrif GABA', 'Þau brjóta niður adrenalín', 'Þau loka natríumgöngum', 'Þau auka órexín'], x: 'Meira klóríð fer inn og fruman verður tregari til að skjóta.', b: '234; Me 569' },
  ],
  visb: ['21 árs nemi fær skyndilega hraðan hjartslátt í strætó.', 'Hún svitnar, skelfur og heldur að hún sé að deyja.', 'Kastið gengur yfir á nokkrum mínútum og hjartað reynist heilbrigt.', 'Nú forðast hún strætó og búðir af ótta við að þetta komi aftur.'],
}
