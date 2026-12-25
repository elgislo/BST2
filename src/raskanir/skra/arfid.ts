import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff9ad0', 'Skynjun'], ['#ffb347', 'Matarlyst'], ['#ff6a6a', 'Ótti']]
export const arfid: Roskun = {
  id: 'arfid', n: 'Forðunar- og takmörkunarátröskun', flokkur: 'at', lina: 'Matur er erfiður en líkamsímyndin kemur því ekki við', litur: '#8fd9a8', leit: 'arfid forðunarátröskun takmörkun matvendni avoidant restrictive food intake disorder áferð lykt ótti við köfnun einhverfa', hjalp: 'at', tenglar: [['Einhverfa', '#/heilkenni/einhverfa'], ['Lystarstol', '#/raskanir/lystarstol']],
  hvar: {
    h: 'Þrjár ólíkar rætur', x: 'Röskunin er kölluð ARFID. Hún getur sprottið af skynjun, lítilli matarlyst eða ótta, og stundum fleiru í einu. Smelltu á stað.', r: ['rask_arf_model'],
    stadir: [
      stad('munnur', 'Bragðið er yfirþyrmandi', { h: 'Bragðlaukar nema bragð', x: 'Boðin fara þaðan til eyjarbarkar í heila.', b: 'Gu 648' }, { h: 'Skynjar sterkar', x: 'Áferð, lykt eða bragð sem öðrum finnst dauft getur orðið óbærilegt.', r: ['rask_arf_model'], vissa: 'liklegt' }),
      stad('undirstuka', 'Hungrið kemur ekki', { h: 'Vekur hungur', x: 'Undirstúkan les hormón og vekur matarlyst.', b: 'Gu 846' }, { h: 'Dauf hungurboð', x: 'Sumir finna varla til hungurs og gleyma að borða. Líklega svara lystarstöðvar öðruvísi.', r: ['rask_arf_model'], vissa: 'ovist' }),
      stad('mandla', 'Óttast afleiðingar', { h: 'Lærir af hættu', x: 'Mandlan tengir aðstæður við það sem var hættulegt.', b: 'Me 562' }, { h: 'Matur verður hætta', x: 'Eftir köfnun eða slæm uppköst getur óttinn færst yfir á mat almennt.', r: ['rask_arf_model'], vissa: 'liklegt' }),
      stad('tharmar', 'Næringu vantar', { h: 'Tekur upp vítamín', x: 'Fjölbreyttur matur gefur vítamín og steinefni.', b: 'Gu 852' }, { h: 'Fábreytt fæði', x: 'Skortur á vítamínum og orku getur hægt á vexti barna.', r: ['rask_arf_yfir'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Diskurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Flest ratar á diskinn', x: 'Nýr matur getur verið skrítinn en venst.', r: ['rask_arf_model'] },
    sjuk: { h: 'Fátt kemst á diskinn', x: 'Líkaminn hafnar matnum eins og hættu. Þetta er ekki þrjóska og snýst ekki um þyngd eða útlit.', r: ['rask_arf_model'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Diskurinn', horn: HORN, lykill: LYKILL, heiti: 'Þrjár rætur',
    stig: [
      { n: 'Fjölbreytt', h: 'Vani og forvitni', x: 'Mörg börn eru matvönd um tíma. Það er hluti af þroska.', r: ['rask_arf_model'] },
      { n: 'Skynjun', h: 'Áferð, lykt og bragð', x: 'Aðeins örfáar tegundir ganga, oft þurrar, ljósar og alltaf eins.', r: ['rask_arf_model'], vissa: 'liklegt' },
      { n: 'Lítil lyst', h: 'Hungrið vantar', x: 'Maturinn er í lagi en áhuginn enginn. Skammtarnir verða mjög litlir.', r: ['rask_arf_model'], vissa: 'liklegt' },
      { n: 'Ótti', h: 'Eftir slæma reynslu', x: 'Fæða sem gæti staðið í hálsi er forðuð. Þetta getur byrjað skyndilega.', r: ['rask_arf_model'], vissa: 'liklegt' },
      { n: 'Meðferð', h: 'Lítil skref', x: 'Ný fæða er kynnt hægt og án þrýstings. Í lítilli rannsókn uppfylltu 70% ekki lengur skilmerkin á eftir.', r: ['rask_arf_ham'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Ræturnar þrjár eru líkan sem enn er verið að prófa og margir hafa fleiri en eina.',
  },
  einkenni: [
    { id: 'fatt', n: 'Fáar öruggar fæðutegundir', p: pt('munnur'), x: 'Sama merkið, sama áferðin, sami diskurinn.', kedja: ['Nýr matur vekur viðbjóð eða ótta.', 'Skynjun er sterkari en hjá flestum.'], r: ['rask_arf_model'] },
    { id: 'vara', n: 'Þreyta og föl húð', p: pt('hud'), x: 'Járn, vítamín eða orku getur vantað.', kedja: ['Fæðið er fábreytt.', 'Líkaminn fær ekki efnin sem þarf.'], r: ['rask_arf_yfir'] },
    { id: 'vaxtar', n: 'Hægur vöxtur', p: pt('laeri'), x: 'Börn þyngjast eða vaxa minna en búist er við.', kedja: ['Orkan nægir ekki í vöxt.', 'Skammtarnir eru litlir.'], r: ['rask_arf_yfir'] },
    { id: 'felag', n: 'Erfitt að borða með öðrum', p: pt('mandla'), x: 'Afmæli, ferðalög og skólamatur verða kvíðvænleg.', kedja: ['Óvissa um hvað er í boði.', 'Þrýstingur frá öðrum eykur kvíðann.'], r: ['rask_arf_yfir'] },
  ],
  maeling: {
    h: 'Matvendni eða röskun?', x: 'Munurinn liggur í afleiðingunum fyrir heilsu og daglegt líf.', r: ['rask_arf_model', 'rask_arf_yfir'],
    lidir: [
      { id: 'naering', n: 'Næring', heil: 'Vex og dafnar.', x: 'Blóðprufur og vaxtarlínur sýna hvort eitthvað vantar.', r: ['rask_arf_yfir'], s: 0.25 },
      { id: 'mynd', n: 'Líkamsímynd', heil: 'Á ekki við.', x: 'Fólk er ekki að reyna að léttast. Það greinir röskunina frá lystarstoli.', r: ['rask_arf_model'], s: 0.25 },
      { id: 'annad', n: 'Aðrar skýringar', heil: 'Enginn annar vandi.', x: 'Ofnæmi, magavandi og kyngingarvandi eru útilokuð fyrst. Einhverfa og ADHD eru algeng samhliða.', r: ['rask_arf_yfir'], s: 0.25 },
    ],
  },
  kedja: ['Næm skynjun, lítil lyst eða ótti', 'Matur er forðaður', 'Fæðið verður fábreytt', 'Næringu vantar og daglegt líf þrengist'],
  lyf: [],
  inngrip: [
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 1, an: 1, med: 4, h: 'Nýr matur í örlitlum skrefum', x: 'Fyrst er matur skoðaður og lyktað af honum, svo smakkað. Fjölskyldan tekur þátt þegar börn eiga í hlut.', r: ['rask_arf_ham'], vissa: 'liklegt' },
    { id: 'naering', n: 'Næring tryggð', hlekkur: 3, an: 2, med: 4, h: 'Líkaminn fær það sem vantar', x: 'Næringardrykkir og vítamín brúa bilið á meðan unnið er með fæðuna sjálfa.', r: ['rask_arf_yfir'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Matvendni', adur: 'Barnið er bara matvant og dekrað.', nu: 'Í sænskri tvíburarannsókn skýrðu erfðir um 79% af breytileikanum. Uppeldi er ekki orsökin.', vissa: 'stadfest', r: ['rask_arf_tvi'] },
    { n: 'Bara börn', adur: 'Þetta eldist alltaf af fólki.', nu: 'Greiningin kom í DSM-5 árið 2013 og á líka við um fullorðna.', vissa: 'stadfest', r: ['rask_arf_model'] },
  ],
  spurn: [
    { q: 'Hvað greinir ARFID frá lystarstoli?', o: ['Snýst ekki um þyngd eða útlit', 'Kemur aðeins hjá fullorðnum', 'Veldur aldrei næringarskorti', 'Byrjar alltaf eftir áfall'], x: 'Fæðan sjálf er vandinn, ekki líkamsímyndin.', r: ['rask_arf_model'] },
    { q: 'Hverjar eru ræturnar þrjár?', o: ['Skynjun, lítil lyst og ótti', 'Þorsti, svefn og streita', 'Ofnæmi, sýking og hiti', 'Leti, þrjóska og vani'], x: 'Þær geta farið saman.', r: ['rask_arf_model'] },
    { q: 'Hvað sýndi tvíburarannsóknin?', o: ['Erfðir skipta miklu', 'Uppeldi ræður öllu', 'Matur skiptir engu', 'Aðeins stúlkur fá ARFID'], x: 'Um 79% af breytileikanum skýrðist af erfðum.', r: ['rask_arf_tvi'] },
    { q: 'Hvaða taugaþroskaröskun fylgir ARFID oft?', o: ['Einhverfa', 'Lesblinda', 'Tourette-heilkenni', 'Stam'], x: 'Næm skynjun er algeng hjá báðum hópum.', r: ['rask_arf_yfir'] },
  ],
  visb: ['Drengur borðar aðeins fimm fæðutegundir.', 'Blautur matur kallar fram kúgun.', 'Hann hefur engar áhyggjur af þyngd sinni.', 'Hann hefur vaxið hægar en jafnaldrar.'],
}
