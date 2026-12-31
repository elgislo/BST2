import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffa0e0'

export const blinatumomab: Lyfjagogn = {
  id: 'blinatumomab', n: 'Blínatúmómab', efni: 'Blínatúmómab', flokkur: 'krabbi', lina: 'Bráðahvítblæði í B-eitilfrumum', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Innrennsli', x: 'Lyfið er mótefnasmíð úr prótíni og er gefið í æð.', r: ['blintow'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það finnur T-frumur og hvítblæðisfrumur í blóði og merg.'), b: '367', r: ['blintow'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'tfrumur', n: 'T-frumur', p: [0.15, 2.2, 0.5], hl: 100, lif: [], m: 'T-fruman tengd við hvítblæðisfrumu', an: { h: 'T-frumur þekkja ekki krabbameinið', x: 'T-drápsfrumur ráðast á frumur sem þær þekkja sem framandi. Hvítblæðisfrumurnar sleppa oft.', r: ['blintow'] }, med: { h: 'Tveir armar', x: 'Annar armur lyfsins grípur CD3 á T-frumu. Hinn grípur CD19 á hvítblæðisfrumu. T-fruman er þá dregin að og drepur hvítblæðisfrumuna.', r: ['blintow'] } },
    { id: 'mergur', n: 'Beinmergur', p: [0.85, -2.6, 0.5], hl: -90, lif: ['beinmergur'], m: '34 á móti 16 af 100 í sjúkdómshléi', an: { h: 'Hvítblæði sem kemur aftur', x: 'Í rannsókninni voru fullorðnir sem höfðu fengið mikla meðferð en hvítblæðið hafði komið aftur eða ekki svarað.', r: ['blintow'] }, med: { h: '405 fullorðnir', x: 'Þeir fengu blínatúmómab eða frumudrepandi lyf. Helmingur var á lífi eftir 7,7 mánuði á blínatúmómabi en 4,0 mánuði á hinu. Fleiri fóru í fullt sjúkdómshlé.', r: ['blintow'] } },
  ],
  auka: [
    { id: 'taugar', n: 'Taugaeinkenni', p: [0.05, 7.4, 0.6], alv: true, tala: 'Um helmingur fullorðinna', h: 'Áhrif á heilann', x: 'Í rannsóknum á fullorðnum fékk um helmingur einhver taugaeinkenni, svo sem rugl, skjálfta eða krampa. Færri fengu alvarleg einkenni.', r: ['blintaug'] },
  ],
  spurn: [
    { q: 'Hvaða tvær sameindir tengir blínatúmómab saman?', o: ['CD3 á T-frumu og CD19 á hvítblæðisfrumu', 'CD20 og CD4', 'HER2 og EGFR', 'PD-1 og PD-L1'], x: 'T-fruman er dregin að krabbameinsfrumunni.', r: ['blintow'] },
  ],
}
