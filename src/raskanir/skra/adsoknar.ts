import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffcf6a', 'Tilviljanir'], ['#c79aff', 'Merking sem heilinn bætir við'], ['#ff7a7a', 'Tortryggni']]
export const adsoknar: Roskun = {
  id: 'adsoknar', n: 'Aðsóknar- og geðklofagerð', flokkur: 'personuleiki', lina: 'Mynstur þar sem aðrir sjá tilviljun', litur: '#c9b0ff', leit: 'aðsóknarpersónuleikaröskun geðklofalík einræn geðklofagerð paranoid schizoid schizotypal klofningspersónuleikaröskun geðrofsróf', hjalp: 'lidan', tenglar: [['Geðklofi', '#/raskanir/gedklofi'], ['Persónuleikaraskanir', '#/raskanir/personuleiki'], ['Skammvinnt geðrof', '#/raskanir/gedrofannad']],
  hvar: {
    h: 'Sumt skylt geðklofa en annað', x: 'Geðklofagerð deilir erfðum og sumum heilabreytingum með geðklofa án þess að fólk missi tengsl við raunveruleikann. Smelltu á stað.', r: ['rask_aas_yf', 'rask_aas_skyld'],
    stadir: [
      stad('heyrnarborkur', 'Breytt heyrnarsvæði', { h: 'Vinnur úr hljóði og máli', x: 'Gagnaugablaðið greinir hljóð og merkingu.', b: 'Gu 640' }, { h: 'Líkt og í geðklofa', x: 'Breytingar sjást í efsta gagnaugagára eins og í geðklofa.', r: ['rask_aas_heili'], vissa: 'liklegt' }, undefined, 45),
      stad('dreki', 'Heldur betur velli', { h: 'Geymir minningar', x: 'Drekinn er innst í gagnaugablaðinu.', b: 'Gu 709' }, { h: 'Gæti verndað', x: 'Innri hluti gagnaugablaðs mældist jafn stór og hjá öðrum, ólíkt geðklofa. Tilgáta er að það haldi geðrofi í skefjum.', r: ['rask_aas_heili'], vissa: 'ovist' }, undefined, -115),
      stad('umbun', 'Allt gæti þýtt eitthvað', { h: 'Merkir það sem skiptir máli', x: 'Dópamín gefur áreiti vægi.', b: 'Me 377' }, { h: 'Talið vera vægari gerð af því sama', x: 'Í geðklofa verða boðin of sterk. Hér eru niðurstöður um rákakjarna misvísandi.', b: 'Me 657', r: ['rask_aas_yf'], vissa: 'ovist' }, undefined, 125),
      stad('mandla', 'Hverjum er treystandi?', { h: 'Metur ógn frá öðrum', x: 'Mandlan bregst við andlitum og svip.', b: 'Me 561' }, { h: 'Ógn lesin þar sem hún er ekki', x: 'Í aðsóknargerð er hlutlaus athugasemd túlkuð sem árás. Heilinn er lítið rannsakaður hér.', r: ['rask_aas_adso'], vissa: 'ovist' }),
    ],
  },
  bilun: {
    sena: 'Mynstur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Punktar eru bara punktar', x: 'Fólk tekur eftir tilviljunum og hugsar svo um annað.', r: ['rask_aas_yf'] },
    sjuk: { h: 'Punktarnir tengjast', x: 'Tilviljun fær merkingu sem snýst um mann sjálfan. Fólk getur þó oftast efast um hana.', r: ['rask_aas_yf'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Mynstur', horn: HORN, lykill: LYKILL, heiti: 'Þrjár gerðir',
    stig: [
      { n: 'Tilviljun', h: 'Heimurinn er dálítið handahófskenndur', x: 'Um 4% fólks er með eina af þessum þremur röskunum.', r: ['rask_aas_tidni'], vissa: 'stadfest' },
      { n: 'Aðsóknargerð', h: 'Hvað býr undir?', x: 'Stöðug tortryggni og langrækni. Hún virðist tengjast áföllum í æsku meira en geðklofa.', r: ['rask_aas_adso', 'rask_aas_skyld'], vissa: 'liklegt' },
      { n: 'Geðklofalík', h: 'Vill vera í friði', x: 'Lítill áhugi á nánd og hrósi. Einvera er ekki vandi í sjálfu sér ef fólki líður vel með hana. Óvíst er hvort þetta er sérstök röskun.', r: ['rask_aas_lik'], vissa: 'ovist' },
      { n: 'Geðklofagerð', h: 'Óvenjuleg skynjun og hugsun', x: 'Hugboð, sérstakt orðalag og mikill félagskvíði. ICD-11 flokkar þetta með geðklofa en DSM-5 með persónuleikaröskunum.', r: ['rask_aas_icd'], vissa: 'stadfest' },
      { n: 'Stuðningur', h: 'Traust byggt hægt', x: 'Rannsóknir á meðferð eru fáar. Öruggt samband, regla í daglegu lífi og hjálp við kvíða skipta mestu.', r: ['rask_aas_yf'], vissa: 'ovist' },
    ],
    smatt: 'Skýringarmynd. Flestir með þessar raskanir fá aldrei geðrof.',
  },
  einkenni: [
    { id: 'tort', n: 'Tortryggni', p: pt('mandla'), x: 'Vinsemd er talin hafa annan tilgang.', kedja: ['Svipur annarra er lesinn sem ógn.', 'Fjarlægð kemur í veg fyrir leiðréttingu.'], r: ['rask_aas_adso'] },
    { id: 'hugb', n: 'Hugboð og tákn', p: pt('umbun'), x: 'Númeraplata virðist vera skilaboð.', kedja: ['Ómerkilegt áreiti fær vægi.', 'Heilinn leitar að skýringu.'], b: 'Me 377', r: ['rask_aas_yf'] },
    { id: 'felag', n: 'Kvíði sem venst ekki', p: pt('hjarta'), x: 'Óöryggi meðal fólks minnkar ekki þótt það þekkist vel.', kedja: ['Kvíðinn tengist tortryggni frekar en ótta við að verða sér til skammar.'], r: ['rask_aas_yf'] },
    { id: 'minni', n: 'Vinnsluminni', p: pt('framheili'), x: 'Erfitt er að halda mörgu í huga í einu.', kedja: ['Svipaður vandi og í geðklofa en vægari.'], r: ['rask_aas_yf'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Mestu skiptir að greina þetta frá geðrofi og einhverfu.', r: ['rask_aas_yf'],
    lidir: [
      { id: 'veru', n: 'Raunveruleikamat', heil: 'Traust.', x: 'Fólk getur efast um eigin hugboð. Í geðrofi er það ekki hægt.', r: ['rask_aas_yf'], s: 0.75 },
      { id: 'aett', n: 'Fjölskyldusaga', heil: 'Engin saga um geðklofa.', x: 'Í þremur af sex rannsóknum var geðklofagerð algengari hjá ættingjum fólks með geðklofa.', r: ['rask_aas_skyld'], s: 0.75 },
      { id: 'einhv', n: 'Einhverfa', heil: 'Ekki einkenni í æsku.', x: 'Einhverfa sést frá æsku og fylgir öðru mynstri áhuga og skynjunar.', r: ['rask_aas_yf'], s: 0.5 },
    ],
  },
  kedja: ['Erfðir og reynsla', 'Hlutlaust áreiti fær vægi', 'Tortryggni eða sérstök túlkun', 'Fjarlægð frá öðrum festir túlkunina'],
  lyf: [],
  inngrip: [
    { id: 'traust', n: 'Traust samband', hlekkur: 3, an: 1, med: 4, h: 'Einhver sem segir satt', x: 'Meðferðaraðili er skýr og fyrirsjáanlegur og þrýstir ekki á.', r: ['rask_aas_yf'], vissa: 'ovist' },
    { id: 'skema', n: 'Skemameðferð', hlekkur: 2, an: 1, med: 4, h: 'Önnur túlkun prófuð', x: 'Fólk með aðsóknargerð tók þátt í stórri rannsókn þar sem fleiri náðu bata en með venjulegri meðferð. Hópurinn var þó lítill.', r: ['rask_aas_skema'], vissa: 'ovist' },
  ],
  breytt: [
    { n: 'Undanfari geðklofa', adur: 'Geðklofagerð er upphafið að geðklofa.', nu: 'Skyldleikinn er til staðar en flestir fá aldrei geðklofa.', vissa: 'liklegt', r: ['rask_aas_yf', 'rask_aas_heili'] },
    { n: 'Flokkunin', adur: 'Geðklofagerð er ein af persónuleikaröskununum.', nu: 'Kerfin eru ósammála. DSM-5 hefur hana þar en ICD-11 hjá geðklofa.', vissa: 'stadfest', r: ['rask_aas_icd'] },
  ],
  spurn: [
    { q: 'Hvað er sameiginlegt með geðklofagerð og geðklofa?', o: ['Erfðir og sumar heilabreytingar', 'Hiti og útbrot', 'Beinbrot', 'Ekkert'], x: 'Raunveruleikamatið helst þó oftast í geðklofagerð.', r: ['rask_aas_yf', 'rask_aas_skyld'] },
    { q: 'Hvað einkennir aðsóknargerð?', o: ['Stöðug tortryggni', 'Þörf fyrir athygli', 'Fullkomnunarárátta', 'Endurtekin yfirlið'], x: 'Hlutlaus orð eru túlkuð sem árás.', r: ['rask_aas_adso'] },
    { q: 'Hvað einkennir geðklofalíka gerð?', o: ['Lítill áhugi á nánum tengslum', 'Mikil löngun í tengsl en ótti við höfnun', 'Ofskynjanir', 'Oflæti'], x: 'Ótti við höfnun einkennir kvíðna gerð.', r: ['rask_aas_lik'] },
    { q: 'Hvar flokkar ICD-11 geðklofagerð?', o: ['Með geðklofa og skyldum röskunum', 'Með kvíðaröskunum', 'Með svefnröskunum', 'Með átröskunum'], x: 'DSM-5 telur hana til persónuleikaraskana.', r: ['rask_aas_icd'] },
  ],
  visb: ['Maður heldur að strætónúmerið sé skilaboð til sín.', 'Hann hlær og segir að þetta gæti líka verið tilviljun.', 'Hann á fáa vini og er kvíðinn meðal fólks sem hann þekkir vel.', 'Móðurbróðir hans er með geðklofa.'],
}
