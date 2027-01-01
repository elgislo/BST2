import type { Lyfjagogn } from '../gerd'

export const yfirbordsefni: Lyfjagogn = {
  id: 'yfirbordsefni', n: 'Yfirborðsspennuefni', efni: 'Fosfólípíð og prótín úr lungum dýra', flokkur: 'ondun', lina: 'Við öndunarnauð fyrirbura', litur: '#e8b0a0', stadbundid: 'Efnið verkar í lungnablöðrunum', ekkiBlod: true,
  systur: [['Poractant alfa', 'Beractant'], 'RD 380', ['yfirblmic']],
  ferd: [
    { id: 'lungu', n: 'Lungu', h: 'Beint í lungun', x: 'Efnið er sett um slöngu eða mjóan legg niður í barkann. Þaðan dreifist það innan á lungnablöðrurnar.', r: ['yfirbleg'], vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'blodrur', n: 'Lungnablöðrur', h: 'Yfirborðsspennan minnkar', x: 'Í lungnablöðrunum myndast venjulega efni sem dregur úr yfirborðsspennu vökvans sem klæðir þær. Fyrirburar hafa oft of lítið af því, svo blöðrurnar falla saman við útöndun. Efnið sem er gefið tekur við hlutverkinu.', b: 'Gu 468; RD 380', vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lungu', n: 'Lungun', p: [0.5, 4.4, 0.6], hl: 95, sv: 'blettur', d: 9, m: 'Lungun haldast opin', an: { h: 'Öndunarnauð', x: 'Efnið byrjar ekki að myndast fyrr en á 6. til 7. mánuði meðgöngu. Barn sem fæðist fyrir þann tíma á erfitt með að halda lungnablöðrunum opnum og þreytist við að anda.', b: 'Gu 468, 1022' }, med: { h: 'Betri öndun', x: 'Súrefni í blóði batnar strax og barnið þarf minni hjálp frá öndunarvél.', r: ['yfirbcoch'] }, lif: [] },
    { id: 'loft', n: 'Loftleki', p: [0.8, 4.1, 0.5], hl: 70, m: 'Um helmingi færri fá loftbrjóst', an: { h: 'Loft lekur út', x: 'Þegar lungun eru stíf þarf öndunarvélin að blása fast. Þá getur loft lekið út úr lungunum í brjóstholið.', r: ['yfirbcoch'] }, med: { h: 'Færri loftbrjóst', x: 'Í 13 slembirannsóknum fengu um helmingi færri börn loftbrjóst þegar þau fengu efnið.', r: ['yfirbcoch'] }, lif: [] },
    { id: 'lif', n: 'Lífslíkur', p: [0.25, 3.8, 0.6], hl: 80, m: 'Færri dóu', med: { h: 'Færri dauðsföll', x: 'Í sömu rannsóknum dóu um þriðjungi færri nýburar þegar þeir fengu efnið.', r: ['yfirbcoch'] }, lif: [] },
  ],
  auka: [
    { id: 'gjof', n: 'Við gjöfina', p: [0.05, 6.4, 0.7], tala: 'Ekki lýst', h: 'Lítið lýst í heimildunum', x: 'Rannsóknirnar sem hér er vísað í bera saman áhrif og aðferðir við gjöf, en segja lítið um aukaverkanir.', r: ['yfirbcoch'] },
  ],
  spurn: [
    { q: 'Af hverju falla lungnablöðrur fyrirbura saman?', o: ['Þá vantar efni sem dregur úr yfirborðsspennu', 'Lungun eru of stór', 'Þá vantar rauðkorn', 'Barkinn er lokaður'], x: 'Efnið byrjar ekki að myndast fyrr en á 6. til 7. mánuði meðgöngu.', b: 'Gu 468' },
    { q: 'Hvað gerist við loftleka þegar efnið er gefið?', o: ['Loftbrjóstum fækkar um nær helming', 'Loftbrjóstum fjölgar', 'Engin breyting', 'Loftleki hverfur alveg'], x: 'Lungun verða mýkri og öndunarvélin þarf að blása minna.', r: ['yfirbcoch'] },
  ],
}
