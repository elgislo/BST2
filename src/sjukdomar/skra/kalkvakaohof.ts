import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f0c83c', 'PTH (kalkvaki)'], ['#f0ece0', 'Kalsíum'], ['#d8607a', 'Beinæta'], ['#c07a30', 'Stækkaður kalkkirtill']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const kalkvakaohof: Sjukdomur = {
  id: 'kalkvakaohof', n: 'Kalkvakaóhóf', flokkur: 'efnaskipti', iBlodi: true, lina: 'Kalkkirtill losar of mikið PTH og kalsíum hækkar í blóði', litur: '#e0a83c', leit: 'kalkvakaóhóf kalkvakaofseyting kalkkirtlar kalkkirtill pth kalsíum kalk hyperparathyroidism nýrnasteinar beinþynning cinacalcet',
  hvar: {
    h: 'Fjórir litlir kirtlar aftan á skjaldkirtlinum', x: 'Hormónið þeirra heitir PTH eða kalkvaki. Það verkar á bein og nýru. Smelltu á stað.', b: '317–318',
    stadir: [
      { id: 'kirtlar', n: 'Kalkkirtlar', p: [0.1, 5.3, 0.1], hl: 90, lif: ['skjaldkirtill'], d: 6, m: 'Einn þeirra stækkar', an: { h: 'Fjórir kirtlar', x: 'Þeir losa PTH þegar kalsíum lækkar í blóði.', b: '121; 318' }, med: { h: 'Oftast eitt góðkynja æxli', x: 'Í 75–80% tilvika er æxlið í einum kirtli. Hinir eru eðlilegir eða rýrir.', b: 'Ro 736' } },
      { id: 'bein', n: 'Bein', p: [0.85, -2.6, 0.2], hl: 90, sv: 'blettur', d: 9, m: 'Missa kalk', med: { h: 'Beinæturnar vinna of mikið', x: 'Börkur beinsins þynnist og það brotnar frekar.', b: 'Ro 737; Gu 968' } },
      { id: 'nyru', n: 'Nýru', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], d: 8, m: 'Hætta á steinum', med: { h: 'Meira kalsíum í þvagi', x: 'Kalsíumfosfat fellur út og myndar steina.', b: 'Gu 968' } },
      { id: 'heili', n: 'Heili', p: [0.05, 6.9, 0.2], hl: -90, lif: ['heili'], d: 8, m: 'Þreyta og depurð', med: { h: 'Taugakerfið hægir á sér', x: 'Mikið kalsíum dregur úr virkni tauga og vöðva.', b: 'Gu 968; Ro 737' } },
    ],
  },
  bilun: {
    sena: 'Kalkkirtilsaexli', horn: HORN, lykill: LYKILL,
    heil: { h: 'Kalsíum stýrir kirtlunum', x: 'Viðtakar á kirtilfrumunum finna kalsíum. Þegar nóg er af því losnar lítið PTH.', b: 'Gu 965; 318' },
    sjuk: { h: 'Kirtillinn hættir ekki', x: 'Æxlið losar PTH þótt kalsíum sé hátt. Beinæturnar losa þá enn meira kalsíum.', b: 'Gu 967; Ro 737', r: ['kal_farald'] },
  },
  framvinda: {
    sena: 'Kalkkirtilsaexli', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'PTH losnar þegar kalsíum lækkar', x: 'Það örvar beinætur, heldur kalsíum inni í nýrunum og virkjar D-vítamín.', b: '121; 318' },
      { n: 'Hnútur', h: 'Fruma í einum kirtli fjölgar sér', x: 'Breytingar í genum eins og MEN1 ýta undir vöxtinn. Krabbamein er aðeins um 1% tilvika.', b: 'Ro 736' },
      { n: 'Dulið', h: 'Kalsíum hækkar án einkenna', x: 'Á Vesturlöndum finnst þetta oftast fyrir tilviljun í blóðprufu.', b: 'Ro 737', r: ['kal_yfir'] },
      { n: 'Einkenni', h: 'Steinar, þreyta og þynnri bein', x: 'Hægðatregða, slappir vöðvar og depurð geta líka fylgt.', b: 'Ro 737; Gu 968' },
      { n: 'Alvarlegt', h: 'Holur í beinum', x: 'Beinin brotna við lítið högg. Þetta sést sjaldan núna því flestir greinast snemma.', b: 'Gu 968; Ro 737' },
    ],
    smatt: 'Kalkkirtlarnir geta líka stækkað vegna nýrnabilunar. Þá er kalsíum lágt en ekki hátt og oftast stækka fleiri en einn kirtill.',
  },
  einkenni: [
    { id: 'steinar', n: 'Nýrnasteinar', p: [0.55, 2.2, 0.1], x: 'Sár verkur í síðu þegar steinn fer af stað.', kedja: ['Kalsíumfosfat fellur út í þvagi.', 'Nýrun losa mikið kalsíum.', 'Kalsíum er hátt í blóðinu.'], b: 'Gu 968' },
    { id: 'brot', n: 'Beinbrot', p: [2.55, -0.75, 0.4], x: 'Beinið í framhandleggnum þynnist oft mest.', kedja: ['Beinið verður þunnt.', 'Beinætur brjóta það niður.', 'Of mikið PTH örvar þær.'], b: 'Gu 968', r: ['kal_yfir'] },
    { id: 'haegd', n: 'Hægðatregða', p: [0.02, 1.2, 0.7], x: 'Kviðverkir og lystarleysi geta fylgt.', kedja: ['Þarmarnir hreyfast hægar.', 'Taugar og vöðvar svara verr.', 'Kalsíum er hátt í blóðinu.'], b: 'Gu 968; Ro 737' },
    { id: 'threyta', n: 'Þreyta og slappleiki', p: [-1.0, 3.6, 0.4], x: 'Vöðvarnir verða máttlitlir og lundin þyngist.', kedja: ['Taugakerfið vinnur hægar.', 'Kalsíum er hátt í blóðinu.', 'PTH losnar án afláts.'], b: 'Gu 968; Ro 737' },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Blóðprufa sýnir hátt kalsíum. Næst þarf að vita hvort kalkkirtlarnir valda því.', b: 'Ro 737', r: ['kal_yfir'],
    lidir: [
      { id: 'pth', n: 'Kalsíum og PTH', heil: 'Þegar kalsíum hækkar lækkar PTH.', x: 'Hér er kalsíum hátt og PTH lækkar samt ekki. Fosfat er oft lágt.', b: 'Ro 737', s: 0.5 },
      { id: 'skann', n: 'Ísótópaskann', heil: 'Enginn kirtill sker sig úr.', x: 'Geislavirkt efni safnast í stækkaða kirtilinn. Þá veit skurðlæknirinn hvar hann er.', b: 'Ro 736', r: ['kal_yfir'], s: 0.75 },
      { id: 'dxa', n: 'Beinþéttnimæling', heil: 'Beinin eru þétt.', x: 'Þynningin er oft mest í framhandlegg en hryggurinn heldur sér betur.', r: ['kal_yfir'], s: 1 },
    ],
  },
  kedja: ['Kalkkirtill stækkar', 'Of mikið PTH losnar', 'Bein missa kalsíum', 'Kalsíum hækkar í blóði'],
  lyf: [{ id: 'alendronat', skref: 'Beinætan', hlekkur: 2 }],
  inngrip: [
    { id: 'adgerd', n: 'Skurðaðgerð', hlekkur: 0, an: 3, med: 5, h: 'Stækkaði kirtillinn er tekinn', x: 'Þetta er eina lækningin. Hún tekst í meira en 95% tilvika hjá vönum skurðlækni. Beinin þéttast aftur og hætta á steinum minnkar.', r: ['kal_yfir', 'kal_leid'] },
    { id: 'cinacalcet', n: 'Cinacalcet', hlekkur: 1, an: 3, med: 6, h: 'Viðtakinn verður næmari', x: 'Kirtillinn skynjar meira kalsíum en er í blóðinu og losar minna PTH. Kalsíum varð eðlilegt hjá 73%. Beinin þéttast ekki af lyfinu.', b: 'GG 1297; RD 474', r: ['kal_cin', 'kal_yfir'] },
  ],
  spurn: [
    { q: 'Hvað er óeðlilegt við blóðprufuna?', o: ['Kalsíum er hátt og PTH lækkar ekki', 'Kalsíum er lágt og PTH lágt', 'Bæði kalsíum og PTH vantar', 'Fosfat er mjög hátt'], x: 'Hátt kalsíum ætti að slökkva á kalkkirtlunum.', b: 'Ro 737' },
    { q: 'Hvað er algengasta orsökin?', o: ['Góðkynja æxli í einum kirtli', 'Krabbamein í kalkkirtli', 'Of mikið kalk í mat', 'Skortur á skjaldkirtilshormóni'], x: 'Góðkynja æxli er orsökin í 85–95% tilvika en krabbamein í um 1%.', b: 'Ro 736' },
    { q: 'Hvaðan kemur aukna kalsíumið aðallega?', o: ['Úr beinum', 'Úr vöðvum', 'Úr lifur', 'Úr lungum'], x: 'Beinætur leysa upp beinið og kalsíum fer í blóðið. Nýrun halda líka meiru inni.', b: '121; Gu 967–968' },
    { q: 'Hvað gerir cinacalcet?', o: ['Gerir viðtakann næmari fyrir kalsíum', 'Bindur kalsíum í þörmum', 'Drepur beinætur', 'Fjarlægir kirtilinn'], x: 'Kirtillinn heldur að kalsíum sé hærra og losar minna PTH.', b: 'RD 474' },
  ],
  visb: ['Ég finnst oft fyrir tilviljun í blóðprufu.', 'Ég er mun algengara hjá konum en körlum.', 'Ég get gefið nýrnasteina og þunn bein.', 'Lítill kirtill aftan á skjaldkirtlinum losar of mikið PTH.'],
}
