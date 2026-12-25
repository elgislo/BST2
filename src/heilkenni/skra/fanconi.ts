import type { Heilkenni } from '../gerd'

export const fanconi: Heilkenni = {
  id: 'fanconi', n: 'Fanconi-heilkenni', lina: 'Nýrað hendir því sem það á að geyma', litur: '#d8c070', leit: 'fanconi cystínsöfnun cystinosis nýru glúkósi í þvagi fosfat beinkröm',
  skref: [
    {
      t: 'Pípan', h: 'Fyrsti hluti pípunnar bilar', x: 'Bugapípla nær á að taka næstum öll næringarefnin aftur upp í blóðið. Hér nær hún því ekki.', b: 'Gu 329, 330, 408', vissa: 'stadfest', sena: 'Piplan',
      lykill: [['#e0c050', 'Glúkósi'], ['#60b8a8', 'Amínósýrur'], ['#e07a6a', 'Fosfat'], ['#8ab0e8', 'Bíkarbónat']],
      kostir: [
        { n: 'Heil pípa', x: 'Nánast allur glúkósi og allar amínósýrur fara til baka strax í fyrsta hlutanum.', b: 'Gu 329, 330' },
        { n: 'Í Fanconi', x: 'Efnin halda áfram niður pípuna og enda í þvaginu.', b: 'Gu 408' },
      ],
      smatt: 'Nýrungurinn er teiknaður einfaldari og styttri en hann er. Hlutföllin eru til skýringar.',
    },
    {
      t: 'Hvað tapast', h: 'Fjögur efni leka út', x: 'Hvert efni sem tapast hefur sín áhrif á líkamann.', b: 'Gu 408', r: ['fan_cystin'], vissa: 'stadfest', sena: 'Efnin',
      kostir: [
        { n: 'Glúkósi', x: 'Sykur finnst í þvagi þótt blóðsykurinn sé ekki hár. Þetta er því ekki sykursýki.', b: 'Gu 408; Go 395' },
        { n: 'Amínósýrur', x: 'Byggingarefni próteina fara til spillis.', b: 'Gu 408' },
        { n: 'Fosfat', x: 'Bein þurfa fosfat. Börn geta fengið beinkröm og fullorðnir mjúk bein.', b: 'Gu 408', r: ['fan_cystin'] },
        { n: 'Bíkarbónat', x: 'Það vegur á móti sýru. Þegar það tapast verður blóðið súrara.', b: 'Gu 408; Go 395' },
      ],
      smatt: 'Kalíum og vatn geta líka tapast. Þá fylgja þorsti og mikið þvag.',
    },
    {
      t: 'Orsakir', h: 'Margar leiðir að sömu bilun', x: 'Frumurnar fremst í pípunni eru viðkvæmar. Þær þurfa mikla orku og taka upp mörg lyf og eiturefni.', b: 'Gu 330, 408', r: ['fan_lyf'], vissa: 'stadfest', sena: 'Orsakir',
      lykill: [['#b88a78', 'Burstafaldur'], ['#e08848', 'Hvatberar'], ['#a8c040', 'Lyf eða eitur']],
      kostir: [
        { n: 'Arfgengt', x: 'Hjá börnum er cystínsöfnun algengasta arfgenga orsökin. Í einni fjölskyldu lenti ensím á röngum stað, í hvatberunum.', r: ['fan_cystin', 'fan_ehhadh'] },
        { n: 'Lyf og eitur', x: 'Til dæmis ífosfamíð, cisplatín, tenófóvír og blý. Oft lagast nýrað þegar efnið hverfur.', b: 'Go 395, 1295', r: ['fan_lyf'] },
        { n: 'Blóðþurrð', x: 'Frumur sem fá ekki nóg súrefni geta skemmst.', b: 'Gu 408' },
      ],
      smatt: 'Ekki á að hætta á lyfi án þess að tala við lækni.',
    },
    {
      t: 'Cystín', h: 'Þegar kristallar safnast upp', x: 'Í cystínsöfnun festist amínósýran cystín í leysikornum frumunnar.', r: ['fan_cystin'], vissa: 'stadfest', sena: 'Leysikornin',
      lykill: [['#e0c878', 'Cystín'], ['#d8d0e8', 'Kristallar'], ['#d04a3c', 'Cysteamín']],
      kostir: [
        { n: 'Venjulega', x: 'Ferja í himnu leysikornsins hleypir cystíni út.', r: ['fan_cystin'] },
        { n: 'Ferjuna vantar', x: 'Cystínið kemst ekki út og myndar kristalla. Einkennin byrja oft við 6 til 12 mánaða aldur.', r: ['fan_cystin'] },
        { n: 'Cysteamín', x: 'Lyfið breytir cystíni í form sem kemst út um aðra ferju.', r: ['fan_cystin'] },
      ],
      smatt: 'Kristallar safnast líka í hornhimnu augans. Þar eru notaðir augndropar með sama efni.',
    },
    {
      t: 'Meðferð', h: 'Bæta upp og leita orsakar', x: 'Það sem tapast þarf að koma í staðinn. Svo er reynt að taka á orsökinni.', r: ['fan_cystin', 'fan_lyf'], vissa: 'liklegt', sena: 'Medferdin',
      kostir: [
        { n: 'Uppbót', x: 'Fosfat, bíkarbónat, kalíum og virkt D-vítamín eru gefin og fylgst er með blóðprufum.', r: ['fan_cystin'] },
        { n: 'Orsökin', x: 'Ef lyf er orsökin er því hætt í samráði við lækni. Batinn getur tekið marga mánuði og er ekki alltaf fullur.', r: ['fan_lyf'] },
      ],
      smatt: 'Í cystínsöfnun seinkar cysteamín nýrnabilun en lagar ekki lekann sjálfan.',
    },
    {
      t: 'Hve margir', h: 'Cystínsöfnun er sjaldgæf', x: 'Um 1 af hverjum 115.000 til 260.000 börnum fæðist með cystínsöfnun.', r: ['fan_cystin'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Talan á aðeins við cystínsöfnun en ekki Fanconi-heilkenni í heild. Punktarnir sýna aðeins lítið brot af fjöldanum.',
    },
  ],
  breytt: [
    { n: 'Cysteamín', adur: 'Án meðferðar misstu börn með cystínsöfnun nýrun um tíu ára aldur.', nu: 'Þau sem byrja snemma á cysteamíni halda nýrunum lengur og lifa lengur.', vissa: 'liklegt', r: ['fan_cystin', 'fan_cysteamin'] },
    { n: 'Genameðferð', adur: 'Aðeins var hægt að halda cystíninu niðri með lyfi.', nu: 'Byrjað er að prófa að laga genið í eigin stofnfrumum fólks. Hópurinn er mjög lítill og óvíst er hvernig þetta reynist.', vissa: 'ovist', r: ['fan_gen'] },
  ],
  spurn: [
    { q: 'Hvaða hluti nýrungsins bilar í Fanconi-heilkenni?', o: ['Bugapípla nær', 'Æðahnoðrinn', 'Safnrásin', 'Þvagblaðran'], x: 'Hún tekur venjulega upp næstum allan glúkósa og allar amínósýrur.', b: 'Gu 329, 408' },
    { q: 'Hvers vegna er sykur í þvaginu?', o: ['Pípan nær honum ekki til baka', 'Blóðsykurinn er of hár', 'Brisið er bilað', 'Of mikill sykur er borðaður'], x: 'Blóðsykurinn þarf ekki að vera hár.', b: 'Gu 408; Go 395' },
    { q: 'Hvers vegna geta beinin orðið mjúk?', o: ['Fosfat tapast í þvagi', 'Kalk safnast í nýru', 'Of mikið D-vítamín', 'Blóðið verður þykkt'], x: 'D-vítamín eitt og sér dugar þá ekki.', b: 'Gu 408', r: ['fan_cystin'] },
    { q: 'Hvað gerist þegar bíkarbónat tapast?', o: ['Blóðið verður súrara', 'Blóðsykur hækkar', 'Hjartað stækkar', 'Þvagið hverfur'], x: 'Bíkarbónat vegur á móti sýru.', b: 'Gu 408' },
    { q: 'Hver er algengasta arfgenga orsökin hjá börnum?', o: ['Cystínsöfnun', 'Alport-heilkenni', 'Sykursýki', 'Astmi'], x: 'Cystín safnast í leysikornin.', r: ['fan_cystin'] },
    { q: 'Hvað gerir cysteamín?', o: ['Kemur cystíni út úr leysikornunum', 'Bætir fosfati í beinin', 'Lækkar blóðsykur', 'Hreinsar blóðið í vél'], x: 'Það seinkar nýrnabilun.', r: ['fan_cystin', 'fan_cysteamin'] },
  ],
}
