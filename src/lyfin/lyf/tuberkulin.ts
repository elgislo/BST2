import type { Lyfjagogn } from '../gerd'

export const tuberkulin: Lyfjagogn = {
  id: 'tuberkulin', n: 'Túberkúlín', efni: 'Túberkúlín (PPD)', flokkur: 'syking', lina: 'Próf fyrir berklasmiti', litur: '#e0c0d0', stadbundid: 'Lyfið verkar í húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað í húðina', x: 'Túberkúlín er blanda af peptíðum og kolvetnum úr berklabakteríunni. Litlu magni er sprautað inn í húðina.', b: 'Ja 630, 631', vegur: 'hud', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'T-frumur', h: 'T-frumur þekkja það', x: 'Ef fólk hefur smitast af berklum eða fengið BCG-bóluefni koma T-frumur á staðinn. Þær losa boðefni sem víkka æðar og leka vökva og frumum út. Þá bólgnar húðin á 24–72 tímum.', b: 'Ja 631', vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húðin á handleggnum', p: [2.1, 0.2, 0.5], hl: 90, sv: 'blettur', d: 9, m: 'Bólga ef fólk hefur smitast', an: { h: 'Dulið smit', x: 'Fólk getur borið berklabakteríur án þess að veikjast. Prófið á að sýna hvort það hefur smitast.', b: 'Ja 630' }, med: { h: 'Seinkað ofnæmi', x: 'Húðin þrútnar og roðnar eftir 24–48 tíma. Þetta er dæmigert seinkað ofnæmi sem T-frumur valda.', b: 'Ja 631' }, lif: [] },
  ],
  auka: [
    { id: 'bcg', n: 'BCG-bólusetning', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Hjá bólusettum', h: 'Rangt jákvætt', x: 'Prófið er sértækt hjá fólki sem hefur ekki fengið BCG-bóluefni, en síður og misjafnlega hjá bólusettum. Blóðpróf sem mæla interferón-gamma verða ekki fyrir áhrifum af BCG.', b: 'Ja 631', r: ['igrapai'] },
  ],
  spurn: [
    { q: 'Hvaða frumur valda bólgunni í túberkúlínprófi?', o: ['T-frumur', 'Mastfrumur', 'Rauðkorn', 'Blóðflögur'], x: 'Þetta er seinkað ofnæmi.', b: 'Ja 631' },
    { q: 'Af hverju getur prófið verið jákvætt án smits?', o: ['Vegna BCG-bólusetningar', 'Vegna kvefs', 'Vegna sólar', 'Það gerist aldrei'], x: 'Blóðpróf verða ekki fyrir áhrifum af BCG.', r: ['igrapai'] },
  ],
}
