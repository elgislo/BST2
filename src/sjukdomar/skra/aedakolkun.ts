import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffd24a', 'LDL-korn'], ['#ffd27a', 'Froðufruma'], ['#e8f0ff', 'Kólesterólkristall'], ['#f0a898', 'Hetta og æðaþel'], ['#e8d8f0', 'Blóðflaga'], ['#d89a34', 'Fitukjarni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1.3, 1, 14], a: [0.4, 0, 0] }
export const aedakolkun: Sjukdomur = {
  id: 'aedakolkun', n: 'Æðakölkun og hjartaáfall', flokkur: 'hjarta', lina: 'Fituskella rifnar og æð stíflast', litur: '#ffd24a', leit: 'atherosclerosis kransæðasjúkdómur kólesteról hjartadrep brjóstverkur angina infarct LDL', iBlodi: true,
  hvar: {
    h: 'Fita safnast í slagæðar', x: 'Skellur myndast á áratugum í stórum og meðalstórum slagæðum. Hættan fer eftir því hvert æðin liggur. Smelltu á stað.', b: 'Ro 342, 343',
    stadir: [
      { id: 'hjarta', n: 'Hjarta', p: [0.3, 3.65, 0.75], hl: 100, lif: ['hjarta'], m: 'Hjartaáfall', an: { h: 'Kransæðar næra hjartað', x: 'Hjartavöðvinn vinnur án afláts og þarf stöðugt súrefni.', b: 'Ro 374' }, med: { h: 'Vöðvafrumur deyja', x: 'Ef kransæð lokast alveg fær vöðvinn ekkert súrefni. Dauður vöðvi grær sem ör og dregst ekki saman.', b: '365; Ro 377, 380' } },
      { id: 'heili', n: 'Heili', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Heilaslag', an: { h: 'Slagæðar upp hálsinn', x: 'Hálsslagæðar og æðahringur undir heilanum flytja honum blóð.', b: 'Ro 341' }, med: { h: 'Algengur staður fyrir skellur', x: 'Skellur setjast oft í hálsslagæðar. Tappi þaðan getur stíflað æð í heila.', b: 'Ro 341, 342' } },
      { id: 'osaed', n: 'Ósæð', p: [0.1, 1.9, 0.35], hl: -90, sv: 'blettur', d: 9, m: 'Gúlpur', an: { h: 'Sterkur og teygjanlegur veggur', x: 'Veggur ósæðar þenst út í hverju slagi og dregst saman á milli.', b: '370, 371' }, med: { h: 'Veggurinn veikist', x: 'Mest er oft af skellum í ósæðinni neðan við nýrun. Vöðvalagið undir þeim rýrnar og veggurinn getur bungað út.', b: 'Ro 341, 343' } },
      { id: 'faetur', n: 'Fætur', p: [1, -4.9, 0.3], hl: 80, sv: 'blettur', d: 10, m: 'Of lítið blóð', an: { h: 'Blóðflæði eykst við göngu', x: 'Slagæðarnar víkka svo vöðvarnir fái meira súrefni.', b: '374' }, med: { h: 'Þröngar æðar í hnésbót', x: 'Þá fá vefirnir neðar of lítið blóð. Hjá fólki með sykursýki er drep í fótum mun algengara.', b: 'Ro 337, 341' } },
    ],
  },
  bilun: {
    sena: 'Kransaed', horn: HORN, lykill: LYKILL,
    heil: { h: 'Blóðið rennur viðstöðulaust', x: 'Æðaþelið er slétt og hvít blóðkorn festast ekki við það.', b: 'Ro 339' },
    sjuk: { h: 'Skellan rifnar og tappi lokar æðinni', x: 'Blóðið kemst í snertingu við innihald skellunnar. Flögur festast og storknun fer í gang. Æðin getur lokast á nokkrum mínútum.', b: 'Ro 377' },
  },
  framvinda: {
    sena: 'Kransaed', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Slétt æðaþel', x: 'LDL flytur kólesteról um blóðið. Lítið af því situr eftir í veggnum.', b: '355; Ro 339' },
      { n: 'Fiturák', h: 'Átfrumur fyllast af fitu', x: 'Æðaþelið starfar illa og LDL sest í vegginn. Átfrumur gleypa það og verða að froðufrumum. Þetta sést strax í börnum.', b: 'Ro 338–340' },
      { n: 'Stöðug skella', h: 'Hetta yfir fitukjarna', x: 'Sléttar vöðvafrumur mynda bandvef yfir fituna. Þegar um 70% holsins er lokað kemur verkur við áreynslu.', b: 'Ro 340–342, 375' },
      { n: 'Viðkvæm skella', h: 'Hettan þynnist', x: 'Bólgufrumur brjóta bandvefinn niður. Kjarninn er stór og hettan þunn. Oft finnst ekkert.', b: 'Ro 343, 376' },
      { n: 'Hjartaáfall', h: 'Tappinn lokar æðinni', x: 'Frumur í hjartavöðvanum deyja eftir 20 til 40 mínútur án blóðs. Drepið stækkar eftir því sem lokunin varir lengur.', b: 'Ro 377, 378' },
    ],
    smatt: 'Skellan sem rifnar var oftast ekki búin að þrengja æðina mikið. Þess vegna getur fyrsta einkennið verið hjartaáfall.',
  },
  einkenni: [
    { id: 'angina', n: 'Verkur við áreynslu', p: [0.3, 3.65, 0.75], x: 'Hjartaöng. Þrýstingur fyrir brjósti sem líður hjá við hvíld.', kedja: ['Hjartavöðvinn fær of lítið súrefni um stund.', 'Hjartað þarf meira blóð við áreynslu.', 'Skella hefur lokað meira en 70% af kransæð.', 'LDL hefur safnast í æðavegginn í áratugi.'], b: '365; Ro 375, 376' },
    { id: 'afall', n: 'Verkur sem fer ekki', p: [0.3, 3.65, 0.75], x: 'Þungur verkur sem getur leitt út í háls, kjálka eða vinstri handlegg. Hvíld dugar ekki.', kedja: ['Frumur í hjartavöðvanum eru að deyja.', 'Blóðtappi lokar kransæðinni.', 'Hetta á skellu rifnaði.', 'Bólga hafði þynnt hettuna.'], b: 'Ro 377, 382' },
    { id: 'maedi', n: 'Mæði', p: [-0.95, 3.95, 0.45], x: 'Algeng í hjartaáfalli.', kedja: ['Vökvi safnast í lungun.', 'Vinstri slegill dælir illa.', 'Hluti vöðvans fær ekkert blóð.'], b: 'Ro 382, 383' },
    { id: 'engin', n: 'Engin einkenni', p: [0.3, 3.65, 0.75], x: 'Mörg hjartaáföll uppgötvast aldrei. Hjá 936 Íslendingum, 67 ára og eldri, fannst ör eftir óþekkt hjartaáfall hjá 17%. Um 10% höfðu fengið greint hjartaáfall. Um fjórðungur hópsins var valinn vegna sykursýki.', kedja: ['Verkurinn finnst ekki.', 'Taugar til hjartans geta verið skemmdar.', 'Þetta er algengara í sykursýki og hjá eldra fólki.'], b: 'Ro 382', r: ['schelbert12'] },
  ],
  maeling: {
    h: 'Hvernig sést þetta?', x: 'Ein mæling sýnir áhættuna, önnur skaðann.', b: '492; Ro 382',
    lidir: [
      { id: 'ldl', n: 'Kólesteról', heil: 'Tortora telur æskilegt að LDL sé undir 130 mg/dl, um 3,4 mmól/l. HDL ætti að vera yfir 40 mg/dl, um 1 mmól/l.', x: 'Of mikið LDL sest í æðaveggi. HDL flytur kólesteról aftur til lifrar.', b: '355, 492', s: 0.5 },
      { id: 'troponin', n: 'Trópónín', heil: 'Trópónín úr hjarta finnst ekki í blóði.', x: 'Frumur sem deyja leka trópóníni. Það sést 2 til 4 klukkustundum eftir áfall, er mest eftir 48 og helst hátt í 7 til 10 daga.', b: 'Ro 382, 383', s: 1 },
      { id: 'rit', n: 'Hjartalínurit', heil: 'Rafboðin fara eðlilega um vöðvann.', x: 'Skaddaður vöðvi hleðst öðruvísi. ST-bil og T-bylgja breytast og djúp Q-bylgja getur komið fram.', b: 'Ro 382', s: 1 },
    ],
  },
  kedja: ['Of mikið LDL er í blóði', 'Skella vex í æðaveggnum', 'Skellan rifnar', 'Blóðflögur hlaðast upp og tappi myndast', 'Hjartavöðvinn fær of lítið súrefni'],
  lyf: [{ id: 'atorvastatin', skref: 'Lifrarfruman', hlekkur: 0 }, { id: 'magnyl', skref: 'Slagæðin', hlekkur: 3 }, { id: 'metoprolol', skref: 'Hjartað', hlekkur: 4 }, { id: 'klopidogrel', skref: 'Kallið', hlekkur: 3 }, { id: 'heparin', skref: 'Blóðtappinn', hlekkur: 3 }, { id: 'nitroglyserin', skref: 'Hjartað', hlekkur: 4 }],
  spurn: [
    { q: 'Hvað er froðufruma?', o: ['Átfruma full af fitu', 'Blóðflaga í tappa', 'Dauð hjartavöðvafruma', 'Bakteríufruma'], x: 'Átfrumur gleypa oxað LDL þar til þær eru fullar af fitudropum.', b: 'Ro 339, 340' },
    { q: 'Hvaða skella er líklegust til að rifna?', o: ['Þunn hetta og stór fitukjarni', 'Þykk hetta og lítill kjarni', 'Fiturák í barni', 'Skella án bólgufrumna'], x: 'Bólgufrumur brjóta niður bandvefinn í hettunni og veikja hana.', b: 'Ro 343, 344' },
    { q: 'Hve lengi þolir hjartavöðvinn algjöran blóðskort áður en frumur deyja?', o: ['20 til 40 mínútur', '2 til 3 sekúndur', '12 klukkustundir', '2 daga'], x: 'Krafturinn minnkar strax á fyrstu mínútunni en skaðinn gengur til baka ef blóðið kemst fljótt aftur að.', b: 'Ro 377' },
    { q: 'Hvers vegna mælist trópónín í blóði eftir hjartaáfall?', o: ['Það lekur úr dauðum hjartafrumum', 'Lifrin myndar meira af því', 'Það losnar úr skellunni', 'Blóðflögur framleiða það'], x: 'Himna frumunnar rofnar og prótein úr henni berast í blóðið.', b: 'Ro 382, 383' },
  ],
  visb: ['Manneskja fær þrýsting fyrir brjóstið þegar hún gengur upp brekku. Hann líður hjá þegar hún stoppar.', 'LDL hefur lengi verið hátt.', 'Einn morguninn kemur verkurinn í hvíld og leiðir út í vinstri handlegg.', 'Trópónín mælist í blóðinu.'],
}
