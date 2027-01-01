import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#a8d8f0'

export const saltvatn: Lyfjagogn = {
  id: 'saltvatn', n: 'Saltvatn', efni: 'Natríumklóríð 0,9%', flokkur: 'hjarta', lina: 'Vökvatap', litur: LYF,
  systur: [['Ringer-laktat (natríumlaktat)', 'Vatn til inndælingar'], 'Go 567; Gu 292'],
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Dreypi í æð', x: 'Í hverjum lítra eru 9 grömm af matarsalti. Vökvinn hefur sama styrk uppleystra efna og blóðið, um 300 mOsm/L.', b: 'Gu 291, 292', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'vefir', n: 'Utan frumna', h: 'Helst utan frumnanna', x: 'Frumuhimnan hleypir natríum og klóríði nær ekki inn. Vökvinn helst því í blóði og vefjavökva.', b: 'Gu 293', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Nýrun', h: 'Umframmagn fer með þvagi', x: 'Nýrun skila út því vatni sem líkaminn þarf ekki.', b: 'Gu 294', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóðrásin', p: HJ, hl: 90, lif: ['hjarta'], d: 8, m: 'Meira blóð í æðunum', an: { h: 'Of lítill vökvi', x: 'Við uppköst og niðurgang tapast salt og vatn, og vökvinn utan frumna minnkar.', b: 'Gu 295' }, med: { h: 'Fyllir upp utan frumna', x: 'Vökvinn breytir ekki styrknum og frumurnar hvorki bólgna né skreppa saman. Hann eykur aðeins vökvann utan frumna.', b: 'Gu 292, 293' } },
    { id: 'frumur', n: 'Frumurnar', p: [0.6, 1.1, 0.9], hl: 90, lif: [], m: 'Frumurnar halda stærð sinni', an: { h: 'Rangur styrkur skaðar', x: 'Of þunnur vökvi lætur frumur draga í sig vatn og bólgna. Of sterkur vökvi dregur vatn úr þeim.', b: 'Gu 292, 293' }, med: { h: 'Sami styrkur', x: 'Þess vegna má gefa mikið af saltvatni án þess að raska jafnvæginu milli frumna og vökvans utan þeirra.', b: 'Gu 292' } },
    { id: 'samanb', n: 'Saltvatn eða blandaður vökvi', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], m: 'Svipuð útkoma', med: { h: 'Rannsóknum ber ekki saman', x: 'Í bandarískri rannsókn á gjörgæslu fengu aðeins færri nýrnaskaða eða dóu með blönduðum vökva en saltvatni. Í nýrri rannsókn með tvíblindun, 5.037 manns, var enginn munur á dauða eða nýrnaskaða.', r: ['smart', 'plus'] } },
  ],
  auka: [
    { id: 'of', n: 'Of mikill vökvi', p: [0.35, 5.3, 0.6], alv: true, tala: 'Kemur fyrir', h: 'Bjúgur', x: 'Allt saltvatnið bætist við vökvann utan frumna. Of mikið salt getur hækkað natríum í blóðinu og of mikill vökvi safnast.', b: 'Gu 293, 296' },
  ],
  spurn: [
    { q: 'Af hverju bólgna frumur ekki þegar saltvatn er gefið?', o: ['Styrkurinn er sá sami og í blóðinu', 'Saltið fer inn í frumurnar', 'Vatnið fer beint í nýrun', 'Frumurnar eru vatnsheldar'], x: 'Slíkur vökvi kallast jafnþrýstinn.', b: 'Gu 292' },
    { q: 'Hvar helst saltvatnið?', o: ['Utan frumnanna, í blóði og vefjavökva', 'Inni í frumunum', 'Í beinunum', 'Í lifrinni'], x: 'Frumuhimnan hleypir natríum nær ekki inn.', b: 'Gu 293' },
  ],
}
