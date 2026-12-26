import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e0701c', 'Járn'], ['#ffb03a', 'Laust járn'], ['#5a86c8', 'Transferrín'], ['#1f8f86', 'Ferróportín, hliðið út úr frumunni'], ['#a05ad8', 'Hepsidín'], ['#8fa4d8', 'Ferritín']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const jarnofhledsla: Sjukdomur = {
  id: 'jarnofhledsla', n: 'Arfgeng járnofhleðsla', flokkur: 'efnaskipti', lina: 'Líkaminn tekur upp of mikið járn', litur: '#e0701c', leit: 'hepsídín járnofhleðsla járngeymdarkvilli hemókrómatósa hemochromatosis haemochromatosis iron overload hfe c282y ferritín hepsidín hepcidin blóðtaka bronssykursýki víkingar',
  hvar: {
    h: 'Járn sest í líffærin', x: 'Það tekur áratugi. Lifrin fær mest og verður oftast fyrst fyrir skaða. Smelltu á stað.', b: '347; Ro 629, 630',
    stadir: [
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.7, 0.6], hl: -90, lif: ['lifur'], d: 10, m: 'Geymir mest', an: { h: 'Forðabúr fyrir járn', x: 'Lifrin geymir um hálft gramm af járni og býr til hepsidín sem stýrir upptökunni.', b: '470; Ro 420, 629' }, med: { h: 'Yfir þriðjungur af öllu járninu', x: 'Lifrin stækkar og verður dökkbrún. Örvefur myndast hægt og endar stundum í skorpulifur.', b: 'Ro 629, 630' } },
      { id: 'bris', n: 'Bris', p: [0.35, 2.05, 0.45], hl: 90, lif: ['bris'], d: 9, m: 'Sykursýki', an: { h: 'Býr til insúlín', x: 'Betafrumur í briseyjunum mæla blóðsykur og losa insúlín.', b: '321' }, med: { h: 'Járn í briseyjunum', x: 'Brisið örast og getur hætt að búa til nóg insúlín. Þá hækkar blóðsykurinn.', b: 'Ro 629, 630' } },
      { id: 'hjarta', n: 'Hjarta', p: [0.3, 3.65, 0.75], hl: 100, lif: ['hjarta'], d: 9, m: 'Hjartavöðvinn', an: { h: 'Um 5 lítrar á mínútu', x: 'Hjartavöðvinn dælir öllu blóðinu um líkamann á hverri mínútu.', b: '362' }, med: { h: 'Járnkorn í vöðvanum', x: 'Hjartað stækkar og dælir verr. Það getur endað í hjartabilun.', b: 'Ro 398, 630', r: ['jo_yfirlit'] } },
      { id: 'hnuar', n: 'Hnúar', p: [2.88, -1.35, 0.45], hl: 40, sv: 'blettur', d: 10, m: 'Vísifingur og langatöng', an: { h: 'Liðir fingranna', x: 'Slétt brjósk og vökvi láta beinin renna mjúklega hvort við annað.', b: '159, 160' }, med: { h: 'Tveir hnúar segja oft mest', x: 'Járn sest í liðpokann og kalkkristallar skemma brjóskið. Hnúar vísifingurs og löngutangar eru dæmigerðir.', b: 'Ro 630', r: ['jo_yfirlit'] } },
      { id: 'hud', n: 'Húð', p: [2.25, 1.2, 0.3], hl: 70, sv: 'blettur', d: 9, m: 'Dökknar', an: { h: 'Melanín gefur lit', x: 'Litfrumur neðst í húðþekjunni búa það til.', b: '95' }, med: { h: 'Brúnn eða grár litur', x: 'Mest af litnum er aukið melanín. Járnið sjálft á minni þátt.', b: 'Ro 630' } },
    ],
  },
  bilun: {
    sena: 'Jarnid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Lifrin passar hliðin', x: 'Hepsidín úr lifrinni lokar hliðum á þarmafrumum þegar nóg er til. Um 1 mg af járni kemst inn á dag, jafn mikið og tapast.', b: 'Ro 420; GG 1079' },
    sjuk: { h: 'Hliðin standa opin', x: 'Gallað HFE-gen veldur því að lifrin býr til of lítið hepsidín. Járn streymir inn þótt allt sé fullt, og líkaminn hefur enga leið til að losa sig við það.', b: 'Ro 420, 629', r: ['jo_yfirlit'] },
  },
  framvinda: {
    sena: 'Jarnid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jafn mikið inn og út', x: 'Um 4 g af járni eru í líkamanum, mest í rauðkornum. Þriðjungur sæta á transferríni er með járn.', b: 'Ro 420, 629' },
      { n: 'Hliðin opin', h: 'Fyrst fyllist transferrín', x: 'Þetta sést í blóðprufu löngu á undan einkennum. Hálft til eitt gramm getur bæst við á ári.', b: 'Ro 629', r: ['jo_yfirlit'] },
      { n: 'Járn í lifur', h: 'Laust járn fer beint í frumurnar', x: 'Þegar transferrín er næstum fullt flýtur járn laust í blóðinu. Lifur, bris og hjarta taka það upp þótt þau hafi nóg.', b: 'GG 1079', r: ['jo_yfirlit'] },
      { n: 'Skemmdir', h: 'Járnið skemmir frumurnar', x: 'Það myndar hvarfgjarnar sameindir sem skemma himnur og DNA. Þreyta og liðverkir koma oft fyrst, hjá körlum oftast eftir miðjan aldur en seinna hjá konum.', b: 'Ro 630', r: ['jo_yfirlit'] },
      { n: 'Skorpulifur', h: 'Örvefur umlykur hnúta', x: 'Járnið getur þá verið yfir 50 g. Hætta á lifrarkrabbameini er mikil og hverfur ekki þótt járnið sé fjarlægt.', b: 'Ro 629, 630' },
    ],
    smatt: 'Fæstir með genagallann komast á síðustu stigin. Í einni rannsókn fengu 28% karla og 1% kvenna með tvö gölluð gen sjúkdóm af járninu. Hver kubbur er 1 g af járni og fjöldinn er aðeins dæmi.',
  },
  einkenni: [
    { id: 'ekkert', n: 'Engin einkenni', p: [0.25, 3.8, 0.7], x: 'Oft í mörg ár. Járnofhleðsla finnst stundum óvænt í blóðprufu eða þegar ættingi greinist.', kedja: ['Járnið safnast hægt upp.', 'Lifrin geymir það lengi vel án þess að bila.'], b: 'Ro 630', r: ['jo_easl'] },
    { id: 'threyta', n: 'Þreyta', p: [0.3, 6.6, 0.6], x: 'Hún er algeng en getur átt margar aðrar orsakir.', kedja: ['Járn hleðst upp í líffærum.', 'Of lítið hepsidín heldur hliðunum opnum.'], b: '', r: ['jo_yfirlit', 'jo_minni'] },
    { id: 'lidir', n: 'Verkir í hnúum', p: [2.88, -1.35, 0.45], x: 'Oftast hnúar vísifingurs og löngutangar. Ökklar geta líka verið sárir.', kedja: ['Kristallar og bólga skemma brjóskið.', 'Járn sest í liðpokann.', 'Of mikið járn er í blóðinu.'], b: 'Ro 630', r: ['jo_yfirlit'] },
    { id: 'hud', n: 'Dekkri húð', p: [2.25, 1.2, 0.3], x: 'Húðin verður brún eða grá, líka án sólar.', kedja: ['Húðin býr til meira melanín.', 'Járn safnast í leðurhúðina.'], b: '347; Ro 630' },
    { id: 'sykur', n: 'Þorsti og tíð þvaglát', p: [0.35, 2.05, 0.45], x: 'Merki um sykursýki.', kedja: ['Blóðsykur hækkar.', 'Insúlín vantar.', 'Járn hefur skemmt brisið.'], b: '347; Ro 629, 630' },
    { id: 'kynhvot', n: 'Minni kynhvöt', p: [0.1, -0.35, 0.5], x: 'Eistun geta líka minnkað.', kedja: ['Kynkirtlarnir fá minni boð.', 'Járn hefur sest í heiladingul.'], b: '347; Ro 630' },
  ],
  maeling: {
    h: 'Hversu mikið af transferríni er með járn?', x: 'Dragðu sleðann. Hátt gildi er oft fyrsta merkið. Ferritín er mælt með og genapróf sýnir hvort HFE-genið er gallað.', b: 'Ro 420, 630', r: ['jo_yfirlit', 'jo_easl'],
    heiti: 'Transferrínmettun', eining: '%', min: 5, max: 100, skref: 1, byrjun: 33,
    bil: [
      { til: 19, n: 'Lágt', litur: '#6a9ae8', x: 'Þetta sést frekar við járnskort.', s: 0 },
      { til: 45, n: 'Eðlilegt', litur: '#4cc88a', x: 'Um þriðjungur sætanna er með járn og nóg pláss er eftir.', s: 0 },
      { til: 60, n: 'Hátt', litur: '#e8c840', x: 'Yfir 45% hjá konum eða 50% hjá körlum vekur grun. Oftast er mælt aftur.', s: 0.25 },
      { til: 80, n: 'Mjög hátt', litur: '#ff8a4a', x: 'Laust járn getur farið að mælast í blóðinu.', s: 0.5 },
      { til: 100, n: 'Næstum fullt', litur: '#c8323a', x: 'Lausa járnið fer beint í lifur, bris og hjarta. Segulómun getur sýnt hversu mikið er í lifrinni.', s: 0.75 },
    ],
  },
  kedja: ['Tvö gölluð HFE-gen', 'Lifrin býr til of lítið hepsidín', 'Þarmarnir hleypa of miklu járni inn', 'Járn sest í líffæri', 'Skorpulifur og sykursýki'],
  lyf: [],
  inngrip: [
    { id: 'blodtaka', n: 'Blóðtaka', hlekkur: 3, an: 3, med: 5, h: 'Járnið fer út með rauðkornunum', x: 'Um hálfur lítri af blóði er tekinn, fyrst oft vikulega. Beinmergurinn sækir járn úr lifrinni til að búa til ný rauðkorn. Þreyta og húðlitur skána oft en liðverkir síður. Ef þetta byrjar fyrir skorpulifur er ævin að jafnaði jafn löng og hjá öðrum.', b: '337; Ro 630; GG 1876', r: ['jo_yfirlit'] },
    { id: 'syra', n: 'Sýruhemjandi lyf', hlekkur: 2, an: 1, med: 6, h: 'Minni sýra, minna járn', x: 'Magasýra hjálpar járni úr grænmeti og korni að leysast upp. Pantóprasól dregur úr sýrunni. Í rannsókn á 30 manns þurfti sjaldnar að taka blóð hjá þeim sem fengu það.', b: 'GG 1079', r: ['jo_ppi'], vissa: 'liklegt' },
    { id: 'rusfertid', n: 'Rúsfertíð', hlekkur: 1, an: 2, med: 7, h: 'Eftirlíking af hepsidíni', x: 'Lyfið binst ferróportíni og lokar hliðunum eins og hepsidín. Í 24 vikur þurftu 16 manns nánast enga blóðtöku. Það er enn í rannsókn og enginn samanburðarhópur var með.', b: '', r: ['jo_rusf'], vissa: 'ovist' },
    { id: 'lifur', n: 'Lifrarígræðsla', hlekkur: 1, an: 4, med: 8, h: 'Ný lifur býr til rétt magn', x: 'Hún er sjaldan gerð, helst vegna lifrarkrabbameins. Eftir hana verður hepsidín eðlilegt og járnið hleðst ekki upp aftur. Það sýnir að gallinn situr í lifrinni en ekki þörmunum.', b: '', r: ['jo_yfirlit'] },
  ],
  tenglar: [['Skorpulifur', '#/sjukdomar/skorpulifur'], ['Járnskortsblóðleysi', '#/sjukdomar/blodleysi'], ['Lifrarkrabbamein', '#/sjukdomar/lifrarkrabbamein'], ['Ómeprasól, sýruhemjandi lyf', '#/lyf/omeprazol']],
  spurn: [
    { q: 'Hvað gerir hepsidín?', o: ['Lokar hliðinu sem hleypir járni úr þarmafrumum', 'Flytur járn í blóði', 'Geymir járn í lifur', 'Losar járn í þvag'], x: 'Það binst ferróportíni og fruman tekur hliðið inn og brýtur það niður.', b: 'Ro 420' },
    { q: 'Hvers vegna safnast járnið upp í stað þess að fara út?', o: ['Líkaminn hefur enga stýrða leið til að losa sig við járn', 'Nýrun halda í járnið', 'Rauðkornin lifa of lengi', 'Lifrin býr járnið til'], x: 'Aðeins 1 til 2 mg tapast á dag, mest með frumum sem flagna af húð og slímhúð.', b: 'Ro 420' },
    { q: 'Hvers vegna veikjast konur yfirleitt seinna en karlar?', o: ['Þær missa járn við blæðingar og meðgöngu', 'Þær fá genið sjaldnar', 'Þær hafa meira hepsidín', 'Lifrin í þeim er stærri'], x: 'Genagallinn er jafn algengur hjá báðum kynjum.', b: 'Ro 630', r: ['jo_yfirlit'] },
    { q: 'Hversu margir af 1.887 Íslendingum voru með arfgenga járnofhleðslu í rannsókn frá 1991?', o: ['7', '0', '70', '190'], x: 'Það eru um 0,4%. Genagallinn er algengastur í Norður-Evrópu og er talinn hafa borist víða með víkingum.', r: ['jo_island', 'jo_vikingar'] },
  ],
  visb: ['52 ára karl er þreyttur og með verki í hnúum vísifingurs og löngutangar.', 'Hann er brúnn þótt hann hafi ekki farið í sól.', 'Blóðsykurinn er hár og lifrin er stækkuð.', 'Transferrínmettun er 88%.'],
}
