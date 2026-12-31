import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffe08a', 'Athygli á sjálfum sér'], ['#ff7a8a', 'Ímynduð gagnrýni'], ['#8fd0ff', 'Mat framheila']]
export const felagskvidi: Roskun = {
  id: 'felagskvidi', n: 'Félagskvíði', flokkur: 'kvidi', lina: 'Eins og sviðsljósið slökkni aldrei', litur: '#ffb3a0', leit: 'félagskvíðaröskun félagsfælni feimni social anxiety disorder social phobia sviðsskrekkur roðna', hjalp: 'lidan', tenglar: [['Kvíði', '#/raskanir/kvidi'], ['Ofsakvíði', '#/raskanir/ofsakvidi']],
  hvar: {
    h: 'Ótti við mat annarra', x: 'Heilinn les andlit og aðstæður sem hættu. Líkaminn svarar með roða, svita og skjálfta. Smelltu á stað.', b: 'Me 582',
    stadir: [
      stad('mandla', 'Les andlit sem hættu', { h: 'Metur svip annarra', x: 'Mandlan svarar andlitum sem sýna reiði eða ótta.', b: 'Me 561' }, { h: 'Virkari en hjá öðrum', x: 'Því meiri sem einkennin eru, því meira svarar hún. Hún róast eftir meðferð sem virkar.', b: 'Me 582', r: ['rask_fel_mynd'], vissa: 'stadfest' }),
      stad('eyja', 'Finnur roðann koma', { h: 'Skynjar líkamann', x: 'Eyjarbörkurinn les hita, hjartslátt og spennu.', b: 'Me 295' }, { h: 'Athyglin snýr inn á við', x: 'Virknin er aukin og fólk fylgist mjög með eigin líkama.', r: ['rask_fel_mynd', 'rask_fel_yf'], vissa: 'liklegt' }),
      stad('andlit', 'Roðnar', { h: 'Æðar víkka og þrengjast', x: 'Taugar stýra blóðflæði í húð.', b: 'Gu 868' }, { h: 'Sést síður en fólk heldur', x: 'Roði og skjálfti eru raunveruleg en aðrir taka oft lítið eftir þeim.', r: ['rask_fel_yf'], vissa: 'liklegt' }),
      stad('hond', 'Titrar', { h: 'Stöðug hönd', x: 'Vöðvar fá jafna boðun.', b: 'Gu 667' }, { h: 'Adrenalín eykur skjálfta', x: 'Streituviðbragðið gerir hendur óstyrkar þegar aðrir horfa.', b: 'Gu 739', vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Svidsljos', horn: HORN, lykill: LYKILL,
    heil: { h: 'Fólkið horfir og hlustar', x: 'Smá spenna er hjálpleg. Hún dvínar þegar komið er af stað.', b: 'Me 582' },
    sjuk: { h: 'Allir virðast dæma', x: 'Fólkið í salnum er eins. Athyglin beinist inn á við og sjálfsmyndin af „mér núna“ verður neikvæð.', r: ['rask_fel_yf', 'rask_fel_mynd'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Svidsljos', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Í hópi', h: 'Enginn sérstakur áhugi', x: 'Flestir eru uppteknir af sjálfum sér.', r: ['rask_fel_yf'] },
      { n: 'Tilhugsunin', h: 'Byrjar dögum áður', x: 'Kvíðinn vex við það að hugsa um viðburðinn og hvað gæti farið úrskeiðis.', r: ['rask_fel_yf', 'rask_fel_nejm'] },
      { n: 'Í sviðsljósinu', h: 'Roði, skjálfti og tómur hugur', x: 'Röskunin byrjar oft snemma. Helmingur hefur fengið hana 11 til 17 ára, eftir löndum.', b: 'Me 582', r: ['rask_fel_who'] },
      { n: 'Öryggishegðun', h: 'Horft niður og talað lágt', x: 'Það virðist hjálpa en kemur í veg fyrir að fólk sjái að ekkert hræðilegt gerist.', r: ['rask_fel_yf', 'rask_fel_nejm'], vissa: 'liklegt' },
      { n: 'Meðferð', h: 'Athyglin út á við', x: 'Einstaklingsmeðferð með hugrænni atferlismeðferð hafði mest áhrif í stórri samantekt.', r: ['rask_fel_medf'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Rauð andlit sýna hvernig salurinn er upplifður, ekki hvernig hann er.',
  },
  einkenni: [
    { id: 'rodi', n: 'Roði og sviti', p: pt('andlit'), x: 'Hiti í andliti þegar aðrir horfa.', kedja: ['Driftaugakerfið fer í gang.', 'Mandlan metur augnaráð sem hættu.'], b: 'Me 561, 582' },
    { id: 'tomt', n: 'Hugurinn tæmist', p: pt('framheili'), x: 'Orðin hverfa í miðri setningu.', kedja: ['Athyglin fer í að fylgjast með sjálfum sér.', 'Minna er eftir fyrir það sem á að segja.'], r: ['rask_fel_yf'] },
    { id: 'fordun', n: 'Forðun', p: pt('mandla'), x: 'Kynningar, veislur, símtöl og stefnumót eru forðuð.', kedja: ['Forðun gefur létti strax.', 'Óttinn leiðréttist aldrei.'], b: 'Me 582' },
    { id: 'eftir', n: 'Endalaus yfirferð eftir á', p: pt('dreki'), x: 'Samtalið er spilað aftur og aftur í huganum.', kedja: ['Verstu augnablikin festast.', 'Næsta skipti verður þá kvíðvænlegra.'], r: ['rask_fel_yf'] },
  ],
  maeling: {
    h: 'Feimni eða röskun?', x: 'Feimni er skapgerð. Röskun takmarkar líf fólks í langan tíma.', r: ['rask_fel_nejm'],
    lidir: [
      { id: 'adst', n: 'Aðstæður', heil: 'Smá spenna fyrir ræðu.', x: 'Mikill ótti við nær allar aðstæður þar sem aðrir geta horft og dæmt.', b: 'Me 582', s: 0.5 },
      { id: 'ahrif', n: 'Áhrif á líf', heil: 'Gerir það samt.', x: 'Hættir við nám, vinnu eða vináttu vegna óttans. Yfirleitt í hálft ár eða lengur.', r: ['rask_fel_nejm'], s: 0.75 },
      { id: 'annad', n: 'Annað með', heil: 'Ekkert annað.', x: 'Þunglyndi og áfengisvandi fylgja oft og eru skoðuð um leið.', r: ['rask_fel_yf', 'rask_fel_nejm'], s: 0.75 },
    ],
  },
  kedja: ['Aðstæður með öðru fólki', 'Mandla metur þær sem hættu', 'Athyglin beinist inn á við', 'Forðun og öryggishegðun'],
  lyf: [{ id: 'escitalopram', skref: 'Ferjan', hlekkur: 1 }, { id: 'zoloft', skref: 'Ferjan', hlekkur: 1 }, { id: 'metoprolol', skref: 'Hjartað', hlekkur: 1 }],
  inngrip: [
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 2, an: 2, med: 4, h: 'Tilraunir í alvöru aðstæðum', x: 'Fólk prófar að sleppa öryggishegðun og ber spána saman við það sem gerðist. Oft er horft á sjálfan sig á myndbandi.', r: ['rask_fel_medf', 'rask_fel_nejm'], vissa: 'stadfest' },
    { id: 'berskj', n: 'Berskjöldun', hlekkur: 3, an: 3, med: 4, h: 'Forðun minnkar skref fyrir skref', x: 'Byrjað er á einföldu, til dæmis að spyrja afgreiðslumann, og endað á því erfiðasta.', b: 'Me 582', r: ['rask_fel_medf'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Bara feimni', adur: 'Þetta er skapgerð sem ekkert er hægt að gera við.', nu: 'Um 12% fá félagskvíðaröskun einhvern tíma. Meðferð hefur mikil áhrif.', vissa: 'stadfest', b: 'Me 582', r: ['rask_fel_medf'] },
    { n: 'Beta-blokkar', adur: 'Beta-blokkar eru almenn meðferð við félagskvíða.', nu: 'Þeir draga úr skjálfta og hjartslætti í stökum aðstæðum en breyta ekki óttanum sjálfum.', vissa: 'stadfest', b: 'Me 582', r: ['rask_fel_medf'] },
  ],
  spurn: [
    { q: 'Við hvað er fólk með félagskvíða hræddast?', o: ['Að vera dæmt af öðrum', 'Að kafna', 'Að smitast', 'Að sofna'], x: 'Óttinn snýst um gagnrýni og niðurlægingu.', b: 'Me 582' },
    { q: 'Hvers vegna viðheldur öryggishegðun kvíðanum?', o: ['Fólk sér ekki að óttinn rætist ekki', 'Hún hækkar blóðsykur', 'Hún lamar möndluna', 'Hún eykur svefn'], x: 'Þá leiðréttist hugmyndin ekki.', r: ['rask_fel_yf'] },
    { q: 'Hvað hafði mest áhrif í stórri samantekt?', o: ['Hugræn atferlismeðferð fyrir einstaklinga', 'Enginn munur var á neinu', 'Vítamín', 'Hvíld'], x: 'SSRI-lyf komu líka vel út.', r: ['rask_fel_medf'] },
    { q: 'Hvenær byrjar félagskvíði oft?', o: ['Í æsku eða á unglingsárum', 'Eftir fimmtugt', 'Aðeins eftir áfall', 'Við tíðahvörf'], x: 'Helmingur hefur fengið röskunina 11 til 17 ára, eftir löndum.', r: ['rask_fel_who'] },
  ],
  visb: ['Nemandi hefur ekki sofið í viku vegna fyrirlestrar.', 'Hann roðnar og hendurnar titra.', 'Hann er viss um að allir hugsi illa um hann.', 'Bekkjarfélagarnir tóku ekki eftir neinu.'],
}
