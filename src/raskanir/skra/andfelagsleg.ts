import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#8fc0ff', 'Skilur líðan annarra'], ['#ff7a8a', 'Finnur til með öðrum'], ['#ffd24a', 'Sjálfsmat']]
export const andfelagsleg: Roskun = {
  id: 'andfelagsleg', n: 'Andfélagsleg röskun og sjálfsdýrkun', flokkur: 'personuleiki', lina: 'Að skilja tilfinningu er annað en að finna hana', litur: '#9fb4ff', leit: 'andfélagsleg persónuleikaröskun antisocial siðblinda psychopathy sjálfsdýrkun narcissistic narsissismi athyglissýki histrionic samkennd', hjalp: 'lidan', tenglar: [['Persónuleikaraskanir', '#/raskanir/personuleiki'], ['Hvatastjórnunar- og hegðunarraskanir', '#/raskanir/hvatastjornun']],
  hvar: {
    h: 'Tvenns konar samkennd', x: 'Hugræn samkennd er að skilja hvað öðrum finnst. Tilfinningaleg samkennd er að finna það með þeim. Smelltu á stað.', r: ['rask_and_samk'],
    stadir: [
      stad('eyja', 'Sársauki annarra snertir minna', { h: 'Finnur til með öðrum', x: 'Eyjarbörkurinn virkjast bæði við eigin sársauka og annarra.', r: ['rask_and_samk'] }, { h: 'Svarar eigin sársauka en ekki annarra', x: 'Fanga með mikla siðblindu vantaði þetta svar þegar þeir ímynduðu sér sársauka annarra.', r: ['rask_and_samk'], vissa: 'liklegt' }),
      stad('mandla', 'Ótti kennir minna', { h: 'Lærir af refsingu', x: 'Mandlan tengir hættu við minningu og hegðun.', b: 'Me 561' }, { h: 'Minni og svarar síður', x: 'Í siðblindu tengist þetta því að ótti og sektarkennd stýra hegðun lítið.', r: ['rask_and_sid'], vissa: 'liklegt' }),
      stad('framheili', 'Afleiðingar vega lítið', { h: 'Vegur kosti', x: 'Framheilinn ber saman gróða núna og tap síðar.', b: 'Me 78' }, { h: 'Hvatvísi og skammsýni', x: 'Yfirborð heilabarkar var minna hjá þeim sem sýndu andfélagslega hegðun frá æsku og fram á fullorðinsár.', r: ['rask_and_heili'], vissa: 'liklegt' }),
      stad('umbun', 'Umbun togar meira', { h: 'Metur ávinning', x: 'Umbunarkjarninn svarar því sem er eftirsótt.', b: 'Me 289' }, { h: 'Ávinningur vegur þyngra en áhætta', x: 'Truflun í rákakjarna tengist því hvernig fólk velur þegar bæði umbun og refsing eru í boði.', r: ['rask_and_sid'], vissa: 'liklegt' }, undefined, 110),
    ],
  },
  bilun: {
    sena: 'Samkennd', horn: HORN, lykill: LYKILL,
    heil: { h: 'Tvær leiðir opnar', x: 'Þegar einhver meiðir sig skilur þú það og finnur líka fyrir því.', r: ['rask_and_samk'] },
    sjuk: { h: 'Önnur leiðin er dauf', x: 'Skilningurinn getur verið í lagi þótt tilfinninguna vanti.', r: ['rask_and_samk', 'rask_and_sid'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Samkennd', horn: HORN, lykill: LYKILL, heiti: 'Ólíkar birtingarmyndir',
    stig: [
      { n: 'Samkennd', h: 'Skilur og finnur', x: 'Sjálfsmatið þolir gagnrýni.', r: ['rask_and_samk'] },
      { n: 'Andfélagsleg', h: 'Réttur annarra er virtur að vettugi', x: 'Mynstrið byrjar fyrir 15 ára aldur. Ekki eru allir með siðblindu, hún er sjaldgæfari eða um 1%.', b: 'Me 204', r: ['rask_and_sid'], vissa: 'stadfest' },
      { n: 'Sjálfsdýrkun', h: 'Stórt en brothætt sjálfsmat', x: 'Tvær gerðir eru þekktar: yfirlætisfull og viðkvæm. Undir niðri er oft skömm.', r: ['rask_and_nars', 'rask_and_prof'], vissa: 'liklegt' },
      { n: 'Athyglissýki', h: 'Þarf að vera í miðjunni', x: 'Sterkar en grunnar tilfinningar. Þetta er lítið rannsakað og er ekki sérstök greining í ICD-11.', r: ['rask_and_vidd'], vissa: 'ovist' },
      { n: 'Meðferð', h: 'Erfitt en ekki vonlaust', x: 'Skemameðferð hjálpaði fólki með sjálfsdýrkun. Rannsóknir á andfélagslegri röskun eru fáar og veikar.', r: ['rask_and_skema', 'rask_and_medf'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Flest fólk með persónuleikaröskun er ekki ofbeldisfullt. Greining er aldrei gerð út frá frásögn annarra.',
  },
  einkenni: [
    { id: 'idrun', n: 'Lítil iðrun', p: pt('eyja'), x: 'Fólk veit að það særði aðra en finnur lítið fyrir því.', kedja: ['Skilningurinn er til staðar.', 'Tilfinningaleg samkennd er dauf.'], r: ['rask_and_samk'] },
    { id: 'hvat', n: 'Hvatvísi og árásargirni', p: pt('framheili'), x: 'Áhætta er tekin þótt illa hafi farið áður.', kedja: ['Refsing kennir lítið.', 'Umbunin núna vegur þyngst.'], b: 'Me 78, 204', r: ['rask_and_sid'] },
    { id: 'gagn', n: 'Þolir illa gagnrýni', p: pt('mandla'), x: 'Lítil athugasemd kallar fram reiði eða skömm.', kedja: ['Sjálfsmatið er brothætt.', 'Það þarf stöðuga staðfestingu.'], r: ['rask_and_prof', 'rask_and_nars'] },
    { id: 'adrir', n: 'Tengsl slitna', p: pt('hjarta'), x: 'Aðrir gefast upp á því að vera notaðir eða dæmdir.', kedja: ['Þarfir annarra gleymast.'], r: ['rask_and_prof'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Fólk leitar sjaldan hjálpar vegna röskunarinnar sjálfrar heldur vegna þunglyndis, fíknar eða sambandsslita.', r: ['rask_and_prof', 'rask_and_medf'],
    lidir: [
      { id: 'aeska', n: 'Saga úr æsku', heil: 'Stök prakkarastrik.', x: 'Hegðunarröskun fyrir 15 ára aldur er skilyrði andfélagslegrar röskunar.', r: ['rask_and_sid'], s: 0.25 },
      { id: 'samk', n: 'Samkennd', heil: 'Skilur og finnur til.', x: 'Bæði er spurt um skilning og um tilfinningu.', r: ['rask_and_samk'], s: 0.25 },
      { id: 'sjalf', n: 'Sjálfsmat', heil: 'Nokkuð stöðugt.', x: 'Sveiflast milli yfirburða og skammar í sjálfsdýrkun.', r: ['rask_and_prof'], s: 0.5 },
    ],
  },
  kedja: ['Erfðir, skapgerð og uppvöxtur', 'Tilfinningaleg samkennd er dauf eða sjálfsmatið brothætt', 'Eigin þarfir ganga fyrir', 'Tengsl slitna og mynstrið festist'],
  lyf: [],
  inngrip: [
    { id: 'skema', n: 'Skemameðferð', hlekkur: 1, an: 2, med: 4, h: 'Unnið með skömmina undir', x: 'Fleiri náðu bata en með venjulegri meðferð. Fólk með sjálfsdýrkun var lítill hluti rannsóknarinnar.', r: ['rask_and_skema'], vissa: 'liklegt' },
    { id: 'snemma', n: 'Snemma á ævinni', hlekkur: 0, an: 1, med: 4, h: 'Stuðningur við börn og foreldra', x: 'Þjálfun sem beinist að undanfara siðblindu hjá börnum og unglingum hefur skilað árangri.', r: ['rask_and_sid'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Siðblinda og andfélagsleg röskun', adur: 'Þetta tvennt er það sama.', nu: 'Andfélagsleg röskun er greind eftir hegðun. Siðblinda felur líka í sér grunnar tilfinningar og litla sektarkennd.', vissa: 'stadfest', r: ['rask_and_sid'] },
    { n: 'Sjálfsöryggi', adur: 'Fólk með sjálfsdýrkun elskar sjálft sig.', nu: 'Sjálfsmatið er oft brothætt og viðkvæm gerð er þekkt.', vissa: 'liklegt', r: ['rask_and_nars', 'rask_and_prof'] },
  ],
  spurn: [
    { q: 'Hvað er tilfinningaleg samkennd?', o: ['Að finna til með öðrum', 'Að vita hvað klukkan er', 'Að muna nöfn', 'Að geta reiknað líkur'], x: 'Hugræn samkennd er að skilja líðan annarra.', r: ['rask_and_samk'] },
    { q: 'Hvenær þarf vandinn að hafa byrjað til að greina megi andfélagslega persónuleikaröskun?', o: ['Fyrir 15 ára aldur', 'Eftir fertugt', 'Eftir höfuðhögg', 'Á meðgöngu'], x: 'Hegðunarröskun í æsku er skilyrði.', r: ['rask_and_sid'] },
    { q: 'Hvaða tvær gerðir sjálfsdýrkunar eru þekktar?', o: ['Yfirlætisfull og viðkvæm', 'Heit og köld', 'Stutt og löng', 'Hægri og vinstri'], x: 'Þær eru ólíkar innbyrðis.', r: ['rask_and_nars'] },
    { q: 'Hve algeng er siðblinda?', o: ['Um 1%', 'Um 20%', 'Um 50%', 'Um 0,00001%'], x: 'Hún er miklu algengari meðal fanga.', r: ['rask_and_sid'] },
  ],
  visb: ['Maður segir öllum að hann sé bestur á vinnustaðnum.', 'Hann fær eina athugasemd á fundi.', 'Hann verður æfur og talar ekki við yfirmanninn í viku.', 'Í viðtali kemur fram mikil skömm.'],
}
