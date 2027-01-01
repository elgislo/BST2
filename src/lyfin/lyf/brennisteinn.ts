import type { Lyfjagogn } from '../gerd'

export const brennisteinn: Lyfjagogn = {
  id: 'brennisteinn', n: 'Brennisteinn', efni: 'Fínt brennisteinsduft í smyrsli', flokkur: 'hud', lina: 'Kláðamaur', litur: '#f0e040', stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Smyrsli á húðina', x: 'Brennisteinn er eitt elsta lyf sem menn þekkja. Hann er settur í smyrsli sem er borið á húðina.', r: ['svafjem'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ysta lag húðarinnar', h: 'Breytist í önnur efni', x: 'Talið er að frumur í húðinni breyti brennisteininum í efni eins og súlfíð sem drepa sýkla. Minni agnir virka betur.', r: ['svafjem'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'maur', n: 'Húðin', p: [2.1, 0.2, 0.5], hl: 90, sv: 'blettur', d: 9, m: 'Kláðamaurinn hverfur', an: { h: 'Kláðamaur', x: 'Kláðamaur grefur sig inn í ysta lag húðarinnar. Hann er mjög smitandi og veldur kláða.', r: ['svafper'] }, med: { h: 'Betra en permetrín', x: 'Í afturvirkri rannsókn á einu sjúkrahúsi læknaðist kláðamaur oftar með brennisteinssmyrsli en permetrínkremi. Höfundar nefna að maurinn gæti verið orðinn ónæmur fyrir permetríni.', r: ['svafper'] } },
  ],
  auka: [
    { id: 'erting', n: 'Þoldist vel', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Eitt tilfelli', h: 'Þoldist þegar annað gekk ekki', x: 'Barn með skorpukláðamaur þoldi ekki bensýlbensóat vegna ertingar en þoldi brennisteinssmyrsli. Kláðinn hvarf á 2 vikum og útbrotin á 8.', r: ['svafcs'] },
  ],
  spurn: [
    { q: 'Hvernig er talið að brennisteinn drepi sýkla?', o: ['Húðin breytir honum í efni eins og súlfíð', 'Hann fer í blóðið', 'Hann kælir húðina', 'Hann lokar fyrir taugar'], x: 'Minni agnir virka betur.', r: ['svafjem'] },
    { q: 'Hvernig stóð brennisteinssmyrsli sig á móti permetríni?', o: ['Kláðamaur læknaðist oftar', 'Verr', 'Jafnt', 'Það var ekki borið saman'], x: 'Þetta var afturvirk rannsókn.', r: ['svafper'] },
  ],
}
