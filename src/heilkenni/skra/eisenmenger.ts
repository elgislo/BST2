import type { Heilkenni } from '../gerd'

const BLOD: [string, string][] = [['#ff6a5a', 'Súrefnisríkt blóð'], ['#6f8cf0', 'Súrefnissnautt blóð']]

export const eisenmenger: Heilkenni = {
  id: 'eisenmenger', n: 'Eisenmenger-heilkenni', lina: 'Þegar blóðstraumur um op í hjartanu snýst við', litur: '#6f7ae0', leit: 'eisenmenger syndrome hjartagalli op milli slegla vsd asd ductus arteriosus lungnaháþrýstingur blámi',
  skref: [
    {
      t: 'Opið', h: 'Byrjar með opi í hjartanu', x: 'Sum börn fæðast með op milli hægri og vinstri hluta hjartans. Þrýstingurinn er hærri vinstra megin og því fer blóð yfir til hægri.', b: '365; Ro 370–371', vissa: 'stadfest', sena: 'Opid', lykill: BLOD,
      kostir: [
        { n: 'Án ops', x: 'Hægri hlið dælir til lungna og sú vinstri út í líkamann.', b: 'Gu 269' },
        { n: 'Með opi', x: 'Hluti blóðsins fer aftur til lungnanna í stað þess að fara út í líkamann. Þangað berst því of mikið blóð.', b: 'Ro 370–371' },
      ],
      smatt: 'Hjartað er teiknað einfaldað og opið að framan. Hægri hlið þess er vinstra megin á myndinni.',
    },
    {
      t: 'Lungnaæðarnar', h: 'Æðarnar þykkna undan álaginu', x: 'Lungnaæðar eru gerðar fyrir lágan þrýsting. Mikið blóð í mörg ár veldur því að vöðvalagið þykknar og æðin þrengist.', b: 'Ro 370, 484', vissa: 'stadfest', sena: 'Lungnaaedin',
      lykill: [['#c06a78', 'Sléttir vöðvar'], ['#e8b0a0', 'Æðaþel'], ['#b03440', 'Rauð blóðkorn']],
      kostir: [
        { n: 'Eðlilegur þrýstingur', x: 'Veggurinn er þunnur og blóðið rennur auðveldlega í gegn.', b: 'Ro 370' },
        { n: 'Eftir mörg ár', x: 'Mótstaðan í lungunum hefur aukist og þrýstingurinn hækkar. Það kallast lungnaháþrýstingur.', b: 'Ro 370, 484' },
      ],
    },
    {
      t: 'Snúningurinn', h: 'Straumurinn snýst við', x: 'Á endanum verður þrýstingurinn hærri hægra megin. Þá fer súrefnissnautt blóð um opið og beint út í líkamann.', b: 'Ro 370', r: ['eis_down'], vissa: 'stadfest', sena: 'Snuningur', lykill: BLOD,
      kostir: [
        { n: 'Áður', x: 'Súrefnisríkt blóð fer frá vinstri til hægri. Húðin er ekki blá.', b: 'Ro 370' },
        { n: 'Eftir snúning', x: 'Blóð sem átti að fara til lungna fer fram hjá þeim. Nú er talað um Eisenmenger-heilkenni.', b: 'Ro 370', r: ['eis_down'] },
      ],
    },
    {
      t: 'Blóðið', h: 'Líkaminn býr til fleiri blóðkorn', x: 'Þegar súrefni vantar framleiðir mergurinn fleiri rauð blóðkorn. Þau bera meira súrefni en blóðið verður líka þykkara.', r: ['eis_blod'], vissa: 'stadfest', sena: 'Blodid',
      lykill: [['#c03440', 'Með súrefni'], ['#5a58a8', 'Með litlu súrefni']],
      kostir: [
        { n: 'Venjulega', x: 'Næstum allur blóðrauði í slagæðum er mettaður af súrefni.', b: 'Gu 499' },
        { n: 'Í heilkenninu', x: 'Blátt blóð blandast rauðu og húð og varir verða bláleitar.', b: 'Ro 370', r: ['eis_blod'] },
      ],
      smatt: 'Fjöldi blóðkorna á myndinni er til skýringar.',
    },
    {
      t: 'Einkennin', h: 'Áhrif um allan líkamann', x: 'Fólk getur verið lengi án einkenna. Oftast kemur fyrst fram mæði og minna þrek. Smelltu á staðina.', r: ['eis_blod'], vissa: 'stadfest',
      stadir: [
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Hægri slegill', med: { h: 'Hjarta', x: 'Hægri slegillinn dælir á móti háum þrýstingi. Það getur endað með hjartabilun og takttruflunum.', b: 'Ro 370', r: ['eis_blod', 'eis_yfirlit'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Blóðhósti', med: { h: 'Lungu', x: 'Æðar í lungum geta rofnað og blóð komið upp með hósta.', r: ['eis_blod'] } },
        { id: 'heili', n: 'Heili', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Ígerð', med: { h: 'Heili', x: 'Lungun sía ekki blóðið sem fer um opið. Blóðtappar geta því borist til heilans. Ígerð í heila er líka þekktur fylgikvilli.', b: 'Ro 371–372', r: ['eis_blod'] } },
        { id: 'hendur', n: 'Fingur', p: [-2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Breiðir gómar', med: { h: 'Fingurgómar', x: 'Þeir verða breiðir og kúptir við langvinnan súrefnisskort. Slíkir fingur heita kylfufingur.', b: 'Ro 372', r: ['eis_blod'] } },
      ],
    },
    {
      t: 'Lokunin', h: 'Tíminn skiptir öllu', x: 'Hægt er að koma í veg fyrir heilkennið með því að loka stóru opi snemma.', b: 'Ro 370–372', vissa: 'stadfest', sena: 'Lokun', lykill: BLOD,
      kostir: [
        { n: 'Lokað snemma', x: 'Lungun fá eðlilegt blóðflæði áður en æðarnar skaddast.', b: 'Ro 370–371' },
        { n: 'Of seint', x: 'Þegar mikill lungnaháþrýstingur hefur myndast er skaðinn yfirleitt talinn varanlegur.', b: 'Ro 370' },
      ],
    },
    {
      t: 'Lyf', h: 'Lyf sem víkka lungnaæðarnar', x: 'Efnið endothelin dregur æðar saman og er meira af því í heilkenninu. Bosentan sest á viðtaka þess í æðaveggnum.', b: 'RD 294, 308', r: ['eis_bosentan'], vissa: 'liklegt', sena: 'Lyfid',
      lykill: [['#e8c850', 'Endothelin'], ['#6ac890', 'Bosentan']],
      kostir: [
        { n: 'Án lyfs', x: 'Endothelin heldur æðunum þröngum.', b: 'RD 294' },
        { n: 'Með lyfi', x: 'Mótstaðan í lungnaæðunum minnkaði í 16 vikna rannsókn með 54 þátttakendum. Súrefnið í blóðinu versnaði ekki.', r: ['eis_bosentan'] },
      ],
      smatt: 'Lyfið lokar ekki opinu og snýr ekki skaðanum við.',
    },
    {
      t: 'Fjöldinn', h: 'Sjaldgæft þar sem börn eru skoðuð', x: 'Um 8 af hverjum 1000 fæðast með hjartagalla. Aðeins lítill hluti þeirra fær Eisenmenger því stór op finnast oftast og er lokað.', b: 'Gu 271; Ro 368', r: ['eis_blod'], vissa: 'stadfest', sena: 'Fjoldinn',
      hlekkir: [['#/heilkenni/down', 'Down-heilkenni']],
      smatt: 'Þar sem fáir komast í hjartaaðgerð er heilkennið enn algengara. Fólk með Down-heilkenni fæðist oftar með hjartagalla.',
    },
  ],
  breytt: [
    { n: 'Blóðtaka', adur: 'Blóð var tekið reglulega til að þynna það.', nu: 'Reglulegar blóðtökur valda járnskorti og járnsnauð blóðkorn eru stífari. Nú er blóðtaka helst notuð við einkennum af of þykku blóði.', vissa: 'liklegt', r: ['eis_blod'] },
    { n: 'Horfurnar', adur: 'Lengi voru engin lyf til sem höfðu áhrif á lungnaæðarnar.', nu: 'Með nýrri lyfjum hefur þrek batnað og ævin lengst. Horfur til langs tíma eru þó enn slæmar.', vissa: 'liklegt', r: ['eis_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvert fer blóðið um opið í byrjun?', o: ['Frá vinstri til hægri', 'Frá hægri til vinstri', 'Það fer ekkert', 'Beint út í húðina'], x: 'Þrýstingurinn er hærri vinstra megin.', b: 'Ro 370' },
    { q: 'Hvers vegna snýst straumurinn við?', o: ['Þrýstingur í lungnaæðum verður mjög hár', 'Opið stækkar', 'Vinstri slegillinn hættir að slá', 'Blóðið verður kaldara'], x: 'Þá verður þrýstingurinn hærri hægra megin.', b: 'Ro 370' },
    { q: 'Hvers vegna verður húðin bláleit?', o: ['Súrefnissnautt blóð fer út í líkamann', 'Of mikið súrefni er í blóðinu', 'Blóðkornin eru of fá', 'Húðin þykknar'], x: 'Það fer fram hjá lungunum.', b: 'Ro 370' },
    { q: 'Hvers vegna fjölgar rauðum blóðkornum?', o: ['Líkaminn reynir að bæta upp súrefnisskort', 'Vegna sýkingar', 'Hjartað býr þau til', 'Þau hætta að deyja'], x: 'Blóðið verður þykkara fyrir vikið.', r: ['eis_blod'] },
    { q: 'Hvenær er best að loka stóru opi?', o: ['Áður en lungnaæðarnar skaddast', 'Eftir að húðin blánar', 'Aðeins á fullorðinsárum', 'Það skiptir ekki máli'], x: 'Eftir það er skaðinn yfirleitt varanlegur.', b: 'Ro 370' },
    { q: 'Hvað gerir endothelin við æðar?', o: ['Dregur þær saman', 'Víkkar þær', 'Lokar opum í hjarta', 'Brýtur niður blóðkorn'], x: 'Bosentan hindrar að það bindist viðtaka sínum.', b: 'RD 294' },
  ],
}
