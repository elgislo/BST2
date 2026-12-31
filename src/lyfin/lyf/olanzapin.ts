import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#a0c0ff'

export const olanzapin: Lyfjagogn = {
  id: 'olanzapin', n: 'Ólanzapín', efni: 'Ólanzapín', serheiti: ['Zyprexa'], flokkur: 'heili', lina: 'Geðklofi og geðhvörf', litur: LYF,
  ferd: [
    { ...munnur('Tafla eða munnlausnartafla', 'Ólanzapín er sefandi lyf af nýrri gerð. Það er líkt klózapíni að byggingu.'), b: '462; GG 429' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Flest sefandi lyf frásogast vel úr görninni.', b: 'GG 436', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Reykingar flýta niðurbrotinu', x: 'Lifrin festir sykursýru við lyfið eða CYP1A2 brýtur það niður. Reykur örvar CYP1A2, svo hjá þeim sem reykja er minna af lyfinu í blóðinu.', b: 'GG 433, 442', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    hjarta(' Lyfið berst til heilans.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Dópamín kemst ekki að', x: 'Ólanzapín stíflar D2-viðtakann, en lokar líka mörgum öðrum viðtökum: serótónín-, histamín- og múskarínviðtökum. Histamínviðtakinn H1 skýrir að hluta syfjuna og aukna matarlyst.', b: 'GG 427, 429, 440', r: ['quebygg'], an: ['Of mikið dópamínboð', 'Í geðrofi er dópamínboð of sterkt í ákveðnum brautum heilans.', 'GG 429'], smatt: [['Myndin sýnir risperidón, ekki ólanzapín. Engin opin bygging fannst með ólanzapíni, svo hér er D2-viðtaki úr mönnum með risperidóni, skyldu lyfi.', ['quebygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'quetiapin', teg: 'blokki', skali: 0.95, y: 0.5, himna: 1.5, litir: ['#8f8ad8', '#3a3478', '#cfccf4'], n: ['D2-viðtaki', [1.2, 0.2, 0.4], 60], inn: ['#ff7ad0', 'Dópamín'], ut: ['#ffe27a', 'Boð'], lyf: ['Risperidón, ekki ólanzapín', -120], uti: 'Taugamótabil', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'gedrof', n: 'Heili', p: HOFUD, hl: 80, lif: ['heili'], d: 8, m: 'Minna geðrof', med: { h: 'Geðklofi og geðhvörf', x: 'Lyfið virkar vel við geðrofi og oflæti. Vegna efnaskiptanna er það þó oft ekki notað fyrr en önnur lyf hafa verið reynd.', b: 'GG 420, 423' } },
  ],
  auka: [
    { id: 'thyngd', n: 'Kviður', p: KVID, tala: 'Algengt', h: 'Mikil þyngdaraukning', x: 'Ólanzapín og klózapín valda mestri þyngdaraukningu af sefandi lyfjum. Lokun á H1 í undirstúku eykur matarlyst.', b: 'GG 440' },
    { id: 'sykur', n: 'Blóð', p: [0.25, 3.8, 0.6], tala: 'Áhætta', h: 'Hár blóðsykur og blóðfita', x: 'Sykursýki af gerð 2 og jafnvel ketónblóðsýring geta komið. Oftast gekk sykursýkin til baka þegar lyfinu var hætt.', b: 'GG 423, 441' },
    { id: 'syfja', n: 'Heili', p: HOFUD, tala: 'Algengt', h: 'Syfja', x: 'Lokun á histamínviðtökum í heila veldur syfju.', b: 'GG 440' },
  ],
  spurn: [
    { q: 'Hvers vegna þyngist fólk á ólanzapíni?', o: ['Það lokar H1 og eykur matarlyst', 'Það hægir á skjaldkirtli', 'Það veldur bjúg', 'Það eykur vöðvamassa'], x: 'H1 í undirstúku stýrir matarlyst.', b: 'GG 440' },
    { q: 'Hvaða áhrif hafa reykingar?', o: ['Minna af lyfinu í blóðinu', 'Meira af lyfinu í blóðinu', 'Engin', 'Lyfið virkar betur'], x: 'Reykur örvar CYP1A2.', b: 'GG 433, 442' },
  ],
}
