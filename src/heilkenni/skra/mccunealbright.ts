import type { Heilkenni } from '../gerd'

export const mccunealbright: Heilkenni = {
  id: 'mccunealbright', n: 'McCune-Albright-heilkenni', lina: 'Bein, húð og hormónar með sama rofann fastan', litur: '#d89a48', leit: 'mccune albright syndrome mas fibrous dysplasia café-au-lait gnas snemmbúinn kynþroski beinbrot fæðingarblettur',
  skref: [
    {
      t: 'Breytingin', h: 'Hún verður eftir getnað', x: 'Ein fruma í fóstrinu fær breytingu í geninu GNAS. Aðeins afkomendur hennar bera breytinguna. Því erfist heilkennið ekki.', b: 'Ro 779', r: ['mas_leid'], vissa: 'stadfest', sena: 'Breytingin',
      kostir: [
        { n: 'Snemma', x: 'Verði breytingin snemma getur hún náð til beina, húðar og hormónakirtla.', b: 'Ro 779, 780' },
        { n: 'Seint', x: 'Verði hún seint nær hún til færri frumna. Þá getur eitt bein verið það eina.', b: 'Ro 779' },
      ],
      hlekkir: [['#/heilkenni/sturgeweber', 'Sturge-Weber, svipuð saga með annað gen']],
    },
    {
      t: 'Rofinn', h: 'Rofi sem festist á', x: 'GNAS geymir uppskrift að hluta af G-próteini. Það kveikir á ensími sem myndar boðefnið cAMP inni í frumunni.', b: 'RD 33; Al 542, 543; Ro 779', vissa: 'stadfest', sena: 'Rofinn',
      lykill: [['#e8d870', 'Boðefni utan frumu'], ['#e0a050', 'cAMP'], ['#6a6488', 'Óvirkt prótein']],
      kostir: [
        { n: 'Flestir', x: 'Hormón sest á viðtakann og kveikir á próteininu. Það slekkur svo á sér.', b: 'RD 33; Al 542, 543' },
        { n: 'Með breytingu', x: 'Próteinið slekkur ekki á sér. Fruman hagar sér eins og hún fái boð allan tímann.', b: 'Ro 779', r: ['mas_leid'] },
      ],
      smatt: 'Lögun próteinanna er einfölduð.',
    },
    {
      t: 'Beinið', h: 'Trefjavefur í stað beins', x: 'Þetta heitir fibrous dysplasia. Frumur sem ættu að verða að þroskuðum beinfrumum festast á leiðinni og mynda trefjavef.', b: 'Ro 779, 780', r: ['mas_leid'], vissa: 'stadfest', sena: 'Beinid',
      lykill: [['#e0d4b8', 'Bein'], ['#c89a90', 'Trefjavefur']],
      kostir: [
        { n: 'Flestir', x: 'Þétt skel er yst og regluleg grind inni í beininu.', b: 'Ro 779, 780' },
        { n: 'Fibrous dysplasia', x: 'Trefjavefur með stuttum, bognum beinbitum fyllir beinið. Það bungar út og skelin þynnist.', b: 'Ro 780' },
      ],
      smatt: 'Þetta getur verið í einu beini eða mörgum. Aðeins um 3% þeirra sem hafa það eru með McCune-Albright.',
    },
    {
      t: 'Bletturinn', h: 'Oft það fyrsta sem sést', x: 'Ljósbrúnir blettir á húð sjást oftast við fæðingu eða stuttu síðar. Þeir kallast café-au-lait á fagmáli.', b: 'Ro 780', r: ['mas_leid', 'mas_yfirlit'], vissa: 'stadfest', sena: 'Bletturinn',
      lykill: [['#7a4a28', 'Melanín'], ['#4a3040', 'Litfruma']],
      kostir: [
        { n: 'Húðin í kring', x: 'Litfrumur mynda melanín þegar þær fá boð um það.', r: ['mas_utan'] },
        { n: 'Blettur', x: 'Of mikið cAMP lætur litfrumurnar mynda meira melanín. Jaðarinn er skörðóttur og bletturinn stoppar oft við miðlínu líkamans.', r: ['mas_utan', 'mas_leid'] },
      ],
      smatt: 'Margir hafa slíka bletti án þess að vera með heilkenni.',
    },
    {
      t: 'Einkennin', h: 'Bein, húð og kirtlar', x: 'Það fer eftir því hvaða frumur bera breytinguna hvað hver og einn finnur. Smelltu á staðina.', b: 'Ro 780', r: ['mas_leid'], vissa: 'stadfest',
      stadir: [
        { id: 'heiladingull', n: 'Heiladingull', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heiladingull'], d: 7, m: 'Vaxtarhormón', med: { h: 'Heiladingull', x: 'Hann getur losað of mikið vaxtarhormón.', b: 'Ro 780', r: ['mas_leid'] } },
        { id: 'andlit', n: 'Höfuðbein', p: [-0.3, 6.4, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Bein stækka', med: { h: 'Höfuðbein', x: 'Bein í andliti og höfuðkúpu geta stækkað. Fylgst er með sjón og heyrn því bein getur þrengt að taugum.', r: ['mas_leid', 'mas_nordur'] } },
        { id: 'skjaldkirtill', n: 'Skjaldkirtill', p: [0.15, 5.45, 0.35], hl: 90, lif: ['skjaldkirtill'], d: 7, m: 'Of virkur', med: { h: 'Skjaldkirtill', x: 'Hann getur myndað of mikið hormón án þess að fá boð frá heiladingli.', b: 'Ro 780', r: ['mas_leid'] } },
        { id: 'nyrnahetta', n: 'Nýrnahettur', p: [-0.5, 1.95, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Kortisól', med: { h: 'Nýrnahettur', x: 'Hjá ungbörnum geta nýrnahetturnar myndað of mikið kortisól. Það er sjaldgæft.', b: 'Ro 780', r: ['mas_leid'] } },
        { id: 'eggjastokkar', n: 'Eggjastokkar', p: [0.1, -0.1, 0.6], hl: 90, lif: ['eggjastokkar'], d: 7, m: 'Snemmbúinn kynþroski', med: { h: 'Eggjastokkar', x: 'Þeir geta myndað estrógen löngu fyrir venjulegan kynþroska.', b: 'Ro 780', r: ['mas_leid'] } },
      ],
      hlekkir: [['#/sjukdomar/graves', 'Graves, önnur ástæða fyrir ofvirkum skjaldkirtli']],
    },
    {
      t: 'Kynþroski', h: 'Hormón án boða', x: 'Venjulega ræður heiladingullinn hvenær kynþroski byrjar. Hér byrjar eggjastokkurinn sjálfur.', b: 'Ro 780', r: ['mas_leid', 'mas_utan'], vissa: 'stadfest', sena: 'Eggjastokkur',
      lykill: [['#e8d870', 'Boð frá heiladingli'], ['#e880a8', 'Estrógen']],
      kostir: [
        { n: 'Flest börn', x: 'Eggjastokkurinn bíður þar til boðin frá heiladingli aukast.', r: ['mas_utan'] },
        { n: 'McCune-Albright', x: 'Blaðra í eggjastokknum myndar estrógen af sjálfu sér. Blæðing og brjóstavöxtur geta þá byrjað hjá ungum börnum.', r: ['mas_leid', 'mas_utan'] },
      ],
      smatt: 'Snemmbúinn kynþroski er algengari hjá stelpum en strákum.',
    },
    {
      t: 'Beinbrot', h: 'Mörg börn brotna', x: 'Í norrænni rannsókn á 16 börnum með fibrous dysplasia í mörgum beinum höfðu 11 brotnað. Átta þeirra 16 voru með McCune-Albright.', r: ['mas_nordur'], vissa: 'liklegt', sena: 'Brotin', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Hópurinn var lítill. Breytingar í beinum eru flestar komnar fram við fimm ára aldur.',
    },
    {
      t: 'Hvað er gert', h: 'Hormónin eru stillt', x: 'Lyf geta hamið hormónin sem of mikið er af. Skurðaðgerð getur styrkt bein eða rétt það. Bisfosfónöt geta linað beinverki hjá sumum.', r: ['mas_leid', 'mas_yfirlit'], vissa: 'liklegt', sena: 'Beinid',
      hlekkir: [['#/lyf/alendronat', 'Alendrónat, bisfosfónat']],
      smatt: 'Ekkert lyf er þekkt sem stöðvar breytingarnar í beinunum.',
    },
    {
      t: 'Fjöldinn', h: 'Mjög sjaldgæft', x: 'Talið er að 1 af hverjum 100.000 til 1.000.000 sé með heilkennið.', r: ['mas_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Illkynja æxli í beinbreytingunum er sjaldgæft, undir 1%.',
    },
  ],
  breytt: [
    { n: 'Skilgreiningin', adur: 'Þrennt þurfti til: breytingar í beinum, blettir á húð og snemmbúinn kynþroski.', nu: 'Nú duga tvö einkenni af lengri lista. Beinin þurfa ekki að vera með.', vissa: 'stadfest', r: ['mas_leid'] },
    { n: 'Blettirnir og beinin', adur: 'Blettirnir voru taldir vera sömu megin og breytingarnar í beinunum.', nu: 'Í hópi 140 manns fundust engin tengsl á milli staðsetningar eða stærðar bletta og beinbreytinga.', vissa: 'liklegt', b: 'Ro 780', r: ['mas_utan'] },
  ],
  spurn: [
    { q: 'Hvers vegna erfist McCune-Albright ekki?', o: ['Breytingin verður eftir getnað', 'Genið er á Y-litningi', 'Það stafar af sýkingu', 'Breytingin hverfur við fæðingu'], x: 'Aðeins hluti frumnanna ber hana.', b: 'Ro 779', r: ['mas_leid'] },
    { q: 'Hvaða boðefni verður of mikið af inni í frumunum?', o: ['cAMP', 'Insúlín', 'Hemóglóbín', 'Kollagen'], x: 'G-próteinið slekkur ekki á sér og cAMP myndast áfram.', b: 'Ro 779; RD 33' },
    { q: 'Hvað kemur í stað beins í fibrous dysplasia?', o: ['Trefjavefur', 'Fita', 'Brjósk eingöngu', 'Loft'], x: 'Beinið verður veikara og getur bungað út.', b: 'Ro 779, 780' },
    { q: 'Hvernig er jaðarinn á blettunum oftast?', o: ['Skörðóttur', 'Alveg hringlaga', 'Upphleyptur og rauður', 'Glær'], x: 'Honum er líkt við vogskorna strönd.', r: ['mas_leid'] },
    { q: 'Hvers vegna getur kynþroski byrjað snemma?', o: ['Eggjastokkurinn myndar estrógen án boða', 'Heiladingullinn hverfur', 'Beinin losa estrógen', 'Húðin fær of mikla sól'], x: 'Frumurnar haga sér eins og boðin hafi borist.', r: ['mas_utan'] },
    { q: 'Hvað ræður mestu um hve víða einkennin eru?', o: ['Hvenær breytingin verður og hvaða frumur bera hana', 'Blóðflokkur', 'Mataræði', 'Fæðingarmánuður'], x: 'Því fyrr sem hún verður, því fleiri vefir geta borið hana.', b: 'Ro 779, 780' },
  ],
}
