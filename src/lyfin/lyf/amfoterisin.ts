import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, THVAG } from '../gogn'

const LYF = '#4fd0e8', ERG = '#e6bd2c', KAL = '#b070ff', NYRA: [number, number, number] = [-0.55, 1.8, -0.4]

export const amfoterisin: Lyfjagogn = {
  id: 'amfoterisin', n: 'Amfóterisín B', efni: 'Amfóterisín B', serheiti: ['AmBisome', 'Fungizone'], flokkur: 'syking', lina: 'Alvarlegar sveppasýkingar í líffærum', litur: LYF,
  systur: [['Nýstatín', 'Natamýsín'], 'RD 654; GG 1572, 1783'],
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið hægt í æð', x: 'Nær ekkert af lyfinu frásogast úr þörmunum. Við sýkingu í líffærum er það því gefið í æð, oftast pakkað inn í fitu. Þá þola nýrun það betur.', b: 'GG 1572, 1573; RD 691', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'vefir', n: 'Vefir', h: 'Bundið próteinum í blóði', x: 'Yfir 90% af lyfinu eru bundin próteinum. Það kemst illa í mænuvökva og augu, en vel í bólginn vökva, til dæmis við lungun.', b: 'GG 1574; RD 691', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Fer mjög hægt', x: 'Lítið fer í þvagið í einu. Leifar finnast þó í þvagi í tvo mánuði eða lengur eftir að meðferð lýkur.', b: 'GG 1574; RD 691', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Himnan', g: 'vefur', sena: 'Svampurinn', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'him', h: 'Lyfið tekur ergósterólið', x: 'Sameindir lyfsins hópast saman ofan á himnu sveppsins og draga ergósteról út úr henni. Sumar raða sér líka sjö saman í hring sem myndar gat. Kalíum lekur út og sveppurinn deyr.', b: 'GG 1573; RD 654, 691', r: ['ambsvamp', 'ambsvamp21', 'ambgat'], an: ['Sveppurinn þarf ergósteról', 'Það heldur himnu sveppsins í lagi, eins og kólesteról gerir í frumum okkar. Heil himna heldur kalíum inni í sveppnum.', 'RD 654, 691'], lykill: [[ERG, 'Ergósteról'], [KAL, 'Kalíum'], ['#b08a68', 'Himna sveppsins'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Sameindirnar eru reiknaðar úr formúlum þeirra, því kristalbygging lyfsins er ekki til í opnum gögnum. Lögun svampsins og gatsins er teiknuð. ', ['ambsvamp', 'ambgat']], ['Lengi var talið að götin ein dræpu sveppinn. Nýrri rannsóknir benda til að mest muni um að ergósterólið er tekið.', ['ambsvamp', 'ambsvamp21']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    him: [['Ergósteról situr í himnunni.', 'Himnan er þétt.', 'Kalíum helst inni.', 'Sveppurinn vex.'], ['Lyfið hópast saman á himnunni.', 'Það dregur ergósteról út.', 'Sjö sameindir mynda gat.', 'Kalíum lekur út og sveppurinn deyr.']],
  },
  ahrif: [
    { id: 'heili', n: 'Heilahimnur', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], d: 9, m: 'Við heilahimnubólgu af sveppi', an: { h: 'Cryptococcus', x: 'Þessi sveppur veldur heilahimnubólgu, einkum hjá fólki með alnæmi. Amfóterisín er gefið með flúsýtósíni, því saman verka þau betur.', b: 'RD 691' }, med: { h: '25 af 100 létust í stað 29', x: '844 manns með HIV fengu lyfið annaðhvort einu sinni pakkað í fitu eða daglega í viku. Talan er dauðsföll á 10 vikum. Alvarlegar aukaverkanir voru færri hjá þeim sem fengu það einu sinni.', r: ['ambheila'] } },
    { id: 'lungu', n: 'Lungu', p: [-0.75, 3.9, 0.7], hl: 110, lif: ['lungu'], d: 9, m: 'Við myglusvepp í lungum', an: { h: 'Aspergillus', x: 'Hjá fólki sem hefur fengið beinmergsskipti eða hefur fá hvít blóðkorn er hann ein algengasta dánarorsökin.', b: 'RD 691' }, med: { h: 'Annað lyf reyndist betur', x: 'Í stórri rannsókn lifðu fleiri á vórikónazóli en á amfóterisíni. Amfóterisín er nú notað þegar slík lyf duga ekki.', b: 'GG 1574', r: ['ambasp'] } },
    { id: 'blod', n: 'Blóð', p: HJ, hl: -90, my: 3.3, lif: ['hjarta'], d: 8, m: 'Við Candida í blóði og líffærum', an: { h: 'Hættulegt í blóði', x: 'Þegar varnir eru veikar getur Candida komist í blóðið og þaðan í líffæri.', b: 'RD 690' }, med: { h: 'Eitt af fáum lyfjum', x: 'Amfóterisín er eitt þeirra lyfja sem eru notuð þegar sveppurinn er kominn djúpt í líffæri.', b: 'GG 1573' } },
    { id: 'milta', n: 'Lifur og milta', p: [-0.6, 2.7, 0.75], hl: -110, lif: ['lifur'], d: 8, m: 'Drepur líka Leishmania', an: { h: 'Sníkjudýr í innri líffærum', x: 'Í þessari mynd sjúkdómsins berst sníkjudýrið um blóðið. Lifur og milta stækka, og fólk fær blóðleysi og hita.', b: 'RD 707' }, med: { h: '94 af 100 læknuðust', x: '1.143 manns á Indlandi fengu lyfið einu sinni pakkað í fitu. Ári síðar voru 94 af 100 enn laus við sjúkdóminn.', r: ['ambleish'] } },
  ],
  auka: [
    { id: 'hiti', n: 'Hiti og hrollur', p: HOFUD, tala: 'Nær alltaf', hopur: 'Fyrstu gjafir', h: 'Meðan lyfið rennur inn', x: 'Viðbrögðin hætta af sjálfu sér á 30 til 45 mínútum og minnka með hverri gjöf. Þau eru minnst þegar lyfið er pakkað í fitu.', b: 'RD 691; GG 1574' },
    { id: 'nyru', n: 'Skert nýrnastarfsemi', p: NYRA, alv: true, tala: '80 af 100', hopur: 'Fólk á hefðbundnu formi lyfsins við djúpum sveppasýkingum', h: 'Oftast tímabundin', x: 'Hún lagast yfirleitt þegar meðferð lýkur. Þegar lyfið er pakkað í fitu er hættan á að kreatínín í blóði tvöfaldist 58% minni.', b: 'GG 1572, 1574; RD 692' },
    { id: 'kalium', n: 'Kalíum- og magnesíumskortur', p: [0.55, 1.8, -0.4], tala: '25 af 100', h: 'Sama verkun og á sveppinn', x: 'Lyfið verkar líka á frumur í nýrnapíplum, þó það bindist kólesteróli verr en ergósteróli. Kalíum og magnesíum tapast þá í þvagið, og margir þurfa að fá kalíum aukalega.', b: 'RD 691, 692; GG 1574' },
    { id: 'blodleysi', n: 'Blóðleysi', p: HJ, tala: 'Algengt', h: 'Rauðum blóðkornum fækkar', x: 'Það er minna þegar lyfið er pakkað í fitu og kemur yfirleitt ekki fram fyrstu 2 vikurnar.', b: 'GG 1574' },
    { id: 'aed', n: 'Bláæðabólga', p: [-1.45, 2.1, 0.5], tala: 'Tíðni ekki gefin upp', h: 'Þar sem lyfið fer inn', x: 'Lyfið ertir innra borð bláæðarinnar.', b: 'RD 692' },
    { id: 'thvag', n: 'Með þvagræsilyfjum', p: NYRA, kort: 'nyru', tala: 'Tíðni ekki gefin upp', h: 'Meira kalíumtap', x: 'Sum þvagræsilyf auka líka kalíumtap, svo áhrifin leggjast saman. Önnur lyf sem skaða nýrun auka hættuna á nýrnaskaða.', b: 'GG 686, 689, 1574' },
  ],
  spurn: [
    { q: 'Hvað gerir amfóterisín við ergósteról?', o: ['Dregur það út úr himnu sveppsins', 'Stöðvar smíði þess', 'Breytir því í kólesteról', 'Brýtur það niður í lifrinni'], x: 'Lyfið hópast saman ofan á himnunni og tekur ergósterólið til sín.', r: ['ambsvamp'] },
    { q: 'Af hverju skaðar lyfið sveppinn meira en frumur okkar?', o: ['Það binst ergósteróli betur en kólesteróli', 'Frumur okkar hafa enga himnu', 'Það kemst ekki í blóðið', 'Lifrin eyðir því strax'], x: 'Í frumum okkar er kólesteról í stað ergósteróls.', b: 'RD 691' },
    { q: 'Af hverju missir fólk á amfóterisíni kalíum?', o: ['Lyfið verkar líka á frumur í nýrunum', 'Kalíum vantar í matinn', 'Lyfið bindur kalíum í blóðinu', 'Lifrin tekur kalíum til sín'], x: 'Sama verkun og á sveppinn nær til frumna í nýrnapíplum.', b: 'RD 692' },
    { q: 'Af hverju er lyfið gefið í æð við sýkingu í líffærum?', o: ['Það frásogast nær ekkert úr þörmunum', 'Maginn eyðir því', 'Það verkar aðeins í blóði', 'Það er of beiskt'], x: 'Gleypt verður það eftir í þörmunum.', b: 'GG 1573; RD 691' },
  ],
}
