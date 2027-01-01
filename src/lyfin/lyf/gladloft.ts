import type { Lyfjagogn } from '../gerd'
import { HJ } from '../gogn'

const LYF = '#d8f0ff'

export const gladloft: Lyfjagogn = {
  id: 'gladloft', n: 'Glaðloft', efni: 'Glaðloft (N₂O)', serheiti: ['Entonox'], flokkur: 'heili', lina: 'Verkjastilling og svæfing', litur: LYF,
  ferd: [
    { id: 'loft', n: 'Öndunarvegur', h: 'Andað að sér', x: 'Glaðloft er lit- og lyktarlaust gas. Það er andað að sér með súrefni úr grímu.', b: 'GG 546', vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['barki', 'lungu'] },
    { id: 'lungu', n: 'Lungu', h: 'Blóðið mettast strax', x: 'Gasið leysist mjög illa í blóði og vefjum. Því jafnast magnið í blóðinu fljótt við magnið í loftinu.', b: 'GG 546; RD 538', vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'heili', n: 'Heili', h: 'Verkir dofna', x: 'Áhrifin koma fljótt og hverfa fljótt þegar gjöfinni er hætt.', b: 'GG 546, 547', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'ut', n: 'Út aftur', h: 'Andað frá sér óbreyttu', x: 'Líkaminn brýtur gasið ekki niður. Nær allt fer óbreytt út um lungun.', b: 'GG 546', vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['lungu', 'barki'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 80, lif: ['heili'], d: 8, m: 'Verkjastilling', an: { h: 'Verkjaboð berast upp', x: 'Sársauki berst frá líkamanum upp í heila.', b: 'GG 547' }, med: { h: 'Hemlar á verkjaboðin', x: 'Gasið hamlar NMDA-viðtökum og virkjar taugar í heilastofni sem draga úr verkjaboðum. Jafnvel lítið magn í loftinu stillir verki. Mikið magn slævir.', b: 'GG 547' } },
    { id: 'svaef', n: 'Svæfing', p: [0.1, 7.25, 0.7], hl: -80, lif: ['heili'], m: 'Veikt svæfingarlyf', med: { h: 'Notað með öðrum lyfjum', x: 'Gasið eitt nær ekki nógu djúpri svæfingu fyrir aðgerð nema undir auknum þrýstingi. Ekki má hafa meira en 80% af því í loftinu, því þá kemst ekki nóg súrefni með. Það minnkar hins vegar mikið hve mikið þarf af öðrum svæfingarlyfjum. Það er oft notað hjá tannlæknum.', b: 'GG 547' } },
  ],
  auka: [
    { id: 'surefni', n: 'Súrefnisskortur', p: [-0.95, 3.9, 0.4], alv: true, tala: 'Þegar gjöf lýkur', h: 'Gasið streymir út í lungun', x: 'Þegar gjöfinni er hætt streymir gasið úr blóðinu út í lungun og þynnir súrefnið þar. Því er gefið hreint súrefni á eftir.', b: 'GG 546' },
    { id: 'holrymi', n: 'Loftrými stækka', p: [0.6, 1.1, 0.9], alv: true, tala: 'Ef loft er innilokað', h: 'Gasið fer inn hraðar en nitur út', x: 'Glaðloft fer inn í lokuð loftrými hraðar en nitur kemst út. Loftbrjóst, loft í miðeyra, stíflaðar garnir og loftbólur í auga eða æðum geta stækkað.', b: 'GG 547' },
    { id: 'b12', n: 'B12-vítamín', p: [0.15, 2.2, 0.5], tala: 'Við langa notkun', h: 'Gasið eyðileggur B12', x: 'Gasið oxar B12-vítamín svo ensím sem þarf það hættir að virka. Það getur valdið blóðleysi og taugaskaða, einkum hjá fólki sem skortir B12 fyrir.', b: 'GG 546, 547' },
  ],
  spurn: [
    { q: 'Hvers vegna koma áhrif glaðlofts og fara svo hratt?', o: ['Það leysist illa í blóði', 'Það leysist vel í fitu', 'Lifrin brýtur það hratt niður', 'Nýrun skila því'], x: 'Blóðið mettast fljótt.', b: 'GG 546' },
    { q: 'Hvers vegna er gefið hreint súrefni eftir glaðloft?', o: ['Gasið streymir út í lungun og þynnir súrefnið', 'Til að brjóta gasið niður', 'Til að vekja fólk', 'Til að lækka blóðþrýsting'], x: 'Annars getur orðið súrefnisskortur.', b: 'GG 546' },
    { q: 'Hvaða vítamín skemmir glaðloft?', o: ['B12', 'C', 'D', 'K'], x: 'Langvarandi notkun getur valdið blóðleysi og taugaskaða.', b: 'GG 547' },
  ],
}
