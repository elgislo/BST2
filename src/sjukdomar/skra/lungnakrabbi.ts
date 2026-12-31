import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#9a5ac8', 'Krabbameinsfruma'], ['#a9dcff', 'Loft'], ['#8a7650', 'Tjara úr reyk'], ['#8aa05a', 'Eitill'], ['#ffe04a', 'Vaxtarboð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const lungnakrabbi: Sjukdomur = {
  id: 'lungnakrabbi', n: 'Lungnakrabbamein', flokkur: 'krabbi', lina: 'Mein sem vex oft hljóðlega', litur: '#9a6ad0', leit: 'lung cancer lungnakrabbi reykingar kirtilkrabbamein flöguþekjukrabbamein smáfrumukrabbamein asbest radon egfr hósti blóð',
  hvar: {
    h: 'Í berkjum og lungnavef', x: 'Ekkert annað krabbamein veldur fleiri dauðsföllum í iðnríkjum. Smelltu á stað.', b: 'Ro 505',
    stadir: [
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -90, lif: ['lungu'], m: 'Hér byrjar meinið', an: { h: 'Bifhár hreinsa loftið', x: 'Þekjan í berkjunum er með bifhár sem sópa slími og ryki upp í kok.', b: '435' }, med: { h: 'Miðlægt eða utarlega', x: 'Flöguþekjukrabbamein byrjar oftast í stórri berkju. Kirtilkrabbamein er oftar utar í lunganu.', b: 'Ro 506' } },
      { id: 'eitlar', n: 'Eitlar', p: [0.05, 4.4, 0.4], hl: 90, sv: 'blettur', d: 9, m: 'Fyrsti viðkomustaður', med: { h: 'Frumur berast með sogæðum', x: 'Um fjórðungur er með mein í eitlum í grenndinni við greiningu.', b: 'Ro 505, 509' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Meinvörp', med: { h: 'Fyrstu einkennin geta komið héðan', x: 'Meinvarp í heila getur valdið höfuðverk, rugli eða breyttri hegðun.', b: 'Ro 510', r: ['lung_mur'] } },
      { id: 'bein', n: 'Bein', p: [0.02, 1.4, -0.3], hl: -90, sv: 'blettur', d: 10, m: 'Verkir í beinum', med: { h: 'Meinvörp í beinum', x: 'Um 40 til 53% eru komin með fjarlæg meinvörp þegar meinið finnst.', b: 'Ro 505, 510', r: ['nations20', 'ontario26'] } },
    ],
  },
  bilun: {
    sena: 'Berkjumein', horn: HORN, lykill: LYKILL,
    heil: { h: 'Loftið kemst greiðlega um berkjuna', x: 'Bifhárin slá í takt og færa slímið burt með því sem festist í því.', b: '435' },
    sjuk: { h: 'Meinið vex inn í berkjuna', x: 'Loftið kemst ekki fram hjá. Svæðið fyrir aftan getur fallið saman og sýkst.', b: 'Ro 506' },
  },
  framvinda: {
    sena: 'Berkjumein', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þekja með bifhárum', x: 'Háar frumur í einu lagi. Slímið grípur ryk og bifhárin bera það upp.', b: '435' },
      { n: 'Erting', h: 'Þekjan breytir um gerð', x: 'Eftir áralangar reykingar geta flatar frumur í mörgum lögum komið í stað bifháranna. Þær þola meira en hreinsa ekki.', b: 'Ro 506, 507' },
      { n: 'Misvöxtur', h: 'Frumurnar verða óreglulegar', x: 'Stökkbreytingar safnast upp. Lengi getur meinið setið eingöngu í þekjunni, oft í mörg ár, og sést þá ekki á röntgenmynd.', b: 'Ro 505–507' },
      { n: 'Mein', h: 'Berkjan lokast', x: 'Frumurnar brjótast í gegnum grunnhimnuna og vaxa bæði inn í berkjuna og út í lungað.', b: 'Ro 506, 507' },
      { n: 'Dreifing', h: 'Eitlar og fjarlæg líffæri', x: 'Frumur fara með sogæðum í eitla og með blóði í heila, lifur og bein.', b: 'Ro 506, 509, 510' },
    ],
    smatt: 'Myndin sýnir flöguþekjukrabbamein í stórri berkju. Kirtilkrabbamein er algengasta gerðin og byrjar oftar utar í lunganu.',
  },
  einkenni: [
    { id: 'hosti', n: 'Langvarandi hósti', p: [0.05, 4.9, 0.5], x: 'Hósti sem fer ekki eða breytist. Stundum kemur blóð með.', kedja: ['Meinið ertir hóstaviðtaka í berkjunni.', 'Það vex inn í holrýmið og særir slímhúðina.', 'Frumur skipta sér án stjórnar.'], b: 'Ro 510; Gu 473; 451', r: ['lung_mur'] },
    { id: 'lungnabolga', n: 'Endurtekin lungnabólga', p: [-0.95, 4.3, 0.45], x: 'Hún kemur aftur á sama stað.', kedja: ['Slím og bakteríur safnast fyrir.', 'Loftið kemst ekki þangað.', 'Meinið lokar berkjunni.'], b: 'Ro 506, 510' },
    { id: 'haesi', n: 'Hæsi', p: [0.05, 5.5, 0.55], x: 'Röddin verður hás án þess að um kvef sé að ræða.', kedja: ['Raddböndin hreyfast ekki eðlilega.', 'Taugin til þeirra liggur um brjóstholið.', 'Meinið þrýstir á hana.'], b: 'Ro 510; Gr 221' },
    { id: 'thyngd', n: 'Þyngdartap og þreyta', p: [0.3, 2, 0.8], x: 'Líkaminn léttist án þess að reynt sé.', kedja: ['Matarlystin minnkar og efnaskiptin breytast.', 'Meinið og ónæmiskerfið losa boðefni.', 'Sjúkdómurinn er oft kominn nokkuð á veg.'], b: '451; Ro 208' },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Myndir sýna hnút eða skugga. Sýni úr honum segir hvaða gerð þetta er.', b: 'Ro 505, 506',
    lidir: [
      { id: 'ts', n: 'Tölvusneiðmynd', heil: 'Engir grunsamlegir hnútar.', x: 'Sýnir stærð meinsins og hvort eitlar eru stækkaðir. Hún finnur minni hnúta en venjuleg röntgenmynd.', r: ['lung_mur'], s: 1 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Eðlileg þekja.', x: 'Smásjá sýnir gerðina. Hún ræður miklu um meðferðina.', b: 'Ro 505, 509', s: 1 },
      { id: 'gen', n: 'Genapróf á meininu', heil: 'Á ekki við.', x: 'Leitað er að breytingum eins og í EGFR og ALK. Þær eru algengari hjá þeim sem hafa aldrei reykt.', b: 'Ro 505, 509', r: ['lung_mur'], s: 0.6 },
    ],
  },
  kedja: ['Efni í reyk eða umhverfi skemma DNA', 'Stökkbreytingar safnast upp í þekjunni', 'Vaxtarboð hætta að slökkva á sér', 'Meinið lokar berkju og dreifist'],
  lyf: [],
  inngrip: [
    { id: 'adgerd', n: 'Skurðaðgerð', hlekkur: 3, an: 3, med: 5, h: 'Lungnablaðið með meininu er tekið', x: 'Þetta getur læknað ef meinið hefur ekki dreift sér. Smáfrumukrabbamein hefur nær alltaf dreift sér við greiningu og er því sjaldnast skorið.', b: 'Ro 505, 510' },
    { id: 'egfr', n: 'EGFR-hemill', hlekkur: 2, an: 4, med: 6, h: 'Slökkt á föstum rofa', x: 'Í sumum meinum er viðtakinn EGFR stökkbreyttur og sendir stöðugt boð um vöxt. Lyfið sest í hann að innanverðu og stöðvar boðin. Það virkar aðeins ef breytingin er til staðar.', b: 'GG 51, 163; Ro 510', r: ['lung_mur'] },
  ],
  spurn: [
    { q: 'Af hverju finnst lungnakrabbamein oft seint?', o: ['Það veldur litlum einkennum framan af', 'Það sést aldrei á myndum', 'Það vex aðeins í beinum', 'Það byrjar alltaf í báðum lungum'], x: 'Oft er meinið búið að dreifa sér þegar einkenni koma.', b: 'Ro 510' },
    { q: 'Hvaða gerð er algengust hjá þeim sem hafa aldrei reykt?', o: ['Kirtilkrabbamein', 'Smáfrumukrabbamein', 'Flöguþekjukrabbamein', 'Sortuæxli'], x: 'Um 15–20% lungnakrabbameina í heiminum greinast hjá fólki sem hefur ekki reykt.', b: 'Ro 505', r: ['lung_mur'] },
    { q: 'Hvað kemur fyrst þegar berkjuþekjan ertist lengi?', o: ['Flatar frumur koma í stað bifhára', 'Meinvarp í heila', 'Berkjan lokast alveg', 'Eitlarnir hverfa'], x: 'Næst geta komið misvöxtur og svo krabbamein.', b: 'Ro 506, 507' },
    { q: 'Hvað gerist fyrir aftan berkju sem lokast?', o: ['Lungað getur fallið saman og sýkst', 'Lungað þenst út og styrkist', 'Hjartað færist í hina hliðina', 'Bifhárin verða fleiri'], x: 'Loftið kemst ekki inn og slímið ekki út.', b: 'Ro 506' },
  ],
  visb: ['Það getur verið einkennalaust árum saman.', 'Hósti sem fer ekki er algeng vísbending.', 'Reykingar eru stærsti áhættuþátturinn en þetta kemur líka hjá öðrum.', 'Meinið getur lokað berkju svo hluti lungans fellur saman.'],
}
