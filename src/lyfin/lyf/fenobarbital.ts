import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { munnur, SMA, THVAG } from '../gogn'

const LYF = '#d0a0ff'

export const fenobarbital: Lyfjagogn = {
  id: 'fenobarbital', n: 'Fenóbarbítal', efni: 'Fenóbarbítal', flokkur: 'heili', lina: 'Flogaveiki', litur: LYF,
  systur: [['Prímidón'], 'RD 588'],
  ferd: [
    { ...munnur('Töflur eða í æð', 'Fenóbarbítal var fyrsta lífræna lyfið sem dugði gegn flogum. Það er ódýrt og enn mikið notað.'), b: '462; GG 593' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast allt en hægt', x: 'Allt lyfið frásogast, en mest er í blóði nokkrum tímum eftir töflu.', b: 'GG 594', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { id: 'heili', n: 'Heili', h: 'Kemst inn í heilann', x: 'Um helmingur er bundinn prótínum, bæði í blóði og í heilavef.', b: 'GG 594', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Hraðar niðurbroti annarra lyfja', x: 'CYP2C9 brýtur mest af lyfinu niður. Lyfið örvar líka ensím í lifrinni, svo önnur lyf brotna hraðar niður, til dæmis getnaðarvarnarpillan.', b: 'GG 594', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Nýru', h: 'Fjórðungur óbreyttur', x: 'Allt að fjórðungur fer óbreyttur út með þvagi.', b: 'GG 594', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'flog', n: 'Flog', p: HOFUD, hl: 90, lif: ['heili'], m: 'GABA hamlar lengur', an: { h: 'Rafboð breiðast út', x: 'Í flogi kveikja taugafrumur hver í annarri og boðin breiðast um heilann. GABA er helsta hamlandi boðefnið.', b: 'GG 593' }, med: { h: 'Göngin opin lengur', x: 'Lyfið sest á GABA-A-viðtakann. Klóríðgöngin haldast lengur opin í hvert sinn sem GABA sest á hann. Taugafrumurnar verða tregari til að kveikja. Hjá nýburum með flog voru 80% floglaus í sólarhring eftir fenóbarbítal en 28% eftir levetírasetam. Aukaverkanir voru þó algengari eftir fenóbarbítal.', b: 'GG 593, 594; RD 588', r: ['fenonyb'] } },
    { id: 'gerd', n: 'Tegundir floga', p: [0.05, 7.4, 0.6], hl: -90, lif: ['heili'], m: 'Krampaflog og staðflog', an: { h: 'Margar gerðir floga', x: 'Flog eru af ólíkum gerðum og lyfin duga misvel á þær.', b: 'GG 594' }, med: { h: 'Ekki á störuflog', x: 'Lyfið dugar á krampaflog og staðflog en ekki á störuflog. Það dregur úr flogum í skömmtum sem svæfa ekki.', b: 'GG 593, 594' } },
  ],
  auka: [
    { id: 'syfja', n: 'Syfja', p: HOFUD, tala: 'Allir í byrjun', h: 'Þol myndast', x: 'Allir finna fyrir syfju í byrjun, en líkaminn venst henni. Börn geta orðið óróleg og ofvirk og aldraðir ringlaðir.', b: 'GG 594' },
    { id: 'hud', n: 'Útbrot', p: [2.1, 0.2, 0.5], kort: 'hud', tala: '1 til 2 af 100', h: 'Ofnæmi', x: 'Útbrot koma hjá fáum. Mjög sjaldan flagnar húðin.', b: 'GG 594' },
    { id: 'fostur', n: 'Nýburar', p: [-0.1, -0.1, 0.25], alv: true, tala: 'Ef móðir tók lyfið', h: 'Blæðingar hjá nýburum', x: 'Nýburar mæðra sem tóku lyfið á meðgöngu geta haft of lítið af storkuþáttum og blætt. K-vítamín hjálpar.', b: 'GG 594' },
    { id: 'bein', n: 'Bein og blóð', p: [0.85, -2.6, 0.5], tala: 'Við langa notkun', h: 'Beinmeyra og blóðleysi', x: 'Löng notkun getur valdið beinmeyru, sem lagast með D-vítamíni, og blóðleysi, sem lagast með fólati.', b: 'GG 594' },
  ],
  spurn: [
    { q: 'Hvernig eykur fenóbarbítal hömlun í heilanum?', o: ['Klóríðgöng GABA-A-viðtakans haldast lengur opin', 'Það lokar natríumgöngum', 'Það hindrar glútamat', 'Það lokar T-gerð kalsíumganga'], x: 'GABA hamlar lengur.', b: 'GG 594' },
    { q: 'Hvers vegna getur fenóbarbítal dregið úr verkun getnaðarvarnarpillu?', o: ['Það örvar CYP3A4 í lifur', 'Það hindrar frásog', 'Það bindur hormónin', 'Það eykur útskilnað í nýrum'], x: 'Hormónin brotna hraðar niður.', b: 'GG 594' },
  ],
}
