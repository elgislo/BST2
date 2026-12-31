import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffd08a'

export const kaspofungin: Lyfjagogn = {
  id: 'kaspofungin', n: 'Kaspófúngín', efni: 'Kaspófúngín', serheiti: ['Cancidas'], flokkur: 'syking', lina: 'Sveppasýking í blóði', litur: LYF,
  systur: [['Míkafúngín', 'Anídúlafúngín'], 'GG 1584'],
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið í æð', x: 'Lyfið frásogast ekki úr þörmunum og er því gefið í æð.', b: 'GG 1582', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Meira en 97% bindast prótínum í blóðinu, og lyfið kemst ekki í mænuvökvann.'), b: '367; GG 1582' },
    { id: 'lifur', n: 'Lifur', h: 'Brotið niður hægt', x: 'Lyfið er klofið í smærri efni sem fara út með þvagi og hægðum. Nýrun skila lyfinu sjálfu ekki út.', b: 'GG 1582, 1584', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Sveppurinn missir vegginn', an: { h: 'Candida í blóðinu', x: 'Candida kemst oft í blóðið um æðalegg á sjúkrahúsi. Í samantekt á 1.915 manns í sjö rannsóknum dóu 31 af 100.', b: 'GG 1584', r: ['kaspcand'] }, med: { h: 'Veggurinn veikist', x: 'Lyfið hemur ensím í himnu sveppsins sem býr til glúkan, aðalefnið í frumuvegg hans. Veggurinn missir styrkinn og Candida deyr. Frumur okkar hafa engan slíkan vegg. Candida sem er ónæm fyrir asólum er enn næm.', b: 'GG 1582, 1583' } },
    { id: 'medferd', n: 'Meðferðin', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Færri dóu', an: { h: 'Hvað skipti máli', x: 'Rannsakendur skoðuðu hvað tengdist því að fólk lifði sýkinguna af.', r: ['kaspcand'] }, med: { h: 'Tvennt skipti mestu', x: 'Færri dóu ef þeir fengu lyf af þessum flokki og ef æðaleggurinn var fjarlægður.', r: ['kaspcand'] } },
    { id: 'lungu', n: 'Lungu', p: [0.75, 3.9, 0.4], hl: 80, lif: ['lungu'], m: 'Hægir á Aspergillus', an: { h: 'Myglusveppur í lungum', x: 'Aspergillus getur sýkt lungu fólks með veikt ónæmiskerfi.', b: 'GG 1584' }, med: { h: 'Drepur hann ekki', x: 'Lyfið drepur ekki Aspergillus en breytir lögun sveppþráðanna. Það er notað þegar önnur lyf duga ekki.', b: 'GG 1582, 1584' } },
  ],
  auka: [
    { id: 'aed', n: 'Bólga í æð', p: [2.1, 0.2, 0.5], tala: 'Algengast', h: 'Erting þar sem lyfið fer inn', x: 'Lyfið þolist mjög vel. Helst kemur bólga í æðina þar sem það er gefið.', b: 'GG 1584' },
    { id: 'hud', n: 'Roði og kláði', p: [0.05, 5.5, 0.55], tala: 'Ef gefið hratt', h: 'Viðbrögð eins og af histamíni', x: 'Sé lyfið gefið hratt getur komið roði og kláði.', b: 'GG 1584' },
  ],
  spurn: [
    { q: 'Hvað hemur kaspófúngín?', o: ['Ensím sem býr til glúkan í frumuvegg sveppa', 'Ergósteról í himnu sveppa', 'DNA-smíði sveppa', 'Ríbósóm sveppa'], x: 'Veggurinn missir styrkinn.', b: 'GG 1583' },
    { q: 'Hvers vegna skaðar lyfið ekki frumur okkar?', o: ['Þær hafa engan frumuvegg', 'Lyfið kemst ekki inn í líkamann', 'Lifrin brýtur það strax niður', 'Það binst ekki prótínum'], x: 'Glúkan-veggur er aðeins í sveppum.', b: 'GG 1583' },
    { q: 'Hvað tengdist því að færri dóu af Candida í blóði?', o: ['Lyf af þessum flokki og að fjarlægja æðalegginn', 'Hærri aldur', 'Ónæmisbæling', 'Ekkert'], x: 'Hvort tveggja minnkaði dánartíðni.', r: ['kaspcand'] },
  ],
}
