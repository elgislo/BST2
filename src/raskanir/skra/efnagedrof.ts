import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffd24a', 'Dópamín'], ['#7fc4ff', 'Skiptir máli'], ['#ff6a7a', 'Virðist skipta máli']]
export const efnagedrof: Roskun = {
  id: 'efnagedrof', n: 'Geðrof af völdum efna', flokkur: 'gedrof', lina: 'Þegar efni lætur tilviljanir virðast tengjast', litur: '#ff7f8e', leit: 'geðrof af völdum efna vímuefnageðrof kannabisgeðrof amfetamíngeðrof kókaíngeðrof lyfjageðrof substance induced psychosis ofskynjanir ranghugmyndir vænisýki', hjalp: 'bradagedi', tenglar: [['Skammvinnt geðrof og skyldar raskanir', '#/raskanir/gedrofannad'], ['Geðklofi', '#/raskanir/gedklofi'], ['Vímuefni', '#/vimuefni']],
  hvar: {
    h: 'Ólík efni, svipuð útkoma', x: 'Efnin fara hvert sína leið í heilanum en geta öll endað í geðrofi. Smelltu á stað.', b: 'Me 409, 416, 653',
    stadir: [
      stad('umbun', 'Örvandi efni', { h: 'Merkir það sem skiptir máli', x: 'Dópamín losnar þegar eitthvað er mikilvægt.', b: 'Me 377' }, { h: 'Allt fær merkingu', x: 'Amfetamín og kókaín auka dópamín. Þá geta tilviljanir virst mikilvægar og úr því verða ranghugmyndir.', b: 'Me 409, 416; St 506', r: ['rask_efg_vaegi'], vissa: 'liklegt' }, undefined, 125),
      stad('framheili', 'Ketamín og PCP', { h: 'Glútamat heldur hugsun í röð', x: 'Taugafrumur í framheila tala saman með glútamati og NMDA-viðtökum.', b: 'Me 78, 653' }, { h: 'Viðtakinn lokast', x: 'Ketamín lokar NMDA-viðtakanum. Fólk án geðrofssögu fékk skammvinn einkenni sem líkjast geðklofa, líka doða og óskipulega hugsun.', b: 'Me 653', r: ['rask_efg_ketamin'], vissa: 'stadfest' }),
      stad('hnakki', 'LSD og psilocybin', { h: 'Vinnur úr sjón', x: 'Sjónbörkurinn setur saman myndina sem augun senda.', b: 'Gu 624' }, { h: 'Sér það sem er ekki', x: 'Efnin kveikja á 5-HT2A-viðtakanum. Því betur sem honum var lokað fyrir fram, því minni urðu áhrif psilocybins.', b: 'RD 505', r: ['rask_efg_psilo'], vissa: 'stadfest' }),
      stad('mandla', 'Kannabis', { h: 'Metur ógn', x: 'Mandlan ákveður hvort eitthvað sé hættulegt.', b: 'Me 76' }, { h: 'Tortryggni og kvíði', x: 'Í blindaðri rannsókn vakti hreint THC skammvinn geðrofseinkenni og kvíða hjá fólki án geðrofssögu. Hvar í heilanum það gerist er minna vitað.', r: ['rask_efg_thc'], vissa: 'liklegt' }),
      stad('hud', 'Skordýr sem eru ekki til', { h: 'Finnur snertingu', x: 'Boð um snertingu berast frá húð til heila.', b: 'Gu 571' }, { h: 'Skrið undir húðinni', x: 'Þetta er þekkt eftir kókaín og amfetamín og líka í áfengisfráhvörfum.', b: 'Me 409, 416; Go 1166', vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Thraedir', horn: HORN, lykill: LYKILL,
    heil: { h: 'Einn þráður í einu', x: 'Síminn hringir og fær athygli. Bíllinn og glugginn skipta ekki máli.', b: 'Me 377' },
    sjuk: { h: 'Þráður að öllu', x: 'Ljós í glugga, bíll og ókunnug manneskja virðast hluti af sömu sögu. Kenningin er að of mikið dópamín gefi öllu vægi.', b: 'Me 416', r: ['rask_efg_vaegi'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Thraedir', horn: HORN, lykill: LYKILL, heiti: 'Frá vímu að eftirfylgd',
    stig: [
      { n: 'Án efna', h: 'Athyglin velur', x: 'Lítil dópamínboð fylgja því sem skiptir máli.', b: 'Me 377' },
      { n: 'Víma', h: 'Boðin magnast', x: 'Tortryggni eða skynvillur í vímu ganga oftast yfir með henni. Það er ekki geðrofsröskun.', b: 'Me 481', r: ['rask_efg_yfir'], vissa: 'stadfest' },
      { n: 'Næming', h: 'Sama magn, meira svar', x: 'Í lítilli rannsókn á tíu körlum losnaði meira dópamín við sama magn af amfetamíni tveimur vikum síðar og enn ári síðar.', b: 'Me 409; St 506', r: ['rask_efg_naem'], vissa: 'liklegt' },
      { n: 'Geðrof', h: 'Raddir og ofsóknarhugmyndir', x: 'Um 37% þeirra sem misnotuðu metamfetamín höfðu fengið slíkt geðrof í samantekt 17 rannsókna.', b: 'Me 416', r: ['rask_efg_tidni'], vissa: 'stadfest' },
      { n: 'Efnið farið', h: 'Einkennin dvína', x: 'Oftast hverfa þau fljótt þegar notkun hættir. Ef þau vara lengur en mánuð er leitað annarra skýringa.', b: 'GG 299, 419', r: ['rask_efg_yfir'], vissa: 'stadfest' },
      { n: 'Næstu ár', h: 'Fjórðungur greinist með geðklofa', x: 'Hlutfallið er hæst eftir kannabis, 34%, og lægst eftir róandi lyf, 9%. Þess vegna skiptir eftirfylgd máli.', r: ['rask_efg_umbr'], vissa: 'stadfest' },
    ],
    smatt: 'Þræðirnir eru líking. Geðrof er bráðamál: hringdu í 112 eða leitaðu á bráðamóttöku.',
  },
  einkenni: [
    { id: 'ofsokn', n: 'Ofsóknarhugmyndir', p: pt('mandla'), x: 'Sannfæring um að vera elt eða undir eftirliti.', kedja: ['Dópamín gefur tilviljunum vægi.', 'Heilinn býr til sögu sem skýrir þær.'], b: 'Me 416', r: ['rask_efg_vaegi'] },
    { id: 'raddir', n: 'Raddir og sýnir', p: pt('heyrnarborkur'), x: 'Ofskynjanir koma með fullri meðvitund, ólíkt óráði.', kedja: ['Skynbörkurinn virkjast án áreitis.', 'Upplifunin virðist raunveruleg.'], b: 'Me 416; Go 1166' },
    { id: 'skrid', n: 'Skrið á húð', p: pt('hud'), x: 'Tilfinning um smádýr á húðinni eða undir henni. Fólk getur klórað sig til blóðs.', kedja: ['Heilinn finnur snertingu sem er ekki til.', 'Kláðinn og klórið valda sárum.'], b: 'Me 409; Go 1166' },
    { id: 'ors', n: 'Uppnám', p: pt('hreyfibork'), x: 'Óróleiki, hræðsla og svefnleysi.', kedja: ['Örvandi efni halda heilanum vakandi.', 'Hræðslan við ofsækjendur eykur uppnámið.'], b: 'GG 298, 299' },
  ],
  maeling: {
    h: 'Tímaröðin segir mest', x: 'Einkennin sjálf líkjast geðklofa. Því er spurt hvað kom fyrst og hvað gerist án efnisins.', r: ['rask_efg_yfir', 'rask_efg_amf'],
    lidir: [
      { id: 'rod', n: 'Hvað kom fyrst?', heil: 'Engin einkenni.', x: 'Einkenni sem byrja í vímu eða fráhvörfum benda til efnisins. Ef þau voru komin áður er annað líklegra.', r: ['rask_efg_yfir'], s: 0.2 },
      { id: 'prof', n: 'Þvagprufa', heil: 'Ekkert finnst.', x: 'Hún sýnir hvort efni var tekið nýlega en ekki hvort það olli geðrofinu.', r: ['rask_efg_yfir'], s: 0.4 },
      { id: 'vit', n: 'Er vitundin skýr?', heil: 'Veit hvar og hvenær.', x: 'Rugl og sveiflur í vitund benda til óráðs. Þá er leitað að bráðri orsök í líkamanum.', b: 'Go 1166', r: ['rask_efg_yfir'], s: 0.6 },
      { id: 'man', n: 'Mánuði síðar', heil: 'Einkennin eru farin.', x: 'Ef geðrofið stendur enn án efnisins er hugsað um geðklofa eða skyldar raskanir.', r: ['rask_efg_yfir'], s: 0.8 },
    ],
  },
  kedja: ['Efni raskar boðum í heila', 'Næming við endurtekna notkun', 'Tilviljanir fá merkingu', 'Geðrof'],
  lyf: [{ id: 'aripiprasol', skref: 'Jafnvægið', hlekkur: 2 }, { id: 'quetiapin', skref: 'D2-viðtakinn', hlekkur: 2 }],
  inngrip: [
    { id: 'haetta', n: 'Efnið burt', hlekkur: 0, an: 3, med: 4, h: 'Oft nóg eitt og sér', x: 'Einkenni af völdum efna hverfa oftast þegar notkun hættir. Rólegt umhverfi og svefn hjálpa á meðan.', b: 'GG 299, 419', r: ['rask_efg_yfir'], vissa: 'stadfest' },
    { id: 'lyf', n: 'Geðrofslyf', hlekkur: 2, an: 3, med: 4, h: 'Loka dópamínviðtökum', x: 'Einkenni minnkuðu með olansapíni, halóperidóli, risperidóni og aripíprasóli í litlum rannsóknum. Lyfleysa var ekki til samanburðar.', r: ['rask_efg_cochrane', 'rask_efg_ari'], vissa: 'liklegt' },
    { id: 'eftir', n: 'Stuðningur við að hætta', hlekkur: 1, an: 2, med: 0, h: 'Minnkar líkur á nýju geðrofi', x: 'Eftir fyrsta geðrof farnaðist þeim best sem hættu á kannabis. Hjá þeim sem notuðu sterkt kannabis daglega voru líkur á bakslagi um þrefaldar.', r: ['rask_efg_bakslag'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Bara eitrun?', adur: 'Geðrof af efnum er tímabundið og þarf enga eftirfylgd.', nu: 'Tæpur þriðjungur greindist síðar með geðklofa eða geðhvörf í danskri skráningu. Helmingur þeirra sem fengu geðklofa greindist eftir meira en þrjú ár.', vissa: 'stadfest', r: ['rask_efg_danmork'] },
    { n: 'Veldur efnið geðklofa?', adur: 'Efnið býr til geðklofa hjá hverjum sem er.', nu: 'Óvíst. Það getur flýtt fyrir eða afhjúpað viðkvæmni sem var til staðar, og sum gen tengjast hvoru tveggja.', vissa: 'ovist', b: 'Me 416', r: ['rask_efg_amf'] },
    { n: 'Kannabis er hættulaust', adur: 'Kannabis hefur engin tengsl við geðrof.', nu: 'Dagleg notkun á sterku kannabis tengdist nærri fimmföldum líkum á geðrofsröskun í evrópskri rannsókn. Hún sýnir tengsl en sannar ekki orsök.', vissa: 'liklegt', r: ['rask_efg_evropa'] },
    { n: 'Eitt boðefni', adur: 'Allt geðrof er of mikið dópamín.', nu: 'Ketamín fer í gegnum glútamat og psilocybin í gegnum serótónín.', vissa: 'stadfest', b: 'Me 653', r: ['rask_efg_ketamin', 'rask_efg_psilo'] },
  ],
  spurn: [
    { q: 'Hvað er næming?', o: ['Svarið við sama magni verður sterkara með tímanum', 'Svarið við sama magni verður veikara', 'Ofnæmi fyrir efninu', 'Efnið hættir að virka alveg'], x: 'Þol er andstæðan.', b: 'Me 409' },
    { q: 'Hvaða viðtaka lokar ketamín?', o: ['NMDA-viðtakanum', 'D2-viðtakanum', '5-HT2A-viðtakanum', 'CB1-viðtakanum'], x: 'Einkennin líkjast geðklofa en fara oftast með efninu.', b: 'Me 653', r: ['rask_efg_ketamin'] },
    { q: 'Hvenær er frekar leitað annarra skýringa en efnisins?', o: ['Þegar geðrofið varir lengur en mánuð án þess', 'Þegar það hverfur á tveimur dögum', 'Þegar þvagprufa er jákvæð', 'Þegar fólk heyrir raddir'], x: 'Tímaröðin er helsta vísbendingin.', r: ['rask_efg_yfir'] },
    { q: 'Hve margir greinast síðar með geðklofa eftir geðrof af völdum efna?', o: ['Um fjórðungur', 'Nær enginn', 'Um 90%', 'Allir'], x: 'Hlutfallið er hæst eftir kannabis.', r: ['rask_efg_umbr'] },
    { q: 'Hvað skilur óráð frá geðrofi af völdum efna?', o: ['Vitundin er skert og sveiflast', 'Aðeins raddir heyrast', 'Það kemur bara hjá börnum', 'Það varir alltaf í ár'], x: 'Óráð bendir til bráðrar truflunar í líkamanum.', b: 'Go 1166', r: ['rask_efg_yfir'] },
  ],
  visb: ['Þrítug manneskja hefur notað amfetamín í nokkur ár.', 'Hún er sannfærð um að bílarnir fyrir utan fylgist með henni.', 'Hún veit vel hvaða dagur er og hvar hún er.', 'Tveimur vikum eftir að notkun hættir eru hugmyndirnar farnar.'],
}
