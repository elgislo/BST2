import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#7fe3c0'

export const gentamicin: Lyfjagogn = {
  id: 'gentamicin', n: 'Gentamícín', efni: 'Gentamícín', serheiti: [], flokkur: 'syking', lina: 'Alvarlegar sýkingar', litur: LYF,
  systur: [['Tóbramýcín', 'Amikasín', 'Streptómýcín', 'Kanamýcín', 'Netilmísín', 'Plasómísín'], 'RD 191, 653, 667; GG 1297, 1505', ['plazocuti']],
  ferd: [
    { id: 'aed', n: 'Bláæð', h: 'Gefið í æð eða vöðva', x: 'Gentamícín er hlaðið og fer því nær ekkert gegnum þarmavegginn. Úr töflu kæmist minna en 1% í blóðið. Þess vegna er það gefið í æð eða vöðva.', b: 'GG 1509; RD 119', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Lyfið kemst illa inn í frumur, heila og augu og helst að mestu í vökvanum utan frumna.'), b: '367; GG 1510' },
    { id: 'nyru', n: 'Nýru', h: 'Safnast í nýrum og innra eyra', x: 'Nýrun sía lyfið óbreytt út í þvagið. Magnið í blóði helmingast á 2 til 3 tímum. Mikið safnast þó í nýrnaberki og vökva innra eyrans og situr þar lengi. Það skýrir hvers vegna lyfið getur skaðað einmitt þessi líffæri.', b: 'GG 1510; RD 140', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Netkornið', g: 'mark', h: 'Netkornið les vitlaust', x: 'Inni í bakteríunni sest gentamícín á litlu einingu netkornsins, þar sem tRNA á að passa við mRNA. Netkornið les þá vitlaust og próteinin verða gölluð eða hætta í miðjum klíðum. Bakteríurnar deyja, og því hraðar sem meira er af lyfinu.', b: 'GG 1507, 1508', r: ['genbygg'], an: ['Netkornið les uppskriftina', 'Netkornið les mRNA og raðar amínósýrum eftir því. Til að komast inn í bakteríuna þarf lyfið súrefni og orku bakteríunnar, svo það verkar illa á bakteríur sem lifa án súrefnis.', 'GG 1507; RD 668'], smatt: [['Raunveruleg bygging af hluta lítillar einingar netkorns úr E. coli með gentamícíni. Hér sést aðeins svæðið næst lyfinu, skorið í tvennt.', ['genbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'gentamicin', teg: 'kyrr', skali: 1, y: 0, litir: ['#c9a070', '#5e3e1c', '#f0dcc0'], n: ['Netkorn', [0.9, 1.3, 0.4], 60], inn: ['#7fe3c0', 'Gentamícín'], lyf: ['Gentamícín', -120] },
  ahrif: [
    { id: 'blod', n: 'Blóðið', p: [0.25, 3.8, 0.6], hl: -90, lif: ['hjarta'], d: 8, m: 'Bakteríur deyja', med: { h: 'Gegn þarmabakteríum og í blóðsýkingu', x: 'Gentamícín er mest notað gegn bakteríum úr þörmum og í blóðsýkingu. Það er oft gefið með penisillíni, því lyf sem trufla smíði frumuveggjarins auka áhrifin.', b: 'RD 668' } },
    { id: 'eftir', n: 'Nýrun', p: [0.55, 2.35, 0.1], hl: 70, lif: ['nyru'], m: 'Verkar áfram eftir á', med: { h: 'Áhrif sem endast', x: 'Bakteríur halda áfram að deyja um stund eftir að magnið í blóðinu er orðið lágt. Því meira sem var af lyfinu, því lengur endist það.', b: 'GG 1507' } },
  ],
  auka: [
    { id: 'eyra', n: 'Eyrað', p: [0.7, 7.1, 0], tala: 'Varanlegt', h: 'Heyrnarskerðing og svimi', x: 'Lyfið skemmir hárfrumur í kuðungnum, fyrst þær sem nema háa tóna. Hárfrumurnar vaxa ekki aftur, svo heyrnin kemur ekki til baka. Jafnvægisskynið getur líka truflast.', b: 'GG 1512' },
    { id: 'nyru', n: 'Nýrun', p: [0.55, 2.35, 0.1], tala: '8 til 26%', h: 'Skert nýrnastarfsemi', x: 'Lyfið safnast í frumum nýrnapíplanna. Eftir nokkurra daga meðferð fær hluti fólks væga nýrnabilun, sem gengur nær alltaf til baka.', b: 'GG 1513' },
    { id: 'vodvar', n: 'Vöðvar', p: [-0.95, 3.9, 0.4], tala: 'Mjög sjaldgæft', h: 'Lömun í öndunarvöðvum', x: 'Sjaldan stöðvar lyfið boð frá taugum til vöðva og öndun getur stöðvast. Það gerist helst í svæfingu eða með öðrum lyfjum sem lama vöðva, og hjá fólki með vöðvaslensfár.', b: 'GG 1514' },
  ],
  spurn: [
    { q: 'Hvers vegna er gentamícín ekki gefið sem tafla við sýkingu í blóði?', o: ['Minna en 1% fer úr þörmunum í blóðið', 'Það brotnar niður í maganum', 'Lifrin eyðir því strax', 'Það veldur uppköstum'], x: 'Lyfið er hlaðið og fer illa gegnum þarmavegginn.', b: 'GG 1509' },
    { q: 'Hvers vegna skaðar lyfið helst nýru og eyru?', o: ['Það safnast í nýrnaberki og innra eyra', 'Það fer aðeins þangað', 'Bakteríur búa þar', 'Blóðflæði er þar minnst'], x: 'Þar verður mest af lyfinu.', b: 'GG 1510' },
    { q: 'Hvað gerist í netkorninu þegar gentamícín sest á það?', o: ['Það les mRNA vitlaust', 'Það býr til meira prótein', 'Það brotnar í tvennt', 'Það les DNA'], x: 'Gölluð prótein verða til.', b: 'GG 1507' },
  ],
}
