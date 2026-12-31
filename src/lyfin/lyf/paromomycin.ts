import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { munnur, SMA } from '../gogn'

const LYF = '#d6b0ff'
const MILTA: [number, number, number] = [0.95, 2.75, 0.2]

export const paromomycin: Lyfjagogn = {
  id: 'paromomycin', n: 'Parómómýcín', efni: 'Parómómýcín', flokkur: 'syking', lina: 'Amöbur og Leishmania', litur: LYF,
  systur: [['Neómýcín', 'Gentamícín'], 'GG 1433'],
  ferd: [
    { ...munnur('Hylki eða sprauta', 'Lyfið er tekið inn við amöbum í þörmum en sprautað í vöðva við Leishmania.'), b: '462; GG 1433, 1434' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer ekkert inn', x: 'Allt lyfið kemur út með hægðum, jafnvel þótt þarmarnir séu skaddaðir. Því verkar það aðeins í þörmunum.', b: 'GG 1433', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'thermar', n: 'Þarmar', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], m: 'Amöburnar í þörmunum deyja', an: { h: 'Amöbur í ristli', x: 'Entamoeba histolytica getur lifað í ristlinum án einkenna, en hún getur líka valdið ristilbólgu og graftarkýli í lifur.', b: 'GG 1433' }, med: { h: 'Stöðvar prótínsmíði', x: 'Lyfið sest á ríbósóm sýkilsins, eins og önnur lyf í flokki gentamícíns. Með metrónídazóli hreinsar það bæði vefi og þarma.', b: 'GG 1433' } },
    { id: 'milta', n: 'Milta', p: MILTA, hl: 90, lif: ['milta'], m: '95 af 100 læknuðust', an: { h: 'Leishmania í innri líffærum', x: 'Sníkjudýrið býr í átfrumum í innri líffærum, svo sem miltanu. Án meðferðar dregur sýkingin til dauða.', b: 'GG 1423' }, med: { h: 'Nær jafngott og amfóterisín B', x: 'Í Indlandi fengu 667 manns sprautur í vöðva eða amfóterisín B í æð. Hálfu ári síðar voru 95 af 100 læknaðir á parómómýcíni og 99 af 100 á amfóterisíni.', r: ['parolm'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Verkur við stungustað', p: [0.85, -2.6, 0.5], tala: '55 af 100', hopur: '502 manns með Leishmania', rh: ['parolm'], h: 'Sprautað í vöðva', x: 'Verkurinn kom þar sem sprautað var.', r: ['parolm'] },
    { id: 'heyrn', n: 'Heyrn', p: [0.33, 6.75, 0.65], alv: true, tala: '2 af 100, gekk til baka', hopur: 'Sama rannsókn', rh: ['parolm'], h: 'Eins og önnur lyf í flokknum', x: 'Í sprautu getur lyfið skaðað heyrn og nýru eins og gentamícín.', b: 'GG 1433', r: ['parolm'] },
    { id: 'magi', n: 'Kviðverkir og niðurgangur', p: KVID, tala: 'Sjaldgæft', h: 'Þegar það er tekið inn', x: 'Kviðverkir, krampar, ógleði og niðurgangur geta komið.', b: 'GG 1433' },
  ],
  spurn: [
    { q: 'Hvers vegna verkar parómómýcín sem tekið er inn aðeins í þörmunum?', o: ['Það frásogast ekki', 'Lifrin eyðir því', 'Magasýra brýtur það', 'Það fer beint í gallið'], x: 'Allt kemur út með hægðum.', b: 'GG 1433' },
    { q: 'Hvernig verkar parómómýcín?', o: ['Sest á ríbósóm og stöðvar prótínsmíði', 'Brýtur frumuvegg', 'Hemur fólatsmíði', 'Lamar vöðva'], x: 'Eins og gentamícín.', b: 'GG 1433' },
  ],
}
