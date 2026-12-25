import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffa23a', 'Kvefveira'], ['#5ab0d8', 'ICAM-1'], ['#ffe04a', 'Boðefni'], ['#8a1c2c', 'Æðar'], ['#b8d48a', 'Slím']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const kvef: Sjukdomur = {
  id: 'kvef', n: 'Kvef', flokkur: 'syking', lina: 'Svar líkamans stíflar nefið', litur: '#ffb45a', leit: 'cold rhinovirus nefrennsli hnerri hósti hálsbólga stíflað nef nefkvef flensa haus',
  hvar: {
    h: 'Í slímhúð nefsins', x: 'Mörg hundruð veirur geta valdið kvefi. Rínóveirur eiga um 40% af kvefi hjá fullorðnum. Smelltu á stað.', b: '452',
    stadir: [
      { id: 'nef', n: 'Nef', p: [0.05, 6.4, 1.05], hl: 90, sv: 'blettur', d: 7, m: 'Bólgin slímhúð', an: { h: 'Hitar, vætir og hreinsar loftið', x: 'Nefskeljarnar stækka yfirborðið. Slímið grípur ryk og bifhárin færa það aftur í kok.', b: '431, 435; Gr 1071' }, med: { h: 'Bólga og slím', x: 'Æðarnar víkka, slímhúðin þykknar og minna pláss er fyrir loft.', b: '452', r: ['kvef_bla'] } },
      { id: 'kok', n: 'Kok', p: [0.05, 5.7, 0.6], hl: 90, sv: 'blettur', d: 8, m: 'Særindi í hálsi', med: { h: 'Sama slímhúð heldur áfram', x: 'Veiran og bólgan ná oft niður í kok. Þá svíður við að kyngja.', b: 'Ro 512' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -80, lif: ['lungu'], m: 'Sleppa oftast', med: { h: 'Veirunni líður best í svölu nefi', x: 'Rínóveirur fjölga sér best við hitastigið í efri hluta öndunarvegarins. Kvef getur samt ýtt undir astma.', b: 'Ro 319; Ja 624' } },
    ],
  },
  bilun: {
    sena: 'Nefholid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Loftið kemst fram hjá nefskeljunum', x: 'Slímhúðin er full af æðum sem hita loftið. Þunnt lag af slími liggur yfir henni.', b: '431, 435; Gr 1071' },
    sjuk: { h: 'Slímhúðin fyllir nefið', x: 'Sýktu frumurnar eru að mestu heilar. Það eru boðefnin úr þeim sem valda bólgu, stíflu og rennsli.', r: ['kvef_bla'] },
  },
  framvinda: {
    sena: 'Nefholid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Opið nef', x: 'Bifhárin sópa slíminu aftur í kok og þar er því kyngt.', b: '431, 435; Gr 1071' },
      { n: 'Smit', h: 'Veiran finnur krók', x: 'Flestar rínóveirur festast við próteinið ICAM-1 á þekjufrumunum og komast þannig inn.', b: 'Ja 794', r: ['kvef_bla'] },
      { n: 'Neyðarboð', h: 'Fruman lætur vita', x: 'Hún sendir út boðefni eins og IL-6 og IL-8. Æðarnar víkka og vökvi lekur út í slímhúðina.', r: ['kvef_bla'] },
      { n: 'Fullt kvef', h: 'Stíflað og rennandi nef', x: 'Hvít blóðkorn streyma að og slímið eykst. Ólíkt inflúensu deyja fáar þekjufrumur.', b: '452', r: ['kvef_bla'] },
      { n: 'Bati', h: 'Oftast búið á 5–7 dögum', x: 'Mótefni gegn þessari veiru koma 1–2 vikum eftir smit. Til eru yfir 150 gerðir af rínóveirum og því er hægt að fá kvef aftur og aftur.', b: 'Ro 322', r: ['kvef_bla'] },
    ],
    smatt: 'Sýklalyf virka ekki á veirur. Kvef getur þó opnað leið fyrir bakteríur, til dæmis í eyru eða skúta.',
  },
  einkenni: [
    { id: 'stifla', n: 'Stíflað nef', p: [0.05, 6.4, 1.05], x: 'Stíflan er mest bólgin slímhúð, ekki bara slím.', kedja: ['Slímhúðin á nefskeljunum þykknar.', 'Æðarnar í henni víkka og leka.', 'Boðefni berast úr sýktum frumum.'], b: '452', r: ['kvef_bla'] },
    { id: 'rennsli', n: 'Nefrennsli', p: [0.05, 6.25, 1.05], x: 'Þunnt og vatnskennt.', kedja: ['Kirtlar í slímhúðinni seyta meira.', 'Vökvi lekur líka úr æðunum.', 'Boðefni ýta undir hvort tveggja.'], b: '452; Ro 512', r: ['kvef_bla'] },
    { id: 'hnerri', n: 'Hnerri', p: [0.05, 6.5, 1], x: 'Snögg hreinsun sem dreifir líka veirunni.', kedja: ['Heilastofninn sendir boð til öndunarvöðvanna.', 'Taugar í nefinu eru ertar.', 'Slímhúðin er bólgin.'], b: '452; Gu 473' },
    { id: 'hals', n: 'Særindi í hálsi', p: [0.05, 5.7, 0.6], x: 'Þurrkur og sviði þegar kyngt er.', kedja: ['Slímhúðin í kokinu er bólgin.', 'Veiran er komin í frumurnar þar.'], b: 'Ro 512', r: ['kvef_bla'] },
  ],
  maeling: {
    h: 'Kvef eða inflúensa?', x: 'Sjaldan þarf að mæla neitt. Einkennin segja oftast nóg.', b: '452',
    lidir: [
      { id: 'hiti', n: 'Hiti', heil: 'Um 37 °C.', x: 'Oftast enginn eða lítill. Inflúensa gefur yfirleitt hærri hita en 39 °C.', b: '452', s: 0.15 },
      { id: 'verkir', n: 'Vöðvaverkir', heil: 'Engir.', x: 'Litlir. Hrollur, höfuðverkur og verkir í vöðvum benda frekar á inflúensu.', b: '452', s: 0.15 },
      { id: 'nef', n: 'Nefið', heil: 'Opið og næstum þurrt.', x: 'Stíflað og rennandi. Þetta eru aðaleinkenni kvefs.', b: '452; Ro 512', s: 1 },
    ],
  },
  kedja: ['Veiran festist við frumur í nefinu', 'Sýktu frumurnar senda út boðefni', 'Æðar víkka og slímhúðin bólgnar', 'Nefið stíflast og rennur'],
  lyf: [
    { id: 'xylometazolin', skref: 'Nefholið', hlekkur: 2 },
  ],
  spurn: [
    { q: 'Hvað veldur stíflunni aðallega?', o: ['Bólgin slímhúð með víðum æðum', 'Dauðar frumur sem hrannast upp', 'Vöðvar sem herpa nefið saman', 'Bólga í miðsnesinu eingöngu'], x: 'Slímhúðin á nefskeljunum þykknar og lokar leiðinni.', b: '452', r: ['kvef_bla'] },
    { q: 'Við hvað festast flestar rínóveirur?', o: ['ICAM-1', 'Insúlínviðtaka', 'Blóðrauða', 'Bifhárin'], x: 'ICAM-1 er prótein sem hvít blóðkorn nota annars til að halda sér í.', b: 'Ja 794', r: ['kvef_bla'] },
    { q: 'Af hverju fáum við kvef aftur og aftur?', o: ['Veirurnar eru af svo mörgum gerðum', 'Líkaminn myndar aldrei mótefni', 'Veiran sefur alltaf í nefinu', 'Slímið eyðir mótefnum'], x: 'Mótefni gegn einni gerð duga illa gegn þeirri næstu.', b: 'Ro 322', r: ['kvef_bla'] },
    { q: 'Hvað bendir frekar á inflúensu en kvef?', o: ['Hár hiti og vöðvaverkir', 'Stíflað nef', 'Hnerri', 'Glært nefrennsli'], x: 'Kvef án fylgikvilla gefur yfirleitt ekki hita.', b: '452' },
  ],
  visb: ['Það er nánast enginn hiti.', 'Nefið rennur og hnerrarnir koma í röðum.', 'Leikskólabörn fá þetta oft á hverju ári.', 'Það gengur yfir á um viku án meðferðar.'],
}
