import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD, MAGI, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const warfarin: Lyfjagogn = {
  id: 'warfarin', n: 'Warfarín', efni: 'Warfarín', serheiti: ['Coumadin', 'Marevan'], flokkur: 'hjarta', lina: 'Blóðþynning', litur: '#ffd24a', form: { ovirkt: 'Niðurbrotsefni' },
  systur: [['Asenókúmaról', 'Fenprókúmon'], 'GG 860'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Allt lyfið kemst inn', x: 'Nær allur skammturinn frásogast úr smáþörmunum og fer með portæðinni til lifrarinnar.', r: ['warfyf'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Hér verkar lyfið', x: 'Lifrin býr til storkuþættina og lyfið hindrar að þeir verði fullgerðir. Ensímið CYP2C9 á stóran þátt í að brjóta lyfið niður.', b: '342, 344', r: ['warfyf'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Um 99% af lyfinu sitja föst á próteinum í blóðinu og bíða þar.'),
    { id: 'nyru', n: 'Út aftur', h: 'Lyfið er lengi í líkamanum', x: 'Magnið í blóði helmingast á 36 til 42 tímum. Um 80% fara út í þvagi og 20% í hægðum.', r: ['warfyf'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'K-vítamínið kemst ekki í gegn', x: 'Warfarín sest í vasann þar sem K-vítamín á að vera og ensímið lokast utan um það. Notað K-vítamín hleðst upp og lifrina vantar virka gerð þess.', b: '344', r: ['vkorbygg'], an: ['Ensímið endurnýtir K-vítamín', 'Lifrin notar K-vítamín til að fullgera storkuþætti. Við það breytist vítamínið í óvirka gerð. Ensímið VKOR breytir því til baka svo það nýtist aftur og aftur.', '342', ['vkorbygg', 'warfyf']], lykill: [['#8a94a8', 'Notað K-vítamín'], ['#6fe07a', 'Virkt K-vítamín'], ['#ffd24a', 'Warfarín']], smatt: 'Raunveruleg bygging VKOR úr mönnum með warfaríni, skorin í tvennt. Það situr í himnu frymisnetsins í lifrarfrumum.' },
    { t: 'Fyrstu dagarnir', g: 'vefur', sena: 'Thaettir', horn: { fra: [1, 1, 13.5], a: [0.4, 0.05, 0] }, ked: 'thaettir', rofi: ['Fyrir lyfið', 'Næstu dagar'], h: 'Birgðirnar klárast mishratt', x: 'Lyfið eyðir ekki storkuþáttum sem eru þegar í blóðinu. Þáttur VII hverfur á nokkrum tímum en þáttur II á mörgum dögum. Þess vegna kemur full verkun ekki strax.', r: ['fiix'], an: ['Lifrin fyllir á jafnóðum', 'Fjórir storkuþættir þurfa K-vítamín: II, VII, IX og X. Þeir endast mislengi í blóðinu og lifrin býr stöðugt til nýja.', '342', ['warfyf', 'fiix']], lykill: [['#ff9d5c', 'Þáttur VII'], ['#ffd25a', 'Þáttur IX'], ['#7fd8ff', 'Þáttur X'], ['#c49bff', 'Þáttur II, próþrombín']], smatt: 'Reiknað út frá helmingunartíma hvers þáttar og meðaltölum hjá fólki sem hefur tekið lyfið lengi. Einstaklingar eru misjafnir.' },
    { t: 'Blóðtappinn', g: 'vefur', sena: 'TappiWar', horn: { fra: [1.4, 1.8, 14.2], a: [0.4, -0.1, 0] }, ked: 'tappiwar', h: 'Storkuþættina vantar klærnar', x: 'Án virks K-vítamíns vantar hópa á storkuþættina sem grípa í kalsíum og himnur. Þeir ná ekki festu á tappanum og fáir fíbrínþræðir myndast.', b: '344', r: ['glabygg', 'warfyf'], an: ['Tappi vex í bláæð', 'Tappar verða oft til í bláæðum því þar rennur blóðið hægar. Storkuþættir setjast á tappann og búa til fíbrínþræði sem fanga blóðkorn. Ef bútur losnar getur hann borist til lungna.', '342, 344', ['glabygg']], lykill: [['#a77cf5', 'Storkuþáttur'], ['#7df0d0', 'Klær sem halda kalsíum'], ['#e2c690', 'Fíbrín'], ['#b81a26', 'Rauð blóðkorn']], smatt: 'Storkuþættir eru teiknaðir miklu stærri en þeir eru. Lyfið leysir ekki upp tappa sem er kominn.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    thaettir: [['Lifrin býr til storkuþætti.', 'K-vítamín gerir þá virka.', 'Jafn margir verða til og hverfa.'], ['Nýir þættir verða óvirkir.', 'Þeir gömlu hverfa smám saman.', 'Þáttur VII hverfur fyrst.', 'Þættir X og II ráða mestu um vörnina.']],
    tappiwar: [['Storkuþættir festast á tappanum.', 'Þeir búa til þrombín.', 'Þrombín breytir fíbrínógeni í fíbrínþræði.', 'Tappinn stækkar og bútur getur losnað.'], ['Storkuþættirnir eru ófullgerðir.', 'Þeir ná ekki festu.', 'Lítið þrombín og lítið fíbrín verður til.', 'Tappinn verður aðeins lítill vísir.']],
  },
  mark: { skra: 'warfarin', teg: 'ensim', skali: 0.86, y: -0.1, himna: 1.7, litir: ['#d9a05c', '#7a4a1e', '#f6d8a8'], n: ['VKOR', [0.9, 1.7, 0.4], 50], inn: ['#8a94a8', 'Notað K-vítamín'], ut: ['#6fe07a', 'Virkt K-vítamín'], lyf: ['Warfarín', -120], fra: [-2.7, 1.9, 0.9], til: [3, 1.6, 0.9], uti: 'Inni í frymisneti', inni: 'Umfrymi lifrarfrumu' },
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.5, 0.8], hl: -90, lif: ['lifur'], m: 'Ófullgerðir storkuþættir', an: { h: 'Lifrin býr til storkuþætti', x: 'Flestir storkuþættir verða til í lifrinni. K-vítamín er nauðsynlegt til að ljúka við nokkra þeirra.', b: '342, 498' }, med: { h: 'Þættirnir verða til en virka ekki', x: 'Lyfið hindrar endurnýtingu K-vítamíns. Lifrin sendir þá frá sér storkuþætti sem vantar klærnar á.', b: 'GG 861', r: ['warfyf'] } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.3, 0.6], hl: 90, lif: ['heili'], m: 'Færri heilaslög', an: { h: 'Tappi úr hjartanu', x: 'Í gáttatifi dragast gáttirnar ekki saman í takt. Tappi sem losnar og fer með slagæðablóði getur stíflað æð í heila.', b: '344, 366' }, med: { h: 'Rúmlega helmingi færri heilaslög', x: 'Í rannsóknum á 2.900 manns með gáttatif fækkaði heilaslögum um 64% miðað við lyfleysu eða enga meðferð.', r: ['hartaf'] } },
    { id: 'faetur', n: 'Djúpar bláæðar', p: [-0.95, -4.2, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Tappar myndast síður', an: { h: 'Blóðið rennur hægt', x: 'Tappar verða oft til í bláæðum. Þaðan geta þeir borist til lungna og heitir það lungnablóðrek.', b: '344' }, med: { h: 'Storknunin er hægari', x: 'Færri virkir storkuþættir eru í blóðinu. Tappi á þá erfiðara með að myndast og stækka.', b: '344', r: ['fiix'] } },
    { id: 'sar', n: 'Sár', p: [2.88, -1.35, 0.45], hl: -90, sv: 'blettur', blettur: 0.4, d: 9, m: 'Blæðir lengur', an: { h: 'Sár lokast', x: 'Blóðflögur mynda fyrst tappa og fíbrínþræðir styrkja hann.', b: '342' }, med: { h: 'Fíbrínið kemur seinna', x: 'Blóðflögurnar virka áfram en netið sem styrkir tappann er veikara. Sárið blæðir því lengur og marblettir verða stærri.', b: '344' } },
  ],
  auka: [
    { id: 'blaeding', n: 'Alvarleg blæðing', p: KVID, lyf: 3, tala: '3 af 100 á ári', hopur: 'Um 9.000 manns með gáttatif sem fengu warfarín, í tæp tvö ár. Enginn lyfleysuhópur.', rh: ['aristotle'], h: 'Verkunin er líka hættan', x: 'Sama hemlun og ver fólk fyrir tappa lætur sár blæða lengur. Þess vegna er storkan mæld reglulega.', b: '344', r: ['fiix'] },
    { id: 'heili', n: 'Heilablæðing', p: HOFUD, alv: true, lyf: 5, af: 1000, tala: '5 af 1.000 á ári', hopur: 'Sami hópur. Hér eru aðeins talin heilaslög sem stafa af blæðingu.', rh: ['aristotle'], h: 'Æð í heila rofnar', x: 'Þegar storknunin er hæg stöðvast blæðingin seinna. Í heila er lítið pláss og blóðið þrýstir á vefinn í kring.', b: '344', r: ['aristotle'] },
    { id: 'lyfin', n: 'Önnur lyf trufla', p: [-0.6, 2.5, 0.8], h: 'Sama ensím brýtur mörg lyf niður', x: 'Ensímið CYP2C9 í lifrinni eyðir warfaríni. Sum sveppalyf og sýklalyf hægja á því. Þá safnast warfarín upp og blæðingarhætta eykst.', r: ['warfyf'] },
    { id: 'faeda', n: 'K-vítamín í mat', p: MAGI, h: 'Meira K-vítamín vinnur á móti lyfinu', x: 'Grænt kál og spínat eru rík af K-vítamíni. Þegar neyslan sveiflast mikið sveiflast storkan líka.', b: '498', r: ['warflora'] },
    { id: 'hud', n: 'Húðdrep', p: [-0.75, 4.35, 0.75], alv: true, tala: 'Örsjaldgæft', h: 'Lyfið lækkar líka náttúrulega hemla', x: 'Prótein C hemur storknun og þarf líka K-vítamín. Það hverfur á undan flestum storkuþáttum. Í örfáum tilfellum stíflast þá smáæðar í húð fyrstu dagana.', r: ['warhud'] },
    { id: 'fostur', n: 'Fósturskaði', p: [0, -0.4, 0.85], alv: true, tala: 'Tíðni ekki nefnd í heimildinni', h: 'Lyfið fer yfir fylgjuna', x: 'Það getur skaðað fóstrið og valdið blæðingum hjá því.', r: ['warfyf'] },
  ],
  spurn: [
    { q: 'Hvaða vítamín vinnur warfarín á móti?', o: ['K-vítamíni', 'C-vítamíni', 'D-vítamíni', 'B12-vítamíni'], x: 'Lyfið hindrar ensímið sem endurnýtir K-vítamín.', b: '344', r: ['vkorbygg'] },
    { q: 'Hvar eru flestir storkuþættir búnir til?', o: ['Í lifur', 'Í milta', 'Í nýrum', 'Í beinmerg'], x: 'Þess vegna verkar warfarín í lifrinni.', b: '342' },
    { q: 'Af hverju tekur warfarín nokkra daga að ná fullri verkun?', o: ['Storkuþættir sem eru þegar í blóðinu þurfa að klárast', 'Lyfið frásogast mjög hægt', 'Blóðflögurnar þurfa að deyja', 'Lyfið safnast fyrst í beinum'], x: 'Þáttur II helmingast til dæmis á 42 til 72 tímum.', r: ['fiix'] },
    { q: 'Hvað gerir þrombín?', o: ['Breytir fíbrínógeni í fíbrín', 'Leysir upp tappa', 'Býr til K-vítamín', 'Dregur úr storknun'], x: 'Fíbrínþræðirnir mynda netið í tappanum.', b: '342' },
  ],
}
