import { KVID, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta } from '../gogn'

const LYF = '#a8c8e8'
const MILTA: [number, number, number] = [0.95, 2.75, 0.2]

export const stiboglukonat: Lyfjagogn = {
  id: 'stiboglukonat', n: 'Natríumstíbóglúkónat', efni: 'Natríumstíbóglúkónat (antímon)', flokkur: 'syking', lina: 'Leishmania', litur: LYF,
  systur: [['Meglúmínantímónat'], 'GG 1435'],
  ferd: [
    { id: 'laeri', n: 'Vöðvi eða æð', h: 'Sprauta', x: 'Lyfið verkar ekki ef það er tekið inn. Það er gefið í vöðva eða æð.', b: 'GG 1436', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(), b: '367' },
    { id: 'frumur', n: 'Átfrumur', h: 'Virkjast inni í sníkjudýrinu', x: 'Lyfið er fremur skaðlaust eins og það er gefið. Inni í sníkjudýrinu breytist antímonið í eitraðra form.', b: 'GG 1436', vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Nýru', h: 'Mest út á sólarhring', x: 'Mest af lyfinu fer út með þvagi á fyrsta sólarhring. Afgangurinn losnar hægt úr vefjum á nokkrum dögum.', b: 'GG 1436', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'milta', n: 'Milta', p: MILTA, hl: 90, lif: ['milta'], m: 'Sníkjudýrin í átfrumunum deyja', an: { h: 'Leishmania í innri líffærum', x: 'Sníkjudýrið býr í átfrumum í innri líffærum, svo sem miltanu. Án meðferðar dregur sýkingin til dauða.', b: 'GG 1423' }, med: { h: 'Varnir sníkjudýrsins bregðast', x: 'Eitraða antímonið truflar efnið sem ver sníkjudýrið gegn oxun. Áður læknuðust yfir 85 af 100. Í Austur-Afríku læknuðust enn um 94%. Með paromomýsíni læknuðust jafn margir á styttri tíma.', b: 'GG 1436', r: ['ssgpm'] } },
    { id: 'onaemi', n: 'Ónæmi', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Gagnslaust á Indlandi', an: { h: 'Lengi aðallyfið', x: 'Antímonlyf hafa verið notuð síðan 1945.', b: 'GG 1435' }, med: { h: 'Sníkjudýrin urðu ónæm', x: 'Á Indlandi hefur ónæmi gert lyfið gagnslaust. Þar eru amfóterisín B og miltefósín notuð. Annars staðar gagnast það enn.', b: 'GG 1423, 1436' } },
    { id: 'hud', n: 'Húð', p: [2.1, 0.2, 0.5], hl: -70, sv: 'blettur', d: 8, m: 'Sár í húð gróa', an: { h: 'Sár í húð', x: 'Sárin gróa oft sjálf á mánuðum en geta skilið eftir ör.', b: 'GG 1423' }, med: { h: 'Líka sprautað í sárið', x: 'Lyfið er gefið í æð eða vöðva, eða því er sprautað beint í sárið.', b: 'GG 1436' } },
  ],
  auka: [
    { id: 'bris', n: 'Bólga í brisi', p: [0.2, 2.2, 0.8], tala: 'Nær allir', h: 'Ensím brissins hækka', x: 'Nær allir fá efnafræðilega bólgu í brisið. Oftast gengur hún til baka, jafnvel þótt meðferð haldi áfram.', b: 'GG 1436' },
    { id: 'hjarta', n: 'Hjartarit breytist', p: HJ, alv: true, tala: 'Sjaldgæfara', h: 'Lengra QT-bil', x: 'Breytingar sjást á hjartariti, einkum hjá þeim sem eru veikir af sýkingunni í innri líffærum.', b: 'GG 1436' },
    { id: 'mergur', n: 'Beinmergur', p: [0.15, 2.2, 0.5], alv: true, tala: 'Algengt', h: 'Færri blóðkorn', x: 'Rauðum og hvítum blóðkornum og blóðflögum getur fækkað.', b: 'GG 1436' },
    { id: 'vodvar', n: 'Vöðvar og liðir', p: LAERI, tala: 'Algengt', h: 'Verkir og slappleiki', x: 'Vöðva- og liðverkir, slappleiki og verkur þar sem sprautað er.', b: 'GG 1436' },
    { id: 'magi', n: 'Ógleði', p: KVID, tala: 'Algengt', h: 'Ógleði og kviðverkir', x: 'Ógleði, kviðverkir og höfuðverkur eru algeng.', b: 'GG 1436' },
  ],
  spurn: [
    { q: 'Hvar breytist lyfið í eitraða formið?', o: ['Inni í sníkjudýrinu', 'Í maganum', 'Í nýrunum', 'Í heilanum'], x: 'Það gerir lyfið skaðminna fyrir okkur.', b: 'GG 1436' },
    { q: 'Hvers vegna er lyfið ekki notað á Indlandi lengur?', o: ['Sníkjudýrin urðu ónæm', 'Það er bannað', 'Það er of dýrt', 'Það skaðar fóstur'], x: 'Þar eru önnur lyf notuð.', b: 'GG 1436' },
  ],
}
