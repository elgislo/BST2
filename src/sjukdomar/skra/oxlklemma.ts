import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d8c49c', 'Sin'], ['#b0443c', 'Vöðvi'], ['#6cb4d8', 'Hálabelgur'], ['#c8b48e', 'Bein'], ['#a8c0d0', 'Brjósk']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const oxlklemma: Sjukdomur = {
  id: 'oxlklemma', n: 'Klemma í öxl', flokkur: 'gigt', iBlodi: false, lina: 'Sin og hálabelgur eru aum í þröngu bili undir beini', litur: '#6cb4d8', leit: 'axlarklemma þrengslaheilkenni axlarverkur klemma öxl impingement subacromial pain syndrome supraspinatus ofankambsvöðvi hálabelgur bursitis axlarhyrna rotator cuff sinabólga',
  hvar: {
    h: 'Undir axlarhyrnunni', x: 'Þar er þröngt bil. Um það fara sin og hálabelgur. Smelltu á stað.', b: 'Gr 708–709, 712, 717',
    stadir: [
      { id: 'bil', n: 'Bilið undir axlarhyrnu', p: [1.3, 4.75, 0.1], hl: 90, sv: 'blettur', d: 8, m: 'Þröngt bil', an: { h: 'Um 1 til 1,5 cm', x: 'Axlarhyrnan er þakið og kúlan á upphandleggnum er gólfið.', b: 'Gr 709, 712', r: ['sub_yfir'] }, med: { h: 'Sin og belgur eru aum', x: 'Þau þrútna en bilið stækkar ekki.', b: 'Gr 712' } },
      { id: 'handleggur', n: 'Utanverð öxl', p: [1.75, 4.0, 0.15], hl: 90, sv: 'blettur', d: 9, m: 'Þar finnst verkurinn', med: { h: 'Verkur þegar handlegg er lyft', x: 'Hann finnst oft utan á upphandleggnum og líka á nóttunni.', r: ['sub_leid', 'sub_yfir'] } },
      { id: 'vodvi', n: 'Ofankambsvöðvi', p: [0.75, 4.95, -0.35], hl: -90, sv: 'blettur', d: 9, m: 'Sinin kemur héðan', an: { h: 'Kemur handleggnum af stað', x: 'Hann lyftir fyrstu 15 gráðurnar. Svo tekur axlarvöðvinn við.', b: 'Gr 717' }, med: { h: 'Sinin fær lítið blóð', x: 'Hún þolir því endurtekið álag verr en margar aðrar sinar.', b: 'Gr 712' } },
    ],
  },
  bilun: {
    sena: 'Bilid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Belgurinn smyr leiðina', x: 'Sinin rennur undir beininu þegar handleggurinn lyftist.', b: 'Gr 708, 717' },
    sjuk: { h: 'Þrýstingur á auman vef', x: 'Bilið er þrengst þegar handleggurinn vísar beint út. Þá er þrýst á þrútna sin og belg.', b: 'Gr 712', r: ['sub_yfir'] },
  },
  framvinda: {
    sena: 'Bilid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Nóg pláss', x: 'Vöðvarnir í kringum axlarliðinn halda kúlunni niðri á meðan handleggurinn lyftist.', b: 'Gr 709, 717' },
      { n: 'Álag', h: 'Handleggurinn oft uppi', x: 'Algengt við sund, kastíþróttir og vinnu fyrir ofan höfuð, til dæmis málningarvinnu.', r: ['sub_yfir'] },
      { n: 'Bólga', h: 'Belgurinn þrútnar', x: 'Vökvi safnast í hann og þrýstingurinn eykst í hverri lyftu.', b: 'Gr 712–713' },
      { n: 'Slit', h: 'Sinin þykknar og veikist', x: 'Þræðirnir verða óreglulegir og kalk getur sest í sinina.', b: 'Gr 712' },
      { n: 'Rifa', h: 'Sinin getur rifnað', x: 'Það gerist hjá sumum, einkum þegar aldurinn færist yfir. Þá verður erfiðara að lyfta handleggnum.', b: 'Gr 712', r: ['sub_leid'] },
    ],
    smatt: 'Fræðimenn eru ekki sammála um hvort klemman sé orsök verksins eða hvort sinin slitni fyrst innan frá. Þess vegna er nú oft talað um verk undir axlarhyrnu frekar en klemmu.',
  },
  einkenni: [
    { id: 'lyfta', n: 'Sárt að lyfta til hliðar', p: [1.75, 4.0, 0.15], x: 'Verst er um miðja leið. Ofar getur verkurinn minnkað aftur.', kedja: ['Sinin og belgurinn klemmast.', 'Bilið er þrengst um miðja lyftu.', 'Vefurinn er þrútinn.'], b: 'Gr 712', r: ['sub_leid'] },
    { id: 'ofar', n: 'Erfitt að vinna fyrir ofan höfuð', p: [2.1, 3.2, 0.2], x: 'Til dæmis að ná upp í skáp, greiða sér eða hengja upp þvott.', kedja: ['Handleggurinn er lengi uppi.', 'Þrýstingur á sinina helst.'], r: ['sub_yfir'] },
    { id: 'nott', n: 'Verkur á nóttunni', p: [1.35, 4.5, 0.1], x: 'Oftast þegar legið er á öxlinni.', kedja: ['Þyngd líkamans þrýstir á öxlina.', 'Belgurinn er aumur.'], r: ['sub_yfir'] },
    { id: 'mattur', n: 'Minni kraftur', p: [1.9, 3.5, 0.2], x: 'Fólk hlífir öxlinni. Mikið máttleysi getur bent til rifu.', kedja: ['Vöðvinn nær ekki að toga af krafti.', 'Sinin er sár eða rifin.'], b: 'Gr 712', r: ['sub_leid'] },
  ],
  maeling: {
    h: 'Hvernig finnst hún?', x: 'Ekkert eitt próf dugar. Nokkur eru notuð saman.', r: ['sub_leid'],
    lidir: [
      { id: 'bogi', n: 'Sársaukabogi', heil: 'Handleggurinn fer alla leið án verks.', x: 'Handleggnum er lyft rólega til hliðar. Verkur kemur um miðja leið og hverfur svo.', r: ['sub_leid'], s: 0.5 },
      { id: 'hawkins', n: 'Próf Hawkins og Kennedy', heil: 'Enginn verkur.', x: 'Handleggnum er lyft fram með boginn olnboga og honum snúið inn. Þá þrýstist sinin upp að þakinu.', r: ['sub_leid'], s: 0.5 },
      { id: 'omun', n: 'Ómun', heil: 'Sinin er jöfn og heil.', x: 'Hún sýnir vökva í belgnum, þykka sin eða rifu. Oftast er beðið með hana í um sex vikur.', b: 'Gr 713, 832', r: ['sub_leid'], s: 0.75 },
    ],
  },
  kedja: ['Endurtekið álag með handlegg uppi', 'Sin og hálabelgur þrútna', 'Þrýstingur eykst í þröngu bili', 'Verkur þegar handlegg er lyft'],
  lyf: [{ id: 'ibufen', skref: 'Verkurinn', hlekkur: 1 }, { id: 'parasetamol', skref: 'Áhrifin', hlekkur: 3 }],
  inngrip: [
    { id: 'thjalfun', n: 'Æfingar', hlekkur: 0, an: 2, med: 5, h: 'Vöðvarnir stýra kúlunni betur', x: 'Æfingar með litlu álagi styrkja vöðvana um herðablaðið og axlarliðinn. Um þriðjungur finnur þó enn fyrir öxlinni eftir ár.', r: ['sub_leid'] },
    { id: 'steri', n: 'Barksterasprauta', hlekkur: 1, an: 2, med: 6, h: 'Belgurinn hjaðnar', x: 'Lyfinu er sprautað í bilið. Það dregur úr verk fyrstu átta vikurnar en ekki til lengdar.', r: ['sub_leid'] },
    { id: 'adgerd', n: 'Aðgerð', hlekkur: 2, an: 3, med: 7, h: 'Fræst neðan af beininu', x: 'Bilið stækkar en gagnið er lítið. Eftir hálft ár mældist öxlin nær eins hjá þeim sem fóru í sýndaraðgerð, og eftir tvö ár var niðurstaðan svipuð í annarri rannsókn.', r: ['sub_csaw', 'sub_fim', 'sub_coch'] },
  ],
  spurn: [
    { q: 'Hvaða sin liggur undir axlarhyrnunni?', o: ['Sin ofankambsvöðvans', 'Sin þríhöfðans', 'Hásinin', 'Sin axlarvöðvans'], x: 'Hún festist efst á upphandleggsbeinið.', b: 'Gr 712, 717' },
    { q: 'Hvenær er bilið þrengst?', o: ['Þegar handleggurinn vísar beint út', 'Þegar handleggurinn hangir', 'Þegar olnboginn er beygður', 'Þegar hnefinn er krepptur'], x: 'Þess vegna er verst um miðja lyftu.', r: ['sub_yfir'] },
    { q: 'Hvert er hlutverk hálabelgsins?', o: ['Að minnka núning milli sinar og beins', 'Að framleiða blóðfrumur', 'Að festa sinina við beinið', 'Að lyfta handleggnum'], x: 'Hann er flatur poki með smávegis af vökva.', b: 'Gr 708' },
    { q: 'Hvernig kom aðgerðin út í samanburði við sýndaraðgerð?', o: ['Nær enginn munur', 'Mun betur', 'Mun verr', 'Það hefur aldrei verið kannað'], x: 'Tvær stórar rannsóknir komust að sömu niðurstöðu.', r: ['sub_csaw', 'sub_fim'] },
  ],
  visb: ['Málarar og sundfólk þekkja mig vel.', 'Það er vont að sofa á annarri hliðinni.', 'Verst er þegar handleggurinn er kominn hálfa leið upp.', 'Sin og hálabelgur eru aum undir beininu efst á öxlinni.'],
}
