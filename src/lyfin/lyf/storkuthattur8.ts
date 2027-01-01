import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ff9090'

export const storkuthattur8: Lyfjagogn = {
  id: 'storkuthattur8', n: 'Storkuþáttur VIII', efni: 'Storkuþáttur VIII', flokkur: 'hjarta', lina: 'Dreyrasýki A', litur: LYF,
  systur: [['Storkuþáttur IX', 'Coagulation factor IX complex'], 'Ro 455', ['pcccoch']],
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Innrennsli', x: 'Storkuþátturinn er prótín og er gefinn í æð. Hann var áður unninn úr blóðvökva manna en er nú oft smíðaður með erfðatækni.', b: 'Ro 455; Gu 458', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Í blóðinu tekur hann sæti þáttarins sem vantar.'), b: '367; Gu 458' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Storkukeðjan', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Storkan heldur áfram', an: { h: 'Dreyrasýki A', x: 'Galli í geni á X-litningi veldur því að of lítið er af virkum þætti VIII. Því fá nær eingöngu karlar sjúkdóminn.', b: 'Gu 458; Ro 455' }, med: { h: 'Þátturinn bættur upp', x: 'Gefinn þáttur VIII tekur þátt í innri leið storkunnar eins og eiginn þáttur. Við alvarlega blæðingu er þetta nær eina meðferðin sem dugar vel.', b: 'Gu 458' } },
    { id: 'lidir', n: 'Liðir', p: [0.85, -2.6, 0.5], hl: -90, lif: [], m: 'Blæðingin stöðvast', an: { h: 'Blæðingar í liði og vöðva', x: 'Blæðingar koma oft í liði sem bera álag. Endurteknar blæðingar afmynda liðina.', b: 'Ro 455' }, med: { h: 'Storka myndast', x: 'Með þætti VIII myndast storka og blæðingin hættir.', b: 'Gu 458; Ro 455' } },
  ],
  auka: [
    { id: 'motefni', n: 'Mótefni', p: [0.25, 3.8, 0.6], alv: true, tala: 'Um 15 af 100 með alvarlega dreyrasýki', h: 'Þátturinn hættir að virka', x: 'Ónæmiskerfið hefur aldrei séð virkan þátt VIII og telur hann framandi. Það myndar mótefni sem gera hann óvirkan.', b: 'Ro 455' },
    { id: 'veirur', n: 'Smit áður fyrr', p: [0.15, 2.2, 0.5], tala: 'Fyrir 1985', h: 'HIV úr blóðvökva', x: 'Fyrir 1985 smituðust þúsundir af HIV úr þætti VIII unnum úr blóði. Erfðatækni og hreinsun hafa nú eytt þeirri hættu.', b: 'Ro 455' },
  ],
  spurn: [
    { q: 'Hvers vegna fá nær eingöngu karlar dreyrasýki A?', o: ['Genið er á X-litningi', 'Genið er á Y-litningi', 'Testósterón hindrar storku', 'Konur hafa meira af þætti VIII í lifur'], x: 'Konur hafa tvo X-litninga.', b: 'Gu 458' },
    { q: 'Hvað gerist hjá um 15 af 100 með alvarlega dreyrasýki A sem fá þátt VIII?', o: ['Þeir mynda mótefni gegn honum', 'Þeir fá blóðsega', 'Þeir fá ofnæmi fyrir fiski', 'Lifrin hættir að mynda hann'], x: 'Ónæmiskerfið telur hann framandi.', b: 'Ro 455' },
  ],
}
