import { MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const penisillin: Lyfjagogn = {
  id: 'penisillin', n: 'Penisillín V', efni: 'Fenoxýmetýlpenisillín', flokkur: 'syking', lina: 'Hálsbólga af völdum baktería', litur: '#ffd27a',
  systur: [['Flúkloxasillín', 'Bensýlpenisillín', 'Bensatínbensýlpenisillín', 'Prókaínbensýlpenisillín', 'Kloxasillín', 'Díkloxasillín', 'Oxasillín', 'Nafsillín'], 'RD 128, 664; GG 1482'],
  ferd: [
    { ...munnur('Lyfið er gleypt', 'Penisillín G eyðileggst í súrum magasafa. Penisillín V þolir sýruna betur og er því gefið í töflum.', undefined), b: '462; GG 1483' },
    { id: 'tharmar', n: 'Þarmar', h: 'Betra frásog en penisillín G', x: 'Í blóðið kemst tvisvar til fimm sinnum meira en af penisillíni G í sama skammti. Matur getur dregið úr frásoginu.', b: 'GG 1483', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Það dreifist um líkamann eins og penisillín G.'), b: '367; GG 1483' },
    { id: 'hals', n: 'Hálsinn', h: 'Keðjukokkar í kokinu', x: 'Streptococcus pyogenes veldur flestum bakteríusýkingum í hálsi og er enn næmur fyrir penisillíni.', b: 'GG 1482, 1489', vegur: 'lungu', merki: 'Hálsinn', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun dæla lyfinu út', x: 'Nýrnapíplurnar seyta penisillíni í þvagið og það helmingast á um hálftíma.', b: '513; GG 1483', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið festist í ensíminu', x: 'Penisillín líkist enda þráðanna sem PBP-ensímið tengir saman. Ensímið grípur það í misgripum og getur ekki sleppt. Veggurinn fær engin krosstengi og bakterían springur.', r: ['tipper', 'pbpbygg'], an: ['Ensímið saumar vegginn saman', 'PBP-ensím tengja sykurþræði frumuveggjarins saman með stuttum krosstengjum. Frumur okkar hafa engan slíkan vegg.', undefined, ['murein', 'pbpbygg']], lykill: [['#ff9f5a', 'Lausir þræðir'], ['#4fd0e0', 'Krosstengi'], ['#ffd24a', 'Amoxicillín, ekki penisillín V']], smatt: 'Myndin sýnir amoxicillín, ekki penisillín V. Hér er raunveruleg bygging PBP3 úr Pseudomonas aeruginosa með amoxicillíni, systurlyfi. Penisillín V sest á sama serín.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'amoxicillin', teg: 'ensim', skali: 0.95, litir: ['#7fae6a', '#34582c', '#c8e0b0'], n: ['PBP3', [0.8, 1.55, 0.4], 50], inn: ['#ff9f5a', 'Lausir þræðir'], ut: ['#4fd0e0', 'Krosstengi'], lyf: ['Amoxicillín, ekki penisillín V', -120], fra: [-2.9, 1.9, 0.8], til: [3.2, 0.2, 0.9] },
  ahrif: [
    { id: 'hals', n: 'Háls', p: [0, 6.0, 0.6], hl: 90, m: 'Keðjukokkum fækkar', an: { h: 'Bakteríur í kokinu', x: 'Keðjukokkar valda bólgu og verk í hálsi og hálskirtlum.', b: 'GG 1489' }, med: { h: 'Veggur kokkanna brestur', x: 'Penisillín G og V eru mjög virk gegn gram-jákvæðum kokkum sem eru næmir.', b: 'GG 1482' } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Ofnæmi', p: [0.05, 5.5, 0.55], alv: true, h: 'Útbrot eða ofnæmislost', x: 'Ónæmiskerfið getur brugðist við penisillíni. Í verstu tilfellum þrengjast öndunarvegir og blóðþrýstingur fellur. Þá er hringt í 112.', b: '425', r: ['penofnaemi'] },
    { id: 'nidur', n: 'Niðurgangur', p: MAGI, h: 'Þarmaflóran breytist', x: 'Lyfið drepur næmar bakteríur í þörmunum. Flóran jafnar sig oftast eftir meðferð en stundum fjölgar Clostridioides difficile.', b: 'GG 1493' },
  ],
  spurn: [
    { q: 'Af hverju er penisillín V gefið í töflum frekar en penisillín G?', o: ['Það þolir magasýruna betur', 'Það er sterkara á veirur', 'Það brotnar ekki niður í nýrum', 'Það fer ekki í blóðið'], x: 'Penisillín G eyðileggst í súrum magasafa.', b: 'GG 1483' },
  ],
}
