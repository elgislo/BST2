import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffc0a0'

export const tramadol: Lyfjagogn = {
  id: 'tramadol', n: 'Tramadól', efni: 'Tramadól', serheiti: ['Tradolan'], flokkur: 'heili', lina: 'Verkir', litur: LYF,
  systur: [['Tapentadól'], 'RD 556'],
  ferd: [
    { ...munnur('Hylki eða tafla', 'Tramadól er blanda tveggja spegilmynda sem gera sitt hvort.'), b: 'RD 556, 558' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyfið kemst vel úr görninni.', b: 'RD 556', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin býr til sterkara efni', x: 'Lifrin breytir hluta lyfsins í O-desmetýltramadól, sem virkjar μ-viðtakann. Genabreytingar í CYP-ensímum ráða því hve mikið verður til. Magnið helmingast á 4 til 6 tímum.', b: 'RD 556, 557, 558', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Lyfið og virka efnið berast til heilans og mænunnar.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Þrjár leiðir gegn verkjum', x: 'Önnur spegilmyndin hamlar endurupptöku serótóníns og hin noradrenalíns. Niðurbrotsefnið O-desmetýltramadól virkjar μ-viðtakann, eins og morfín en veikar.', b: 'RD 556, 558', r: ['nalfen'], an: ['Morfín kveikir á viðtakanum', 'Ópíóíðar virkja Gi-prótein á μ-viðtakanum. Taugafruman losar þá minna boðefni.', 'RD 551'], smatt: [['Myndin sýnir morfín, ekki tramadól. Engin bygging er til af tramadóli á μ-viðtakanum, svo hér er viðtakinn úr mönnum með morfíni og G-próteini.', ['nalfen']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'morfin', teg: 'orvi', deyfir: true, skali: 0.72, x: 0.3, y: 0.8, himna: 1.5, litir: ['#d88fb8', '#6e2f58', '#f4d0e4'], n: ['μ-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Morfín, ekki tramadól', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'verkir', n: 'Verkir', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Sársaukinn dofnar', med: { h: 'Eftir aðgerðir og langvinnir verkir', x: 'Lyfið er mikið notað eftir aðgerðir. Það veldur síður fíkn en morfín.', b: 'RD 554, 556, 558' } },
  ],
  auka: [
    { id: 'svimi', n: 'Heili', p: HOFUD, tala: 'Algengt', h: 'Svimi og krampar', x: 'Svimi er algengur. Lyfið getur valdið krömpum.', b: 'RD 556' },
    { id: 'ondun', n: 'Öndun', p: [0, 4.6, 0.7], tala: 'Minna', h: 'Bælir öndun lítið', x: 'Það bælir öndun mun minna en morfín.', b: 'RD 556' },
  ],
  spurn: [
    { q: 'Hvað virkjar μ-viðtakann eftir tramadól?', o: ['O-desmetýltramadól', 'Tramadól óbreytt', 'Serótónín', 'Morfín'], x: 'Lifrin býr það til.', b: 'RD 558' },
    { q: 'Hvaða aðra leið nota spegilmyndirnar?', o: ['Hamla endurupptöku serótóníns og noradrenalíns', 'Loka natríumgöngum', 'Hindra COX', 'Örva GABA'], x: 'Hvor spegilmynd hamlar sinni ferju.', b: 'RD 558' },
  ],
}
