import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e58d80', 'Slímhúð'], ['#48a890', 'H. pylori'], ['#c8202c', 'Bólga'], ['#dcb890', 'Breytt slímhúð'], ['#b0609c', 'Krabbameinsfruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const magakrabbamein: Sjukdomur = {
  id: 'magakrabbamein', n: 'Magakrabbamein', flokkur: 'krabbi', lina: 'Langvinn bólga getur endað sem æxli í slímhúðinni', litur: '#c0607c', leit: 'krabbamein í maga gastric cancer stomach Helicobacter pylori kirtilkrabbamein magaspeglun æxli',
  hvar: {
    h: 'Í slímhúð magans', x: 'Langflest æxlin vaxa úr kirtilfrumum. Smelltu á stað.', r: ['mag_jama'],
    stadir: [
      { id: 'magi', n: 'Magi', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Æxli í slímhúð', an: { h: 'Slím og kirtlar', x: 'Slímfrumur þekja yfirborðið og kirtlar liggja niður úr því.', b: '464' }, med: { h: 'Oftast í bol eða neðsta hluta', x: 'Um 85 af hverjum 100 æxlum eru þar. Hin eru við magaopið.', r: ['mag_jama'] } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.9, 0.6], hl: -90, lif: ['lifur'], d: 10, m: 'Meinvörp', med: { h: 'Blóð frá maga fer til lifrar', x: 'Frumur geta losnað frá æxlinu og sest þar að.', b: 'Gr 275; Ro 571' } },
      { id: 'blod', n: 'Blóð', p: [0.9, 1.5, 0.5], hl: 90, sv: 'aedar', d: 9, m: 'Blóðleysi', med: { h: 'Æxlið blæðir', x: 'Hægur leki getur valdið blóðleysi og þreytu.', b: 'Ro 570' } },
    ],
  },
  bilun: {
    sena: 'Magakrabbinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Slímhúðin ver sig', x: 'Slím liggur yfir frumunum. Kirtlarnir mynda sýru og ensím.', b: '464–465' },
    sjuk: { h: 'Æxli með sári í miðju', x: 'Kirtilfrumur skipta sér stjórnlaust. Þær brjótast niður í vegginn.', b: 'Ro 570–571' },
  },
  framvinda: {
    sena: 'Magakrabbinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Heil slímhúð', x: 'Vöðvabylgjur ganga niður magann og blanda fæðuna.', b: '466' },
      { n: 'Sýking', h: 'H. pylori sest að', x: 'Bakterían syndir með svipum í slíminu og býr til ammóníak sem deyfir sýruna. Slímhúðin bólgnar.', b: 'Ro 566' },
      { n: 'Rýrnun', h: 'Frumurnar breyta um gerð', x: 'Eftir langa bólgu þynnist slímhúðin. Slímfrumur eins og í þarmi birtast innan um magafrumurnar.', b: 'Ro 566, 571' },
      { n: 'Æxli', h: 'Upphleypt með sári', x: 'Stökkbreytingar í TP53 og fleiri genum losa um hömlur á frumuskiptingu.', b: 'Ro 570' },
      { n: 'Dreifing', h: 'Í eitla og lifur', x: 'Dýptin í veggnum og fjöldi sýktra eitla ráða mestu um horfur.', b: 'Ro 571' },
    ],
    smatt: 'Langflestir sem hafa H. pylori fá aldrei magakrabbamein. Reykingar, áfengi, offita og mjög saltur matur auka líka hættuna. Önnur gerð vex dreift um vegginn og hefur engin þekkt forstig.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur og ógleði', p: [0.85, 2.6, 0.5], x: 'Fyrstu einkennin líkjast magabólgu, sem er miklu algengari.', kedja: ['Slímhúðin er sár og bólgin.', 'Æxlið vex í henni.'], b: 'Ro 570', r: ['mag_jama'] },
    { id: 'thyngd', n: 'Þyngdartap', p: [-0.1, 0.9, 0.85], x: 'Það kemur yfirleitt þegar meinið er lengra gengið.', kedja: ['Líkaminn gengur á forðann.', 'Lystin minnkar.', 'Æxlið truflar magann.'], b: 'Ro 570', r: ['mag_jama'] },
    { id: 'blodleysi', n: 'Þreyta og fölvi', p: [0.9, 1.5, 0.5], x: 'Blóðleysi getur orðið til þess að meinið finnst.', kedja: ['Vefirnir fá minna súrefni.', 'Rauðum blóðkornum fækkar.', 'Sárið í æxlinu blæðir hægt.'], b: 'Ro 570; 338' },
    { id: 'kyngja', n: 'Erfitt að kyngja', p: [0.15, 3.3, 0.3], x: 'Þá er æxlið oft efst í maganum.', kedja: ['Maturinn stoppar á leiðinni niður.', 'Æxlið þrengir að magaopinu.'], b: 'Ro 570' },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Einkennin segja lítið. Það þarf að skoða slímhúðina.', r: ['mag_jama'],
    lidir: [
      { id: 'speglun', n: 'Magaspeglun', heil: 'Jöfn og bleik slímhúð.', x: 'Æxlið sést beint með myndavél. Sýni er tekið um leið.', r: ['mag_jama'], s: 0.75 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Reglulegir kirtlar.', x: 'Frumurnar eru óreglulegar og liggja utan kirtlanna. H. pylori getur líka sést.', b: 'Ro 566, 571', s: 0.75 },
      { id: 'ct', n: 'Leit að meinvörpum', heil: 'Engir stækkaðir eitlar.', x: 'Myndir sýna hvort meinið hefur dreift sér í eitla, lifur eða víðar.', b: 'Ro 571', r: ['mag_jama'], s: 1 },
      { id: 'blod', n: 'Blóðrauði', heil: 'Eðlilegt gildi.', x: 'Lágt gildi getur bent til blæðingar.', b: 'Ro 570', s: 0.75 },
    ],
  },
  kedja: ['H. pylori veldur langvinnri bólgu', 'Slímhúðin rýrnar og breytist', 'Frumur skipta sér stjórnlaust', 'Meinvörp í eitla og lifur'],
  lyf: [{ id: 'amoxicillin', skref: 'Veggurinn', hlekkur: 0 }, { id: 'omeprazol', skref: 'Dælan', hlekkur: 0 }, { id: 'krabbalyf', skref: 'Árásin', hlekkur: 2 }],
  inngrip: [
    { id: 'uppraeting', n: 'H. pylori upprætt', hlekkur: 0, an: 1, med: 5, h: 'Bólgan hjaðnar', x: 'Í rannsóknum á frísku fólki, flestum frá Austur-Asíu, fengu nær helmingi færri magakrabbamein eftir að bakterían var upprætt.', r: ['mag_hp'] },
    { id: 'adgerd', n: 'Hluti magans tekinn', hlekkur: 2, an: 3, med: 6, h: 'Æxlið og eitlar í kring fara', x: 'Smágirni er saumað við það sem eftir er. Finnist meinið mjög snemma geta 9 af 10 lifað í fimm ár eða lengur. Sé það langt gengið eru það færri en 2 af 10.', b: 'Ro 571' },
  ],
  spurn: [
    { q: 'Hvað tengist flestum krabbameinum í neðri hluta magans?', o: ['Langvinn sýking með H. pylori', 'Inflúensa', 'Of lítil magasýra frá fæðingu', 'Gallsteinar'], x: 'Um 90% krabbameina í bol og neðsta hluta magans tengjast henni.', r: ['mag_jama'] },
    { q: 'Hvernig lifir H. pylori í súrum maga?', o: ['Hún býr til ammóníak', 'Hún étur sýruna', 'Hún lifir í blóðinu', 'Hún myndar skel úr kalki'], x: 'Ammóníakið deyfir sýruna næst bakteríunni.', b: 'Ro 566' },
    { q: 'Hvaða frumur birtast í slímhúðinni eftir langa bólgu?', o: ['Slímfrumur eins og í þarmi', 'Taugafrumur', 'Hjartavöðvafrumur', 'Rauð blóðkorn'], x: 'Bikarfrumur innan um magafrumurnar eru áhættuþáttur.', b: 'Ro 566' },
    { q: 'Hvernig er greiningin staðfest?', o: ['Með sýni úr speglun', 'Með þvagprufu', 'Með blóðþrýstingsmælingu', 'Með hjartalínuriti'], x: 'Frumurnar þarf að skoða í smásjá.', r: ['mag_jama'] },
  ],
  visb: ['Fyrstu einkennin líkjast vægri meltingartruflun.', 'Blóðleysi og þyngdartap bætast við.', 'Gormlaga baktería hefur oft búið þar í áratugi.', 'Speglun sýnir sár með upphleyptum kanti í maganum.'],
}
