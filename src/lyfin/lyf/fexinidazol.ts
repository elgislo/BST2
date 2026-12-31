import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffa98a'

export const fexinidazol: Lyfjagogn = {
  id: 'fexinidazol', n: 'Fexínídazól', efni: 'Fexínídazól', flokkur: 'syking', lina: 'Svefnsýki', litur: LYF,
  ferd: [
    { ...munnur('Töflur', 'Fyrsta lyfið við svefnsýki á seinna stigi sem er eingöngu tekið inn.'), b: '462', r: ['fexitri'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer inn úr þörmunum', x: 'Lyfið er tekið inn og frásogast úr þörmunum.', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA, r: ['fexitri'] },
    { ...hjarta(), b: '367' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: '91 af 100 læknuðust', an: { h: 'Meðferð á sjúkrahúsi', x: 'Áður þurfti innrennsli í æð á sjúkrahúsi. Fólkið býr oft fjarri slíkri þjónustu.', r: ['fexitri'] }, med: { h: 'Töflur í stað innrennslis', x: 'Í Kongó og Mið-Afríkulýðveldinu fengu 394 manns fexínídazól eða nifúrtímox með eflornitíni. Eftir 18 mánuði var meðferðin góð hjá 91 af 100 á fexínídazóli og 98 af 100 á hinu.', r: ['fexitri'] } },
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Sníkjudýrið virkjar lyfið', an: { h: 'Trypanosoma brucei gambiense', x: 'Sníkjudýrið berst með tsetse-flugu, fyrst í blóð og eitla, síðar í heilann.', b: 'GG 1421' }, med: { h: 'Nítró-hópur virkjast', x: 'Lyfið er nítróímídazól, eins og metrónídazól og benznídazól. Í skyldum lyfjum breyta ensím sníkjudýrsins nítró-hópnum í hvarfgjörn efni sem skemma frumuna.', b: 'GG 1432', r: ['fexitri'] } },
  ],
  auka: [
    { id: 'samanb', n: 'Aðeins verra en hitt', p: [0.25, 3.8, 0.6], tala: '91 á móti 98 af 100', hopur: '394 manns með svefnsýki á seinna stigi', rh: ['fexitri'], h: 'Munurinn var innan marka', x: 'Rannsakendur töldu fexínídazól ekki marktækt verra en eldri meðferðina.', r: ['fexitri'] },
  ],
  spurn: [
    { q: 'Hver er helsti kostur fexínídazóls?', o: ['Það er tekið inn', 'Það læknar fleiri en önnur lyf', 'Það er bóluefni', 'Það verkar á allar tegundir sníkjudýra'], x: 'Ekki þarf innrennsli á sjúkrahúsi.', r: ['fexitri'] },
  ],
}
