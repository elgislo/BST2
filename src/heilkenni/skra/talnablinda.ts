import type { Heilkenni } from '../gerd'

export const talnablinda: Heilkenni = {
  id: 'talnablinda', n: 'Talnablinda', lina: 'Þegar talan og magnið á bak við hana tengjast illa', litur: '#6fdcc0', leit: 'talnablinda reikningsörðugleikar reikniblinda reikningsröskun dyscalculia dyskalkúlía stærðfræði reikningur tölur talnaskyn stærðfræðiörðugleikar',
  skref: [
    {
      t: 'Hvar', h: 'Tölur eru unnar á mörgum stöðum', x: 'Talnablinda, á fræðimáli reikningsörðugleikar eða dyscalculia, er taugaþroskaröskun. Erfitt er að skilja tölur, muna einföld reikningsdæmi og reikna. Smelltu á stað.', r: ['taln_yfirlit', 'taln_algengi'], vissa: 'stadfest',
      stadir: [
        { id: 'ips', n: 'Intraparietal sulcus', p: [0.32, 7.62, -0.4], hl: 90, sv: 'blettur', d: 7, m: 'Skynjar magn', med: { h: 'Skynjar magn', x: 'Djúp skora í hvirfilblaði, beggja vegna. Hún er virk þegar fjöldi er metinn eða borinn saman.', b: 'Gu 699', r: ['taln_hvirfil', 'taln_dreifing'] } },
        { id: 'ennisblad', n: 'Ennisblað', p: [0.3, 7.3, 0.7], hl: -90, sv: 'blettur', d: 7, m: 'Heldur tölum í huga', med: { h: 'Heldur tölum í huga', x: 'Vinnsluminnið geymir millisvarið á meðan dæmið er klárað.', b: 'Gu 703' } },
        { id: 'dreki', n: 'Dreki', p: [0.36, 6.95, 0.05], hl: 90, sv: 'blettur', d: 7, m: 'Svörin lærast', med: { h: 'Svörin lærast', x: 'Drekinn býr til nýjar minningar. Hann er virkur þegar börn hætta að telja og fara að muna svarið.', b: 'Me 75; Gu 719', r: ['taln_dreki'] } },
      ],
    },
    {
      t: 'Talnaskyn', h: 'Fjöldi sést án þess að telja', x: 'Heilinn metur fjölda á tvo vegu. Tölustafurinn lærist svo ofan á það.', r: ['taln_kerfi'], vissa: 'stadfest', sena: 'Skynjun',
      kostir: [
        { n: 'Fáir hlutir', x: 'Allt að um það bil fjórir hlutir sjást nákvæmlega í einu augnabliki. Það kallast subitizing.', r: ['taln_kerfi', 'taln_dreifing'] },
        { n: 'Margir hlutir', x: 'Stærri fjöldi er áætlaður. Sex mánaða börn greina 8 frá 16 en ekki 8 frá 12.', r: ['taln_ungborn', 'taln_kerfi'] },
        { n: 'Tölustafur', x: 'Táknið 7 þýðir ekkert fyrr en það tengist magninu sjö. Sú tenging lærist.', r: ['taln_hvirfil'] },
      ],
    },
    {
      t: 'Hvor er fleiri?', h: 'Hlutfallið ræður', x: 'Kúlurnar sjást aðeins stutta stund. Eftir því sem hóparnir eru líkari er erfiðara að sjá muninn, hjá öllum.', r: ['taln_kerfi', 'taln_ungborn'], vissa: 'stadfest', sena: 'Fleiri', leikur: 'Fleirileikur',
      smatt: 'Leikurinn sýnir hvað talnaskyn er. Hann segir ekkert um hvort einhver er með talnablindu.',
    },
    {
      t: 'Heilinn', h: 'Skoran í hvirfilblaðinu', x: 'Myndir af heilanum við reikning sýna mun á hópum. Hann er meðaltal og segir ekki til um einstakling.', r: ['taln_myndir'], vissa: 'liklegt', sena: 'Heilinn',
      lykill: [['#6fdcc0', 'Magn'], ['#ffb45a', 'Athygli og vinnsluminni'], ['#c9a8ff', 'Minni']],
      kostir: [
        { n: 'Aðrir', x: 'Intraparietal sulcus vinnur harðar þegar fleiri en fjórir hlutir eru taldir.', r: ['taln_dreifing', 'taln_hvirfil'] },
        { n: 'Með talnablindu', x: 'Frávikin sjást oftast í intraparietal sulcus hægra megin. Svæði fyrir athygli og vinnsluminni eru víða virkari. Rannsóknirnar eru litlar og ber ekki alltaf saman.', r: ['taln_myndir', 'taln_ips'] },
        { n: 'Tölufrumur', vissa: 'stadfest', x: 'Í innri hluta gagnaugablaðs fundust stakar taugafrumur sem svara ákveðnum fjölda og aðrar sem svara tölustaf.', r: ['taln_frumur'] },
      ],
      smatt: 'Birtan sýnir stefnu munarins, ekki mæld gildi.',
    },
    {
      t: 'Talnalínan', h: 'Hvar er 40?', x: 'Flestir sjá tölur fyrir sér á línu. Hún breytist með aldri og kennslu.', r: ['taln_lina'], vissa: 'stadfest', sena: 'Talnalina',
      kostir: [
        { n: 'Í upphafi', x: 'Ung börn setja lágar tölur of dreift og þjappa þeim háu saman.', r: ['taln_lina'] },
        { n: 'Eftir kennslu', x: 'Bilið verður jafnt. Frá 20 til 40 er jafn langt og frá 60 til 80.', r: ['taln_lina'] },
        { n: 'Með talnablindu', x: 'Tölurnar lenda ónákvæmar og línan er lengur þjöppuð, bæði í 1. og 2. bekk.', r: ['taln_lina'] },
      ],
      smatt: 'Staðsetningin á myndinni er til skýringar, ekki mæld gildi.',
    },
    {
      t: 'Telja eða muna', h: 'Svarið fer í minnið', x: 'Fyrst teljum við okkur að svarinu. Með tímanum munum við það. Með talnablindu er oft talið lengur.', r: ['taln_dreki', 'taln_yfirlit'], vissa: 'stadfest', sena: 'TeljaMuna',
      kostir: [
        { n: 'Telja', x: 'Hvert skref tekur tíma og pláss í vinnsluminni. Ennisblað og hvirfilblað vinna mikið.', b: 'Gu 703', r: ['taln_dreki'] },
        { n: 'Muna', x: 'Svarið kemur í einu lagi. Drekinn er virkari og ennisblað og hvirfilblað fá hvíld.', r: ['taln_dreki'] },
      ],
      smatt: 'Rannsóknin á heilanum fylgdi 7 til 9 ára börnum almennt, ekki börnum með talnablindu.',
    },
    {
      t: 'Hve margir', h: 'Eitt barn í hverjum bekk', x: 'Talnablinda er álíka algeng og lesröskun, liggur í ættum og hverfur sjaldan alveg.', r: ['taln_algengi', 'taln_aett', 'taln_framhald'], vissa: 'stadfest', sena: 'Hopur',
      kostir: [
        { n: 'Algengi', x: '5,7% af 2.421 grunnskólabarni voru með hana, um 1 af hverjum 18. Um helmingur þeirra átti líka erfitt með mál eða samskipti.', r: ['taln_algengi'] },
        { n: 'Systkini', x: 'Í lítilli rannsókn voru 53% systkina líka með talnablindu, næstum tífalt fleiri en búast mátti við. Rannsókn á tvíburum bendir líka til erfða.', r: ['taln_aett', 'taln_tviburar'] },
        { n: 'Sex árum síðar', x: '40% uppfylltu enn viðmiðin 17 ára. 95% voru þó enn í neðsta fjórðungi í reikningi.', r: ['taln_framhald'] },
      ],
      hlekkir: [['#/heilkenni/lesroskun', 'Lesröskun'], ['#/heilkenni/adhd', 'ADHD']],
    },
    {
      t: 'Stuðningur', h: 'Kennsla breytir miklu', x: 'Markviss kennsla bætir reikning hjá börnum sem eiga erfitt með stærðfræði.', r: ['taln_kennsla'], vissa: 'stadfest', sena: 'Studningur',
      kostir: [
        { n: 'Grunnurinn', x: 'Bein kennsla í grunnatriðum, einn nemandi í einu, skilaði árangri í safngreiningu á 35 rannsóknum. Árangurinn var þó mjög misjafn milli rannsókna.', r: ['taln_kennsla'] },
        { n: 'Í heilanum', vissa: 'liklegt', x: 'Eftir 8 vikur af einkakennslu varð virknin í heila barnanna lík því sem sást hjá öðrum.', r: ['taln_thjalfun'] },
        { n: 'Spil á línu', vissa: 'liklegt', x: 'Borðspil þar sem reitirnir eru talnalína bæta reikning svolítið hjá ungum börnum almennt.', r: ['taln_spil'] },
      ],
      smatt: 'Myndirnar eru til skýringar.',
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'Talnablinda er bilun í talnaskyninu og engu öðru.', nu: 'Óvíst. Sumar rannsóknir finna veikara talnaskyn. Aðrar finna að börnin bera saman hópa jafn vel og önnur en eiga erfitt með tölustafina. Vinnsluminni skiptir líka máli.', vissa: 'ovist', r: ['taln_takn', 'taln_mengi', 'taln_yfirlit'] },
    { n: 'Æfa talnaskyn', adur: 'Ef fólk æfir sig í að áætla fjölda verður það betra í reikningi.', nu: 'Safngreining á 11 rannsóknum fann ekki áreiðanleg áhrif á reikning með tölustöfum.', vissa: 'liklegt', r: ['taln_skyn'] },
    { n: 'Kvíði', adur: 'Talnablinda er í raun kvíði fyrir stærðfræði.', nu: 'Þetta er tvennt ólíkt. 78% barna með talnablindu voru ekki með mikinn stærðfræðikvíða. Hann var þó tvöfalt algengari hjá þeim en hjá börnum sem gekk vel.', vissa: 'liklegt', r: ['taln_kvidi'] },
    { n: 'Kynin', adur: 'Stelpur eru oftar með talnablindu.', nu: 'Það fer eftir því hvernig er mælt. Tvær stórar rannsóknir fundu engan mun þegar sama viðmið gilti um alla, en þýsk rannsókn fann fleiri stelpur.', vissa: 'liklegt', r: ['taln_algengi', 'taln_kyn', 'taln_kyn2'] },
    { n: 'Fingurnir', adur: 'Börn eiga ekki að telja á fingrunum.', nu: 'Fræðimenn eru ekki sammála. Rannsóknir á heila og hugsun benda til þess að fingurnir styðji talnaskilning í byrjun.', vissa: 'ovist', r: ['taln_fingur'] },
  ],
  spurn: [
    { q: 'Hvaða svæði í heilanum tengist mest skynjun á magni?', o: ['Intraparietal sulcus í hvirfilblaði', 'Visual word form area í gagnaugablaði', 'Broca-svæði í ennisblaði', 'Hreyfibörkur'], x: 'Skoran er í hvirfilblaði beggja vegna og er virk þegar fjöldi er metinn.', r: ['taln_hvirfil'] },
    { q: 'Hvað er subitizing?', o: ['Að sjá strax nákvæman fjölda fárra hluta', 'Að telja hægt á fingrunum', 'Að giska á fjölda í stórum hópi', 'Að raða tölum á línu'], x: 'Það virkar upp í um það bil fjóra hluti. Stærri hópar eru áætlaðir.', r: ['taln_dreifing', 'taln_kerfi'] },
    { q: 'Hvorn muninn greina sex mánaða börn?', o: ['8 og 16', '8 og 12', '8 og 9', 'Engan'], x: 'Hlutfallið ræður. Tvöfaldur munur dugar en ekki einn og hálfur.', r: ['taln_ungborn'] },
    { q: 'Hvað gerist þegar barn hættir að telja og fer að muna svarið?', o: ['Drekinn verður virkari og ennisblað vinnur minna', 'Ennisblað vinnur meira og drekinn minna', 'Litli heili tekur við öllum reikningi', 'Sjónbörkur hættir að vinna'], x: 'Drekinn hjálpar til við að festa svarið í minni.', r: ['taln_dreki'] },
    { q: 'Hvernig er talnalína ungra barna fyrst?', o: ['Lágar tölur dreifðar og háar þjappaðar saman', 'Jafnt bil milli allra talna', 'Háar tölur dreifðar og lágar þjappaðar saman', 'Allar tölur á sama stað'], x: 'Bilið jafnast út með kennslu.', r: ['taln_lina'] },
    { q: 'Hvað er rétt um talnablindu og stærðfræðikvíða?', o: ['Flest börn með talnablindu eru ekki með mikinn stærðfræðikvíða', 'Allir með talnablindu eru með mikinn stærðfræðikvíða', 'Þetta er sami hluturinn', 'Kvíði finnst aðeins hjá þeim sem reikna vel'], x: '78% voru ekki með mikinn kvíða, þótt hann væri algengari en hjá öðrum.', r: ['taln_kvidi'] },
  ],
}
