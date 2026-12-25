import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffd45a', 'Boð til heilans'], ['#5ab0ff', 'Boð frá heilanum'], ['#d07aff', 'Serótónín'], ['#6cb8f0', 'Vatn']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const idraolga: Sjukdomur = {
  id: 'idraolga', n: 'Iðraólga', flokkur: 'melting', lina: 'Taugar þarmsins og heilinn magna boð hvor frá öðrum', litur: '#e0a0ff', leit: 'ibs irritable bowel syndrome ristill ristilkrampar magaverkur uppþemba niðurgangur hægðatregða heilkenni iðraólguheilkenni',
  hvar: {
    h: 'Í samspili þarms og heila', x: 'Iðraólga er heilkenni. Þarmurinn lítur eðlilega út en boðin á milli hans og heilans eru breytt. Smelltu á stað.', b: 'Ro 580', r: ['ibs_may'],
    stadir: [
      { id: 'ristill', n: 'Ristill', p: [0.85, 0.9, 0.3], hl: 90, lif: ['fallristill'], m: 'Næmar taugar', an: { h: 'Þensla finnst varla', x: 'Loft og hægðir fara um ristilinn án þess að við tökum eftir því.', b: 'GG 1339' }, med: { h: 'Eðlileg þensla verður sár', x: 'Taugarnar svara miklu sterkar en áður. Hreyfingar þarmsins verða líka ójafnar.', b: 'GG 1339', r: ['ibs_ras'] } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Tekur við og svarar', med: { h: 'Boðin ganga í báðar áttir', x: 'Heilinn skynjar verkinn og sendir boð til baka. Streita getur þannig kveikt á einkennum.', r: ['ibs_may', 'ibs_ras'] } },
    ],
  },
  bilun: {
    sena: 'Idrataug', horn: HORN, lykill: LYKILL,
    heil: { h: 'Loftbóla vekur litla athygli', x: 'Veggurinn þenst aðeins út. Nokkur boð fara til heilans og hann gerir lítið úr þeim.', b: 'GG 1339' },
    sjuk: { h: 'Sama loftbóla veldur verk', x: 'Taugarnar eru orðnar ofurnæmar og senda miklu fleiri boð. Svörin frá heilanum trufla hreyfingar þarmsins.', b: 'GG 1339', r: ['ibs_may'] },
  },
  framvinda: {
    sena: 'Idrataug', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jafnar hreyfingar', x: 'Bylgjur ýta innihaldinu áfram og vatn sogast upp á leiðinni.', b: '477' },
      { n: 'Kveikjan', h: 'Sýking eða streita', x: 'Iðraólga byrjar stundum eftir magapest eða álag. Oft finnst engin ein skýring.', b: 'GG 1339', r: ['ibs_ras'] },
      { n: 'Næmar taugar', h: 'Boðin magnast', x: 'Sýkingin er farin en taugarnar geta setið eftir ofurnæmar. Serótónín úr þarmaveggnum á líklega þátt í því.', b: 'GG 1339, 1340', r: ['ibs_may', 'ibs_ras'] },
      { n: 'Hraður þarmur', h: 'Niðurgangur', x: 'Innihaldið fer svo hratt í gegn að vatnið nær ekki að sogast upp.', b: '479; GG 1339' },
      { n: 'Hægur þarmur', h: 'Hægðatregða', x: 'Innihaldið situr lengi og missir of mikið vatn. Sumir fá þetta til skiptis.', b: '479; GG 1339' },
    ],
    smatt: 'Þetta er ekki föst röð. Einkennin koma í köstum og breytast með tímanum. Um 5 til 10% fólks eru með iðraólgu og hún er algengari hjá konum.',
  },
  einkenni: [
    { id: 'verkur', n: 'Kviðverkir', p: [-0.35, -0.2, 0.2], x: 'Þeir koma aftur og aftur og tengjast breyttum hægðum.', kedja: ['Heilinn skynjar eðlilega þenslu sem verk.', 'Taugar í þarmaveggnum senda of mörg boð.', 'Þær eru orðnar ofurnæmar.'], b: 'GG 1339', r: ['ibs_may'] },
    { id: 'thensla', n: 'Uppþemba', p: [0.05, 0.5, 0.75], x: 'Þetta er algengasta einkennið. Um 96% fólks með iðraólgu nefna það.', kedja: ['Kviðurinn virðist þaninn.', 'Lítið magn af lofti finnst mikið.', 'Taugarnar eru næmar.'], r: ['ibs_ras'] },
    { id: 'haegdir', n: 'Breyttar hægðir', p: [-0.35, -0.6, 0.3], x: 'Niðurgangur, hægðatregða eða hvort tveggja til skiptis.', kedja: ['Of mikið eða of lítið vatn verður eftir í hægðunum.', 'Þarmurinn hreyfist of hratt eða of hægt.', 'Taugaboðin til vöðvanna eru ójöfn.'], b: '479; GG 1339' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Greiningin byggist á einkennunum. Engin mæling sýnir iðraólgu.', b: 'Ro 580',
    lidir: [
      { id: 'speglun', n: 'Ristilspeglun', heil: 'Slímhúðin lítur eðlilega út.', x: 'Hún lítur líka eðlilega út í iðraólgu, bæði með berum augum og í smásjá. Það skilur hana frá bólgusjúkdómum í þörmum.', b: 'Ro 580', s: 1 },
      { id: 'utiloka', n: 'Annað útilokað', heil: 'Engin merki um aðra skýringu.', x: 'Við langvarandi niðurgang er leitað að glútenóþoli, mjólkursykursóþoli, sýkingu, bólgu og krabbameini.', b: 'Ro 580', s: 1 },
    ],
  },
  kedja: ['Sýking, streita eða erfðir', 'Taugar þarmsins verða næmar', 'Þarmurinn hreyfist ójafnt', 'Verkur og breyttar hægðir'],
  lyf: [{ id: 'loperamid', skref: 'Þarmurinn', hlekkur: 2 }],
  spurn: [
    { q: 'Hvað sést oftast í ristilspeglun í iðraólgu?', o: ['Eðlileg slímhúð', 'Djúp sár', 'Mörg æxli', 'Þrengsli eftir örvef'], x: 'Einkennin eru raunveruleg þótt vefurinn líti eðlilega út.', b: 'Ro 580' },
    { q: 'Af hverju veldur venjuleg loftbóla verk?', o: ['Taugar þarmsins eru ofurnæmar', 'Loftið er eitrað', 'Þarmurinn er rofinn', 'Loftbólan er alltaf miklu stærri'], x: 'Þenslan er sú sama en boðin til heilans eru fleiri.', b: 'GG 1339' },
    { q: 'Af hverju verða hægðir harðar þegar þarmurinn er hægur?', o: ['Of mikið vatn sogast upp', 'Of lítið vatn sogast upp', 'Fita safnast í þær', 'Bakteríurnar hverfa'], x: 'Þær eru lengur í ristlinum og vatnið sogast upp allan tímann.', b: '479' },
    { q: 'Hvaða boðefni í þarmi tengist bæði hreyfingum og næmi?', o: ['Serótónín', 'Insúlín', 'Melatónín', 'Adrenalín'], x: 'Frumur í þarmaveggnum losa það á taugaenda.', b: 'RD 221; GG 1340', r: ['ibs_may'] },
  ],
  visb: ['Kona á þrítugsaldri hefur lengi verið með kviðverki sem koma og fara.', 'Stundum er niðurgangur, stundum hægðatregða.', 'Þetta versnar í prófatíð.', 'Blóðprufur og ristilspeglun eru eðlilegar.'],
}
