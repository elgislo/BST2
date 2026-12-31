import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA } from '../gogn'

const LYF = '#ff8a3a', LIFUR: [number, number, number] = [-0.6, 2.7, 0.75]

export const jarn: Lyfjagogn = {
  id: 'jarn', n: 'Járn', efni: 'Járnsúlfat og önnur járnsölt', serheiti: ['Duroferon'], flokkur: 'hjarta', lina: 'Járnskortur og blóðleysi', litur: LYF,
  ferd: [
    { ...munnur('Tafla með járnsalti', 'Járnið leysist upp í maganum. C-vítamín hjálpar því að haldast uppleyst, en tetracýklín bindur það svo hvorugt frásogast.'), b: '462; RD 335' },
    { id: 'tharmar', n: 'Skeifugörn', h: 'Tekið upp efst í smáþörmunum', x: 'Þekjufrumurnar taka járnið inn. Ef forðinn er lítill senda þær það áfram í blóðið, en geyma það ef nóg er til.', b: 'RD 336', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Í blóðinu ber próteinið transferrín járnið.'), b: '367; RD 336' },
    { id: 'mergur', n: 'Beinmergur', h: 'Verður að blóðrauða', x: 'Forverar rauðra blóðkorna hafa viðtaka fyrir transferrín og taka járnið til sín. Mest af járninu sem fer úr blóðinu á hverjum degi fer í blóðrauða.', b: 'RD 336', vegur: 'vefir', merki: 'Beinmergur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur og milta', h: 'Geymt í ferritíni', x: 'Afgangurinn er geymdur í próteininu ferritíni, mest í lifur, milta og beinmerg. Líkaminn getur ekki skilað járni út, svo upptakan ein stýrir magninu.', b: 'RD 335, 336', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Transferrínið', g: 'mark', h: 'Prótein sem ber járnið', x: 'Transferrín hefur tvö sæti fyrir járn, eitt í hvorum helmingi. Venjulega er aðeins um 30% sætanna fullt. Í blóðinu er aðeins lítið af járni í einu, en á hverjum degi fer um það sjöfalt meira.', b: 'RD 336', r: ['jarntf'], an: ['Laust járn er til vandræða', 'Járn leysist illa upp. Það þarf því að vera bundið próteini, transferríni á ferðinni og ferritíni í frumunum.', 'RD 336'], smatt: [['Raunveruleg bygging transferríns úr blóði manna með tveimur járnatómum. Karbónat situr með hvoru járni.', ['jarntf']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'jarn', teg: 'kyrr', skali: 1, y: 0, litir: ['#c87a6a', '#5a2c24', '#f0d4c8'], n: ['Transferrín', [0.9, 1.4, 0.4], 60], inn: [LYF, 'Járn'], lyf: ['Járn', 60] },
  ahrif: [
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], d: 9, m: 'Blóðrauðinn hækkar', an: { h: 'Járnskortsblóðleysi', x: 'Án járns verður minni blóðrauði til og blóðið ber minna súrefni. Um 500 milljónir manna í heiminum hafa járnskort.', b: 'RD 335' }, med: { h: 'Beinmergurinn fær það sem vantaði', x: 'Hann býr þá aftur til rauð blóðkorn með nægum blóðrauða. Járn gagnast aðeins þeim sem skortir það.', b: 'RD 335, 336' } },
    { id: 'medganga', n: 'Á meðgöngu', p: [0, -0.3, 0.9], hl: 90, d: 8, m: 'Minna blóðleysi', an: { h: 'Fóstrið þarf járn', x: 'Hver meðganga kostar móðurina jafnmikið járn og er í um 1,3 lítrum af blóði. Hún þarf tvöfalt til tífalt meira járn en ella.', b: 'RD 335' }, med: { h: '5 af 100 í stað 18', x: 'Svo margar konur höfðu járnskortsblóðleysi við lok meðgöngu, með daglegu járni eða án þess. 7 rannsóknir með 2.704 konum.', r: ['jarnmed'] } },
    { id: 'lifur', n: 'Lifur', p: LIFUR, hl: -90, lif: ['lifur'], d: 8, m: 'Bólga hindrar upptöku', an: { h: 'Lifrin stýrir upptökunni', x: 'Hún myndar hormónið hepcidín. Það lokar leiðinni úr þarmafrumum út í blóðið. Hepcidín eykst þegar nóg er af járni.', b: 'GG 1079', r: ['jarnfer'] }, med: { h: 'Hepcidín hækkar eftir töflu', x: 'Eftir járntöflu hækkar hepcidín í allt að sólarhring, svo minna frásogast daginn eftir. Við langvinna bólgu getur það orðið hundraðfalt meira.', b: 'GG 1079', r: ['jarnhep'] } },
  ],
  auka: [
    { id: 'magi', n: 'Óþægindi frá maga', p: MAGI, tala: '25 af 100', hopur: 'Fólk á járntöflum. 13 af 100 fengu sömu einkenni á lyfleysu.', h: 'Meira járn, meiri óþægindi', x: 'Ógleði og verkir ofarlega í kvið verða algengari eftir því sem meira er tekið. Brjóstsviði, niðurgangur og hægðatregða geta líka komið.', b: 'GG 1083; RD 336' },
    { id: 'eitrun', n: 'Eitrun hjá börnum', p: [0.5, 2.6, 0.8], alv: true, tala: 'Tíðni ekki gefin upp', h: 'Töflur líkjast sælgæti', x: 'Börn sem gleypa töflur í misgripum geta fengið drep í magann, blæðingu og lost.', b: 'RD 336' },
    { id: 'ofhledsla', n: 'Járnofhleðsla', p: LIFUR, kort: 'lifur', alv: true, tala: 'Um 5 af 1000 hafa erfðagallann', h: 'Hjá þeim sem taka of mikið upp', x: 'Heilbrigt fólk stýrir upptökunni sjálft. Fólk með arfgenga járnofhleðslu tekur hins vegar of mikið upp, og þá safnast járn fyrir í líffærum.', b: 'GG 1079, 1083' },
    { id: 'tetra', n: 'Með tetracýklíni', p: [0.3, 2.3, 0.8], tala: 'Á við alla', h: 'Bindast saman', x: 'Tetracýklín og járn mynda efni sem leysist ekki upp, svo hvorugt frásogast.', b: 'RD 335' },
  ],
  spurn: [
    { q: 'Hvað ber járn um blóðið?', o: ['Transferrín', 'Ferritín', 'Albúmín', 'Blóðrauði'], x: 'Ferritín geymir járnið inni í frumum.', b: 'RD 336' },
    { q: 'Af hverju tekur líkaminn minna járn upp við langvinna bólgu?', o: ['Lifrin myndar meira hepcidín', 'Maginn verður súrari', 'Nýrun skila meira járni', 'Transferrín hverfur'], x: 'Hepcidín lokar leiðinni úr þarmafrumunum út í blóðið.', b: 'GG 1079' },
    { q: 'Hvernig losar líkaminn sig við umfram járn?', o: ['Varla, upptakan ein stýrir magninu', 'Með þvagi', 'Með svita', 'Lifrin brýtur það niður'], x: 'Engin leið er til að stýra útskilnaði járns.', b: 'RD 335' },
    { q: 'Hvað gerir C-vítamín fyrir upptöku járns?', o: ['Eykur hana', 'Minnkar hana', 'Hefur engin áhrif', 'Stöðvar hana'], x: 'Það heldur járninu uppleystu í þörmunum.', b: 'RD 335' },
  ],
}
