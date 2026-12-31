import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#b088c8', 'Taugafruma'], ['#ffe27a', 'Virk taugamót'], ['#ffae5a', 'Beta-amýlóíð'], ['#d88a48', 'Skella'], ['#4ad8e8', 'Tau-flækja'], ['#8fd08a', 'Örtróð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1.2, 0.8, 14], a: [0.45, 0, 0] }
export const alzheimer: Sjukdomur = {
  id: 'alzheimer', n: 'Alzheimer', flokkur: 'heili', lina: 'Skellur, flækjur og glötuð taugamót', litur: '#ffae5a', leit: 'alzheimer heilabilun minni amýlóíð tau',
  hvar: {
    h: 'Byrjar þar sem minnið verður til', x: 'Alzheimer er algengasta orsök heilabilunar hjá eldra fólki. Skaðinn breiðist út um heilann á mörgum árum. Smelltu á stað.', b: '262; Ro 836, 838',
    stadir: [
      { id: 'dreki', n: 'Dreki', p: [0.25, 6.86, 0.1], hl: 100, lif: ['heili'], m: 'Minnið bregst', an: { h: 'Ný minni', x: 'Drekinn og börkurinn næst honum þurfa að virka svo nýjar minningar festist.', b: 'Ro 838' }, med: { h: 'Skaðinn byrjar hér', x: 'Fyrst í berki við drekann, svo í drekanum sjálfum. Þess vegna hverfa nýlegar minningar fyrst.', b: '262; Ro 838' } },
      { id: 'borkur', n: 'Heilabörkur', p: [-0.3, 7.6, 0.4], hl: -90, lif: ['heili'], m: 'Rýrnar', an: { h: 'Skilningur og tal', x: 'Tengslasvæði barkarins vinna úr skynjun, máli og hugsun.', b: '259' }, med: { h: 'Fellingarnar þynnast', x: 'Heilabörkurinn rýrnar og holrúmin í heilanum stækka. Hreyfi- og skynsvæði sleppa lengi.', b: 'Ro 838' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.95, 0.45], hl: -80, lif: ['lungu'], m: 'Lungnabólga', med: { h: 'Fylgikvilli á lokastigi', x: 'Fólk sem er orðið rúmliggjandi fær oft lungnabólgu. Hún er algeng dánarorsök.', b: '262; Ro 836' } },
    ],
  },
  bilun: {
    sena: 'Heilaborkur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Frumurnar tala saman', x: 'Boðin berast um ótal taugamót. Lítið er af beta-amýlóíði á milli frumnanna.', b: 'Ro 837' },
    sjuk: { h: 'Skellur úti og flækjur inni', x: 'Beta-amýlóíð hleðst í skellur á milli frumna. Inni í þeim flækist próteinið tau. Taugamót hverfa og frumur deyja.', b: 'Ro 837, 838' },
  },
  framvinda: {
    sena: 'Heilaborkur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þétt net', x: 'Ensím klippa próteinið APP í himnu frumunnar. Oftast verður til búturinn sem er skaðlaus.', b: 'Ro 837' },
      { n: 'Amýlóíð', h: 'Búturinn safnast fyrir', x: 'Þegar APP er klippt á öðrum stað verður til beta-amýlóíð. Litlir kekkir þess trufla taugamótin.', b: 'Ro 837' },
      { n: 'Flækjur', h: 'Tau losnar', x: 'Tau styður við flutningsbrautir í símanum. Það fær á sig of mikið af fosfati, losnar og flækist saman.', b: 'Ro 837, 838' },
      { n: 'Taugamót hverfa', h: 'Netið gisnar', x: 'Örtróð safnast að skellunum og bólga magnast. Minni og dómgreind versna.', b: 'Ro 836–838' },
      { n: 'Langt gengið', h: 'Heilinn rýrnar', x: 'Frumudauðinn nær um stóran hluta barkarins. Fólk þarf þá hjálp við flest.', b: '262; Ro 836, 838' },
    ],
    smatt: 'Líkanið um að beta-amýlóíð komi öllu af stað byggist mest á ættgengum tilfellum. Hvernig það gerist hjá öðrum er ekki að fullu þekkt.',
  },
  einkenni: [
    { id: 'gleymska', n: 'Gleymir því nýliðna', p: [0.25, 6.86, 0.1], x: 'Sama spurningin kemur aftur og aftur. Gamlar minningar haldast lengur.', kedja: ['Nýjar minningar festast ekki.', 'Drekinn og börkurinn við hann starfa illa.', 'Taugamót þar hverfa.', 'Beta-amýlóíð og tau safnast fyrir.'], b: '262; Ro 838' },
    { id: 'villist', n: 'Villist á kunnugum stað', p: [-0.3, 7.6, 0.4], x: 'Áttun á stað og tíma versnar.', kedja: ['Svæði sem tengja saman skynjun og minni skemmast.', 'Skaðinn hefur breiðst út um börkinn.', 'Flækjur og skellur fjölga sér.'], b: '262; Ro 838' },
    { id: 'skap', n: 'Breytt skap', p: [0.3, 7.25, 0.6], x: 'Tortryggni, ofskynjanir og snögg skapbrigði geta fylgt.', kedja: ['Heilabörkurinn vinnur ekki rétt úr upplýsingum.', 'Frumur þar deyja.'], b: '262; Ro 836' },
  ],
  maeling: {
    h: 'Hvað sést í heilanum?', x: 'Skellur og flækjur sjást í smásjá. Aldurinn er stór áhættuþáttur.', b: 'Ro 837, 838',
    lidir: [
      { id: 'mynd', n: 'Heilinn allur', heil: 'Fellingarnar eru þykkar og heilahólfin lítil.', x: 'Fellingar þynnast og skorurnar á milli víkka. Heilahólfin stækka þegar vefurinn hverfur.', b: 'Ro 838', s: 1 },
      { id: 'smasja', n: 'Í smásjá', heil: 'Fáar eða engar skellur sjást.', x: 'Skellur eru 20 til 200 míkrómetrar í þvermál. Flækjurnar fylla frumubolinn og geta orðið eftir þegar fruman deyr.', b: 'Ro 838', s: 0.75 },
      { id: 'aldur', n: 'Aldur', heil: 'Sjúkdómurinn er sjaldgæfur fyrir fimmtugt nema hann sé ættgengur.', x: 'Í Bandaríkjunum eru um 5% fólks á aldrinum 65 til 74 ára með sjúkdóminn, 14% við 75 til 84 ára og 35% eftir það.', r: ['rajan21'], s: 0.5 },
    ],
  },
  kedja: ['Beta-amýlóíð safnast í skellur', 'Tau flækist inni í frumum', 'Frumur sem losa asetýlkólín hverfa', 'Boð í minnisstöðvum veikjast'],
  lyf: [{ id: 'donepezil', skref: 'Taugamótin', hlekkur: 3 }],
  spurn: [
    { q: 'Hvar safnast beta-amýlóíð fyrir?', o: ['Á milli taugafrumna', 'Inni í kjarnanum', 'Í blóðkornum', 'Í mýlinu'], x: 'Tau-flækjurnar eru aftur á móti inni í frumunum.', b: 'Ro 836, 838' },
    { q: 'Hvert er hlutverk tau í heilbrigðri frumu?', o: ['Styður við örpíplur í símanum', 'Myndar mýli', 'Losar dópamín', 'Klippir APP'], x: 'Þegar tau losnar missa örpíplurnar stuðning og flutningur um símann raskast.', b: 'Ro 837' },
    { q: 'Hvers vegna hverfa nýlegar minningar oft fyrst?', o: ['Skaðinn byrjar við drekann', 'Augun bila fyrst', 'Mænan skemmist', 'Litli heili rýrnar fyrst'], x: 'Börkurinn við drekann og drekinn sjálfur verða fyrst fyrir skaða.', b: 'Ro 838' },
    { q: 'Hvers vegna eykur þrístæða 21 hættuna á Alzheimer?', o: ['Genið fyrir APP er á litningi 21', 'Genið fyrir tau er á litningi 21', 'Ónæmiskerfið vantar', 'Dópamín vantar'], x: 'Auka eintak af geninu gefur meira APP og þar með meira beta-amýlóíð.', b: 'Ro 837' },
  ],
  visb: ['Manneskja á áttræðisaldri spyr sömu spurningarinnar þrisvar á klukkutíma.', 'Hún man vel eftir æskunni en ekki gærdeginum.', 'Hún villist á leiðinni heim úr búðinni.', 'Í heilaberkinum eru skellur og flækjur.'],
}
