import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#963f3a', 'Vöðvalag'], ['#b87068', 'Slímhúð'], ['#7c5630', 'Hægðir'], ['#4cb088', 'Baktería'], ['#c0b0d8', 'Daufkyrningur'], ['#b0a048', 'Gröftur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const sarpabolga: Sjukdomur = {
  id: 'sarpabolga', n: 'Sarpabólga', flokkur: 'melting', lina: 'Litlir pokar á ristlinum bólgna', litur: '#c88a5a', leit: 'diverticulitis diverticulosis sarpar ristilsarpar pokar ristill kviðverkur vinstra megin trefjar bugðuristill ígerð',
  hvar: {
    h: 'Oftast í bugðuristli, neðst til vinstri', x: 'Sarpar eru litlir pokar sem bunga út úr ristlinum. Margir fá þá með aldrinum og flestir finna aldrei fyrir þeim. Smelltu á stað.', b: 'Ro 586; Gr 327',
    stadir: [
      { id: 'bugduristill', n: 'Bugðuristill', p: [0.5, -0.45, 0.55], hl: 90, sv: 'blettur', d: 12, m: 'Hér er þrýstingurinn mestur', an: { h: 'Þrengsti hluti ristilsins', x: 'Vöðvarnir þjappa hægðum áfram í átt að endaþarminum.', b: 'Gr 327' }, med: { h: 'Sarpur stíflast og bólgnar', x: 'Verkurinn kemur þess vegna oftast neðst vinstra megin í kviðinn.', b: 'Gr 327', r: ['sarp_bro'] } },
      { id: 'blada', n: 'Þvagblaðra', p: [0.1, -0.35, 0.6], hl: -90, lif: ['thvagbladra'], m: 'Göng geta myndast á milli', med: { h: 'Bólgan getur náð hingað', x: 'Í sjaldgæfum tilfellum opnast göng, fistill, á milli ristils og blöðru. Þá berast bakteríur í þvagið.', b: 'Gr 327' } },
      { id: 'lifhimna', n: 'Lífhimna', p: [-0.55, 0.75, 0.6], hl: -90, sv: 'blettur', d: 12, m: 'Í hættu ef sarpur rofnar', med: { h: 'Gröftur getur lekið út', x: 'Oftast lokast hann af í ígerð við ristilinn. Berist hann um allan kviðinn verður lífhimnubólga.', b: 'Ro 586; Gr 327' } },
    ],
  },
  bilun: {
    sena: 'Sarpar', horn: HORN, lykill: LYKILL,
    heil: { h: 'Slímhúðin helst innan við vöðvann', x: 'Æðar fara í gegnum vöðvalagið á nokkrum stöðum. Þar er veggurinn veikastur.', b: 'Ro 586' },
    sjuk: { h: 'Poki með þröngum hálsi stíflast', x: 'Veggur sarpsins er þunnur því vöðvann vantar. Bakteríur lokast inni og bólgan nær fljótt í gegn.', b: 'Ro 586; Gr 327' },
  },
  framvinda: {
    sena: 'Sarpar', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Sléttur veggur', x: 'Hægðir renna hjá og þrýstingurinn helst lágur.', b: 'Gr 327' },
      { n: 'Þrýstingur', h: 'Harðar hægðir og kröftugir samdrættir', x: 'Ristillinn lokast í hólf og þrýstingurinn í þeim hækkar. Lítið af trefjum í fæðu tengist þessu.', b: 'Ro 586; 483' },
      { n: 'Sarpar', h: 'Slímhúðin bungar út um veiku staðina', x: 'Pokarnir eru oftast 0,5–1 cm. Um helmingur fólks yfir sextugu í vestrænum löndum er með þá.', b: 'Ro 586' },
      { n: 'Bólga', h: 'Hálsinn á einum sarpi lokast', x: 'Bakteríur fjölga sér í pokanum og daufkyrningar streyma að. Verkur og hiti fylgja.', b: 'Gr 327; Ro 586', r: ['sarp_bro'] },
      { n: 'Rof', h: 'Gat kemur á þunnan vegginn', x: 'Oft myndast ígerð við ristilinn. Fæstir fá svo alvarlega bólgu: hjá um 85% er hún án fylgikvilla.', b: 'Ro 586', r: ['sarp_bro'] },
    ],
    smatt: 'Sarpar án bólgu eru ekki veikindi í sjálfu sér. Mikill verkur um allan kviðinn, harður kviður, hár hiti eða mikið blóð í hægðum er bráðatilvik.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur neðst vinstra megin', p: [0.65, -0.3, 0.8], x: 'Kemur oft skyndilega og getur verið mikill.', kedja: ['Taugar í lífhimnunni ertast.', 'Bólgan nær út í gegnum vegg sarpsins.', 'Sarpurinn er stíflaður.'], b: 'Gr 327', r: ['sarp_bro', 'sarp_pee'] },
    { id: 'hiti', n: 'Hiti', p: [0.1, 7.45, 0.75], x: 'Fylgir oft bólgunni.', kedja: ['Boðefni hækka stillinguna í undirstúkunni.', 'Átfrumur og daufkyrningar losa boðefni.', 'Bakteríur fjölga sér í sarpinum.'], b: 'Gr 327; 500', r: ['sarp_bro'] },
    { id: 'ogledi', n: 'Ógleði', p: [0.6, 2.5, 0.85], x: 'Matarlystin minnkar.', kedja: ['Hreyfingar í meltingarveginum raskast.', 'Taugaboð berast frá bólgnum ristli.', 'Bólga er í kviðnum.'], r: ['sarp_bro'] },
    { id: 'haegdir', n: 'Breyttar hægðir', p: [-0.35, -0.65, 0.6], x: 'Ýmist harðlífi eða niðurgangur.', kedja: ['Hægðir fara of hægt eða of hratt.', 'Bugðuristillinn hreyfist óreglulega.', 'Veggurinn er bólginn og stífur.'], b: 'Ro 586–587; 483' },
  ],
  maeling: {
    h: 'Mynd sýnir sarpinn og umhverfi hans', x: 'Fleira getur valdið svipuðum verk. Myndin sker úr um það.', b: 'Gr 327', r: ['sarp_bro'],
    lidir: [
      { id: 'ts', n: 'Tölvusneiðmynd', heil: 'Þunnur ristilveggur og hrein fita í kring.', x: 'Sýnir bólginn vegg, ígerð eða loft utan við ristilinn. Hún finnur nær öll tilfelli.', b: 'Gr 327', r: ['sarp_bro'], s: 1 },
      { id: 'blod', n: 'Hvít blóðkorn', heil: 'Fjöldinn er innan viðmiða.', x: 'Þeim fjölgar oft í blóðinu þegar líkaminn berst við bakteríurnar.', r: ['sarp_bro'], s: 0.6 },
      { id: 'speglun', n: 'Ristilspeglun', heil: 'Slétt slímhúð.', x: 'Er oft gerð nokkrum vikum eftir bólguna, þegar hún er gengin yfir, til að útiloka krabbamein.', r: ['sarp_pee'], s: 0.4 },
    ],
  },
  kedja: ['Þrýstingur í ristlinum er hár', 'Slímhúðin bungar út og verður að sarpi', 'Hálsinn stíflast og bakteríur fjölga sér', 'Bólgan getur rofið vegginn'],
  lyf: [],
  inngrip: [
    { id: 'trefjar', n: 'Trefjar í fæðu', hlekkur: 0, an: 2, med: 5, h: 'Hægðirnar verða mýkri', x: 'Trefjar draga í sig vatn. Þá þarf minni þrýsting til að koma hægðunum áfram. Sarpar sem eru komnir hverfa samt ekki og óvíst er hve vel trefjar verja þá fyrir bólgu.', b: 'Ro 586–587; 482, 483' },
    { id: 'syklalyf', n: 'Sýklalyf', hlekkur: 2, an: 3, med: 6, h: 'Bakteríunum í sarpinum fækkar', x: 'Væg bólga gengur oft yfir án þeirra. Þau eru frekar notuð þegar fólk er með aðra sjúkdóma, veiklað ónæmiskerfi eða fylgikvilla.', b: 'Ro 587', r: ['sarp_bro'] },
    { id: 'adgerd', n: 'Hluti ristilsins tekinn', hlekkur: 3, an: 4, med: 7, h: 'Veiki búturinn fer', x: 'Heilu endarnir eru saumaðir saman. Það er gert ef sarpur rofnar illa eða einkennin lagast ekki.', b: 'Gr 327', r: ['sarp_bro'] },
  ],
  spurn: [
    { q: 'Af hverju er veggur sarps svona þunnur?', o: ['Vöðvalagið vantar að mestu', 'Slímhúðin er horfin', 'Bakteríur hafa étið æðarnar', 'Hann er gerður úr beini'], x: 'Slímhúðin bungar út um bil í vöðvanum.', b: 'Ro 586' },
    { q: 'Hvar í ristlinum eru sarpar algengastir?', o: ['Í bugðuristli', 'Í botnristli', 'Í þverristli', 'Í endaþarmi'], x: 'Þar er ristillinn þrengstur og þrýstingurinn getur orðið mestur.', b: 'Gr 327; Ro 586' },
    { q: 'Hver er munurinn á sörpum og sarpabólgu?', o: ['Sarpar eru pokar, bólgan kemur ef þeir stíflast', 'Enginn, þetta er sama orðið', 'Sarpabólga er í maga en sarpar í ristli', 'Sarpar eru krabbamein en bólgan ekki'], x: 'Flestir með sarpa fá aldrei einkenni.', b: 'Ro 586; Gr 327' },
    { q: 'Hvernig draga trefjar úr þrýstingi í ristlinum?', o: ['Þær gera hægðir mýkri og fyrirferðarmeiri', 'Þær drepa bakteríur', 'Þær lama vöðvalagið', 'Þær þykkja vegg sarpanna'], x: 'Þá þurfa vöðvarnir ekki að kreista eins fast.', b: 'Ro 586; 482' },
  ],
  visb: ['Verkurinn er oftast neðst vinstra megin.', 'Algengara eftir því sem fólk eldist.', 'Tengist litlum pokum.', 'Þetta gerist í ristlinum.'],
}
