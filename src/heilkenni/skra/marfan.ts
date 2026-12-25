import type { Heilkenni } from '../gerd'

export const marfan: Heilkenni = {
  id: 'marfan', n: 'Marfan', lina: 'Grindin í teygjuþráðunum er veik', litur: '#6fb8e8', leit: 'marfan fíbrillín fbn1 ósæð bandvefur ósæðarflysjun augasteinn hávaxinn langir fingur',
  skref: [
    {
      t: 'Þráðurinn', h: 'Grind sem heldur teygjunni', x: 'Fíbrillín raðast í örfína þræði á milli frumna. Elastín sest á þá og úr verður teygjanlegur vefur.', b: '80; Ro 220', vissa: 'stadfest', sena: 'Thradur',
      lykill: [['#6fb8e8', 'Fíbrillín'], ['#c08a3c', 'Elastín']],
      kostir: [
        { n: 'Heill þráður', x: 'Þráðurinn teygist og skreppur saman, til dæmis í ósæðinni við hvert hjartaslag.', b: '80; Ro 220' },
        { n: 'Marfan', x: 'Genið FBN1 er breytt. Gallað fíbrillín truflar líka það heila, svo grindin verður gisin.', b: 'Ro 220' },
      ],
      smatt: 'Mest er af þessum þráðum í ósæð, liðböndum og festingum augasteinsins. Þar koma áhrifin helst fram.',
    },
    {
      t: 'Vaxtarboðin', h: 'Þræðirnir geyma líka boðefni', x: 'Örþræðirnir halda boðefninu TGF-beta föstu. Þannig fá frumurnar aðeins hæfilega mikið af því.', b: 'Ro 221', r: ['mf_aed'], vissa: 'liklegt', sena: 'Vaxtarbod',
      lykill: [['#ff9a4a', 'TGF-beta'], ['#6fb8e8', 'Örþræðir'], ['#b07ae8', 'Viðtakar']],
      kostir: [
        { n: 'Boðin bíða', x: 'TGF-beta er bundið við þræðina og fruman er róleg.', b: 'Ro 221' },
        { n: 'Boðin losna', x: 'Þegar þræðina vantar losnar of mikið af TGF-beta. Það skaðar vöðvafrumur og vef í æðaveggnum.', b: 'Ro 221', r: ['mf_aed'] },
      ],
      smatt: 'Veikari vefur skýrir illa af hverju beinin vaxa svona mikið. Boðefnið gæti átt þátt í því.',
    },
    {
      t: 'Ósæðin', h: 'Rótin víkkar hægt og hljótt', x: 'Ósæðin tekur við öllu blóði frá vinstra hluta hjartans. Hér skiptir teygjan mestu.', b: 'Ro 220, 221', r: ['mf_gen'], vissa: 'stadfest', sena: 'Osaedin',
      kostir: [
        { n: 'Sterk æð', x: 'Veggurinn gefur eftir og sprettur til baka.', b: '80' },
        { n: 'Rótin víkkar', x: 'Þræðir í veggnum slitna og æðin víkkar næst hjartanu. Lokan nær þá stundum ekki að lokast og lekur.', b: 'Ro 221', r: ['mf_gen'] },
        { n: 'Flysjun', x: 'Innsta lagið rifnar og blóð þrýstist inn í vegginn. Þetta er ósæðarflysjun og hún er lífshættuleg.', b: 'Ro 221, 347, 348' },
        { n: 'Aðgerð', x: 'Skipt er um rótina áður en hún rifnar. Oft er miðað við að hún sé orðin 5 cm víð, stundum fyrr.', r: ['mf_gen', 'mf_aed'] },
      ],
      smatt: 'Flysjun byrjar oft með skyndilegum, rífandi verk í brjósti sem leiðir aftur í bak. Þá á að hringja strax í 112.',
    },
    {
      t: 'Augað', h: 'Augasteinninn hangir í þráðum', x: 'Fínir þræðir úr fíbrillíni halda augasteininum á sínum stað.', b: 'Ro 220; Gu 601', vissa: 'stadfest', sena: 'Augad',
      kostir: [
        { n: 'Sterkir þræðir', x: 'Þræðirnir toga jafnt í allar áttir og augasteinninn er í miðju.', b: 'Gu 601' },
        { n: 'Marfan', x: 'Þræðirnir gefa sig og augasteinninn færist til. Þetta gerist hjá um 50 til 80 af hverjum 100.', b: 'Ro 221', r: ['mf_gen'] },
      ],
      smatt: 'Þetta er mjög sjaldgæft hjá öðrum. Þess vegna er það stundum augnlæknir sem áttar sig fyrst. Nærsýni er líka algeng.',
    },
    {
      t: 'Beinin', h: 'Langir armar, leggir og fingur', x: 'Löngu beinin vaxa meira en hjá öðrum og liðböndin eru slök.', b: 'Ro 221', r: ['mf_gen'], vissa: 'stadfest', sena: 'Hlutfoll',
      kostir: [
        { n: 'Algeng hlutföll', x: 'Hjá flestum er faðmurinn svipaður og hæðin.', r: ['mf_gen'] },
        { n: 'Marfan', x: 'Faðmurinn er oft meira en 1,05 sinnum hæðin. Fingurnir eru langir og grannir.', b: 'Ro 221', r: ['mf_gen'] },
      ],
      smatt: 'Munurinn er ýktur á myndinni. Margt hávaxið fólk er með langa arma án þess að vera með Marfan.',
    },
    {
      t: 'Hvar', h: 'Bandvefur er alls staðar', x: 'Áhrifin eru mjög mismikil, jafnvel innan sömu fjölskyldu. Smelltu á stað.', b: 'Ro 221', r: ['mf_gen'], vissa: 'stadfest',
      stadir: [
        { id: 'gomur', n: 'Gómur', p: [-0.3, 6.35, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Hár gómur', med: { h: 'Hár gómur', x: 'Gómurinn er oft hár og hvelfdur.', b: 'Ro 221' } },
        { id: 'bringa', n: 'Bringa', p: [0, 4.3, 0.75], hl: -90, sv: 'blettur', d: 7, m: 'Bringan', med: { h: 'Bringan', x: 'Rifin vaxa mikið og ýta bringubeininu inn eða út.', b: 'Ro 221', r: ['mf_gen'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Míturlokan', med: { h: 'Míturlokan', x: 'Lokublöðin verða slök og bunga aftur í gáttina. Lokan getur þá lekið.', b: 'Ro 221', r: ['mf_gen'] } },
        { id: 'bak', n: 'Hryggur', p: [0, 2.6, 0.1], hl: 90, sv: 'blettur', d: 8, m: 'Hryggskekkja', med: { h: 'Hryggskekkja', x: 'Hryggurinn sveigist stundum til hliðar. Sveigjan eykst hraðar en hjá öðrum unglingum með hryggskekkju.', b: 'Ro 221', r: ['mf_gen'] } },
      ],
    },
    {
      t: 'Hve margir', h: 'Eitt breytt eintak nægir', x: 'Marfan erfist ríkjandi. Barn foreldris með Marfan er með helmingslíkur á að fá breytta genið. Hér standa 100 manns með Marfan.', b: 'Ro 219, 220', r: ['mf_gen'], vissa: 'stadfest', sena: 'Hundradid', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Frá foreldri', x: 'Um 75 af hverjum 100 fengu breytinguna frá foreldri. Tölur eru á bilinu 70 til 85.', b: 'Ro 220', r: ['mf_gen'] },
        { n: 'Ný breyting', x: 'Hjá um 25 af hverjum 100 er breytingin ný og hvorugt foreldrið er með Marfan.', b: 'Ro 220', r: ['mf_gen'] },
        { n: 'Víð ósæð um sextugt', x: 'Um 96 af hverjum 100 eru komin með víða ósæð um sextugt. Þess vegna er fylgst með henni alla ævi.', r: ['mf_gen'] },
      ],
      smatt: 'Oft er talað um 1 af hverjum 5000. Í Danmörku fundust 6,5 af hverjum 100.000 með staðfesta greiningu og helmingur þeirra greindist eftir 19 ára aldur.',
    },
    {
      t: 'Lyfin', h: 'Að hægja á víkkuninni', x: 'Tveir lyfjaflokkar eru notaðir til að hlífa ósæðinni. Hvorugur lagar þræðina sjálfa.', r: ['mf_lyf'], vissa: 'stadfest', sena: 'Lyfin',
      kostir: [
        { n: 'AT₁-blokkar', x: 'Lyf eins og losartan loka viðtaka fyrir angíótensín II. Rótin víkkaði um helmingi hægar en án þeirra.', b: 'RD 301', r: ['mf_lyf'] },
        { n: 'Beta-blokkar', x: 'Þeir hægja á hjartanu og draga úr kraftinum í hverju slagi. Áhrifin á rótina virðast svipuð.', b: 'GG 319', r: ['mf_lyf'], vissa: 'liklegt' },
        { n: 'Bæði saman', x: 'Saman gætu flokkarnir hægt enn meira á víkkuninni. Óvíst er hve miklu munar.', r: ['mf_lyf'], vissa: 'ovist' },
      ],
      smatt: 'Greiningin náði til 1442 manns í sjö rannsóknum. Þær stóðu of stutt til að sýna hvort færri fengju flysjun. Hægri súlan í „Bæði saman“ er ágiskun.',
    },
  ],
  breytt: [
    { n: 'Fíbrillín', adur: 'Vefurinn er bara veikur, eins og slitin teygja.', nu: 'Þræðirnir geyma líka boðefni. Þegar þá vantar fá frumurnar of mikil boð.', vissa: 'liklegt', b: 'Ro 221', r: ['mf_aed'] },
    { n: 'Greining', adur: 'Genið er of stórt til að leita að breytingum í því.', nu: 'Erfðapróf á FBN1 hefur verið hluti af greiningunni frá 2010, með mælingu á ósæð og skoðun á augum.', vissa: 'stadfest', r: ['mf_gen', 'mf_fjoldi'] },
    { n: 'Ævin', adur: 'Fólk með Marfan verður ekki gamalt.', nu: 'Í norskri rannsókn náði helmingur karla 63 ára aldri og helmingur kvenna 73 ára aldri. Ævin er enn styttri en hjá öðrum. Hópurinn var lítill og tölurnar því óvissar.', vissa: 'liklegt', r: ['mf_lif'] },
  ],
  spurn: [
    { q: 'Hvaða prótein er gallað í Marfan?', o: ['Fíbrillín', 'Kollagen', 'Keratín', 'Aktín'], x: 'Genið heitir FBN1 og er á litningi 15.', b: 'Ro 220' },
    { q: 'Hvernig erfist Marfan?', o: ['Ríkjandi, eitt breytt eintak nægir', 'Víkjandi, tvö eintök þarf', 'Aðeins frá móður', 'Með Y-litningi'], x: 'Hjá um fjórðungi er breytingin ný.', b: 'Ro 219, 220' },
    { q: 'Hvað er hættulegast í Marfan?', o: ['Að ósæðin rifni', 'Nærsýni', 'Hár gómur', 'Slök liðbönd'], x: 'Þess vegna er ósæðin mæld reglulega.', b: 'Ro 221' },
    { q: 'Af hverju færist augasteinninn til?', o: ['Þræðirnir sem halda honum gefa sig', 'Augað fyllist af blóði', 'Hornhimnan bólgnar', 'Sjóntaugin styttist'], x: 'Þræðirnir eru úr fíbrillíni.', b: 'Ro 220, 221' },
    { q: 'Hvað gerist í ósæðarflysjun?', o: ['Blóð þrýstist á milli laga í æðaveggnum', 'Blóðtappi lokar æðinni', 'Æðin þrengist af fitu', 'Lokan grær föst'], x: 'Rifan er oftast í innsta laginu, nálægt hjartanu.', b: 'Ro 347, 348' },
    { q: 'Hvað gera örþræðirnir við TGF-beta?', o: ['Halda því föstu', 'Brjóta það niður', 'Smíða það', 'Flytja það í blóðið'], x: 'Án þráðanna losnar of mikið af því.', b: 'Ro 221' },
  ],
}
