import type { Lyfjagogn } from '../gerd'

export const hundaaedi: Lyfjagogn = {
  id: 'hundaaedi', n: 'Bóluefni gegn hundaæði', efni: 'Bóluefni úr hundaæðisveiru, oft með tilbúnum mótefnum', flokkur: 'syking', lina: 'Hundaæði', litur: '#b0a0d0',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Oft gefið eftir bit', x: 'Bóluefnið kennir líkamanum að búa til mótefni. Eftir bit er það oft gefið með tilbúnum mótefnum, sem vernda strax meðan líkaminn býr til sín eigin.', b: 'GG 1023, 1024', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'B-frumur læra að búa til mótefni gegn veirunni.', b: 'GG 1023', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'taugar', n: 'Taugarnar', p: [0.5, -2.3, 0.6], hl: 90, lif: [], d: 8, m: 'Veiran nær ekki heilanum', an: { h: 'Veiran klifrar upp taugarnar', x: 'Hundaæði berst oftast með biti. Veiran fer upp eftir taugunum frá sárinu til heilans, svo það tekur oft nokkra mánuði.', b: 'Ro 828' }, med: { h: 'Mótefni grípa veiruna', x: 'Mótefnin, tilbúin og þau sem líkaminn myndar, eiga að ná veirunni áður en hún kemst til heilans.', b: 'GG 1023; Ro 828' } },
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Kemur í veg fyrir heilabólgu', an: { h: 'Endar með dauða', x: 'Í heilanum veldur veiran mikilli örvun. Krampar í kokinu gera fólk hrætt við að kyngja vatni. Að lokum kemur dá og dauði, oftast af öndunarbilun.', b: 'Ro 828' }, med: { h: 'Vernd áður en einkenni koma', x: 'Bóluefni og mótefni eru gefin áður en veiran nær heilanum.', b: 'GG 1023; Ro 828' } },
  ],
  auka: [
    { id: 'stunga', n: 'Smithætta af mótefnum', p: [0.85, -2.6, 0.5], tala: 'Fræðileg', h: 'Mótefnin eru úr blóðvökva', x: 'Öll mótefni unnin úr blóðvökva bera fræðilega hættu á að smit berist með þeim.', b: 'GG 1024' },
  ],
  spurn: [
    { q: 'Hvernig berst hundaæðisveiran til heilans?', o: ['Upp eftir taugunum', 'Með blóðinu', 'Með lofti', 'Um meltingarveginn'], x: 'Þess vegna tekur það oft mánuði.', b: 'Ro 828' },
    { q: 'Af hverju eru tilbúin mótefni gefin með bóluefninu eftir bit?', o: ['Þau vernda strax', 'Þau lækna sjúkdóminn', 'Þau deyfa sárið', 'Þau koma í stað bóluefnisins'], x: 'Líkaminn þarf tíma til að búa til eigin mótefni.', b: 'GG 1023' },
  ],
}
