import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#d0d0a0'

export const arsentrioxid: Lyfjagogn = {
  id: 'arsentrioxid', n: 'Arsentríoxíð', efni: 'Arsentríoxíð', flokkur: 'krabbi', lina: 'Bráðahvítblæði af gerðinni APL', litur: LYF,
  systur: [['Realgar-Indigo naturalis formulation'], '', ['rifapl']],
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Innrennsli', x: 'Arsen er þekkt eitur. Lyfið frásogast vel úr þörmum en er gefið í æð við krabbameini.', b: 'GG 1723', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það fer inn í frumur um sykurflutningsprótín.'), b: '367; GG 1723' },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Líkaminn festir metýlhópa á arsenið. Efnin sem myndast fara út með þvagi. Minna en 20 af hundraði fara óbreytt út.', b: 'GG 1723', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'mergur', n: 'Beinmergur', p: [0.85, -2.6, 0.5], hl: -90, lif: ['beinmergur'], m: 'Gallaða prótínið brotnar niður', an: { h: 'APL (acute promyelocytic leukaemia)', x: 'Tveir litningar hafa skipst á bútum. Þá myndast samrunaprótínið PML–RAR-α. Það hindrar að hvítu frumurnar þroskist, svo óþroskaðar frumur fylla merginn.', b: 'GG 1722' }, med: { h: 'Frumurnar þroskast eða deyja', x: 'Lyfið veldur því að samrunaprótínið brotnar niður. Það eykur líka hvarfgjörn súrefnisefni, sem APL-frumur þola illa. Frumurnar þroskast eða deyja.', b: 'GG 1723' } },
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.6], hl: -90, lif: ['hjarta'], m: '97 af 100 án áfalls eftir tvö ár', an: { h: 'Áður með frumudrepandi lyfjum', x: 'APL var meðhöndlað með tretínóíni (ATRA) og frumudrepandi lyfjum.', r: ['atoapl'] }, med: { h: 'Með tretínóíni í stað frumudrepandi lyfja', x: 'Í ítalskri og þýskri rannsókn fékk fólk með APL í lítilli eða meðalhættu arsentríoxíð og tretínóín, eða tretínóín og frumudrepandi lyf. Eftir tvö ár voru 97 af 100 án áfalls á arseni en 86 af 100 á hinu. Sýkingar voru færri.', r: ['atoapl'] } },
  ],
  auka: [
    { id: 'hjarta', n: 'QT-lenging', p: [0.25, 3.8, 0.6], alv: true, tala: 'Um 40 af 100', h: 'Hjartslátturinn breytist', x: 'Arsen lokar kalíumgöngum í hjartavöðva. Hjartað er lengur að ná sér eftir hvert slag. Sjaldan kemur hættuleg hjartsláttartruflun.', b: 'GG 1723' },
    { id: 'lungu', n: 'Lungu', p: [0.75, 3.9, 0.4], alv: true, tala: '10 af 100 eða færri', h: 'Þroskunarheilkenni', x: 'Margar hvítar frumur þroskast í einu og festast í smáæðum lungna. Það veldur mæði og vökva í kringum lungu og hjarta.', b: 'GG 1723' },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.75], tala: 'Algengara en með frumudrepandi lyfjum', h: 'Lifrarpróf hækka', x: 'Lifrarensím hækka í blóði. Blóðsykur getur líka hækkað.', b: 'GG 1723', r: ['atoapl'] },
  ],
  spurn: [
    { q: 'Hvað gerir arsentríoxíð við samrunaprótínið PML–RAR-α?', o: ['Veldur því að það brotnar niður', 'Eykur myndun þess', 'Breytir því í insúlín', 'Ekkert'], x: 'Þá geta frumurnar þroskast eða dáið.', b: 'GG 1723' },
    { q: 'Hvaða hjartaaukaverkun þarf að fylgjast með?', o: ['QT-lengingu', 'Hægum hjartslætti', 'Háum blóðþrýstingi', 'Hjartabilun'], x: 'Kalíumgöng lokast.', b: 'GG 1723' },
  ],
}
