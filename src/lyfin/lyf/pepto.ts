import { GONG, munnur, SMA, THVAG } from '../gogn'
import { MUNN, HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const pepto: Lyfjagogn = {
  id: 'pepto', n: 'Pepto-Bismol', efni: 'Bismútsubsalisýlat', flokkur: 'melting', lina: 'Niðurgangur og magaóþægindi', litur: '#ff8fb8', stadbundid: 'Bismút verkar í meltingarveginum',
  ferd: [
    munnur('Lyfið er gleypt', 'Þetta er torleyst duft í töflu eða bleikri mixtúru.', ['pepsykl']),
    { id: 'magi', n: 'Magi', h: 'Efnið klofnar', x: 'Í magasýrunni losnar salisýlat frá bismútinu. Bismútið myndar ný, torleyst sölt sem halda áfram niður í þarmana.', r: ['pepsykl'], vegur: 'magi', fra: 'virkt', til: 'virkt', lif: ['magi'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Hlutarnir fara hvor sína leið', x: 'Salisýlat frásogast nær allt út í blóðið. Bismútið er torleyst og heldur áfram niður þarmana. Þar hittir það bakteríur og eiturefni.', r: ['pepsal', 'pepsykl'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'nyru', n: 'Út aftur', h: 'Salisýlat fer með þvagi', x: 'Í rannsókn á sex mönnum skilaði um 95% af salisýlatinu sér í þvagið. Hægðirnar geta orðið svartar.', r: ['pepsal', 'pepferd'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Klofningurinn', g: 'vefur', sena: 'Klofnun', horn: { fra: [0.9, 1.6, 12.8], a: [0.4, -0.2, 0] }, ked: 'klofnun', rofi: ['Áður en sýran kemur', 'Í magasýru'], h: 'Eitt lyf verður að tveimur', x: 'Sýran losar salisýlat af kornunum. Það er náskylt aspiríni og fer yfir í blóðið. Bismútið situr eftir í meltingarveginum.', r: ['pepsykl', 'pepsal'], an: ['Korn úr tveimur efnum', 'Lyfið er salt úr málminum bismút og salisýlati. Það leysist illa upp í vatni og er því í kornum.', undefined, ['pepsykl']], lykill: [['#8a92a4', 'Bismút'], ['#ffd24a', 'Salisýlat'], ['#e6ff4a', 'Sýra']], smatt: 'Einfölduð mynd. Raunveruleg korn eru úr ótal sameindum.' },
    { t: 'Þarmurinn', g: 'vefur', sena: 'Eiturefni', horn: { fra: [0.9, 1.6, 12.8], a: [0.4, -0.2, 0] }, ked: 'eiturefni', h: 'Bismút nær bakteríunum', x: 'Bismút sest á bakteríurnar og kemst inn í þær. Þær hætta að fjölga sér. Eiturefni sem eru enn laus í þarminum missa mátt sinn, svo minna vatn streymir út.', r: ['pepsykl', 'pepeitur'], an: ['Bakteríur fá þarminn til að leka', 'Sumar kólíbakteríur losa eiturefni. Það sest á frumurnar í þarmaveggnum og þær dæla út vatni og söltum. Þá verða hægðirnar þunnar.', '479, 484', ['pepeitur']], lykill: [['#8fd06a', 'Bakteríur'], ['#ff5ad0', 'Eiturefni'], ['#6fc8ff', 'Vatn'], ['#8a92a4', 'Bismút']], smatt: 'Eiturefni sem er þegar fast á frumunum verður ekki stöðvað. Það sást í tilraunum á kanínum.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    klofnun: [['Kornin fljóta í vökvanum.', 'Bismút og salisýlat eru föst saman.'], ['Sýran nær til kornanna.', 'Salisýlat losnar.', 'Það fer yfir í blóðið.', 'Bismútið verður eftir.']],
    eiturefni: [['Bakteríur losa eiturefni.', 'Eiturefnið sest á þarmafrumurnar.', 'Frumurnar dæla út vatni.', 'Hægðirnar verða þunnar.'], ['Bismút sest á bakteríurnar.', 'Þeim fækkar.', 'Laust eiturefni verður óvirkt.', 'Minna vatn fer út.']],
  },
  ahrif: [
    { id: 'tharmar', n: 'Þarmar', p: GONG, hl: 100, lif: SMA, m: 'Sjaldnar niðurgangur', an: { h: 'Ferðamannaniðurgangur', x: 'Smitefni í mat eða vatni erta þarmana. Þá fer fæðan of hratt í gegn og minna vatn frásogast.', b: '479, 484' }, med: { h: 'Færri veiktust', x: 'Bandarískir námsmenn í Mexíkó tóku lyfið fyrirbyggjandi í þrjár vikur. Af þeim sem fengu stærri skammtinn fengu 14 af 100 niðurgang en 40 af 100 á lyfleysu.', r: ['pepferd'] } },
    { id: 'magi', n: 'Magi', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Hér klofnar lyfið', an: { h: 'Súrt umhverfi', x: 'Magasýran drepur margar örverur sem berast með mat.', b: '464' }, med: { h: 'Bismút losnar úr korninu', x: 'Ný bismútsölt myndast. Í tilraunaglasi drápu þau líka bakteríur.', r: ['pepsykl'] } },
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 9, m: 'Salisýlat í blóði', med: { h: 'Skylt aspiríni', x: 'Salisýlat mælist í blóði hálfum til þremur tímum eftir töku. Lyfið er því ekki bara staðbundið.', r: ['pepsal'] } },
    { id: 'tunga', n: 'Tunga', p: [0.05, 6, 0.75], hl: 90, sv: 'blettur', blettur: 0.3, d: 6, m: 'Getur orðið svört', med: { h: 'Dökkur litur', x: 'Tunga og hægðir geta dökknað. Það var algengasta aukaverkunin í rannsókninni í Mexíkó.', r: ['pepferd'] } },
  ],
  auka: [
    { id: 'litur', n: 'Svört tunga og hægðir', p: MUNN, h: 'Algengasta aukaverkunin', x: 'Tunga og hægðir dökknuðu oftast hjá námsmönnum sem tóku lyfið í þrjár vikur. Að öðru leyti þoldu þeir lyfið vel.', r: ['pepferd'] },
    { id: 'sud', n: 'Eyrnasuð', p: HOFUD, tala: 'Um 1 dagur af hverjum 100 dögum á lyfinu', hopur: '182 bandarískir námsmenn í Mexíkó, í þrjár vikur.', rh: ['pepferd'], h: 'Suð kom sjaldan', x: 'Höfundar rannsóknarinnar töldu suðið svo sjaldgæft að það skipti litlu máli.', r: ['pepferd'] },
    { id: 'reye', n: 'Reye-heilkenni', p: HOFUD, alv: true, tala: 'Tíðni ekki nefnd í heimildinni', h: 'Tengist salisýlötum hjá börnum', x: 'Heilkennið kemur eftir veirusýkingu, oftast hjá börnum og unglingum sem hafa tekið aspirín. Það veldur uppköstum og truflar heilann. Pepto-Bismol inniheldur skylt efni.', b: '262', r: ['pepsal'] },
    { id: 'heili', n: 'Bismúteitrun', p: HOFUD, alv: true, tala: 'Örsjaldgæft', h: 'Aðeins þekkt eftir langa notkun', x: 'Kona sem hafði tekið lyfið í um 20 ár varð rugluð og fékk vöðvakippi. Mikið bismút mældist í blóðinu. Hún náði sér á nokkrum vikum eftir að hún hætti.', r: ['pepheili'] },
  ],
  spurn: [
    { q: 'Hvað gerist við bismútsubsalisýlat í maganum?', o: ['Það klofnar í bismút og salisýlat', 'Það lokar prótónudælum', 'Það breytist í sýklalyfið amoxicillín', 'Það frásogast óbreytt'], x: 'Salisýlatið fer í blóðið en bismútið verður að mestu eftir.', r: ['pepsykl', 'pepsal'] },
    { q: 'Hvernig valda sumar kólíbakteríur niðurgangi?', o: ['Eiturefni fær þarmafrumur til að dæla út vatni', 'Þær éta slímhúðina í maganum', 'Þær stöðva gallmyndun', 'Þær loka ristlinum'], x: 'Bismút gerir laust eiturefni óvirkt.', r: ['pepeitur'] },
    { q: 'Hvaða heilkenni tengist aspiríni hjá börnum eftir veirusýkingu?', o: ['Reye-heilkenni', 'Downs-heilkenni', 'Cushing-heilkenni', 'Marfan-heilkenni'], x: 'Aspirín er salisýlat, eins og hluti af þessu lyfi.', b: '262' },
  ],
}
