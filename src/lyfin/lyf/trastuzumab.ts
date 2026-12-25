import { hjarta } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#6fd0f0', HER2 = '#f0a04a', HER3 = '#a08af0'
const HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }
const HERA = 'Konur með HER2-jákvætt brjóstakrabbamein sem fengu lyfið í eitt ár eftir aðra meðferð.'

export const trastuzumab: Lyfjagogn = {
  id: 'trastuzumab', n: 'Trastúzúmab', efni: 'Trastúzúmab', serheiti: ['Herceptin'], flokkur: 'krabbi', lina: 'Brjóstakrabbamein með HER2', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið hægt í æð', x: 'Lyfið er mótefni, stórt prótein sem maginn myndi melta. Það er oft gefið á þriggja vikna fresti.', b: 'GG 1737; RD 72', r: ['trzhera'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mótefnið er lengi í blóðinu og síast hægt út í vefina.', ['trzpk']),
    { id: 'mein', n: 'Krabbameinsfrumur', h: 'Finnur HER2', x: 'Mótefnið binst þeim hluta HER2 sem stendur út úr frumunni. Það þarf ekki að komast inn í hana.', b: 'GG 1737; RD 727', r: ['trzbygg'], vegur: 'frumur', merki: 'Krabbameinsfrumur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nidur', n: 'Niðurbrot', h: 'Helmingast á um 4 vikum', x: 'Frumur melta mótefnið smám saman. Eftir um sjö mánuði er nær allt farið.', r: ['trzpk'], vegur: 'frumur', merki: 'Blóðrás', fra: 'virkt', til: 'ovirkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Genið', g: 'vefur', sena: 'Genid', ked: 'gen', rofi: ['Venjuleg fruma', 'HER2-jákvæð fruma'], horn: HORN, h: 'Genið fjölfaldast', x: 'Þá smíðar fruman miklu meira af HER2 og himnan fyllist. Þetta sést í um það bil fimmtu hverri konu með brjóstakrabbamein.', b: 'GG 1737; Ro 175', r: ['trzmeta'], an: ['Tvö eintök af geninu', 'HER2-genið er á litningi 17. Fruman smíðar svolítið af viðtakanum.', 'GG 1737; Ro 179'], lykill: [['#7ab4ff', 'Litningur 17'], ['#ffe14a', 'HER2-genið'], [HER2, 'HER2-viðtaki']], smatt: 'Fjöldi eintaka og viðtaka er til skýringar. Eintökin geta líka legið utan við litninginn.' },
    { t: 'Parið', g: 'vefur', sena: 'Parid', ked: 'par', horn: HORN, h: 'HER3 missir takið', x: 'Mótefnið sest á HER2 rétt við himnuna. HER3 losnar frá og boðin inn í frumuna dofna.', b: 'GG 1737', r: ['trzpar', 'trzlag'], an: ['HER2 vantar bara félaga', 'Þegar mikið er af HER2 parast það við HER3 án þess að vaxtarþáttur komi að. Kínasinn fer í gang og fruman skiptir sér.', 'GG 1737; Ro 179', ['trzpar']], lykill: [[HER2, 'HER2'], [HER3, 'HER3'], ['#ffe14a', 'Fosfathópur'], ['#8a62b8', 'Kjarni'], [LYF, 'Trastúzúmab', { medLyfi: true }]], smatt: [['Raunverulegar byggingar. Hlutinn í himnunni er einfaldaður.', ['trzbygg', 'trzkin', 'trzfc']]] },
    { t: 'Drápið', g: 'vefur', sena: 'Drapid', ked: 'drap', horn: { fra: [0.8, 0.6, 14], a: [0.4, 0, 0] }, h: 'Halinn er handfang', x: 'NK-fruman grípur í halann á mótefninu og losar drápskorn. Perforín gerir gat á krabbameinsfrumuna og ensím fara inn.', b: 'Ja 435, 390; GG 1737', r: ['trznk', 'trzfcr'], an: ['NK-fruman finnur ekkert', 'Hún er með viðtaka fyrir hala mótefna. Án mótefnis er ekkert til að grípa í.', 'Ja 435'], lykill: [[HER2, 'HER2'], ['#8fd86a', 'Fc-viðtaki NK-frumu'], [LYF, 'Armar mótefnis', { medLyfi: true }], ['#b8e4f4', 'Hali mótefnis', { medLyfi: true }], ['#e07a6a', 'Gat', { medLyfi: true }]], smatt: [['Gatið er minnkað. Líkanið er af skyldu próteini úr magnakerfinu.', ['trzfc']]] },
    { t: 'Meinið', g: 'vefur', sena: 'Meinid', hluti: 'Lifun', horn: { fra: [0.6, 0.6, 14.5], a: [0.05, 0, 0] }, h: 'Meinið kemur sjaldnar aftur', x: 'Í sjö rannsóknum með 13.864 konum fækkaði endurkomu um þriðjung þegar lyfið bættist við krabbameinslyf.', r: ['trzmeta'], an: ['Vex hratt', 'Krabbamein með miklu HER2 kom áður oftar aftur en önnur.', 'GG 1737; RD 727'], lykill: [['#f4b0ba', 'Þekjufruma'], ['#c04a8a', 'Krabbameinsfruma'], [LYF, 'Trastúzúmab', { medLyfi: true }]], smatt: [['Súlurnar eru úr einni rannsókninni. Helmingur hópsins án lyfs fékk það síðar, svo munurinn er líklega vanmetinn.', ['trzhera']]] },
    { t: 'Hjartað', g: 'vefur', sena: 'Hjartad', ked: 'hj', horn: { fra: [0.8, 0.6, 14], a: [0.4, 0, 0] }, h: 'Hjartað getur slappast', x: 'Þegar HER2 er stíflað missa frumurnar vernd og hjartað getur dælt minna. Hjá flestum jafnar það sig.', b: 'GG 1737', r: ['trzhj', 'trzhjf'], an: ['HER2 ver hjartað', 'Hjartavöðvafrumur nota HER2 með HER4. Mýs án HER2 í hjartanu fá víkkað og slappt hjarta.', 'GG 1737', ['trzmus', 'trzhjf']], lykill: [[HER2, 'HER2'], ['#7fd8a0', 'HER4'], ['#ffd24a', 'Nýregúlín'], [LYF, 'Armur mótefnis', { medLyfi: true }]], smatt: 'HER4 er teiknað með byggingu HER3, sem er náskylt. Slappleikinn er ýktur og ekki er vitað nákvæmlega hvernig hann verður til.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    gen: [['Eitt eintak er á hvorum litningi.', 'Fáir viðtakar eru á himnunni.'], ['Genið afritast aftur og aftur.', 'Fruman smíðar meira HER2.', 'Himnan fyllist af viðtökum.']],
    par: [['HER2 og HER3 parast.', 'Kínasinn fer í gang.', 'Boðin berast í kjarnann.', 'Fruman skiptir sér.'], ['Mótefnið sest á HER2.', 'HER3 losnar frá.', 'Boðin dofna.']],
    drap: [['Himnan er full af HER2.', 'NK-fruman fær ekkert merki.'], ['Mótefnið sest á HER2.', 'NK-fruman grípur halann.', 'Drápskornin tæmast.', 'Gat kemur á himnuna.']],
    hj: [['Nýregúlín sest á HER4.', 'HER4 parast við HER2.', 'Fruman fær verndarboð.'], ['Mótefnið sest á HER2.', 'Verndarboðin dofna.', 'Hjartað dælir minna.']],
  },
  ahrif: [
    { id: 'brjost', n: 'Brjóst', p: [0.55, 4.05, 0.95], hl: 90, sv: 'blettur', m: 'Kemur sjaldnar aftur', an: { h: 'HER2 rekur vöxtinn', x: 'Meinið skiptir sér hratt og dreifir sér frekar.', b: 'GG 1737; RD 727' }, med: { h: 'Færri deyja úr meininu', x: 'Tíu árum síðar höfðu 6 færri af hverjum 100 dáið úr því en í hópnum sem fékk aðeins krabbameinslyf.', r: ['trzmeta'] } },
    { id: 'magi', n: 'Magi', p: [0.5, 2.1, 0.9], hl: 90, lif: ['magi'], d: 8, m: 'Líka í magakrabbameini', an: { h: 'Sum mein í maga eru með HER2', x: 'Sama breyting finnst í fleiri krabbameinum.', b: 'GG 1737; Ro 179' }, med: { h: 'Lifðu lengur að miðgildi', x: 'Fólk með útbreitt mein lifði í 13,8 mánuði með lyfinu en 11,1 mánuð á krabbameinslyfjum einum.', r: ['trzmag'] } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Kemst varla þangað', an: { h: 'Meinið getur borist í heila', x: 'Þar er það varið af þéttum æðaveggjum.', r: ['trzheili'] }, med: { h: 'Mótefnið er of stórt', x: 'Lítið kemst í gegnum heilan heila- og blóðþröskuld.', r: ['trzheili'] } },
    { id: 'annar', n: 'Annað mótefni með', p: [-0.55, 4.05, 0.95], hl: -90, m: 'Tvö mótefni saman', med: { h: 'Pertúzúmab sest á annan stað', x: 'Það hindrar að HER2 parist við HER3. Konur með dreift mein lifðu í 56,5 mánuði að miðgildi með báðum en 40,8 með trastúzúmabi og lyfleysu. Allar fengu líka krabbameinslyf.', r: ['trzpert', 'trznk'] } },
    { id: 'farmur', n: 'Mótefni með farmi', p: [-0.6, 2.7, 0.75], hl: -90, m: 'Getur borið eitur', med: { h: 'Frumudrepandi lyf hengt á', x: 'Mótefnið ber þá lyfið að frumum með HER2. Dæmi eru trastúzúmab emtansín og trastúzúmab derúxtekan.', b: 'RD 131', r: ['trzadc'] } },
  ],
  auka: [
    { id: 'innrennsli', n: 'Hrollur og hiti', p: [1.8, 1.2, 0.4], tala: '16 af 100', hopur: '197 manns með brjóstakrabbamein, fyrstu 12 vikurnar.', rh: ['trzinf'], h: 'Oftast við fyrstu gjöf', x: 'Ógleði, mæði og útbrot geta fylgt. Í rannsókninni voru öll tilvikin væg eða miðlungi mikil.', b: 'GG 1737', r: ['trzinf'] },
    { id: 'kvef', n: 'Kvef og sýkingar', p: [0.05, 6.2, 0.75], tala: 'Algengt', h: 'Kvef, hósti og blóðnasir', x: 'Þetta var algengara hjá þeim sem fengu lyfið en hinum í 23 rannsóknum.', r: ['trzauk'] },
    { id: 'melting', n: 'Niðurgangur', p: [0, 1, 0.9], tala: 'Algengt', h: 'Oftast vægur', x: 'Krabbameinslyfin sem eru gefin með valda honum líka.', r: ['trzauk'] },
    { id: 'verkir', n: 'Verkir í vöðvum og baki', p: [0.02, 1.6, -0.3], tala: 'Algengt', h: 'Þreyta og dofi fylgja stundum', x: 'Erfitt er að greina þetta frá áhrifum annarra lyfja í meðferðinni.', r: ['trzauk'] },
    { id: 'utfall', n: 'Hjartað dælir minna', p: [0.25, 4.3, 0.6], tala: '4 af 100', hopur: HERA, rh: ['trzhj'], h: 'Mælt reglulega með ómskoðun', x: 'Það var 1 af 100 án lyfsins. Um 80% þeirra sem þetta kom fyrir jöfnuðu sig.', b: 'GG 1737', r: ['trzhj'] },
    { id: 'bilun', n: 'Hjartabilun', p: [0.3, 4.35, 0.95], alv: true, tala: '8 af 1.000', hopur: HERA, rh: ['trzhj'], h: 'Líklegri með antrasýklínum', x: 'Þau krabbameinslyf skemma hjartað líka. Mæði, bjúgur og hröð þyngdaraukning geta verið merki.', b: 'GG 1737; RD 304', r: ['trzhj', 'trzmus'] },
    { id: 'fostur', n: 'Lítið legvatn', p: [0, 0.35, 0.7], alv: true, tala: '58 af 100', hopur: 'Lítill hópur, 32 fóstur sem greint var frá.', rh: ['trzmedg'], h: 'Hættan er mest eftir þriðja mánuð', x: 'Nýru og lungu fóstursins geta skaðast. Lyfið er um sjö mánuði að hverfa úr blóði.', r: ['trzmedg', 'trzpk'] },
  ],
  spurn: [
    { q: 'Hvers vegna er of mikið af HER2 á sumum krabbameinsfrumum?', o: ['Genið á litningi 17 hefur fjölfaldast', 'Fruman fær HER2 úr blóðinu', 'Estrógen breytist í HER2', 'Viðtakinn brotnar aldrei niður'], x: 'Fleiri eintök af geninu gefa meira prótein.', b: 'GG 1737; Ro 175' },
    { q: 'Hvar sest trastúzúmab?', o: ['Á þann hluta HER2 sem er utan við frumuna', 'Í sæti ATP í kínasanum', 'Á DNA í kjarnanum', 'Á estrógenviðtaka'], x: 'Mótefni eru of stór til að komast í gegnum himnuna.', b: 'GG 1737' },
    { q: 'Til hvers er halinn á mótefninu?', o: ['NK-frumur grípa í hann og drepa frumuna', 'Hann klippir HER2 í sundur', 'Hann opnar jónagöng', 'Hann festir lyfið við blóðrauða'], x: 'NK-frumur eru með Fc-viðtaka sem þekkja hala IgG.', b: 'Ja 435' },
    { q: 'Hvers vegna er fylgst með hjartanu?', o: ['Hjartavöðvafrumur nota HER2 sér til verndar', 'Lyfið þrengir kransæðar', 'Lyfið hækkar kalíum', 'Lyfið stíflar lokurnar'], x: 'Mýs án HER2 í hjartanu fá víkkað hjarta sem dælir illa.', b: 'GG 1737', r: ['trzmus'] },
  ],
}
