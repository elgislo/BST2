import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d09aa8', 'Risafruma'], ['#5a8ae0', 'Heil eitilfruma'], ['#d88848', 'Heilt sýrukorn'], ['#9a58b0', 'Illkynja B-fruma'], ['#88a878', 'Sogæð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const eitilkrabbamein: Sjukdomur = {
  id: 'eitilkrabbamein', n: 'Eitilkrabbamein', flokkur: 'krabbi', lina: 'Eitilfrumur vaxa stjórnlaust og eitlar stækka án verkja', litur: '#9a58b0', leit: 'eitlakrabbamein lymphoma Hodgkin non-Hodgkin NHL eitlar hnútur á hálsi nætursviti Reed-Sternberg CD20 B-frumur',
  hvar: {
    h: 'Í eitlum um allan líkamann', x: 'Hodgkin er ein gerð. Allar hinar kallast einu nafni önnur eitilkrabbamein. Smelltu á stað.', b: 'Ro 430, 440, 442; 426',
    stadir: [
      { id: 'hals', n: 'Eitlar á hálsi', p: [0.35, 5.25, 0.55], hl: 90, sv: 'blettur', d: 9, m: 'Verkjalaus hnútur', an: { h: 'Síustöðvar', x: 'Vessi rennur í gegn og eitilfrumur leita að sýklum.', b: 'Gr 30' }, med: { h: 'Algengt fyrsta merki', x: 'Hodgkin byrjar oftast í einum eitli eða einni eitlakeðju, gjarnan á hálsi eða í miðmæti.', b: 'Ro 440, 442; 426', r: ['eit_hodgkin'] } },
      { id: 'midmaeti', n: 'Miðmæti', p: [-0.05, 4.1, 0.5], hl: -90, sv: 'blettur', d: 9, m: 'Á milli lungnanna', med: { h: 'Getur orðið stórt', x: 'Eitlar hér geta vaxið mikið áður en nokkuð finnst.', r: ['eit_hodgkin'] } },
      { id: 'mergur', n: 'Beinmergur', p: [0.95, -2.6, 0.35], hl: 90, sv: 'blettur', d: 9, m: 'Dreifing', med: { h: 'Oft með frá byrjun', x: 'Í hnútóttu eitilkrabbameini, einni af algengari gerðunum, eru frumur nær alltaf komnar í merginn við greiningu.', b: 'Ro 435' } },
    ],
  },
  bilun: {
    sena: 'Eitillinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Skipulag í eitlinum', x: 'B-frumur eru í hnútum yst en T-frumur innar. Þær fjölga sér þegar sýkill finnst og hætta svo.', b: 'Ro 428' },
    sjuk: { h: 'Tvær ólíkar myndir', x: 'Í Hodgkin eru fáar risafrumur innan um fjölda heilla frumna. Í hinum fyllist eitillinn oftast af frumum sem eru allar eins.', b: 'Ro 435, 440, 441' },
  },
  framvinda: {
    sena: 'Eitillinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Eitill að störfum', x: 'Eitill getur bólgnað í sýkingu en minnkar aftur þegar hún er búin.', b: '415; Ro 428' },
      { n: 'Breyting', h: 'Ein B-fruma fer úr skorðum', x: 'Allar æxlisfrumurnar eru komnar af henni. Epstein-Barr-veiran á þátt í sumum gerðum.', b: 'Ro 441, 442' },
      { n: 'Vöxtur', h: 'Eitillinn stækkar', x: 'Risafrumur Hodgkin senda boð sem laða að heilar frumur og þær hjálpa þeim að lifa.', b: 'Ro 442' },
      { n: 'Dreifing', h: 'Í röð eða á víð og dreif', x: 'Hodgkin fer frá einum eitli í þann næsta. Hin finnast oft á mörgum stöðum í einu.', b: 'Ro 440, 442' },
      { n: 'Langt gengið', h: 'Báðum megin þindar', x: 'Milta, lifur og beinmergur geta verið með. Hiti, nætursviti og þyngdartap verða algengari.', b: 'Ro 441, 442', r: ['eit_hodgkin'] },
    ],
    smatt: 'Bólgnir eitlar eru langoftast vegna sýkingar. Hnútur sem minnkar ekki eða stækkar án skýringar þarf skoðun.',
  },
  einkenni: [
    { id: 'hnutur', n: 'Verkjalaus hnútur', p: [0.35, 5.25, 0.6], x: 'Oft á hálsi eða í holhönd.', kedja: ['Eitillinn er orðinn stór.', 'Hann fyllist af frumum.', 'B-fruma fjölgar sér stjórnlaust.'], b: 'Ro 435, 442; 426' },
    { id: 'sviti', n: 'Nætursviti og hiti', p: [0.1, 7.5, 0.75], x: 'Þetta, ásamt þyngdartapi, eru kölluð B-einkenni.', kedja: ['Hitastillir líkamans fer upp.', 'Boðefni frá frumunum berast með blóðinu.', 'Meinið er oft útbreitt.'], b: 'Ro 442', r: ['eit_hodgkin'] },
    { id: 'kladi', n: 'Kláði um allan líkamann', p: [1.5, 2.2, 0.5], x: 'Getur komið á undan öðru í Hodgkin þótt ekkert sjáist á húðinni.', kedja: ['Engin útbrot skýra kláðann.', 'Meinið er annars staðar í líkamanum.'], b: 'Ro 442', r: ['eit_hodgkin'] },
    { id: 'throti', n: 'Þreyta', p: [0.25, 6.8, 0.7], x: 'Blóðleysi getur átt þátt í henni.', kedja: ['Vefir fá minna súrefni.', 'Rauðkornum fækkar.', 'Sjúkdómurinn er útbreiddur.'], b: 'Ro 442; 426' },
  ],
  maeling: {
    h: 'Hvernig þekkist gerðin?', x: 'Sýni úr eitli sker úr. Blóðprufa dugar ekki.', b: 'Ro 442',
    lidir: [
      { id: 'syni', n: 'Sýni úr eitli', heil: 'Skýrir hnútar af B-frumum.', x: 'Risafrumur með tvo spegilkjarna benda á Hodgkin. Þær heita Reed-Sternberg-frumur.', b: 'Ro 440, 441', s: 0.75 },
      { id: 'cd', n: 'Merki á frumunum', heil: 'Blanda af ólíkum frumum.', x: 'Dæmigerðar risafrumur bera CD15 og CD30. Flest önnur eitilkrabbamein úr B-frumum bera CD20.', b: 'Ro 435, 436, 440', s: 0.75 },
      { id: 'pet', n: 'PET-skanni', heil: 'Eitlar lýsa ekki.', x: 'Merktur sykur safnast í virkar æxlisfrumur. Myndin sýnir hvaða eitlar eru með og hvort meðferð virkar.', r: ['eit_hodgkin'], s: 1 },
    ],
  },
  kedja: ['B-fruma breytist', 'Hún fjölgar sér stjórnlaust', 'Eitillinn stækkar', 'Meinið fer í fleiri eitla og líffæri'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 1 }, { id: 'rituximab', skref: 'Drápið', hlekkur: 1 }],
  inngrip: [
    { id: 'blanda', n: 'Lyfjablanda', hlekkur: 1, an: 3, med: 6, h: 'Frumur í skiptingu drepast', x: 'Hodgkin læknast oft með blöndu lyfja, stundum með geislum. Nær allir lifa í fimm ár ef meinið finnst snemma.', b: 'Ro 442', r: ['eit_hodgkin'] },
    { id: 'cd20', n: 'Mótefni gegn CD20', hlekkur: 1, an: 3, med: 5, h: 'Virkar á aðra gerðina', x: 'Mótefnið grípur í CD20 á B-frumum. Dæmigerðar risafrumur í Hodgkin bera það sjaldan eða lítið og þar er meðferðin því önnur.', b: 'Ro 435, 440; GG 1746', r: ['eit_greining'] },
  ],
  spurn: [
    { q: 'Hvaða fruma einkennir Hodgkin?', o: ['Risafruma með tvo spegilkjarna', 'Rauðkorn án kjarna', 'Taugafruma', 'Fitufruma'], x: 'Hún heitir Reed-Sternberg-fruma og er komin af B-frumu.', b: 'Ro 440, 441' },
    { q: 'Hvernig dreifist Hodgkin oftast?', o: ['Frá eitli til næsta eitils', 'Beint í heila', 'Með svita', 'Aðeins í húð'], x: 'Hin eitilkrabbameinin finnast oftar á mörgum stöðum í einu.', b: 'Ro 440, 442' },
    { q: 'Hvernig er hnúturinn oftast?', o: ['Verkjalaus', 'Mjög aumur', 'Sjóðheitur', 'Fullur af grefti'], x: 'Aumir eitlar eru oftar vegna sýkingar.', b: 'Ro 428, 442' },
    { q: 'Á hvaða merki á B-frumum sest rítúxímab?', o: ['CD20', 'CD4', 'Insúlínviðtaka', 'Hemóglóbín'], x: 'Flest eitilkrabbamein úr B-frumum bera það.', b: 'Ro 435; GG 1746' },
  ],
  visb: ['Hnútur á hálsinum minnkar ekki.', 'Ég svitna á nóttunni og hef lést.', 'B-fruma fer úr skorðum.', 'Reed-Sternberg-frumur sjást í sýni úr eitli.'],
}
