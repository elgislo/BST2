import { w } from './gerd'

/** Hugtök sem koma fyrir í mörgum röskunum: greiningarkerfi, meðferð, einkenni og heilasvæði. */
export default [
  w('ICD-11', 'ICD-11', 'Flokkunarkerfi Alþjóðaheilbrigðismálastofnunarinnar yfir sjúkdóma og raskanir, ellefta útgáfa.', undefined, ['rask_per_vidd']),
  w('DSM-5', 'DSM-5', 'Handbók bandarískra geðlækna um greiningu raskana, fimmta útgáfa.', 'Me 271'),
  w('Hugræn atferlismeðferð', 'hugræn atferlismeðferð, hugræna atferlismeðferð, hugrænni atferlismeðferð, hugrænnar atferlismeðferðar', 'Samtalsmeðferð þar sem fólk skoðar hugsanir sínar og prófar ný viðbrögð í verki.', undefined, ['rask_lik_ham']),
  w('Berskjöldun', 'berskjöldun, berskjöldunar, berskjöldunin, berskjölduninni, berskjöldunina', 'Fólk mætir því sem það óttast í litlum og öruggum skrefum þar til kvíðinn minnkar.', 'Me 582'),
  w('Skemameðferð', 'skemameðferð:kv', 'Löng samtalsmeðferð sem vinnur með hugmyndir um sjálfan sig og aðra sem mótuðust í æsku.', undefined, ['rask_per_skema']),
  w('Díalektísk atferlismeðferð', 'díalektísk atferlismeðferð, díalektíska atferlismeðferð, díalektískri atferlismeðferð, díalektískrar atferlismeðferðar', 'Meðferð sem kennir fólki að þola vanlíðan, tempra tilfinningar og halda tengslum. Kölluð DBT.', undefined, ['rask_jad_medf']),
  w('EMDR', 'EMDR', 'Áfallameðferð þar sem fólk rifjar upp minningu um leið og það fylgir hreyfingu með augunum.', undefined, ['rask_flo_medf']),
  w('Slembuð rannsókn', 'slembuð rannsókn, slembuðu rannsókn, slembaða rannsókn, slembaðri rannsókn, slembaðar rannsóknir, slembuðum rannsóknum, slembaðra rannsókna', 'Tilviljun ræður hver fær meðferðina og hver er í samanburði. Þannig sést hvort hún virkar í raun.', undefined, ['rask_kvh_samt']),
  w('Hugrof', 'hugrof:hk', 'Tenging milli hugsana, minninga, líkama og umhverfis dofnar. Fólki getur fundist það horfa á sig utan frá.', undefined, ['rask_hug_deilur']),
  w('Afpersónugerving', 'afpersónugerving, afpersónugervingu, afpersónugervingar', 'Fólki finnst það sjálft vera óraunverulegt eða fjarlægt en veit að svo er ekki.', undefined, ['rask_hug_sjalf']),
  w('Siðblinda', 'siðblind:va', 'Lítil samkennd og sektarkennd ásamt andfélagslegri hegðun. Hún er sjaldgæfari en andfélagsleg röskun.', undefined, ['rask_and_sid']),
  w('Búprenorfín', 'búprenorfín:hk', 'Efni sem sest fast á ópíóíðviðtaka en virkjar þá aðeins að hluta. Notað í viðhaldsmeðferð við ópíóíðafíkn.', 'Me 385'),
  w('Naltrexón', 'naltrexón:hk', 'Efni sem lokar ópíóíðviðtökum. Þá minnkar umbunin sem áfengi veitir.', 'Me 333, 343'),
  w('Eyjarbörkur', 'eyjarbörkur, eyjarbörk, eyjarberki, eyjarbarkar, eyjarbörkurinn, eyjarbörkinn, eyjarberkinum, eyjarbarkarins', 'Hluti heilabarkar sem liggur djúpt undir yfirborði heilans. Hann tengist líðan í líkamanum og tilfinningum.', 'Me 295, 561', undefined, ['Eyjarbörkur']),
  w('Gyrðilbörkur', 'gyrðilbörkur, gyrðilbörk, gyrðilberki, gyrðilbarkar, gyrðilbörkurinn, gyrðilbörkinn, gyrðilberkinum, gyrðilbarkarins', 'Bogadreginn hluti heilabarkar innan á heilahvelunum. Hann er hluti af randkerfinu.', 'Me 75, 561', undefined, ['Gyrðilbörkur']),
  w('Augntóttarbörkur', 'augntóttarbörkur, augntóttarbörk, augntóttarberki, augntóttarbarkar, augntóttarbörkurinn, augntóttarbörkinn, augntóttarberkinum', 'Neðsti hluti framheilans, rétt ofan við augun. Hann tengist náið svæðum sem vinna úr tilfinningum.', 'Me 76, 563'),
  w('Bakhorn', 'bakhorn:hk', 'Aftari hluti gráa efnisins í mænunni. Þar taka taugafrumur við boðum um snertingu og sársauka.', 'Me 71; Gu 585'),
  w('Mesólimbíska brautin', 'mesólimbíska brautin, mesólimbísku brautina, mesólimbísku brautinni, mesólimbíska dópamínbrautin, mesólimbísku dópamínbrautina', 'Dópamínbraut úr miðheila í umbunarkjarna. Hún tengist umbun, ranghugmyndum og ofskynjunum.', 'Me 657'),
  w('Hoover-próf', 'hoover-próf, hoover-prófi, hoover-prófs, hoover-prófið, hoover-prófinu', 'Fótur virðist máttlaus en þrýstir óvart niður þegar hinum er lyft. Þá er taugabrautin heil.', undefined, ['rask_fnd_yfir']),
  w('Persónuleikaröskun', 'persónuleikaröskun, persónuleikaröskunar, persónuleikaraskanir, persónuleikaraskana, persónuleikaröskunum, persónuleikaröskunin, persónuleikaröskunina, persónuleikaraskanirnar, persónuleikaröskununum', 'Langvarandi vandi með sjálfsmynd og samskipti sem hamlar fólki. Hann getur minnkað með tímanum.', undefined, ['rask_per_vidd', 'rask_per_bati']),
]
