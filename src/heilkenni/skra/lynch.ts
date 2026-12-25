import type { Heilkenni } from '../gerd'

export const lynch: Heilkenni = {
  id: 'lynch', n: 'Lynch-heilkenni', lina: 'Villur í DNA eru ekki leiðréttar', litur: '#d8884a', leit: 'lynch syndrome hnpcc ristilkrabbamein legslímukrabbamein mismatch repair mlh1 msh2 msh6 pms2 arfgengt krabbamein',
  skref: [
    {
      t: 'Villan', h: 'Prófarkalesturinn bilar', x: 'Þegar DNA er afritað slæðast inn villur. Sérstök prótein leita þær uppi og laga þær. Í Lynch-heilkenni er eitt þeirra gallað.', b: 'Ro 196, 596', vissa: 'stadfest', sena: 'Villan',
      lykill: [['#ff5040', 'Villa'], ['#6ac8d0', 'Viðgerðarprótein']],
      kostir: [
        { n: 'Með viðgerð', x: 'Stafur sem passar ekki er klipptur burt og réttur settur í staðinn.', b: 'Ro 596' },
        { n: 'Án viðgerðar', x: 'Villan verður eftir og erfist til dótturfrumna. Þær geta safnast upp allt að þúsund sinnum hraðar.', b: 'Ro 596' },
      ],
      smatt: 'Kerfið heitir mismatch repair.',
    },
    {
      t: 'Höggin tvö', h: 'Eitt gallað eintak frá byrjun', x: 'Allir hafa tvö eintök af viðgerðargeninu. Fólk með Lynch-heilkenni fæðist með annað gallað og hefur því minna upp á að hlaupa.', b: 'Ro 596', vissa: 'stadfest', sena: 'Hoggin',
      lykill: [['#5ab4c8', 'Heilt eintak'], ['#e8553a', 'Gallað eintak']],
      kostir: [
        { n: 'Flestir', x: 'Þótt annað eintakið bili heldur hitt viðgerðinni gangandi.', b: 'Ro 596' },
        { n: 'Lynch', x: 'Bili heila eintakið í einni frumu hættir hún að geta leiðrétt villur.', b: 'Ro 596' },
      ],
    },
    {
      t: 'Sporin', h: 'Smáar endurtekningar segja til', x: 'Víða í DNA eru stuttar endurteknar raðir, microsatellites. Þar verða flestar villur og því breytist lengd raðanna ef viðgerðina vantar.', b: 'Ro 196, 596', r: ['lynch_yfirlit'], vissa: 'stadfest', sena: 'Endurtekningar',
      kostir: [
        { n: 'Með viðgerð', x: 'Raðirnar eru jafn langar í öllum frumum sama manns.', b: 'Ro 196' },
        { n: 'Án viðgerðar', x: 'Sumar lengjast og aðrar styttast. Þetta er mælt í æxlum til að finna fólk með heilkennið.', b: 'Ro 196', r: ['lynch_yfirlit'] },
      ],
    },
    {
      t: 'Líffærin', h: 'Ristill og leg oftast', x: 'Krabbamein kemur fyrr en hjá öðrum. Smelltu á staðina.', b: 'Ro 596', r: ['lynch_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'ristill', n: 'Ristill', p: [-0.6, 1.35, 0.6], hl: -90, lif: ['risristill', 'thverristill', 'fallristill'], d: 7, m: 'Algengast', med: { h: 'Ristill', x: 'Krabbamein í ristli og endaþarmi er algengast. Það er oft hægra megin í ristlinum.', b: 'Ro 596', r: ['lynch_yfirlit'] } },
        { id: 'leg', n: 'Leg', p: [0.1, -0.1, 0.6], hl: 90, lif: ['leg'], d: 7, m: 'Næst algengast', med: { h: 'Leg', x: 'Krabbamein í legslímu er næst algengast. Hættan á krabbameini í eggjastokkum er líka aukin.', r: ['lynch_yfirlit'] } },
        { id: 'magi', n: 'Magi', p: [0.35, 2.55, 0.6], hl: 90, lif: ['magi'], d: 7, m: 'Sjaldnar', med: { h: 'Önnur líffæri', x: 'Magi, smáþarmar, gallvegir, þvagleiðarar, heili og húð geta líka átt í hlut en mun sjaldnar.', b: 'Ro 596', r: ['lynch_yfirlit'] } },
      ],
    },
    {
      t: 'Genin fjögur', h: 'Áhættan fer eftir geninu', x: 'Fjögur gen stýra viðgerðinni. Súlurnar sýna hve margir af hverjum 100 hafa fengið krabbamein af einhverri gerð fyrir 75 ára aldur.', r: ['lynch_yfirlit', 'lynch_ahaetta'], vissa: 'liklegt', sena: 'Genin',
      kostir: [
        { n: 'Konur', x: 'MLH1 81, MSH2 84, MSH6 62 og PMS2 34 af hverjum 100.', r: ['lynch_yfirlit'] },
        { n: 'Karlar', x: 'MLH1 71, MSH2 75, MSH6 42 og PMS2 34 af hverjum 100.', r: ['lynch_yfirlit'] },
      ],
      smatt: 'Yfir 80% voru á lífi tíu árum eftir krabbamein í ristli, legslímu eða eggjastokkum. Í annarri rannsókn var aukin áhætta ekki staðfest fyrir PMS2.',
    },
    {
      t: 'Speglun', h: 'Separ fjarlægðir í tíma', x: 'Krabbamein í ristli byrjar oft sem sepi. Í Lynch-heilkenni gengur það hraðar og því er ristillinn speglaður oftar en hjá öðrum.', r: ['lynch_yfirlit'], vissa: 'stadfest', sena: 'Speglun',
      hlekkir: [['#/sjukdomar/ristilkrabbamein', 'Ristilkrabbamein']],
      smatt: 'Með reglulegri speglun fækkaði krabbameinum í ristli um 63% í einni rannsókn.',
    },
    {
      t: 'Ónæmiskerfið', h: 'Villurnar geta orðið að gagni', x: 'Æxli með mörgum villum bera mörg framandi prótein. Ónæmiskerfið tekur eftir þeim en æxlið heldur því frá sér með hemlinum PD-1.', r: ['lynch_onaemi'], vissa: 'stadfest', sena: 'Onaemid',
      lykill: [['#9a5fb0', 'Krabbameinsfruma'], ['#5a98d8', 'T-fruma'], ['#e85048', 'PD-1'], ['#6ad890', 'Lyf']],
      kostir: [
        { n: 'Án lyfs', x: 'Hemillinn á T-frumunum er á og þær halda sig til hlés.', r: ['lynch_onaemi'] },
        { n: 'Með lyfi', x: 'Mótefni sest á PD-1 og losar hemilinn. Lyfin virka oft vel og lengi á slík æxli en ekki hjá öllum.', r: ['lynch_onaemi'] },
      ],
      hlekkir: [['#/lyf/pembrolizumab', 'Pembrolizumab']],
    },
    {
      t: 'Fjöldinn', h: 'Eitt algengasta arfgenga krabbameinsheilkennið', x: 'Talið er að 1 til 4 af hverjum 1000 séu með heilkennið. Margir vita ekki af því.', r: ['lynch_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Barn erfir breytta genið í helmingi tilfella ef annað foreldrið er með það.',
    },
  ],
  breytt: [
    { n: 'Nafnið', adur: 'Heilkennið var greint út frá fjölskyldusögu og kallað HNPCC.', nu: 'Nú er það skilgreint út frá geninu sem er breytt. Önnur líffæri en ristill eiga líka í hlut.', vissa: 'stadfest', b: 'Ro 596', r: ['lynch_yfirlit'] },
    { n: 'Aspirín', adur: 'Óvíst var hvort lyf gætu fækkað krabbameinum í Lynch-heilkenni.', nu: 'Í rannsókn á 861 manni fengu færri krabbamein í ristil ef þeir höfðu tekið aspirín en lyfleysu. Aspirín getur valdið blæðingum og slíkt er alltaf ákveðið með lækni.', vissa: 'liklegt', b: 'RD 329', r: ['lynch_aspirin'] },
  ],
  spurn: [
    { q: 'Hvað er gallað í Lynch-heilkenni?', o: ['Leiðrétting á villum í DNA', 'Framleiðsla á insúlíni', 'Storknun blóðs', 'Melting á fitu'], x: 'Kerfið heitir mismatch repair.', b: 'Ro 596' },
    { q: 'Hvaða krabbamein er algengast?', o: ['Í ristli', 'Í lungum', 'Í beinum', 'Í lifur'], x: 'Krabbamein í legslímu er næst algengast.', r: ['lynch_yfirlit'] },
    { q: 'Hvenær hættir fruma að geta leiðrétt villur?', o: ['Þegar bæði eintök gensins eru biluð', 'Þegar eitt eintak er bilað', 'Strax við fæðingu', 'Aldrei'], x: 'Annað eintakið er gallað frá byrjun.', b: 'Ro 596' },
    { q: 'Hvað eru microsatellites?', o: ['Stuttar endurteknar raðir í DNA', 'Litlar frumur í blóði', 'Bakteríur í þörmum', 'Prótein í frumuhimnu'], x: 'Lengd þeirra breytist ef viðgerðina vantar.', b: 'Ro 196' },
    { q: 'Hvers vegna er ristillinn speglaður oft?', o: ['Separ breytast hraðar í krabbamein', 'Til að mæla blóðsykur', 'Til að laga genið', 'Til að lengja ristilinn'], x: 'Sepa er hægt að fjarlægja strax.', r: ['lynch_yfirlit'] },
    { q: 'Hvers vegna sér ónæmiskerfið þessi æxli vel?', o: ['Þau bera mörg framandi prótein', 'Þau eru mjög stór', 'Þau eru köld', 'Þau hafa engar æðar'], x: 'Þau verða til vegna villnanna í DNA.', r: ['lynch_onaemi'] },
  ],
}
