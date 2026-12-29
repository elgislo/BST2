import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffb347', 'Dópamín og umbun'], ['#8fd0ff', 'Bremsa framheila'], ['#7ee0a8', 'Vinningur']]
export const hegdunarfikn: Roskun = {
  id: 'hegdunarfikn', n: 'Hegðunarfíkn', flokkur: 'fikn', lina: 'Fjárhættuspil og tölvuleikir, þegar óvissan sjálf heldur fólki við', litur: '#ffc24a', leit: 'spilafíkn fjárhættuspil tölvuleikjaröskun tölvuleikir gambling gaming disorder behavioral addiction spilakassar veðmál netspilavíti', hjalp: 'fikn', tenglar: [['Vímuefnafíkn', '#/raskanir/fikn'], ['Parkinson-sjúkdómur', '#/sjukdomar/parkinson']],
  hvar: {
    h: 'Fíkn án vímuefnis', x: 'Sama umbunarbraut og svarar vímuefnum svarar líka óvæntum vinningi. Smelltu á stað.', r: ['rask_heg_yfir'],
    stadir: [
      stad('umbun', 'Óvissan kveikir', { h: 'Ber saman von og útkomu', x: 'Dópamínfrumur svara mest þegar útkoman er betri en búist var við.', r: ['rask_heg_ovissa'] }, { h: 'Næstum því telur', x: 'Þegar litlu munar svarar rákakjarninn líkt og við vinning þótt ekkert hafi unnist.', r: ['rask_heg_naest'], vissa: 'liklegt' }, undefined, 110),
      stad('eyja', 'Spennan í líkamanum', { h: 'Skynjar hjartslátt og spennu', x: 'Eyjarbörkurinn les líkamann.', b: 'Me 295' }, { h: 'Virkjast við næstum-vinning', x: 'Virknin fylgdi því hve mikið fólk langaði að spila áfram.', r: ['rask_heg_naest'], vissa: 'liklegt' }, undefined, 55),
      stad('framheili', 'Erfitt að stoppa', { h: 'Vegur líkur og tap', x: 'Framheilinn stöðvar hvatir og hugsar fram í tímann.', b: 'Me 294' }, { h: 'Nær síður að stöðva', x: 'Mat á áhættu og tapi raskast og tap verður ástæða til að halda áfram.', r: ['rask_heg_yfir'], vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Kassinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Leikur með enda', x: 'Vinningur gleður og tap er bara tap. Leiknum lýkur þegar ætlunin var.', r: ['rask_heg_yfir'] },
    sjuk: { h: 'Það munaði svo litlu', x: 'Tvö tákn eru eins og það þriðja stoppar rétt hjá. Þetta er tap, en heilinn svarar að hluta eins og við vinning.', r: ['rask_heg_naest'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Kassinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Vinningur', h: 'Óvæntur og sterkur', x: 'Umbun sem kemur á óvart kennir heilanum meira en sú sem er fyrirséð.', r: ['rask_heg_ovissa'] },
      { n: 'Óvissa', h: 'Aldrei að vita', x: 'Í öpum jókst virkni dópamínfrumna meðan beðið var. Hún varð mest þegar líkurnar voru helmingur.', r: ['rask_heg_ovissa'], vissa: 'liklegt' },
      { n: 'Næstum því', h: 'Tap sem líkist vinningi', x: 'Þátttakendum fannst þetta óþægilegt, en langaði samt meira til að halda áfram.', r: ['rask_heg_naest'], vissa: 'liklegt' },
      { n: 'Elta tapið', h: 'Meira til að vinna til baka', x: 'Skuldir, lygar og svefnleysi bætast við. Sjálfsvígshætta er aukin og þess vegna skiptir hjálp miklu.', r: ['rask_heg_danir', 'rask_heg_yfir'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Hringurinn rofnar', x: 'Hugræn atferlismeðferð dregur úr spilamennsku fyrstu mánuðina. Minna er vitað um áhrifin til lengri tíma.', r: ['rask_heg_ham'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Dópamínferillinn er einfaldaður og mynd af kassa á ekki við allar tegundir spila.',
  },
  einkenni: [
    { id: 'elta', n: 'Eltir tapið', p: pt('framheili'), x: 'Spilað er áfram til að vinna peningana til baka.', kedja: ['Tapið er metið sem ástæða til að halda áfram.', 'Framheilinn nær síður að stöðva.'], r: ['rask_heg_yfir'] },
    { id: 'haerra', n: 'Þarf hærri fjárhæðir', p: pt('umbun'), x: 'Spennan dofnar og upphæðirnar hækka.', kedja: ['Umbunarbrautin venst.', 'Meira þarf til að fá sömu spennu.'], r: ['rask_heg_yfir'] },
    { id: 'eird', n: 'Eirðarleysi án spils', p: pt('mandla'), x: 'Pirringur og óró þegar reynt er að hætta.', kedja: ['Líkist fráhvörfum þótt ekkert efni eigi í hlut.', 'Streita ýtir aftur í spilið.'], r: ['rask_heg_yfir'] },
    { id: 'svefn', n: 'Svefn og skóli víkja', p: pt('stofn'), x: 'Leikurinn fær forgang fram yfir annað í lífinu.', kedja: ['Ein umferð enn frestar svefni.', 'Þreyta veikir sjálfstjórn daginn eftir.'], r: ['rask_heg_leikir'] },
  ],
  maeling: {
    h: 'Afleiðingarnar skipta máli, ekki klukkustundirnar', x: 'Margir spila mikið án þess að það sé röskun.', r: ['rask_heg_leikir', 'rask_heg_yfir'],
    lidir: [
      { id: 'stjorn', n: 'Stjórn', heil: 'Hættir þegar ætlunin var.', x: 'Ræður illa við hvenær er byrjað, hve lengi er spilað og hvenær er hætt.', r: ['rask_heg_yfir', 'rask_heg_deila'], s: 0.5 },
      { id: 'forgangur', n: 'Forgangur', heil: 'Leikurinn er eitt af mörgu.', x: 'Leikurinn gengur fyrir námi, vinnu, svefni og fólki.', r: ['rask_heg_deila'], s: 0.75 },
      { id: 'afram', n: 'Haldið áfram', heil: 'Hættir þegar það skaðar.', x: 'Spilað er áfram þótt afleiðingarnar séu slæmar.', r: ['rask_heg_yfir'], s: 0.75 },
    ],
  },
  kedja: ['Óviss umbun', 'Dópamín merkir leikinn mikilvægan', 'Næstum-vinningur ýtir áfram', 'Tapið er elt'],
  lyf: [],
  inngrip: [
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 3, an: 3, med: 4, h: 'Rangar hugmyndir um líkur leiðréttar', x: 'Fólk skoðar hugsanir á borð við „nú hlýtur það að koma“ og finnur aðrar leiðir þegar löngunin kemur.', r: ['rask_heg_ham', 'rask_heg_yfir'], vissa: 'stadfest' },
    { id: 'loka', n: 'Lokað fyrir aðgang', hlekkur: 0, an: 1, med: 4, h: 'Ekkert spil, engin óviss umbun', x: 'Spilavíti og netspil eru misjafnlega skaðleg. Um 16% þeirra sem spila í netspilavíti eða spilakössum á netinu lenda í vanda.', r: ['rask_heg_tidni'], vissa: 'liklegt' },
    { id: 'lyfid', n: 'Dópamínlíkum lyfjum breytt', hlekkur: 1, an: 2, med: 4, h: 'Ef lyf ýttu hvötinni af stað', x: 'Um 17% fólks með Parkinson á dópamínlíkum lyfjum fékk hvatavanda, á móti 7% án þeirra. Læknir getur breytt lyfjunum.', r: ['rask_heg_park'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Fíkn þarf efni', adur: 'Enginn verður háður nema efni fari í líkamann.', nu: 'Fjárhættuspilaröskun er nú flokkuð með fíknum. Umbunarbrautin og meðferðin eru lík.', vissa: 'stadfest', b: 'Me 271', r: ['rask_heg_yfir'] },
    { n: 'Tölvuleikir', adur: 'Allir sem spila mikið eru háðir.', nu: 'Um 2 til 3% spilara uppfylla skilmerkin. Fræðimenn deila enn um greininguna sjálfa.', vissa: 'ovist', r: ['rask_heg_leikir', 'rask_heg_deila'] },
  ],
  spurn: [
    { q: 'Hvenær svara dópamínfrumur mest við umbun?', o: ['Þegar hún kemur á óvart', 'Þegar hún er alveg fyrirséð', 'Þegar hún kemur aldrei', 'Aðeins í svefni'], x: 'Þær merkja muninn á von og útkomu.', r: ['rask_heg_ovissa'] },
    { q: 'Hvað er næstum-vinningur?', o: ['Tap sem líkist vinningi', 'Lítill vinningur', 'Vinningur sem er sóttur síðar', 'Tvöfaldur vinningur'], x: 'Hann jók löngun til að halda áfram.', r: ['rask_heg_naest'] },
    { q: 'Hvaða lyf geta ýtt undir hvatavanda hjá fólki með Parkinson?', o: ['Dópamínlík lyf', 'Beta-blokkar', 'Sýklalyf', 'Insúlín'], x: 'Þau virkja líka umbunarbrautina.', r: ['rask_heg_park'] },
    { q: 'Hvað greinir tölvuleikjaröskun frá miklu áhugamáli?', o: ['Stjórnleysi og skaði', 'Fjöldi klukkustunda', 'Tegund leiks', 'Aldur'], x: 'Tíminn einn og sér segir ekki allt.', r: ['rask_heg_leikir', 'rask_heg_deila'] },
  ],
  visb: ['Karlmaður segist vera „alveg að fara að vinna“.', 'Hann hefur tapað miklu og bætir alltaf í.', 'Hann er pirraður þá daga sem hann reynir að hætta.', 'Ekkert efni á hér í hlut.'],
}
