import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#7f8fe8', 'Djúpsvefn'], ['#ff9ad0', 'Draumsvefn'], ['#ff6a6a', 'Ótti'], ['#ffd27a', 'Draumurinn endurskrifaður']]
export const martradir: Roskun = {
  id: 'martradir', n: 'Martraðaröskun', flokkur: 'svefn', lina: 'Draumar sem vekja og fylgja manni fram á dag', litur: '#a08ae8', leit: 'martraðir martröð nightmare disorder vondir draumar IRT draumsvefn', hjalp: 'lidan', tenglar: [['Áfallastreituröskun', '#/raskanir/afallastreita'], ['Svefnganga og svefnlömun', '#/raskanir/svefnganga'], ['Svefnleysi', '#/raskanir/svefnleysi']],
  hvar: {
    h: 'Heilinn er vakandi í svefni', x: 'Allir fá martraðir stöku sinnum. Þetta verður röskun þegar þær koma aftur og aftur og spilla svefni og degi. Smelltu á stað.', r: ['rask_mar_aasm'],
    stadir: [
      stad('mandla', 'Óttinn í draumnum', { h: 'Vaktar hættur', x: 'Mandlan gefur minningum tilfinningalegt vægi.', b: 'Me 561, 562' }, { h: 'Óttinn dofnar ekki', x: 'Ein kenning er að draumar hjálpi okkur að venjast ótta og að í martröðum bregðist það.', r: ['rask_mar_likan'], vissa: 'ovist' }),
      stad('framheili', 'Slökkvir á ótta', { h: 'Lærir að hættan sé liðin', x: 'Miðlægur hluti framheilans hjálpar okkur að hætta að óttast það sem er ekki lengur hættulegt.', b: 'Me 563' }, { h: 'Nær ekki yfirhöndinni', x: 'Þetta er kenning sem byggir á rannsóknum á svefni, ótta og áfallastreitu.', r: ['rask_mar_likan'], vissa: 'ovist' }, undefined, 60),
      stad('stofn', 'Draumsvefninn', { h: 'Kveikir á draumsvefni', x: 'Taugafrumur í heilastofni hleypa draumsvefni af stað. Hann kemur á um 90 mínútna fresti.', b: 'Me 220; Gu 721' }, { h: 'Lengstur undir morgun', x: 'Loturnar lengjast þegar líður á nóttina. Þá er líka mest hætta á martröðum.', b: 'Gu 721', vissa: 'liklegt' }, undefined, 100),
      stad('hjarta', 'Vaknar með hjartslátt', { h: 'Hægir á sér í djúpsvefni', x: 'Blóðþrýstingur og öndun lækka um 10 til 30%.', b: 'Gu 721' }, { h: 'Óreglulegur í draumsvefni', x: 'Hjartsláttur og öndun verða óregluleg þegar okkur dreymir.', b: 'Gu 721', vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Draumurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Draumur sem gleymist', x: 'Heilinn er mjög virkur en vöðvarnir slakir.', b: 'Gu 721, 722' },
    sjuk: { h: 'Draumur sem vekur', x: 'Ógnin nálgast og fólk glaðvaknar. Það man drauminn skýrt og á erfitt með að sofna aftur.', r: ['rask_mar_aasm'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Draumurinn', horn: HORN, lykill: LYKILL, heiti: 'Ein nótt og leiðin út',
    stig: [
      { n: 'Djúpsvefn', h: 'Fyrri hluti nætur', x: 'Heilabylgjurnar eru hægar og stórar. Hér verða svefnganga og svefnhræðsla, ekki martraðir.', b: 'Gu 721, 725' },
      { n: 'Martröð', h: 'Seinni hluti nætur', x: 'Ógn, flótti eða skömm. Fólk vaknar og veit strax hvar það er.', b: 'Gu 721', r: ['rask_mar_aasm'], vissa: 'stadfest' },
      { n: 'Vítahringur', h: 'Óttast svefninn', x: 'Sumir vaka lengur til að sleppa við draumana. Þreytan spillir þá deginum.', r: ['rask_mar_aasm'], vissa: 'liklegt' },
      { n: 'Endurskrifun', h: 'Nýr endir á daginn', x: 'Fólk breytir draumnum eins og það vill og æfir nýju útgáfuna í huganum í vöku.', r: ['rask_mar_myndir', 'rask_mar_aasm'], vissa: 'stadfest' },
      { n: 'Eftir', h: 'Færri martraðir', x: 'Árangurinn hélst í 6 til 12 mánuði í samantekt rannsókna.', r: ['rask_mar_myndir'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Tölur um meðferð koma mest frá fólki með martraðir eftir áföll. Um 4% fullorðinna eru með martraðaröskun.',
  },
  einkenni: [
    { id: 'vaknar', n: 'Vaknar með andköfum', p: pt('hjarta'), x: 'Er strax vel vakandi og man drauminn.', kedja: ['Draumurinn varð of ógnvekjandi.', 'Heilinn er þegar virkur í draumsvefni.'], b: 'Gu 721, 722' },
    { id: 'forðast', n: 'Forðast að sofna', p: pt('framheili'), x: 'Frestar svefni eða sefur með ljósið kveikt.', kedja: ['Svefn tengist ótta.', 'Minni svefn eykur þreytu og vanlíðan.'], r: ['rask_mar_aasm'] },
    { id: 'dagur', n: 'Dagurinn litast', p: pt('mandla'), x: 'Óhugurinn situr eftir í marga klukkutíma.', kedja: ['Minningin um drauminn er skýr.', 'Tilfinningin fylgir henni.'], r: ['rask_mar_aasm'] },
    { id: 'annad', n: 'Fylgir öðrum vanda', p: pt('dreki'), x: 'Algengari hjá fólki með áfallastreitu, þunglyndi og kvíða.', kedja: ['Fólk með mjög tíðar martraðir var oftar með aðra geðröskun.', 'Erfðir skýra rúman þriðjung munar milli fullorðinna.'], r: ['rask_mar_tviburar'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Samtal dugar oftast. Svefnmæling er gerð ef fólk hreyfir sig mikið eða slasar sig.', r: ['rask_mar_aasm'],
    lidir: [
      { id: 'timi', n: 'Hvenær nætur', heil: 'Vaknar ekki.', x: 'Martraðir koma helst seint á nóttu. Svefnhræðsla kemur snemma og þá man fólk lítið.', b: 'Gu 721', s: 0.25 },
      { id: 'lyf', n: 'Lyf og áfengi', heil: 'Engin tengsl.', x: 'Betablokkar geta valdið martröðum. Það getur líka gerst þegar hætt er að drekka og draumsvefn eykst aftur.', b: 'GG 317; Me 317', s: 0.5 },
      { id: 'afall', n: 'Áföll', heil: 'Engin saga.', x: 'Endurtekin martröð um sama atburð getur verið hluti af áfallastreitu.', b: 'Me 582', r: ['rask_mar_aasm'], s: 0.5 },
    ],
  },
  kedja: ['Næmi, streita eða áfall', 'Óttinn dofnar ekki í draumsvefni', 'Fólk vaknar og man drauminn', 'Kvíði fyrir svefni og þreyta'],
  lyf: [],
  inngrip: [
    { id: 'irt', n: 'Endurskrifa drauminn', hlekkur: 1, an: 1, med: 4, h: 'Meðferðin sem mælt er með', x: 'Martröðin er skrifuð niður, henni breytt og nýja útgáfan æfð í vöku. Martröðum fækkaði nokkuð.', r: ['rask_mar_aasm', 'rask_mar_samanb'], vissa: 'stadfest' },
    { id: 'prasosin', n: 'Prasósín', hlekkur: 1, an: 1, med: 4, h: 'Lokar á noradrenalín', x: 'Fækkaði martröðum eftir áföll álíka mikið og endurskrifun. Niðurstöður eru þó misjafnar.', b: 'GG 308', r: ['rask_mar_samanb', 'rask_mar_aasm'], vissa: 'liklegt' },
    { id: 'orsok', n: 'Laga kveikjuna', hlekkur: 0, an: 1, med: 0, h: 'Lyf, áfengi eða annar svefnvandi', x: 'Ef lyf eða svefnröskun kveikir martraðirnar er byrjað þar.', b: 'GG 317; Me 317', vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Bara fyrir börn', adur: 'Fullorðið fólk vex upp úr martröðum.', nu: 'Um 4% fullorðinna eru með martraðaröskun. Tilhneigingin er nokkuð stöðug frá æsku.', vissa: 'stadfest', r: ['rask_mar_aasm', 'rask_mar_tviburar'] },
    { n: 'Best að gleyma þeim', adur: 'Ekki hugsa um drauminn.', nu: 'Að vinna með drauminn í vöku og breyta honum dregur úr martröðum.', vissa: 'stadfest', r: ['rask_mar_myndir', 'rask_mar_aasm'] },
  ],
  spurn: [
    { q: 'Hvenær nætur koma martraðir helst?', o: ['Seint, þegar draumsvefninn er lengstur', 'Fyrstu mínúturnar', 'Aðeins í djúpsvefni', 'Aðeins á daginn'], x: 'Draumsvefnslotur lengjast þegar líður á nóttina.', b: 'Gu 721' },
    { q: 'Hvernig greinist martröð frá svefnhræðslu?', o: ['Fólk vaknar að fullu og man drauminn', 'Fólk man ekkert', 'Hún kemur fyrsta klukkutímann', 'Fólk gengur um í svefni'], x: 'Svefnhræðsla kemur úr djúpsvefni snemma nætur.', b: 'Gu 721' },
    { q: 'Hvað er gert í endurskrifun drauma?', o: ['Draumnum er breytt og nýja útgáfan æfð í vöku', 'Fólk er vakið á klukkutíma fresti', 'Fólk sefur ekki í þrjá daga', 'Draumurinn er tekinn upp á myndband'], x: 'Þetta er meðferðin sem bandarísk svefnlæknasamtök mæla með.', r: ['rask_mar_aasm'] },
    { q: 'Hvaða lyfjaflokkur getur valdið martröðum?', o: ['Betablokkar', 'Sýklalyf við hálsbólgu', 'Járntöflur', 'D-vítamín'], x: 'Þeir geta líka valdið þreytu og svefnleysi.', b: 'GG 317' },
  ],
  visb: ['Manneskja er farin að vaka lengur en hún þarf.', 'Hún er þreytt á daginn en ekkert er að skjaldkirtlinum.', 'Undir morgun vaknar hún með hjartslátt og er strax glaðvakandi.', 'Hún man hvert smáatriði: Einhver var á eftir henni.'],
}
