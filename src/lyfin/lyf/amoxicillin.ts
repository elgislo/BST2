import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { NyttLyf } from '../skra'

export const amoxicillin: NyttLyf = {
  id: 'amoxicillin', n: 'Amoxicillín', efni: 'Amoxicillín', flokkur: 'syking', lina: 'Bakteríusýkingar', litur: '#ffe15a',
  ferd: [
    munnur('Lyfið er gleypt', 'Vélindað ýtir því niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Um þrír fjórðu komast inn', x: 'Um 77% af skammtinum frásogast úr smáþörmunum. Afgangurinn heldur áfram niður í ristil og hittir bakteríurnar þar.', r: ['amoxkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Þannig nær það til sýkinga víða í líkamanum.'),
    { id: 'lungu', n: 'Sýkingin', h: 'Lyfið fer úr blóðinu í vefinn', x: 'Hér er sýkingin í lungunum. Lyfið berst þangað með blóðinu og verkar á bakteríurnar utan við frumurnar okkar.', b: '451', vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun dæla lyfinu út', x: 'Nýrnapíplurnar seyta penisillínlyfjum úr blóðinu í þvagið. Magnið í blóði helmingast á um klukkutíma og rúm 40% af skammtinum koma óbreytt út í þvagi.', b: '513', r: ['amoxkin'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið festist í ensíminu', x: 'Amoxicillín líkist enda þráðanna sem ensímið tengir saman. Ensímið grípur lyfið í misgripum og situr uppi með það. Eftir það setur það engin krosstengi.', r: ['tipper', 'pbpbygg'], an: ['Ensímið saumar vegginn saman', 'Bakteríur eru með frumuvegg úr löngum sykurþráðum. Ensím sem kallast PBP tengja þræðina saman með stuttum krosstengjum. Frumur okkar hafa engan slíkan vegg.', undefined, ['murein', 'pbpbygg']], lykill: [['#ff9f5a', 'Lausir þræðir'], ['#4fd0e0', 'Krosstengi'], ['#ffd24a', 'Amoxicillín']], smatt: 'Raunveruleg bygging PBP3 úr bakteríunni Pseudomonas aeruginosa með amoxicillíni, skorin í tvennt. Náskyld ensím eru í öðrum bakteríum.' },
    { t: 'Veggurinn', g: 'vefur', sena: 'veggur', ked: 'veggur', h: 'Bakterían springur', x: 'Hún heldur áfram að vaxa en nýi veggurinn hangir ekki saman. Þrýstingurinn inni í henni ýtir himnunni út um veika blettinn þar til hún rofnar.', r: ['bunga', 'betacho'], an: ['Bakterían vex og skiptir sér', 'Vatn leitar inn í bakteríuna og veggurinn heldur á móti. Þegar hún vex er nýjum þráðum bætt við og þeir krosstengdir jafnóðum.', undefined, ['murein', 'bunga']], lykill: [['#f09a62', 'Sykurþræðir'], ['#8ff0c4', 'Nýr veggur'], ['#4fd0e0', 'Krosstengi'], ['#5fd07a', 'PBP-ensím'], ['#8fcfff', 'Vatn'], ['#ffe15a', 'Lyfið']], smatt: 'Bakterían er í raun um þúsundasti hluti úr millimetra á breidd. Þræðirnir eru miklu fleiri og fínni en hér og bætast víðar við en í miðjunni.' },
    { t: 'Ónæmi', g: 'vefur', sena: 'stofninn', ked: 'stofninn', rofi: ['Fyrir lyfið', 'Eftir lyfið'], h: 'Þær ónæmu taka við', x: 'Sumar bakteríur búa til ensímið beta-laktamasa sem klippir lyfið í sundur. Þær lifa af, fjölga sér og fá plássið sem hinar skildu eftir.', r: ['blaktam', 'onaemimeta'], an: ['Örfáar eru ónæmar', 'Í stórum hópi baktería geta verið nokkrar sem þola lyfið. Þær eru fáar á meðan hinar taka plássið.', undefined, ['blaktam']], lykill: [['#f0a566', 'Næm baktería'], ['#a86cf2', 'Ónæm baktería'], ['#4fe0c8', 'Beta-laktamasi'], ['#ffe15a', 'Lyfið'], ['#77727f', 'Ónýtt lyf']], smatt: 'Fjöldi og hraði eru einfaldaðir.' },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  kedjur: {
    veggur: [['Bakterían lengist.', 'PBP-ensím krosstengja nýja þræði.', 'Veggurinn heldur á móti þrýstingnum.', 'Hún skiptir sér í tvær heilar bakteríur.'], ['Lyfið festist í PBP-ensímunum.', 'Nýi veggurinn fær engin krosstengi.', 'Himnan bungast út um veika blettinn.', 'Hún rofnar og innihaldið lekur út.']],
    stofninn: [['Flestar bakteríurnar eru næmar.', 'Örfáar búa til beta-laktamasa.'], ['Lyfið drepur næmu bakteríurnar.', 'Beta-laktamasi klippir lyfið í sundur.', 'Þær ónæmu lifa af.', 'Þær fjölga sér og fylla plássið.']],
  },
  mark: { skra: 'amoxicillin', teg: 'ensim', skali: 0.95, litir: ['#7fae6a', '#34582c', '#c8e0b0'], n: ['PBP3', [0.8, 1.55, 0.4], 50], inn: ['#ff9f5a', 'Lausir þræðir'], ut: ['#4fd0e0', 'Krosstengi'], lyf: ['Amoxicillín', -120], fra: [-2.9, 1.9, 0.8], til: [3.2, 0.2, 0.9] },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.75, 3.9, 0.7], hl: -90, lif: ['lungu'], m: 'Bakteríum fækkar', an: { h: 'Lungnabólga', x: 'Pneumókokkar eru algengasta orsök lungnabólgu. Lungnablöðrurnar bólgna og fyllast af vökva svo loftskiptin versna.', b: '451' }, med: { h: 'Það skiptir máli hver sýkillinn er', x: 'Lyfið verkar á bakteríur. Hjá fólki með sýkingu í neðri öndunarvegi, þar sem ekki var grunur um lungnabólgu, gerði það lítið gagn miðað við lyfleysu.', b: '451', r: ['amoxlungu'] } },
    { id: 'eyra', n: 'Miðeyra', p: [0.6, 6.65, 0.1], hl: 90, sv: 'blettur', blettur: 0.26, d: 6, m: 'Aðeins minni verkur', an: { h: 'Bakteríur komast upp í eyrað', x: 'Þær berast úr nefkokinu um kokhlustina. Gröftur safnast í miðeyrað og hljóðhimnan bungast út.', b: '301' }, med: { h: 'Flest eyru lagast hvort sem er', x: 'Fyrsta sólarhringinn breyta sýklalyf engu um verkinn hjá börnum. Eftir tvo til þrjá daga voru tæplega þriðjungi færri með verk en á lyfleysu.', r: ['eyrnacoch'] } },
    { id: 'nef', n: 'Kvef', p: [0, 6.45, 0.95], hl: -90, m: 'Engin áhrif á veirur', an: { h: 'Veirur valda kvefi', x: 'Veirur hafa engan frumuvegg. Þær fjölga sér inni í frumunum okkar.', b: '452' }, med: { h: 'Ekkert til að skemma', x: 'Lyfið ræðst á frumuvegg baktería og veirur hafa hann ekki. Fólki með kvef batnaði ekki fyrr á sýklalyfjum en á lyfleysu.', r: ['kvefcoch'] } },
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], m: 'Gagnlegum bakteríum fækkar', an: { h: 'Bakteríur sem gera gagn', x: 'Þær gerja fæðuleifar og búa til K-vítamín og sum B-vítamín.', b: '477, 478' }, med: { h: 'Lyfið gerir ekki greinarmun', x: 'Það hittir líka bakteríurnar sem eiga heima í ristlinum. Samsetning þeirra breytist strax fyrsta sólarhringinn.', r: ['amoxflora'] } },
  ],
  spurn: [
    { q: 'Hvað skemmir amoxicillín í bakteríum?', o: ['Frumuvegginn', 'Kjarnahimnuna', 'Hvatberana', 'Flimrið'], x: 'Það stöðvar ensímin sem krosstengja vegginn.', r: ['pbpbygg', 'blaktam'] },
    { q: 'Af hverju verkar amoxicillín ekki á kvef?', o: ['Veirur hafa engan frumuvegg', 'Lyfið kemst ekki í nefið', 'Veirur eru of stórar', 'Kvef er ofnæmi'], x: 'Kvef er veirusýking.', b: '452', r: ['kvefcoch'] },
    { q: 'Af hverju skemmir lyfið ekki okkar eigin frumur á sama hátt?', o: ['Þær hafa engan frumuvegg', 'Þær eru stærri', 'Þær skipta sér ekki', 'Þær dæla lyfinu út'], x: 'Frumur manna eru aðeins með frumuhimnu, engan vegg úr krosstengdum sykurþráðum.', r: ['murein'] },
    { q: 'Hvað gerir beta-laktamasi?', o: ['Klippir lyfið í sundur svo það verkar ekki', 'Byggir frumuvegg', 'Drepur næmar bakteríur', 'Flytur lyfið inn í bakteríuna'], x: 'Hann er algengasta leið baktería til að þola lyf af þessari gerð.', r: ['blaktam'] },
  ],
}
