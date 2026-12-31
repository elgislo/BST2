import { KVID, MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#6fe0d0'
const COCHRANE = 'Konur sem tóku levónorgestrel í samantekt Cochrane 2026. Enginn hópur fékk lyfleysu.'

export const levonorgestrel: Lyfjagogn = {
  id: 'levonorgestrel', n: 'Levónorgestrel', efni: 'Levónorgestrel', serheiti: ['Plan B'], flokkur: 'hormon', lina: 'Neyðargetnaðarvörn', litur: LYF,
  systur: [['Úlipristal'], 'GG 1185'],
  ferd: [
    munnur('Ein tafla, eins fljótt og hægt er', 'Lyfið er tekið eftir óvarið kynlíf eða þegar önnur vörn brást. Það er ætlað innan 72 klukkustunda.', ['levwho', 'levdagar']),
    { id: 'tharmar', n: 'Þarmar', h: 'Inn í blóðið', x: 'Hormónið er fituleysanlegt og smýgur gegnum þarmavegginn.', r: ['prgpk'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Nær allt sleppur í gegn', x: '87 til 100% komast út í blóðið. Lyf sem örva ensímið CYP3A4 láta lifrina brjóta það hraðar niður.', r: ['prgpk', 'levefa'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Helmingurinn er farinn eftir 12 til 38 klukkustundir.', ['prgpk']),
    { id: 'heiladingull', n: 'Heiladingull', h: 'Þar þarf lyfið að verka', x: 'Undirstúka og heiladingull nema hormónið og LH rýkur ekki upp.', b: '553, 556', r: ['levblast'], vegur: 'heiladingull', fra: 'virkt', til: 'virkt', lif: ['heiladingull', 'undirstuka'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónið stýrir genum', x: 'Levónorgestrel sest í sæti prógesteróns. Tveir viðtakar para sig þá saman og setjast á DNA, og fruman les önnur gen.', b: '308', r: ['prgbygg', 'prgkjarni'], an: ['Viðtakinn bíður í kjarnanum', 'Án hormóns halda fylgiprótein prógesterónviðtakanum frá DNA.', '308', ['prgkjarni', 'prgstadur']], lykill: [['#c987b0', 'Prógesterónviðtaki'], ['#ffd24a', 'Levónorgestrel', { medLyfi: true }], ['#7ce0ff', 'RNA']], smatt: 'Sama efni og viðtaki og í getnaðarvarnarpillunni.' },
    { t: 'Toppurinn', g: 'vefur', sena: 'Toppurinn', ked: 'toppur', horn: { fra: [2.4, 1.6, 15.6], a: [1.45, -0.1, 0] }, h: 'Egglosinu er frestað', x: 'Ef lyfið er tekið áður en LH byrjar að hækka kemur toppurinn ekki á réttum tíma. Eggið situr áfram í eggbúinu.', b: '553, 556', r: ['levblast', 'levegg'], an: ['LH kemur egglosi af stað', 'Um miðjan tíðahringinn rýkur LH upp. Um sólarhring síðar losnar eggið.', '551, 552; Gu 990'], lykill: [['#5ab0ff', 'LH'], ['#c48aff', 'FSH'], ['#ff9ad0', 'Estrógen'], ['#ffc24a', 'Prógesterón'], [LYF, 'Levónorgestrel', { medLyfi: true }]] },
    { t: 'Tímasetningin', g: 'vefur', sena: 'Timinn', hluti: 'Thunganir', ked: 'timi', rofi: ['Fyrir egglos', 'Eftir egglos'], horn: { fra: [0.6, 0.5, 14], a: [0.35, 0, 0] }, h: 'Of seint til að stöðva það', x: 'Eggið er komið út og lyfið breytir engu. Þunganir urðu jafn margar og búist var við.', r: ['levnoe', 'levnoe2'], an: ['Sáðfrumurnar bíða til einskis', 'Þær lifa í allt að fimm daga. Þegar egglosinu er frestað eru þær dánar áður en eggið kemur.', 'Gu 1001', ['levwilcox', 'levnoe']], lykill: [['#ffd98a', 'Egg'], ['#dfe8ff', 'Sáðfruma'], ['#a888c8', 'Eggbú'], [LYF, 'Levónorgestrel']] },
    { t: 'Legslíman', g: 'vefur', sena: 'Slimhudin', horn: { fra: [0.8, 0.8, 14], a: [0.4, 0, 0] }, h: 'Lyfið stöðvar ekki bólfestu', x: 'Ef egg hefur frjóvgast festist það jafn oft og án lyfsins. Lyfið veldur því ekki fóstureyðingu.', b: 'GG 1837', r: ['levblast', 'levnoe'], an: ['Fósturvísir festist í leginu', 'Um viku eftir frjóvgun grefur hann sig inn í legslímuna.', 'Gu 1004'], lykill: [['#7fb8e8', 'Næringarhýði'], ['#f0a04a', 'Innri frumumassi'], ['#d9606a', 'Legslíma'], [LYF, 'Levónorgestrel', { medLyfi: true }]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    toppur: [['Eggbúið vex og losar estrógen.', 'LH rýkur upp.', 'Eggið losnar.'], ['Lyfið nær til heilans.', 'LH helst lágt.', 'Eggið situr kyrrt í eggbúinu.']],
    timi: [['Lyfið frestar egglosi.', 'Sáðfrumurnar bíða og deyja.', 'Eggið losnar of seint fyrir þær.'], ['Eggið er þegar laust.', 'Sáðfrumurnar ná til þess.', 'Það getur frjóvgast.']],
  },
  mark: { skra: 'pillan', teg: 'kjarni', fylgd: true, skali: 0.86, y: 0.95, litir: ['#c987b0', '#6e3560', '#f4d0e6'], n: ['Prógesterónviðtaki', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['Levónorgestrel', 60], inni: 'Kjarni frumunnar' },
  ahrif: [
    { id: 'heiladingull', n: 'Heiladingull', p: [0.05, 6.55, 0.2], hl: 80, lif: ['heiladingull'], d: 8, m: 'LH helst lágt', an: { h: 'LH rýkur upp um miðjan hring', x: 'Það er merkið sem losar eggið.', b: '552, 553' }, med: { h: 'Merkið kemur ekki', x: 'Þegar LH er þegar farið að hækka gerir lyfið lítið gagn. Þá kom egglos nær jafn oft og á lyfleysu.', r: ['levegg'] } },
    { id: 'eggjastokkar', n: 'Eggjastokkar', p: [0.41, -0.14, 0.2], hl: 70, lif: ['eggjastokkar'], m: 'Egglosi frestað', med: { h: 'Eggið bíður', x: 'Egglos getur komið síðar í sama tíðahring. Lyfið ver ekki gegn þungun af kynlífi eftir að það er tekið.', r: ['levobmi'] } },
    { id: 'vorn', n: 'Vörnin', p: [0.1, 1.1, 0.9], hl: 90, m: 'Fækkar þungunum', an: { h: 'Fer eftir degi', x: 'Líkur á þungun eru 10% fimm dögum fyrir egglos en 33% á egglosdegi.', r: ['levwilcox'] }, med: { h: '1 til 3 af 100 urðu þungaðar', x: 'Lyfið kom í veg fyrir um tvær af hverjum þremur þungunum sem búist var við. Þungun varð oftar hjá konum með offitu, en Lyfjastofnun Evrópu taldi ekki sannað að lyfið verki verr hjá þeim.', r: ['levwho', 'levupa', 'levnoe', 'levpirox', 'levobmi', 'levema'] } },
    { id: 'lifur', n: 'Önnur lyf', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Önnur lyf', an: { h: 'Lifrin brýtur hormónið niður', x: 'Ensímið CYP3A4 á stóran þátt í því.', r: ['prgpk'] }, med: { h: 'Sum lyf flýta niðurbrotinu', x: 'HIV-lyfið efavírenz minnkaði magnið í blóði um 56%. Sum flogalyf, rífampisín og jóhannesarjurt örva sama ensím.', b: 'RD 135, 137, 155', r: ['levefa'] } },
  ],
  auka: [
    { id: 'bletta', n: 'Blettablæðingar', p: [0, -0.5, 0.8], tala: '24 til 29 af 100', hopur: COCHRANE, rh: ['levmife'], h: 'Slímhúðin bregst við hormóninu', x: 'Þær geta komið áður en næstu tíðir byrja.' },
    { id: 'tidir', n: 'Tíðir færast til', p: KVID, tala: '18 af 100 fyrr, 7 af 100 síðar', hopur: COCHRANE, rh: ['levmife'], h: 'Oftast koma þær nálægt réttum degi', x: 'Flestar fengu tíðir innan tveggja daga frá því sem búist var við. Ef þær láta bíða eftir sér getur þungunarpróf skorið úr.', r: ['levwho', 'levmife'] },
    { id: 'ogledi', n: 'Ógleði', p: MAGI, tala: '13 af 100', hopur: COCHRANE, rh: ['levmife'], h: 'Gengur yfir', x: '1 til 2 af 100 köstuðu upp. Eldri aðferð með estrógeni olli miklu meiri ógleði.', b: 'GG 1837', r: ['levmife', 'levcoch'] },
    { id: 'fostur', n: 'Ef þungun verður samt', p: [0, 0.35, 0.7], h: 'Ekki fleiri fósturgallar', x: 'Í rannsókn á 332 þunguðum konum sem höfðu tekið lyfið voru fósturlát og gallar jafn algeng og hjá hinum.', b: 'GG 1837', r: ['levmedg', 'levblast'], tala: 'Enginn munur' },
  ],
  spurn: [
    { q: 'Hvernig kemur levónorgestrel í veg fyrir þungun?', o: ['Það frestar egglosi', 'Það drepur sáðfrumur', 'Það losar fósturvísi úr leginu', 'Það lokar eggjaleiðurunum'], x: 'LH rýkur ekki upp og eggið bíður í eggbúinu.', r: ['levblast'] },
    { q: 'Hvenær gerir lyfið ekkert gagn?', o: ['Eftir egglos', 'Fyrstu daga tíðahringsins', 'Viku fyrir egglos', 'Þremur dögum fyrir egglos'], x: 'Þá er eggið þegar komið út.', r: ['levnoe'] },
    { q: 'Hvers vegna dugar að fresta egglosi um nokkra daga?', o: ['Sáðfrumurnar deyja á meðan', 'Eggið skemmist', 'Legið lokast', 'Sáðfrumurnar snúa við'], x: 'Sáðfrumur lifa í allt að fimm daga.', r: ['levwilcox'] },
    { q: 'Hvað gerist ef egg hefur þegar frjóvgast?', o: ['Fósturvísirinn festist eins og án lyfsins', 'Lyfið eyðir því', 'Það verða tvíburar', 'Legslíman losnar strax'], x: 'Lyfið stöðvar ekki bólfestu.', b: 'GG 1837', r: ['levblast'] },
  ],
}
