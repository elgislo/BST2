import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e0b428', 'Þvag'], ['#b0544a', 'Vöðvi í blöðruvegg'], ['#ff7a9a', 'Boð um að blaðran sé full'], ['#4cc8b4', 'Hömlun frá heila'], ['#ffd24a', 'Asetýlkólín']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const ofvirkbladra: Sjukdomur = {
  id: 'ofvirkbladra', n: 'Ofvirk blaðra', flokkur: 'nyru', iBlodi: false, lina: 'Þörfin kemur snöggt þó blaðran sé ekki full', litur: '#e0b428', leit: 'ofvirk þvagblaðra overactive bladder oab bráð þvagþörf þvagleki bráðaþvagleki tíð þvaglát detrusor urgency incontinence næturþvaglát',
  hvar: {
    h: 'Blaðran, mænan og heilinn', x: 'Ofvirk blaðra er safn einkenna sem getur átt sér nokkrar skýringar. Um einn af hverjum fimm fullorðnum lýsir þeim. Smelltu á stað.', r: ['oab_tidni', 'oab_yfir'],
    stadir: [
      { id: 'bladra', n: 'Þvagblaðra', p: [0.1, -0.3, 0.55], hl: -90, lif: ['thvagbladra'], d: 8, m: 'Þörfin kemur snöggt', an: { h: 'Teygist og geymir', x: 'Þrýstingurinn hækkar lítið þó 200 til 300 ml safnist fyrir.', b: 'Gu 309; 517' }, med: { h: 'Kippist við hálffull', x: 'Vöðvinn í veggnum dregst saman áður en blaðran er orðin full.', b: 'RD 178', r: ['oab_yfir'] } },
      { id: 'maena', n: 'Neðsti hluti mænu', p: [0.05, 0.6, -0.2], hl: 95, sv: 'blettur', d: 9, m: 'Viðbragðið', an: { h: 'Hér er þvaglátaviðbragðið', x: 'Taugar úr spjaldhluta mænu bera boð frá blöðrunni og til hennar.', b: 'Gu 308, 309; TG 74' }, med: { h: 'Boðin magnast', x: 'Ein tilgátan er að mænan svari of sterkt þó boðin frá blöðrunni séu venjuleg.', r: ['oab_naemi'] } },
      { id: 'heili', n: 'Heili', p: [0.1, 7.3, 0.6], hl: 95, sv: 'blettur', d: 9, m: 'Minni hömlun', an: { h: 'Heldur aftur af viðbragðinu', x: 'Þess vegna getur fólk beðið þar til hentar.', b: 'Gu 310' }, med: { h: 'Hemillinn dofnar með aldri', x: 'Myndir af heilanum sýna minni virkni á svæðum sem halda aftur af blöðrunni.', r: ['oab_aldur'] } },
    ],
  },
  bilun: {
    sena: 'Bradbladra', horn: HORN, lykill: LYKILL,
    heil: { h: 'Fyllist í friði', x: 'Þrýstingurinn helst lágur þar til blaðran er tæmd.', b: 'Gu 309; 518' },
    sjuk: { h: 'Kippir í hálffullri blöðru', x: 'Hver kippur sést sem toppur á þrýstimælinum og honum fylgir snögg þörf.', b: 'Gu 309; RD 178', r: ['oab_yfir'] },
  },
  framvinda: {
    sena: 'Bradbladra', horn: HORN, lykill: LYKILL, heiti: 'Hvað gerist?',
    stig: [
      { n: 'Heilbrigt', h: 'Heilinn ræður tímanum', x: 'Teygjunemar í veggnum láta vita þegar 200 til 400 ml hafa safnast. Heilinn heldur viðbragðinu niðri þangað til.', b: '518; Gu 310' },
      { n: 'Næm boð', h: 'Boðin byrja snemma', x: 'Þekjan í blöðrunni losar boðefni þegar teygist á henni og æsir skyntaugar. Ef þær eru of næmar finnst blaðran full of snemma.', r: ['oab_yfir', 'oab_aldur'] },
      { n: 'Kippir', h: 'Vöðvinn dregst saman', x: 'Asetýlkólín sest á M3-viðtaka og vöðvinn kippist við. Kippurinn teygir á nemunum og kallar á næsta kipp.', b: 'Gu 309; RD 178' },
      { n: 'Bráð þörf', h: 'Getur ekki beðið', x: 'Blaðran er tæmd hálffull, oft meira en átta sinnum á sólarhring.', r: ['oab_naemi'] },
      { n: 'Leki', h: 'Hringvöðvinn gefur eftir', x: 'Kippurinn verður sterkari en vöðvinn sem heldur þvagrásinni lokaðri. Hjá um þriðjungi fylgir leki.', b: 'Gu 310', r: ['oab_btx'] },
    ],
    smatt: 'Myndin sýnir leiðirnar hverja á eftir annarri en þær fara ekki alltaf saman. Margir með einkennin mælast aldrei með kippi í vöðvanum. Eftir skaða á mænu eða heilastofni getur hömlunin líka rofnað og þá tæmist blaðran af litlu tilefni.',
  },
  einkenni: [
    { id: 'thorf', n: 'Snögg þörf', p: [0.1, -0.3, 0.6], x: 'Hún kemur fyrirvaralaust og erfitt er að bíða.', kedja: ['Heilinn fær sterk boð um fulla blöðru.', 'Vöðvinn kippist við eða skyntaugar eru of næmar.', 'Blaðran er samt ekki full.'], r: ['oab_naemi', 'oab_yfir'] },
    { id: 'tid', n: 'Tíð þvaglát', p: [0.15, -0.45, 0.6], x: 'Oftast er miðað við meira en átta skipti á sólarhring.', kedja: ['Lítið þvag kemur í hvert sinn.', 'Blaðran er tæmd hálffull.', 'Þörfin kom of snemma.'], r: ['oab_naemi'] },
    { id: 'nott', n: 'Vaknar til að pissa', p: [0.1, 7.1, 0.8], x: 'Svefninn slitnar. Þetta verður algengara með aldri og getur líka átt sér aðrar skýringar.', kedja: ['Þörfin vekur.', 'Blaðran sendir boð þó lítið sé í henni.'], b: '518', r: ['oab_aldur'] },
    { id: 'leki', n: 'Þvagleki', p: [0.05, -0.85, 0.5], x: 'Kemur á leiðinni á klósettið. Leki við hósta eða hlátur er önnur gerð og heitir áreynsluþvagleki.', kedja: ['Þvagrásin opnast.', 'Kippurinn er sterkari en hringvöðvinn.', 'Hömlun frá heila dugar ekki.'], b: '518; Gu 310', r: ['oab_btx'] },
  ],
  maeling: {
    h: 'Hvað er kannað?', x: 'Lýsing á einkennunum skiptir mestu. Fyrst þarf að útiloka sýkingu, steina og aðrar skýringar.', r: ['oab_aldur'],
    lidir: [
      { id: 'dagbok', n: 'Dagbók í þrjá daga', heil: 'Færri en átta skipti á sólarhring.', x: 'Skráð er hvenær er pissað, hvenær þörfin er bráð og hvort lekur.', r: ['oab_btx2', 'oab_naemi'], s: 0.75 },
      { id: 'thvag', n: 'Þvagprufa', heil: 'Engar bakteríur og ekkert blóð.', x: 'Hún er oftast líka hrein hér. Bakteríur myndu benda á sýkingu.', b: '516', r: ['oab_aldur'], s: 0.25 },
      { id: 'thryst', n: 'Þrýstingur í blöðru', heil: 'Hækkar lítið fyrr en við 300 til 400 ml.', x: 'Toppar geta sést meðan blaðran fyllist. Þeir mælast þó ekki hjá öllum.', b: 'Gu 309', r: ['oab_yfir'], s: 0.5 },
    ],
  },
  kedja: ['Taugar í blöðrunni verða of næmar', 'Hömlun frá heila dugar ekki', 'Asetýlkólín berst til vöðvans', 'Vöðvinn kippist við hálffullur', 'Snögg þörf og stundum leki'],
  lyf: [{ id: 'solifenacin', skref: 'Blaðran', hlekkur: 2 }],
  inngrip: [
    { id: 'thjalfun', n: 'Blöðruþjálfun', hlekkur: 1, an: 3, med: 5, h: 'Lengra á milli ferða', x: 'Tíminn á milli klósettferða er lengdur smátt og smátt. Hún gæti hjálpað en rannsóknirnar eru fáar og veikar.', r: ['oab_thjalf'], vissa: 'ovist' },
    { id: 'm3', n: 'Andkólínvirk lyf', hlekkur: 2, an: 3, med: 6, h: 'Viðtakinn er upptekinn', x: 'Sólífenacín og skyld lyf sitja á M3-viðtökum vöðvans. Sams konar viðtakar eru í munnvatnskirtlum og því er munnþurrkur algengur.', b: 'RD 178, 185; GG 231', r: ['solicoch'] },
    { id: 'b3', n: 'Mírabegron', hlekkur: 3, an: 3, med: 7, h: 'Vöðvinn fær boð um að slaka á', x: 'Lyfið kveikir á β₃-viðtökum sem slaka á vöðvanum meðan blaðran fyllist. Munnþurrkur er sjaldgæfari en hjartsláttur getur orðið hraðari.', b: 'RD 204, 207', r: ['oab_mira'] },
    { id: 'btx', n: 'Bótúlíneitur í vöðvann', hlekkur: 2, an: 4, med: 8, h: 'Taugin losar ekki asetýlkólín', x: 'Efninu er sprautað í vegginn í gegnum þvagrásina. Lekum fækkaði um 2,65 á dag en 0,87 á lyfleysu. Sumir gátu ekki tæmt blöðruna um tíma og sýkingar voru algengari en af töflum.', b: 'RD 192', r: ['oab_btx', 'oab_btx2'] },
    { id: 'tibial', n: 'Raförvun á sköflungstaug', hlekkur: 0, an: 3, med: 9, h: 'Boð úr fætinum róa viðbragðið', x: 'Nál við ökklann örvar taug sem á rætur í sama hluta mænunnar og blaðran. Einkennin minnkuðu meira en við sýndarmeðferð.', r: ['oab_tibial'] },
  ],
  spurn: [
    { q: 'Hvað einkennir ofvirka blöðru mest?', o: ['Snögg þörf sem erfitt er að fresta', 'Sviði við þvaglát', 'Blóð í þvagi', 'Verkur í síðu'], x: 'Hinum einkennunum fylgja oft sýking eða steinar.', r: ['oab_naemi'] },
    { q: 'Hvaða boðefni lætur blöðruvöðvann dragast saman?', o: ['Asetýlkólín', 'Dópamín', 'Insúlín', 'Melatónín'], x: 'Það sest aðallega á M3-viðtaka.', b: 'RD 178' },
    { q: 'Hvað gerir heilinn meðan blaðran fyllist?', o: ['Heldur þvaglátaviðbragðinu niðri', 'Stöðvar nýrun', 'Tæmir blöðruna jafnt og þétt', 'Ekkert'], x: 'Viðbragðið sjálft er í mænunni en heilinn ræður hvenær það fær að klárast.', b: 'Gu 310' },
    { q: 'Leki við hósta eða hlátur heitir', o: ['Áreynsluþvagleki', 'Bráðaþvagleki', 'Yfirflæðisleki', 'Ofvirk blaðra'], x: 'Þá hækkar þrýstingurinn í kviðnum. Kippur í blöðrunni er önnur skýring.', b: '518' },
  ],
  visb: ['Ég skipulegg búðarferðina eftir því hvar klósettin eru.', 'Þvagprufan er hrein.', 'Þörfin kemur á nokkrum sekúndum þegar lykillinn fer í skrána.', 'Vöðvinn í blöðrunni kippist við þó hún sé hálftóm.'],
}
