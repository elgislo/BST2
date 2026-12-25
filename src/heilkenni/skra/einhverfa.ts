import type { Heilkenni } from '../gerd'

export const einhverfa: Heilkenni = {
  id: 'einhverfa', n: 'Einhverfa', lina: 'Önnur leið til að skynja heiminn og tengjast fólki', litur: '#b98cf0', leit: 'einhverfa einhverfur einhverf einhverfuróf róf autism asd asperger skynjun',
  skref: [
    {
      t: 'Ólíkt fólk', h: 'Engir tveir eru eins', x: 'Einhverfa snýst um félagsleg samskipti, endurtekna hegðun eða sterk áhugamál, og oft líka skynjun. Um 1 af hverjum 100 í heiminum er einhverfur.', r: ['einh_nrdp', 'einh_algengi'], vissa: 'stadfest', sena: 'Skifa',
      kostir: [
        { n: 'Ari', x: 'Ari talar mikið um lestir. Hávaði truflar hann lítið en breytingar á dagskránni eru erfiðar.' },
        { n: 'Birta', x: 'Birta notar spjaldtölvu til að tjá sig í stað þess að tala. Hljóð og snerting geta verið yfirþyrmandi.' },
        { n: 'Dagur', x: 'Degi finnst birta óþægileg. Hann á auðvelt með að tala en þreytist á að lesa í aðra.' },
      ],
      smatt: 'Ari, Birta og Dagur eru tilbúin dæmi. Hæð súlu sýnir hve mikið þátturinn mótar daginn. Þetta er ekki próf.',
    },
    {
      t: 'Skynjunin', h: 'Sama áreiti, ólík svörun', x: 'Ljós, hljóð og snerting geta náð sterkar eða daufar í gegn en hjá flestum. Sama manneskja getur verið með hvort tveggja.', r: ['einh_skynjun', 'einh_nrdp'], vissa: 'stadfest', sena: 'Skynjun', leikur: 'Umhverfi',
      kostir: [
        { n: 'Algengust', x: 'Heilinn dempar mikið af því sem berst inn og skiptir ekki máli.' },
        { n: 'Ofsvörun', x: 'Venjulegt hljóð eða ljós getur orðið yfirþyrmandi, jafnvel sársaukafullt.', r: ['einh_rymi'] },
        { n: 'Vansvörun', x: 'Áreitið nær lítið í gegn. Þá getur manneskjan misst af hljóði eða snertingu. Í safngreiningu á 14 rannsóknum var munurinn mestur hér.', r: ['einh_skynjun'] },
      ],
      smatt: 'Styrkurinn í heilanum er teiknaður til skýringar, ekki mældur.',
    },
    {
      t: 'Samskiptin', h: 'Skilningur gengur í báðar áttir', x: 'Átta manns segja hver öðrum sömu söguna. Einhverfir skiluðu sögunni jafn vel sín á milli og aðrir gerðu.', r: ['einh_kedja20', 'einh_kedja25'], vissa: 'ovist', sena: 'Kedja',
      lykill: [['#b98cf0', 'Einhverf manneskja'], ['#5fd0b8', 'Ekki einhverf'], ['#ffd84a', 'Atriði úr sögunni']],
      kostir: [
        { n: '2020', x: 'Hjá 72 manns töpuðust fleiri atriði í blönduðum hópi. Það studdi hugmynd um að misskilningurinn sé gagnkvæmur.', r: ['einh_kedja20'] },
        { n: '2025', x: 'Stærri rannsókn með 311 manns fann engan mun á hópunum. Fólki leið betur saman þegar það fékk að vita um greiningar í hópnum.', r: ['einh_kedja25'] },
      ],
      smatt: 'Fjöldi atriða á myndinni er tilbúinn. Aðeins munurinn á milli hópanna kemur úr rannsóknunum.',
    },
    {
      t: 'Heilinn', h: 'Munur á hópum, ekki á einstaklingum', x: 'Að meðaltali er lítill munur á stærð og þykkt sumra heilasvæða. Hóparnir skarast svo mikið að heilamynd dugar ekki til að greina einhverfu.', r: ['einh_enigma', 'einh_heili'], vissa: 'stadfest', sena: 'sam/Dreifing', leikur: 'sam/Giskad', stilling: { d: 0.2, a: 'Aðrir', b: 'Einhverfir', m: 'Þykkt heilabarkar á einu svæði' },
      smatt: 'Kúlurnar eru tilbúnar og sýna mun upp á 0,2 staðalfrávik. Það er með því mesta sem fannst í stærstu rannsókninni.',
    },
    {
      t: 'Erfðirnar', h: 'Mörg gen, ólíkar leiðir', x: 'Erfðir skýra mest af muninum á milli fólks, um 83% í sænskri rannsókn. Ekkert eitt gen gildir um alla.', r: ['einh_erfd'], vissa: 'stadfest', sena: 'sam/Genin', stilling: { n: 102, merki: '102 gen saman' },
      kostir: [
        { n: 'Sjaldgæf breyting', x: 'Stundum hefur breyting í einu geni mikil áhrif. Hún getur verið ný í barninu og ekki komin frá foreldrum.', r: ['einh_gen102'], vissa: 'stadfest' },
        { n: '102 gen', x: 'Breytingar í 102 genum hafa verið tengdar einhverfu. Flest þeirra móta taugamót eða stýra öðrum genum.', r: ['einh_gen102'], vissa: 'stadfest' },
      ],
      smatt: 'Hæð súlunnar er til skýringar, ekki mælt gildi.',
    },
    {
      t: 'Hóparnir', h: 'Fjögur mynstur í einum hópi', x: 'Árið 2025 var 5.392 einhverfum börnum og unglingum raðað eftir 239 atriðum. Fjögur mynstur komu í ljós. Veldu mynstur.', r: ['einh_hopar'], vissa: 'liklegt', sena: 'Hopar',
      kostir: [
        { n: '37 af 100', h: 'Félagslíf og hegðun', x: 'Mikill munur í samskiptum og hegðun en enginn seinn þroski. ADHD, kvíði og þunglyndi fylgja oft.', r: ['einh_hopar'] },
        { n: '34 af 100', h: 'Minni áskoranir', x: 'Minni munur á öllum sviðum en hjá hinum hópunum, en samt greinilegur.', r: ['einh_hopar'] },
        { n: '19 af 100', h: 'Seinni þroski', x: 'Ganga og tal koma oft seinna. Kvíði og þunglyndi eru sjaldgæfari en í hinum hópunum.', r: ['einh_hopar'] },
        { n: '10 af 100', h: 'Áhrif á flest', x: 'Miklar áskoranir á öllum sviðum og margt annað fylgir með.', r: ['einh_hopar'] },
      ],
      smatt: 'Þetta er ný flokkun úr einni rannsókn. Hún er ekki notuð við greiningu.',
    },
    {
      t: 'Stuðningur', h: 'Sumir þurfa mikið, aðrir lítið', x: 'Fjölskyldan er oft stærsti stuðningurinn, stundum alla ævi. Þörfin er mjög ólík milli fólks.', r: ['einh_nrdp', 'einh_lancet'], vissa: 'stadfest', sena: 'Studningur',
      kostir: [
        { n: 'Mikill', x: 'Sumir þurfa mikla aðstoð alla ævi. Um þriðjungur einhverfra er líka með þroskahömlun.', r: ['einh_lancet', 'einh_algengi'] },
        { n: 'Lítill', x: 'Aðrir búa og vinna á eigin vegum. Þeir geta samt þurft rólegra umhverfi eða skýrari skilaboð.', r: ['einh_lancet', 'einh_rymi'] },
        { n: 'Breytilegur', x: 'Þörfin getur breyst, til dæmis þegar skóli byrjar eða fjölskyldan breytist.', r: ['einh_lancet'] },
        { n: 'Þjálfun barna', vissa: 'liklegt', x: 'Sum þjálfun í leik og daglegu lífi bætir samskipti ungra barna. Rannsóknirnar hafa skráð óæskileg áhrif illa.', r: ['einh_ihlutun'] },
      ],
      hlekkir: [['#/lyf/aripiprasol', 'Aripíprasól í Lyfjunum'], ['#/heilkenni/adhd', 'ADHD fylgir oft einhverfu']],
      smatt: 'Engin lyf breyta einhverfunni sjálfri. Lyf eru stundum notuð við því sem fylgir, eins og miklum pirringi.',
    },
  ],
  breytt: [
    { n: 'Bóluefni', adur: 'Bóluefni valda einhverfu.', nu: 'Það er rangt. Safngreining á mörgum rannsóknum fann engin tengsl.', vissa: 'stadfest', r: ['einh_bolu'] },
    { n: 'Samkennd', adur: 'Einhverfa skortir samkennd.', nu: 'Misskilningur getur gengið í báðar áttir. Einhverfir skila sögu jafn vel sín á milli og aðrir.', vissa: 'liklegt', r: ['einh_kedja20', 'einh_kedja25'] },
    { n: 'Stelpur', adur: 'Einhverfa er nær eingöngu hjá strákum.', nu: 'Hlutfallið er nær þremur strákum á móti einni stelpu. Stelpur fá síður greiningu þótt þær uppfylli skilyrðin.', vissa: 'stadfest', r: ['einh_kyn'] },
    { n: 'Fjölgunin', adur: 'Það er einhverfufaraldur.', nu: 'Fleiri greinast, meðal annars af því að vitund er meiri og skilgreiningin hefur breyst.', vissa: 'liklegt', r: ['einh_algengi'] },
    { n: 'Aldurinn', adur: 'Einhverfa sést alltaf snemma í barnæsku.', nu: 'Margir greinast seint. Rannsókn frá 2025 bendir til að erfðirnar séu að hluta ólíkar eftir því hvort fólk greinist snemma eða seint.', vissa: 'liklegt', r: ['einh_aldur'] },
    { n: 'Að fela sig', adur: 'Best er að læra að virðast ekki einhverfur.', nu: 'Einhverfir fullorðnir sem fela það meira segja frá meiri kvíða og depurð. Óvíst er hvort felunin veldur því.', vissa: 'liklegt', r: ['einh_felun'] },
  ],
  spurn: [
    { q: 'Hvað einkennir einhverfu?', o: ['Munur á félagslegum samskiptum og endurtekin hegðun eða sterk áhugamál', 'Alltaf há greind', 'Alltaf seinkun á tali', 'Kippir og hljóð'], x: 'Skynjun er oft líka ólík. Greind og tal eru mjög breytileg.', r: ['einh_nrdp'] },
    { q: 'Hvað merkir vansvörun í skynjun?', o: ['Áreiti nær lítið í gegn', 'Áreiti verður yfirþyrmandi', 'Fólk sér ekki liti', 'Heyrnin skemmist'], x: 'Ofsvörun er hið gagnstæða. Sama manneskja getur verið með hvort tveggja.', r: ['einh_skynjun'] },
    { q: 'Af hverju er ekki hægt að greina einhverfu með heilamynd?', o: ['Hóparnir skarast svo mikið', 'Heilinn sést ekki á mynd', 'Heilar einhverfra eru nákvæmlega eins og aðrir', 'Myndirnar eru of dýrar'], x: 'Í rannsókn á um 1.000 manns var ágiskun út frá heilamynd rétt í innan við 60% tilvika.', r: ['einh_heili'] },
    { q: 'Hvað gera flest genin 102 sem tengjast einhverfu?', o: ['Móta taugamót eða stýra öðrum genum', 'Stýra augnlit', 'Búa til blóðrauða', 'Melta sykur'], x: 'Þau eru flest virk snemma á þroskaskeiði heilans.', r: ['einh_gen102'] },
    { q: 'Hver er sönnunin um bóluefni og einhverfu?', o: ['Engin tengsl hafa fundist', 'Þau valda einhverfu', 'Aðeins eitt bóluefni veldur einhverfu', 'Það hefur aldrei verið rannsakað'], x: 'Þetta hefur verið rannsakað í mörgum rannsóknum.', r: ['einh_bolu'] },
    { q: 'Hver er staðan á lyfjum við einhverfu?', o: ['Engin lyf breyta einhverfunni sjálfri en sum eru notuð við því sem fylgir', 'Lyf lækna einhverfu', 'Allir einhverfir þurfa lyf', 'Bannað er að gefa einhverfum lyf'], x: 'Til dæmis eru sum geðrofslyf notuð við miklum pirringi.', b: 'GG 436', r: ['einh_nrdp'] },
  ],
}
