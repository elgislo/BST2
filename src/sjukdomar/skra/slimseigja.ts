import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8dffa8', 'Klóríð'], ['#ffd08a', 'Natríum'], ['#7ad0ff', 'Vatn'], ['#d2d676', 'Slím'], ['#3fae5a', 'Bakteríur'], ['#f0e4c0', 'Bólgufruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const slimseigja: Sjukdomur = {
  id: 'slimseigja', n: 'Slímseigjusjúkdómur', flokkur: 'ondun', lina: 'Gölluð klóríðrás gerir slímið seigt', litur: '#c9d06a', leit: 'cystic fibrosis cf cftr slímseigja erfðasjúkdómur saltur sviti',
  hvar: {
    h: 'Ein rás í mörgum líffærum', x: 'Rásin CFTR hleypir klóríði í gegnum þekjufrumur. Þegar hún bilar þykknar slím í lungum, brisi og þörmum. Smelltu á stað.', b: '452; Ro 223; RD 68',
    stadir: [
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -80, lif: ['lungu'], m: 'Seigt slím', an: { h: 'Bifhárin sópa', x: 'Bifhár flytja slím með ryki og bakteríum upp úr loftvegunum.', b: 'Ja 44' }, med: { h: 'Sýkingar aftur og aftur', x: 'Slímið situr fast og bakteríur setjast að. Lungun ráða mestu um horfurnar.', b: 'Ro 224, 226; Ja 44' } },
      { id: 'bris', n: 'Bris', p: [0.35, 2.05, 0.35], hl: 95, lif: ['bris'], m: 'Gangar stíflast', an: { h: 'Meltir fituna', x: 'Ensím renna um ganga út í skeifugörnina.', b: '467' }, med: { h: 'Ensímin komast ekki út', x: 'Hjá 85 til 90% vantar svo mikið af ensímum að fita og prótein meltast illa.', b: 'Ro 224, 226' } },
      { id: 'sviti', n: 'Svitakirtlar', p: [0.1, 7.5, 0.75], hl: 90, sv: 'blettur', d: 9, m: 'Saltur sviti', an: { h: 'Saltið er tekið aftur', x: 'Hér flytur CFTR klóríð úr svitanum inn í líkamann.', b: 'Ro 223' }, med: { h: 'Saltið verður eftir', x: 'Svitinn verður óvenju saltur. Foreldrar taka stundum fyrst eftir því.', b: 'Ro 223, 226' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.75, 0.6], hl: -90, lif: ['lifur'], d: 9, m: 'Gallgangar stíflast', med: { h: 'Kemur seint fram', x: 'Alvarlegur lifrarskaði verður hjá innan við 10%.', b: 'Ro 226' } },
    ],
  },
  bilun: {
    sena: 'Loftvegur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Vatnið eltir saltið', x: 'Klóríð fer út um CFTR og vatn fylgir. Bifhárin hafa vökva til að slá í og slímið berst burt.', b: 'Ro 223; RD 67; Ja 44' },
    sjuk: { h: 'Yfirborðið þornar', x: 'Klóríð kemst ekki út og of mikið natríum sogast inn með vatninu. Slímið þornar og bifhárin sitja föst.', b: 'Ro 223, 225; Ja 44' },
  },
  framvinda: {
    sena: 'Loftvegur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þunnt slím á ferð', x: 'Ryk og bakteríur festast í slíminu og berast upp.', b: 'Ja 44' },
      { n: 'Rásin bilar', h: 'Galli í báðum genum', x: 'Algengasta stökkbreytingin gerir próteinið örlítið rangt í laginu. Fruman eyðir því áður en það kemst í himnuna.', b: 'Ro 224; Al 509' },
      { n: 'Seigt slím', h: 'Færibandið stoppar', x: 'Vökvalagið hverfur og slímið límist við bifhárin.', b: 'Ro 225; Ja 44' },
      { n: 'Sýking', h: 'Bakteríurnar fara ekki', x: 'Pseudomonas aeruginosa getur sest að í lungunum fyrir fullt og allt. Í Bandaríkjunum fengu 14% slíka sýkingu á ári árið 2003 en 6% árið 2012.', b: 'Ro 225, 226', r: ['crull18'] },
      { n: 'Langvinn bólga', h: 'Loftvegirnir skemmast', x: 'Bólgan víkkar berkjurnar og skemmir þær til frambúðar.', b: 'Ro 225, 227' },
    ],
    smatt: 'Sjúkdómurinn erfist víkjandi. Það þarf gallað gen frá báðum foreldrum. Um 1 af 3200 fæddum er með hann þar sem hann er algengastur. Fólk lifir mun lengur með hann nú en áður.',
  },
  einkenni: [
    { id: 'hosti', n: 'Þrálátur hósti', p: [0.05, 4.9, 0.5], x: 'Með þykku slími.', kedja: ['Slímið situr fast í loftvegunum.', 'Vökvalagið undir því er þornað.', 'Klóríð kemst ekki út um CFTR.'], b: 'Ro 226; Ja 44' },
    { id: 'thyngd', n: 'Þyngist illa', p: [0.35, 2.05, 0.35], x: 'Hægðir verða miklar og fituríkar.', kedja: ['Fita meltist illa.', 'Ensím komast ekki úr brisinu.', 'Seigt slím stíflar gangana.'], b: 'Ro 224, 226' },
    { id: 'salt', n: 'Saltur sviti', p: [0.1, 7.5, 0.75], x: 'Húðin er sölt á bragðið.', kedja: ['Klóríð og natríum verða eftir í svitanum.', 'CFTR í svitagöngum tekur þau ekki aftur inn.'], b: 'Ro 223, 226' },
    { id: 'ofrjo', n: 'Ófrjósemi hjá körlum', p: [0.05, -0.7, 0.5], x: 'Hjá um 95% karla.', kedja: ['Sáðrásina vantar oft báðum megin.', 'Genið CFTR er gallað.'], b: 'Ro 226' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Svitinn segir söguna og genin staðfesta hana.', b: 'Ro 226',
    lidir: [
      { id: 'sviti', n: 'Svitapróf', heil: 'Lítið klóríð í svita.', x: 'Klóríðið mælist hátt oftar en einu sinni.', b: 'Ro 226', s: 0.5 },
      { id: 'gen', n: 'Erfðapróf', heil: 'Að minnsta kosti eitt heilt CFTR-gen.', x: 'Stökkbreyting finnst í báðum genum. Yfir 2.000 afbrigði af geninu eru þekkt en þau valda ekki öll sjúkdómi.', b: 'Ro 224, 226', r: ['depaolis23'], s: 0.5 },
      { id: 'hrakar', n: 'Hrákasýni', heil: 'Engar sjúkdómsvaldandi bakteríur.', x: 'Pseudomonas, Staphylococcus aureus og Haemophilus influenzae eru algengastar.', b: 'Ro 225', s: 1 },
    ],
  },
  kedja: ['CFTR-genið er gallað', 'Klóríð og vatn komast ekki út', 'Slímið verður seigt', 'Bakteríur og bólga skemma lungun'],
  lyf: [],
  inngrip: [
    { id: 'dnasi', n: 'Slímið þynnt', hlekkur: 2, an: 3, med: 5, h: 'Uppgangurinn verður þynnri', x: 'Dornasi alfa er ensím sem andað er að sér. Slímið losnar þá betur.', b: 'GG 1057' },
    { id: 'syklalyf', n: 'Sýklalyf', hlekkur: 3, an: 3, med: 6, h: 'Bakteríunum fækkar', x: 'Flúorókínólón eru meðal lyfja sem ná til Pseudomonas. Slímið er áfram seigt.', b: 'RD 671' },
  ],
  spurn: [
    { q: 'Hvað flytur CFTR-rásin?', o: ['Klóríð', 'Kalsíum', 'Glúkósa', 'Súrefni'], x: 'Vatnið fylgir klóríðinu.', b: 'RD 67, 68; Ro 223' },
    { q: 'Hvers vegna er svitinn saltur?', o: ['Svitagöngin taka saltið ekki aftur inn', 'Fólk borðar of mikið salt', 'Nýrun hætta að virka', 'Svitinn gufar hraðar upp'], x: 'Í svitagöngum á CFTR að flytja klóríð inn.', b: 'Ro 223' },
    { q: 'Hvernig erfist sjúkdómurinn?', o: ['Víkjandi, gallað gen frá báðum foreldrum', 'Ríkjandi, eitt gallað gen nægir', 'Aðeins með Y-litningi', 'Hann erfist ekki'], x: 'Sá sem ber eitt gallað gen er ekki veikur.', b: 'Ro 223, 224' },
    { q: 'Hvað verður oftast um próteinið í algengustu stökkbreytingunni?', o: ['Fruman eyðir því áður en það kemst í himnuna', 'Það opnast og lokast aldrei aftur', 'Það flytur kalíum í staðinn', 'Það fer út í blóðið'], x: 'Það er örlítið rangt í laginu og gæðaeftirlit frumunnar stöðvar það.', b: 'Al 509; Ro 224' },
  ],
  visb: ['Barn þyngist illa þótt það borði vel.', 'Það fær lungnasýkingar aftur og aftur.', 'Slímið er þykkt og seigt.', 'Foreldrarnir taka eftir að húðin er sölt á bragðið.'],
}
