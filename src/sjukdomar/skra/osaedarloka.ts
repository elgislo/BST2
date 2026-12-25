import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e8ae98', 'Lokublað'], ['#efdfb4', 'Kalk'], ['#ff7a6a', 'Þrýstingur í slegli'], ['#8ad0ff', 'Þrýstingur í ósæð'], ['#ffb04a', 'Munurinn']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const osaedarloka: Sjukdomur = {
  id: 'osaedarloka', n: 'Ósæðarlokuþrengsli', flokkur: 'hjarta', lina: 'Kalk stífnar í dyrunum út úr hjartanu', litur: '#f6c49a', leit: 'aortic stenosis ósæðarþrengsli hjartaloka hjartalokur hjartaóhljóð kalk yfirlið lokuskipti tavi',
  hvar: {
    h: 'Í lokunni út í ósæð', x: 'Allt blóð til líkamans fer um þessa loku. Smelltu á stað.', b: '356; Ro 389',
    stadir: [
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: 100, lif: ['hjarta'], m: 'Lokan stífnar', an: { h: 'Þrjú þunn lokublöð', x: 'Þau opnast þegar slegillinn slær og lokast á eftir svo blóðið renni ekki til baka.', b: '356' }, med: { h: 'Kalk í lokublöðunum', x: 'Þau opnast illa og vinstri slegillinn þarf að þrýsta fastar.', b: 'Ro 390' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Yfirlið', med: { h: 'Yfirlið er viðvörun', x: 'Það bendir til þess að hjartað ráði ekki lengur við þrengslin.', b: 'Ro 390' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -80, lif: ['lungu'], m: 'Mæði', med: { h: 'Blóð safnast upp', x: 'Þegar vinstri hluti hjartans bilar hækkar þrýstingur í lungnaæðunum og vökvi síast út.', b: 'Gu 269' } },
    ],
  },
  bilun: {
    sena: 'Lokan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Lokan opnast upp á gátt', x: 'Þrýstingurinn er nær sá sami báðum megin meðan slegillinn dælir.', b: '356; Ro 390' },
    sjuk: { h: 'Slegillinn þrýstir í gegnum mjótt op', x: 'Þrýstingurinn í sleglinum er miklu hærri en í ósæðinni. Munurinn er litaður á línuritinu.', b: 'Gu 267; Ro 390' },
  },
  framvinda: {
    sena: 'Lokan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Um 4 cm² op', x: 'Lokan opnast og lokast um 40 milljón sinnum á ári.', b: 'Ro 389, 390' },
      { n: 'Hersli', h: 'Kalk sest í lokublöðin', x: 'Álag, blóðfita, háþrýstingur og bólga skemma þau smám saman, líkt og í æðakölkun. Opið er enn nógu stórt.', b: 'Ro 389, 390' },
      { n: 'Þrengsli', h: 'Lokublöðin stífna', x: 'Kalkhnúðar hlaðast upp á þeirri hlið sem snýr að ósæðinni og hindra að lokan opnist.', b: 'Ro 390' },
      { n: 'Þykkur slegill', h: 'Hjartað bætir það upp', x: 'Opið er orðið 0,5 til 1 cm². Vöðvinn þykknar og getur náð 200 mmHg þrýstingi eða meira. Oft finnst ekkert.', b: 'Ro 390' },
      { n: 'Hjartað þreytist', h: 'Einkennin koma', x: 'Brjóstverkur, yfirlið eða mæði sýna að vöðvinn hefur ekki undan. Þá versna horfurnar hratt ef lokan er ekki lagfærð.', b: 'Ro 390' },
    ],
    smatt: 'Hjá flestum er kalk í lokunni einkennalaust. Þau sem fæðast með tvö lokublöð í stað þriggja fá oft þrengsli fyrr, um 40 til 50 ára.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur fyrir brjósti', p: [0.2, 3.95, 0.8], x: 'Kemur oft við áreynslu.', kedja: ['Hjartavöðvinn fær ekki nóg súrefni.', 'Þykkur veggur þarf meira blóð.', 'Slegillinn vinnur á móti þröngri loku.'], b: 'Ro 390' },
    { id: 'yfirlid', n: 'Yfirlið', p: [0.4, 7.2, 0.4], x: 'Getur komið við áreynslu og er alltaf ástæða til að leita læknis.', kedja: ['Heilinn fær of lítið blóð um stund.', 'Hjartað getur ekki aukið dælinguna.', 'Opið er of þröngt.'], b: 'Ro 390; Gu 269' },
    { id: 'maedi', n: 'Mæði', p: [-0.95, 3.9, 0.45], x: 'Fyrst við áreynslu, síðar jafnvel í hvíld.', kedja: ['Vökvi síast út í lungun.', 'Þrýstingur hækkar í lungnaæðum.', 'Slegillinn tæmir sig ekki nógu vel.'], b: 'Gu 269; Ro 390' },
    { id: 'ekkert', n: 'Engin einkenni', p: [0.05, 5.6, 0.6], x: 'Óhljóð í hlustun er oft fyrsta vísbendingin.', kedja: ['Hjartað dælir áfram eðlilegu magni.', 'Þykkari veggur bætir þrengslin upp.'], b: 'Ro 390; Gu 267' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Læknir hlustar fyrst. Svo er lokan mæld.', b: 'Gu 267, 268',
    lidir: [
      { id: 'hljod', n: 'Hjartahljóð', heil: 'Tvö skýr hljóð þegar lokurnar skellast aftur.', x: 'Hrjúft og hátt óhljóð meðan slegillinn slær. Blóðið þeytist um mjótt op og iðan titrar.', b: 'Gu 267, 268', s: 1 },
      { id: 'op', n: 'Stærð opsins', heil: 'Um 4 cm².', x: 'Í alvarlegum þrengslum 0,5 til 1 cm².', b: 'Ro 390', s: 1 },
      { id: 'thrystingur', n: 'Þrýstingsmunur', heil: 'Nánast enginn munur á slegli og ósæð.', x: 'Slegillinn getur þurft yfir 200 mmHg á meðan þrýstingur í ósæð er eðlilegur.', b: 'Ro 390; Gu 267', s: 1 },
    ],
  },
  kedja: ['Kalk sest í lokublöðin', 'Lokan opnast illa', 'Vinstri slegillinn þykknar', 'Hjartað hefur ekki undan'],
  lyf: [],
  inngrip: [
    { id: 'thraeding', n: 'Loka með þræðingu', hlekkur: 1, an: 3, med: 5, h: 'Ný loka innan í þeirri gömlu', x: 'Samanbrotin loka er þrædd um æð upp í hjartað og þanin út. Í samanburði við opna aðgerð fylgdu henni færri heilaslög og dauðsföll fyrstu tvö árin, en oftar áverkar á æðum og þörf fyrir gangráð.', r: ['os_tavi'] },
    { id: 'adgerd', n: 'Opin hjartaaðgerð', hlekkur: 1, an: 4, med: 5, h: 'Gamla lokan tekin', x: 'Hjarta- og lungnavél sér um blóðrásina á meðan. Þegar opið er orðið eðlilegt þarf slegillinn ekki lengur að yfirvinna þrengslin.', b: 'Gu 271, 272', r: ['os_tavi'] },
  ],
  spurn: [
    { q: 'Af hverju þykknar vinstri slegillinn?', o: ['Hann þarf að þrýsta blóði um þrengra op', 'Hann fær of mikið kalk úr fæðu', 'Blóðið er of þunnt', 'Hægri slegillinn hættir að slá'], x: 'Vöðvinn stækkar þegar álagið eykst.', b: 'Gu 268; Ro 390' },
    { q: 'Hvenær heyrist óhljóðið?', o: ['Meðan slegillinn slær', 'Aðeins á milli slaga', 'Þegar andað er inn', 'Aldrei'], x: 'Þá þeytist blóðið um þrengslin.', b: 'Gu 267, 268' },
    { q: 'Hvaða þrjú einkenni vara við?', o: ['Brjóstverkur, yfirlið og mæði', 'Hósti, hiti og útbrot', 'Kláði, þorsti og bjúgur', 'Höfuðverkur, ógleði og sviti'], x: 'Þau sýna að hjartað ræður ekki lengur við þrengslin.', b: 'Ro 390' },
    { q: 'Hvað á kalkmyndun í lokunni sameiginlegt með æðakölkun?', o: ['Blóðfita, háþrýstingur og bólga ýta undir', 'Hún er smitandi', 'Hún kemur aðeins í börn', 'Hún læknast með kalki'], x: 'Ferlin virðast vera náskyld.', b: 'Ro 389' },
  ],
  visb: ['Áttræð manneskja er orðin þreklaus í stigum.', 'Hún leið út af í brekku.', 'Læknir heyrir hrjúft óhljóð þegar hjartað slær.', 'Ómskoðun sýnir kalk í loku út í ósæð.'],
}
