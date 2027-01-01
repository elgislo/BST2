import type { Lyfjagogn } from '../gerd'

export const ebolabolu: Lyfjagogn = {
  id: 'ebolabolu', n: 'Bóluefni gegn ebólu', efni: 'rVSV-ZEBOV: veira sem ber yfirborðsprótein ebóluveirunnar', serheiti: ['Ervebo'], flokkur: 'syking', lina: 'Ebóla', litur: '#c0a0c8',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Burðarveira', x: 'Bóluefnið er veira sem fjölgar sér og ber á sér yfirborðsprótein ebóluveirunnar.', r: ['ebring'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Ónæmiskerfið lærir að þekkja yfirborðsprótein ebóluveirunnar.', r: ['ebring'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'vernd', n: 'Verndin', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], d: 9, m: 'Enginn veiktist', an: { h: 'Smit í nánd', x: 'Ebóla berst til þeirra sem umgangast sjúka.', r: ['ebring'] }, med: { h: 'Hringbólusetning', x: 'Í Gíneu voru allir í kringum nýjan sjúkling bólusettir strax. Enginn þeirra veiktist frá 10. degi, en 16 í hópum sem biðu í 21 dag.', r: ['ebring'] } },
  ],
  auka: [
    { id: 'hofud', n: 'Höfuðverkur og þreyta', p: [0.05, 7.4, 0.6], tala: 'Algengt', h: 'Oftast vægt', x: 'Höfuðverkur, þreyta og vöðvaverkir voru algengust. Tvö alvarleg atvik tengdust bóluefninu og allir náðu sér.', r: ['ebring'] },
  ],
  spurn: [
    { q: 'Hvað er hringbólusetning?', o: ['Allir í kringum nýjan sjúkling eru bólusettir', 'Allir í landinu eru bólusettir', 'Aðeins börn eru bólusett', 'Bólusett er í hring á handleggnum'], x: 'Þannig er smitið stöðvað.', r: ['ebring'] },
    { q: 'Hve margir bólusettir veiktust frá 10. degi?', o: ['Enginn', 'Allir', 'Helmingur', '16'], x: '16 veiktust í hópunum sem biðu.', r: ['ebring'] },
  ],
}
