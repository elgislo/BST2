import { HOFUD, KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

export const morfin: Lyfjagogn = {
  id: 'morfin', n: 'Morfín', efni: 'Morfín', serheiti: [], flokkur: 'heili', lina: 'Sterkir verkir', litur: '#ff9ad0',
  systur: [['Oxýkódon', 'Hýdrómorfón'], 'RD 549, 555'],
  ferd: [
    { ...munnur('Tafla, mixtúra eða sprauta', 'Morfín er efnið í ópíumi, safa úr valmúa. Það er fyrirmynd allra ópíóíða.'), b: 'RD 548, 555' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyfið kemst greiðlega úr þörmunum, en blóðið fer fyrst með það til lifrar.', b: 'GG 499', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Aðeins fjórðungur sleppur', x: 'Lifrin tengir mikið af morfíni við glúkúrónsýru strax í fyrstu umferð. Um 25% af töflunni komast út í blóðið. Morfín-6-glúkúróníð sem verður til verkar enn sterkar á verki en morfín sjálft.', b: 'GG 499; RD 554', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili og mæna', h: 'Sest á μ-viðtaka', x: 'Viðtakarnir eru í heilanum, í mænunni og á skyntaugum. Þar draga þeir úr boðum um sársauka.', b: 'RD 549, 551', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila glúkúróníðunum', x: 'Magnið helmingast á 3 til 4 tímum. Ef nýrun starfa illa safnast virka efnið upp. Hluti fer með galli í þarmana og er tekinn upp aftur.', b: 'RD 554, 555', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Morfín kveikir á μ-viðtakanum', x: 'Morfín sest í vasa μ-viðtakans og virkjar Gi-prótein. Það dregur úr cAMP, opnar kalíumgöng og lokar kalsíumgöngum. Taugafruman losar þá minna boðefni og boð um sársauka berast verr áfram.', b: 'RD 551', r: ['nalfen'], an: ['Líkaminn á eigin ópíóíða', 'Endorfín og önnur peptíð úr líkamanum setjast á sömu viðtaka. Morfín líkir eftir þeim.', 'RD 549, 550'], smatt: [['Raunveruleg bygging μ-viðtaka úr mönnum með morfíni og G-próteini, skorin í tvennt.', ['nalfen']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'morfin', teg: 'orvi', deyfir: true, skali: 0.72, x: 0.3, y: 0.8, himna: 1.5, litir: ['#d88fb8', '#6e2f58', '#f4d0e4'], n: ['μ-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Morfín', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'verkir', n: 'Verkir', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Sársaukinn dofnar', med: { h: 'Sterkt verkjalyf', x: 'Morfín er notað við miklum bráðum verkjum og langvinnum verkjum, til dæmis af krabbameini. Það veitir líka vellíðan sem getur dregið úr þjáningunni.', b: 'RD 552, 555' } },
    { id: 'hosti', n: 'Hósti', p: [-0.35, 6.3, 0.6], hl: -90, lif: [], m: 'Dregur úr hósta', med: { h: 'Hóstaviðbragðið dofnar', x: 'Ópíóíðar bæla hóstaviðbragðið í heilastofninum.', b: 'RD 552' } },
  ],
  auka: [
    { id: 'ondun', n: 'Öndun', p: [0, 4.6, 0.7], tala: 'Hættulegast', h: 'Öndunin hægist', x: 'Öndunin hægist, líka við venjulega notkun. Þetta er algengasta dánarorsök við ofskömmtun.', b: 'RD 552' },
    { id: 'haegdir', n: 'Hægðatregða', p: KVID, tala: 'Mjög algengt', h: 'Þarmarnir hægja á sér', x: 'Spenna í þörmunum eykst en hreyfingin minnkar. Hægðatregðan getur verið mjög mikil.', b: 'RD 552' },
    { id: 'ogledi', n: 'Ógleði', p: MAGI, tala: 'Allt að 40%', h: 'Ógleði og uppköst', x: 'Lyfið verkar á svæði í heilastofninum sem kallar fram uppköst. Ógleðin hverfur oft þegar lyfið er notað áfram.', b: 'RD 552' },
    { id: 'sjaaldur', n: 'Sjáöldur', p: [0.15, 7.15, 0.75], tala: 'Alltaf', h: 'Lítil sjáöldur', x: 'Sjáöldrin verða örsmá. Þetta þolist ekki af, svo það sést líka hjá þeim sem hafa notað ópíóíða lengi.', b: 'RD 552' },
    { id: 'thol', n: 'Þol og fíkn', p: HOFUD, tala: 'Við langa notkun', h: 'Sami skammtur gerir minna', x: 'Viðtakarnir hætta smám saman að svara jafn vel. Líkaminn venst lyfinu og fráhvarf kemur ef því er hætt skyndilega.', b: 'RD 553, 555' },
  ],
  spurn: [
    { q: 'Hvers vegna nýtist aðeins um fjórðungur af morfín-töflu?', o: ['Lifrin tengir mikið við glúkúrónsýru strax', 'Það frásogast ekki', 'Maginn brýtur það niður', 'Nýrun skila því strax'], x: 'Þetta kallast áhrif fyrstu umferðar um lifur.', b: 'GG 499' },
    { q: 'Hvað gerir μ-viðtakinn þegar morfín sest á hann?', o: ['Dregur úr cAMP og losun boðefna', 'Opnar natríumgöng', 'Eykur losun glútamats', 'Lokar kalíumgöngum'], x: 'Hann er tengdur Gi-próteini.', b: 'RD 551' },
    { q: 'Hvaða áhrif morfíns þolast ekki af?', o: ['Lítil sjáöldur', 'Vellíðan', 'Öndunarbæling', 'Ógleði'], x: 'Þess vegna sjást þau líka hjá þeim sem hafa notað ópíóíða lengi.', b: 'RD 552' },
  ],
}
