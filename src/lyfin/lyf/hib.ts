import type { Lyfjagogn } from '../gerd'

export const hib: Lyfjagogn = {
  id: 'hib', n: 'Hib-bóluefni', efni: 'Sykur úr hylki Haemophilus influenzae gerðar b tengdur próteini, til dæmis stífkrampatoxóíði', flokkur: 'syking', lina: 'Haemophilus influenzae gerð b', litur: '#c0a8e0',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Sykur tengdur próteini', x: 'Bakterían er hulin sykurhylki. Í bóluefninu er sykurinn tengdur óvirku stífkrampaeitri, próteini sem ónæmiskerfið svarar vel.', b: 'Ja 737', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'B-frumur sem þekkja sykurinn taka allt bóluefnið inn og sýna T-hjálparfrumum próteinhlutann. T-frumurnar hjálpa þá B-frumunum að búa til sterk mótefni gegn sykrinum.', b: 'Ja 737', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heilahimnurnar', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], d: 9, m: '30 tilfelli í 0', an: { h: 'Heilahimnubólga í ungum börnum', x: 'Hib var algengasta orsök heilahimnubólgu af völdum baktería hjá börnum. Allt að 5 af 100 dóu í ríkum löndum, tífalt fleiri í fátækum.', r: ['hibfin'] }, med: { h: 'Sjúkdómurinn hvarf', x: 'Í Helsinki fækkaði tilfellum hjá börnum yngri en 5 ára úr 30 árið 1986 í ekkert árið 1991 eftir að öll ungbörn voru bólusett.', r: ['hibfin'] } },
  ],
  auka: [
    { id: 'engin', n: 'Aukaverkanir', p: [0.85, -2.6, 0.5], tala: 'Ekki lýst í heimildinni', h: 'Engar lifandi bakteríur', x: 'Bóluefnið er aðeins sykur og prótein. Það getur því ekki valdið sýkingu eins og lifandi bóluefni geta hjá fólki með veikt ónæmiskerfi.', b: 'Ja 730, 737' },
  ],
  spurn: [
    { q: 'Af hverju er sykurinn tengdur próteini?', o: ['Svo T-hjálparfrumur hjálpi B-frumunum', 'Svo hann frásogist', 'Svo hann endist lengur í glasinu', 'Svo hann drepi bakteríuna'], x: 'Þetta kallast samtengt bóluefni.', b: 'Ja 737' },
    { q: 'Hvað gerðist í Helsinki eftir bólusetningu?', o: ['Hib-heilahimnubólga hvarf hjá ungum börnum', 'Tilfellum fjölgaði', 'Ekkert breyttist', 'Aðeins fullorðnir vernduðust'], x: 'Úr 30 tilfellum í ekkert á fimm árum.', r: ['hibfin'] },
  ],
}
