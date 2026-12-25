import type { Heilkenni } from '../gerd'

export const bartter: Heilkenni = {
  id: 'bartter', n: 'Bartter og Gitelman', lina: 'Nýrun missa salt og þá fer kalíum líka', litur: '#a88ae0', leit: 'bartter gitelman kalíum magnesíum salt nýru þvagræsilyf krampar',
  skref: [
    {
      t: 'Tveir staðir', h: 'Tvær ferjur, tvö heilkenni', x: 'Nýrað tekur saltið upp í áföngum. Í hvoru heilkenni bilar einn þeirra.', b: 'Gu 331, 332, 408, 409', vissa: 'stadfest', sena: 'Stadirnir',
      lykill: [['#e09a48', 'Natríum'], ['#5aa0d8', 'Vatn']],
      kostir: [
        { n: 'Bartter', x: 'Bilunin er í Henle-lykkjunni. Hún tekur venjulega upp um fjórðung saltsins, svo tapið er mikið.', b: 'Gu 331, 408' },
        { n: 'Gitelman', x: 'Bilunin er í bugapíplu fjær. Þar eru aðeins um 5% tekin upp og einkennin eru oftast vægari.', b: 'Gu 332, 409' },
      ],
      smatt: 'Fjöldi agna er til skýringar en ekki nákvæm hlutföll.',
    },
    {
      t: 'Ferjan', h: 'Saltið kemst ekki inn', x: 'Prótein í frumuhimnunni ferja salt úr pípunni inn í frumuna.', b: 'Gu 331, 332, 408', vissa: 'stadfest', sena: 'Ferjan',
      lykill: [['#e09a48', 'Natríum'], ['#7ab870', 'Klóríð'], ['#a07ae0', 'Kalíum']],
      kostir: [
        { n: 'Heil ferja', x: 'Ferjan í Henle-lykkjunni tekur natríum, kalíum og tvö klóríð í hverri ferð.', b: 'Gu 331, 408' },
        { n: 'Bartter', x: 'Ferjan er biluð eða göng sem hún þarf á að halda. Saltið flýtur fram hjá.', b: 'Gu 408, 409' },
        { n: 'Gitelman', x: 'Hér bilar ferja sem tekur aðeins natríum og klóríð.', b: 'Gu 332, 409' },
      ],
    },
    {
      t: 'Keðjan', h: 'Hvers vegna tapast kalíum?', x: 'Líkaminn reynir að bjarga saltinu aftast í pípunni. Það kostar kalíum.', b: 'Gu 409', vissa: 'stadfest', sena: 'Kalium',
      lykill: [['#e09a48', 'Natríum'], ['#a07ae0', 'Kalíum']],
      kostir: [
        { n: 'Salt eftir', x: 'Meira salt en venjulega kemst alla leið í safnrásina. Líkaminn missir salt og vatn.', b: 'Gu 409' },
        { n: 'Aldósterón', x: 'Nýrun senda út renín og þá hækkar aldósterón. Það lætur safnrásina taka upp meira natríum.', b: 'Gu 337, 409' },
        { n: 'Kalíum út', x: 'Um leið fara kalíum og sýra út í þvagið. Kalíum í blóði lækkar.', b: 'Gu 409' },
      ],
    },
    {
      t: 'Einkenni', h: 'Vöðvar, hjarta og nýru', x: 'Einkennin stafa af því að sölt vantar í blóðið. Þau eru mjög misjöfn.', r: ['git_yfirlit', 'bar_flokkar'], vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Andlit', p: [-0.3, 6.45, 0.55], hl: -90, sv: 'blettur', d: 5, m: 'Dofi og saltþrá', med: { h: 'Dofi og saltþrá', x: 'Sumir með Gitelman finna fyrir doða í andliti og marga langar mikið í salt.', r: ['git_yfirlit'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'QT getur lengst', med: { h: 'Hjartað', x: 'Hjá um helmingi með Gitelman er QT-bilið aðeins lengra á hjartalínuriti.', r: ['git_yfirlit'] } },
        { id: 'nyru', n: 'Nýru', p: [-0.5, 1.95, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Kalk og magnesíum', med: { h: 'Nýrun', x: 'Í Bartter tapast líka kalk í þvagi og það getur sest í nýrun. Í Gitelman er lítið kalk í þvagi en magnesíum í blóði lágt.', r: ['bar_flokkar'] } },
        { id: 'vodvar', n: 'Vöðvar', p: [-1.65, 3, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Krampar og þreyta', med: { h: 'Vöðvarnir', x: 'Vöðvakrampar og þreyta geta fylgt Gitelman.', r: ['git_yfirlit'] } },
      ],
      smatt: 'Bartter getur sést fyrir fæðingu því þá eykst legvatnið. Gitelman kemur oftast í ljós eftir sex ára aldur.',
    },
    {
      t: 'Eins og lyf', h: 'Þvagræsilyf gera það sama', x: 'Til eru lyf sem stífla einmitt þessar tvær ferjur. Áhrifin líkjast heilkennunum.', b: 'RD 389; GG 684, 687', vissa: 'stadfest', sena: 'Lyfin',
      lykill: [['#d04a3c', 'Lyf'], ['#e09a48', 'Natríum'], ['#7ab870', 'Klóríð']],
      kostir: [
        { n: 'Fúrósemíð', x: 'Það stíflar ferjuna í Henle-lykkjunni, þá sömu og getur bilað í Bartter.', b: 'RD 389' },
        { n: 'Tíazíð', x: 'Þau stífla ferjuna í bugapíplu fjær, þá sömu og bilar í Gitelman.', b: 'Gu 332, 409' },
      ],
    },
    {
      t: 'Meðferð', h: 'Að fylla á', x: 'Ferjuna er ekki hægt að laga. Þess í stað er bætt upp það sem tapast.', b: 'Gu 409', r: ['git_yfirlit', 'git_lyf'], vissa: 'liklegt', sena: 'Medferdin',
      kostir: [
        { n: 'Sölt', x: 'Saltríkt fæði og kalíum. Margir með Gitelman þurfa líka magnesíum.', b: 'Gu 409', r: ['git_yfirlit'] },
        { n: 'Lyf', x: 'Amíloríð, eplerenón og indómetasín hækkuðu öll kalíum í rannsókn með 30 manns með Gitelman. Indómetasín fór illa í maga hjá sumum.', r: ['git_lyf'] },
      ],
      smatt: 'Myndin við „Lyf“ sýnir amíloríð, sem stíflar ENaC-göng aftast í pípunni. Hin lyfin virka á annan hátt.',
    },
    {
      t: 'Hve margir', h: 'Misalgengt eftir hópum', x: 'Barn þarf að fá breytt gen frá báðum foreldrum til að fá Gitelman.', r: ['git_yfirlit', 'git_algengi'], vissa: 'liklegt', sena: 'Fjoldinn',
      kostir: [
        { n: 'Oft nefnt', x: 'Um 1 af hverjum 40.000 er með Gitelman. Um 1 af 100 ber breytt gen.', r: ['git_yfirlit'] },
        { n: 'Japan', x: 'Útreikningar út frá genum gáfu um 2 af hverjum 1000. Það er mun meira en í öðrum hópum.', r: ['git_algengi'] },
      ],
      smatt: 'Punktarnir fyrir 1 af 40.000 sýna aðeins lítið brot af fjöldanum.',
    },
  ],
  breytt: [
    { n: 'Meinlaust', adur: 'Gitelman var talið svo vægt að það skipti litlu máli.', nu: 'Í hópi 50 fullorðinna með Gitelman voru lífsgæði minni en hjá öðrum.', vissa: 'liklegt', r: ['git_yfirlit'] },
    { n: 'Margar gerðir', adur: 'Fyrst var talað um tvö heilkenni eftir einkennum.', nu: 'Nú er fimm gerðum af Bartter lýst eftir geninu sem bilar. Þær geta líkst Gitelman.', vissa: 'stadfest', r: ['bar_flokkar'] },
  ],
  spurn: [
    { q: 'Hvar er bilunin í Bartter-heilkenni?', o: ['Í Henle-lykkjunni', 'Í æðahnoðranum', 'Í þvagleiðaranum', 'Í lifrinni'], x: 'Þar er venjulega tekinn upp um fjórðungur saltsins.', b: 'Gu 331, 408' },
    { q: 'Hvar er bilunin í Gitelman-heilkenni?', o: ['Í bugapíplu fjær', 'Í bugapíplu nær', 'Í þvagblöðrunni', 'Í nýrnahettunum'], x: 'Þar bilar ferja fyrir natríum og klóríð.', b: 'Gu 409' },
    { q: 'Hvers vegna lækkar kalíum í blóði?', o: ['Aldósterón hækkar og kalíum fer út í þvagið', 'Kalíum vantar í allan mat', 'Vöðvar brenna kalíum', 'Kalíum breytist í salt'], x: 'Líkaminn er að reyna að bjarga saltinu.', b: 'Gu 409' },
    { q: 'Hvaða lyf stífla sömu ferju og bilar í Gitelman?', o: ['Tíazíð', 'Sýklalyf', 'Statín', 'Insúlín'], x: 'Fúrósemíð stíflar ferjuna í Henle-lykkjunni.', b: 'Gu 332, 409' },
    { q: 'Hvað greinir oft Gitelman frá Bartter?', o: ['Lítið kalk í þvagi og lágt magnesíum í blóði', 'Hár hiti', 'Mikið kalk í þvagi', 'Sykur í þvagi'], x: 'Í Bartter er kalk í þvagi oft mikið.', r: ['bar_flokkar'] },
    { q: 'Hvernig erfist Gitelman?', o: ['Víkjandi, frá báðum foreldrum', 'Aðeins frá föður', 'Með smiti', 'Aðeins á Y-litningi'], x: 'Líkurnar eru 25% hjá hverju barni ef báðir foreldrar bera genið.', r: ['git_yfirlit'] },
  ],
}
