import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffc24a', 'Hreyfiboð'], ['#ff6a8a', 'Athygli og væntingar'], ['#7ee0c0', 'Tilfinningin „ég stýri þessu“']]
export const starfraentaug: Roskun = {
  id: 'starfraentaug', n: 'Starfræn taugaröskun', flokkur: 'hugur-likami', lina: 'Taugarnar eru heilar en boðin komast ekki rétta leið', litur: '#ffc24a', leit: 'fnd functional neurological disorder starfræn einkenni starfræn flog lömun skjálfti conversion hugbrigðaröskun hoover', tenglar: [['Flogaveiki', '#/sjukdomar/flogaveiki'], ['MS', '#/sjukdomar/ms'], ['Taugar og heili', '#/taugar']],
  hvar: {
    h: 'Tækið er heilt en forritið hikstar', x: 'Lömun, skjálfti, flog eða svimi eru raunveruleg einkenni. Ekki sést skemmd á taugum sem skýrir þau. Smelltu á stað.', r: ['rask_fnd_yfir'],
    stadir: [
      stad('hreyfibork', 'Boðin truflast', { h: 'Sendir hreyfiboð', x: 'Taugar liggja frá hreyfiberki niður í mænu.', b: 'Gu 667' }, { h: 'Brautin er heil', x: 'Sama hreyfing getur tekist ósjálfrátt en brugðist þegar fólk reynir á hana.', r: ['rask_fnd_yfir'], vissa: 'stadfest' }),
      stad('hvirfill', '„Þetta er ekki ég“', { h: 'Ber saman ætlun og útkomu', x: 'Svæði þar sem hvirfil- og gagnaugablað mætast ber saman það sem átti að gerast og það sem gerðist.', r: ['rask_fnd_agi'] }, { h: 'Hreyfingin finnst ósjálfráð', x: 'Virkni þar var minni þegar fólk hafði starfrænan skjálfta en þegar það hermdi eftir honum.', r: ['rask_fnd_agi'], vissa: 'liklegt' }),
      stad('mandla', 'Tengist hreyfikerfinu meira', { h: 'Metur hættu', x: 'Mandlan svarar tilfinningum og streitu.', b: 'Me 562' }, { h: 'Sterkari tenging', x: 'Hún tengdist hreyfisvæðum meira en hjá samanburðarhópi þegar fólk sá andlit með tilfinningasvip.', r: ['rask_fnd_tilf'], vissa: 'liklegt' }),
      stad('laeri', 'Vöðvinn er heill', { h: 'Dregst saman eftir boðum', x: 'Vöðvar og taugar í fæti vinna saman.', b: 'Gu 667' }, { h: 'Kraftur sem kemur og fer', x: 'Hoover-próf getur sýnt fullan kraft í fæti sem annars er máttlaus.', r: ['rask_fnd_yfir'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Fotur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hreyfing án umhugsunar', x: 'Heilinn spáir fyrir um hreyfinguna, sendir boðin og fær staðfestingu til baka.', r: ['rask_fnd_yfir'] },
    sjuk: { h: 'Því meiri athygli, því verr gengur', x: 'Heilinn væntir þess að fóturinn svari ekki. Væntingin vegur þyngra en boðin sem koma frá líkamanum.', r: ['rask_fnd_bayes', 'rask_fnd_yfir'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Fotur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Áður', h: 'Hreyfingin er sjálfkrafa', x: 'Enginn hugsar um hvert skref.', r: ['rask_fnd_yfir'] },
      { n: 'Kveikja', h: 'Oft meiðsli, mígreni eða veikindi', x: 'Streita og áföll auka líkur á röskuninni, en þau vantar líka oft í söguna.', r: ['rask_fnd_yfir'], vissa: 'stadfest' },
      { n: 'Einkennin festast', h: 'Athyglin beinist að fætinum', x: 'Heilinn lærir mynstrið og það keyrir sjálft. Fólk ræður þessu ekki.', r: ['rask_fnd_bayes', 'rask_fnd_agi'], vissa: 'liklegt' },
      { n: 'Hoover-próf', h: 'Krafturinn kemur þegar hugurinn er annars staðar', x: 'Þegar hinum fætinum er lyft þrýstist sá máttlausi sjálfkrafa niður. Þetta sýnir að brautin er heil.', r: ['rask_fnd_yfir'], vissa: 'stadfest' },
      { n: 'Endurhæfing', h: 'Hreyfing lærð aftur', x: 'Unnið er með hreyfingar sem takast og athyglinni beint annað. Batinn er misjafn og sumir hafa einkenni lengi.', r: ['rask_fnd_sjuk', 'rask_fnd_yfir'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Hér er sýnt máttleysi í fæti. Starfræn flog, skjálfti og svimi líta öðruvísi út.',
  },
  einkenni: [
    { id: 'mattur', n: 'Máttleysi eða lömun', p: pt('laeri'), x: 'Fótur eða hönd svarar ekki þegar á reynir.', kedja: ['Athygli og vænting trufla hreyfiboðin.', 'Ósjálfráða leiðin virkar áfram.'], r: ['rask_fnd_yfir'] },
    { id: 'skjalfti', n: 'Skjálfti', p: pt('hond'), x: 'Breytir um takt eða stöðvast þegar hin höndin slær annan takt.', kedja: ['Heilinn ræður illa við tvo takta í einu.', 'Skjálfti af öðrum orsökum heldur sínum takti.'], r: ['rask_fnd_yfir'] },
    { id: 'flog', n: 'Starfræn flog', p: pt('heyrnarborkur'), x: 'Líkjast flogum en rafvirkni heilans er ekki eins og í flogaveiki.', kedja: ['Líklega verður skyndilegt rof í athygli og stjórn.', 'Heilarit sýnir ekki flogavirkni.'], r: ['rask_fnd_yfir', 'rask_fnd_ham'] },
    { id: 'svimi', n: 'Langvinnur svimi', p: pt('eyra'), x: 'Óstöðugleiki sem versnar innan um fólk og hreyfingu.', kedja: ['Oft byrjar þetta eftir svimakast eða veikindi.', 'Heilinn heldur áfram að gæta jafnvægis of vel.'], r: ['rask_fnd_yfir'] },
  ],
  maeling: {
    h: 'Greint út frá jákvæðum merkjum', x: 'Læknir leitar að merkjum sem benda beint á röskunina. Það nægir ekki að myndir séu hreinar.', r: ['rask_fnd_yfir'],
    lidir: [
      { id: 'hoover', n: 'Hoover-próf', heil: 'Jafn kraftur með og án athygli.', x: 'Kraftur sem vantar þegar reynt er á fótinn birtist þegar hinum er lyft.', r: ['rask_fnd_yfir'], s: 0.75 },
      { id: 'mynd', n: 'Segulómun', heil: 'Engin skemmd.', x: 'Oftast hrein. Fólk getur samt haft MS eða flogaveiki samhliða.', r: ['rask_fnd_yfir'], s: 0.5 },
      { id: 'rit', n: 'Heilarit með myndbandi', heil: 'Venjuleg virkni.', x: 'Kast án flogavirkni í riti bendir á starfræn flog.', r: ['rask_fnd_yfir'], s: 0.25 },
    ],
  },
  kedja: ['Kveikja, til dæmis meiðsli eða streita', 'Athygli og vænting beinast að einkenninu', 'Sjálfvirka brautin truflast', 'Mynstrið festist'],
  lyf: [],
  inngrip: [
    { id: 'sjukra', n: 'Sérhæfð sjúkraþjálfun', hlekkur: 2, an: 2, med: 4, h: 'Hreyfing án athygli', x: 'Í stórri rannsókn mældist ekki marktækur munur á líkamsfærni miðað við venjulega meðferð.', r: ['rask_fnd_sjuk'], vissa: 'ovist' },
    { id: 'ham', n: 'Hugræn atferlismeðferð við flogum', hlekkur: 1, an: 2, med: 4, h: 'Köstin trufluðu minna', x: 'Köstum fækkaði ekki marktækt meira en án hennar. Lífsgæði urðu samt betri og lengra leið milli kasta.', r: ['rask_fnd_ham'], vissa: 'liklegt' },
    { id: 'skyring', n: 'Skýr greining', hlekkur: 3, an: 2, med: 3, h: 'Fólk sér að brautin er heil', x: 'Að sýna fólki prófið getur hjálpað því að skilja og treysta greiningunni.', r: ['rask_fnd_yfir'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Ímyndun', adur: 'Fólk gerir sér þetta upp.', nu: 'Heilamyndir sýna mun á starfrænum skjálfta og skjálfta sem er hermdur eftir. Einkennin eru ósjálfráð.', vissa: 'liklegt', r: ['rask_fnd_agi'] },
    { n: 'Röng greining', adur: 'Seinna finnst alltaf önnur skýring.', nu: 'Síðan um 1970 hefur greiningin reynst röng í um 4% tilvika.', vissa: 'stadfest', r: ['rask_fnd_greining'] },
  ],
  spurn: [
    { q: 'Hvað sýnir jákvætt Hoover-próf?', o: ['Að hreyfibrautin er heil', 'Að mænan er sködduð', 'Að vöðvinn er rýr', 'Að fólk er að þykjast'], x: 'Krafturinn birtist þegar athyglin er annars staðar.', r: ['rask_fnd_yfir'] },
    { q: 'Hvað gerist þegar athyglin beinist að einkenninu?', o: ['Það versnar oft', 'Það hverfur alltaf', 'Ekkert', 'Það færist yfir í hina hliðina'], x: 'Þess vegna er æft að beina athyglinni annað.', r: ['rask_fnd_yfir'] },
    { q: 'Hve oft reyndist greiningin röng í nýrri rannsóknum?', o: ['Um 4%', 'Um 30%', 'Um 50%', 'Um 80%'], x: 'Hlutfallið var mun hærra í eldri rannsóknum.', r: ['rask_fnd_greining'] },
    { q: 'Þarf fólk að hafa orðið fyrir áfalli?', o: ['Nei, en það eykur líkurnar', 'Já, alltaf', 'Já, í æsku', 'Nei, það skiptir engu'], x: 'Oft finnst engin streita í sögunni.', r: ['rask_fnd_yfir'] },
  ],
  visb: ['Kona fær máttlausan fót eftir smávægileg meiðsli.', 'Segulómun er hrein.', 'Þegar hún lyftir hinum fætinum kemur krafturinn.', 'Hún er ekki að gera sér þetta upp.'],
}
