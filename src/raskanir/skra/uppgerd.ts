import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#e8dcc8', 'Hlutverk sjúklings'], ['#ffb066', 'Umhyggja'], ['#7f9fd8', 'Rannsóknir og aðgerðir']]
export const uppgerd: Roskun = {
  id: 'uppgerd', n: 'Uppgerðarröskun', flokkur: 'hugur-likami', lina: 'Þegar veikindi verða leið að umhyggju', litur: '#e0a878', leit: 'uppgerðarröskun factitious disorder munchausen münchausen heilkenni by proxy uppgerð gerviveikindi medical child abuse', hjalp: 'lidan', tenglar: [['Starfræn taugaröskun', '#/raskanir/starfraentaug'], ['Heilsukvíði', '#/raskanir/heilsukvidi']],
  hvar: {
    h: 'Einkennin eru sett á svið, vanlíðanin ekki', x: 'Fólk segir frá, ýkir eða kallar fram veikindi vísvitandi. Það fær hvorki fé né frí fyrir. Á sjúkrahúsum er oft miðað við um 1%, en talan er óviss. Smelltu á stað.', r: ['rask_upp_lancet', 'rask_upp_tidni'],
    stadir: [
      stad('framheili', 'Heldur sögunni saman', { h: 'Geymir og skipuleggur', x: 'Framheilinn heldur mörgum upplýsingum í vinnsluminni í einu.', b: 'Gu 703' }, { h: 'Leyndin kostar vinnu', x: 'Þegar fólk segir ósatt í rannsóknum eykst virkni í framheila. Heilinn í uppgerðarröskun hefur nær ekkert verið rannsakaður.', r: ['rask_upp_lygi'], vissa: 'ovist' }),
      stad('mandla', 'Vanlíðanin undir', { h: 'Bregst við tilfinningum', x: 'Mandlan tengir atburði við ótta og aðrar tilfinningar.', b: 'Me 562' }, { h: 'Oft depurð og fyrri áföll', x: 'Um 30% voru með þunglyndi í yfirliti rannsókna. Áföll í æsku eru algeng í sögu fólks.', r: ['rask_upp_thung'], vissa: 'liklegt' }),
      stad('magi', 'Raunverulegur skaði', { h: 'Skoðað þegar þörf er á', x: 'Rannsóknir og aðgerðir eru gerðar þegar gagnið er meira en áhættan.', r: ['rask_upp_dagl'] }, { h: 'Óþarfar aðgerðir skaða', x: 'Líkaminn getur borið varanlegt mein af inngripum sem engin þörf var á.', r: ['rask_upp_dagl', 'rask_upp_mayo'], vissa: 'stadfest' }, 'Kviður'),
    ],
  },
  bilun: {
    sena: 'Hlutverk', horn: HORN, lykill: LYKILL,
    heil: { h: 'Öll þurfum við umhyggju', x: 'Flestir geta sagt frá vanlíðan og fengið stuðning án þess að vera veikir.', r: ['rask_upp_dagl'] },
    sjuk: { h: 'Veikindin opna dyrnar', x: 'Í hlutverki sjúklings kemur umhyggjan. Fólk veit að sagan er ósönn og oft líka hvað það sækir í, en á erfitt með að hætta.', r: ['rask_upp_raddir', 'rask_upp_lancet'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Hlutverk', horn: HORN, lykill: LYKILL, heiti: 'Hringurinn',
    stig: [
      { n: 'Vanlíðan', h: 'Einmanaleiki sem fáir sjá', x: 'Missir, áföll eða erfið tengsl í æsku eru algeng í sögu fólks.', r: ['rask_upp_thung'], vissa: 'liklegt' },
      { n: 'Hlutverkið', h: 'Veikindi í stað orða', x: 'Einkennin eru sett á svið. Það er meðvitað, ólíkt starfrænum einkennum.', r: ['rask_upp_raddir', 'rask_upp_fnd'], vissa: 'stadfest' },
      { n: 'Umhyggjan', h: 'Léttir sem endist stutt', x: 'Fólk í netspjalli lýsti þessu eins og fíkn: löngun, léttir og svo sama þörf aftur.', r: ['rask_upp_raddir'], vissa: 'ovist' },
      { n: 'Skaðinn', h: 'Inngripin hrannast upp', x: 'Rannsóknum og aðgerðum fjölgar og óttinn við að upp komist vex. Margir hverfa þá úr meðferð.', r: ['rask_upp_mayo', 'rask_upp_dagl', 'rask_upp_raddir'], vissa: 'stadfest' },
      { n: 'Leiðin út', h: 'Umhyggja án veikinda', x: 'Meðferðarfólk segir rólega frá því sem passar ekki og heldur áfram að hitta manneskjuna. Lýsingar á bata eru til en fáar.', r: ['rask_upp_dagl', 'rask_upp_bati'], vissa: 'ovist' },
    ],
    smatt: 'Gríman er tákn fyrir hlutverkið. Hún segir ekki að vanlíðanin sé ósönn.',
  },
  einkenni: [
    { id: 'saga', n: 'Saga sem passar ekki', p: pt('framheili'), x: 'Frásögn, skoðun og rannsóknir segja ekki sömu söguna.', kedja: ['Einkennin fylgja ekki þekktu mynstri.', 'Veikindin eru sett á svið.'], r: ['rask_upp_s455', 'rask_upp_dagl'] },
    { id: 'stadir', n: 'Margir læknar', p: pt('hjarta'), x: 'Fólk skiptir oft um lækna og sjúkrahús.', kedja: ['Ótti við að upp komist.', 'Vanlíðanin er enn óleyst.'], r: ['rask_upp_dagl'] },
    { id: 'depurd', n: 'Depurð', p: pt('mandla'), x: 'Þunglyndi er algengt og getur legið undir. Það á að meðhöndla.', kedja: ['Áföll eða missir.', 'Vanlíðan sem erfitt er að segja frá.'], r: ['rask_upp_thung', 'rask_upp_s455'] },
    { id: 'skomm', n: 'Skömm og ótti', p: pt('magi'), x: 'Margir vilja hætta en þora ekki að segja frá.', kedja: ['Lygin stækkar með tímanum.', 'Óttinn við viðbrögð annarra lokar leiðinni að hjálp.'], r: ['rask_upp_raddir'] },
  ],
  maeling: {
    h: 'Tilgangurinn skilur á milli', x: 'Fyrst þarf að útiloka önnur veikindi, því fólk með uppgerðarröskun getur líka veikst. Svo er spurt tveggja spurninga: er þetta meðvitað og hver er tilgangurinn?', r: ['rask_upp_lancet', 'rask_upp_dagl'],
    lidir: [
      { id: 'stadfest', n: 'Merki um uppgerð', heil: 'Saga og niðurstöður passa saman.', x: 'Greiningin þarf að byggja á því sem sést, ekki á tilfinningu læknisins eða staðalmynd.', r: ['rask_upp_mayo', 'rask_upp_lancet'], s: 0.5 },
      { id: 'tilgangur', n: 'Uppgerð til að græða', heil: 'Á ekki við.', x: 'Ef tilgangurinn er bætur, lyf eða frí er það uppgerð en ekki röskun. Í uppgerðarröskun er ávinningurinn hlutverkið sjálft.', r: ['rask_upp_lancet'], s: 0.5 },
      { id: 'starfraen', n: 'Starfræn einkenni', heil: 'Á ekki við.', x: 'Í starfrænni taugaröskun eru einkennin raunveruleg og ekki gerð viljandi. Þessu má ekki rugla saman.', r: ['rask_upp_fnd'], s: 0 },
      { id: 'barn', n: 'Þegar barn á í hlut', heil: 'Lýsing foreldris og ástand barns passa saman.', x: 'Ef umönnunaraðili býr til veikindi hjá barni er það ofbeldi gegn barninu, sama hver ástæðan er. Barnið er verndað fyrst. 112 tekur við tilkynningum til barnaverndar.', b: 'Go 455', r: ['rask_upp_barn', 'rask_upp_tvo'], s: 0.75 },
    ],
  },
  kedja: ['Vanlíðan og þörf fyrir umhyggju', 'Veikindi sett á svið', 'Umhyggja og stuttur léttir', 'Ótti, leynd og fleiri inngrip'],
  lyf: [],
  inngrip: [
    { id: 'samtal', n: 'Samtal án ásakana', hlekkur: 1, an: 3, med: 4, h: 'Að geta hætt og haldið reisn', x: 'Sagt er frá staðreyndum í skrefum og áframhaldandi stuðningur boðinn. Hvorki er krafist játningar né sannana. Harka getur orðið til þess að fólk hverfur.', r: ['rask_upp_dagl', 'rask_upp_mayo'], vissa: 'liklegt' },
    { id: 'vanlidan', n: 'Meðferð við vanlíðaninni', hlekkur: 0, an: 0, med: 4, h: 'Þunglyndi og áföll fá sína meðferð', x: 'Þegar þunglyndi var meðhöndlað batnaði oft hvort tveggja. Það byggir þó aðallega á lýsingum á einstökum tilfellum.', r: ['rask_upp_thung', 'rask_upp_medferd'], vissa: 'ovist' },
    { id: 'teymi', n: 'Einn læknir og eitt teymi', hlekkur: 3, an: 3, med: 4, h: 'Allir sjá sömu söguna', x: 'Heimilislæknir og teymi vinna saman. Þá fækkar óþörfum inngripum og umhyggjan ræðst ekki af nýjum veikindum.', r: ['rask_upp_lancet', 'rask_upp_dagl'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Munchausen', adur: 'Árið 1951 var heitið sótt til baróns sem var frægur fyrir lygasögur.', nu: 'Heitið er enn þekkt en flestir falla ekki undir upphaflegu lýsinguna. Í DSM-5 heitir röskunin factitious disorder.', vissa: 'stadfest', r: ['rask_upp_asher', 'rask_upp_lancet'] },
    { n: '„Bara athyglissýki“', adur: 'Fólk gerir þetta til að plata aðra og líður vel með það.', nu: 'Í greiningu á 124 innleggjum frá 57 manns í netspjalli lýsti fólk vanlíðan yfir hegðuninni og vildi hætta, en var hrætt.', vissa: 'liklegt', r: ['rask_upp_raddir'] },
    { n: '„By proxy“', adur: 'Barnið var sagt vera með Munchausen syndrome by proxy.', nu: 'Nú er greint á milli. Barnið verður fyrir ofbeldi, sem kallast medical child abuse. Röskunin, ef hún er til staðar, er hjá þeim fullorðna.', vissa: 'stadfest', b: 'Go 455', r: ['rask_upp_meadow', 'rask_upp_tvo', 'rask_upp_barn'] },
    { n: 'Að knýja fram játningu', adur: 'Best væri að leggja fram sannanir og fá fólk til að játa.', nu: 'Í rannsókn á 93 manns var 71 spurður beint en aðeins 16 könnuðust við hegðunina. Játning er ekki talin nauðsynleg til að hjálpa.', vissa: 'liklegt', r: ['rask_upp_mayo'] },
  ],
  spurn: [
    { q: 'Hvað greinir uppgerðarröskun frá uppgerð?', o: ['Enginn ytri ávinningur eins og fé eða frí', 'Einkennin eru alltaf ómeðvituð', 'Hún varir aldrei lengur en viku', 'Hún sést á blóðprufu'], x: 'Ávinningurinn er hlutverk sjúklings og umhyggjan sem fylgir því.', r: ['rask_upp_lancet'] },
    { q: 'Hvað greinir starfræna taugaröskun frá uppgerðarröskun?', o: ['Einkennin eru ekki gerð viljandi', 'Einkennin eru leikin', 'Hún er aðeins hjá börnum', 'Fólk fær bætur fyrir hana'], x: 'Starfræn einkenni eru raunveruleg og fólk ræður ekki við þau.', r: ['rask_upp_fnd'] },
    { q: 'Hvað er medical child abuse?', o: ['Ofbeldi þar sem barn fær óþarfa læknismeðferð', 'Hræðsla barns við lækna', 'Aukaverkun af lyfi', 'Uppgerð barns til að sleppa við skóla'], x: 'Barnið er verndað fyrst, hver sem ástæða hins fullorðna er.', b: 'Go 455', r: ['rask_upp_barn'] },
    { q: 'Hvað gera læknar þegar grunur vaknar?', o: ['Segja rólega frá og halda áfram að styðja', 'Hætta strax meðferð', 'Krefjast játningar', 'Gera fleiri aðgerðir'], x: 'Harka getur orðið til þess að fólk hverfur úr meðferð.', r: ['rask_upp_dagl'] },
    { q: 'Hvað vitum við um áhrif meðferðar?', o: ['Rannsóknir eru of fáar til að segja hvað virkar', 'Lyf lækna alla', 'Meðferð gerir alltaf illt verra', 'Allir ná bata á einum mánuði'], x: 'Yfirlit frá 2008 fann aðeins lýsingar á tilfellum og litla hópa.', r: ['rask_upp_medferd'] },
  ],
  visb: ['Rannsóknir á fjórum sjúkrahúsum finna enga skýringu.', 'Manneskjan veit að sagan er ekki sönn.', 'Hún fær hvorki bætur, lyf né frí.', 'Það sem hún fær er umhyggjan sem fylgir því að vera veik.'],
}
