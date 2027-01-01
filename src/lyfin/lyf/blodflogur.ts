import type { Lyfjagogn } from '../gerd'

export const blodflogur: Lyfjagogn = {
  id: 'blodflogur', n: 'Blóðflögur úr blóðgjöf', efni: 'Blóðflögur úr blóðgjöfum', flokkur: 'hjarta', lina: 'Of fáar blóðflögur og blæðing', litur: '#e0c080',
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Blóðgjöf í æð', x: 'Blóðflögum úr blóðgjöfum er dreypt í æð.', b: 'Gu 451', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'hjarta', n: 'Hjartað', h: 'Dreifist um líkamann', x: 'Blóðflögurnar berast með blóðinu.', b: 'Gu 452', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'vefir', n: 'Vefirnir', h: 'Stoppa í gati á æð', x: 'Þegar æð rofnar verða blóðflögur límkenndar, festast á kollagen í æðaveggnum og kalla á fleiri. Þá myndast tappi.', b: 'Gu 451, 452', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blaeding', n: 'Blæðingar', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 9, m: 'Færri blæðingar', an: { h: 'Blóðkrabbamein', x: 'Fólk með blóðkrabbamein fær oft blóðflögur til að koma í veg fyrir blæðingar.', r: ['topps'] }, med: { h: 'Fyrirbyggjandi gjöf', x: 'Í rannsókn á 600 manns með blóðkrabbamein blæddi 43% sem fengu blóðflögur fyrirbyggjandi en 50% sem fengu þær ekki.', r: ['topps'] } },
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Skaðaði við heilablæðingu', an: { h: 'Heilablæðing á blóðflögulyfjum', x: 'Talið var að blóðflögur gætu stöðvað heilablæðingu hjá fólki á blóðflöguhemjandi lyfjum.', r: ['patch'] }, med: { h: 'Verra en engin gjöf', x: 'Í rannsókninni fóru fleiri illa eða dóu. Á sjúkrahúsinu dóu 24% sem fengu blóðflögur en 17% sem fengu þær ekki.', r: ['patch'] } },
  ],
  auka: [
    { id: 'alv', n: 'Alvarleg atvik', p: [0.05, 7.4, 0.6], alv: true, tala: '42 af 100', h: 'Í heilablæðingu', x: 'Alvarleg atvik urðu hjá 42% þeirra sem fengu blóðflögur en 29% hinna.', r: ['patch'] },
  ],
  spurn: [
    { q: 'Hvað gerist þegar blóðflögur snerta kollagen í rofinni æð?', o: ['Þær verða límkenndar og mynda tappa', 'Þær springa', 'Þær verða að rauðkornum', 'Ekkert'], x: 'Þær kalla líka á fleiri blóðflögur.', b: 'Gu 452' },
    { q: 'Hvað sýndi PATCH-rannsóknin?', o: ['Blóðflögur skaðuðu við heilablæðingu', 'Þær björguðu lífum', 'Enginn munur', 'Þær stöðvuðu allar blæðingar'], x: 'Fleiri dóu eða fóru illa.', r: ['patch'] },
  ],
}
