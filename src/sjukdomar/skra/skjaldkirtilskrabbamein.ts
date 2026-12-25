import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c4563e', 'Skjaldkirtill'], ['#c4a884', 'Hnútur'], ['#7aa06c', 'Eitill'], ['#d8b040', 'Raddbandataug'], ['#c83438', 'Hálsslagæð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const skjaldkirtilskrabbamein: Sjukdomur = {
  id: 'skjaldkirtilskrabbamein', n: 'Skjaldkirtilskrabbamein', flokkur: 'krabbi', lina: 'Hnútur á hálsi sem vex oftast hægt', litur: '#c07860', leit: 'thyroid cancer papillary follicular medullary anaplastic hnútur á hálsi skjaldkirtill joð geislajoð braf ret',
  hvar: {
    h: 'Framan á hálsinum', x: 'Kirtillinn liggur á barkanum og taugin að raddböndunum rétt fyrir aftan hann. Smelltu á stað.', b: '314; Gr 1018–1021',
    stadir: [
      { id: 'kirtill', n: 'Skjaldkirtill', p: [0.05, 5.25, 0.6], hl: 90, lif: ['skjaldkirtill'], m: 'Hnútur án verkja', an: { h: 'Býr til T₃ og T₄', x: 'Frumurnar taka joð úr blóðinu og nota það í hormónin.', b: '314; Gu 908' }, med: { h: 'Flestir hnútar eru góðkynja', x: 'Um einn af hverjum tíu er krabbamein.', b: 'Ro 729', r: ['skk_hnutar'] } },
      { id: 'eitlar', n: 'Eitlar á hálsi', p: [-0.35, 5.45, 0.45], hl: -90, sv: 'blettur', d: 7, m: 'Fyrsti viðkomustaður', med: { h: 'Frumur í eitlum', x: 'Þær finnast þar hjá allt að helmingi. Það breytir horfum oftast lítið.', b: 'Ro 732–733' } },
      { id: 'rodd', n: 'Raddbönd', p: [0.05, 5.6, 0.55], hl: 90, sv: 'blettur', d: 6, m: 'Hæsi', med: { h: 'Taugin lamast', x: 'Æxli getur vaxið inn í raddbandataugina eða þrýst á hana.', b: 'Gr 1021' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 4.0, 0.7], hl: -90, lif: ['lungu'], m: 'Sjaldgæf meinvörp', med: { h: 'Dreifing með blóði', x: 'Fáir eru með hana þegar meinið greinist. Hún er oftast í lungum.', b: 'Ro 733' } },
    ],
  },
  bilun: {
    sena: 'Hnuturinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Kringlótt eggbú', x: 'Eitt lag af frumum umlykur forða af hormónum.', b: '314; Gu 907' },
    sjuk: { h: 'Hnútur með totum', x: 'Frumurnar raðast á totur og kjarnarnir virðast tómir í smásjá.', b: 'Ro 732' },
  },
  framvinda: {
    sena: 'Hnuturinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Kveikt og slökkt á vexti', x: 'Vaxtarboðin eru aðeins send þegar þörf er á.', b: 'Ro 731' },
      { n: 'Byrjun', h: 'Vaxtarboðin festast á', x: 'Oftast er það breyting í BRAF- eða RET-geni. Geislun í æsku eykur hættuna.', b: 'Ro 731–732' },
      { n: 'Hnútur', h: 'Hnúturinn finnst', x: 'Hann er oftast sársaukalaus.', b: 'Ro 733' },
      { n: 'Eitlar', h: 'Frumur fara í eitla', x: 'Stundum finnst stækkaður eitill á undan hnútnum sjálfum.', b: 'Ro 733' },
      { n: 'Innvöxtur', h: 'Vex út fyrir kirtilinn', x: 'Þá geta rödd og kynging raskast.', b: 'Ro 732–733; Gr 1021' },
    ],
    smatt: 'Myndin sýnir algengustu gerðina, papillary, sem er 84% tilfella. Um 98,5% allra með skjaldkirtilskrabbamein eru á lífi eftir fimm ár. Ein sjaldgæf gerð, anaplastic, er þó mjög illvíg.',
  },
  einkenni: [
    { id: 'hnutur', n: 'Hnútur á hálsi', p: [0.05, 5.25, 0.6], x: 'Hann finnst oft fyrir tilviljun.', kedja: ['Frumur hrannast upp í kirtlinum.', 'Vaxtarboðin eru alltaf á.'], b: 'Ro 731, 733' },
    { id: 'eitill', n: 'Stækkaður eitill', p: [-0.35, 5.45, 0.45], x: 'Hann er oftast á hálsinum.', kedja: ['Frumur vaxa í eitlinum.', 'Þær bárust þangað með sogæðum.'], b: 'Ro 733' },
    { id: 'haesi', n: 'Hæsi', p: [0.05, 5.75, 0.6], x: 'Hæsi sem lagast ekki þarf að skoða.', kedja: ['Annað raddbandið hreyfist ekki.', 'Raddbandataugin sendir ekki boð.', 'Hnúturinn þrýstir á hana.'], b: 'Gr 1021' },
    { id: 'kynging', n: 'Erfitt að kyngja', p: [0.05, 5.0, 0.6], x: 'Aðeins þegar hnúturinn er stór.', kedja: ['Vélindað klemmist.', 'Hnúturinn tekur pláss á hálsinum.'], b: 'Ro 730' },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Hnútar finnast hjá allt að 65% fólks. Aðeins fáir þeirra skipta máli.', r: ['skk_hnutar'],
    lidir: [
      { id: 'omun', n: 'Ómun', heil: 'Jöfn áferð.', x: 'Þéttur og dökkur hnútur með óreglulegar brúnir eða örsmáar kalkanir er grunsamlegur.', r: ['skk_hnutar'], s: 0.5 },
      { id: 'nal', n: 'Fínnálarástunga', heil: 'Venjulegar frumur og forði.', x: 'Frumur eru sogaðar út með mjórri nál. Tómir kjarnar segja til um gerðina.', b: 'Ro 732–733', s: 0.5 },
      { id: 'skann', n: 'Skann með joði', heil: 'Allur kirtillinn tekur upp joð.', x: 'Hnúturinn tekur lítið upp og sést sem kaldur blettur. Allt að 10% kaldra hnúta eru illkynja.', b: 'Ro 729', s: 0.75 },
    ],
  },
  kedja: ['Stökkbreyting festir vaxtarboðin á', 'Frumurnar mynda hnút', 'Frumur berast í eitla á hálsi', 'Meinvörp annars staðar'],
  lyf: [{ id: 'levotyroxin', skref: 'Áhrifin', hlekkur: 1 }],
  inngrip: [
    { id: 'adgerd', n: 'Skurðaðgerð', hlekkur: 1, an: 3, med: 5, h: 'Kirtillinn er tekinn', x: 'Stundum er aðeins annar helmingurinn tekinn. Eftir að allur kirtillinn er farinn þarf hormón í töflum. Æxli sem eru 1 cm eða minni má stundum fylgjast með í staðinn.', b: 'GG 1142', r: ['skk_jama', 'skk_eftirlit'] },
    { id: 'jod', n: 'Geislavirkt joð', hlekkur: 3, an: 5, med: 6, h: 'Frumurnar taka geislann sjálfar inn', x: 'Skjaldkirtilsfrumur safna joði og geislavirka joðið eyðir þeim. Fólk í lítilli hættu græddi ekki á því: um 96 af 100 voru án vandamála eftir þrjú ár, með joði eða án.', b: 'Gu 908', r: ['skk_jod', 'skk_jama'] },
  ],
  spurn: [
    { q: 'Hvers vegna virkar geislavirkt joð á frumurnar?', o: ['Skjaldkirtilsfrumur safna joði', 'Joð er sýklalyf', 'Joð lokar æðum', 'Allar frumur safna joði'], x: 'Frumurnar nota joð í hormónin og draga það því úr blóðinu.', b: 'Gu 908' },
    { q: 'Hvað eru margir hnútar í skjaldkirtli krabbamein?', o: ['Um einn af tíu', 'Næstum allir', 'Um helmingur', 'Enginn'], x: 'Hnútar eru mjög algengir og langflestir eru góðkynja.', r: ['skk_hnutar'] },
    { q: 'Hvers vegna getur röddin breyst?', o: ['Taugin að raddböndunum liggur aftan við kirtilinn', 'Hormónin þurrka hálsinn', 'Kirtillinn býr til hljóðið', 'Eitlar stækka í koki'], x: 'Hún getur klemmst eða skaddast.', b: 'Gr 1020–1021' },
    { q: 'Hvað einkennir frumurnar í smásjá?', o: ['Kjarnarnir virðast tómir', 'Þær eru án kjarna', 'Þær eru fullar af fitu', 'Þær eru með bifhár'], x: 'Erfðaefnið er svo fíngert að kjarninn verður ljós.', b: 'Ro 732' },
  ],
  visb: ['Hún tók eftir því í speglinum þegar hún kyngdi.', 'Hún finnur ekkert til.', 'Ómun sýnir dökkan hnút með óreglulegar brúnir.', 'Kjarnar frumnanna úr nálinni virðast tómir.'],
}
