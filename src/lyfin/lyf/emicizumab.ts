import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffd0f0'

export const emicizumab: Lyfjagogn = {
  id: 'emicizumab', n: 'Emísísúmab', efni: 'Emísísúmab', flokkur: 'hjarta', lina: 'Dreyrasýki A', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Undir húð', h: 'Sprauta undir húð', x: 'Lyfið er mótefni og er sprautað undir húð.', r: ['emihav1', 'emihav3'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það fer með blóðinu um líkamann.'), b: '367', r: ['emihav3'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Storkukeðjan', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Brú í stað storkuþáttar VIII', an: { h: 'Þáttur VIII vantar', x: 'Í dreyrasýki A vantar storkuþátt VIII. Hann á að tengja saman virkan þátt IX og þátt X svo storkan haldi áfram.', b: 'Gu 458; Ro 455', r: ['emihav1'] }, med: { h: 'Mótefni með tvo arma', x: 'Annar armurinn grípur virkan þátt IX og hinn þátt X. Þeir komast saman og storkan heldur áfram, þótt þátt VIII vanti.', r: ['emihav1', 'emihav3'] } },
    { id: 'lidir', n: 'Liðir', p: [0.85, -2.6, 0.5], hl: -90, lif: [], m: '96 af 100 færri blæðingar', an: { h: 'Blæðingar í liði', x: 'Endurteknar blæðingar í liði skemma þá smám saman.', b: 'Ro 455' }, med: { h: '152 án mótefna gegn þætti VIII', x: 'Þeir sem fengu lyfið reglulega fengu 96 til 97 af hundraði færri blæðingar en þeir sem fengu ekkert fyrirbyggjandi. Yfir helmingur fékk enga blæðingu sem þurfti að meðhöndla.', r: ['emihav3'] } },
    { id: 'motefni', n: 'Mótefni gegn þætti VIII', p: [0.25, 3.8, 0.6], hl: -90, lif: [], m: '87 af 100 færri blæðingar', an: { h: 'Þáttur VIII hættir að virka', x: 'Um 15 af 100 með alvarlega dreyrasýki mynda mótefni gegn þætti VIII sem gefinn er. Þá virkar hann ekki.', b: 'Ro 455' }, med: { h: 'Virkar þrátt fyrir mótefnin', x: 'Hjá 109 körlum með mótefni gegn þætti VIII fækkaði blæðingum um 87 af hundraði borið saman við enga fyrirbyggjandi meðferð.', r: ['emihav1'] } },
  ],
  auka: [
    { id: 'stungustadur', n: 'Stungustaður', p: [2.1, 0.2, 0.5], kort: 'hud', tala: '15 af 100', h: 'Viðbrögð í húð', x: 'Algengasta aukaverkunin var roði eða óþægindi þar sem sprautað var.', r: ['emihav1'] },
    { id: 'tappi', n: 'Blóðsegi', p: [0.1, 4.05, 0.85], alv: true, tala: '4 manns', h: 'Með öðru storkulyfi', x: 'Tveir fengu blóðsega og tveir blóðsega í smáæðum (thrombotic microangiopathy). Allir höfðu líka fengið mikið af öðru storkulyfi við blæðingu.', r: ['emihav1'] },
  ],
  spurn: [
    { q: 'Hvaða tvo storkuþætti tengir emísísúmab saman?', o: ['Virkan þátt IX og þátt X', 'Þátt VII og vefjaþátt', 'Trombín og fíbrínógen', 'Þátt V og þátt II'], x: 'Það gegnir hlutverki þáttar VIII.', r: ['emihav1'] },
  ],
}
