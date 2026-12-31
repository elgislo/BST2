import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#a8e07a'
const AUGA: [number, number, number] = [0.2, 6.85, 0.75]

export const kloramfenikol: Lyfjagogn = {
  id: 'kloramfenikol', n: 'Klóramfeníkól', efni: 'Klóramfeníkól', serheiti: [], flokkur: 'hud', lina: 'Bakteríusýking í auga', litur: LYF, stadbundid: 'Lyfið á að verka í auganu',
  ferd: [
    { id: 'auga', n: 'Augað', h: 'Dropi eða smyrsl í augað', x: 'Lyfið er sett beint á táruna og hornhimnuna þar sem bakteríurnar eru. Þá þarf lítið af því til að ná háum styrk á réttum stað.', b: 'GG 23, 1781', vegur: 'nef', merki: 'Augað', fra: 'tafla', til: 'virkt', lif: [] },
    { id: 'bakteria', n: 'Bakterían', h: 'Próteinsmíðin stöðvast', x: 'Lyfið fer inn í bakteríuna og sest á stóru einingu netkornsins. Þar hindrar það að endinn á tRNA með amínósýru komist á sinn stað. Ný amínósýra bætist þá ekki við próteinkeðjuna og bakterían hættir að vaxa.', b: 'GG 1527', vegur: 'nef', merki: 'Augað', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nef', n: 'Táragöngin', h: 'Hluti rennur niður í nefið', x: 'Það sem rennur um táragöngin niður í nefið getur farið beint í blóðið. Lifrin brýtur það þá ekki niður fyrst.', b: 'GG 23, 1774', vegur: 'nef', merki: 'Nefið', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Í blóðinu er aðeins lítill hluti þess sem fór í augað.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'auga', n: 'Augað', p: AUGA, hl: 80, lif: [], d: 8, m: 'Sýkingin læknast oftar', an: { h: 'Oft batnar þetta af sjálfu sér', x: 'Í rannsóknunum var rúmur helmingur, 56 af hverjum 100 á lyfleysu, orðinn góður eftir 4 til 9 daga.', r: ['klorcoch'] }, med: { h: '68 af hverjum 100 góð', x: 'Samantekt 21 rannsóknar á 8.805 manns með bakteríusýkingu í táru. Sýklalyfjadropar eða smyrsl juku líkur á bata nokkuð miðað við lyfleysu. Engar alvarlegar aukaverkanir í líkamanum fundust.', r: ['klorcoch'] } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Augað', p: AUGA, tala: 'Stundum', h: 'Ofnæmi', x: 'Augað og augnlokin geta roðnað og bólgnað. Ofnæmi er nefnt meðal aukaverkana augnlyfsins.', b: 'GG 1781' },
    { id: 'blod', n: 'Beinmergur', p: [0.5, -2.3, 0.6], alv: true, tala: 'Mjög sjaldgæft', h: 'Beinmergurinn hættir að búa til blóð', x: 'Þegar lyfið er gefið í æð getur það skaðað beinmerginn. Lyfið hamlar líka netkornum í hvatberum okkar. Í örfáum tilvikum hættir mergurinn alveg að búa til blóðfrumur. Blóðskaði er líka nefndur við augnlyfið.', b: 'GG 1528, 1781' },
  ],
  spurn: [
    { q: 'Hvar sest klóramfeníkól í bakteríunni?', o: ['Á stóru einingu netkornsins', 'Á frumuvegginn', 'Á DNA', 'Á frumuhimnuna'], x: 'Það hindrar að tRNA með amínósýru komist á sinn stað.', b: 'GG 1527' },
    { q: 'Hvernig getur augndropi borist í blóðið?', o: ['Um táragöngin í nefið', 'Gegnum sjóntaugina', 'Hann getur það ekki', 'Gegnum heilann'], x: 'Slímhúð nefsins er full af æðum.', b: 'GG 1774' },
    { q: 'Hvað sýndi samantekt Cochrane?', o: ['Fleiri læknuðust með sýklalyfi en lyfleysu', 'Enginn munur', 'Allir læknuðust án lyfs', 'Lyfið var hættulegt'], x: '68 af 100 í stað 56 af 100.', r: ['klorcoch'] },
  ],
}
