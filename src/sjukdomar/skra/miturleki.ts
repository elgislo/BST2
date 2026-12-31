import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c98a72', 'Lokublað'], ['#d8b49a', 'Sinastrengur'], ['#d02a32', 'Blóð á réttri leið'], ['#ffa040', 'Blóð sem lekur til baka']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const miturleki: Sjukdomur = {
  id: 'miturleki', n: 'Míturlokuleki', flokkur: 'hjarta', lina: 'Lokan bungar upp og blóð lekur til baka', litur: '#ff9a7a', leit: 'mitral regurgitation prolapse framfall míturloku míturloka hjartaloka lokuleki sinastrengur marfan óhljóð gáttatif hjartabilun',
  hvar: {
    h: 'Á milli vinstri gáttar og slegils', x: 'Míturlokan á að halda blóðinu í sleglinum þegar hann slær. Smelltu á stað.', b: '356; Ro 390',
    stadir: [
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: 100, lif: ['hjarta'], m: 'Lokan lekur', an: { h: 'Lokan heldur', x: 'Sinastrengir halda í brúnir lokublaðanna svo þau fari ekki upp í gáttina.', b: '356' }, med: { h: 'Hluti blóðsins fer í öfuga átt', x: 'Í hverju slagi sprautast blóð úr sleglinum aftur upp í gáttina.', b: 'Gu 268; Ro 391' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -80, lif: ['lungu'], m: 'Blóð safnast upp', med: { h: 'Þrýstingurinn nær til lungna', x: 'Lungnaæðarnar tæmast í vinstri gáttina. Þegar þrýstingur hækkar þar getur vökvi síast út í lungun.', b: 'Gu 269' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Tappi er sjaldgæfur', med: { h: 'Tappi úr gáttinni', x: 'Í sjaldgæfum tilfellum myndast blóðtappi í vinstri gátt og berst til heilans.', b: 'Ro 391' } },
    ],
  },
  bilun: {
    sena: 'Miturleki', horn: HORN, lykill: LYKILL,
    heil: { h: 'Allt blóðið fer út í ósæð', x: 'Lokublöðin mætast þegar slegillinn slær. Strengirnir strekkjast og halda þeim niðri.', b: '356' },
    sjuk: { h: 'Lokublaðið flettist upp', x: 'Strengur er slitinn og ekkert heldur í brúnina. Blóðið fer tvær leiðir í hverju slagi.', b: 'Ro 390, 391' },
  },
  framvinda: {
    sena: 'Miturleki', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þunn blöð sem mætast', x: 'Lokan lokast þétt og ekkert blóð fer til baka.', b: '356' },
      { n: 'Framfall', h: 'Blöðin bunga upp í gáttina', x: 'Þau eru stór, þykk og gúmmíkennd og strengirnir langir og þunnir. Þetta er kallað míturlokuframfall. Flestir finna aldrei fyrir því en sumir fá hjartsláttarónot eða verk í brjósti.', b: 'Ro 390', r: ['mitl_fre'] },
      { n: 'Leki', h: 'Blöðin ná ekki alveg saman', x: 'Blóð sprautast upp í gáttina og heyrist sem blásandi óhljóð.', b: 'Ro 390, 391; Gu 268' },
      { n: 'Strengur slitnar', h: 'Lekinn eykst snögglega', x: 'Brúnin sem strengurinn hélt í sveiflast laus upp í gáttina.', b: 'Ro 390, 391', r: ['mitl_sur'] },
      { n: 'Hjartað stækkar', h: 'Gátt og slegill þenjast', x: 'Sama blóðið er dælt aftur og aftur. Gáttin gefur eftir og þá er gáttatif algengt. Hjartabilun getur fylgt.', b: 'Gu 269; Ro 391' },
    ],
    smatt: 'Lokan getur líka lekið þótt blöðin séu heil. Það gerist þegar slegillinn víkkar, til dæmis eftir hjartadrep, og brúnirnar ná ekki lengur saman.',
  },
  einkenni: [
    { id: 'maedi', n: 'Mæði', p: [-0.95, 3.9, 0.45], x: 'Kemur fyrst við áreynslu.', kedja: ['Vökvi síast út í lungun.', 'Þrýstingur hækkar í lungnaæðum.', 'Gáttin fær blóð úr báðum áttum.', 'Míturlokan lekur.'], b: 'Gu 269; Ro 391' },
    { id: 'slattur', n: 'Hjartsláttarónot', p: [0.2, 3.95, 0.8], x: 'Hjartað slær óreglulega eða fastar en venjulega.', kedja: ['Rafboðin í gáttinni ruglast.', 'Gáttin hefur þanist út.', 'Blóð sprautast upp í hana í hverju slagi.'], b: 'Ro 390; Gu 269' },
    { id: 'threyta', n: 'Þreyta', p: [0.95, -2.3, 0.2], x: 'Kemur þegar lekinn er mikill.', kedja: ['Vöðvarnir fá of lítið blóð við áreynslu.', 'Minna fer út í ósæðina.', 'Hluti blóðsins fer til baka í hverju slagi.'], b: 'Gu 269' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Lekinn heyrist oft löngu áður en hann veldur einkennum.', b: 'Ro 390; Gu 268',
    lidir: [
      { id: 'smellur', n: 'Smellur í miðju slagi', heil: 'Tvö hljóð og þögn á milli.', x: 'Hann heyrist þegar slakir strengir og stór blöð strekkjast skyndilega.', b: 'Ro 390', s: 0.4 },
      { id: 'ohljod', n: 'Blásandi óhljóð', heil: 'Ekkert óhljóð.', x: 'Heyrist á meðan slegillinn slær, best yst við hjartabroddinn.', b: 'Gu 267, 268', s: 1 },
      { id: 'omun', n: 'Ómskoðun', heil: 'Blöðin mætast fyrir neðan lokuhringinn.', x: 'Sýnir hvort blöðin bunga upp fyrir hringinn. Þegar hjá 3.491 manns var skoðað þannig voru um 2,4% með framfall.', r: ['mitl_fre'], s: 0.8 },
    ],
  },
  kedja: ['Bandvefurinn í lokunni er slakur', 'Blöðin bunga upp og strengir slitna', 'Blóð lekur upp í gáttina', 'Gátt og slegill þenjast'],
  lyf: [],
  inngrip: [
    { id: 'vidgerd', n: 'Viðgerð á lokunni', hlekkur: 1, an: 4, med: 5, h: 'Blöðin mætast aftur', x: 'Skurðlæknir setur nýja strengi, lagar blaðið og styrkir hringinn. Í einni athugun á fólki með laust lokublað lifðu fleiri og færri fengu hjartabilun ef gert var við snemma. Fólkinu var ekki raðað af handahófi í hópa.', r: ['mitl_sur'] },
    { id: 'klemma', n: 'Klemma með þræðingu', hlekkur: 2, an: 4, med: 6, h: 'Brúnirnar eru klemmdar saman', x: 'Klemman fer upp um bláæð í nára og alla leið í hjartað. Hún heldur blöðunum saman í miðjunni og blóðið fer niður sitt hvorum megin. Hjá um 9 af hverjum 10 varð lekinn í mesta lagi miðlungsmikill.', r: ['mitl_klem'] },
  ],
  spurn: [
    { q: 'Hvenær lekur blóð til baka um míturlokuna?', o: ['Þegar slegillinn slær', 'Þegar slegillinn fyllist', 'Aðeins við innöndun', 'Þegar gáttin dregst saman'], x: 'Þá er þrýstingurinn miklu hærri í sleglinum en í gáttinni.', b: 'Gu 268' },
    { q: 'Hvað gera sinastrengirnir?', o: ['Halda lokublöðunum svo þau fari ekki upp í gáttina', 'Draga slegilinn saman', 'Senda rafboð til hjartans', 'Opna ósæðarlokuna'], x: 'Ef strengur slitnar getur brúnin flest upp í gáttina.', b: '356; Ro 390, 391' },
    { q: 'Af hverju þenst vinstri gáttin?', o: ['Hún fær blóð bæði frá lungum og slegli', 'Hún fær ekkert blóð', 'Kalk sest í vegginn', 'Hún slær of hægt'], x: 'Blóðið sem lekur upp bætist við það sem kemur frá lungunum.', b: 'Gu 269' },
    { q: 'Hvað á við um flesta sem eru með míturlokuframfall?', o: ['Þeir finna ekkert fyrir því', 'Þeir þurfa aðgerð strax', 'Þeir hafa fengið gigtsótt', 'Þeir eru með stíflaðar kransæðar'], x: 'Um 3% fá alvarlega fylgikvilla. Séu vægari atvik talin með eru þeir fleiri: um 20% á tíu árum í rannsókn á 833 manns.', b: 'Ro 390', r: ['avierinos02'] },
  ],
  visb: ['Læknir heyrir smell í miðju slagi.', 'Óhljóðið er blásandi og heyrist best yst við hjartabroddinn.', 'Bandvefur er slakari en hann á að vera.', 'Lokublöð bunga upp í vinstri gátt.'],
}
