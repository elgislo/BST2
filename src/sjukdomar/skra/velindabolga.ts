import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e0a898', 'Þekja vélinda'], ['#e8744e', 'Rauðkyrningur'], ['#f2ead8', 'Hvítar skellur'], ['#d8a860', 'Matur'], ['#8c6cb0', 'Bandvefsfruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const velindabolga: Sjukdomur = {
  id: 'velindabolga', n: 'Vélindabólga', flokkur: 'melting', iBlodi: false, lina: 'Rauðkyrningar safnast í vélindað svo matur situr fastur', litur: '#e8744e', leit: 'vélindabólga af völdum rauðkyrninga eósínófíl vélindabólga eosinophilic esophagitis eoe esophagitis oesophagitis fæðuofnæmi kyngingarörðugleikar matur stendur í',
  hvar: {
    h: 'Í slímhúð vélindans', x: 'Bakflæði er algengasta ástæða vélindabólgu og á sína eigin síðu. Hér er fjallað um gerðina þar sem ónæmiskerfið bregst við mat. Smelltu á stað.', b: 'Ro 560–561',
    stadir: [
      { id: 'velinda', n: 'Vélinda', p: [0.05, 4.3, 0.3], hl: 90, lif: ['velinda'], m: 'Rauðkyrningar safnast', an: { h: 'Lagskipt flöguþekja', x: 'Hún þolir vel núning frá mat. Venjulega eru engir rauðkyrningar í henni.', b: '462; Ro 560', r: ['eoe_nejm'] }, med: { h: 'Bólga eftir endilöngu', x: 'Hún er líka langt frá maganum. Þannig þekkist hún frá bakflæði.', b: 'Ro 561' } },
      { id: 'tharmar', n: 'Fæðan', p: [0.05, 6.1, 0.75], hl: 90, sv: 'blettur', d: 8, m: 'Kveikjan', med: { h: 'Mjólk, hveiti og egg', x: 'Þessar fæðutegundir koma oftast við sögu. Ofnæmisfrumur í vélindanu svara próteinum úr þeim.', b: 'Ja 603', r: ['eoe_jama'] } },
      { id: 'ofnaemi', n: 'Önnur ofnæmi', p: [0.1, 6.45, 0.8], hl: -90, sv: 'blettur', d: 9, m: 'Fylgjast oft að', med: { h: 'Exem, frjókornaofnæmi og astmi', x: 'Margir með þessa vélindabólgu eru líka með ofnæmissjúkdóm.', b: 'Ro 561', r: ['eoe_nejm'] } },
    ],
  },
  bilun: {
    sena: 'Velindad', horn: HORN, lykill: LYKILL,
    heil: { h: 'Sléttur og víður gangur', x: 'Veggurinn gefur eftir þegar bitinn fer hjá.', b: '462' },
    sjuk: { h: 'Stífur gangur með hringjum', x: 'Rauðkyrningar fylla þekjuna og örvefur stífnar undir henni. Þurr biti getur setið fastur.', b: 'Ro 561', r: ['eoe_nejm'] },
  },
  framvinda: {
    sena: 'Velindad', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þétt þekja', x: 'Frumurnar liggja þétt saman og prótein úr mat komast ekki á milli þeirra.', b: 'Ro 560', r: ['eoe_nejm'] },
      { n: 'Kveikja', h: 'Prótein úr mat kemst inn', x: 'Þekjan verður gisin. Ónæmisfrumur svara matnum eins og ofnæmisvaka og senda boð.', b: 'Ja 603', r: ['eoe_nejm'] },
      { n: 'Söfnun', h: 'Rauðkyrningar streyma að', x: 'Þeir smjúga úr æðum upp í þekjuna. Þar safnast þeir í hvítar skellur.', b: 'Ro 561', r: ['eoe_nejm'] },
      { n: 'Hringir', h: 'Rákir og hringir', x: 'Slímhúðin bólgnar og bandvefur þéttist undir henni.', r: ['eoe_nejm'] },
      { n: 'Þrenging', h: 'Matur situr fastur', x: 'Eftir langvinna bólgu verður vélindað þröngt og stíft. Hjá þeim sem höfðu haft einkenni í meira en 21 ár voru þrengsli hjá 52%.', r: ['eoe_jama'] },
    ],
    smatt: 'Fleira getur valdið bólgu í vélinda: töflur sem festast þar, mjög heitir drykkir, áfengi, reykingar, geislar og sýkingar hjá fólki með veikar varnir. Dæmi um sýkingar eru hvítsveppur og herpes.',
  },
  einkenni: [
    { id: 'kynging', n: 'Erfitt að kyngja', p: [0.05, 4.9, 0.45], x: 'Algengasta einkennið hjá fullorðnum. Meira en 7 af hverjum 10 finna fyrir því.', kedja: ['Bitinn kemst hægt niður.', 'Vélindað er stíft og þröngt.', 'Bólga hefur staðið lengi.'], b: 'Ro 561', r: ['eoe_jama'] },
    { id: 'fastur', n: 'Matur situr fastur', p: [0.05, 4.1, 0.5], x: 'Af þeim sem þurfa bráðaspeglun til að losa mat er um helmingur með þennan sjúkdóm.', kedja: ['Bitinn stoppar við þrengsli.', 'Hringir og örvefur þrengja ganginn.'], r: ['eoe_jama'] },
    { id: 'haegt', n: 'Borðar mjög hægt', p: [0.05, 6.1, 0.8], x: 'Fólk tyggur lengi, velur mjúkan mat og drekkur mikið með. Þess vegna líða að meðaltali sjö ár fram að greiningu.', kedja: ['Það venst á að forðast þurran mat.', 'Harðir bitar festast.'], r: ['eoe_jama'] },
    { id: 'born', n: 'Uppköst hjá börnum', p: [0.5, 2.5, 0.8], x: 'Ung börn borða illa, kasta upp og þyngjast hægt.', kedja: ['Vélindað er bólgið og ert.', 'Ónæmiskerfið svarar próteinum úr mat.'], b: 'Ro 561', r: ['eoe_jama'] },
  ],
  maeling: {
    h: 'Hvernig finnst hún?', x: 'Bæði þarf einkenni og sýni úr vélindanu. Aðrar skýringar þarf að útiloka.', r: ['eoe_jama'],
    lidir: [
      { id: 'speglun', n: 'Speglun', heil: 'Ljós og slétt slímhúð.', x: 'Hringir, langar rákir, hvítar skellur, bjúgur og þrengsli. Hjá sumum lítur vélindað samt eðlilega út.', r: ['eoe_nejm'], s: 0.75 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Engir rauðkyrningar í þekjunni.', x: 'Miðað er við að minnsta kosti 15 rauðkyrninga í einu sjónsviði smásjár.', b: 'Ro 561', r: ['eoe_jama'], s: 0.5 },
      { id: 'vidd', n: 'Vídd og teygja', heil: 'Veggurinn þenst jafnt út.', x: 'Belgur í vélindanu mælir hve stífur veggurinn er.', r: ['eoe_jama'], s: 1 },
    ],
  },
  kedja: ['Prótein úr mat kemst inn í þekjuna', 'Rauðkyrningar safnast fyrir', 'Örvefur myndast undir þekjunni', 'Vélindað þrengist og matur festist'],
  lyf: [{ id: 'omeprazol', skref: 'Dælan', hlekkur: 1 }, { id: 'budesonid', skref: 'Viðtakinn', hlekkur: 1 }],
  inngrip: [
    { id: 'faedi', n: 'Fæðu sleppt', hlekkur: 0, an: 3, med: 5, h: 'Kveikjan fjarlægð', x: 'Mjólk, hveiti, eggjum, soja, hnetum og fiski er sleppt og einu bætt við í senn undir eftirliti. Rauðkyrningum fækkaði nóg hjá um 68%.', r: ['eoe_jama'] },
    { id: 'sterar', n: 'Sterar sem er kyngt', hlekkur: 1, an: 3, med: 6, h: 'Rauðkyrningarnir hverfa', x: 'Tafla leysist upp í munninum og lyfið berst niður vélindað með munnvatni. Eftir sex vikur voru 58% bæði einkennalaus og bólgulaus en enginn á lyfleysu.', r: ['eoe_bude'] },
    { id: 'dupi', n: 'Dúpílúmab', hlekkur: 1, an: 3, med: 7, h: 'Boðin komast ekki að', x: 'Mótefnið sest á viðtaka fyrir boðefnin IL-4 og IL-13. Bólgan hjaðnaði hjá um 60% en 5% á lyfleysu.', r: ['eoe_dupi'] },
    { id: 'utvikkun', n: 'Útvíkkun', hlekkur: 3, an: 4, med: 8, h: 'Þrengslin teygð', x: 'Belgur er þaninn út í þrengslunum. Um 95% leið betur á eftir en bólgan sjálf er óbreytt.', r: ['eoe_jama', 'eoe_nejm'] },
  ],
  spurn: [
    { q: 'Hvaða frumur einkenna þessa gerð vélindabólgu?', o: ['Rauðkyrningar', 'Daufkyrningar', 'Rauðkorn', 'Blóðflögur'], x: 'Þeir eru að minnsta kosti 15 í einu sjónsviði smásjár.', b: 'Ro 561', r: ['eoe_jama'] },
    { q: 'Hvað kveikir oftast bólguna?', o: ['Prótein úr mat', 'Magasýra', 'Veira', 'Kaldir drykkir'], x: 'Mjólk, hveiti og egg koma oftast við sögu.', b: 'Ja 603', r: ['eoe_jama'] },
    { q: 'Hver er algengasta ástæða vélindabólgu yfir höfuð?', o: ['Bakflæði', 'Sveppasýking', 'Geislameðferð', 'Fæðuofnæmi'], x: 'Magasýran skemmir þekjuna.', b: 'Ro 560' },
    { q: 'Af hverju dregst greining oft í mörg ár?', o: ['Fólk lagar sig að og borðar hægt og mjúkt', 'Engin rannsókn finnur hana', 'Hún veldur engum einkennum', 'Hún er bara hjá öldruðum'], x: 'Að meðaltali líða sjö ár.', r: ['eoe_jama'] },
  ],
  visb: ['Ég er þrisvar sinnum algengari hjá körlum.', 'Hann drekkur alltaf vatn með hverjum bita.', 'Mörg okkar eru líka með astma eða frjókornaofnæmi.', 'Speglun sýnir hringi og hvítar skellur í vélindanu.'],
}
