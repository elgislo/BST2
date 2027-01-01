import type { Lyfjagogn } from '../gerd'

export const naeringarduft: Lyfjagogn = {
  id: 'naeringarduft', n: 'Vítamín- og steinefnaduft', efni: 'Duft með járni, sinki, A-vítamíni og fleiri efnum', flokkur: 'melting', lina: 'Blóðleysi og járnskortur ungbarna', litur: '#e0b0c0',
  ferd: [
    { id: 'munnur', n: 'Munnur', h: 'Stráð á matinn', x: 'Duftið er í litlum pokum. Því er stráð á mauk eða graut rétt áður en barnið borðar.', r: ['mnpcoch'], vegur: 'munnur', fra: 'tafla', til: 'tafla', lif: ['tunga', 'velinda'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Járn, sink og vítamín frásogast í þörmunum.', r: ['mnpcoch'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['asgorn', 'dausgorn'] },
    { id: 'vefir', n: 'Beinmergurinn', h: 'Meiri blóðrauði', x: 'Járnið nýtist til að búa til blóðrauða í rauðkornum.', b: 'Gu 419', r: ['mnpcoch'], vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóðið', p: [0.25, 3.8, 0.6], hl: 90, d: 9, m: 'Minna blóðleysi', an: { h: 'Skortur', x: 'Meira en tveir milljarðar manna skortir járn, A-vítamín eða sink. Ung börn eru viðkvæmust því þau vaxa hratt.', r: ['mnpcoch'] }, med: { h: '31% minna blóðleysi', x: 'Í átta rannsóknum á 3748 börnum 6–23 mánaða minnkaði blóðleysi um 31% og járnskortur um 51%. Vöxtur breyttist ekki.', r: ['mnpcoch'] }, lif: ['hjarta'] },
  ],
  auka: [
    { id: 'ekki', n: 'Aukaverkanir', p: [0.1, 3.5, 0.8], tala: 'Ekki lýst', h: 'Lítið lýst í heimildunum', x: 'Rannsóknirnar sem hér er vísað í segja lítið um aukaverkanir.', r: ['mnpcoch'] },
  ],
  spurn: [
    { q: 'Hvað minnkaði mest í rannsóknunum?', o: ['Járnskortur', 'Vöxtur', 'Dauðsföll', 'Malaría'], x: 'Járnskortur minnkaði um 51%.', r: ['mnpcoch'] },
    { q: 'Hvernig er duftið gefið?', o: ['Stráð á mat', 'Í æð', 'Á húðina', 'Í nefið'], x: 'Það er í litlum pokum.', r: ['mnpcoch'] },
  ],
}
