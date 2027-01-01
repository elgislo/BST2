import type { Lyfjagogn } from '../gerd'
import { munnur, hjarta } from '../gogn'

const LYF = '#b8e0c8'

export const ors: Lyfjagogn = {
  id: 'ors', n: 'Vökvalausn', efni: 'Sölt og glúkósi til inntöku (ORS)', flokkur: 'melting', lina: 'Vökvatap vegna niðurgangs', litur: LYF,
  ferd: [
    { ...munnur('Duft í vatni', 'Duftið er natríumklóríð og glúkósi sem er hrært í vatn og drukkið.'), b: 'RD 405' },
    { id: 'tharmar', n: 'Smáþarmar', h: 'Natríum og sykur fara saman inn', x: 'Í smáþörmunum flytja sömu prótein natríum og glúkósa saman inn í frumurnar. Vatnið fylgir á eftir.', b: 'RD 405', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: ['dausgorn'] },
    hjarta(),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'tharmar', n: 'Þarmarnir', p: [0.2, 1.9, 0.9], hl: 90, lif: ['dausgorn'], d: 8, m: 'Vökvinn skilar sér aftur', an: { h: 'Kólera tæmir líkamann', x: 'Kólerueitur og sum önnur bakteríueitur láta þarmana seyta miklu salti og vatni. Þá tapast vökvi hratt.', b: 'RD 405' }, med: { h: 'Sykurinn dregur saltið með sér', x: 'Glúkósinn eykur upptöku natríums, og vatnið fylgir natríuminu. Þessi leið virkar þótt þarmarnir seyti vökva.', b: 'RD 405' } },
    { id: 'born', n: 'Börnin', p: [0.6, 1.1, 0.9], hl: 90, lif: [], m: 'Bjargar lífi barna', med: { h: 'Fyrsta meðferðin', x: 'Að bæta vökvatapið er það fyrsta sem gert er í bráðum niðurgangi. Þetta ódýra ráð gæti bjargað lífi margra barna í fátækum löndum, og margir þurfa enga aðra meðferð.', b: 'RD 404, 405' } },
  ],
  auka: [
    { id: 'uppkost', n: 'Aukaverkanir', p: [0.35, 2.75, 0.85], tala: 'Ekki lýst í heimildinni', h: 'Sami styrkur og blóðið', x: 'Lausnin er jafnþrýstin og raskar því ekki vökvajafnvægi frumnanna.', b: 'RD 404; Gu 292' },
  ],
  spurn: [
    { q: 'Af hverju er glúkósi í vökvalausninni?', o: ['Hann er fluttur inn með natríum, og vatnið fylgir', 'Hann gefur bragð', 'Hann drepur bakteríurnar', 'Hann stöðvar niðurganginn strax'], x: 'Sömu prótein flytja natríum og glúkósa.', b: 'RD 405' },
    { q: 'Hvað er fyrst gert í bráðum niðurgangi?', o: ['Bætt upp vökva og sölt', 'Gefin sýklalyf', 'Gefið loperamíð', 'Barnið látið fasta'], x: 'Margir þurfa enga aðra meðferð.', b: 'RD 405' },
  ],
}
