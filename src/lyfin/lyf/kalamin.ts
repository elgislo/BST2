import type { Lyfjagogn } from '../gerd'

export const kalamin: Lyfjagogn = {
  id: 'kalamin', n: 'Kalamín', efni: 'Sinkoxíð með járnoxíði', flokkur: 'hud', lina: 'Kláði og erting í húð', litur: '#f0b0a8', stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Hristur áburður', x: 'Kalamínáburður er hristur áburður. Í honum eru sinkoxíð og járnoxíð, sem gefur bleika litinn. Hann er notaður til að róa húðina.', r: ['kalrev'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Taugar í húðinni', h: 'Kælir og truflar kláðann', x: 'Kalamín er kælandi efni. Það ertir húðina á annan hátt en kláðinn og dregur þannig úr honum.', b: 'GG 1828', vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húðin undir gifsi', p: [2.1, 0.2, 0.5], hl: 90, sv: 'blettur', d: 9, m: 'Minni kláði og færri sár', an: { h: 'Kláði undir gifsi', x: 'Undir gifsi verður húðin heit og sveitt og klæjar.', r: ['kalgifs'] }, med: { h: '250 börn í gifsi', x: 'Í rannsókn á 250 börnum í gifsi fékk 1 af 122 í kalamínhópnum sár á húðina en 9 af 128 í hinum. Kláði og sviti voru líka minni.', r: ['kalgifs'] } },
  ],
  auka: [
    { id: 'ohaett', n: 'Börn og meðganga', p: [0.35, 2.2, 0.9], kort: 'hud', tala: 'Talið öruggt', h: 'Fáar aukaverkanir', x: 'Í yfirlitsgrein er kalamín talið öruggt, líka hjá ungbörnum og á meðgöngu.', r: ['kalrev'] },
    { id: 'mynd', n: 'Brjóstamynd', p: [0.6, 4.6, 0.8], tala: 'Sjaldgæft', h: 'Líkist kölkun á mynd', x: 'Kalamín á húðinni getur sést á brjóstamynd og líkst kölkun, sem getur verið merki um krabbamein.', r: ['kalmammo'] },
  ],
  spurn: [
    { q: 'Hvernig dregur kalamín úr kláða?', o: ['Það kælir og ertir húðina á annan hátt', 'Það drepur sýkla', 'Það lokar fyrir histamín', 'Það deyfir taugarnar alveg'], x: 'Það er kælandi efni.', b: 'GG 1828' },
    { q: 'Hvað gerðist hjá börnum í gifsi sem fengu kalamín?', o: ['Færri fengu sár og kláði var minni', 'Fleiri fengu sár', 'Enginn munur', 'Gifsið brotnaði'], x: '1 af 122 á móti 9 af 128.', r: ['kalgifs'] },
  ],
}
