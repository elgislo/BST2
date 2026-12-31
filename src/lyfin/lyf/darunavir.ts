import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#c0a0ff'

export const darunavir: Lyfjagogn = {
  id: 'darunavir', n: 'Darúnavír', efni: 'Darúnavír með rítónavíri', serheiti: ['Prezista'], flokkur: 'syking', lina: 'HIV', litur: LYF,
  systur: [['Atasanavír', 'Lópínavír'], 'GG 1645'],
  ferd: [
    { ...munnur('Tafla', 'Darúnavír er gefið með litlum skammti af öðrum próteasahemli, rítónavíri, og alltaf með fleiri HIV-lyfjum. Matur eykur frásogið um 30%.'), b: '462; GG 1653' },
    { id: 'tharmar', n: 'Þarmar', h: 'Rítónavír hleypir því inn', x: 'Rítónavír hemur ensímið CYP3A4 í þarmaveggnum og lifrinni. Þá kemst allt að 14 sinnum meira af darúnavíri í blóðið.', b: 'GG 1645, 1653', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' 95% bindast prótínum í blóðinu.'), b: '367; GG 1653' },
    { id: 'lifur', n: 'Lifur', h: 'CYP3A4 brýtur það niður', x: 'Lifrin brýtur mest af lyfinu niður. Með rítónavíri helmingast magnið í blóði á um 15 tímum. Lyf sem örva CYP3A4, eins og rífampisín, minnka magnið of mikið.', b: 'GG 1653', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Lítið með þvaginu', x: 'Aðeins um 8% fara óbreytt út með þvaginu.', b: 'GG 1653', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Nýjar veirur verða óvirkar', an: { h: 'Veiran þarf að klippa prótínin sín', x: 'HIV býr til löng prótín sem próteasi veirunnar klippir í sundur. Án þess verða nýjar veirur ekki smitandi.', b: 'GG 1645' }, med: { h: 'Lyfið situr í klippunni', x: 'Darúnavír sest þétt í virka staðinn á próteasanum og hindrar líka að tveir helmingar hans nái saman. Okkar eigin próteasar eru úr einni keðju og lyfið hemur þá lítið. Veiran þarf margar stökkbreytingar til að verða ónæm.', b: 'GG 1645, 1653' } },
    { id: 'medferd', n: 'Meðferðin', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Veiran mælist ekki', an: { h: 'Borið saman við lópínavír', x: 'Í rannsókn á 689 manns sem ekki höfðu fengið HIV-lyf fékk helmingur darúnavír og helmingur lópínavír, báðir með rítónavíri.', r: ['drvartemis'] }, med: { h: 'Betri árangur eftir nærri fjögur ár', x: 'Eftir 192 vikur mældist veiran ekki hjá 69 af 100 á darúnavíri og 57 af 100 á lópínavíri. Engar helstu ónæmisbreytingar komu fram í próteasanum.', r: ['drvartemis'] } },
  ],
  auka: [
    { id: 'kvidur', n: 'Niðurgangur', p: KVID, tala: '5 af 100', hopur: '343 manns á darúnavíri í tæp fjögur ár. Á lópínavíri voru það 11 af 100.', rh: ['drvartemis'], h: 'Ónot í maga og þörmum', x: 'Rítónavír veldur stundum ónotum í meltingarvegi.', b: 'GG 1653', r: ['drvartemis'] },
    { id: 'hud', n: 'Útbrot', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Allt að 10 af 100', h: 'Útbrot', x: 'Lyfið hefur súlfahluta eins og súlfalyf, og útbrot eru algeng.', b: 'GG 1653' },
    { id: 'blodfita', n: 'Blóðfita', p: [0.25, 3.8, 0.6], tala: 'Algengt', h: 'Þríglýseríð og kólesteról hækka', x: 'Hækkunin er minni en á lópínavíri.', b: 'GG 1653', r: ['drvartemis'] },
  ],
  spurn: [
    { q: 'Til hvers er rítónavír gefið með darúnavíri?', o: ['Það hemur CYP3A4 svo meira af darúnavíri kemst í blóðið', 'Það drepur veiruna', 'Það minnkar aukaverkanir', 'Það verndar nýrun'], x: 'Allt að 14 sinnum meira kemst í blóðið.', b: 'GG 1653' },
    { q: 'Hvað gerir próteasi HIV?', o: ['Klippir löng prótín veirunnar í sundur', 'Breytir RNA í DNA', 'Setur DNA inn í erfðaefnið', 'Festir veiruna á frumuna'], x: 'Án þess verða nýjar veirur ekki smitandi.', b: 'GG 1645' },
    { q: 'Hvers vegna hemur lyfið ekki okkar eigin próteasa?', o: ['Þeir eru úr einni keðju, ekki tveimur', 'Við höfum enga próteasa', 'Lyfið kemst ekki inn í frumur', 'Lifrin brýtur það niður fyrst'], x: 'Próteasi HIV er úr tveimur eins keðjum.', b: 'GG 1645' },
  ],
}
