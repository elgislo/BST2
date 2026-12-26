import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#5aa8e0', 'Rólegt'], ['#ff7a3a', 'Pirringur'], ['#ffd24a', 'Mótlæti']]
export const dmdd: Roskun = {
  id: 'dmdd', n: 'DMDD', flokkur: 'skap', lina: 'Pirringur sem fer ekki og köst sem flæða yfir, hjá börnum', litur: '#ff9a5c', leit: 'dmdd disruptive mood dysregulation disorder pirringur skapofsaköst reiðiköst barna severe mood dysregulation smd skapstyggð irritability', hjalp: 'lidan', tenglar: [['Hvatastjórnun og hegðun', '#/raskanir/hvatastjornun'], ['Geðhvörf', '#/raskanir/gedhvorf'], ['ADHD', '#/heilkenni/adhd']],
  hvar: {
    h: 'Barmafullt alla daga', x: 'DMDD stendur fyrir disruptive mood dysregulation disorder. Barnið er pirrað flesta daga og tekur mikil köst að minnsta kosti þrisvar í viku. Smelltu á stað.', r: ['rask_dmd_skyn', 'rask_dmd_saga'],
    stadir: [
      stad('mandla', 'Fylgir pirringnum', { h: 'Metur svip og ógn', x: 'Mandlan svarar andlitum áður en við hugsum um þau.', b: 'Me 76, 561' }, { h: 'Virknin fylgir pirringnum', x: 'Í rannsókn á 25 ungmennum með DMDD fylgdi virkni möndlunnar því hve pirruð þau voru, sama hvaða svip þau sáu.', r: ['rask_dmd_andlit'], vissa: 'liklegt' }),
      stad('umbun', 'Vonbrigðin vega þungt', { h: 'Lærir af umbun', x: 'Djúpkjarnar heilans bera saman það sem við bjuggumst við og það sem við fengum.', b: 'Me 78' }, { h: 'Næmara fyrir umbun sem bregst', x: 'Kenningin er að vonbrigði hafi meiri áhrif þegar umbunin sem barnið bjóst við kemur ekki.', r: ['rask_dmd_likan'], vissa: 'liklegt' }),
      stad('framheili', 'Vinnur harðar eftir mótlæti', { h: 'Beinir athygli', x: 'Framheilinn hjálpar okkur að jafna okkur og halda áfram.', b: 'Me 78' }, { h: 'Meiri áreynsla', x: 'Í rannsókn var virkni í framheila og djúpkjörnum meiri eftir mótlæti hjá þeim sem voru pirraðri. Tengslin voru sterkari hjá yngri börnum.', r: ['rask_dmd_heili'], vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Barmur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Rými fyrir dropann', x: 'Mótlæti er eins og dropi í glas. Það gárast og sléttist svo aftur.', b: 'Me 78' },
    sjuk: { h: 'Einn dropi og það flæðir', x: 'Pirringurinn er stöðugur og því þarf lítið til. Kastið er langt úr takti við tilefnið.', r: ['rask_dmd_skyn'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Barmur', horn: HORN, lykill: LYKILL, heiti: 'Glasið í ólíkum aðstæðum',
    stig: [
      { n: 'Venjulega', h: 'Lágt í glasinu', x: 'Öll börn verða reið. Smábörn taka oft köst og þeim fækkar með aldri.', r: ['rask_dmd_algengi'] },
      { n: 'Pirringur', h: 'Fullt á milli kasta', x: 'Skapið er þungt flesta daga, líka þegar ekkert er að. Það hefur staðið í ár eða meira.', r: ['rask_dmd_skyn'], vissa: 'stadfest' },
      { n: 'Köst', h: 'Þrisvar í viku eða oftar', x: 'Öskur eða högg, langt umfram tilefnið. Þetta byrjar fyrir tíu ára aldur.', r: ['rask_dmd_skyn'], vissa: 'stadfest' },
      { n: 'Geðhvörf til samanburðar', h: 'Þar kemur þetta í lotum', x: 'Í geðhvörfum breytist skapið í skýrum lotum. Aðeins 1 af 84 börnum með stöðugan pirring fékk slíka lotu á rúmum tveimur árum, en 58 af 93 með geðhvörf.', r: ['rask_dmd_gedhv'], vissa: 'stadfest' },
      { n: 'Fullorðinsár', h: 'Kvíði og þunglyndi algengari', x: 'Fólk sem var með DMDD sem börn var oftar með kvíða og þunglyndi um tvítugt. Þetta eru meðaltöl, ekki örlög.', r: ['rask_dmd_fullo'], vissa: 'liklegt' },
      { n: 'Með stuðningi', h: 'Lækkar í glasinu', x: 'Barnið lærir að þola mótlæti og foreldrar að bregðast við á nýjan hátt.', r: ['rask_dmd_medf', 'rask_dmd_dbt'], vissa: 'liklegt' },
    ],
    smatt: 'Glasið er líking, ekki mæling. Línan sýnir dæmi um fjórar vikur.',
  },
  einkenni: [
    { id: 'pirr', n: 'Stöðugur pirringur', p: pt('mandla'), x: 'Aðrir taka eftir honum heima og í skóla.', kedja: ['Mandlan svarar sterkar eftir því sem pirringurinn er meiri.', 'Lítið rými er eftir fyrir mótlæti.'], r: ['rask_dmd_andlit', 'rask_dmd_skyn'] },
    { id: 'kast', n: 'Köst', p: pt('hnakki'), x: 'Öskur, hurðaskellur eða högg út af smámunum.', kedja: ['Umbun sem bregst vegur þungt.', 'Bremsan nær ekki inn í tíma.'], r: ['rask_dmd_likan'] },
    { id: 'svipur', n: 'Hlutlaus svipur virðist reiður', p: pt('auga'), x: 'Óljós andlit eru oftar túlkuð sem fjandsamleg.', kedja: ['Heilinn leitar að ógn.', 'Þá virðist annað fólk oftar vera reitt.'], r: ['rask_dmd_tulk'] },
    { id: 'tengsl', n: 'Vinir og skóli', p: pt('munnur'), x: 'Erfiðara er að halda vinum og börnunum er oftar vísað úr skóla tímabundið.', kedja: ['Köstin fæla aðra frá.', 'Einangrun og skammir auka pirringinn.'], r: ['rask_dmd_algengi'] },
  ],
  maeling: {
    h: 'Tíðni, tími og aldur', x: 'Greiningin er gerð með viðtölum við barn og foreldra. Það er engin blóðprufa eða heilamynd til.', r: ['rask_dmd_skyn'],
    lidir: [
      { id: 'tidni', n: 'Hve oft?', heil: 'Köst eru sjaldgæf eftir leikskólaaldur.', x: 'Þrisvar í viku eða oftar, og pirringur á milli.', r: ['rask_dmd_skyn', 'rask_dmd_algengi'], s: 0.4 },
      { id: 'timi', n: 'Hve lengi?', heil: 'Erfið vika eða erfiður mánuður.', x: 'Í 12 mánuði eða lengur, án þess að þrír mánuðir í röð hafi verið góðir.', r: ['rask_dmd_skyn'], s: 0.2 },
      { id: 'aldur', n: 'Hvenær byrjaði það?', heil: 'Smábörn taka oft köst.', x: 'Upphafið er fyrir tíu ára aldur.', r: ['rask_dmd_skyn'], s: 0.4 },
      { id: 'lotur', n: 'Eru lotur?', heil: 'Engar lotur.', x: 'Ef skapið breytist í skýrum lotum er hugsað um geðhvörf.', r: ['rask_dmd_gedhv', 'rask_dmd_saga'], s: 0.6 },
    ],
  },
  kedja: ['Erfðir og umhverfi', 'Pirringur flesta daga', 'Mótlæti vegur of þungt', 'Köst, einangrun og skammir'],
  lyf: [{ id: 'concerta', skref: 'Ferjan', hlekkur: 1 }, { id: 'escitalopram', skref: 'Ferjan', hlekkur: 1 }],
  inngrip: [
    { id: 'dbt', n: 'DBT fyrir börn', hlekkur: 2, an: 2, med: 5, h: 'Barn og foreldrar læra saman', x: 'Í lítilli rannsókn á 43 börnum leið 90% betur eftir díalektíska atferlismeðferð en 45% eftir hefðbundna aðstoð.', r: ['rask_dmd_dbt'], vissa: 'liklegt' },
    { id: 'foreldrar', n: 'Foreldrafærni og HAM', hlekkur: 3, an: 2, med: 5, h: 'Æfa sig í að þola mótlæti', x: 'Aðferðir sem virka við hegðunarvanda eru aðlagaðar. Barnið mætir smáu mótlæti í öruggu umhverfi. Stórar rannsóknir vantar.', r: ['rask_dmd_medf'], vissa: 'ovist' },
    { id: 'lyf', n: 'Tvö lyf saman', hlekkur: 1, an: 2, med: 5, h: 'Örvandi lyf og SSRI-lyf', x: 'Í rannsókn á 49 ungmennum svöruðu 35% þegar sítalópram bættist við metýlfenídat en 6% með lyfleysu. Færni í daglegu lífi batnaði þó ekki meira.', r: ['rask_dmd_lyf'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Geðhvörf barna?', adur: 'Mörg börn með stöðugan pirring fengu greininguna geðhvörf og geðrofslyf.', nu: 'DMDD kom í DSM-5 árið 2013 til að aðgreina þau. Stöðugur pirringur leiðir sjaldan til geðhvarfa.', vissa: 'stadfest', r: ['rask_dmd_saga', 'rask_dmd_gedhv'] },
    { n: 'Sjálfstæð röskun?', adur: 'DMDD er skýrt afmörkuð röskun.', nu: 'Það er umdeilt. Hún kemur næstum alltaf með öðru, helst mótþróaþrjóskuröskun. ICD-11 flokkar pirringinn þar en ekki sér.', vissa: 'ovist', r: ['rask_dmd_icd', 'rask_dmd_stod', 'rask_dmd_algengi'] },
    { n: 'Litíum', adur: 'Það sem virkar við geðhvörfum ætti að virka hér.', nu: 'Í lítilli rannsókn var litíum ekki betra en lyfleysa. Nær helmingi barnanna leið betur áður en hún hófst.', vissa: 'liklegt', r: ['rask_dmd_litium'] },
    { n: 'Varir alla ævi?', adur: 'Svona börn breytast ekki.', nu: 'Átta árum síðar voru 71% barna með mikil einkenni ekki lengur með þau.', vissa: 'liklegt', r: ['rask_dmd_stod'] },
  ],
  spurn: [
    { q: 'Hvað skilur DMDD frá geðhvörfum?', o: ['Pirringurinn er stöðugur en ekki í lotum', 'Köstin eru alltaf á nóttunni', 'DMDD byrjar eftir þrítugt', 'Í DMDD er skapið alltaf gott á milli'], x: 'Í geðhvörfum breytist skapið í skýrum lotum.', r: ['rask_dmd_gedhv'] },
    { q: 'Hve tíð þurfa köstin að vera?', o: ['Þrisvar í viku eða oftar', 'Einu sinni á ári', 'Einu sinni í mánuði', 'Á hverri klukkustund'], x: 'Auk þess er pirringur á milli og þetta hefur staðið í ár.', r: ['rask_dmd_skyn'] },
    { q: 'Hvernig flokkar ICD-11 stöðugan pirring hjá börnum?', o: ['Með mótþróaþrjóskuröskun', 'Með geðhvörfum', 'Með kvíðaröskunum', 'Hún nefnir hann ekki'], x: 'DSM-5 fór aðra leið og bjó til DMDD.', r: ['rask_dmd_icd'] },
    { q: 'Hvað er algengara um tvítugt hjá þeim sem voru með DMDD sem börn?', o: ['Kvíði og þunglyndi', 'Geðhvörf hjá öllum', 'Flogaveiki', 'Ekkert sérstakt'], x: 'Einkennin breytast oft með aldrinum.', r: ['rask_dmd_fullo'] },
    { q: 'Hvað fylgdi pirringnum hjá ungmennum með DMDD þegar þau horfðu á andlit?', o: ['Virkni möndlunnar', 'Stærð augnanna', 'Virkni mænunnar', 'Hraði blóðflæðis í fótum'], x: 'Það átti við um alla svipi, ekki bara reiða.', r: ['rask_dmd_andlit'] },
  ],
  visb: ['Átta ára barn er pirrað flesta daga, líka í fríum.', 'Fjórum sinnum í viku tekur það kast sem varir í hálftíma.', 'Þetta hefur gengið svona í tvö ár, bæði heima og í skóla.', 'Enginn hefur séð skýrar lotur með mikilli orku og lítilli svefnþörf.'],
}
