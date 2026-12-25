import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#4a86d8', 'B-fruma'], ['#e88a3a', 'Sýkt B-fruma'], ['#9a5ad0', 'T-drápsfruma'], ['#ffd04a', 'Veira og erfðaefni hennar']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const einkirningasott: Sjukdomur = {
  id: 'einkirningasott', n: 'Einkirningasótt', flokkur: 'syking', lina: 'Veira felur sig í B-frumum ævilangt', litur: '#9a7ae0', leit: 'kossasótt mononucleosis mono ebv epstein-barr hálsbólga eitlar þreyta milta herpes unglingar',
  hvar: {
    h: 'Í koki, eitlum og milta', x: 'Epstein-Barr-veiran (EBV) smitast með munnvatni. Sóttin er stundum kölluð kossasótt. Smelltu á stað.', b: '426; Ro 426', r: ['ebv_cti'],
    stadir: [
      { id: 'kok', n: 'Kok', p: [0.05, 5.7, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Slæm hálsbólga', an: { h: 'Fullt af B-frumum', x: 'Hálskirtlarnir eru eitilvefur rétt undir slímhúðinni.', b: '410' }, med: { h: 'Hér kemst veiran inn', x: 'Hún sýkir frumur í slímhúðinni og B-frumur í hálskirtlunum.', r: ['ebv_cti'] } },
      { id: 'eitlar', n: 'Eitlar', p: [0.5, 5.3, 0.45], hl: 90, sv: 'blettur', d: 7, m: 'Bólgna víða', med: { h: 'Fullir af T-frumum', x: 'Eitlar stækka aftan á hálsi, í holhönd og í nára.', b: 'Ro 427' } },
      { id: 'milta', n: 'Milta', p: [1.1, 2.7, 0], hl: 90, sv: 'blettur', d: 9, m: 'Stækkar og er viðkvæmt', an: { h: 'Sía fyrir blóðið', x: 'Miltað er stærsta samsafn eitilvefs í líkamanum.', b: '410' }, med: { h: 'Stækkar hratt', x: 'Það vegur þá oft 300 til 500 grömm. Hýðið utan um það er viðkvæmt og getur rofnað við lítið högg.', b: 'Ro 427', r: ['ebv_milt'] } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.75, 0.6], hl: -80, lif: ['lifur'], m: 'Væg bólga', med: { h: 'Sést oftast bara í blóðprufu', x: 'Hjá um þremur af hverjum fjórum hækka lifrarensím. Fáir verða gulir.', b: 'Ro 427', r: ['ebv_cti'] } },
    ],
  },
  bilun: {
    sena: 'Bfruman', horn: HORN, lykill: LYKILL,
    heil: { h: 'B-frumur á verði', x: 'Þær bíða eftir sýkli sem þær þekkja og geta þá myndað mótefni.', b: '421' },
    sjuk: { h: 'Veiran skipar frumunni að fjölga sér', x: 'T-drápsfrumur fjölga sér líka og ráðast á sýktu frumurnar. Þessi átök valda flestum einkennunum.', b: 'Ro 427; Ja 572', r: ['ebv_milt'] },
  },
  framvinda: {
    sena: 'Bfruman', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Rólegur eitilvefur', x: 'B-frumur og T-frumur eru á ferð og leita að sýklum.', b: '421' },
      { n: 'Smit', h: 'Veiran grípur í B-frumu', x: 'Hún festist við viðtakann CR2 á yfirborðinu og kemst þannig inn.', b: 'Ja 572', r: ['ebv_cti'] },
      { n: 'Meðgöngutími', h: 'Um sex vikur án einkenna', x: 'Erfðaefni veirunnar verður að hring í kjarnanum. Sýktu frumurnar skipta sér og veiran berst í munnvatnið.', b: 'Ja 572', r: ['ebv_cti'] },
      { n: 'Veikindin', h: 'T-frumur flæða um blóðið', x: 'Meira en helmingur hvítra blóðkorna getur þá verið stórar og óvenjulegar T-frumur. Þær minna á einkirninga og þaðan kemur nafnið.', b: 'Ro 427; 426', r: ['ebv_cti'] },
      { n: 'Dvali', h: 'Veiran sefur í minnisfrumum', x: 'Hún framleiðir næstum engin prótein og T-frumurnar sjá hana ekki. Hún verður þar alla ævi. Einkirningasótt tengist aukinni hættu á MS síðar en fæstir fá hann.', b: 'Ja 572; Ro 427', r: ['ebv_cti'] },
    ],
    smatt: 'Skyndilegur og mikill verkur ofarlega vinstra megin í kvið getur þýtt að miltað hafi rofnað. Það er sjaldgæft, innan við 1 af 100, en þá þarf læknishjálp strax.',
  },
  einkenni: [
    { id: 'hals', n: 'Hálsbólga', p: [0.05, 5.7, 0.7], x: 'Næstum allir fá hana og oft er hvít skán á hálskirtlunum.', kedja: ['Hálskirtlarnir bólgna.', 'T-frumur ráðast þar á sýktar frumur.', 'Veiran sýkti B-frumur í kokinu.'], b: 'Ro 426', r: ['ebv_cti'] },
    { id: 'eitlar', n: 'Bólgnir eitlar', p: [0.5, 5.3, 0.45], x: 'Þeir finnast hjá um 8 af hverjum 10, mest á hálsi.', kedja: ['Eitlarnir fyllast af T-frumum.', 'T-frumurnar fjölga sér hratt.', 'Þær þekkja brot úr veirunni.'], b: 'Ro 427', r: ['ebv_cti'] },
    { id: 'threyta', n: 'Mikil þreyta', p: [0.1, 7.45, 0.75], x: 'Hún varir oft lengur en hin einkennin, jafnvel í mánuði.', kedja: ['Boðefni frá T-frumum berast um allan líkamann.', 'Ónæmissvarið er mjög öflugt.', 'Veiran er í mörgum B-frumum.'], b: 'Ro 427', r: ['ebv_milt', 'ebv_cti'] },
    { id: 'milta', n: 'Eymsli vinstra megin í kvið', p: [1.1, 2.7, 0.2], x: 'Aðeins sumir finna fyrir því.', kedja: ['Hýðið utan um miltað strekkist.', 'Miltað stækkar á fyrstu vikunum.', 'T-frumur safnast þar fyrir.'], b: 'Ro 427', r: ['ebv_milt', 'ebv_cti'] },
  ],
  maeling: {
    h: 'Hvað sést í blóðinu?', x: 'Einkennin líkjast streptókokkahálsbólgu. Blóðprufa greinir þar á milli.', r: ['ebv_cti'],
    lidir: [
      { id: 'strok', n: 'Blóðstrok', heil: 'Litlar eitilfrumur með þéttum kjarna.', x: 'Margar stórar T-frumur með miklu umfrymi. Hvít blóðkorn eru oft 12.000 til 18.000 í míkrólítra.', b: 'Ro 427', s: 0.75 },
      { id: 'mono', n: 'Skyndipróf', heil: 'Neikvætt.', x: 'Finnur mótefni sem kekkja rauð blóðkorn úr dýrum. Í fyrstu viku er prófið neikvætt hjá allt að fjórðungi þeirra sem eru þó sýktir.', b: 'Ro 427', r: ['ebv_milt'], s: 0.75 },
      { id: 'motefni', n: 'Mótefni gegn EBV', heil: 'Engin ef veiran hefur aldrei komið.', x: 'IgM-mótefni koma fyrst. IgG-mótefni taka við og fylgja manni alla ævi. Þau sýna að veiran hefur verið á ferð.', b: 'Ro 426, 427', r: ['ebv_cti'], s: 1 },
    ],
  },
  kedja: ['Veiran sýkir B-frumur í kokinu', 'Sýktu frumurnar fjölga sér', 'T-frumur flæða um blóð, eitla og milta', 'Hiti, særindi og þreyta'],
  lyf: [{ id: 'parasetamol', skref: 'Hitinn', hlekkur: 3 }, { id: 'ibufen', skref: 'Verkurinn', hlekkur: 3 }],
  spurn: [
    { q: 'Hvaða frumur sýkir EBV helst?', o: ['B-frumur', 'Rauð blóðkorn', 'Taugafrumur', 'Vöðvafrumur'], x: 'Veiran festist við viðtakann CR2 sem er á B-frumum.', b: 'Ja 572' },
    { q: 'Hvaða frumur eru stóru óvenjulegu frumurnar í blóðinu?', o: ['T-drápsfrumur sem ráðast á sýktar B-frumur', 'Sýktir einkirningar', 'Bakteríur', 'Óþroskuð rauð blóðkorn'], x: 'Nafnið einkirningasótt er því svolítið villandi.', b: 'Ro 427' },
    { q: 'Af hverju á að hlífa miltanu?', o: ['Það er stækkað og getur rofnað', 'Það hættir að mynda mótefni', 'Það smitar aðra', 'Það er fullt af bakteríum'], x: 'Hættan er mest fyrstu þrjár vikurnar.', b: 'Ro 427', r: ['ebv_milt'] },
    { q: 'Hvað verður um veiruna þegar manni batnar?', o: ['Hún leggst í dvala í B-frumum', 'Hún hverfur alveg', 'Hún sest að í beinum', 'Hún breytist í aðra veiru'], x: 'Að minnsta kosti 9 af hverjum 10 jarðarbúum bera hana í sér.', b: 'Ja 572', r: ['ebv_cti'] },
  ],
  visb: ['Er algengust hjá unglingum og ungu fólki.', 'Smitast með munnvatni.', 'Þreytan getur varað í marga mánuði.', 'Miltað stækkar og blóðið fyllist af T-frumum.'],
}
