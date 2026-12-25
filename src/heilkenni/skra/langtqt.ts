import type { Heilkenni } from '../gerd'

export const langtqt: Heilkenni = {
  id: 'langtqt', n: 'Langt QT', lina: 'Hjartað er lengi að hlaða sig aftur', litur: '#f0788a', leit: 'langt qt heilkenni long qt lqts takttruflun torsades yfirlið hjartastopp hjartsláttur herg',
  skref: [
    {
      t: 'Slagið', h: 'Hjartað þarf að hlaða sig', x: 'Eftir hvert slag hleður hjartavöðvinn sig aftur. Sá tími sést sem QT-bil á hjartalínuriti. Hér er hann of langur.', b: 'Gu 147; 360', r: ['lqt_yfir'], vissa: 'stadfest', sena: 'Slagid',
      lykill: [['#ff9a5a', 'QT-bilið']],
      kostir: [
        { n: 'Algengt QT', x: 'Sleglarnir dragast saman og eru tilbúnir löngu áður en næsta slag kemur.', b: 'Gu 147' },
        { n: 'Langt QT', x: 'Hleðslan dregst á langinn. Mörg finna ekkert fyrir þessu og þá sést það aðeins á línuritinu.', b: 'Gu 147' },
      ],
      smatt: 'Munurinn er ýktur á myndinni. Í raun er hann brot úr sekúndu.',
    },
    {
      t: 'Göngin', h: 'Þrenn göng, þrjár gerðir', x: 'Jónir streyma um göng í himnu hjartafrumna. Breyting í einu geni getur gert ein þeirra of hæg eða lek.', b: 'Gu 147; GG 60', r: ['lqt_medferd', 'lqt_yfir'], vissa: 'stadfest', sena: 'Gongin',
      lykill: [['#b48af0', 'Kalíum út'], ['#ffb45a', 'Natríum inn']],
      kostir: [
        { n: 'Öll göng virk', x: 'Natríum streymir inn og kveikir á frumunni. Kalíum fer svo út og hleður hana aftur.', b: '360' },
        { n: 'Gerð 1', x: 'Hægu kalíumgöngin hleypa of litlu út. Genið heitir KCNQ1.', r: ['lqt_medferd'] },
        { n: 'Gerð 2', x: 'Hröðu kalíumgöngin hleypa of litlu út. Þau heita hERG og genið KCNH2.', b: 'GG 60', r: ['lqt_medferd'] },
        { n: 'Gerð 3', x: 'Natríumgöngin lokast ekki alveg. Natríum heldur áfram að leka inn. Genið heitir SCN5A.', r: ['lqt_medferd'] },
      ],
      smatt: 'Þessar þrjár gerðir eru 80 til 90 af hverjum 100 þar sem gen finnst. Línan neðst sýnir spennuna í einni frumu.',
    },
    {
      t: 'Kveikjan', h: 'Hvað setur taktinn úr skorðum', x: 'Oftast gerist ekkert. Hvað getur kveikt á takttrufluninni fer eftir gerðinni.', b: 'Gu 147', r: ['lqt_medferd'], vissa: 'stadfest', sena: 'Kveikjan',
      kostir: [
        { n: 'Gerð 1: áreynsla', x: 'Áreynsla og sérstaklega sund.', r: ['lqt_medferd'] },
        { n: 'Gerð 2: hávaði', x: 'Skyndilegt hljóð, til dæmis klukka sem hringir og manni bregður.', b: 'Gu 147', r: ['lqt_medferd'] },
        { n: 'Gerð 3: hvíld', x: 'Oftast í hvíld.', r: ['lqt_medferd'] },
      ],
      smatt: 'Þetta er algengasta mynstrið en ekki algild regla.',
    },
    {
      t: 'Takttruflunin', h: 'Torsades de pointes', x: 'Aukaslag sem kemur í miðri hleðslu getur sett af stað hraðan takt sem snýst um sjálfan sig.', b: 'Gu 147, 148', r: ['lqt_yfir', 'lqt_medferd'], vissa: 'stadfest', sena: 'Takttruflun',
      kostir: [
        { n: 'Aukaslag', x: 'Löng hleðsla gefur færi á aukaslagi áður en hjartað er tilbúið.', b: 'Gu 147, 148', r: ['lqt_medferd'] },
        { n: 'Torsades', x: 'Sleglarnir slá svo hratt að þeir dæla litlu blóði. Þá getur liðið yfir manneskjuna. Stundum hættir þetta af sjálfu sér.', b: 'Gu 147, 148', r: ['lqt_tdp'] },
        { n: 'Verður að tifi', x: 'Stundum leysist takturinn upp í tif í sleglum. Það er hjartastopp og þarf endurlífgun og rafstuð strax.', b: 'Gu 147', r: ['lqt_yfir'] },
      ],
      smatt: 'Yfirlið við áreynslu eða þegar manni bregður þarf alltaf að láta skoða. Franska heitið þýðir að topparnir snúist.',
    },
    {
      t: 'Lyf og sölt', h: 'Það þarf ekki að vera arfgengt', x: 'Algengara er að QT-bilið lengist vegna lyfja eða salta í blóði.', b: 'Gu 147; GG 60', r: ['lqt_yfir'], vissa: 'stadfest', sena: 'Stiflan',
      lykill: [['#b48af0', 'Kalíum'], ['#ff8a5a', 'Lyf']],
      kostir: [
        { n: 'Opin göng', x: 'Kalíum fer hratt út um hERG-göngin og hjartað hleður sig.', b: 'GG 60' },
        { n: 'Lyf í göngunum', x: 'Ólík lyf geta hindrað þessi göng. Þar á meðal eru sum sýklalyf, geðrofslyf og lyf við takttruflunum.', b: 'Gu 147; GG 60; RD 281', r: ['lqt_yfir'] },
        { n: 'Lítið kalíum', x: 'Lágt kalíum, magnesíum eða kalsíum í blóði getur líka lengt hleðsluna.', b: 'Gu 147; GG 50', r: ['lqt_yfir'] },
      ],
      smatt: 'Lágt kalíum eykur líka hættuna af lyfjunum. Ekki hætta á lyfi án þess að tala við lækni.',
    },
    {
      t: 'Meðferð', h: 'Að verja taktinn', x: 'Markmiðið er að koma í veg fyrir takttruflunina. Ekki þurfa allir það sama.', b: 'Gu 147', r: ['lqt_medferd'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Beta-blokkar', x: 'Þeir loka á adrenalín í hjartanu og fækka takttruflunum. Þeir eru fyrsta meðferð.', b: 'Gu 147', r: ['lqt_medferd'] },
        { n: 'Taug klippt', x: 'Klippt er á driftaugar til hjartans vinstra megin. Þetta er gert þegar beta-blokkar duga ekki.', r: ['lqt_medferd'] },
        { n: 'Bjargráður', x: 'Lítið tæki undir húð vaktar taktinn og gefur rafstuð ef hann fer úr skorðum.', b: 'Gu 147', r: ['lqt_medferd'] },
      ],
      smatt: 'Bjargráður bjargar lífi en veldur líka vandamálum hjá um 7 af hverjum 100 á ári. Þess vegna fá hann ekki allir.',
    },
    {
      t: 'Hve margir', h: 'Um 1 af hverjum 2000', x: 'Mörg vita ekki af þessu. Þegar einn greinist er fjölskyldan því skoðuð líka.', r: ['lqt_yfir', 'lqt_medferd'], vissa: 'stadfest', sena: 'Fjoldinn',
      kostir: [
        { n: 'Allir', x: 'Hér eru 2000 punktar. Einn þeirra er með arfgengt langt QT.', r: ['lqt_yfir'] },
        { n: 'Fjölskyldan', x: 'Systkini, foreldrar og börn hafa um helmingslíkur á að vera með sama gen.', r: ['lqt_yfir'] },
      ],
      smatt: 'Gen finnst hjá allt að 75 af hverjum 100 sem greinast. Í mjög sjaldgæfri gerð fylgir heyrnarleysi.',
    },
  ],
  breytt: [
    { n: 'Gen sem duttu út', adur: 'Sautján gen valda löngu QT.', nu: 'Þegar gögnin voru endurmetin stóðu sjö eftir með sterk rök.', vissa: 'stadfest', r: ['lqt_medferd'] },
    { n: 'Eitt hjartalínurit', adur: 'Eitt línurit sker úr um hvort QT-bilið sé langt.', nu: 'Mælingar hópanna skarast. Sum með genið mælast innan marka og því dugar eitt línurit ekki alltaf.', vissa: 'stadfest', r: ['lqt_medferd'] },
  ],
  spurn: [
    { q: 'Hvað sýnir QT-bilið?', o: ['Tímann sem sleglar þurfa til að dragast saman og hlaða sig aftur', 'Hve mikið blóð er í hjartanu', 'Blóðþrýstinginn', 'Tímann á milli tveggja slaga'], x: 'Það nær frá upphafi Q til enda T.', b: 'Gu 147' },
    { q: 'Hvaða jón hleður hjartafrumuna aftur þegar hún fer út?', o: ['Kalíum', 'Natríum', 'Klóríð', 'Járn'], x: 'Hún fer út um kalíumgöng.', b: '360; GG 60' },
    { q: 'Hvað er dæmigerð kveikja í gerð 1?', o: ['Sund', 'Svefn', 'Lestur', 'Kuldi í höndum'], x: 'Áreynsla og einkum sund.', r: ['lqt_medferd'] },
    { q: 'Hvað kallast takttruflunin sem fylgir löngu QT?', o: ['Torsades de pointes', 'Gáttatif', 'Hægsláttur', 'Hjartaöng'], x: 'Topparnir virðast snúast um línuna.', b: 'Gu 147' },
    { q: 'Hvernig geta lyf lengt QT-bilið?', o: ['Þau hindra hERG-göngin', 'Þau stækka hjartað', 'Þau þynna blóðið', 'Þau kæla hjartað'], x: 'Þá kemst kalíum hægar út.', b: 'GG 60', r: ['lqt_yfir'] },
    { q: 'Móðir er með arfgengt langt QT. Hverjar eru líkurnar hjá hverju barni?', o: ['Um 50%', 'Um 1%', 'Um 10%', '100%'], x: 'Eitt eintak af geninu dugar í algengustu gerðunum.', r: ['lqt_yfir'] },
  ],
}
