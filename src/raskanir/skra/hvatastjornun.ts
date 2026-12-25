import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff7a3a', 'Reiðin á leiðinni'], ['#7fc4ff', 'Bremsa framheila'], ['#ffd24a', 'Kveikja']]
export const hvatastjornun: Roskun = {
  id: 'hvatastjornun', n: 'Hvatastjórnunar- og hegðunarraskanir', flokkur: 'hvot', lina: 'Kveikurinn er styttri en tíminn sem þarf til að hugsa', litur: '#ffa06a', leit: 'reiðiköst ofsareiði intermittent explosive disorder IED mótþróaþrjóskuröskun ODD hegðunarröskun conduct disorder stelsýki íkveikjuæði hvatvísi', hjalp: 'lidan', tenglar: [['Andfélagsleg og sjálfsdýrkun', '#/raskanir/andfelagsleg'], ['Hegðunarfíkn', '#/raskanir/hegdunarfikn']],
  hvar: {
    h: 'Hratt viðbragð, sein bremsa', x: 'Reiði er gagnleg tilfinning. Vandinn er þegar hún verður að verki áður en framheilinn kemst að. Smelltu á stað.', b: 'Me 78, 204',
    stadir: [
      stad('mandla', 'Svarar reiðum andlitum sterkt', { h: 'Metur ógn', x: 'Mandlan les svip og ræsir viðbragð.', b: 'Me 561' }, { h: 'Virkari við reiðisvip', x: 'Hjá fólki með ofsareiðiröskun svaraði hún meira. Því meiri virkni, því fleiri árásir áttu sér stað áður.', r: ['rask_hva_mandla'], vissa: 'liklegt' }),
      stad('framheili', 'Bremsan kemur seint', { h: 'Stöðvar fyrsta viðbragð', x: 'Framheilinn vegur afleiðingar.', b: 'Me 78' }, { h: 'Er enn að þroskast hjá börnum', x: 'Í hegðunarröskun mælist minna af gráa í svæðum sem tengjast tilfinningum og ákvörðunum.', r: ['rask_hva_cd'], vissa: 'liklegt' }, undefined, 60),
      stad('stofn', 'Serótónín', { h: 'Hefur hemil á hvötum', x: 'Taugafrumur í heilastofni senda serótónín um allan heilann.', b: 'Me 204' }, { h: 'Umdeild tengsl við árásargirni', x: 'Lítið serótónín hefur tengst hvatvísri árásargirni en sambandið er veikt.', b: 'Me 204, 205', vissa: 'ovist' }, undefined, 110),
    ],
  },
  bilun: {
    sena: 'Kveikur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Langur kveikur', x: 'Neistinn kviknar en bremsan nær að slökkva áður en hann kemst á enda.', b: 'Me 78' },
    sjuk: { h: 'Stuttur kveikur', x: 'Lítið tilefni og stórt kast. Eftir á koma oft eftirsjá og skömm.', r: ['rask_hva_ied'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Kveikur', horn: HORN, lykill: LYKILL, heiti: 'Eftir aldri og gerð',
    stig: [
      { n: 'Reiði', h: 'Kemur og fer', x: 'Tveggja ára börn taka köst. Framheilinn er þá mjög óþroskaður.', b: 'Me 78' },
      { n: 'Mótþrói', h: 'Pirringur og þras í marga mánuði', x: 'Mótþróaþrjóskuröskun byrjar oft snemma og er algeng með ADHD og kvíða.', r: ['rask_hva_odd'], vissa: 'stadfest' },
      { n: 'Ofsareiði', h: 'Kast á nokkrum mínútum', x: 'Byrjar að meðaltali um 14 ára. Um 4% uppfylltu skilmerki á einu ári í bandarískri könnun.', r: ['rask_hva_ied'], vissa: 'stadfest' },
      { n: 'Hegðunarröskun', h: 'Réttur annarra er brotinn', x: 'Um 3% barna á skólaaldri. Hún er tvöfalt algengari hjá drengjum.', r: ['rask_hva_cd', 'rask_hva_odd'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Kveikurinn lengist', x: 'Foreldrafærni hjálpar yngri börnum. Fullorðnir læra að þekkja fyrstu merkin.', r: ['rask_hva_for', 'rask_hva_ham'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Stelsýki og íkveikjuæði eru líka í þessum flokki en eru sjaldgæf og lítið rannsökuð. Ef hætta er á ofbeldi skal hringja í 112.',
  },
  einkenni: [
    { id: 'kast', n: 'Kast úr litlu tilefni', p: pt('mandla'), x: 'Öskur, hurðaskellur eða högg í vegg út af smámunum.', kedja: ['Mandlan svarar sterkt.', 'Bremsan nær ekki inn í tíma.'], r: ['rask_hva_mandla', 'rask_hva_ied'] },
    { id: 'likami', n: 'Líkaminn á undan', p: pt('hjarta'), x: 'Hiti, hraður hjartsláttur og krepptir hnefar.', kedja: ['Driftaugakerfið fer í gang.', 'Það gerist áður en fólk áttar sig á reiðinni.'], b: 'Gu 739' },
    { id: 'eftir', n: 'Eftirsjá', p: pt('framheili'), x: 'Fólk skammast sín þegar kastið er búið.', kedja: ['Framheilinn kemst loks að.', 'Þá er skaðinn skeður.'], r: ['rask_hva_ham'] },
    { id: 'regl', n: 'Reglur brotnar', p: pt('umbun'), x: 'Lygar, þjófnaður eða skemmdarverk í hegðunarröskun.', kedja: ['Umbun vegur meira en refsing.', 'Erfðir og aðstæður magna hvort annað.'], r: ['rask_hva_cd'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Hegðun barns er oft merki um að eitthvað annað sé að.', r: ['rask_hva_cd', 'rask_hva_odd'],
    lidir: [
      { id: 'monstur', n: 'Mynstur', heil: 'Stöku kast.', x: 'Köst eða brot endurtaka sig mánuðum saman og eru úr takti við aldur.', r: ['rask_hva_odd'], s: 0.5 },
      { id: 'annad', n: 'Annað með', heil: 'Ekkert annað.', x: 'ADHD, þunglyndi, kvíði, áföll og námsvandi eru skoðuð.', r: ['rask_hva_cd', 'rask_hva_odd'], s: 0.5 },
      { id: 'heim', n: 'Umhverfi', heil: 'Öruggt heimili.', x: 'Spurt er um ofbeldi, streitu og stuðning.', r: ['rask_hva_cd'], s: 0.75 },
    ],
  },
  kedja: ['Kveikja, oft lítil', 'Mandla og líkami fara í gang', 'Bremsa framheila kemur of seint', 'Kast, eftirsjá og brotin tengsl'],
  lyf: [{ id: 'fluoxetin', skref: 'Ferjan', hlekkur: 1 }],
  inngrip: [
    { id: 'foreldri', n: 'Foreldrafærni', hlekkur: 0, an: 1, med: 4, h: 'Hrós og skýr mörk', x: 'Námskeið fyrir foreldra 3 til 12 ára barna drógu úr hegðunarvanda og bættu líðan foreldra.', r: ['rask_hva_for'], vissa: 'stadfest' },
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 2, an: 2, med: 4, h: 'Fyrstu merkin þekkt', x: 'Slökun, að endurmeta aðstæður og æfa viðbrögð dró úr reiði og árásum í lítilli rannsókn.', r: ['rask_hva_ham'], vissa: 'liklegt' },
    { id: 'ssri', n: 'Serótónínlyf', hlekkur: 1, an: 2, med: 4, h: 'Færri köst', x: 'Flúoxetín dró úr hvatvísri árásargirni. Innan við helmingur losnaði þó við köstin að miklu leyti.', b: 'Me 205', r: ['rask_hva_flu'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Óþekkt', adur: 'Þetta eru bara óþekk börn eða slæmt uppeldi.', nu: 'Bæði erfðir og umhverfi koma við sögu. Stuðningur við foreldra er með því áhrifaríkasta sem til er.', vissa: 'stadfest', r: ['rask_hva_cd', 'rask_hva_for'] },
    { n: 'Verður alltaf að afbrotum', adur: 'Barn með hegðunarvanda verður glæpamaður.', nu: 'Hjá flestum sem sýna andfélagslega hegðun á unglingsárum gengur hún yfir. Minni hluti heldur áfram á fullorðinsárum.', vissa: 'stadfest', r: ['rask_hva_heili'] },
  ],
  spurn: [
    { q: 'Hvað svaraði sterkar við reiðum andlitum hjá fólki með ofsareiðiröskun?', o: ['Mandlan', 'Litli heili', 'Sjóntaugin', 'Mænan'], x: 'Það tengdist fjölda fyrri árása.', r: ['rask_hva_mandla'] },
    { q: 'Hvað hjálpar ungum börnum með hegðunarvanda mest?', o: ['Þjálfun í foreldrafærni', 'Harðari refsingar', 'Svefnlyf', 'Einangrun'], x: 'Líðan foreldranna batnar líka.', r: ['rask_hva_for'] },
    { q: 'Hvenær byrjar ofsareiðiröskun að meðaltali?', o: ['Um 14 ára', 'Um 45 ára', 'Við fæðingu', 'Eftir sjötugt'], x: 'Köstin geta haldið áfram í mörg ár.', r: ['rask_hva_ied'] },
    { q: 'Hvernig vinnur bremsan í þessum röskunum?', o: ['Framheilinn nær ekki að stöðva viðbragðið í tíma', 'Framheilinn stöðvar allt', 'Mænan sér um hana', 'Engin bremsa er til'], x: 'Meðferðin gefur fólki lengri tíma til að hugsa.', b: 'Me 78' },
  ],
  visb: ['Unglingur missir stjórn á sér þegar netið dettur út.', 'Hann kýlir gat á hurð.', 'Tíu mínútum síðar er hann miður sín.', 'Þetta gerist nokkrum sinnum í mánuði.'],
}
