import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#ffb070'

export const efedrin: Lyfjagogn = {
  id: 'efedrin', n: 'Efedrín', efni: 'Efedrín', flokkur: 'heili', lina: 'Lágur blóðþrýstingur í mænudeyfingu', litur: LYF,
  systur: [['Gerviefedrín'], 'GG 300, 302'],
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Sprautað eða tekið inn', x: 'Efedrín kemur upphaflega úr jurt. Það virkar líka sem tafla, því líkaminn brýtur það ekki hratt niður eins og adrenalín. Í svæfingu er því sprautað í æð.', b: 'GG 300; RD 2', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið kemst líka inn í heilann.'),
    { id: 'taug', n: 'Taugaendar', h: 'Losar noradrenalín', x: 'Lyfið fer inn í taugaenda sympatíska kerfisins og losar noradrenalín. Það sest líka sjálft á alfa- og betaviðtaka.', b: 'GG 300; RD 206', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'nyru', n: 'Út aftur', h: 'Óbreytt með þvagi', x: 'Lyfið fer að mestu óbreytt út með þvagi. Magnið helmingast á 3 til 6 tímum.', b: 'GG 300', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hjarta', n: 'Hjartað', p: HJ, hl: 90, lif: ['hjarta'], d: 8, m: 'Blóðþrýstingur hækkar', an: { h: 'Þrýstingurinn fellur', x: 'Við mænudeyfingu getur blóðþrýstingur fallið.', b: 'GG 300' }, med: { h: 'Hjartað slær hraðar og kröftugar', x: 'Hjartað slær hraðar og dælir meira. Æðar þrengjast misjafnlega. Blóðþrýstingurinn hækkar því oftast. Í 20 rannsóknum á mænudeyfingu í keisaraskurði var súrt blóð hjá barninu um fimm sinnum algengara eftir efedrín en eftir fenýlefrín. Hægur hjartsláttur móður var sjaldgæfari.', b: 'GG 300', r: ['efedfen'] } },
    { id: 'lungu', n: 'Lungun', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Berkjur víkka', med: { h: 'Betaviðtakar', x: 'Áður var lyfið notað við astma. Sértækari lyf eins og salbútamól hafa tekið við.', b: 'GG 300' } },
    { id: 'nef', n: 'Nefið', p: [0.05, 6.4, 0.75], hl: 80, lif: [], m: 'Stíflað nef opnast', med: { h: 'Æðar í nefinu þrengjast', x: 'Efedrín er enn notað í nefdropa í stuttan tíma.', b: 'RD 209, 214' } },
  ],
  auka: [
    { id: 'thryst', n: 'Hár blóðþrýstingur', p: HJ, alv: true, tala: 'Einkum ef sprautað er', h: 'Of mikil örvun', x: 'Blóðþrýstingur getur hækkað of mikið. Fólk með hjartasjúkdóm er í mestri hættu.', b: 'GG 300' },
    { id: 'svefn', n: 'Svefnleysi', p: [0.05, 7.4, 0.6], tala: 'Algengt', h: 'Örvar heilann', x: 'Lyfið örvar miðtaugakerfið, þó minna en amfetamín.', b: 'GG 300; RD 206' },
    { id: 'thvag', n: 'Þvagteppa', p: [0, -0.45, 0.6], tala: 'Einkum karlar', h: 'Blöðruhálsinn herpist', x: 'Alfaviðtakar í blöðruhálsinum herpast. Karlar með stækkaðan blöðruhálskirtil geta átt erfitt með að pissa.', b: 'GG 300' },
    { id: 'mao', n: 'MAO-hemlar', p: [0.1, 7.25, 0.7], alv: true, tala: 'Ef tekið saman', h: 'Hættuleg blanda', x: 'MAO-hemlar auka birgðir noradrenalíns í taugaendum. Efedrín losar þær allar í einu og blóðþrýstingur rýkur upp.', b: 'RD 156, 214' },
  ],
  spurn: [
    { q: 'Hvernig hækkar efedrín blóðþrýsting?', o: ['Losar noradrenalín og örvar alfa- og betaviðtaka', 'Lokar kalsíumgöngum', 'Hamlar ACE', 'Eykur vatn í blóði'], x: 'Það verkar bæði beint og óbeint.', b: 'GG 300' },
    { q: 'Hvers vegna virkar efedrín sem tafla en adrenalín ekki?', o: ['Það er ekki brotið hratt niður eins og adrenalín', 'Það frásogast í munni', 'Það er stærra', 'Það fer framhjá lifrinni'], x: 'Efedrín hefur ekki katekólhóp.', b: 'GG 300' },
  ],
}
