import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffd28a', 'Tengsl'], ['#ff6a7a', 'Viðvörun'], ['#8fc0ff', 'Tal']]
export const adskilnadur: Roskun = {
  id: 'adskilnadur', n: 'Aðskilnaðarkvíði og valkvætt málleysi', flokkur: 'kvidi', lina: 'Þegar öryggið er farið frýs líkaminn eða röddin', litur: '#ffc98a', leit: 'aðskilnaðarkvíði kjörþögli valkvætt málleysi selective mutism separation anxiety börn skólaforðun talar ekki', hjalp: 'lidan', tenglar: [['Félagskvíði', '#/raskanir/felagskvidi'], ['Kvíði', '#/raskanir/kvidi']],
  hvar: {
    h: 'Öryggi er annað fólk', x: 'Nánd róar taugakerfið. Þegar hún hverfur fer viðvörun af stað, og stundum festist röddin. Smelltu á stað.', r: ['rask_ads_tidni', 'rask_ads_mal'],
    stadir: [
      stad('mandla', 'Varar við fjarveru', { h: 'Róast í nánd', x: 'Mandlan þarf síður að vera á verði þegar einhver öruggur er hjá.', b: 'Me 561' }, { h: 'Kveðja verður hættumerki', x: 'Hugsanir um slys og dauða fylgja oft aðskilnaði.', r: ['rask_ads_tidni'], vissa: 'liklegt' }),
      stad('stofn', 'Frýs', { h: 'Stirðnun er varnarviðbragð', x: 'Mandlan tengist svæði í miðheila sem stöðvar hreyfingu í hættu.', b: 'Me 561', r: ['rask_ads_frys'] }, { h: 'Líkaminn stoppar', x: 'Hreyfing hættir og hjartað hægir á sér. Þetta gæti skýrt hluta af því þegar börn þagna.', r: ['rask_ads_frys', 'rask_ads_mal'], vissa: 'ovist' }),
      stad('hals', 'Röddin festist', { h: 'Talar eins og ekkert sé', x: 'Heima talar barnið fullum fetum.', r: ['rask_ads_mal'] }, { h: 'Þögn á ákveðnum stöðum', x: 'Barnið getur ekki talað í skólanum þótt það vilji. Þetta er kvíði en ekki þrjóska.', r: ['rask_ads_mal'], vissa: 'stadfest' }),
      stad('magi', 'Magapína á morgnana', { h: 'Magi og heili tengjast', x: 'Streita hefur áhrif á meltinguna.', b: 'Me 561' }, { h: 'Raunverulegir verkir', x: 'Magaverkur og höfuðverkur koma fyrir skóla og hverfa oft um helgar.', r: ['rask_ads_tidni'], vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Strengurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Kveðja og svo leikur', x: 'Ung börn gráta oft við kveðju. Það er hluti af þroska og líður hjá.', r: ['rask_ads_tidni'] },
    sjuk: { h: 'Strengurinn þenst og viðvörunin helst', x: 'Kvíðinn er meiri en aldurinn skýrir og hindrar skóla, svefn eða vinnu.', r: ['rask_ads_tidni'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Strengurinn', horn: HORN, lykill: LYKILL, heiti: 'Tvær birtingarmyndir',
    stig: [
      { n: 'Saman', h: 'Nándin róar', x: 'Barnið skoðar heiminn með öruggan stað í bakhöndinni.', r: ['rask_ads_tidni'] },
      { n: 'Kveðja', h: 'Viðvörunin vaknar', x: 'Hugsanir um að eitthvað hræðilegt gerist koma strax.', r: ['rask_ads_tidni'] },
      { n: 'Aðskilnaður', h: 'Getur ekki sleppt', x: 'Barnið heldur fast eða neitar að fara. Um 43% fá röskunina fyrst eftir 18 ára aldur.', r: ['rask_ads_tidni'], vissa: 'stadfest' },
      { n: 'Valkvætt málleysi', h: 'Orðin komast ekki út', x: 'Heima talar barnið en í skólanum þagnar það. Flest eru líka með félagskvíða.', r: ['rask_ads_mal'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Lítil skref í burtu', x: 'Fjarlægðin er aukin hægt og hrósað fyrir hugrekki. Strengurinn heldur þótt hann lengist.', r: ['rask_ads_medf', 'rask_ads_malm'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Aðskilnaðarkvíði og valkvætt málleysi eru tvær greiningar sem eiga kvíða sameiginlegan.',
  },
  einkenni: [
    { id: 'halda', n: 'Heldur fast', p: pt('hond'), x: 'Neitar að sofa ein eða fara í skólann.', kedja: ['Mandlan metur kveðjuna sem hættu.', 'Nánd er fljótlegasta leiðin til að róa hana.'], r: ['rask_ads_tidni'] },
    { id: 'martr', n: 'Martraðir um aðskilnað', p: pt('dreki'), x: 'Draumar um slys, týnt fólk eða að villast.', kedja: ['Áhyggjur dagsins fylgja inn í svefninn.'], r: ['rask_ads_tidni'] },
    { id: 'thogn', n: 'Þögn utan heimilis', p: pt('hals'), x: 'Bendir og kinkar kolli í stað þess að tala.', kedja: ['Kvíði yfir því að aðrir heyri.', 'Þegar aðrir svara fyrir barnið minnkar kvíðinn og þögnin festist.'], r: ['rask_ads_mal'] },
    { id: 'fullord', n: 'Fullorðnir líka', p: pt('framheili'), x: 'Sífelld símtöl til maka eða barna til að fullvissa sig.', kedja: ['Óttinn snýst um þá sem fólk elskar.', 'Fullvissun róar aðeins stutta stund.'], r: ['rask_ads_tidni'] },
  ],
  maeling: {
    h: 'Miðað við aldur', x: 'Það sem er dæmigert við tveggja ára aldur er það ekki við tíu ára.', r: ['rask_ads_tidni'],
    lidir: [
      { id: 'timi', n: 'Tími', heil: 'Jafnar sig á nokkrum vikum.', x: 'Börn: að minnsta kosti fjórar vikur. Fullorðnir: yfirleitt hálft ár.', r: ['rask_ads_tidni'], s: 0.5 },
      { id: 'mal', n: 'Tal', heil: 'Talar alls staðar.', x: 'Þögn í ákveðnum aðstæðum í meira en mánuð, ekki talinn með fyrsti mánuðurinn í skóla.', r: ['rask_ads_mal'], s: 0.75 },
      { id: 'annad', n: 'Aðrar skýringar', heil: 'Heyrir og skilur.', x: 'Heyrn, málþroski, einhverfa og nýtt tungumál eru skoðuð fyrst.', r: ['rask_ads_mal'], s: 0.75 },
    ],
  },
  kedja: ['Aðskilnaður eða krafa um tal', 'Mandla metur það sem hættu', 'Líkaminn frýs eða heldur fast', 'Forðun gefur létti og festir kvíðann'],
  lyf: [{ id: 'zoloft', skref: 'Ferjan', hlekkur: 1 }],
  inngrip: [
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 3, an: 2, med: 4, h: 'Hugrekki æft í smáum skrefum', x: 'Í stórri rannsókn á börnum hjálpaði meðferðin mörgum. Mest var gagnið þegar SSRI-lyf var gefið með.', r: ['rask_ads_medf'], vissa: 'stadfest' },
    { id: 'malm', n: 'Meðferð við málleysi', hlekkur: 2, an: 3, med: 4, h: 'Fyrst hvísl við einn, svo fleiri', x: 'Þrýstingur á að tala er tekinn burt og skrefin höfð smá. Samantekt á fimm rannsóknum sýndi mikil áhrif.', r: ['rask_ads_malm'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Bara hjá börnum', adur: 'Aðeins börn fá aðskilnaðarkvíða.', nu: 'Fullorðnir fá hann líka, oft í fyrsta sinn. DSM-5 tók aldursmörkin burt.', vissa: 'stadfest', r: ['rask_ads_tidni'] },
    { n: 'Þrjóska', adur: 'Barnið velur að þegja.', nu: 'Valkvætt málleysi er flokkað sem kvíðaröskun. Barnið vill oft tala en getur það ekki.', vissa: 'stadfest', r: ['rask_ads_mal'] },
  ],
  spurn: [
    { q: 'Hvað er valkvætt málleysi?', o: ['Kvíðaröskun þar sem fólk getur ekki talað í vissum aðstæðum', 'Þrjóska', 'Heyrnarleysi', 'Skemmd á raddböndum'], x: 'Barnið talar reiprennandi heima.', r: ['rask_ads_mal'] },
    { q: 'Hve stór hluti fær aðskilnaðarkvíða fyrst eftir 18 ára aldur?', o: ['Um 43%', 'Enginn', 'Um 5%', 'Um 95%'], x: 'Þess vegna er hann ekki lengur bundinn við börn.', r: ['rask_ads_tidni'] },
    { q: 'Hvað gerist í líkamanum þegar hann frýs?', o: ['Hreyfing stöðvast og hjartað hægir á sér', 'Hjartað hraðar alltaf á sér', 'Vöðvar rýrna', 'Öndun hættir'], x: 'Það er varnarviðbragð úr heilastofni.', r: ['rask_ads_frys'] },
    { q: 'Hverju spáir aðskilnaðarkvíði í æsku?', o: ['Aukinni hættu á ofsakvíða síðar', 'Heyrnartapi', 'Geðklofa', 'Engu'], x: 'Hættan var um þrefalt meiri í samantekt.', r: ['rask_ads_seinna'] },
  ],
  visb: ['Stúlka fær magapínu alla virka morgna.', 'Um helgar er hún hress.', 'Hún óttast að mamma lendi í slysi.', 'Hún sefur ekki nema einhver sé hjá henni.'],
}
