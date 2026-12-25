import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#b8d83a', 'Gallsölt'], ['#ffe08a', 'Kólesteról'], ['#d9b24a', 'Steinn'], ['#ff7ad1', 'CCK'], ['#ffc94a', 'Fita úr mat']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }
export const gallsteinar: Sjukdomur = {
  id: 'gallsteinar', n: 'Gallsteinar', flokkur: 'melting', lina: 'Kólesteról í galli verður að steini', litur: '#d9b24a', leit: 'gallblaðra gallkast cholelithiasis cholecystitis gula kólesteról gallblöðrubólga',
  hvar: {
    h: 'Lítill poki undir lifrinni', x: 'Gallblaðran geymir gall á milli mála og þykkir það. Þar verða flestir steinar til. Smelltu á stað.', b: '468; Gu 785; Ro 639',
    stadir: [
      { id: 'gall', n: 'Gallblaðra', p: [-0.45, 2.2, 0.7], hl: -90, lif: ['gallbladra'], d: 8, m: 'Steinar myndast', an: { h: 'Geymir gallið', x: 'Hún sýgur vatn úr gallinu svo það þykknar.', b: 'Gu 785' }, med: { h: 'Fáir finna fyrir þeim', x: 'Um 70 til 80% fólks með gallsteina fá aldrei einkenni.', b: 'Ro 641' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.95, 0.6], hl: -90, lif: ['lifur'], d: 9, m: 'Of mikið kólesteról', an: { h: 'Býr til gallið', x: 'Gallið inniheldur gallsölt sem brjóta fitu í smáa dropa.', b: '468' }, med: { h: 'Gallið verður ofmettað', x: 'Estrógen, offita og hratt þyngdartap auka kólesteról í gallinu.', b: 'Ro 640' } },
      { id: 'oxl', n: 'Hægri öxl', p: [-1.75, 4.3, 0.2], hl: -90, sv: 'blettur', d: 9, m: 'Leiðniverkur', med: { h: 'Verkurinn leiðir upp', x: 'Verkur frá bólginni gallblöðru finnst oft líka í hægri öxl.', b: 'Ro 641' } },
      { id: 'skeifugorn', n: 'Skeifugörn', p: [-0.2, 1.85, 0.5], hl: 90, lif: ['skeifugorn'], d: 9, m: 'Gallið kemst ekki hingað', an: { h: 'Kallar á gall', x: 'Þegar feitur matur kemur losnar hormónið CCK og gallblaðran dregst saman.', b: '480; Gu 785' }, med: { h: 'Stífla í gangi', x: 'Ef steinn festist í aðalganginum kemst gallið ekki í görnina og fólk gulnar.', b: 'Ro 642; Gu 842' } },
    ],
  },
  bilun: {
    sena: 'Gallbladran', horn: HORN, lykill: LYKILL,
    heil: { h: 'Gallið er til taks', x: 'Eftir feita máltíð kreistir blaðran gallið út. Hringvöðvinn slaknar og gallið rennur í görnina.', b: 'Gu 785; 480' },
    sjuk: { h: 'Steinn lokar hálsinum', x: 'Blaðran dregst saman gegn stíflunni. Þrýstingurinn eykst og það veldur slæmum verk.', b: 'Ro 641' },
  },
  framvinda: {
    sena: 'Gallbladran', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Í jafnvægi', h: 'Kólesterólið er uppleyst', x: 'Gallsölt og lesitín halda því í lausn.', b: '470; Gu 786' },
      { n: 'Ofmettun', h: 'Kristallar falla út', x: 'Of mikið kólesteról eða of lítið af gallsöltum. Tregar hreyfingar blöðrunnar ýta undir þetta.', b: '470; Ro 640' },
      { n: 'Þöglir steinar', h: 'Finnst oft fyrir tilviljun', x: 'Kristallarnir stækka. Flestir steinar valda aldrei neinu.', b: 'Gu 786; Ro 641' },
      { n: 'Gallkast', h: 'Steinn í hálsinum', x: 'Slæmur verkur ofarlega í kvið. Litlir steinar festast frekar í göngunum en stórir.', b: 'Ro 641' },
      { n: 'Gallblöðrubólga', h: 'Bólgan tekur við', x: 'Innilokað gall ertir slímhúðina og blaðran þrútnar. Verkurinn varir lengur en sex tíma og hiti getur fylgt.', b: 'Ro 641' },
    ],
    smatt: 'Myndin sýnir kólesterólsteina, sem eru um 80% steina á Vesturlöndum. Hinir eru úr litarefni gallsins. Mikill kviðverkur með hita eða gulu þarf skoðun strax.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur undir hægri rifjum', p: [-0.45, 2.2, 0.7], x: 'Oft slæmur og stöðugur.', kedja: ['Blaðran dregst saman gegn stíflu.', 'Steinn situr í hálsinum.', 'Kólesteról féll út úr gallinu.'], b: 'Ro 641' },
    { id: 'oxl', n: 'Verkur í hægri öxl', p: [-1.75, 4.3, 0.2], x: 'Öxlin sjálf er í lagi.', kedja: ['Verkurinn leiðir þangað frá kviðnum.', 'Gallblaðran er bólgin.', 'Steinn lokar henni.'], b: 'Ro 641' },
    { id: 'fita', n: 'Óþol fyrir feitum mat', p: [0.6, 2.5, 0.8], x: 'Ógleði og verkur eftir máltíð.', kedja: ['Fita í skeifugörn losar CCK.', 'Hormónið lætur blöðruna dragast saman.', 'Bólgin blaðra með steinum þolir það illa.'], b: 'Gu 785; Ro 642' },
    { id: 'gula', n: 'Gul augu og ljósar hægðir', p: [0.25, 6.65, 0.85], x: 'Þvagið verður dökkt á sama tíma.', kedja: ['Gult litarefni safnast í blóðið.', 'Gallið kemst ekki í görnina.', 'Steinn hefur fest í aðalgallganginum.'], b: '97; Gu 842; Ro 642' },
  ],
  maeling: {
    h: 'Hvað er kannað?', x: 'Fáir gallsteinar sjást á venjulegri röntgenmynd. Einkennin og blóðprufur segja hvort þeir valda vanda.', b: 'Ro 640, 641',
    lidir: [
      { id: 'mynd', n: 'Myndataka', heil: 'Tóm blaðra með þunnan vegg.', x: 'Allt að 20% kólesterólsteina hafa nógu mikið kalk til að sjást á röntgenmynd.', b: 'Ro 640', s: 0.5 },
      { id: 'verkur', n: 'Lengd verkjarins', heil: 'Enginn verkur.', x: 'Verkur sem varir lengur en sex tíma bendir til bólgu í blöðrunni.', b: 'Ro 641', s: 1 },
      { id: 'hvit', n: 'Hvít blóðkorn og hiti', heil: 'Eðlileg gildi.', x: 'Hækkun bendir til bólgu eða sýkingar.', b: 'Ro 641, 642', s: 1 },
      { id: 'bili', n: 'Bilirúbín', heil: 'Lítið í blóði.', x: 'Hækkun á samtengdu bilirúbíni bendir til stíflu í aðalganginum.', b: 'Ro 641, 642; Gu 842', s: 0.75 },
    ],
  },
  kedja: ['Of mikið kólesteról í galli', 'Kristallar verða að steinum', 'Steinn lokar gangi', 'Verkur, bólga eða gula'],
  lyf: [],
  inngrip: [
    { id: 'adgerd', n: 'Gallblaðran tekin', hlekkur: 1, an: 3, med: 5, h: 'Lífið heldur áfram án hennar', x: 'Lifrin býr áfram til gall og það rennur beint niður í görnina. Það sem hverfur er geymslan.', b: '470; Gu 784, 785' },
    { id: 'leysa', n: 'Steinar leystir upp', hlekkur: 1, an: 2, med: 1, h: 'Gallsýra minnkar kólesterólið', x: 'Úrsódíól er gallsýra sem gerir gallið ómettað. Aðeins litlir kólesterólsteinar leysast og það tekst oft ekki að fullu.', b: 'GG 1347; 470' },
    { id: 'bylgja', n: 'Höggbylgjur', hlekkur: 1, an: 2, med: 1, h: 'Steinninn er mulinn', x: 'Hljóðbylgjur utan frá brjóta steininn í smátt.', b: '470' },
  ],
  spurn: [
    { q: 'Úr hverju eru flestir gallsteinar á Vesturlöndum?', o: ['Kólesteróli', 'Þvagsýru', 'Járni', 'Glúkósa'], x: 'Um 80% þeirra.', b: 'Ro 639' },
    { q: 'Hvaða hormón lætur gallblöðruna dragast saman?', o: ['CCK', 'Insúlín', 'Adrenalín', 'EPO'], x: 'Skeifugörnin losar það þegar fita kemur úr maganum.', b: '480; Gu 785' },
    { q: 'Hvað gerist hjá flestum með gallsteina?', o: ['Þeir fá aldrei einkenni', 'Þeir gulna strax', 'Þeir missa lifrina', 'Steinarnir verða illkynja'], x: 'Um 70 til 80% eru einkennalaus.', b: 'Ro 641' },
    { q: 'Hvað gerist þegar gallblaðran er fjarlægð?', o: ['Gall rennur beint úr lifur í görn', 'Lifrin hættir að búa til gall', 'Líkaminn getur ekki melt neina fitu', 'Ný blaðra vex'], x: 'Lifrin heldur áfram að búa til gall allan sólarhringinn.', b: '470; Gu 784' },
  ],
  visb: ['44 ára kona vaknar með slæman verk um miðnætti.', 'Hún borðaði franskar og hamborgara um kvöldið.', 'Verkurinn er undir hægri rifjum og leiðir upp í hægri öxl.', 'Hún hefur nýlega grennst hratt.'],
}
