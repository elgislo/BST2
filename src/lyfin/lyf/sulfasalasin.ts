import { MAGI } from '../aukaverkanir'
import { munnur, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const SP = '#4aa8ff', ASA = '#ffae3a', DIGUR = ['botnristill', 'risristill', 'thverristill', 'fallristill']

export const sulfasalasin: Lyfjagogn = {
  id: 'sulfasalasin', n: 'Súlfasalasín', efni: 'Súlfasalasín', serheiti: ['Salazopyrin', 'Azulfidine'], flokkur: 'gigt', lina: 'Liðagigt og sáraristilbólga', litur: ASA,
  ferd: [
    munnur('Taflan er gleypt', 'Lyfið er tvö efni fest saman: súlfapýridín, sem er súlfalyf, og 5-ASA, sem er skylt aspiríni.', ['goodman', 'rangdale']),
    { id: 'tharmar', n: 'Þarmar', h: 'Fer að mestu fram hjá', x: 'Aðeins um 3 til 12% komast heil í blóðið. Hitt heldur áfram niður í ristil.', b: 'GG 1355', r: ['sszklotz'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['asgorn', 'dausgorn'] },
    { id: 'ristill', n: 'Ristill', h: 'Bakteríur klippa lyfið í tvennt', x: 'Súlfapýridínið kemst nær allt í blóðið. Mest af 5-ASA verður eftir í ristlinum.', b: 'GG 1355', r: ['sszklotz', 'sszdas'], vegur: 'ristill', fra: 'virkt', til: 'virkt', lif: DIGUR },
    { id: 'lifur', n: 'Lifur', h: 'Mishröð eftir erfðum', x: 'Lifrin setur asetýlhóp á súlfapýridín. Sumir gera það hægt og aðrir hratt. Þeir hægu hafa meira af efninu í blóði og fá oftar aukaverkanir.', b: 'GG 1355', r: ['sszdas', 'sszklotz'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Hlutarnir skiljast að', x: 'Súlfapýridín fer út með þvagi. Meira en helmingur af 5-ASA fer út með hægðum.', b: 'GG 1355, 1356', r: ['sszklotz'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ristillinn', g: 'vefur', sena: 'Klippt', rofi: ['Smágirni', 'Ristill'], horn: { fra: [1.2, 1.2, 15], a: [0.4, 0, 0] }, h: 'Ein sameind verður að tveimur', x: 'Bakteríur í ristlinum klippa tengið á milli helminganna. Annar fer í blóðið og hinn verður eftir í þarminum.', b: 'GG 1354', r: ['sszhermir', 'sszdas'], an: ['Tengið ver lyfið', 'Hvor helmingur um sig myndi frásogast ofarlega í meltingarveginum. Saman komast þeir illa inn og berast því alla leið niður.', 'GG 1354'], lykill: [[SP, 'Súlfapýridín'], [ASA, '5-ASA'], ['#ffffff', 'Tengið á milli'], ['#b48ad8', 'Ensím', { medLyfi: true }]], smatt: [['Lyfið er teiknað eftir raunverulegum hnitum. Ensímið er raunveruleg bygging úr bakteríunni Pseudomonas aeruginosa.', ['sszensim']]] },
    { t: 'Kveikjan', g: 'vefur', sena: 'Kveikjan', horn: { fra: [1.4, 1.4, 15], a: [0.45, 0, 0] }, h: 'Kveikjan er stöðvuð', x: 'Í frumum í ræktun heldur lyfið aftur af ensíminu IKK. Þá brotnar IkB ekki niður og NF-kB kemst ekki í kjarnann.', r: ['ssznfkb', 'sszikk'], an: ['NF-kB kveikir á bólgu', 'NF-kB bíður í umfryminu, bundið við IkB. Bólguboð ræsa IKK sem merkir IkB til niðurbrots. NF-kB fer þá í kjarnann og kveikir á bólgugenum.', 'RD 42; Ja 95'], lykill: [['#6f8fe0', 'NF-kB'], ['#e0a050', 'IkB'], ['#58b8a0', 'IKK'], ['#ff6a7a', 'Bólguboð'], [ASA, 'Lyfið', { medLyfi: true }]], smatt: [['Óvíst er hve miklu þetta ræður í fólki. Lyfið losar líka adenósín í bólgnum vef í músum.', ['sszado']], ['NF-kB og IkB eru raunverulegar byggingar, IKK er einfaldað.', ['nfkbikb', 'nfkbdna']]] },
    { t: 'Hnúinn', g: 'vefur', sena: 'Hnui', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, h: 'Bólgan minnkar', x: 'Aumum og bólgnum liðum fækkar meira en með lyfleysu.', r: ['sszsmolen', 'sszcoch'], an: ['Liðagigt nagar liðinn', 'Ónæmisfrumur safnast í liðhimnuna. Boðefni þeirra viðhalda bólgunni og beinið eyðist.', 'RD 351'], lykill: [['#8f7ae8', 'T-frumur'], ['#e8a04a', 'Stórfrumur'], ['#5fb8d8', 'B-frumur'], ['#c65aa8', 'Beinætur']], smatt: [['Í liðagigt virkaði súlfapýridín eitt og sér álíka vel og allt lyfið, en 5-ASA lítið. Í ristlinum er það öfugt.', ['sszhluti', 'sszkhan']]] },
    { t: 'Dagurinn', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Súlfapýridín í blóði', hluti: 'Nidurbrot', timi: { eining: 'klukka', bil: [
      { fra: 0, x: 'Taflan er gleypt klukkan 8. Lyfið fer heilt niður þarmana.', r: ['sszdas'], lysa: [{ id: 'dausgorn', texti: 'Á leið niður', hlid: 90 }] },
      { fra: 4.5, x: 'Eftir 3,5 til 6 tíma er lyfið komið í ristilinn. Bakteríurnar klippa það og súlfapýridín berst í blóðið.', r: ['sszmunn'], lysa: [{ id: 'risristill', texti: 'Klippt í tvennt', hlid: -90 }] },
      { fra: 10, x: 'Lifrin brýtur súlfapýridínið niður. Magnið helmingast á um 6 tímum hjá þeim hröðu en 14 tímum hjá þeim hægu.', r: ['sszklotz'], lysa: [{ id: 'lifur', texti: 'Asetýlhópur settur á', hlid: -90 }] },
    ] }, smatt: 'Kúrfurnar eru reiknaðar fyrir einn skammt.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hendur', n: 'Liðir', p: [2.3, -0.75, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Bólgnir og aumir liðir', x: 'Á lyfleysu fækkaði aumum liðum um 4,3 og bólgnum um 3,4 að meðaltali.', r: ['sszsmolen'] }, med: { h: 'Um tvöfalt meiri bati', x: 'Aumum liðum fækkaði um 8,1 og bólgnum um 6,2 að meðaltali.', r: ['sszsmolen'] } },
    { id: 'ristill', n: 'Ristill', p: [-0.98, 1.1, 0.5], hl: -80, lif: DIGUR, m: 'Slímhúðin grær', an: { h: 'Sáraristilbólga', x: 'Slímhúðin í ristlinum er bólgin og sár. Bólgan kemur í köstum.', b: 'GG 1351' }, med: { h: '5-ASA vinnur á staðnum', x: 'Í átta rannsóknum hurfu einkennin hjá um 4 af hverjum 10 sem fengu lyfið. Það fækkar líka köstum.', b: 'GG 1355', r: ['mesind'] } },
    { id: 'hryggur', n: 'Hryggur', p: [0.05, 2.2, -0.2], hl: 80, m: 'Óvíst gagn', an: { h: 'Hryggikt', x: 'Í hryggikt er bólga í liðum hryggjarins.', r: ['sszhrygg'] }, med: { h: 'Lítil merki um gagn', x: 'Samantekt rannsókna fann ekki nægar vísbendingar um að lyfið minnki verki eða stirðleika í hryggikt svo máli skipti.', r: ['sszhrygg'] } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði, höfuðverkur og þreyta', p: MAGI, tala: 'Um 1 af hverjum 4 hætti', hopur: '205 af 774 með liðagigt hættu vegna einhverrar aukaverkunar. Eitt til ellefu ár.', rh: ['sszamos'], h: 'Oftast fyrstu þrjá mánuðina', x: 'Þetta er mest súlfapýridíni að kenna og fer eftir magni þess í blóði.', b: 'GG 1356; RD 353', r: ['sszdas'] },
    { id: 'utbrot', n: 'Útbrot og hiti', p: [-1.45, 2.1, 0.5], tala: 'Tíðni óviss', h: 'Ofnæmi fyrir súlfahlutanum', x: 'Ónæmiskerfið bregst við súlfapýridíni. Örsjaldan verða viðbrögðin alvarleg með blöðrum á húð.', b: 'GG 1356' },
    { id: 'saedi', n: 'Færri sáðfrumur', p: [0, -0.2, 0.6], tala: 'Gengur til baka', hopur: 'Eftir að lyfinu var hætt urðu 15 þunganir, að miðgildi eftir tvo og hálfan mánuð.', rh: ['sszsaedi'], h: 'Færri og hægari sáðfrumur', x: 'Súlfapýridín truflar lokaþroska þeirra. Frjósemi kvenna minnkar ekki.', b: 'GG 1356', r: ['sszsaedi'] },
    { id: 'folat', n: 'Minna fólat', p: [0.1, 1.2, 0.7], tala: 'Tíðni óviss', h: 'Lyfið hindrar upptöku fólats', x: 'Fólat er vítamín sem líkaminn notar til að búa til DNA. Oft er fólínsýra gefin með.', b: 'RD 353; GG 1356' },
    { id: 'merg', n: 'Fall hvítra blóðkorna', p: [-0.95, 0.6, 0.1], alv: true, tala: 'Um 6 af 1000', hopur: 'Blóðsjúkdómar af öllu tagi hjá fólki með liðbólgu. Í þarmabólgu voru þeir um 0,6 af 1000.', rh: ['sszblod'], h: 'Þess vegna er fylgst með blóðinu', x: 'Mergurinn hættir að búa til hvít blóðkorn. Hálsbólga og hiti geta verið fyrstu merkin.', b: 'RD 353', r: ['sszblod', 'sszmerg'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], tala: 'Enginn marktækur munur', hopur: 'Sjö rannsóknir á konum með þarmabólgu, 642 á 5-ASA lyfjum.', rh: ['sszfost'], h: 'Ekki sýnt fram á fósturskaða', x: 'Lyfið fer yfir fylgjuna. Fæðingargallar voru ekki marktækt fleiri, en rannsóknirnar eru litlar.', b: 'GG 1356', r: ['sszfost'] },
  ],
  spurn: [
    { q: 'Hvað klippir súlfasalasín í tvennt?', o: ['Bakteríur í ristlinum', 'Magasýran', 'Gallið', 'Nýrun'], x: 'Ensím bakteríanna rjúfa tengið á milli helminganna.', b: 'GG 1354', r: ['sszdas'] },
    { q: 'Hvor helmingurinn fer að mestu í blóðið?', o: ['Súlfapýridín', '5-ASA', 'Báðir jafnt', 'Hvorugur'], x: 'Súlfapýridín frásogast nær allt úr ristlinum. Það veldur líka flestum aukaverkunum.', b: 'GG 1355', r: ['sszklotz'] },
    { q: 'Hvað heldur NF-kB föstu í umfryminu?', o: ['IkB', 'IKK', 'TNF', 'DNA'], x: 'Þegar IKK merkir IkB brotnar það niður og NF-kB losnar.', b: 'RD 42; Ja 95' },
    { q: 'Af hverju fá sumir meiri aukaverkanir en aðrir?', o: ['Lifur þeirra setur asetýlhóp hægt á súlfapýridín', 'Þeir hafa fleiri viðtaka fyrir 5-ASA', 'Magi þeirra er súrari', 'Þeir hafa of margar T-frumur'], x: 'Hraðinn ræðst af erfðum.', b: 'GG 1355, 1356', r: ['sszdas'] },
  ],
}
