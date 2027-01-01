import type { Lyfjagogn } from '../gerd'

export const dextran: Lyfjagogn = {
  id: 'dextran', n: 'Dextran', efni: 'Dextran (fjölsykra úr glúkósa)', flokkur: 'hjarta', lina: 'Vökvatap og lost', litur: '#c0e0f0',
  systur: [['Polygeline (gelatín)'], '', ['kolloid']],
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Dreypi í æð', x: 'Dextran er stór sameind úr glúkósa sem bakteríur búa til. Það er gefið í æð í stað blóðvökva.', b: 'Gu 281', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'hjarta', n: 'Hjartað', h: 'Dreifist um líkamann', x: 'Dextran berst með blóðinu.', b: 'Gu 281', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'vefir', n: 'Vefirnir', h: 'Helst í æðunum', x: 'Sameindirnar eru of stórar til að fara gegnum háræðaveggina. Þær halda því vatni inni í æðunum eins og prótein blóðvökvans.', b: 'Gu 281', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóðrásin', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], d: 9, m: 'Meira blóð í æðunum', an: { h: 'Of lítið blóð', x: 'Við blóðmissi og lost er of lítill vökvi í æðunum.', b: 'Gu 281' }, med: { h: 'Sama lifun og saltvatn', x: 'Í 19 rannsóknum var enginn munur á dauða hjá bráðveikum sem fengu dextran eða saltlausnir.', r: ['kolloid'] } },
  ],
  auka: [
    { id: 'ofn', n: 'Ofnæmi', p: [0.05, 7.4, 0.6], tala: 'Óvíst', h: 'Óvissa', x: 'Ekki var hægt að segja til um hvort ofnæmi væri algengara með dextrani. Fá eitrunaráhrif hafa sést með hreinsuðu dextrani.', b: 'Gu 281', r: ['kolloid'] },
  ],
  spurn: [
    { q: 'Af hverju helst dextran í æðunum?', o: ['Sameindirnar eru of stórar fyrir háræðaveggina', 'Það binst rauðkornum', 'Nýrun halda því', 'Það storknar'], x: 'Það heldur því vatni í æðunum.', b: 'Gu 281' },
    { q: 'Bætti dextran lifun miðað við saltlausnir?', o: ['Nei, enginn munur fannst', 'Já, mikið', 'Það jók dauða', 'Það var ekki rannsakað'], x: '19 rannsóknir.', r: ['kolloid'] },
  ],
}
