import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#8fd9a8', 'Sveigjanlegt'], ['#ffb347', 'Farið að há fólki'], ['#ff6a7a', 'Stíft og hamlandi']]
export const personuleiki: Roskun = {
  id: 'personuleiki', n: 'Persónuleikaraskanir', flokkur: 'personuleiki', lina: 'Fimm stillingar sem allir hafa, hver á sínum stað', litur: '#b8a4ff', leit: 'persónuleikaröskun personality disorder ICD-11 víddir skapgerð alvarleiki', hjalp: 'lidan', tenglar: [['Jaðarpersónuleikaröskun', '#/raskanir/jadarpersonuleiki'], ['Kvíðin, háð og þráhyggjukennd', '#/raskanir/kvidinhad'], ['Aðsóknar- og geðklofagerð', '#/raskanir/adsoknar'], ['Andfélagsleg og sjálfsdýrkun', '#/raskanir/andfelagsleg']],
  hvar: {
    h: 'Enginn einn staður í heilanum', x: 'Persónuleiki verður til úr samspili margra kerfa, erfða og uppvaxtar. Smelltu á stað.', r: ['rask_per_vidd'],
    stadir: [
      stad('framheili', 'Sjálfstjórn og sveigjanleiki', { h: 'Skipuleggur og hemur', x: 'Framheilinn vegur kosti og stöðvar fyrsta viðbragð.', b: 'Me 78' }, { h: 'Sveigjanleikinn minnkar', x: 'Sama viðbragð er notað við allar aðstæður þótt það virki illa.', r: ['rask_per_vidd'], vissa: 'liklegt' }),
      stad('mandla', 'Næmi fyrir ógn', { h: 'Misnæm hjá fólki', x: 'Sumir eru varkárir að upplagi en aðrir ekki.', b: 'Me 561' }, { h: 'Hluti af skýringunni', x: 'Þetta tengist helst neikvæðum tilfinningum. Heilamynd getur ekki greint persónuleikaröskun.', r: ['rask_per_vidd'], vissa: 'ovist' }),
      stad('umbun', 'Nýjungar og hvatvísi', { h: 'Ýtir okkur af stað', x: 'Umbunarkerfið ýtir undir að við sækjumst eftir því sem gleður.', b: 'Me 289' }, { h: 'Stundum of mikil hvatvísi', x: 'Lítið serótónín hefur tengst árásargirni og hvatvísi en niðurstöður stangast á.', b: 'Me 204', vissa: 'ovist' }),
    ],
  },
  bilun: {
    sena: 'Stillingar', horn: HORN, lykill: LYKILL,
    heil: { h: 'Allar stillingar hreyfast', x: 'Fólk er ólíkt en getur lagað sig að aðstæðum.', r: ['rask_per_vidd'] },
    sjuk: { h: 'Fastar í botni', x: 'Einkennin eru lík þeim sem allir hafa en svo stíf að sjálfsmynd og tengsl líða fyrir.', r: ['rask_per_vidd', 'rask_per_svid'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Stillingar', horn: HORN, lykill: LYKILL, heiti: 'Alvarleiki á kvarða',
    stig: [
      { n: 'Persónuleiki', h: 'Allir eru einhvers staðar á kvarðanum', x: 'Enginn skýr þröskuldur er milli persónuleika og röskunar.', r: ['rask_per_vidd'], vissa: 'stadfest' },
      { n: 'Vægt', h: 'Sum sambönd líða fyrir', x: 'Fólk ræður við vinnu og nám en lendir aftur og aftur í sams konar vanda.', r: ['rask_per_vidd'] },
      { n: 'Miðlungs', h: 'Flest svið lífsins', x: 'Um 8% fólks í heiminum uppfyllir skilmerki um einhverja persónuleikaröskun.', r: ['rask_per_tidni'], vissa: 'stadfest' },
      { n: 'Alvarlegt', h: 'Hefur áhrif á allt', x: 'Sjálfsmyndin er óstöðug og hætta er á sjálfsskaða eða einangrun.', r: ['rask_per_vidd'], vissa: 'stadfest' },
      { n: 'Bati', h: 'Stillingarnar losna', x: 'Einkenni minnka hjá flestum með árunum. Samtalsmeðferð getur flýtt fyrir því.', r: ['rask_per_bati', 'rask_per_skema'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Hæð kubbanna er dæmi um eina manneskju en ekki próf sem hægt er að taka á sjálfum sér.',
  },
  einkenni: [
    { id: 'neikv', n: 'Neikvæðar tilfinningar', p: pt('mandla'), x: 'Kvíði, reiði og skömm koma oft og sterkt.', kedja: ['Næmi fyrir ógn er mikið.', 'Lengi tekur að róast.'], r: ['rask_per_svid'] },
    { id: 'faskipt', n: 'Fáskiptni', p: pt('hjarta'), x: 'Fólk heldur öðrum í fjarlægð og sýnir lítið af tilfinningum.', kedja: ['Nánd vekur óþægindi eða lítinn áhuga.'], r: ['rask_per_svid'] },
    { id: 'homl', n: 'Hömluleysi', p: pt('umbun'), x: 'Framkvæmir strax og hugsar svo.', kedja: ['Hvötin er sterk.', 'Bremsan kemur seint.'], b: 'Me 78', r: ['rask_per_svid'] },
    { id: 'stif', n: 'Stífni', p: pt('framheili'), x: 'Allt þarf að vera rétt og eftir reglu.', kedja: ['Óvissa er óþægileg.', 'Stjórn á smáatriðum róar.'], r: ['rask_per_svid'] },
  ],
  maeling: {
    h: 'Tvö skref í ICD-11', x: 'Fyrst er metið hve alvarlegur vandinn er. Svo er lýst hvaða einkenni ber mest á.', r: ['rask_per_vidd', 'rask_per_svid'],
    lidir: [
      { id: 'alv', n: 'Alvarleiki', heil: 'Traust sjálfsmynd og tengsl.', x: 'Vægt, miðlungs eða alvarlegt eftir því hve mörg svið lífsins raskast.', r: ['rask_per_vidd'], s: 0.75 },
      { id: 'vidd', n: 'Fimm víddir', heil: 'Allar innan marka.', x: 'Neikvæðar tilfinningar, fáskiptni, andfélagsleg einkenni, hömluleysi og stífni.', r: ['rask_per_svid'], s: 0.5 },
      { id: 'timi', n: 'Tími', heil: 'Stutt tímabil í kreppu.', x: 'Mynstrið hefur varað lengi. Það er ekki metið í miðri kreppu.', r: ['rask_per_vidd'], s: 0.5 },
    ],
  },
  kedja: ['Meðfætt næmi og uppvöxtur', 'Sama viðbragð í öllum aðstæðum', 'Vandi í tengslum og sjálfsmynd', 'Viðbrögð annarra festa mynstrið'],
  lyf: [],
  inngrip: [
    { id: 'skema', n: 'Skemameðferð', hlekkur: 1, an: 2, med: 4, h: 'Gömul mynstur skoðuð', x: 'Fleiri náðu bata en með venjulegri meðferð í rannsókn á 323 manns með ýmsar persónuleikaraskanir.', r: ['rask_per_skema'], vissa: 'stadfest' },
    { id: 'tengsl', n: 'Stöðugt meðferðarsamband', hlekkur: 3, an: 3, med: 4, h: 'Ný reynsla af öðrum', x: 'Traust og skýr mörk eru sameiginleg í þeim meðferðum sem virka.', r: ['rask_per_vidd'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Kassar', adur: 'Um tíu gerðir persónuleikaraskana, hver í sínum kassa.', nu: 'ICD-11 notar alvarleika og fimm víddir. Jaðarmynstur má tilgreina sérstaklega. Gömlu heitin lifa enn í DSM-5.', vissa: 'stadfest', r: ['rask_per_vidd', 'rask_per_svid'] },
    { n: 'Ólæknandi', adur: 'Persónuleikaröskun fylgir fólki alla ævi.', nu: 'Í 16 ára eftirfylgd fóru einkenni niður fyrir greiningarmörk hjá langflestum.', vissa: 'stadfest', r: ['rask_per_bati'] },
  ],
  spurn: [
    { q: 'Hvað er metið fyrst í ICD-11?', o: ['Alvarleiki', 'Aldur', 'Blóðþrýstingur', 'Greind'], x: 'Svo er lýst hvaða víddir ber mest á.', r: ['rask_per_vidd'] },
    { q: 'Hverjar eru víddirnar í ICD-11?', o: ['Neikvæðar tilfinningar, fáskiptni, andfélagsleg einkenni, hömluleysi og stífni', 'Gleði, sorg, reiði, ótti og undrun', 'Minni, athygli, mál, sjón og heyrn', 'Þyngd, hæð, púls, hiti og öndun'], x: 'Allir eru einhvers staðar á þeim.', r: ['rask_per_svid'] },
    { q: 'Hve margir uppfylla skilmerki um einhverja persónuleikaröskun?', o: ['Um 8%', 'Um 0,1%', 'Um 40%', 'Um 75%'], x: 'Tölur eru þó mjög misjafnar milli rannsókna.', r: ['rask_per_tidni'] },
    { q: 'Hvernig eru batahorfur?', o: ['Einkenni minnka hjá flestum með tímanum', 'Enginn nær bata', 'Allir ná bata á viku', 'Þær eru óþekktar'], x: 'Meðferð getur flýtt fyrir.', r: ['rask_per_bati'] },
  ],
  visb: ['Maður hefur þrisvar misst vinnuna af sömu ástæðu.', 'Honum finnst aðrir alltaf bregðast sér.', 'Þetta hefur verið svona frá unglingsárum.', 'Fagmanneskjan metur fyrst hve mörg svið lífsins raskast.'],
}
