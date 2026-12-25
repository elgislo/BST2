import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#8fd0ff', 'Bremsa framheila'], ['#ff9a7a', 'Tilfinningar og líkamsskyn'], ['#b48aff', 'Fjarlægð']]
export const hugrof: Roskun = {
  id: 'hugrof', n: 'Hugrofsraskanir', flokkur: 'afall', lina: 'Hugurinn stígur eitt skref frá líkamanum', litur: '#a8b8ff', leit: 'hugrof dissociation depersonalization derealization afpersónugerving óraunveruleikatilfinning minnisleysi dissociative identity disorder DID', hjalp: 'afall', tenglar: [['Flókin áfallastreituröskun', '#/raskanir/flokinafallastreita'], ['Áfallastreituröskun', '#/raskanir/afallastreita']],
  hvar: {
    h: 'Of mikil bremsa', x: 'Í hugrofi virðist framheilinn dempa tilfinningar og líkamsskyn of mikið. Það er öfugt við venjulega áfallastreitu. Smelltu á stað.', r: ['rask_hug_brems', 'rask_hug_sjalf'],
    stadir: [
      stad('framheili', 'Bremsar of fast', { h: 'Temprar tilfinningar', x: 'Framheilinn hægir á möndlunni eftir þörfum.', b: 'Me 585' }, { h: 'Aukin virkni', x: 'Virkni í framheila var meiri en hjá öðrum þegar fólk sá óhugnanlegar myndir.', r: ['rask_hug_heili', 'rask_hug_sjalf'], vissa: 'liklegt' }),
      stad('eyja', 'Líkaminn finnst varla', { h: 'Skynjar að ég er ég', x: 'Eyjarbörkurinn les merki úr líkamanum.', b: 'Me 295' }, { h: 'Svarar ekki', x: 'Eyjarbörkurinn var hljóður þegar myndirnar áttu að vekja óhug.', r: ['rask_hug_heili'], vissa: 'liklegt' }, undefined, 60),
      stad('mandla', 'Dempuð', { h: 'Gefur upplifun lit', x: 'Mandlan bætir tilfinningu við það sem við sjáum.', b: 'Me 561' }, { h: 'Fær minna að segja', x: 'Dofinn gæti hafa varið fólk þegar engin undankoma var.', r: ['rask_hug_brems'], vissa: 'liklegt' }, undefined, 115),
      stad('dreki', 'Gloppur í eigin sögu', { h: 'Geymir eigin minningar', x: 'Drekinn setur atburði í tíma og rúm.', b: 'Me 584' }, { h: 'Minningin næst ekki fram', x: 'Í hugrofsminnisleysi breytist virkni í neti sem heldur utan um ævi manns.', r: ['rask_hug_minni'], vissa: 'liklegt' }, undefined, -115),
    ],
  },
  bilun: {
    sena: 'Fjarlaegd', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hugur og líkami í takt', x: 'Það sem gerist fær tilfinningu og finnst vera manns eigið.', r: ['rask_hug_sjalf'] },
    sjuk: { h: 'Eins og að horfa á sig utan frá', x: 'Fólk veit hver það er og hvar það er en finnst hvorugt vera raunverulegt.', r: ['rask_hug_heili', 'rask_hug_tidni'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Fjarlaegd', horn: HORN, lykill: LYKILL, heiti: 'Vægt til alvarlegt',
    stig: [
      { n: 'Í takt', h: 'Hér og nú', x: 'Skyn, tilfinning og hugsun renna saman í eina upplifun.', r: ['rask_hug_sjalf'] },
      { n: 'Stutt rof', h: 'Mjög algengt', x: 'Þreyta, hræðsla og sum vímuefni geta gefið óraunverulega tilfinningu um stund.', b: 'Me 508', r: ['rask_hug_tidni'] },
      { n: 'Óraunveruleiki', h: 'Varir í mánuði eða ár', x: 'Afpersónugerving er það að finnast maður sjálfur óraunverulegur. Um 1% fólks er með slíka röskun.', r: ['rask_hug_tidni'], vissa: 'stadfest' },
      { n: 'Minnisgloppur', h: 'Hluti sögunnar er lokaður', x: 'Fólk man ekki eigin reynslu þótt almennt minni sé í lagi. Oftast vantar það sem gerðist á undan.', r: ['rask_hug_minni'], vissa: 'stadfest' },
      { n: 'Jarðtenging', h: 'Aftur í líkamann', x: 'Skynjun er notuð til að ná sambandi við núið. Svo er unnið með ástæðuna. Rannsóknir á meðferð eru fáar.', r: ['rask_hug_medf', 'rask_hug_deilur'], vissa: 'ovist' },
    ],
    smatt: 'Skýringarmynd. Ef minnisleysi eða rugl kemur skyndilega þarf fyrst að útiloka heilablóðfall, flog og höfuðhögg. Hringdu í 112.',
  },
  einkenni: [
    { id: 'utan', n: 'Horfir á sig utan frá', p: pt('hvirfill'), x: 'Röddin og hendurnar virðast vera einhvers annars.', kedja: ['Líkamsskynið er dempað.', 'Hvirfilblaðið tekur líklega þátt.'], r: ['rask_hug_sjalf'] },
    { id: 'thoka', n: 'Heimurinn í þoku', p: pt('hnakki'), x: 'Umhverfið er flatt eins og bíómynd eða gler sé á milli.', kedja: ['Skynjunin er rétt.', 'Tilfinninguna sem fylgir henni vantar.'], r: ['rask_hug_sjalf'] },
    { id: 'dofi', n: 'Tilfinningadofi', p: pt('mandla'), x: 'Fólk veit að því þykir vænt um einhvern en finnur það ekki.', kedja: ['Framheilinn er of virkur.', 'Mandla og eyjarbörkur svara minna.'], r: ['rask_hug_heili', 'rask_hug_brems'] },
    { id: 'gloppa', n: 'Tími sem vantar', p: pt('dreki'), x: 'Fólk er statt einhvers staðar og man ekki hvernig það komst þangað.', kedja: ['Minningin er til.', 'Heilinn nær ekki í hana.'], r: ['rask_hug_minni'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Fólk nefnir þetta sjaldan að fyrra bragði því það óttast að vera að missa vitið.', r: ['rask_hug_tidni'],
    lidir: [
      { id: 'veru', n: 'Raunveruleikamat', heil: 'Veit hvað er raunverulegt.', x: 'Fólk veit að tilfinningin er blekking. Það greinir hugrof frá geðrofi.', r: ['rask_hug_tidni'], s: 0.5 },
      { id: 'likami', n: 'Líkamlegar skýringar', heil: 'Ekkert finnst.', x: 'Flog, mígreni, höfuðhögg og vímuefni eru útilokuð.', b: 'Me 508', r: ['rask_hug_minni'], s: 0.5 },
      { id: 'afoll', n: 'Áföll', heil: 'Engin saga.', x: 'Hugrofsraskanir eru algengastar hjá fólki sem hefur orðið fyrir ofbeldi.', r: ['rask_hug_tidni', 'rask_hug_deilur'], s: 0.75 },
    ],
  },
  kedja: ['Ógn sem ekki er hægt að flýja', 'Framheilinn dempar tilfinningar', 'Líkamsskyn og nánd dofna', 'Dofinn kemur aftur þótt hættan sé farin'],
  lyf: [],
  inngrip: [
    { id: 'jord', n: 'Jarðtenging', hlekkur: 3, an: 2, med: 4, h: 'Skynfærin draga hugann heim', x: 'Kalt vatn á hendur, fætur í gólf eða nefna fimm hluti í herberginu. Aðferðin er mikið notuð en lítið rannsökuð.', r: ['rask_hug_medf'], vissa: 'ovist' },
    { id: 'samtal', n: 'Samtalsmeðferð', hlekkur: 1, an: 3, med: 4, h: 'Unnið með það sem gerðist', x: 'Fólki með alvarlegar hugrofsraskanir batnaði í framvirkum rannsóknum. Slembaðar rannsóknir vantar.', r: ['rask_hug_deilur', 'rask_hug_medf'], vissa: 'ovist' },
  ],
  breytt: [
    { n: 'Klofið sjálf', adur: 'Fólk með fleiri en eitt sjálf er hættulegt eins og í bíómyndum.', nu: 'Rofin sjálfsmynd (DID) tengist oftast miklum áföllum í æsku. Greiningin er umdeild en munur sést á heilamyndum hópa.', vissa: 'liklegt', r: ['rask_hug_did', 'rask_hug_deilur'] },
    { n: 'Uppspuni', adur: 'Hugrof er ímyndun eða leikaraskapur.', nu: 'Sterk tengsl eru við áföll og viðbrögð heilans mælast öðruvísi.', vissa: 'liklegt', r: ['rask_hug_deilur', 'rask_hug_sjalf'] },
  ],
  spurn: [
    { q: 'Hvernig virðist framheilinn haga sér í hugrofi?', o: ['Hann dempar tilfinningar of mikið', 'Hann hættir alveg að starfa', 'Hann stýrir hjartslætti', 'Hann stækkar hratt'], x: 'Í venjulegri áfallastreitu er bremsan of veik.', r: ['rask_hug_brems'] },
    { q: 'Hvað greinir óraunveruleikatilfinningu frá geðrofi?', o: ['Fólk veit að tilfinningin er blekking', 'Hún veldur alltaf hita', 'Hún kemur aðeins í svefni', 'Ekkert'], x: 'Raunveruleikamatið er heilt.', r: ['rask_hug_tidni'] },
    { q: 'Hvaða minni vantar oftast í hugrofsminnisleysi?', o: ['Minningar um eigin ævi', 'Tungumálið', 'Hvernig á að hjóla', 'Nöfn á litum'], x: 'Oftast vantar það sem gerðist á undan.', r: ['rask_hug_minni'] },
    { q: 'Hve algeng er röskun með afpersónugervingu?', o: ['Um 1%', 'Um 30%', 'Um 0,0001%', 'Um 60%'], x: 'Stutt rof er miklu algengara.', r: ['rask_hug_tidni'] },
  ],
  visb: ['Nemandi segir að heimurinn sé eins og bíómynd.', 'Röddin hljómar eins og hún komi frá einhverjum öðrum.', 'Hann veit að þetta er ekki raunverulegt.', 'Þetta byrjaði eftir langvarandi álag og hefur varað í átta mánuði.'],
}
