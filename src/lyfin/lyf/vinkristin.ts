import { KVID, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#a0e0b0'

export const vinkristin: Lyfjagogn = {
  id: 'vinkristin', n: 'Vínkristín', efni: 'Vínkristín', flokkur: 'krabbi', lina: 'Hvítblæði og eitilfrumukrabbamein', litur: LYF,
  systur: [['Vínblastín', 'Vínorelbín'], 'RD 726; GG 1706'],
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Aðeins í æð', x: 'Lyfið er gefið í æð. Það ertir mikið ef það lekur út í vefinn.', b: 'GG 1706', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það kemur úr plöntunni Catharanthus roseus.'), b: '367; GG 1705' },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin brýtur það niður', x: 'Ensím í lifrinni brjóta lyfið niður og það fer út með galli. Minna en 15 af hundraði fara óbreytt út með þvagi.', b: 'GG 1706', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'skipting', n: 'Frumuskipting', p: [0.15, 2.2, 0.5], hl: 100, lif: [], m: 'Fruman festist í miðri skiptingu', an: { h: 'Spóluþræðir draga litningana', x: 'Í frumuskiptingu raða túbúlín-einingar sér í örpíplur. Þær mynda spóluna sem dregur litningana sundur.', b: 'RD 726' }, med: { h: 'Spólan myndast ekki', x: 'Lyfið sest á túbúlín og hindrar að örpíplur myndist. Fruman stöðvast í miðri skiptingu og deyr.', b: 'RD 726; GG 1706' } },
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Bælir beinmerginn lítið', an: { h: 'Hvítblæði í börnum', x: 'Lyfið er notað við hvítblæði, eitilfrumukrabbameini og æxlum í börnum.', b: 'GG 1706' }, med: { h: 'Gott í samsetta meðferð', x: 'Með barksterum er lyfið fyrsta meðferð við hvítblæði í börnum. Það bælir beinmerginn lítið og fer því vel með öðrum lyfjum sem gera það.', b: 'GG 1706' } },
  ],
  auka: [
    { id: 'taugar', n: 'Taugaskemmd', p: LAERI, alv: true, tala: 'Helsta aukaverkunin', h: 'Dofi og máttleysi', x: 'Örpíplur flytja efni eftir löngum taugaþráðum. Þegar lyfið truflar þær kemur dofi, náladofi og máttleysi. Fullorðnir þola það verr en börn.', b: 'RD 726; GG 1706' },
    { id: 'haegdir', n: 'Hægðatregða', p: KVID, alv: true, tala: 'Algeng', h: 'Taugar þarmanna skaðast', x: 'Hægðatregðan getur valdið kviðverkjum og jafnvel stíflað þarmana.', b: 'GG 1706, 1707' },
    { id: 'har', n: 'Hárlos', p: [0, 7.9, 0], tala: 'Um 20 af 100', h: 'Gengur alltaf til baka', x: 'Hárið vex aftur, oft án þess að hætta þurfi meðferð.', b: 'GG 1707' },
  ],
  spurn: [
    { q: 'Hvernig stöðvar vínkristín frumuskiptingu?', o: ['Hindrar myndun örpíplna', 'Brýtur DNA', 'Hemur fólatsmíði', 'Lokar kalsíumgöngum'], x: 'Spólan myndast ekki.', b: 'RD 726' },
    { q: 'Hvers vegna veldur vínkristín taugaskemmd?', o: ['Taugaþræðir nota örpíplur til flutninga', 'Það drepur taugafrumur strax', 'Það veldur B12-skorti', 'Það stíflar æðar til tauga'], x: 'Flutningur eftir taugaþráðum truflast.', b: 'RD 726' },
  ],
}
