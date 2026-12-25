import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ff7a4a', 'Andrógen'], ['#7a9aff', 'LH'], ['#6ad08a', 'Insúlín'], ['#f0c040', 'Prógesterón']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const pcos: Sjukdomur = {
  id: 'pcos', n: 'Fjölblöðruheilkenni eggjastokka', flokkur: 'aexlun', lina: 'Eggbúin stöðvast á miðri leið', litur: '#ff9a7a', leit: 'pcos polycystic ovary syndrome blöðrur eggjastokkar andrógen hárvöxtur óreglulegar blæðingar ófrjósemi insúlínviðnám',
  hvar: {
    h: 'Hormón úr takti', x: 'Heiladingull, eggjastokkar og efnaskipti hafa áhrif hvert á annað. Smelltu á stað.', b: 'Gu 952', r: ['pcos_roj'],
    stadir: [
      { id: 'stokkar', n: 'Eggjastokkar', p: [0.5, -0.35, 0.3], hl: 90, lif: ['eggjastokkar'], m: 'Mörg smá eggbú', an: { h: 'Eitt eggbú í hverjum hring', x: 'Það nær forskoti á hin og losar egg um miðjan hring.', b: 'Gu 989, 990' }, med: { h: 'Ekkert nær forskoti', x: 'Mörg eggbú stöðvast lítil. Eggjastokkarnir eru oft um tvöfalt stærri en venjulega.', b: 'Ro 695' } },
      { id: 'dingull', n: 'Heiladingull', p: [0.05, 6.55, 0.2], hl: 80, lif: ['heiladingull'], d: 8, m: 'Meira LH', med: { h: 'LH kemur í stærri og tíðari bylgjum', x: 'LH hvetur eggjastokkana til að búa til andrógen.', r: ['pcos_roj'] } },
      { id: 'vodvar', n: 'Vöðvar og fita', p: [0.95, -2.3, 0.2], hl: 90, sv: 'blettur', m: 'Insúlín virkar verr', med: { h: 'Insúlínviðnám', x: 'Það finnst hjá um 80% þeirra sem hafa heilkennið. Brisið losar þá meira insúlín.', b: 'Gu 952' } },
      { id: 'hud', n: 'Húð og hár', p: [0.05, 6.05, 0.75], hl: -80, sv: 'blettur', m: 'Hárvöxtur og bólur', med: { h: 'Andrógen örva húðina', x: 'Hár vaxa þar sem karlar fá skegg og fitukirtlar verða virkari.', b: 'GG 1840', r: ['pcos_roj'] } },
    ],
  },
  bilun: {
    sena: 'Eggjastokkur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Eitt eggbú þroskast og losar egg', x: 'LH-toppur í miðjum hring kveikir egglosið. Gulbúið sem verður eftir býr til prógesterón.', b: 'Gu 990, 991' },
    sjuk: { h: 'Mörg eggbú, ekkert egglos', x: 'LH og insúlín ýta undir andrógen í hjúpnum utan um eggbúin. Of mikið af þeim truflar þroskann.', b: 'Gu 993; Ro 695', r: ['pcos_roj', 'pcos_zha'] },
  },
  framvinda: {
    sena: 'Eggjastokkur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Hringurinn gengur', x: 'Hjúpfrumur búa til andrógen og kornafrumur breyta þeim í estrógen.', b: 'Gu 991, 993' },
      { n: 'Insúlín hækkar', h: 'Vefirnir svara insúlíni verr', x: 'Brisið bætir það upp með meira insúlíni. Eggjastokkarnir svara því áfram af fullum krafti.', b: 'Gu 952', r: ['pcos_roj'] },
      { n: 'Andrógen hækka', h: 'Tvö boð í sömu átt', x: 'Insúlín og LH leggjast á eitt og hjúpfrumurnar búa til meira af andrógenum en kornafrumurnar ná að breyta.', r: ['pcos_roj', 'pcos_zha'] },
      { n: 'Eggbúin stöðvast', h: 'Ekkert tekur forystuna', x: 'Enginn LH-toppur, ekkert egglos og ekkert gulbú. Blæðingar verða strjálar eða hætta.', b: 'Ro 695', r: ['pcos_zha'] },
      { n: 'Vítahringur', h: 'Eins og perlur á bandi', x: 'Eggbúin raðast undir yfirborðið. Andrógen draga úr virkni insúlíns og þannig viðheldur heilkennið sjálfu sér.', b: 'Ro 695', r: ['pcos_roj'] },
    ],
    smatt: 'Blöðrurnar eru í raun eggbú sem hættu að vaxa. Um 6 til 20% kvenna á barneignaraldri hafa heilkennið eftir því við hvað er miðað. Orsökin er ekki að fullu þekkt en erfðir eiga þátt.',
  },
  einkenni: [
    { id: 'blaedingar', n: 'Óreglulegar blæðingar', p: [0, -0.7, 0.35], x: 'Langt á milli blæðinga eða engar.', kedja: ['Legslíman fær ekki prógesterón.', 'Ekkert gulbú myndast.', 'Ekkert egglos verður.', 'Eggbúin stöðvast.'], b: 'Ro 695', r: ['pcos_zha'] },
    { id: 'har', n: 'Hárvöxtur', p: [0.05, 6.05, 0.75], x: 'Dökk hár í andliti, á bringu eða kviði.', kedja: ['Hársekkir svara andrógenum.', 'Andrógen eru of há í blóði.', 'LH og insúlín hvetja eggjastokkana.'], b: 'GG 1840', r: ['pcos_roj'] },
    { id: 'frjosemi', n: 'Erfitt að verða þunguð', p: [0.5, -0.35, 0.3], x: 'Algengasta orsök ófrjósemi vegna þess að egglos vantar. Margar verða þó þungaðar.', kedja: ['Ekkert egg losnar.', 'Ekkert eggbú nær fullum þroska.', 'Andrógen trufla þroskann.'], b: 'GG 1845' },
    { id: 'sykur', n: 'Hærri blóðsykur', p: [0.35, 2.05, 0.35], x: 'Líkur á sykursýki 2 aukast með árunum.', kedja: ['Brisið hefur ekki undan.', 'Frumur svara insúlíni verr.'], b: 'Gu 952' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Hjá fullorðnum er horft á þrennt og oftast duga tvö atriði. Fyrst eru aðrar orsakir útilokaðar.', r: ['pcos_tee', 'pcos_roj'],
    lidir: [
      { id: 'hringur', n: 'Tíðahringur', heil: 'Egglos í flestum hringjum.', x: 'Strjál eða engin egglos.', r: ['pcos_zha'], s: 1 },
      { id: 'androgen', n: 'Andrógen', heil: 'Lítið testósterón í blóði.', x: 'Hækkað í blóði eða sýnilegt á hárvexti og bólum.', r: ['pcos_roj'], s: 0.5 },
      { id: 'omun', n: 'Ómskoðun eða AMH', heil: 'Fáein eggbú í hvorum eggjastokki.', x: 'Mörg smá eggbú eða stækkaður eggjastokkur. Hormónið AMH, sem eggbúin losa, getur komið í stað ómunar.', r: ['pcos_tee', 'pcos_roj'], s: 1 },
    ],
  },
  kedja: ['Insúlínviðnám og of mikið insúlín', 'Eggjastokkar búa til of mikið af andrógenum', 'Eggbúin stöðvast', 'Óreglulegur tíðahringur'],
  lyf: [{ id: 'pillan', skref: 'Hringurinn', hlekkur: 1 }, { id: 'metformin', skref: 'Lifrin', hlekkur: 0 }],
  spurn: [
    { q: 'Hvað eru blöðrurnar í eggjastokkunum?', o: ['Eggbú sem hættu að vaxa', 'Æxli', 'Blóðtappar', 'Sýkingar'], x: 'Þess vegna er nafnið á heilkenninu dálítið villandi.', b: 'Ro 695', r: ['pcos_zha'] },
    { q: 'Hvaða tvö hormón hvetja hjúpfrumur til að búa til andrógen?', o: ['LH og insúlín', 'FSH og prógesterón', 'Kortisól og adrenalín', 'TSH og T4'], x: 'Þau eru oft bæði há í þessu heilkenni.', r: ['pcos_roj'] },
    { q: 'Af hverju vantar prógesterón?', o: ['Ekkert gulbú myndast án eggloss', 'Lifrin brýtur það allt niður', 'Heiladingullinn geymir það', 'Það breytist í insúlín'], x: 'Gulbúið er leifar eggbús sem hefur losað egg.', b: 'Gu 991; Ro 695' },
    { q: 'Hvaða sjúkdóm er líklegra að fá síðar?', o: ['Sykursýki 2', 'Slímseigjusjúkdóm', 'Parkinson-sjúkdóm', 'Glútenóþol'], x: 'Insúlínviðnám er sameiginlegt báðum.', b: 'Gu 952' },
  ],
  visb: ['Blæðingar koma á tveggja til þriggja mánaða fresti.', 'Bólur og dökk hár á hökunni.', 'Insúlín í blóði er hátt.', 'Ómskoðun sýnir mörg smá eggbú í röð undir yfirborði eggjastokkanna.'],
}
