import type { Lyfjagogn } from '../gerd'

export const johexol: Lyfjagogn = {
  id: 'johexol', n: 'Íóhexól', efni: 'Íóhexól (skuggaefni með joði)', flokkur: 'hjarta', lina: 'Skuggaefni fyrir röntgen- og sneiðmyndir', litur: '#d0d8f0',
  systur: [['Amidotrizoate', 'Meglumine iotroxate'], '', ['katayama', 'iotrox']],
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Sprautað í æð', x: 'Skuggaefninu er sprautað í æð rétt áður en röntgen- eða sneiðmynd er tekin.', r: ['johkorea'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'hjarta', n: 'Hjartað', h: 'Dreifist um líkamann', x: 'Hjartað dælir skuggaefninu út í æðar og líffæri.', b: '367', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'vefir', n: 'Vefirnir', h: 'Sést á myndinni', x: 'Joð gleypir röntgengeisla vel, því atómnúmer þess er hátt (53). Þar sem skuggaefnið er verður myndin björt, svo æðar og líffæri sjást skýrt.', r: ['johatt'], vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'aedar', n: 'Æðar og líffæri', p: [0.25, 3.8, 0.6], hl: 90, d: 9, m: 'Æðarnar sjást á mynd', med: { h: 'Skýrari mynd', x: 'Joðið í skuggaefninu stöðvar röntgengeisla, svo æðar og líffæri með skuggaefni skera sig úr á myndinni.', r: ['johatt'] }, lif: ['hjarta'] },
    { id: 'nyru', n: 'Nýrun', p: [0.55, 2.35, 0.1], hl: -70, m: 'Lítil hætta fyrir nýrun', an: { h: 'Ótti við nýrnaskaða', x: 'Lengi var talið að skuggaefni skemmdu oft nýrun. Sú trú byggðist á rannsóknum án samanburðarhóps.', r: ['cinrev'] }, med: { h: 'Engin tengsl fundust', x: 'Nýrri rannsóknir með samanburðarhópi finna engin tengsl milli skuggaefnis í æð og skilunar, versnandi nýrnasjúkdóms eða dauða.', r: ['cinrev'] }, lif: ['nyru'] },
  ],
  auka: [
    { id: 'vidbrogd', n: 'Viðbrögð', p: [0.05, 7.4, 0.6], tala: '8 af 1000', h: 'Viðbrögð við skuggaefni', x: 'Í 2,6 milljónum sneiðmynda í Kóreu fengu 0,82% viðbrögð við skuggaefninu. Flest voru væg. Alvarleg viðbrögð urðu hjá 13 af 100.000.', r: ['johkorea'] },
    { id: 'eldri', n: 'Eldri skuggaefni', p: [0.25, 3.8, 0.6], alv: true, tala: '127 af 1000', h: 'Fleiri viðbrögð með eldri efnum', x: 'Í japanskri rannsókn á 337.647 manns fengu 12,7% viðbrögð við eldri skuggaefnum sem klofna í jónir, en 3,1% við nýrri efnum sem gera það ekki. Alvarleg viðbrögð urðu hjá 0,22% á móti 0,04%.', r: ['katayama'] },
  ],
  spurn: [
    { q: 'Af hverju sést joð á röntgenmynd?', o: ['Það gleypir röntgengeisla vel', 'Það lýsir í myrkri', 'Það er segulmagnað', 'Það er heitt'], x: 'Atómnúmer joðs er hátt, 53.', r: ['johatt'] },
    { q: 'Hvað sýna nýrri rannsóknir um skuggaefni og nýru?', o: ['Engin tengsl við skilun eða dauða', 'Nýrnabilun er algeng', 'Skuggaefni læknar nýrun', 'Það hefur ekki verið rannsakað'], x: 'Eldri rannsóknir höfðu engan samanburðarhóp.', r: ['cinrev'] },
  ],
}
