import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffb070'

export const dabigatran: Lyfjagogn = {
  id: 'dabigatran', n: 'Dabígatran', efni: 'Dabígatranetexílat', flokkur: 'hjarta', lina: 'Blóðþynning', litur: LYF, form: { forlyf: 'Dabígatranetexílat', virkt: 'Dabígatran', ovirkt: 'Niðurbrotsefni' },
  ferd: [
    { ...munnur('Hylki', 'Lyfið er forlyf með fituleysanlegum hala. Án hans kæmist það ekki inn úr þörmunum.'), b: '462; RD 325' },
    { id: 'tharmar', n: 'Þarmar', h: 'Lítið frásogast', x: 'Aðeins um 6 af hundraði frásogast. Í blóðinu breytist forlyfið hratt í virka efnið.', b: 'GG 865', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Mest verkun er eftir um tvo klukkutíma og lyfið helmingast á 12 til 14 tímum.'), b: '367; GG 865' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Trombín stöðvast', an: { h: 'Trombín myndar fíbrín', x: 'Trombín er síðasta ensímið í storkukeðjunni. Það breytir fíbrínógeni í fíbrínþræði sem halda storkunni saman.', b: 'RD 321' }, med: { h: 'Lyfið situr í virka setinu', x: 'Lyfið sest beint í virka set trombíns og lokar því. Það þarf ekki antitrombín eins og heparín. Verkunin er svo jöfn að ekki þarf að mæla storku reglulega.', b: 'GG 865; RD 325' } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Færri heilablóðföll', an: { h: 'Gáttatif', x: 'Í gáttatifi myndast blóðsegi í hjartanu sem getur borist upp í heila. Warfarín ver gegn því en eykur blæðingar og er erfitt í notkun.', r: ['dabrely'] }, med: { h: '18.113 með gáttatif', x: 'Þeir fengu dabígatran eða warfarín í um tvö ár. Með lægri skammtinum voru heilablóðföll álíka mörg og stórar blæðingar færri. Með hærri skammtinum voru heilablóðföll færri og blæðingar álíka.', r: ['dabrely'] } },
  ],
  auka: [
    { id: 'blaeding', n: 'Blæðing', p: KVID, alv: true, tala: 'Helsta hættan', h: 'Mótefnabútur stöðvar lyfið', x: 'Eins og önnur blóðþynningarlyf getur það valdið blæðingum. Mótefnabúturinn idarúsízúmab bindur lyfið. Hjá 503 sjúklingum í bráðatilfellum stöðvaðist verkunin alveg og blæðingin stóð að jafnaði 2,5 tíma eftir það.', r: ['idarev'] },
  ],
  spurn: [
    { q: 'Á hvaða storkuþátt verkar dabígatran?', o: ['Trombín (IIa)', 'Þátt Xa', 'K-vítamínháða þætti', 'Antitrombín'], x: 'Það lokar virka setinu.', b: 'GG 865' },
    { q: 'Hvers vegna er dabígatran gefið sem etexílat?', o: ['Forlyfið kemst inn úr þörmunum', 'Það endist lengur í blóði', 'Það kemst í heilann', 'Það veldur minni blæðingum'], x: 'Fituleysanlegur hali.', b: 'RD 325' },
  ],
}
