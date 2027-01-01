import type { Lyfjagogn } from '../gerd'
import { MUNN } from '../aukaverkanir'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#c0ffa0'

export const everolimus: Lyfjagogn = {
  id: 'everolimus', n: 'Everólímus', efni: 'Everólímus', flokkur: 'krabbi', lina: 'Nýrnakrabbamein og líffæraígræðsla', litur: LYF,
  systur: [['Sírólímus', 'Temsírólímus'], 'GG 1743'],
  ferd: [
    { ...munnur('Töflur', 'Lyfið er tekið inn.'), b: '462; GG 1744' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Lyfið frásogast úr þörmunum.', b: 'GG 1744', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'CYP3A4 brýtur það niður', x: 'Ensímið CYP3A4 brýtur lyfið niður. Lyf sem hemja eða örva CYP3A4 breyta því mikið hve mikið verður af því í blóðinu.', b: 'GG 1744', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { ...hjarta(' Það helmingast á um 30 klukkutímum.'), b: '367; GG 1744' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'mtor', n: 'mTOR', p: [0.25, 3.8, 0.6], hl: -90, lif: [], m: 'Fruman hættir að vaxa', an: { h: 'Vaxtarboð', x: 'Vaxtarþættir eins og insúlín virkja boðleið sem endar í ensíminu mTOR. Það eykur prótínsmíði og vöxt frumunnar. Í mörgum krabbameinum er þessi leið of virk.', b: 'GG 1743, 1744' }, med: { h: 'mTOR lokast', x: 'Lyfið binst prótíninu FKBP12 og saman hindra þau mTOR. Fruman hættir að vaxa og skipta sér, færri nýjar æðar myndast og fleiri frumur deyja.', b: 'GG 1744' } },
    { id: 'nyru', n: 'Nýru', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], m: 'Lengra líf', an: { h: 'Nýrnakrabbamein', x: 'Sumir fá nýrnakrabbamein sem vex áfram þrátt fyrir lyf sem hindra æðamyndun.', b: 'GG 1744' }, med: { h: 'Betra en lyfleysa', x: 'Hjá þeim lengdi lyfið líf borið saman við lyfleysu. Í rannsókn á fólki með nýrnakrabbamein sem önnur lyf höfðu brugðist versnaði sjúkdómurinn hjá 37% á lyfinu en 65% á lyfleysu, og rannsókninni var hætt snemma.', b: 'GG 1744', r: ['everrcc'] } },
    { id: 'onaemi', n: 'Ónæmiskerfið', p: [0.95, 2.75, 0.2], hl: 90, lif: ['milta'], m: 'Hindrar höfnun', an: { h: 'Höfnun líffæris', x: 'Eftir ígræðslu ræðst ónæmiskerfið á nýja líffærið.', b: 'GG 1006' }, med: { h: 'Eitilfrumur fjölga sér ekki', x: 'Lyfið hindrar að eitilfrumur fjölgi sér og dregur þannig úr höfnun.', b: 'GG 1006, 1013' } },
  ],
  auka: [
    { id: 'munnur', n: 'Munnsár', p: MUNN, tala: '30 til 50 af 100', h: 'Slímhúðarbólga', x: 'Sár í munni og slímhúð eru meðal algengustu aukaverkananna. Útbrot, blóðleysi og þreyta eru jafnalgeng.', b: 'GG 1745' },
    { id: 'lungu', n: 'Lungu', p: [0.75, 3.9, 0.4], alv: true, tala: 'Um 8 af 100', h: 'Íferðir í lungum', x: 'Bólga getur komið í lungnavef. Hósti og mæði eru merki um það.', b: 'GG 1745' },
    { id: 'sykur', n: 'Blóðsykur og blóðfita', p: [0.2, 2.2, 0.8], tala: 'Sjaldnar', h: 'Hækkar', x: 'Blóðsykur og þríglýseríð geta hækkað.', b: 'GG 1745' },
  ],
  spurn: [
    { q: 'Við hvaða prótín binst everólímus til að hindra mTOR?', o: ['FKBP12', 'Kalsíneurín', 'BTK', 'Túbúlín'], x: 'Saman hindra þau mTORC1.', b: 'GG 1744' },
  ],
}
