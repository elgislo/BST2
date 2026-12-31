import type { Heilkenni } from '../gerd'

export const lifraumeni: Heilkenni = {
  id: 'lifraumeni', n: 'Li-Fraumeni heilkenni', lina: 'Vörðurinn sem stöðvar skemmdar frumur er veikur', litur: '#5ab4c8', leit: 'li fraumeni lfs p53 tp53 krabbamein arfgengt æxlisbæligen sarkmein fílar geislar segulómun',
  skref: [
    {
      t: 'Vörðurinn', h: 'p53 passar upp á erfðaefnið', x: 'Þegar DNA skemmist virkjast próteinið p53. Það stöðvar frumuskiptinguna og ákveður hvað gerist næst.', b: 'Ro 186–187; Al 615–616', r: ['lfs_tidni'], vissa: 'stadfest', sena: 'Vordurinn',
      lykill: [['#5ab4c8', 'p53'], ['#e8553a', 'Skemmd í DNA'], ['#9a5fb0', 'Æxlisfrumur']],
      kostir: [
        { n: 'Viðgerð', x: 'p53 kveikir á próteininu p21 sem stöðvar skiptinguna. Þá fæst tími til að laga skemmdina.', b: 'Ro 186–187; Al 616' },
        { n: 'Frumudauði', x: 'Ef ekki er hægt að laga skemmdina lætur p53 frumuna deyja eða hætta að skipta sér.', b: 'Ro 186–187' },
        { n: 'Án p53', x: 'Enginn stöðvar frumuna. Hún skiptir sér með skemmdina og getur orðið að æxli.', b: 'Ro 187' },
      ],
      smatt: 'Genið heitir TP53. Galli í því fannst í 41 af hverjum 100 krabbameinum hjá um 10.000 manns með langt gengið mein.',
    },
    {
      t: 'Genið', h: 'Eitt högg í viðbót', x: 'Hver fruma er með tvö eintök af TP53. Oftast þurfa bæði að bila til að vörðurinn hverfi.', b: 'Ro 187', r: ['lfs_leid'], vissa: 'stadfest', sena: 'Eintokin',
      lykill: [['#5ab4c8', 'Heilt eintak'], ['#e8553a', 'Gallað eintak'], ['#9a5fb0', 'Æxlisfruma']],
      kostir: [
        { n: 'Hjá flestum', x: 'Bæði eintökin eru heil við fæðingu. Þótt annað bili er hitt eftir.', b: 'Ro 187' },
        { n: 'Í Li-Fraumeni', x: 'Annað eintakið er gallað í öllum frumum frá upphafi. Eitt högg í viðbót nægir.', b: 'Ro 187' },
      ],
      smatt: 'Breytingin erfist ríkjandi. Hjá 7 til 20 af hverjum 100 er hún ný og hvorugt foreldrið með hana. Sumar breytingar trufla líka heila eintakið og þeim fylgir meiri áhætta.',
    },
    {
      t: 'Líkaminn', h: 'Æxli á mörgum stöðum', x: 'Smelltu á staðina. Þetta eru æxlin sem einkenna Li-Fraumeni.', b: 'Ro 187', r: ['lfs_ahaetta', 'lfs_leid'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.2, 7.1, 0.5], hl: 90, sv: 'blettur', d: 7, m: 'Heilaæxli', med: { h: 'Heili', x: 'Í bandarískri rannsókn höfðu 6 af hverjum 100 konum og 19 af hverjum 100 körlum fengið heilaæxli fyrir sjötugt.', r: ['lfs_ahaetta'] } },
        { id: 'brjost', n: 'Brjóst', p: [-0.6, 3.9, 0.75], hl: -90, sv: 'blettur', d: 7, m: 'Algengast hjá konum', med: { h: 'Brjóst', x: 'Um 54 af hverjum 100 konum í rannsókninni fengu brjóstakrabbamein fyrir sjötugt, oft ungar. Áhætta karla er ekki þekkt sem aukin.', r: ['lfs_ahaetta', 'lfs_leid'] } },
        { id: 'nyrnahetta', n: 'Nýrnahettur', p: [0.5, 2.4, 0.1], hl: 90, sv: 'blettur', d: 7, m: 'Hjá börnum', med: { h: 'Nýrnahettur', x: 'Krabbamein í nýrnahettuberki er sjaldgæft hjá börnum. Þegar það finnst er oft leitað að breytingu í TP53.', b: 'Ro 187', r: ['lfs_leid'] } },
        { id: 'mjukvefur', n: 'Vöðvar og bandvefur', p: [-0.85, -1.9, 0.4], hl: -90, sv: 'blettur', d: 7, m: 'Sarkmein', med: { h: 'Vöðvar og bandvefur', x: 'Sarkmein eru krabbamein í stoðvef. Um 15 af hverjum 100 konum og 22 af hverjum 100 körlum fengu þau í mjúkvefi fyrir sjötugt.', b: 'Ro 187', r: ['lfs_ahaetta'] } },
        { id: 'bein', n: 'Bein', p: [0.75, -3.6, 0.35], hl: 90, sv: 'blettur', d: 7, m: 'Beinsarkmein', med: { h: 'Bein', x: 'Beinsarkmein kom fram hjá 5 af hverjum 100 konum og 11 af hverjum 100 körlum í sömu rannsókn.', r: ['lfs_ahaetta'] } },
      ],
      smatt: 'Hvítblæði getur líka fylgt.',
    },
    {
      t: 'Aldurinn', h: 'Krabbamein kemur oft snemma', x: 'Fylgst var með 286 manns með breytingu í TP53. Næstum allir höfðu fengið krabbamein um sjötugt.', r: ['lfs_ahaetta'], vissa: 'liklegt', sena: 'Aldurinn',
      lykill: [['#e0a040', 'Konur'], ['#5a9ad0', 'Karlar']],
      kostir: [
        { n: 'Konur', x: 'Helmingur hafði fengið krabbamein 31 árs.', r: ['lfs_ahaetta'] },
        { n: 'Karlar', x: 'Helmingur hafði fengið krabbamein 46 ára.', r: ['lfs_ahaetta'] },
      ],
      smatt: 'Ferlarnir eru dregnir á milli þessara punkta til skýringar. Fjölskyldurnar voru valdar vegna margra krabbameina og því er raunveruleg áhætta líklega minni hjá mörgum sem bera breytinguna.',
    },
    {
      t: 'Geislar', h: 'Meðferð getur kveikt nýtt æxli', x: 'Meira en 40 af hverjum 100 fá annað krabbamein seinna. Það kemur oft þar sem geislað var.', r: ['lfs_leid'], vissa: 'stadfest', sena: 'Geislarnir',
      lykill: [['#ffd890', 'Geislar'], ['#e8553a', 'Skemmdar frumur'], ['#9a5fb0', 'Fyrsta æxlið'], ['#b0508a', 'Ný æxli']],
      kostir: [
        { n: 'Með virkt p53', x: 'Geislar skemma DNA í æxlinu og líka í kring. p53 sér til þess að skemmdar frumur lagist eða deyi.', b: 'Ro 186–187' },
        { n: 'Í Li-Fraumeni', x: 'Sumar skemmdar frumur lifa af og halda áfram að skipta sér. Þess vegna er skurðaðgerð oft valin fram yfir geisla ef hægt er.', r: ['lfs_leid'] },
      ],
      smatt: 'Myndin sýnir hugmyndina en ekki raunverulegan fjölda. Sama gildir um sum krabbameinslyf sem skemma DNA. Læknateymi metur hvert tilvik fyrir sig.',
    },
    {
      t: 'Eftirlit', h: 'Leitað áður en einkenni koma', x: 'Þeir sem bera breytinguna fara reglulega í myndatöku. Segulómun notar enga geisla.', r: ['lfs_leid'], vissa: 'liklegt', sena: 'Eftirlitid',
      kostir: [
        { n: 'Allur líkaminn', x: 'Evrópskar leiðbeiningar nefna árlega segulómun af líkama og heila. Um 7 af hverjum 100 greindust með nýtt æxli í fyrstu myndatöku.', r: ['lfs_leid'] },
        { n: 'Brjóst', x: 'Konum er boðin árleg segulómun af brjóstum frá tvítugu.', r: ['lfs_leid'] },
        { n: 'Kviður', x: 'Börn fara í ómskoðun á kvið nokkrum sinnum á ári, meðal annars til að skoða nýrnahetturnar.', r: ['lfs_leid'] },
      ],
      smatt: 'Myndin sýnir segulómtæki í öllum þremur. Myndataka getur líka sýnt eitthvað sem reynist meinlaust.',
    },
    {
      t: 'Fílarnir', h: 'Fílar eiga mörg eintök', x: 'Fílar fá sjaldan krabbamein þótt þeir séu stórir. Þeir eru með að minnsta kosti 20 eintök af TP53 en fólk með eitt frá hvoru foreldri.', r: ['lfs_fill'], vissa: 'liklegt', sena: 'Filarnir',
      kostir: [
        { n: 'Li-Fraumeni', x: 'Tæplega 3 af hverjum 100 hvítum blóðkornum eyddu sér eftir geislun.', r: ['lfs_fill'] },
        { n: 'Flestir', x: 'Um 7 af hverjum 100 eyddu sér.', r: ['lfs_fill'] },
        { n: 'Fílar', x: 'Um 15 af hverjum 100 eyddu sér. Skemmdar frumur verða þá síður að æxli.', r: ['lfs_fill'] },
      ],
      smatt: 'Tilraun á eitilfrumum í skál. Hún sannar ekki ein og sér að genin verndi fíla. Súlurnar eru stækkaðar svo munurinn sjáist.',
    },
    {
      t: 'Hve margir', h: 'Algengara en talið var', x: 'Áætlað er að um einn af hverjum 4500 beri breytingu í TP53 sem getur valdið krabbameini.', r: ['lfs_leid'], vissa: 'ovist', sena: 'Fjoldinn',
      smatt: 'Myndin sýnir aðeins þúsund punkta. Í raun þyrfti rúmlega fjórar slíkar fyrir einn. Margir sem bera breytingu eiga ekki fjölskyldusögu um krabbamein.',
    },
  ],
  breytt: [
    { n: 'Frá fjölskyldum til gens', adur: 'Li og Fraumeni lýstu árið 1969 fjölskyldum þar sem mörg ólík krabbamein komu snemma.', nu: 'Árið 1990 fannst að breyting í TP53 lá að baki.', vissa: 'stadfest', r: ['lfs_leid'] },
    { n: 'Hver er með heilkennið?', adur: 'Miðað var við stranga fjölskyldusögu.', nu: 'Genapróf finna breytinguna líka hjá fólki án slíkrar sögu. Sérfræðingar tala nú um arfgeng krabbamein tengd TP53.', vissa: 'stadfest', r: ['lfs_leid'] },
    { n: 'Geislameðferð', adur: 'Meðferð var valin án þess að vita um genið.', nu: 'Mælt er með genaprófi áður en meðferð hefst ef grunur er um breytingu, því svarið getur breytt valinu.', vissa: 'stadfest', r: ['lfs_leid'] },
  ],
  spurn: [
    { q: 'Hvaða gen er breytt í Li-Fraumeni?', o: ['TP53', 'BRCA1', 'STK11', 'RET'], x: 'Það geymir uppskriftina að p53.', b: 'Ro 187' },
    { q: 'Hvað gerir p53 fyrst þegar DNA skemmist?', o: ['Stöðvar frumuskiptinguna', 'Flýtir frumuskiptingu', 'Eyðir öllum litningum', 'Losar hormón'], x: 'Þá fæst tími til viðgerðar.', b: 'Ro 186–187; Al 616' },
    { q: 'Hvaða prótein kveikir p53 á til að stöðva skiptinguna?', o: ['p21', 'Insúlín', 'Kollagen', 'HER2'], x: 'p21 hamlar próteinunum sem reka frumuhringinn áfram.', b: 'Al 616' },
    { q: 'Hvers vegna er áhættan svona mikil?', o: ['Annað eintakið er gallað í öllum frumum frá fæðingu', 'Ónæmiskerfið vantar', 'Frumurnar skipta sér aldrei', 'Of mikið er af p53'], x: 'Aðeins eitt högg í viðbót þarf.', b: 'Ro 187' },
    { q: 'Hvers vegna er reynt að forðast geislameðferð?', o: ['Ný æxli geta vaxið þar sem geislað var', 'Geislar virka aldrei á æxli', 'Geislar lækna genið', 'Geislar valda ofnæmi'], x: 'Skemmdar frumur stöðvast síður án p53.', r: ['lfs_leid'] },
    { q: 'Hvað er sérstakt við fíla?', o: ['Þeir eru með mörg eintök af TP53', 'Þeir hafa ekkert p53', 'Frumur þeirra skipta sér ekki', 'Þeir fá oftast krabbamein ungir'], x: 'Eintökin eru að minnsta kosti 20.', r: ['lfs_fill'] },
  ],
}
