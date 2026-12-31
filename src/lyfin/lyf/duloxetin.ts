import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#7fd0c0'

export const duloxetin: Lyfjagogn = {
  id: 'duloxetin', n: 'Dúloxetín', efni: 'Dúloxetín', serheiti: ['Cymbalta'], flokkur: 'heili', lina: 'Þunglyndi, kvíði og taugaverkir', litur: LYF,
  ferd: [
    { ...munnur('Hylki', 'Dúloxetín lokar tveimur boðefnisferjum, eins og venlafaxín.'), b: '462; GG 405, 407' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer inn í blóðið', x: 'Lyfið frásogast úr görninni og fer með portæðinni til lifrarinnar.', b: 'GG 408', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'CYP2D6 brýtur það niður', x: 'Magnið í blóðinu helmingast á um 12 tímum, lengur en hjá venlafaxíni. Lyfið er ekki gefið fólki með lifrarbilun.', b: 'GG 408, 409', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    hjarta(' Lyfið berst til heilans og mænunnar.'),
    { id: 'nyru', n: 'Út aftur', h: 'Niðurbrotsefnin fara út', x: 'Nýrun skila niðurbrotsefnunum. Lyfið er ekki gefið fólki með lokastigsnýrnabilun.', b: 'GG 408', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ferjan', g: 'mark', h: 'Boðefnið verður lengur í taugamótunum', x: 'Dúloxetín sest í ferjuna sem sogar serótónín og noradrenalín aftur inn í taugaendann. Boðefnin verða þá lengur í taugamótabilinu. Dúloxetín hittir noradrenalínferjuna mun betur en venlafaxín, sem hittir aðallega serótónínferjuna.', b: 'GG 406, 407', r: ['venbygg'], an: ['Ferjan sogar boðefnið til baka', 'Eftir hvert boð tekur ferja í himnu taugaendans boðefnið aftur inn. Þá lýkur boðinu.', 'GG 407'], smatt: [['Raunveruleg bygging LeuBAT, bakteríuferju sem hefur verið breytt svo hún líkist ferjum manna, með dúloxetíni. Skorin í tvennt.', ['venbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'duloxetin', teg: 'sog', skali: 1, y: -0.35, himna: 1.62, litir: ['#5f9c8a', '#24504a', '#b9e0d2'], n: ['Boðefnisferja', [1.35, -0.9, 0.3], 60], inn: ['#ffc24a', 'Boðefni'], lyf: ['Dúloxetín', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  ahrif: [
    { id: 'skap', n: 'Heili', p: HOFUD, hl: 80, lif: ['heili'], d: 8, m: 'Betra geð', med: { h: 'Þunglyndi og kvíði', x: 'Lyfið er notað við þunglyndi og kvíða.', b: 'GG 407' } },
    { id: 'taugar', n: 'Taugaverkir', p: [0.85, -2.6, 0.5], hl: -80, lif: [], m: 'Minni verkir', med: { h: 'Taugaverkir og vefjagigt', x: 'Dúloxetín er notað við taugaverkjum af úttaugaskemmdum og við vefjagigt.', b: 'GG 407; RD 559' } },
  ],
  auka: [
    { id: 'ogledi', n: 'Magi', p: KVID, tala: 'Algengt', h: 'Ógleði', x: 'Serótónín ræsir viðtaka í meltingarveginum.', b: 'GG 410' },
    { id: 'frahvarf', n: 'Heili', p: HOFUD, tala: 'Ef hætt skyndilega', h: 'Fráhvarfseinkenni', x: 'Svimi, höfuðverkur, órói, ógleði og svefnleysi geta komið ef lyfinu er hætt snögglega.', b: 'GG 410' },
  ],
  spurn: [
    { q: 'Hvaða ferjum lokar dúloxetín?', o: ['Serótónín- og noradrenalínferjum', 'Aðeins dópamínferjum', 'Aðeins serótónínferjum', 'GABA-ferjum'], x: 'Báðum, og noradrenalínferjunni betur en venlafaxín.', b: 'GG 406' },
    { q: 'Við hvaða verkjum er dúloxetín notað?', o: ['Taugaverkjum og vefjagigt', 'Tannpínu', 'Verkjum eftir aðgerð', 'Höfuðverk af kvefi'], x: 'Líka við kvíða og þunglyndi.', b: 'GG 407' },
  ],
}
