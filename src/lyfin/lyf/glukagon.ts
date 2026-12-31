import { HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta } from '../gogn'

const LYF = '#ff9e6a', LIFUR: [number, number, number] = [-0.55, 2.55, 0.6]

export const glukagon: Lyfjagogn = {
  id: 'glukagon', n: 'Glúkagon', efni: 'Glúkagon', heiti: 'Glúkagon', flokkur: 'hormon', lina: 'Alvarlegt blóðsykursfall', litur: LYF,
  ferd: [
    { id: 'nef', n: 'Nef eða sprauta', h: 'Úði í nef eða sprauta í vöðva', x: 'Glúkagon er gefið þegar manneskja er of rugluð eða meðvitundarlaus til að borða sykur. Það má sprauta í vöðva eða undir húð og nú er líka til úði í nefið. Þá geta aðrir en heilbrigðisstarfsfólk gefið það.', b: 'RD 413', r: ['glunef'], vegur: 'nef', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'lifur', n: 'Lifur', h: 'Lifrin losar sykur', x: 'Glúkagon verkar mest á lifrina. Það brýtur niður glýkógen, sykurforðann sem lifrin geymir, og lætur hana búa til nýjan sykur úr amínósýrum. Sykurinn fer út í blóðið.', b: 'Gu 947, 948; RD 413', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Glúkagon kveikir á viðtakanum', x: 'Glúkagon sest í viðtaka sinn á lifrarfrumunni. G-prótein losnar og cAMP myndast inni í frumunni. Ensímin sem cAMP kveikir á kveikja á fleiri ensímum, svo örfá míkrógrömm geta tvöfaldað blóðsykurinn á nokkrum mínútum.', b: 'RD 412, 413; Gu 948', r: ['glukbygg'], an: ['Hormón brissins', 'Alfafrumur í brisinu losa glúkagon þegar blóðsykur lækkar. Í sykursýki 1 bregst þetta svar og lifrin fær ekki boðið.', 'RD 412', ['glunef']], lykill: [['#ff7ad0', 'Glúkagon'], ['#ffe27a', 'cAMP']], smatt: [['Raunveruleg bygging glúkagonviðtakans úr mönnum með glúkagoni og G-próteini.', ['glukbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'glukagon', teg: 'orvi', skali: 0.62, y: 0.35, himna: 1.6, litir: ['#d98a5a', '#7a3f22', '#f4c9a8'], n: ['Glúkagonviðtaki', [1.1, 2.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Glúkagon', -120], uti: 'Utan frumu', inni: 'Inni í lifrarfrumu' },
  ahrif: [
    { id: 'heili', n: 'Heili', p: HOFUD, hl: -90, lif: ['heili'], d: 9, m: 'Vaknar aftur', an: { h: 'Heilinn fær of lítinn sykur', x: 'Í alvarlegu blóðsykursfalli getur fólk fengið krampa og misst meðvitund.', b: 'GG 1270' }, med: { h: 'Blóðsykur hækkaði á um stundarfjórðungi', x: 'Í rannsókn á 75 fullorðnum með sykursýki 1 hækkaði blóðsykurinn nógu mikið eftir 74 af 75 skömmtum í nef og eftir alla skammta í vöðva. Það tók að meðaltali 16 mínútur með nefúða og 13 með sprautu.', r: ['glunef'] } },
    { id: 'lifur', n: 'Lifur', p: LIFUR, hl: 90, lif: ['lifur'], m: 'Sykur út í blóðið', med: { h: 'Úðinn er auðveldari', x: 'Í æfingu með dúkkur gáfu yfir 90% fullan skammt með nefúða. Með gömlu sprautunni, sem þarf að blanda fyrst, gáfu aðeins 13% aðstandenda fullan skammt og enginn ókunnugur.', r: ['glusim'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], d: 7, m: 'Við eitrun af betablokkum', an: { h: 'Betablokkar hægja á hjartanu', x: 'Of stór skammtur af betablokka getur valdið hægum hjartslætti og lágum blóðþrýstingi.', b: 'GG 317' }, med: { h: 'Fer fram hjá stífluðum viðtakanum', x: 'Glúkagon hefur eigin viðtaka á hjartanu og eykur cAMP án beta-viðtakanna. Hjartað slær þá hraðar og fastar.', b: 'GG 85, 317; RD 284' } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði og uppköst', p: MAGI, tala: 'Um 1 af hverjum 3', hopur: '75 fullorðnir með sykursýki 1, eftir bæði nefúða og sprautu. Enginn lyfleysuhópur.', rh: ['glunef'], h: 'Sléttir vöðvar í meltingarvegi slakna', x: 'Ógleði, með eða án uppkasta, kom eftir 36% skammta í nef og 38% skammta í vöðva.', r: ['glunef'] },
    { id: 'hofud', n: 'Óþægindi í höfði og andliti', p: HOFUD, tala: '25 af 100 með nefúða', hopur: '75 fullorðnir með sykursýki 1. Eftir sprautu fundu 9 af 100 fyrir þessu.', rh: ['glunef'], h: 'Úðinn ertir nefið', x: 'Óþægindi í höfði eða andliti voru algengari eftir nefúða en sprautu.', r: ['glunef'] },
  ],
  spurn: [
    { q: 'Á hvaða líffæri verkar glúkagon mest?', o: ['Lifrina', 'Vöðvana', 'Nýrun', 'Fituvefinn'], x: 'Lifrin brýtur niður glýkógen og býr til nýjan sykur.', b: 'RD 413' },
    { q: 'Af hverju er glúkagon gefið en ekki sykur í munn?', o: ['Manneskjan getur ekki kyngt', 'Sykur virkar ekki í sykursýki', 'Glúkagon er ódýrara', 'Sykur hækkar blóðsykur of hægt'], x: 'Í meðvitundarleysi er ekki hægt að drekka eða borða.', b: 'RD 413' },
    { q: 'Hvers vegna hjálpar glúkagon við eitrun af betablokkum?', o: ['Það notar eigin viðtaka á hjartanu', 'Það losar betablokkann af viðtakanum', 'Það brýtur lyfið niður', 'Það hægir á hjartanu'], x: 'Það eykur cAMP án beta-viðtakanna.', b: 'GG 317' },
  ],
}
