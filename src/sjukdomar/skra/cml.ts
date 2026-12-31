import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c890f0', 'Kyrningur með BCR-ABL'], ['#ff9ae0', 'Stofnfruma með BCR-ABL'], ['#ee8a86', 'Forveri rauðkorna'], ['#5228a0', 'Sprengifruma'], ['#ffd87a', 'Blóðflaga']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.8, 0.8, 14], a: [0.4, 0, 0] }
export const cml: Sjukdomur = {
  id: 'cml', n: 'Langvinnt mergfrumuhvítblæði', flokkur: 'krabbi', iBlodi: true, lina: 'Tvö gen renna saman og kyrningum fjölgar stjórnlaust', litur: '#c890f0', leit: 'cml langvinnt kyrningahvítblæði chronic myeloid leukemia myelogenous leukaemia langvarandi hvítblæði fíladelfíulitningur philadelphia bcr-abl kyrningahvítblæði blóðkrabbamein imatinib glivec',
  hvar: {
    h: 'Í stofnfrumu í beinmergnum', x: 'Ein fruma breytist og afkomendur hennar fylla merg, blóð og milta. Smelltu á stað.', b: '347; Ro 446',
    stadir: [
      { id: 'mergur', n: 'Beinmergur', p: [0.95, -2.3, 0.2], hl: 90, lif: ['beinmergur'], d: 8, m: 'Upptökin', an: { h: 'Allar blóðfrumur koma héðan', x: 'Stofnfruma getur orðið að rauðkorni, hvítu blóðkorni eða blóðflögu.', b: '336' }, med: { h: 'Fullur af kyrningum', x: 'Þeir þroskast eðlilega en eru allt of margir.', b: 'Ro 446' } },
      { id: 'milta', n: 'Milta', p: [0.95, 2.75, 0.2], hl: 90, lif: ['milta'], d: 8, m: 'Verður mjög stórt', med: { h: 'Fyllist af forverum blóðfrumna', x: 'Stundum fær hluti miltans ekki nóg blóð og deyr. Það er sárt.', b: 'Ro 446' } },
      { id: 'blod', n: 'Blóð', p: [2.2, 1.15, 0.35], hl: 80, sv: 'blettur', d: 9, m: 'Of mörg hvít blóðkorn', an: { h: '5.000 til 10.000', x: 'Það er eðlilegur fjöldi hvítra blóðkorna í hverjum míkrólítra.', b: '340' }, med: { h: 'Oft yfir 100.000', x: 'Flest eru kyrningar á ýmsum þroskastigum.', b: 'Ro 446' } },
    ],
  },
  bilun: {
    sena: 'Litningaskipti', horn: HORN, lykill: [['#7ab4ff', 'Litningur 9'], ['#ffb45a', 'Litningur 22'], ['#5aa0f0', 'ABL'], ['#f08ab0', 'BCR'], ['#ffe14a', 'Fosfathópur']],
    heil: { h: 'ABL er undir stjórn', x: 'Genið er á litningi 9. Próteinið er kínasi sem hvílir sig þar til boð berst.', b: 'Ro 180' },
    sjuk: { h: 'Litningarnir skiptast á bútum', x: 'ABL lendir við hliðina á BCR á litningi 22. Saman mynda genin kínasa sem slekkur aldrei á sér.', b: 'Ro 174, 180, 446' },
  },
  framvinda: {
    sena: 'Mergur', horn: { fra: [1, 1, 14], a: [0.45, 0, 0] }, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jafnvægi í mergnum', x: 'Frumur skipta sér aðeins þegar vaxtarþættir segja þeim að gera það.', b: '336; Ro 446' },
      { n: 'Upphaf', h: 'Ein stofnfruma með BCR-ABL', x: 'Hún þarf ekki lengur boð að utan til að fjölga sér. Fólk finnur ekkert.', b: 'Ro 446' },
      { n: 'Stöðugur fasi', h: 'Kyrningar fylla merg og blóð', x: 'Þetta skeið er hægfara. Um 90% greinast í stöðugum fasa.', b: 'Ro 446–447', r: ['cml_yfir'] },
      { n: 'Hröðunarfasi', h: 'Nýjar stökkbreytingar', x: 'Rauðkornum og blóðflögum fækkar og óþroskuðum frumum fjölgar. Um helmingur fór í gegnum þetta skeið áður en lyfin komu.', b: 'Ro 447' },
      { n: 'Bráðafasi', h: 'Líkist bráðahvítblæði', x: 'Óþroskaðar sprengifrumur taka yfir. Hjá um 70% líkjast þær forverum kyrninga en hjá 30% eitilfrumum.', b: 'Ro 447' },
    ],
    smatt: 'Stigin sýna gang sjúkdómsins án meðferðar. Þá lifði helmingur í um þrjú ár. Nú halda lyf flestum í stöðugum fasa og fækka hvítblæðisfrumunum mjög.',
  },
  einkenni: [
    { id: 'threyta', n: 'Þreyta', p: [0.1, 6.4, 0.8], x: 'Hún kemur hægt. Margir finna ekkert og greinast í venjulegri blóðprufu.', kedja: ['Rauðkornin verða færri.', 'Kyrningar taka pláss í mergnum.', 'BCR-ABL rekur þá áfram.'], b: '347; Ro 447', r: ['cml_yfir'] },
    { id: 'thyngsli', n: 'Þyngsli vinstra megin í kvið', p: [0.95, 2.75, 0.6], x: 'Fólk verður stundum fljótt satt.', kedja: ['Stórt milta þrýstir á magann.', 'Miltað fyllist af blóðfrumum.', 'Kyrningum fjölgar stjórnlaust.'], b: 'Ro 446–447' },
    { id: 'thyngd', n: 'Þyngdartap', p: [-0.1, 0.9, 0.85], x: 'Nætursviti og hiti geta fylgt.', kedja: ['Líkaminn brennir meiru.', 'Mjög margar frumur skipta sér í einu.'], b: '347; Ro 447' },
    { id: 'verkur', n: 'Skyndilegur verkur undir rifjum', p: [1.15, 3.1, 0.5], x: 'Hann er vinstra megin og versnar stundum við djúpan andardrátt.', kedja: ['Hluti miltans deyr.', 'Blóðið nær ekki til alls miltans.', 'Miltað er orðið of stórt.'], b: 'Ro 446' },
  ],
  maeling: {
    h: 'Hvað staðfestir greininguna?', x: 'BCR-ABL finnst hjá öllum með sjúkdóminn.', b: 'Ro 446–447',
    lidir: [
      { id: 'hvit', n: 'Hvít blóðkorn', heil: '5.000 til 10.000 í hverjum míkrólítra.', x: 'Oft fleiri en 100.000. Þar eru kyrningar á öllum þroskastigum.', b: '340; Ro 446', s: 0.5 },
      { id: 'gen', n: 'BCR-ABL í blóði', heil: 'Það finnst ekki.', x: 'Genaprófið greinir sjúkdóminn frá sýkingu, sem getur líka fjölgað hvítum blóðkornum mikið. Sama próf sýnir síðar hvernig lyfin verka.', b: 'Ro 447', r: ['imeln'], s: 0.5 },
      { id: 'spreng', n: 'Sprengifrumur', heil: 'Engar í blóði.', x: 'Fyrst eru þær oftast færri en 5% í blóðinu. Þegar þær ná 20% er komið í bráðafasa.', b: 'Ro 446', r: ['cml_yfir'], s: 1 },
    ],
  },
  kedja: ['Litningar 9 og 22 skiptast á bútum', 'BCR-ABL sendir stöðug vaxtarboð', 'Kyrningum fjölgar stjórnlaust', 'Nýjar stökkbreytingar og bráðafasi'],
  lyf: [{ id: 'imatinib', skref: 'Kínasinn', hlekkur: 1 }],
  inngrip: [
    { id: 'kinasa', n: 'Kínasahemlar', hlekkur: 1, an: 2, med: 5, h: 'Mergurinn jafnar sig', x: 'Ímatíníb var fyrsta lyfið af þessari gerð. Um 83% voru á lífi eftir tíu ár. Áður dóu 10 til 20% á hverju ári en nú 1 til 2%.', r: ['imlangt', 'cml_yfir'] },
    { id: 'haetta', n: 'Lyfjum hætt undir eftirliti', hlekkur: 2, an: 2, med: 6, h: 'Sumir halda árangrinum', x: 'Hjá um helmingi þeirra sem höfðu lengi haft nær ekkert BCR-ABL kom sjúkdómurinn ekki aftur á tveimur árum.', r: ['cml_stopp'] },
    { id: 'skipti', n: 'Stofnfrumuskipti', hlekkur: 3, an: 4, med: 7, h: 'Nýr mergur frá gjafa', x: 'Notað þegar lyfin hætta að verka. Um 56% voru á lífi eftir fimm ár í rannsókn á 383 manns.', b: 'Ro 447', r: ['masouridi22'] },
  ],
  spurn: [
    { q: 'Hvað er Fíladelfíulitningurinn?', o: ['Styttur litningur 22 með BCR-ABL', 'Auka eintak af litningi 21', 'Litningur sem vantar', 'Kynlitningur með galla'], x: 'Litningar 9 og 22 skiptust á bútum.', b: 'Ro 174' },
    { q: 'Hvað gerir BCR-ABL próteinið?', o: ['Sendir stöðug vaxtarboð', 'Lagar DNA', 'Flytur súrefni', 'Drepur bakteríur'], x: 'Það er kínasi sem slekkur aldrei á sér.', b: 'Ro 180, 446' },
    { q: 'Hvernig er þetta ólíkt bráðahvítblæði?', o: ['Frumurnar þroskast en eru of margar', 'Frumurnar þroskast aldrei', 'Engin hvít blóðkorn eru í blóðinu', 'Aðeins börn fá það'], x: 'Það breytist þó í bráðafasanum.', b: 'Ro 431, 446' },
    { q: 'Af hverju finnur fólk þyngsli í kviðnum?', o: ['Miltað er orðið stórt', 'Maginn er tómur', 'Nýrun eru bólgin', 'Lifrin er horfin'], x: 'Það fyllist af forverum blóðfrumna.', b: 'Ro 446–447' },
  ],
  visb: ['Venjuleg blóðprufa sýndi óvart mjög mörg hvít blóðkorn.', 'Þyngsli eru undir rifjunum vinstra megin.', 'Tveir litningar hafa skipst á bútum.', 'Fyrsta markvissa kínasalyfið var búið til við mér.'],
}
