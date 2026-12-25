import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8a5ac8', 'Streptókokkur'], ['#e0a848', 'M-prótein'], ['#c8b8d8', 'Daufkyrningur'], ['#5ab8f0', 'Mótefni'], ['#ff5a4a', 'Eiturefni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const halsbolga: Sjukdomur = {
  id: 'halsbolga', n: 'Streptókokkahálsbólga', flokkur: 'syking', lina: 'Bakteríur sem átfrumur ná ekki taki á', litur: '#d8606a', leit: 'hálsbólga streptókokkar keðjukokkar strep throat tonsillitis pharyngitis hálskirtlar skarlatssótt kyngja penisillín',
  hvar: {
    h: 'Í koki og hálskirtlum', x: 'Oftast er hálsbólga af völdum veira og þá gagnast sýklalyf ekki. Hjá um fjórða hverju barni með hálsbólgu eru það streptókokkar. Smelltu á stað.', r: ['hals_pel'],
    stadir: [
      { id: 'kok', n: 'Hálskirtlar', p: [0.05, 5.75, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Rauðir og bólgnir', an: { h: 'Varðstöð í kokinu', x: 'Eitilvefur í slímhúðinni sem mætir því sem berst inn með mat og lofti.', b: 'Gr 1048; 410' }, med: { h: 'Bakterían sest að í varðstöðinni', x: 'Kirtlarnir roðna og stækka og oft kemur hvít skán á þá.', b: 'Gr 1048', r: ['hals_kum'] } },
      { id: 'eitlar', n: 'Eitlar á hálsi', p: [0.5, 5.3, 0.45], hl: 90, sv: 'blettur', d: 7, m: 'Bólgnir og aumir', med: { h: 'Eitlarnir taka við', x: 'Þeir taka við vessa frá kokinu. Þar fjölgar frumum sem verjast sýkingunni.', b: '415' } },
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: -90, lif: ['hjarta'], m: 'Getur skaðast síðar', med: { h: 'Gigtsótt er sjaldgæfur fylgikvilli', x: 'Mótefni gegn bakteríunni geta ráðist á hjartalokur, 2–3 vikum eftir sýkinguna.', b: 'Ro 391; Gu 267' } },
    ],
  },
  bilun: {
    sena: 'Kokid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Slímhúðin heldur', x: 'Hálskirtlarnir standa hvor sínum megin við úfinn. Í þeim eru eitilfrumur sem prófa það sem fer hjá.', b: 'Gr 1048; 410' },
    sjuk: { h: 'Átfrumurnar renna af bakteríunni', x: 'M-prótein á yfirborðinu kemur í veg fyrir að daufkyrningar gleypi hana. Bólgan vex á meðan.', b: 'Ro 323', r: ['hals_kum'] },
  },
  framvinda: {
    sena: 'Kokid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Bleikir hálskirtlar', x: 'Slímhúðin er heil og kirtlarnir sitja til hliðar.', b: 'Gr 1048' },
      { n: 'Smit', h: 'Dropar bera bakteríuna á milli', x: 'Hún festist við slímhúðina og fjölgar sér. Einkennin koma oftast 2–5 dögum seinna.', r: ['hals_kum'] },
      { n: 'Bólga', h: 'Snöggur hiti og særindi', x: 'Æðar víkka og daufkyrningar streyma að. Kokið verður eldrautt.', b: 'Ro 324', r: ['hals_kum'] },
      { n: 'Hámark', h: 'Sárt að kyngja', x: 'Skánin er úr daufkyrningum, dauðum frumum og bakteríum. Sumir stofnar gefa frá sér eiturefni sem valda skarlatssótt með rauðum útbrotum.', b: 'Ro 324; Ja 41', r: ['hals_bro'] },
      { n: 'Bati', h: 'Mótefnin koma', x: 'Þau setjast á bakteríuna svo átfrumur ná taki. Sýkingin gengur oftast yfir og slímhúðin jafnar sig alveg.', b: 'Ro 323, 324; Ja 552' },
    ],
    smatt: 'Kvef, hósti og hæsi benda frekar til veiru. Erfiðleikar við að anda eða opna munninn, slef eða mikil bólga öðrum megin geta bent til ígerðar og þá þarf læknishjálp strax.',
  },
  einkenni: [
    { id: 'sarindi', n: 'Særindi við að kyngja', p: [0.05, 5.7, 0.7], x: 'Verkurinn kemur oft snögglega.', kedja: ['Verkjataugar í kokinu verða viðkvæmar.', 'Bólguboðefni losna í slímhúðinni.', 'Streptókokkar setjast að í hálskirtlum.'], b: 'Ro 324', r: ['hals_kum'] },
    { id: 'hiti', n: 'Hiti', p: [0.1, 7.45, 0.75], x: 'Hækkar oft hratt og höfuðverkur getur fylgt.', kedja: ['Hitastillirinn í undirstúku hækkar.', 'Boðefni berast með blóði til heilans.', 'Átfrumur bregðast við bakteríunni.'], r: ['hals_kum', 'hals_pel'] },
    { id: 'eitlar', n: 'Aumir eitlar', p: [0.5, 5.3, 0.45], x: 'Finnast undir kjálkanum.', kedja: ['Eitlarnir stækka.', 'Eitilfrumum fjölgar þar hratt.', 'Bakteríur og brot úr þeim berast með vessa.'], b: '415' },
    { id: 'utbrot', n: 'Skarlatssótt', p: [0.4, 3.9, 0.95], x: 'Rauð útbrot, aðeins hjá sumum.', kedja: ['Mjög margar T-frumur virkjast í einu.', 'Eiturefni bakteríunnar er ofurvaki.', 'Stofninn ber gen fyrir eiturefninu.'], b: 'Ja 41, 241', r: ['hals_bro'] },
  ],
  maeling: {
    h: 'Er það baktería eða veira?', x: 'Útlitið eitt dugar ekki til að skera úr um það. Þess vegna er tekið strok úr kokinu.', r: ['hals_pel'],
    lidir: [
      { id: 'hradprof', n: 'Hraðpróf', heil: 'Neikvætt.', x: 'Leitar að sameindum af yfirborði bakteríunnar. Hjá fullorðnum finnur prófið um 9 af hverjum 10 sýkingum.', r: ['hals_cle'], s: 0.75 },
      { id: 'raektun', n: 'Ræktun', heil: 'Enginn vöxtur streptókokka.', x: 'Strokið er sett á æti og bakteríurnar fá að vaxa. Svarið kemur seinna en úr hraðprófi.', r: ['hals_cle'], s: 0.6 },
      { id: 'skodun', n: 'Skoðun', heil: 'Bleikt kok, litlir kirtlar.', x: 'Hiti, skán, aumir eitlar og enginn hósti auka líkur á streptókokkum en sanna þá ekki.', r: ['hals_pel', 'hals_kum'], s: 1 },
    ],
  },
  kedja: ['Bakterían festist í kokinu', 'M-prótein ver hana fyrir átfrumum', 'Bólga, hiti og skán', 'Mótefni myndast og sýkingin gengur yfir'],
  lyf: [{ id: 'amoxicillin', skref: 'Veggurinn', hlekkur: 0 }, { id: 'parasetamol', skref: 'Hitinn', hlekkur: 2 }, { id: 'ibufen', skref: 'Sárið', hlekkur: 2 }],
  inngrip: [
    { id: 'pensillin', n: 'Penisillín', hlekkur: 0, an: 3, med: 5, h: 'Bakterían getur ekki byggt vegginn', x: 'Veggurinn brestur þegar hún reynir að skipta sér. Einkennin styttast og gigtsótt verður sjaldgæfari. Lyfið gerir ekkert við veirum.', b: 'RD 664', r: ['hals_chi'] },
  ],
  spurn: [
    { q: 'Hvernig verst streptókokkurinn átfrumum?', o: ['Með M-próteini á yfirborðinu', 'Með því að fela sig í rauðum blóðkornum', 'Með þykkri beinskel', 'Með því að lækka líkamshitann'], x: 'Próteinið hindrar að daufkyrningar gleypi bakteríuna.', b: 'Ro 323' },
    { q: 'Af hverju er tekið strok úr hálsi?', o: ['Veirur og bakteríur geta litið eins út', 'Til að mæla sýrustig', 'Til að fjarlægja skánina', 'Til að sjá hvort eitlar séu bólgnir'], x: 'Sýklalyf gagnast aðeins ef baktería er á ferð.', r: ['hals_pel'] },
    { q: 'Hvað veldur gigtsótt?', o: ['Mótefni gegn bakteríunni ráðast á eigin vefi', 'Bakterían sest að í hjartanu', 'Ofnæmi fyrir penisillíni', 'Hiti sem varir of lengi'], x: 'Þess vegna kemur hún nokkrum vikum eftir hálsbólguna.', b: 'Ro 391; Gu 267' },
    { q: 'Hvar eru hálskirtlarnir?', o: ['Hvor sínum megin í kokinu, á milli gómboganna', 'Undir tungunni', 'Neðan við raddböndin', 'Í nefholinu'], x: 'Þeir sjást þegar munnurinn er opnaður.', b: 'Gr 1048' },
  ],
  visb: ['Er algengast hjá börnum á skólaaldri.', 'Hósti er sjaldan með í för.', 'Strok úr hálsi sker úr um þetta.', 'Það er sárt að kyngja.'],
}
