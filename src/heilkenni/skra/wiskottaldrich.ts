import type { Heilkenni } from '../gerd'

export const wiskottaldrich: Heilkenni = {
  id: 'wiskottaldrich', n: 'Wiskott-Aldrich-heilkenni', lina: 'Blóðfrumur með gallaða grind', litur: '#e8c050', leit: 'wiskott aldrich was wasp ónæmisgalli blóðflögur exem sýkingar x-tengt genameðferð waskyra xlt',
  skref: [
    {
      t: 'Grindin', h: 'Próteinið sem ræsir grindina', x: 'Blóðfrumur breyta um lögun með aktínþráðum. WASp er rofinn sem lætur þræðina greinast og vaxa.', b: 'Ja 279, 539', r: ['wis_hvernig'], vissa: 'stadfest', sena: 'Grindin',
      lykill: [['#d8705a', 'Aktín'], ['#e8c050', 'WASp'], ['#7ab0a0', 'Arp2/3 við greiningar']],
      kostir: [
        { n: 'Nóg af WASp', x: 'Fruman fær boð og WASp kveikir á Arp2/3. Þræðirnir greinast og ýta himnunni fram.', b: 'Ja 279, 539' },
        { n: 'Svolítið eftir', x: 'Sumar breytingar í geninu skilja eftir svolítið af WASp. Þá eru einkennin oftast vægari.', r: ['wis_hvernig'] },
        { n: 'Ekkert WASp', x: 'Frumurnar skríða illa, festast verr og eiga erfitt með að gleypa sýkla.', r: ['wis_hvernig'] },
      ],
      smatt: 'WASp er aðeins í frumum sem verða til í beinmerg. Þess vegna er heilkennið bundið við blóð og ónæmiskerfi.',
    },
    {
      t: 'Blóðflögur', h: 'Fáar og óvenju smáar', x: 'Allir með heilkennið hafa fáar blóðflögur. Það sést oftast á fyrsta ári sem marblettir eða blæðing.', r: ['wis_hvernig'], vissa: 'stadfest', sena: 'Flogurnar',
      lykill: [['#d8c49a', 'Blóðflögur'], ['#b03440', 'Rauð blóðkorn']],
      kostir: [
        { n: 'Venjulega', x: 'Flögurnar loða saman og loka gatinu.', b: 'Gu 451, 453' },
        { n: 'Í Wiskott-Aldrich', x: 'Flögurnar eru gallaðar frá byrjun og miltað eyðir þeim líka hraðar. Lítið sár blæðir því lengur.', r: ['wis_hvernig'] },
      ],
      smatt: 'Smáar blóðflögur eru sterk vísbending. Næstum engin önnur orsök fækkar þeim og smækkar þær um leið.',
    },
    {
      t: 'Varnirnar', h: 'Drápsfruman missir marks', x: 'T-fruma þarf að raða vopnum sínum nákvæmlega að sýktu frumunni. Til þess notar hún aktíngrindina.', b: 'Ja 382, 539', vissa: 'stadfest', sena: 'Samskeytin',
      lykill: [['#f0a050', 'Korn með eitruðum efnum'], ['#d8705a', 'Aktín']],
      kostir: [
        { n: 'Venjulega', x: 'Grindin snýr sér, kornin safnast við snertiflötinn og tæmast á réttum stað.', b: 'Ja 382' },
        { n: 'Án WASp', x: 'Fruman nær ekki að snúa sér. Sýkta fruman sleppur.', b: 'Ja 382, 539' },
      ],
      smatt: 'Mótefni gegn bakteríum með fjölsykruhjúp, svo sem H. influenzae, myndast líka illa (Janeway 421).',
    },
    {
      t: 'Einkennin', h: 'Blæðing, exem og sýkingar', x: 'Þessi þrjú fara saman, en ekki alltaf öll frá byrjun. Smelltu á staðina.', b: 'Ro 142', r: ['wis_hvernig'], vissa: 'stadfest',
      stadir: [
        { id: 'hud', n: 'Húð', p: [-1.65, 3, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Exem', med: { h: 'Húð', x: 'Exem er mjög algengt og oft útbreitt. Ofnæmi fyrir kúamjólk fylgir því nær alltaf hjá ungbörnum.', r: ['wis_hvernig'] } },
        { id: 'blaeding', n: 'Marblettir', p: [-0.85, -1.9, 0.4], hl: -90, sv: 'blettur', d: 7, m: 'Blæðir auðveldlega', med: { h: 'Marblettir', x: 'Litlir rauðir deplar og marblettir koma af litlu tilefni. Blæðing í heila eða þörmum er sjaldgæfari en getur verið lífshættuleg.', r: ['wis_hvernig'] } },
        { id: 'lungu', n: 'Lungu og eyru', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Endurteknar sýkingar', med: { h: 'Lungu og eyru', x: 'Bakteríur, veirur og sveppir valda sýkingum aftur og aftur, til dæmis lungnabólgu og eyrnabólgu.', r: ['wis_hvernig', 'wis_gen'] } },
        { id: 'milta', n: 'Milta', p: [0.85, 2.4, 0.3], hl: 90, lif: ['milta'], d: 7, m: 'Eyðir flögum', med: { h: 'Milta', x: 'Miltað fjarlægir blóðflögur hraðar en ella. Þess vegna fjölgar flögunum oft ef miltað er tekið, en þá eykst hætta á sýkingum.', r: ['wis_hvernig'] } },
        { id: 'nyru', n: 'Ónæmiskerfið', p: [-0.5, 1.95, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Ræðst á eigin vefi', med: { h: 'Ónæmiskerfið', x: 'Hjá meira en 40 af hverjum 100 ræðst það á eigin frumur, oftast blóðfrumur. Nýru, liðir og æðar geta líka bólgnað.', r: ['wis_hvernig'] } },
      ],
    },
    {
      t: 'Erfðirnar', h: 'Genið er á X-litningi', x: 'Drengir hafa einn X-litning. Ef genið á honum er breytt er ekkert varaeintak til.', b: 'Ja 539; Ro 142', r: ['wis_hvernig'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#c87aa8', 'X-litningur'], ['#6aa8d8', 'Y-litningur']],
      kostir: [
        { n: 'Synir', x: 'Hver sonur móður sem ber genið hefur helmingslíkur á að fá það.', r: ['wis_hvernig'] },
        { n: 'Dætur', x: 'Þær geta orðið arfberar. Fáeinar stúlkur hafa þó fengið einkenni.', r: ['wis_hvernig'] },
      ],
      smatt: 'Örsjaldan er gallinn í próteininu WIP sem vinnur með WASp. Þá fá bæði drengir og stúlkur svipuð einkenni.',
    },
    {
      t: 'Meðferðin', h: 'Nýjar stofnfrumur', x: 'Þar sem gallinn er í frumum úr beinmerg er hægt að laga hann með því að skipta um stofnfrumur.', r: ['wis_hvernig'], vissa: 'stadfest', sena: 'Laekning',
      kostir: [
        { n: 'Stuðningur', x: 'Mótefni úr blóðgjöfum og fyrirbyggjandi sýklalyf verja barnið meðan beðið er.', r: ['wis_hvernig'] },
        { n: 'Frumur úr gjafa', x: 'Stofnfrumur úr öðrum setjast að í mergnum og mynda heilar blóðfrumur.', r: ['wis_hvernig'] },
        { n: 'Genameðferð', x: 'Eigin stofnfrumur eru teknar út. Lentiveira ber heilt gen inn í þær og þeim er skilað aftur.', r: ['wis_gen', 'wis_eftir'] },
      ],
      smatt: 'Fyrst þarf að rýma til í mergnum með frumueyðandi lyfjum. Frumur úr gjafa geta ráðist á líkamann og ófrjósemi er þekkt áhætta.',
    },
    {
      t: 'Árangurinn', h: 'Færri sýkingar og blæðingar', x: 'Fylgst var með 27 manns sem fengu genameðferð. Miðgildið var tæp sex ár.', r: ['wis_eftir'], vissa: 'liklegt', sena: 'Arangur',
      kostir: [
        { n: 'Sýkingar', x: 'Alvarlegum sýkingum fækkaði úr tveimur á ári í um eina á hverjum sjö árum.', r: ['wis_eftir'] },
        { n: 'Blæðingar', x: 'Þeim fækkaði hægar en voru nær horfnar eftir fimm ár. Blóðflögum fjölgaði, en ekki alltaf að fullu.', r: ['wis_eftir'] },
      ],
      smatt: 'Tölurnar koma úr ágripi frá ráðstefnu 2025. Enginn samanburðarhópur var í rannsókninni.',
    },
    {
      t: 'Horfur', h: 'Gjörbreyttar lífslíkur', x: 'Án stofnfrumuskipta var miðgildi ævinnar 10 til 15 ár. Upplýst fólk sýnir þau sem lifðu eftir meðferð.', r: ['wis_hvernig'], vissa: 'stadfest', sena: 'Horfur', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Frumur úr gjafa', x: 'Um 97 af hverjum 100 í evrópskum gögnum.', r: ['wis_hvernig'] },
        { n: 'Genameðferð', x: 'Um 96 af hverjum 100, eða 26 af 27.', r: ['wis_eftir'] },
      ],
    },
    {
      t: 'Fjöldinn', h: 'Mjög sjaldgæft', x: 'Talið er að 1 af hverjum 50.000 til 250.000 börnum fæðist með heilkennið.', r: ['wis_hvernig'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Myndin sýnir þúsund punkta. Það þyrfti að minnsta kosti 50 slíkar myndir til að finna eitt barn.',
    },
  ],
  breytt: [
    { n: 'Alltaf eins', adur: 'Breyting í geninu veldur alltaf alvarlegu heilkenni.', nu: 'Sumir hafa aðeins fáar blóðflögur og fá litlar sem engar sýkingar. Það er kallað X-linked thrombocytopenia.', vissa: 'stadfest', r: ['wis_hvernig'] },
    { n: 'Ein lækning', adur: 'Beinmergsskipti eru eina meðferðin.', nu: 'Genameðferð með eigin frumum hefur gefið góða raun hjá þeim sem hafa ekki gjafa sem passar.', vissa: 'liklegt', b: 'Ro 142', r: ['wis_gen', 'wis_eftir'] },
    { n: 'Genaferjan', adur: 'Fyrstu genaferjurnar lentu stundum á slæmum stað í DNA og ollu hvítblæði.', nu: 'Ferjan var endurhönnuð. Hvítblæði af hennar völdum hefur ekki sést í nýrri rannsóknunum.', vissa: 'liklegt', r: ['wis_hvernig', 'wis_gen', 'wis_eftir'] },
  ],
  spurn: [
    { q: 'Hvað gerir WASp?', o: ['Kveikir á vexti aktínþráða', 'Flytur súrefni', 'Brýtur niður púrín', 'Storknar blóð'], x: 'Það virkjar Arp2/3 sem lætur þræðina greinast.', b: 'Ja 279, 539' },
    { q: 'Hvaða þrennt einkennir heilkennið?', o: ['Fáar blóðflögur, exem og sýkingar', 'Hiti, útbrot og liðverkir', 'Gula, kláði og þreyta', 'Svimi, suð og heyrnartap'], x: 'Þau fara saman en koma ekki alltaf öll í einu.', b: 'Ro 142' },
    { q: 'Hvað er óvenjulegt við blóðflögurnar?', o: ['Þær eru bæði fáar og smáar', 'Þær eru risastórar', 'Þær hafa kjarna', 'Þær eru of margar'], x: 'Það sést í smásjá og vekur grun um heilkennið.', r: ['wis_hvernig'] },
    { q: 'Hvers vegna eru það nær eingöngu drengir sem fá heilkennið?', o: ['Genið er á X-litningi og þeir hafa aðeins einn', 'Genið er á Y-litningi', 'Testósterón eyðir WASp', 'Stúlkur mynda ekki WASp'], x: 'Stúlkur hafa oftast heilt eintak á hinum X-litningnum.', r: ['wis_hvernig'] },
    { q: 'Hvers vegna hjálpa ný stofnfrumuskipti?', o: ['WASp er aðeins í frumum úr beinmerg', 'Þau breyta öllum frumum líkamans', 'Þau stækka miltað', 'Þau gefa barninu nýja húð'], x: 'Nýju stofnfrumurnar mynda heilar blóðfrumur.', r: ['wis_hvernig'] },
    { q: 'Hvernig kemst heilt gen í stofnfrumurnar í genameðferð?', o: ['Með breyttri lentiveiru', 'Með töflum', 'Með geislum', 'Með bóluefni'], x: 'Frumurnar eru teknar út, fá genið og er skilað aftur.', r: ['wis_gen'] },
  ],
}
