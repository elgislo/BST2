import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d8d0bc', 'Iljarfell'], ['#dcc08c', 'Hælbein'], ['#e8d8c4', 'Kollagen'], ['#c82a2a', 'Rifa'], ['#8a6ab0', 'Bandvefsfruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const iljarfellsbolga: Sjukdomur = {
  id: 'iljarfellsbolga', n: 'Iljarfellsbólga', flokkur: 'gigt', iBlodi: false, lina: 'Slit í sterku bandi undir fætinum veldur hælverk', litur: '#d8a878', leit: 'hælverkur hælspori hæll il plantar fasciitis fasciosis iljarfell sinabreiða fótur hlaup morgunverkur',
  hvar: {
    h: 'Undir hælnum', x: 'Iljarfellið er sterk bandvefsplata frá hælbeininu fram í tær. Smelltu á stað.', b: 'Gr 648–649',
    stadir: [
      { id: 'haell', n: 'Hæll', p: [0.95, -8.8, -0.15], hl: 90, sv: 'blettur', d: 7, m: 'Sárt í fyrstu skrefum', an: { h: 'Festan á hælbeininu', x: 'Hér byrjar iljarfellið, innanvert á hælnum.', b: 'Gr 648' }, med: { h: 'Mesta álagið er hér', x: 'Smáar rifur myndast við festuna og fellið þykknar.', r: ['ilj_rcs', 'ilj_mynd'] } },
      { id: 'il', n: 'Fótboginn', p: [1.0, -8.9, 0.6], hl: -90, sv: 'blettur', d: 8, m: 'Fellið heldur boganum uppi', med: { h: 'Eins og strengur á boga', x: 'Það heldur fremri og aftari enda langbogans saman.', b: 'Gr 649; 148; TG 151' } },
      { id: 'kalfi', n: 'Hásin', p: [0.9, -6.6, -0.2], hl: -90, sv: 'blettur', d: 11, m: 'Stíf hásin', med: { h: 'Togar í sama bein', x: 'Stíf hásin og minni hreyfing í ökkla fylgja oft iljarfellsbólgu. Vöðvar fótarins mælast líka veikari.', r: ['ilj_rcs', 'ilj_yfir'] } },
    ],
  },
  bilun: {
    sena: 'Iljarfell', horn: HORN, lykill: LYKILL,
    heil: { h: 'Fellið strekkist og slaknar', x: 'Þegar hælnum er lyft vefst fellið um tábergið, boginn hækkar og fóturinn verður stífur.', r: ['ilj_rcs'] },
    sjuk: { h: 'Þræðirnir við hælinn eru slitnir', x: 'Þeir raðast óreglulega og fellið þykknar. Í vefjasýnum sést hrörnun en lítil sem engin bólga.', r: ['ilj_vefur', 'ilj_mynd'] },
  },
  framvinda: {
    sena: 'Iljarfell', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Samsíða kollagenþræðir', x: 'Þeir þola mikið tog í hverju skrefi og geyma orku fyrir fráspyrnuna.', b: 'Gr 648–649', r: ['ilj_rcs'] },
      { n: 'Álag', h: 'Togið er meira en fellið þolir', x: 'Hlaup og aukin líkamsþyngd tengjast þessu. Vísbendingar eru líka um miklar stöður. Það er algengast á aldrinum 40–60 ára.', r: ['ilj_yfir'] },
      { n: 'Rifur', h: 'Smárifur við festuna', x: 'Talið er að þær komi hraðar en líkaminn nær að gera við.', r: ['ilj_rcs'] },
      { n: 'Hælverkur', h: 'Verst á morgnana', x: 'Fellið styttist yfir nóttina og er rykkt í sundur í fyrsta skrefinu. Það er um 2 mm þykkara en venjulega.', r: ['ilj_rcs', 'ilj_mynd'] },
      { n: 'Bati', h: 'Hægur en oftast góður', x: 'Eftir hálft ár hafa rúmlega 8 af 10 lagast. Um 1% þarf aðgerð.', r: ['ilj_rcs'] },
    ],
    smatt: 'Nafnið endar á „bólga“ en vefurinn sýnir frekar hrörnun. Verkur í báðum hælum hjá ungu fólki, doði eða hiti á sér aðrar skýringar og þarf skoðun.',
  },
  einkenni: [
    { id: 'morgunn', n: 'Fyrstu skrefin eru sárust', p: [0.95, -8.8, -0.15], x: 'Verkurinn minnkar þegar fóturinn hitnar.', kedja: ['Fellið strekkist snögglega.', 'Það styttist á meðan fóturinn hvíldist.', 'Þræðirnir við hælinn eru rifnir.'], r: ['ilj_rcs'] },
    { id: 'eymsli', n: 'Aumur blettur á hælnum', p: [0.9, -8.9, 0.0], x: 'Hann er innanvert undir hælnum.', kedja: ['Þar festist fellið á beinið.', 'Þar er togið mest.'], b: 'Gr 648', r: ['ilj_rcs'] },
    { id: 'stodur', n: 'Verkur eftir langar göngur', p: [1.0, -8.9, 0.6], x: 'Hann batnar við hreyfingu en versnar aftur við langvarandi álag.', kedja: ['Líkamsþyngdin fletur bogann.', 'Þá togar fellið í hælinn.'], b: 'TG 151', r: ['ilj_rcs'] },
    { id: 'taer', n: 'Sárt að rétta upp tærnar', p: [1.05, -8.9, 1.15], x: 'Hreyfingin strekkir fellið.', kedja: ['Fellið vefst um tábergið.', 'Það er fast í tánum.'], b: 'Gr 648', r: ['ilj_rcs'] },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Sagan og skoðun á hælnum duga oftast.', r: ['ilj_rcs'],
    lidir: [
      { id: 'skodun', n: 'Þreifing og tárétta', heil: 'Engin eymsli.', x: 'Þrýst er innanvert á hælinn og stórutánni rétt upp. Verkur þar passar við iljarfellið.', r: ['ilj_rcs'], s: 0.75 },
      { id: 'omun', n: 'Ómskoðun', heil: 'Fellið er þunnt og jafnt.', x: 'Þykkt yfir 4 mm styður greininguna.', r: ['ilj_mynd'], s: 0.75 },
      { id: 'spori', n: 'Röntgenmynd', heil: 'Stundum sést hælspori án verkja.', x: 'Hælspori sést hjá um helmingi með verkinn en líka hjá mörgum án hans. Hann er því ekki talinn orsökin sjálf.', r: ['ilj_rcs', 'ilj_mynd'], s: 0.75 },
    ],
  },
  kedja: ['Endurtekið tog í fellið', 'Smárifur við hælinn', 'Fellið þykknar og hrörnar', 'Verkur í hverju skrefi'],
  lyf: [{ id: 'ibufen', skref: 'Verkurinn', hlekkur: 3 }],
  inngrip: [
    { id: 'styrkur', n: 'Þung hællyfta', hlekkur: 2, an: 3, med: 6, h: 'Álag sem fellið lagar sig að', x: 'Upprúllað handklæði undir tánum strekkir fellið á meðan hælnum er lyft hægt. Í lítilli rannsókn gekk þetta betur en teygjur eftir þrjá mánuði, en eftir eitt ár var enginn munur.', r: ['ilj_styrk'] },
    { id: 'innlegg', n: 'Innlegg', hlekkur: 0, an: 3, med: 5, h: 'Boginn fær stuðning', x: 'Hugmyndin er að fellið beri minna. Rannsóknum ber ekki saman um hve miklu þetta breytir.', r: ['ilj_yfir'] },
    { id: 'sprauta', n: 'Barksterasprauta', hlekkur: 3, an: 3, med: 4, h: 'Verkurinn dofnar um stund', x: 'Áhrifin endast stutt. Sprautan getur líka rýrt fitupúðann undir hælnum og fellið getur slitnað.', r: ['ilj_rcs', 'ilj_yfir'] },
  ],
  spurn: [
    { q: 'Hvenær er verkurinn oftast verstur?', o: ['Í fyrstu skrefum dagsins', 'Um miðja nótt í svefni', 'Þegar setið er kyrr', 'Í sundi'], x: 'Fellið styttist í hvíld og strekkist svo snögglega.', r: ['ilj_rcs'] },
    { q: 'Hvað sést í vefjasýnum?', o: ['Hrörnun í kollageni', 'Bakteríur', 'Krabbamein', 'Þvagsýrukristallar'], x: 'Bólgufrumur sjást varla þrátt fyrir nafnið.', r: ['ilj_vefur'] },
    { q: 'Hvað gerir iljarfellið?', o: ['Heldur fótboganum uppi', 'Beygir hnéð', 'Dælir blóði', 'Lyftir tánum'], x: 'Það tengir hælinn við tærnar eins og strengur.', b: 'Gr 648–649' },
    { q: 'Er hælspori orsök verkjarins?', o: ['Ekki endilega, margir eru með hann án verkja', 'Já, alltaf', 'Já, en aðeins hjá börnum', 'Hann er ekki til'], x: 'Hann sést hjá um helmingi þeirra sem hafa verkinn.', r: ['ilj_rcs'] },
  ],
  visb: ['Ég er algeng hjá hlaupurum og þeim sem standa mikið.', 'Nafnið segir bólga en þetta er frekar slit.', 'Verkurinn er undir hælnum.', 'Fyrsta skrefið á morgnana er verst.'],
}
