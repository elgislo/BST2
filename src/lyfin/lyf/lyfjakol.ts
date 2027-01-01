import type { Lyfjagogn } from '../gerd'
import { munnur } from '../gogn'

const LYF = '#505050'

export const lyfjakol: Lyfjagogn = {
  id: 'lyfjakol', n: 'Lyfjakol', efni: 'Virk kol', serheiti: ['Carbomix'], flokkur: 'verkir', lina: 'Eitrun um munn', litur: LYF,
  ferd: [
    { ...munnur('Duft í vatni', 'Virk kol eru svart duft sem er hrært í vatn og drukkið. Þau eru gerð úr viði, kókoshnetum eða mó sem er hitaður svo innan í kolunum myndist völundarhús af örsmáum holum.'), b: 'Go 76' },
    { id: 'magi', n: 'Magi og þarmar', h: 'Eitrið festist á kolin', x: 'Eitrið sest á yfirborð kolanna með veikum efnatengjum. Eitt gramm af kolum hefur 800 til 1.200 fermetra yfirborð.', b: 'Go 76', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: ['magi', 'dausgorn'] },
    { id: 'ristill', n: 'Út með hægðum', h: 'Fer aldrei í blóðið', x: 'Kolin frásogast ekki. Þau fara út með hægðum og taka eitrið með sér.', b: 'Go 76', vegur: 'ristill', fra: 'virkt', til: 'ovirkt', lif: ['ristill'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'magi', n: 'Maginn', p: [0.35, 2.75, 0.85], hl: 90, lif: ['magi'], d: 8, m: 'Minna eitur í blóðið', an: { h: 'Eitrið frásogast', x: 'Lyf eða eitur sem er gleypt fer úr görninni út í blóðið.', b: 'Go 76' }, med: { h: 'Tíminn skiptir öllu', x: 'Í tilraunum á sjálfboðaliðum minnkaði magnið sem komst í blóðið um 88% ef kolin voru gefin strax, en um 38% eftir klukkustund. Sum efni bindast ekki, til dæmis alkóhól, sýrur, lútur, járn og litíum.', b: 'Go 76, 77' } },
    { id: 'tharmar', n: 'Þarmarnir', p: [0.6, 1.1, 0.9], hl: -90, lif: ['dausgorn', 'ristill'], m: 'Dregur eitur úr blóðinu', med: { h: 'Rýfur hringrásina', x: 'Sum efni fara úr blóðinu út í görnina og aftur inn. Endurteknir skammtar af kolum grípa þau á leiðinni og flýta fyrir að þau fari.', b: 'Go 77, 78' } },
  ],
  auka: [
    { id: 'svart', n: 'Svartar hægðir', p: [0.6, 1.1, 0.9], tala: 'Algengt', h: 'Kolin lita', x: 'Hægðir, tunga og slímhúð verða svört. Uppköst eru líka algeng.', b: 'Go 79' },
    { id: 'lungu', n: 'Kol í lungun', p: [-0.95, 3.9, 0.4], alv: true, tala: 'Sjaldgæft', h: 'Ef fólk kastar upp', x: 'Ef kolin fara niður í lungun getur það stíflað öndunarveginn og valdið alvarlegum lungnaskaða. Því þarf að meta öndunarveginn fyrst.', b: 'Go 79' },
  ],
  spurn: [
    { q: 'Hvernig draga virk kol úr eitrun?', o: ['Eitrið festist á yfirborð þeirra í görninni', 'Þau brjóta eitrið niður í lifrinni', 'Þau valda uppköstum', 'Þau hlutleysa eitrið í blóðinu'], x: 'Kolin fara svo út með hægðum.', b: 'Go 76' },
    { q: 'Hvaða efni bindast illa við kol?', o: ['Járn og litíum', 'Parasetamól', 'Aspirín', 'Þunglyndislyf'], x: 'Líka alkóhól, sýrur og lútur.', b: 'Go 76' },
  ],
}
