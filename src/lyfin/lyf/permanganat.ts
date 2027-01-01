import type { Lyfjagogn } from '../gerd'

export const permanganat: Lyfjagogn = {
  id: 'permanganat', n: 'Kalíumpermanganat', efni: 'Kalíumpermanganat', flokkur: 'hud', lina: 'Vessandi exem og sár', litur: '#9030a0', stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Bakstrar og böð', x: 'Kalíumpermanganat er leyst í vatni og notað í bakstra og böð við húðsjúkdómum sem vessa.', r: ['kmno4rev'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Sýklar á húðinni', h: 'Oxar og herpir', x: 'Efnið oxar og drepur sýkla. Það herpir líka húðina svo hún vessar minna.', r: ['kmno4rev'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'exem', n: 'Exem með sýkingu', p: [2.1, 0.2, 0.5], hl: 90, sv: 'blettur', d: 9, m: 'Drepur stafýlókokka', an: { h: 'Bakteríur í exemi', x: 'Staphylococcus aureus sest oft í exem og sýkingin getur gert exemið verra.', r: ['kmno4sa'] }, med: { h: 'Í tilraunaglösum', x: 'Lausn með 0,05% kalíumpermanganati drap allar Staphylococcus aureus-bakteríur úr húð fólks með exem. Sterkari lausn eyddi líka þéttum bakteríuþyrpingum.', r: ['kmno4sa'] } },
  ],
  auka: [
    { id: 'litur', n: 'Litur', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Kemur fyrir', h: 'Litar húðina', x: 'Efnið litar húð brúna, og líka föt og baðker.', r: ['kmno4rev'] },
    { id: 'bruni', n: 'Bruni og eitrun', p: [0.1, 3.5, 0.8], alv: true, tala: 'Sjaldgæft', h: 'Efnabruni og eitrun', x: 'Efnið getur brennt húðina. Ef það er drukkið getur það valdið eitrun í öllum líkamanum.', r: ['kmno4rev'] },
  ],
  spurn: [
    { q: 'Hvernig verkar kalíumpermanganat á húðina?', o: ['Það oxar sýkla og herpir húðina', 'Það bælir ónæmiskerfið', 'Það nærir húðina', 'Það lokar svitaholum'], x: 'Húðin vessar því minna.', r: ['kmno4rev'] },
    { q: 'Hvaða aukaverkun sést oftast?', o: ['Brúnn litur á húð', 'Hárlos', 'Hiti', 'Svimi'], x: 'Það litar líka föt og baðker.', r: ['kmno4rev'] },
  ],
}
