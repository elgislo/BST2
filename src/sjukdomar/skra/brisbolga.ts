import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#7a9cff', 'Óvirkt ensím'], ['#ff7a2a', 'Virkt ensím'], ['#f0c090', 'Kirtilfruma'], ['#f2cf62', 'Fituvefur'], ['#b8841e', 'Gallsteinn'], ['#c81824', 'Blæðing']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const brisbolga: Sjukdomur = {
  id: 'brisbolga', n: 'Bráð brisbólga', flokkur: 'melting', lina: 'Brisið meltir sjálft sig', litur: '#ff8a3a', leit: 'pancreatitis bris amýlasi lípasi trypsín gallsteinar áfengi kviðverkur',
  hvar: {
    h: 'Bak við magann', x: 'Brisið býr til ensím sem melta mat. Í brisbólgu kvikna þau of snemma. Smelltu á stað.', b: '467; Gu 781; Ro 647',
    stadir: [
      { id: 'bris', n: 'Bris', p: [0.35, 2.05, 0.35], hl: 95, lif: ['bris'], d: 8, m: 'Ensím kvikna hér', an: { h: 'Geymir óvirk ensím', x: 'Frumurnar losa líka hemil sem heldur trypsíni óvirku.', b: 'Gu 781' }, med: { h: 'Sjálfsmelting', x: 'Trypsín kviknar og kveikir á hinum ensímunum.', b: 'Ro 647; Gu 781' } },
      { id: 'gall', n: 'Gallrás', p: [-0.35, 2.15, 0.6], hl: -90, lif: ['gallbladra'], d: 8, m: 'Steinn á ferð', an: { h: 'Deilir útgangi með brisinu', x: 'Gallrásin og brisgangurinn enda á sama stað í skeifugörn.', b: '467' }, med: { h: 'Steinn lokar', x: 'Gallsteinar eru orsökin í um 42% tilfella.', r: ['zilio19'] } },
      { id: 'bak', n: 'Bak', p: [0.02, 2.4, -0.55], hl: -90, sv: 'blettur', d: 9, m: 'Verkur leiðir hingað', med: { h: 'Stöðugur verkur', x: 'Verkurinn er í kviðnum en leiðir oft ofarlega í bak.', b: 'Ro 649' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -80, lif: ['lungu'], m: 'Fylgikvilli', med: { h: 'Háræðar leka', x: 'Í alvarlegri brisbólgu fara ensím og bólguboð út í blóðið. Þá geta lungu og nýru bilað.', b: 'Ro 649' } },
    ],
  },
  bilun: {
    sena: 'Kirtilblodrur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Ensímin sofa þar til í görninni', x: 'Trypsínógen verður að trypsíni í skeifugörn. Það kveikir svo á öðrum ensímum.', b: 'Gu 781' },
    sjuk: { h: 'Ensímin kvikna á röngum stað', x: 'Safinn situr fastur og hemillinn ræður ekki við trypsínið. Það ræðst á brisið sjálft.', b: 'Gu 781; Ro 647, 648' },
  },
  framvinda: {
    sena: 'Kirtilblodrur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Safinn rennur út', x: 'Ensímin eru geymd óvirk í kornum inni í frumunum.', b: 'Gu 781; Ro 645' },
      { n: 'Stífla', h: 'Steinn í útganginum', x: 'Gallsteinar eru að baki um 42% tilfella og áfengi um 21%. Hjá um 18% finnst engin orsök.', r: ['zilio19'] },
      { n: 'Virkjun', h: 'Trypsín kviknar', x: 'Það kveikir á sjálfu sér og hinum ensímunum. Vökvi lekur úr háræðum.', b: 'Ro 647' },
      { n: 'Sjálfsmelting', h: 'Vefurinn leysist upp', x: 'Lípasi ræðst á fituna og önnur ensím á frumurnar.', b: 'Ro 647, 648' },
      { n: 'Drep og blæðing', h: 'Æðar bresta', x: 'Fitusýrur bindast kalki og mynda hvíta bletti. Svona langt gengur það aðeins í alvarlegum tilfellum.', b: 'Ro 647' },
    ],
    smatt: 'Um 80% tilfella eru væg og ganga yfir. Myndin sýnir stíflu, en áfengi getur líka skaðað kirtilfrumurnar beint. Skyndilegur og ákafur kviðverkur þarf skoðun strax.',
  },
  einkenni: [
    { id: 'verkur', n: 'Ákafur kviðverkur', p: [0.45, 2.2, 0.75], x: 'Stöðugur og leiðir oft upp í bak.', kedja: ['Brisið er bólgið.', 'Virk ensím skemma vefinn.', 'Trypsín kviknaði of snemma.'], b: 'Ro 649' },
    { id: 'lost', n: 'Lágur blóðþrýstingur', p: [0.2, 3.95, 0.8], x: 'Í alvarlegum tilfellum.', kedja: ['Of lítill vökvi er eftir í æðunum.', 'Háræðar leka.', 'Ensím og bólguboð fara út í blóðið.'], b: 'Ro 649' },
    { id: 'kalk', n: 'Lágt kalk í blóði', p: [0.35, 2.05, 0.35], x: 'Slæmt merki ef það varir.', kedja: ['Kalkið fellur út í brisinu.', 'Það binst fitusýrum.', 'Lípasi hefur klofið fituna.'], b: 'Ro 647, 649' },
  ],
  maeling: {
    h: 'Hvað sést í blóði og á mynd?', x: 'Ensímin leka úr brisinu út í blóðið.', b: 'Ro 648, 649',
    lidir: [
      { id: 'amylasi', n: 'Amýlasi', heil: 'Lítið í blóði.', x: 'Rýkur upp fyrsta sólarhringinn.', b: 'Ro 649', s: 0.75 },
      { id: 'lipasi', n: 'Lípasi', heil: 'Lítið í blóði.', x: 'Hækkar á eftir amýlasanum, á 72 til 96 klukkustundum.', b: 'Ro 649', s: 1 },
      { id: 'mynd', n: 'Sneiðmynd', heil: 'Bris af venjulegri stærð.', x: 'Brisið er stækkað og bólgið.', b: 'Ro 649', s: 1 },
    ],
  },
  kedja: ['Steinn eða áfengi raskar brisinu', 'Trypsín kviknar of snemma', 'Ensímin melta brisið', 'Bólga og vökvatap'],
  lyf: [],
  inngrip: [
    { id: 'hvild', n: 'Brisið hvílt', hlekkur: 1, an: 3, med: 5, h: 'Matur kallar á ensím', x: 'Þegar ekkert er borðað eða drukkið fær brisið ekki boð um að losa ensím.', b: 'Ro 649; Gu 781' },
    { id: 'vokvi', n: 'Stuðningur við blóðrásina', hlekkur: 3, an: 3, med: 5, h: 'Blóðþrýstingnum er haldið uppi', x: 'Vökvi lekur úr æðunum út í vefina. Meðferðin snýst um að halda uppi blóðþrýstingi og lina verkinn á meðan brisið jafnar sig.', b: 'Ro 649' },
    { id: 'orsok', n: 'Orsökin fjarlægð', hlekkur: 0, an: 1, med: 6, h: 'Brisið getur jafnað sig', x: 'Ef orsökin hverfur getur brisið aftur starfað eðlilega eftir bráða bólgu.', b: 'Ro 646' },
  ],
  spurn: [
    { q: 'Hvar á trypsín að kvikna?', o: ['Í skeifugörn', 'Í brisinu', 'Í maganum', 'Í gallblöðrunni'], x: 'Ensím í slímhúð garnarinnar kveikir á því.', b: 'Gu 781' },
    { q: 'Hvað er að baki flestum tilfellum?', o: ['Gallsteinar og áfengi', 'Kaffi og te', 'Járnskortur', 'Ofnæmi'], x: 'Um 63% tilfella. Gallsteinar eru tvöfalt algengari orsök en áfengi.', r: ['zilio19'] },
    { q: 'Hvað ver brisið venjulega?', o: ['Hemill sem heldur trypsíni óvirku', 'Þykkt slímlag eins og í maga', 'Magasýra', 'Mótefni'], x: 'Sömu frumur losa ensímin og hemilinn.', b: 'Gu 781' },
    { q: 'Hvers vegna getur kalk í blóði lækkað?', o: ['Það binst fitusýrum í skemmdri fitu', 'Nýrun hætta að sía', 'Beinin taka það allt', 'Það fer út með svita'], x: 'Þar myndast krítarhvítir blettir.', b: 'Ro 647, 649' },
  ],
  visb: ['Manneskja fær skyndilegan og ákafan kviðverk.', 'Verkurinn er stöðugur og leiðir upp í bak.', 'Hún er með gallsteina.', 'Amýlasi í blóði er mjög hár.'],
}
