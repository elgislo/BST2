import type { Heilkenni } from '../gerd'

export const krabbaliki: Heilkenni = {
  id: 'krabbaliki', n: 'Krabbalíkisheilkenni', lina: 'Æxli sem flæðir af serótóníni', litur: '#e0a040', leit: 'krabbalíki carcinoid syndrome karsínóíð taugainnkirtlaæxli neuroendocrine serótónín roði niðurgangur 5-hiaa oktreótíð telótristat',
  skref: [
    {
      t: 'Æxlið', h: 'Fruman sem losar serótónín', x: 'Í þarmaveggnum eru enterochromaffin-frumur. Þær geyma yfir 90% af öllu serótóníni líkamans.', b: 'RD 217', vissa: 'stadfest', sena: 'Veggurinn',
      lykill: [['#8a5a9a', 'Enterochromaffin-frumur'], ['#e0a040', 'Serótónín']],
      kostir: [
        { n: 'Venjulega', x: 'Þær eru dreifðar um slímhúðina og losa lítið í einu.', b: 'RD 217' },
        { n: 'Með æxli', x: 'Frumurnar fjölga sér og mynda hnút undir slímhúðinni. Slíkt æxli heitir krabbalíki.', b: 'Ro 571', r: ['krb_yfirlit'] },
      ],
      smatt: 'Krabbalíki losar líka önnur efni, svo sem bradýkínín, histamín og prostaglandín.',
    },
    {
      t: 'Lifrin', h: 'Lifrin er sía', x: 'Blóð frá þörmunum fer fyrst um lifrina. Þar er serótónín brotið niður.', b: '378, 396; Ro 572', vissa: 'stadfest', sena: 'Lifrarsian',
      lykill: [['#e0a040', 'Serótónín'], ['#8a8298', 'Óvirkt niðurbrotsefni'], ['#8a5a9a', 'Æxli']],
      kostir: [
        { n: 'Æxli í þarmi', x: 'Lifrin eyðir efnunum áður en þau komast lengra. Oftast finnst ekkert.', b: 'Ro 572' },
        { n: 'Meinvörp í lifur', x: 'Æxlin losa nú beint í blóðið sem fer til hjartans. Þá kemur heilkennið fram. Um fimmtungur fólks með taugainnkirtlaæxli er með það við greiningu.', b: 'Ro 572', r: ['krb_yfirlit', 'krb_tidni', 'krb_utbreitt'] },
      ],
      smatt: 'Bandarísk rannsókn á 9.512 manns fann 19 af hverjum 100. Önnur rannsókn á 128 manns með útbreidd æxli fann 24. Heilkennið er algengast þegar æxlið á upptök í smáþörmum.',
    },
    {
      t: 'Hjartað', h: 'Lokurnar stífna', x: 'Hægri hlið hjartans fær efnin fyrst. Þar sest hvítur örvefur á blöð þríblöðkulokunnar.', b: 'Ro 395', vissa: 'stadfest', sena: 'Lokan',
      kostir: [
        { n: 'Venjulega', x: 'Blöðin opnast og lokast þétt í hverju slagi.', b: '356' },
        { n: 'Með örvef', x: 'Blöðin verða þykk og stíf. Blóð lekur aftur upp í gáttina.', b: 'Ro 395' },
      ],
      smatt: 'Lungun brjóta serótónín niður. Þess vegna sleppur vinstri hliðin oftast.',
    },
    {
      t: 'Trýptófan', h: 'Hráefnið klárast', x: 'Serótónín er búið til úr amínósýrunni trýptófani. Níasín er líka búið til úr henni.', b: '499; RD 217', r: ['krb_yfirlit'], vissa: 'liklegt', sena: 'Tryptofanid',
      lykill: [['#6aa8d0', 'Trýptófan'], ['#e0a040', 'Serótónín'], ['#6ab890', 'Níasín og fleira']],
      kostir: [
        { n: 'Venjulega', x: 'Aðeins um 1% af trýptófaninu fer í serótónín.', r: ['krb_yfirlit'] },
        { n: 'Með æxli', x: 'Allt að 70% geta farið þangað. Þá vantar efni í níasín og pellagra getur komið fram.', r: ['krb_yfirlit'] },
      ],
      smatt: 'Serótónín endar sem 5-HIAA í þvagi. Það er mælt þegar grunur er um heilkennið (Rang og Dale 217).',
    },
    {
      t: 'Einkennin', h: 'Roði, hvæs og niðurgangur', x: 'Smelltu á staðina.', b: 'Ro 395, 571', vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Andlit', p: [-0.3, 6.4, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Skyndilegur roði', med: { h: 'Andlit og bolur', x: 'Roðinn kemur snögglega og stendur oftast í fáeinar mínútur. Áfengi og áreynsla geta hleypt honum af stað.', r: ['krb_yfirlit'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Hvæsandi öndun', med: { h: 'Lungu', x: 'Berkjurnar dragast saman og öndunin hvæsir.', b: 'Ro 395', r: ['krb_yfirlit'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Stífar lokur', med: { h: 'Hjarta', x: 'Lokurnar hægra megin þykkna. Hjartað getur bilað með tímanum.', b: 'RD 224; Ro 395' } },
        { id: 'kvidur', n: 'Kviður', p: [-0.2, 1, 0.6], hl: -90, lif: ['asgorn'], d: 7, m: 'Niðurgangur', med: { h: 'Kviður', x: 'Serótónín hraðar hreyfingum þarmanna. Vatnið nær ekki að sogast upp. Magakrampar fylgja oft.', b: 'Ro 571', r: ['krb_yfirlit'] } },
      ],
      smatt: 'Snögg losun, til dæmis við aðgerð eða svæfingu, getur valdið lífshættulegu blóðþrýstingsfalli. Það heitir carcinoid crisis.',
    },
    {
      t: 'Hlutföllin', h: 'Hve margir fá hvað?', x: 'Tölurnar eru frá 276 manns með heilkennið á þremur sjúkrahúsum.', r: ['krb_276'], vissa: 'stadfest', sena: 'Hlutfollin', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Roði', x: '74 af hverjum 100.', r: ['krb_276'] },
        { n: 'Niðurgangur', x: '69 af hverjum 100.', r: ['krb_276'] },
        { n: 'Hvæsandi öndun', x: '41 af hverjum 100.', r: ['krb_276'] },
        { n: 'Breyttar hjartalokur', x: '37 af hverjum 100. Það sást í ómskoðun.', r: ['krb_276'] },
      ],
      smatt: 'Meðalaldurinn var 57 ár. Helmingur lifði lengur en níu ár eftir greiningu.',
    },
    {
      t: 'Lyfin', h: 'Tvær leiðir að sömu frumu', x: 'Hægt er að hemja losunina eða framleiðsluna.', b: 'RD 225, 432', r: ['krb_telo'], vissa: 'stadfest', sena: 'Lyfin',
      lykill: [['#6aa8d0', 'Trýptófan'], ['#e0a040', 'Serótónín'], ['#d04a4c', 'Lyfið']],
      kostir: [
        { n: 'Án lyfs', x: 'Ensímið tryptophan hydroxylase breytir trýptófani og fruman losar serótónín.', b: 'RD 217' },
        { n: 'Oktreótíð', x: 'Það líkist hormóninu sómatóstatíni og sest á viðtaka þess. Fruman losar minna. Einkennin minnka hjá um 2 af hverjum 3.', b: 'RD 225, 432', r: ['krb_ssa'] },
        { n: 'Telótristat', x: 'Það stíflar ensímið svo minna serótónín verður til. Hægðum fækkaði hjá 44 af 100 en 20 af 100 með lyfleysu.', r: ['krb_telo'] },
      ],
      smatt: 'Telótristat var gefið með lyfi af hinni gerðinni. Mælt var hve margir fengu að minnsta kosti 30% færri hægðir helming tímans.',
    },
    {
      t: 'Fjöldinn', h: 'Sjaldgæft heilkenni', x: 'Í Bandaríkjunum greinast um 3 af hverri milljón á ári. Æxlin sjálf eru um tíu sinnum algengari.', r: ['krb_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Hver punktur á myndinni stendur fyrir þúsund manns.',
    },
  ],
  breytt: [
    { n: 'Nafnið', adur: 'Krabbalíki þýðir „líkt krabbameini“. Æxlin vaxa hægar en venjulegt krabbamein.', nu: 'Þau eru flokkuð sem taugainnkirtlaæxli. Sum dreifa sér, einkum þau sem byrja í smáþörmum.', vissa: 'stadfest', b: 'Ro 571, 572' },
    { n: 'Aðeins með meinvörpum', adur: 'Heilkennið kemur bara fram ef æxlið er komið í lifrina.', nu: 'Þannig er það oftast. Æxli í lunga eða eggjastokki losar þó beint í blóðrásina og getur valdið því án meinvarpa.', vissa: 'stadfest', r: ['krb_yfirlit'] },
    { n: 'Framleiðslan', adur: 'Aðeins var hægt að hemja losun efnanna.', nu: 'Frá 2017 er til lyf sem hemur sjálfa framleiðslu serótóníns.', vissa: 'stadfest', r: ['krb_telo'] },
  ],
  spurn: [
    { q: 'Hvaða efni veldur mestu í heilkenninu?', o: ['Serótónín', 'Insúlín', 'Dópamín', 'Adrenalín'], x: 'Fleiri efni losna líka, svo sem bradýkínín og histamín.', b: 'RD 224; Ro 395' },
    { q: 'Hvers vegna finnst oft ekkert meðan æxlið er aðeins í þarminum?', o: ['Lifrin brýtur efnin niður', 'Æxlið losar engin efni', 'Þarmurinn hefur engar æðar', 'Nýrun geyma efnin'], x: 'Blóð frá þörmum fer fyrst um lifrina.', b: 'Ro 572' },
    { q: 'Hvers vegna skemmast lokur hægra megin í hjartanu frekar en vinstra megin?', o: ['Lungun brjóta efnin niður á leiðinni', 'Vinstri hliðin hefur engar lokur', 'Blóðið fer ekki í vinstri hliðina', 'Hægri hliðin er heitari'], x: 'Blóðið fer úr hægri hlið um lungun áður en það kemur í þá vinstri.', b: 'Ro 395' },
    { q: 'Hvað er mælt í þvagi?', o: ['5-HIAA', 'Glúkósi', 'Bilirúbín', 'Kreatín'], x: 'Það er niðurbrotsefni serótóníns.', b: 'RD 217' },
    { q: 'Hvers vegna getur pellagra fylgt heilkenninu?', o: ['Trýptófan klárast og níasín vantar', 'C-vítamín eyðist', 'Járn tapast', 'Kalk safnast upp'], x: 'Níasín er meðal annars búið til úr trýptófani.', b: '499', r: ['krb_yfirlit'] },
    { q: 'Hvernig verkar oktreótíð?', o: ['Það líkist sómatóstatíni og hemur losun', 'Það eyðir trýptófani', 'Það víkkar æðar', 'Það drepur bakteríur'], x: 'Það sest á viðtaka sómatóstatíns á æxlisfrumunum.', b: 'RD 225, 432' },
  ],
}
