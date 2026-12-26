import type { Heilkenni } from '../gerd'

export const noonan: Heilkenni = {
  id: 'noonan', n: 'Noonan', lina: 'Boð um vöxt inni í frumunum eru of sterk', litur: '#e8a040', leit: 'noonan syndrome ptpn11 shp2 ras mapk rasopathy lungnaloka pulmonary stenosis hjartagalli lágvaxinn vaxtarhormón trametinib hypertrophic cardiomyopathy',
  skref: [
    {
      t: 'Boðin', h: 'Boðkeðja sem slokknar illa', x: 'Þegar vaxtarefni sest á frumuna berst boð frá einu próteini til þess næsta og inn í kjarnann. Í Noonan er einn hlekkur keðjunnar of virkur og boðin verða of sterk.', b: 'Ro 369', r: ['noo_lyf', 'noo_voxtur'], vissa: 'stadfest', sena: 'Bodin',
      lykill: [['#e8a040', 'SHP2'], ['#d86a80', 'RAS'], ['#8a78d8', 'MEK'], ['#58a8d0', 'ERK']],
      kostir: [
        { n: 'Flestir', x: 'Boðin kvikna þegar vaxtarefni sest og slokkna svo.', r: ['noo_lyf'] },
        { n: 'Með Noonan', x: 'Keðjan er virkari en hún á að vera. Það truflar vöxt og þroska margra líffæra.', r: ['noo_lyf', 'noo_gh'] },
      ],
      smatt: 'Keðjan er stytt á myndinni. Heilkenni sem stafa af henni kallast RASopathies.',
    },
    {
      t: 'SHP2', h: 'Lokið sem helst ekki lokað', x: 'Hjá um helmingi er breyting í geninu PTPN11. Það geymir uppskrift að SHP2, ensími sem lokar sjálfu sér með eigin loki.', r: ['noo_lyf', 'noo_hjarta'], vissa: 'stadfest', sena: 'Shp2',
      lykill: [['#e8a040', 'SHP2'], ['#7a90c0', 'Lokið'], ['#f8e090', 'Virki staðurinn']],
      kostir: [
        { n: 'Heilt SHP2', x: 'Lokið situr yfir virka staðnum þar til boð koma.', r: ['noo_lyf'] },
        { n: 'Breytt SHP2', x: 'Lokið festist illa og ensímið vinnur án þess að vera beðið um það.', r: ['noo_lyf'] },
      ],
      smatt: 'Teikning af lögun ensímsins, ekki mæld bygging.',
    },
    {
      t: 'Einkennin', h: 'Hjarta, hæð og andlit', x: 'Smelltu á staðina.', r: ['noo_hjarta', 'noo_gh', 'noo_greining'], vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Andlit', p: [0.25, 6.85, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Langt á milli augna', med: { h: 'Andlit', x: 'Oft er langt á milli augna, augnlokin síga og eyrun sitja neðarlega. Útlitið breytist með aldri.', r: ['noo_hjarta', 'noo_greining'] } },
        { id: 'hals', n: 'Háls', p: [-0.15, 5.45, 0.35], hl: -90, sv: 'blettur', d: 7, m: 'Breiður háls', med: { h: 'Háls', x: 'Hálsinn getur verið breiður með húðfellingu til hliðanna.', r: ['noo_eistu'] } },
        { id: 'bringa', n: 'Bringa', p: [-0.55, 4.3, 0.9], hl: -90, sv: 'blettur', d: 8, m: 'Sérstök lögun', med: { h: 'Bringa', x: 'Bringubeinið stendur stundum út að ofan og er innfallið að neðan.', r: ['noo_gh'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Oftast hjartagalli', med: { h: 'Hjarta', x: 'Um 70 til 80 af hverjum 100 eru með einhverja breytingu á hjarta.', r: ['noo_gh', 'noo_hjarta'] } },
        { id: 'blod', n: 'Blóð', p: [-1.65, 3, 0.1], hl: -90, sv: 'blettur', d: 8, m: 'Marblettir', med: { h: 'Blóð', x: 'Um þriðjungur er með truflun á storknun og blæðir lengur. Þess vegna er hún mæld fyrir aðgerðir.', r: ['noo_blod'] } },
        { id: 'mergur', n: 'Beinmergur', p: [0.35, 0.6, 0.4], hl: 90, lif: ['beinmergur'], d: 7, m: 'Sjaldan hvítblæði', med: { h: 'Beinmergur', x: 'Lítið eitt meiri líkur eru á hvítblæði og öðrum æxlum í æsku.', r: ['noo_lyf', 'noo_hjarta'] } },
        { id: 'fotur', n: 'Fótleggur', p: [-0.85, -5.2, 0.3], hl: -90, sv: 'blettur', d: 10, m: 'Bjúgur', med: { h: 'Sogæðar', x: 'Sogæðarnar geta verið vanþroskaðar og þá safnast vökvi í vefina.', r: ['noo_greining', 'noo_hjarta'] } },
      ],
      smatt: 'Námserfiðleikar koma fyrir en eru mjög misjafnir.',
    },
    {
      t: 'Lungnalokan', h: 'Þröng leið til lungnanna', x: 'Um 40 af hverjum 100 eru með þrönga loku á milli hægri slegils og lungnaslagæðar. Það er algengasti hjartagallinn. Hjartað þarf þá að dæla af meiri krafti.', r: ['noo_hjarta'], vissa: 'stadfest', sena: 'Lokan',
      lykill: [['#6a88e0', 'Súrefnissnautt blóð'], ['#c8a0a8', 'Blöðkur']],
      kostir: [
        { n: 'Víð loka', x: 'Þunnar blöðkur leggjast upp að veggnum í hverju slagi.' },
        { n: 'Þröng loka', x: 'Blöðkurnar eru þykkar og samvaxnar í jaðrana. Hjá um 60 af hverjum 100 með þrengsli eru þau væg.', r: ['noo_hjarta'] },
      ],
      smatt: 'Blöðruvíkkun dugar sjaldnar en hjá öðrum með þrönga lungnaloku. Þá er gerð skurðaðgerð.',
    },
    {
      t: 'Hjartavöðvinn', h: 'Veggurinn getur þykknað', x: 'Hjá um 20 af hverjum 100 þykknar hjartavöðvinn. Það fylgir sumum genum frekar en öðrum, til dæmis RIT1.', r: ['noo_hjarta', 'noo_gh'], vissa: 'stadfest', sena: 'Vodvinn',
      kostir: [
        { n: 'Venjuleg þykkt', x: 'Vinstri slegill fyllist vel á milli slaga.' },
        { n: 'Þykkur vöðvi', x: 'Minna blóð kemst fyrir. Þetta getur verið alvarlegt hjá ungbörnum.', r: ['noo_hjarta', 'noo_lyf'] },
      ],
      smatt: 'Þversnið af sleglunum. Vinstri slegillinn er sá kringlótti.',
    },
    {
      t: 'Hæðin', h: 'Vöxturinn hægir á sér eftir fæðingu', x: 'Börnin eru oftast venjuleg að stærð við fæðingu. Svo vaxa þau hægar og kynþroskinn kemur seinna.', r: ['noo_voxtur', 'noo_gh'], vissa: 'stadfest', sena: 'Voxtur',
      kostir: [
        { n: 'Flest börn', x: 'Vaxtarkippurinn kemur á unglingsárum.' },
        { n: 'Með Noonan', x: 'Meðalhæð fullorðinna er um 162 cm hjá körlum og 153 cm hjá konum.', r: ['noo_voxtur'] },
      ],
      smatt: 'Línurnar eru teiknaðar til skýringar. Vaxtarhormón eykur vaxtarhraðann en ekki er ljóst hve miklu það breytir um lokahæð.',
    },
    {
      t: 'Orsakir', h: 'Mörg gen, sama keðja', x: 'Breytingar í að minnsta kosti 12 genum geta valdið Noonan. Þau tilheyra öll sömu boðkeðju. Hjá 10 til 20 af hverjum 100 finnst engin breyting.', r: ['noo_lyf'], vissa: 'stadfest', sena: 'Genin',
      smatt: 'Myndin sýnir þrjú genanna.',
    },
    {
      t: 'Erfðir', h: 'Eitt breytt gen nægir', x: 'Heilkennið erfist oftast ríkjandi. Algengara er þó að breytingin sé ný og hvorugt foreldrið sé með hana.', r: ['noo_voxtur', 'noo_hjarta'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Heilt gen', x: 'Helmingslíkur eru á að barnið fái heila genið.' },
        { n: 'Breytt gen', x: 'Helmingslíkur eru á að barnið fái breytta genið. Sumir foreldrar vita ekki að þeir eru með Noonan fyrr en barnið greinist.', r: ['noo_ptpn'] },
      ],
      hlekkir: [['#/heilkenni/turner', 'Turner: svipuð útlitseinkenni en önnur orsök']],
      smatt: 'Myndin sýnir PTPN11 á litningi 12 og breytingu sem kemur frá móður.',
    },
    {
      t: 'Lyfið', h: 'Trametinib dempar keðjuna', x: 'Meðferðin beinist oftast að hverju einkenni fyrir sig, svo sem hjartaaðgerð. Reynt hefur verið að dempa keðjuna sjálfa með trametinib sem er krabbameinslyf.', r: ['noo_lyf'], vissa: 'ovist', sena: 'Lyfid',
      lykill: [['#68c8a0', 'Trametinib'], ['#8a78d8', 'MEK'], ['#58a8d0', 'ERK']],
      kostir: [
        { n: 'Án lyfs', x: 'Sterk boð berast alla leið inn í kjarnann.', r: ['noo_lyf'] },
        { n: 'Með lyfi', x: 'Lyfið sest á MEK og minna berst áfram. Þrjú ungbörn með alvarlega hjartabilun löguðust hratt.', r: ['noo_lyf'] },
      ],
      smatt: 'Aðeins örfá börn höfðu fengið lyfið þegar þetta var tekið saman árið 2023. Eitt þeirra dó úr háþrýstingi í lungnaæðum.',
    },
    {
      t: 'Fjöldinn', h: 'Eitt af 1.000 til 2.500 börnum', x: 'Einkennin eru mjög misjöfn. Sumir finna lítið fyrir þeim en önnur börn fæðast með alvarlegan hjartagalla.', r: ['noo_greining', 'noo_gh'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Líklega eru margir með væg einkenni ógreindir.',
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'Jacqueline Noonan lýsti hópi níu einstaklinga með svipuð einkenni árið 1968. Orsökin var óþekkt.', nu: 'Árið 2001 fannst breyting í geninu PTPN11. Síðan hafa fleiri gen í sömu boðkeðju bæst við.', vissa: 'stadfest', r: ['noo_hjarta'] },
    { n: 'Meðferðin', adur: 'Aðeins var hægt að meðhöndla hvert einkenni fyrir sig.', nu: 'Verið er að rannsaka lyf sem dempa boðkeðjuna sjálfa. Enn vantar stærri rannsóknir.', vissa: 'ovist', r: ['noo_lyf'] },
  ],
  spurn: [
    { q: 'Hvað er að í frumunum í Noonan?', o: ['Boðkeðja fyrir vöxt er of virk', 'Hvatberar vantar', 'Einum litningi er ofaukið', 'Frumuhimnan lekur'], x: 'Keðjan heitir RAS/MAPK.', r: ['noo_lyf'] },
    { q: 'Hvaða gen er oftast breytt?', o: ['PTPN11', 'SMN1', 'FBN1', 'CFTR'], x: 'Hjá um helmingi. Það geymir uppskrift að SHP2.', r: ['noo_lyf'] },
    { q: 'Hver er algengasti hjartagallinn?', o: ['Þröng lungnaloka', 'Lokuð kransæð', 'Hjarta hægra megin', 'Víð ósæð'], x: 'Um 40 af hverjum 100 eru með hana.', r: ['noo_hjarta'] },
    { q: 'Hvenær fer að draga úr vextinum?', o: ['Eftir fæðingu', 'Snemma í móðurkviði', 'Eftir tvítugt', 'Aldrei'], x: 'Við fæðingu eru börnin oftast venjuleg að stærð.', r: ['noo_voxtur'] },
    { q: 'Hvers vegna er storknun mæld fyrir aðgerð?', o: ['Um þriðjungur er með truflun á storknun', 'Blóðið er blátt', 'Allir fá blóðtappa', 'Það er gert vegna sýkingar'], x: 'Oft vantar storkuþátt XI.', r: ['noo_blod'] },
    { q: 'Hvernig erfist Noonan oftast?', o: ['Ríkjandi', 'Víkjandi á X-litningi', 'Með hvatberum', 'Það erfist aldrei'], x: 'Oft er breytingin þó ný hjá barninu.', r: ['noo_voxtur'] },
  ],
}
