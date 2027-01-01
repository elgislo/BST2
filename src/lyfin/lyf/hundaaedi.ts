import type { Lyfjagogn } from '../gerd'

export const hundaaedi: Lyfjagogn = {
  id: 'hundaaedi', n: 'Bóluefni gegn hundaæði', efni: 'Bóluefni úr hundaæðisveiru, oft með tilbúnum mótefnum', flokkur: 'syking', lina: 'Hundaæði', litur: '#b0a0d0',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Oft gefið eftir bit', x: 'Bóluefnið kennir líkamanum að búa til mótefni. Eftir bit er það oft gefið með tilbúnum mótefnum, sem vernda strax meðan líkaminn býr til sín eigin.', b: 'GG 1023, 1024', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'B-frumur læra að búa til mótefni gegn veirunni. Í rannsókn á 640 fullorðnum höfðu nær allir, 99 til 100%, náð verndandi mótefnamagni 4 vikum eftir fyrstu sprautu.', b: 'GG 1023', r: ['hundvero'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'taugar', n: 'Taugarnar', p: [0.5, -2.3, 0.6], hl: 90, lif: [], d: 8, m: 'Veiran nær ekki heilanum', an: { h: 'Veiran klifrar upp taugarnar', x: 'Hundaæði berst oftast með biti. Veiran fer upp eftir taugunum frá sárinu til heilans, svo það tekur oft nokkra mánuði.', b: 'Ro 828' }, med: { h: 'Mótefni grípa veiruna', x: 'Mótefnin, tilbúin og þau sem líkaminn myndar, eiga að ná veirunni áður en hún kemst til heilans. Í eftirliti á Indlandi fengu 1000 manns með djúp bit eða sár einstofna mótefni og bóluefni. Enginn fékk hundaæði fyrsta mánuðinn.', b: 'GG 1023; Ro 828', r: ['rmabsea'] } },
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Kemur í veg fyrir heilabólgu', an: { h: 'Endar með dauða', x: 'Í heilanum veldur veiran mikilli örvun. Krampar í kokinu gera fólk hrætt við að kyngja vatni. Að lokum kemur dá og dauði, oftast af öndunarbilun. Veiran er komin í miðtaugakerfið dögum áður en einkenni byrja. Örfáir hafa lifað af, flestir smitaðir af afbrigði úr leðurblökum.', b: 'Ro 828', r: ['hundlanc'] }, med: { h: 'Vernd áður en einkenni koma', x: 'Bóluefni og mótefni eru gefin áður en veiran nær heilanum.', b: 'GG 1023; Ro 828' } },
  ],
  auka: [
    { id: 'vaegt', n: 'Væg óþægindi', p: [0.6, -2.0, 0.5], tala: 'Um 5 af 100', h: 'Flest væg og ganga yfir', x: 'Af 1000 sem fengu mótefni og bóluefni eftir bit fengu 47 aukaverkun sem rakin var til efnanna. Flestar voru vægar og allir náðu sér að fullu.', r: ['rmabsea'] },
    { id: 'stunga', n: 'Smithætta af mótefnum', p: [0.85, -2.6, 0.5], tala: 'Fræðileg', h: 'Mótefnin eru úr blóðvökva', x: 'Öll mótefni unnin úr blóðvökva bera fræðilega hættu á að smit berist með þeim.', b: 'GG 1024' },
  ],
  spurn: [
    { q: 'Hvernig berst hundaæðisveiran til heilans?', o: ['Upp eftir taugunum', 'Með blóðinu', 'Með lofti', 'Um meltingarveginn'], x: 'Þess vegna tekur það oft mánuði.', b: 'Ro 828' },
    { q: 'Af hverju eru tilbúin mótefni gefin með bóluefninu eftir bit?', o: ['Þau vernda strax', 'Þau lækna sjúkdóminn', 'Þau deyfa sárið', 'Þau koma í stað bóluefnisins'], x: 'Líkaminn þarf tíma til að búa til eigin mótefni.', b: 'GG 1023' },
    { q: 'Hvenær er veiran komin í miðtaugakerfið?', o: ['Dögum áður en einkenni byrja', 'Aðeins eftir að einkenni byrja', 'Aldrei', 'Strax við bitið'], x: 'Þess vegna þarf að bólusetja áður en einkenni koma.', r: ['hundlanc'] },
  ],
}
