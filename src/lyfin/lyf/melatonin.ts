import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

export const melatonin: Lyfjagogn = {
  id: 'melatonin', n: 'Melatónín', efni: 'Melatónín', serheiti: ['Circadin'], flokkur: 'heili', lina: 'Svefn', litur: '#b8a8ff',
  ferd: [
    { ...munnur('Tafla sem er kyngt', 'Melatónín er hormón sem heilaköngullinn býr til úr serótóníni. Taflan inniheldur sama efni.'), b: 'GG 335; RD 509' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast hratt', x: 'Mest er af því í blóðinu eftir um 50 mínútur.', r: ['melkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin tekur mest strax', x: 'Aðeins um 15% af lyfinu komast fram hjá lifrinni út í blóðið. Kaffi, reykingar og getnaðarvarnarpillur breyta því hve mikið verður eftir.', r: ['melkin'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Sest á líkamsklukkuna', x: 'Viðtakarnir MT1 og MT2 eru mest í heila og sjónhimnu, meðal annars í líkamsklukkunni í undirstúkunni.', b: 'GG 469; RD 509', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Hverfur hratt', x: 'Magnið helmingast á um 45 mínútum.', r: ['melkin'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónið kveikir á MT1', x: 'Melatónín sest í vasa MT1-viðtakans. Viðtakinn virkjar Gi-prótein sem dregur úr cAMP inni í frumunni. Taugafrumurnar í líkamsklukkunni skjóta þá hægar og svefninn kemur fyrr.', b: 'GG 469; RD 509', r: ['melbygg'], an: ['Myrkrið kallar á melatónín', 'Á nóttunni losar heilaköngullinn mikið melatónín, á daginn lítið. Ljós í augun sendir boð til líkamsklukkunnar sem stýrir þessu.', 'RD 509, 511'], smatt: [['Raunveruleg bygging MT1-viðtaka úr mönnum með G-próteini, skorin í tvennt. Í vasanum er 2-joðmelatónín, melatónín með einu joðatómi.', ['melbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'melatonin', teg: 'orvi', deyfir: true, skali: 0.72, y: 1.5, himna: 1.5, litir: ['#8f7fc0', '#43357a', '#d2c8ee'], n: ['MT1-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Melatónín', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'svefn', n: 'Svefn', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Fólk sofnar ögn fyrr', an: { h: 'Svefnleysi', x: 'Erfitt er að sofna eða halda svefni. Fyrst er leitað að orsökinni.', b: 'RD 578' }, med: { h: 'Um 7 mínútum fyrr', x: 'Í 19 rannsóknum á 1.683 manns sofnaði fólk á melatóníni um 7 mínútum fyrr og svaf um 8 mínútum lengur en á lyfleysu. Áhrifin dvínuðu ekki með tímanum.', r: ['melmeta'] } },
    { id: 'klukka', n: 'Líkamsklukkan', p: [-0.35, 7.3, 0.6], hl: -90, lif: ['heili'], m: 'Getur fært líkamsklukkuna', med: { h: 'MT2 færir taktinn', x: 'MT1 flýtir fyrir svefni en MT2 færir dægursveifluna til. Lyfið hefur verið reynt við flugþreytu og vaktavinnu, en rannsóknir hafa ekki verið sannfærandi.', b: 'GG 469; RD 509' } },
  ],
  auka: [
    { id: 'fa', n: 'Fáar aukaverkanir', p: HOFUD, tala: 'Fátt', h: 'Mildara en önnur svefnlyf', x: 'Melatónín hefur færri aukaverkanir en önnur lyf við svefnleysi.', r: ['melmeta'] },
  ],
  spurn: [
    { q: 'Hvaðan kemur melatónín í líkamanum?', o: ['Úr heilakönglinum', 'Úr nýrnahettunum', 'Úr lifrinni', 'Úr skjaldkirtlinum'], x: 'Heilaköngullinn býr það til úr serótóníni, mest á nóttunni.', b: 'RD 509' },
    { q: 'Hvers vegna nýtist lítið af melatónín-töflu?', o: ['Lifrin brýtur mest niður strax', 'Það frásogast ekki', 'Nýrun skila því strax', 'Maginn eyðir því'], x: 'Aðeins um 15% komast út í blóðið.', r: ['melkin'] },
    { q: 'Hve miklu fyrr sofnar fólk á melatóníni?', o: ['Um 7 mínútum', 'Um klukkutíma', 'Um 2 tímum', 'Ekkert'], x: 'Áhrifin eru lítil en haldast.', r: ['melmeta'] },
  ],
}
