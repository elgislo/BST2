import type { Sjukdomur } from '../gerd'

export const lidagigt: Sjukdomur = {
  id: 'lidagigt', n: 'Liðagigt', flokkur: 'gigt', lina: 'Ónæmiskerfið ræðst á liðhimnuna', litur: '#eaff9a', leit: 'iktsýki gigt rheumatoid arthritis sjálfsofnæmi', iBlodi: true,
  hvar: {
    h: 'Margir liðir í einu', x: 'Oftast eru það litlir liðir, þeir sömu báðum megin. Bólguboð berast líka með blóðinu um líkamann. Smelltu á stað.', b: 'Ro 784, 785',
    stadir: [
      { id: 'hendur', n: 'Hendur', p: [2.88, -1.35, 0.45], hl: 40, sv: 'blettur', d: 10, m: 'Hnúar og miðliðir', an: { h: 'Mjúk hreyfing', x: 'Brjósk klæðir beinendana og þunn liðhimna myndar vökva sem smyr liðinn.', b: '88' }, med: { h: 'Oftast hnúar og miðliðir fingra', x: 'Liðirnir næst nögl sleppa oftast. Þroti um miðliðinn gerir fingurinn spólulaga.', b: 'Ro 785' } },
      { id: 'hne', n: 'Hné', p: [0.82, -4.5, 0.2], hl: 80, sv: 'bolga', d: 10, m: 'Þrútið hné', an: { h: 'Sterkur liðpoki', x: 'Liðpokinn umlykur liðinn og heldur beinendunum saman.', b: '160' }, med: { h: 'Vökvi og bólga', x: 'Liðhimnan þykknar og vökvi safnast í liðinn. Ökklar, úlnliðir, olnbogar og axlir geta líka bólgnað.', b: 'Ro 785' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.95, 0.45], hl: -80, lif: ['lungu'], m: 'Geta örast', an: { h: 'Mjúkur vefur', x: 'Lungun eru teygjanleg og þenjast út við hverja innöndun.' }, med: { h: 'Ekki bara liðir', x: 'Hjá sumum leggst sjúkdómurinn líka á lungu, húð, æðar, vöðva eða hjarta.', b: 'Ro 784, 785' } },
    ],
  },
  bilun: {
    sena: 'Lidurinn', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, lykill: [['#8f7ae8', 'T-fruma'], ['#e8a04a', 'Átfruma'], ['#5fb8d8', 'B-fruma'], ['#eaff9a', 'Bólguboð, svo sem TNF']],
    heil: { h: 'Þunn liðhimna', x: 'Liðhimnan er þunn og slétt. Hún myndar vökvann sem smyr brjóskið.', b: '88; Ro 785' },
    sjuk: { h: 'Liðhimnan fyllist af ónæmisfrumum', x: 'T-frumur, B-frumur og átfrumur flykkjast inn í liðhimnuna. Þær losa boðefni og þar virðist TNF skipta mestu.', b: 'Ro 784' },
  },
  framvinda: {
    sena: 'Lidurinn', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, lykill: [['#e0564e', 'Liðhimna'], ['#a9cfe0', 'Brjósk'], ['#dccba4', 'Bein'], ['#c65aa8', 'Beinæta'], ['#eaff9a', 'Bólguboð']],
    stig: [
      { n: 'Heilbrigt', h: 'Rólegur liður', x: 'Brjóskið er slétt og liðhimnan þunn.', b: '88' },
      { n: 'Kveikjan', h: 'Ónæmiskerfið þekkir ekki eigin prótein', x: 'Erfðir ráða um helmingi áhættunnar. Reykingar og sýkingar geta breytt eigin próteinum svo ónæmiskerfið telur þau framandi.', b: 'Ro 784' },
      { n: 'Liðbólga', h: 'Liðhimnan þykknar', x: 'Ónæmisfrumur safnast í liðhimnuna og hún vex í totur. Liðurinn þrútnar.', b: 'Ro 784, 785' },
      { n: 'Pannus', h: 'Vefurinn skríður yfir brjóskið', x: 'Þykknuð liðhimnan leggst yfir brjóskið. Ensím leysa það upp og beinætur naga beinið.', b: 'Ro 784, 785' },
      { n: 'Skemmdur liður', h: 'Brjóskið eyðist', x: 'Liðurinn getur gróið fastur og fingur skekkst.', b: 'Ro 785' },
    ],
    smatt: 'Gangurinn er mjög misjafn. Hjá flestum koma verri og betri tímabil til skiptis.',
  },
  einkenni: [
    { id: 'throti', n: 'Þrútnir, sárir liðir', p: [2.88, -1.35, 0.45], x: 'Oftast sömu liðir á báðum höndum.', kedja: ['Vökvi og frumur safnast í liðinn og vefinn í kring.', 'Bólguboð kalla á fleiri hvít blóðkorn.', 'Ónæmisfrumur í liðhimnunni telja eigin prótein framandi.'], b: 'Ro 784, 785' },
    { id: 'skekkja', n: 'Skakkir fingur', p: [-2.88, -1.35, 0.45], x: 'Fingurnir geta sveigst í átt að litlafingri.', kedja: ['Brjósk og bein eyðast og liðurinn skekkist.', 'Pannus og beinætur éta sig inn í liðinn.', 'Langvinn bólga er í liðhimnunni.'], b: 'Ro 784, 785' },
    { id: 'hnutar', n: 'Hnútar undir húð', p: [2.25, 1.2, 0.3], x: 'Um 10% fá þétta, eymslalausa hnúta, einkum á framhandlegg.', kedja: ['Átfrumur raðast utan um dauðan vef.', 'Hnútarnir koma þar sem þrýstingur er á vefinn.', 'Sjúkdómurinn nær út fyrir liðina.'], b: 'Ro 785', r: ['ljung24'] },
    { id: 'stif', n: 'Skert hreyfing', p: [0.82, -4.5, 0.2], x: 'Hreyfingin minnkar smám saman ef bólgan heldur áfram.', kedja: ['Vefur getur vaxið á milli beinendanna og fest liðinn.', 'Brjóskið á milli þeirra er eytt.', 'Pannus hefur lagst yfir það.', 'Langvinn bólga er í liðhimnunni.'], b: 'Ro 784, 785' },
  ],
  maeling: {
    h: 'Hvernig sést hún?', x: 'Engin ein prófun sker úr. Blóð, liðvökvi og myndir eru skoðuð saman.', b: 'Ro 786',
    lidir: [
      { id: 'blod', n: 'Blóðprufa', heil: 'Hvorugt mótefnið finnst hjá flestum.', x: 'Um 80% eru með gigtarþátt, mótefni sem binst öðrum mótefnum. Að minnsta kosti 70% eru með mótefni gegn sítrúllíneruðum próteinum.', b: 'Ro 784, 786', s: 0.5 },
      { id: 'vokvi', n: 'Liðvökvi', heil: 'Tær og seigur.', x: 'Gruggugur og þunnur, með daufkyrningum en engum bakteríum.', b: 'Ro 786', s: 0.75 },
      { id: 'mynd', n: 'Röntgenmynd', heil: 'Jafnt bil á milli beina, því brjóskið sést ekki á myndinni.', x: 'Beinið næst liðnum þynnist, nart sést í því og bilið mjókkar þegar brjóskið eyðist.', b: 'Ro 785', s: 1 },
    ],
  },
  kedja: ['Ónæmisfrumur fjölga sér', 'Bólguboð losna í liðhimnunni', 'Prostaglandín valda verk og þrota', 'Brjósk og bein eyðast'],
  lyf: [{ id: 'metotrexat', skref: 'Hnúinn', hlekkur: 0 }, { id: 'adalimumab', skref: 'Hnúinn', hlekkur: 1 }, { id: 'prednisolon', skref: 'Liðurinn', hlekkur: 1 }, { id: 'ibufen', skref: 'Ensímið', hlekkur: 2 }, { id: 'leflunomid', skref: 'T-fruman', hlekkur: 0 }, { id: 'tosilizumab', skref: 'Hnúinn', hlekkur: 1 }, { id: 'tofasitinib', skref: 'Boðið', hlekkur: 1 }, { id: 'selekoxib', skref: 'Ensímið', hlekkur: 2 }],
  spurn: [
    { q: 'Hvað er pannus?', o: ['Þykknuð liðhimna sem leggst yfir brjóskið', 'Vökvi í hnéskel', 'Kristallar í liðvökva', 'Slitið liðband'], x: 'Hún er úr liðhimnufrumum, bólgufrumum og bandvef og eyðir brjóski og beini.', b: 'Ro 785' },
    { q: 'Hvaða boðefni virðist skipta mestu í liðagigt?', o: ['TNF', 'Dópamín', 'Adrenalín', 'Gastrín'], x: 'Það sést á því hve mikil áhrif lyf sem binda TNF hafa á sjúkdóminn.', b: 'Ro 784' },
    { q: 'Hvaða liðir sleppa oftast í liðagigt?', o: ['Liðirnir næst nögl', 'Hnúar', 'Miðliðir fingra', 'Úlnliðir'], x: 'Hnúar og miðliðir fingra verða oftast fyrir henni.', b: 'Ro 785' },
    { q: 'Hvaða frumur naga beinið í liðagigt?', o: ['Beinætur', 'Rauð blóðkorn', 'Brjóskfrumur', 'Mastfrumur'], x: 'T-frumur geta örvað þær með boðefninu RANKL.', b: 'Ro 784' },
  ],
  visb: ['Kona á orðið erfitt með að kreppa hnefann.', 'Sömu liðir á báðum höndum eru þrútnir, einkum hnúar og miðliðir.', 'Liðvökvinn er gruggugur en engar bakteríur vaxa úr honum.', 'Gigtarþáttur mælist í blóði.'],
}
