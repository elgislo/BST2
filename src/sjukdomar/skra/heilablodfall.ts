import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d02a32', 'Blóð'], ['#6a1420', 'Blóðtappi'], ['#4a3a44', 'Dauður vefur'], ['#7a6ae0', 'Vefur í hættu']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.8, 0.6, 14], a: [0.4, 0, 0] }
export const heilablodfall: Sjukdomur = {
  id: 'heilablodfall', n: 'Heilablóðfall', flokkur: 'heili', lina: 'Hluti heilans fær ekki blóð', litur: '#ff6a5a', leit: 'stroke slag heiladrep blóðtappi heilablæðing tia lömun',
  hvar: {
    h: 'Einkennin segja hvar skaðinn er', x: 'Í rannsókn á Íslandi olli stífla 81% heilablóðfalla og blæðing 16%. Hjá hinum var orsökin óþekkt. Tortora segir 85 og 15%. Smelltu á stað.', b: '255', r: ['hilmarsson13'],
    stadir: [
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Vantar súrefni', an: { h: 'Þolir enga bið', x: 'Heilinn er um 2% af þyngd líkamans en fær 15% af blóðinu sem hjartað dælir í hvíld.', b: 'Ro 814' }, med: { h: 'Frumur deyja', x: 'Án blóðs klárast súrefnið. Dauðar taugafrumur koma ekki aftur.', b: '255; Ro 814, 815' } },
      { id: 'hals', n: 'Hálsslagæð', p: [-0.3, 5.4, 0.45], hl: -80, sv: 'blettur', d: 9, m: 'Skella og tappi', an: { h: 'Leiðin til heilans', x: 'Hálsslagæðar bera mest af blóðinu til heilans.', b: '381' }, med: { h: 'Tappi losnar', x: 'Skellur myndast oft þar sem æðin greinist. Þar getur myndast tappi sem berst upp í heila.', b: 'Ro 816' } },
      { id: 'hjarta', n: 'Hjarta', p: [0.3, 3.65, 0.75], hl: 100, lif: ['hjarta'], m: 'Tappi á ferð', med: { h: 'Algeng uppspretta', x: 'Gáttatif, hjartaáfall og lokugallar geta valdið tappa í hjartanu. Hann berst með blóðinu til heilans.', b: 'Ro 816' } },
      { id: 'hond', n: 'Hönd', p: [2.88, -1.35, 0.45], hl: 80, sv: 'blettur', d: 10, m: 'Lömun', med: { h: 'Hinum megin við skaðann', x: 'Hægra heilahvel stýrir vinstri hlið líkamans og öfugt.', b: '255' } },
    ],
  },
  bilun: {
    sena: 'Heiladrep', horn: HORN, lykill: LYKILL,
    heil: { h: 'Blóðið streymir stöðugt', x: 'Æðarnar víkka og þrengjast svo flæðið til heilans haldist jafnt.', b: 'Ro 814; Gu 745' },
    sjuk: { h: 'Æðin stíflast', x: 'Vefurinn næst stíflunni deyr. Í kring lifa frumur á blóði úr nálægum æðum.', b: 'Ro 815, 816' },
  },
  framvinda: {
    sena: 'Heiladrep', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jafnt flæði', x: 'Heilinn fær súrefni og sykur jafnóðum.', b: 'Ro 814' },
      { n: 'Viðvörun', h: 'Stutt stífla', x: 'Einkennin standa oftast í nokkrar mínútur og hverfa innan sólarhrings. Þetta eykur hættuna á heilablóðfalli.', b: '255, 256' },
      { n: 'Fyrstu mínútur', h: 'Klukkan byrjar að tifa', x: 'Um 1,9 milljónir heilafrumna deyja á hverri mínútu ef ekkert er gert.', b: '255' },
      { n: 'Klukkustundir', h: 'Skaðinn stækkar', x: 'Bjúgur þrýstir á vefinn. Eftir tvo sólarhringa er hann fölur og mjúkur.', b: 'Ro 816' },
      { n: 'Vikur', h: 'Hola í vefnum', x: 'Átfrumur hreinsa burt dauða vefinn. Eftir verður vökvafyllt hola með örvef í kring.', b: 'Ro 815, 816' },
    ],
    smatt: 'Hér er sýnd stífla í miðhjarnaslagæð, sem er algengasti staðurinn fyrir tappa. Skyndileg lömun, skakkt andlit eða óskýrt tal er neyðartilvik: hringið í 112.',
  },
  einkenni: [
    { id: 'lomun', n: 'Máttlaus hönd eða fótur', p: [2.88, -1.35, 0.45], x: 'Kemur skyndilega og oftast í annarri hlið líkamans.', kedja: ['Vöðvarnir fá engin boð.', 'Hreyfibörkurinn hinum megin er skaddaður.', 'Slagæðin þangað er stífluð.', 'Tappi barst þangað eða myndaðist á skellu.'], b: '255; Ro 816' },
    { id: 'andlit', n: 'Skakkt andlit', p: [0.15, 6.35, 0.95], x: 'Annað munnvikið sígur.', kedja: ['Andlitsvöðvar öðrum megin fá veikari boð.', 'Hreyfisvæði andlitsins er skaddað.'], b: '255' },
    { id: 'tal', n: 'Óskýrt tal', p: [0.6, 6.95, 0.35], x: 'Fólk finnur ekki orðin eða skilur ekki það sem sagt er.', kedja: ['Málsvæðin fá ekki blóð.', 'Hjá flestum eru þau í vinstra heilahveli.'], b: '255, 256' },
    { id: 'hofud', n: 'Ofsalegur höfuðverkur', p: [0.3, 7.5, 0.5], x: 'Skyndilegur og sá versti sem fólk hefur fengið. Hann bendir á blæðingu.', kedja: ['Blóð fer út í rýmið milli heilahimnanna.', 'Æðagúlpur hefur sprungið.', 'Æðaveggurinn var veikur frá byrjun.'], b: 'Ro 817' },
  ],
  maeling: {
    h: 'Stífla eða blæðing?', x: 'Svarið ræður meðferðinni og tíminn skiptir öllu.', b: '255; Ro 816',
    lidir: [
      { id: 'mynd', n: 'Mynd af heilanum', heil: 'Enginn blettur og ekkert blóð.', x: 'Myndin sýnir hvort blætt hefur. Lyf sem leysa tappa mega ekki koma nærri blæðingu.', b: 'Ro 816', s: 0.5 },
      { id: 'klukka', n: 'Hvenær byrjaði það?', heil: 'Blóðið flæðir óhindrað.', x: 'Lyfið t-PA leysir tappa. Í rannsóknum gagnaðist það mest á fyrstu 3 klukkustundunum en gerði líka gagn í allt að 4,5.', b: '255; GG 867', r: ['emberson14'], s: 0.5 },
      { id: 'hjarta', n: 'Hjartalínurit', heil: 'Reglulegur taktur.', x: 'Gáttatif getur skýrt hvaðan tappinn kom.', b: 'Ro 816', s: 0.75 },
    ],
  },
  kedja: ['Kólesteról safnast í æðaveggi', 'Blóðflögur loða við skellu', 'Storka myndar tappa, oft í hjartanu', 'Slagæð í heila stíflast', 'Heilafrumur deyja'],
  lyf: [{ id: 'atorvastatin', skref: 'Lifrarfruman', hlekkur: 0 }, { id: 'magnyl', skref: 'Slagæðin', hlekkur: 1 }, { id: 'apixaban', skref: 'Blóðtappinn', hlekkur: 2 }, { id: 'warfarin', skref: 'Blóðtappinn', hlekkur: 2 }, { id: 'klopidogrel', skref: 'Kallið', hlekkur: 1 }],
  spurn: [
    { q: 'Hver er algengasta orsök heilablóðfalls?', o: ['Stífla í slagæð', 'Blæðing', 'Sýking', 'Æxli'], x: 'Í rannsókn á Íslandi voru 81% vegna stíflu og 16% vegna blæðingar.', b: '255', r: ['hilmarsson13'] },
    { q: 'Vinstri hönd lamast skyndilega. Hvar er skaðinn líklegast?', o: ['Í hægra heilahveli', 'Í vinstra heilahveli', 'Í litla heila', 'Í vinstri öxl'], x: 'Hreyfibörkurinn stýrir gagnstæðri hlið líkamans.', b: '255' },
    { q: 'Hvers vegna þarf að útiloka blæðingu áður en t-PA er gefið?', o: ['Lyfið leysir tappa og eykur blæðingu', 'Lyfið hækkar blóðsykur', 'Lyfið virkar bara á nóttunni', 'Lyfið þrengir æðar'], x: 'Lyfið leysir upp storku, líka þá sem heldur aftur af blæðingu.', b: 'Ro 816; GG 867' },
    { q: 'Hvað er eftir í heilanum mánuðum síðar?', o: ['Vökvafyllt hola með örvef í kring', 'Nýjar taugafrumur', 'Kalkaður hnútur', 'Ekkert sést'], x: 'Átfrumur fjarlægja dauða vefinn og stjarnfrumur mynda örvef.', b: 'Ro 815, 816' },
  ],
  visb: ['Manneskja missir skyndilega kaffibolla úr hendinni.', 'Annað munnvikið sígur og hún finnur ekki orðin.', 'Hún er með óreglulegan hjartslátt.', 'Slagæð í heila er stífluð.'],
}
