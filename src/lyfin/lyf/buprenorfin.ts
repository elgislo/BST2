import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur } from '../gogn'

const LYF = '#e0a0ff'

export const buprenorfin: Lyfjagogn = {
  id: 'buprenorfin', n: 'Búprenorfín', efni: 'Búprenorfín', serheiti: ['Subutex', 'Norspan'], flokkur: 'heili', lina: 'Verkir og ópíóíðafíkn', litur: LYF,
  ferd: [
    { ...munnur('Tafla undir tunguna eða plástur', 'Ef lyfinu er kyngt brýtur lifrin það nær allt niður strax. Því er það látið bráðna undir tungunni eða gefið í plástri.'), b: 'RD 555' },
    hjarta(' Lyfið berst til heilans.'),
    { id: 'heili', n: 'Heili og mæna', h: 'Losnar hægt af viðtakanum', x: 'Lyfið situr lengi á μ-viðtakanum og verkunin byrjar hægt. Magnið í blóðinu helmingast á rúmum sólarhring að meðaltali þegar tafla er látin leysast upp undir tungu, en það er mjög misjafnt.', b: 'RD 555, 558', r: ['mcaleer03'], vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Kveikir aðeins að hluta', x: 'Búprenorfín er hlutaörvi: það sest á μ-viðtakann en kveikir ekki á honum að fullu. Verkunin á verki er sterk, en öndunarbælingin nær þaki. Það situr líka svo fast að naloxón á erfitt með að ýta því burt.', b: 'RD 558', r: ['nalfen'], an: ['Fullur örvi', 'Morfín kveikir á viðtakanum að fullu. Því meira morfín, því sterkari áhrif, líka á öndunina.', 'RD 551, 552'], smatt: [['Myndin sýnir morfín, ekki búprenorfín. Engin bygging er til af búprenorfíni á μ-viðtakanum, svo hér er viðtakinn úr mönnum með morfíni og G-próteini.', ['nalfen']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'morfin', teg: 'orvi', deyfir: true, skali: 0.72, x: 0.3, y: 0.8, himna: 1.5, litir: ['#d88fb8', '#6e2f58', '#f4d0e4'], n: ['μ-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Morfín, ekki búprenorfín', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'verkir', n: 'Verkir', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Sársaukinn dofnar', med: { h: 'Bráðir og langvinnir verkir', x: 'Lyfið veitir sterka verkjastillingu.', b: 'RD 555, 558' } },
    { id: 'fikn', n: 'Fíkn', p: HOFUD, hl: -90, lif: ['heili'], m: 'Viðhaldsmeðferð', med: { h: 'Við ópíóíðafíkn', x: 'Það er notað í stað heróíns eða annarra ópíóíða, eins og metadón. Það veldur síður líkamlegri fíkn en morfín.', b: 'RD 554, 558' } },
  ],
  auka: [
    { id: 'frahvarf', n: 'Fráhvarf', p: HOFUD, tala: 'Hjá ópíóíðaháðum', h: 'Getur kallað fram fráhvarf', x: 'Þar sem lyfið kveikir minna á viðtakanum en önnur ópíóíð getur það ýtt þeim burt og valdið vægu fráhvarfi.', b: 'RD 555, 558' },
    { id: 'haegdir', n: 'Hægðatregða', p: KVID, tala: 'Algengt', h: 'Eins og af morfíni, en vægara', x: 'Aukaverkanirnar eru af sama toga og af morfíni.', b: 'RD 555' },
  ],
  spurn: [
    { q: 'Hvað er hlutaörvi?', o: ['Lyf sem kveikir á viðtakanum en ekki að fullu', 'Lyf sem lokar viðtakanum', 'Lyf sem brýtur viðtakann niður', 'Lyf sem virkar á tvo viðtaka'], x: 'Öndunarbælingin nær því þaki.', b: 'RD 558' },
    { q: 'Hvers vegna er búprenorfín ekki gleypt?', o: ['Lifrin brýtur það niður strax', 'Það er beiskt', 'Maginn leysir það ekki upp', 'Það veldur uppköstum'], x: 'Undir tungunni fer það framhjá lifrinni.', b: 'RD 555' },
  ],
}
