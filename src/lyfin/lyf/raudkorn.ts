import type { Lyfjagogn } from '../gerd'

export const raudkorn: Lyfjagogn = {
  id: 'raudkorn', n: 'Rauðkorn úr blóðgjöf', efni: 'Rauð blóðkorn úr blóðgjöfum', flokkur: 'hjarta', lina: 'Blóðleysi og blóðmissir', litur: '#d05050',
  systur: [['Heilblóð'], 'Gu 445'],
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Blóðgjöf í æð', x: 'Rauðkorn úr blóðgjöf eru gefin í æð. Blóðflokkur gjafans þarf að passa við blóðflokk þegans.', b: 'Gu 445, 448', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'hjarta', n: 'Hjartað', h: 'Dreifist um líkamann', x: 'Hjartað dælir rauðkornunum út í blóðrásina.', b: 'Gu 413', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'vefir', n: 'Vefirnir', h: 'Súrefni í vefina', x: 'Rauðkornin bera blóðrauða, sem flytur súrefni frá lungunum til vefjanna.', b: 'Gu 413', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'vefir', n: 'Vefirnir', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 9, m: 'Meira súrefni til vefjanna', an: { h: 'Of fá rauðkorn', x: 'Við blóðleysi eða blóðmissi berst minna súrefni til vefjanna.', b: 'Gu 413' }, med: { h: 'Gefið sjaldnar en áður', x: 'Í 48 rannsóknum með yfir 21.000 manns fækkaði blóðgjöfum um 41% þegar aðeins var gefið við lægri blóðrauða. Dauðsföllum fjölgaði ekki.', r: ['rbcthres', 'tricc'] } },
    { id: 'hjarta', n: 'Hjartað', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Óvissa við hjartaáfall', med: { h: 'Einn hópur er óviss', x: 'Minni vissa er um hvort óhætt sé að gefa sjaldnar hjá fólki með hjartaáfall.', r: ['rbcthres', 'tricc'] } },
  ],
  auka: [
    { id: 'blodflokkar', n: 'Rangur blóðflokkur', p: [0.55, 2.35, 0.1], alv: true, tala: 'Sjaldgæft', h: 'Mótefni ráðast á rauðkornin', x: 'Ef blóðflokkar passa ekki festa mótefni þegans rauðkorn gjafans saman og þau springa. Það getur valdið nýrnabilun.', b: 'Gu 448, 449' },
  ],
  spurn: [
    { q: 'Hvað gerist ef blóðflokkar passa ekki?', o: ['Mótefni festa rauðkornin saman og þau springa', 'Ekkert', 'Blóðið storknar ekki', 'Rauðkornin fjölga sér'], x: 'Þetta getur valdið nýrnabilun.', b: 'Gu 448' },
    { q: 'Hvað gerðist þegar blóð var gefið sjaldnar?', o: ['Færri fengu blóð og dauðsföllum fjölgaði ekki', 'Fleiri dóu', 'Fleiri fengu sýkingar', 'Ekkert breyttist'], x: '41% færri blóðgjafir.', r: ['rbcthres'] },
  ],
}
