import type { Heilkenni } from '../gerd'

export const stevensjohnson: Heilkenni = {
  id: 'stevensjohnson', n: 'Stevens-Johnson heilkenni', lina: 'Ónæmiskerfið losar húðina af eftir lyf', litur: '#e88a78', leit: 'stevens johnson sjs ten toxic epidermal necrolysis lyell lyfjaútbrot húð blöðrur hla-b karbamazepín allópúrínól lamótrigín granúlýsín',
  skref: [
    {
      t: 'Húðin', h: 'Yfirhúðin losnar af', x: 'Yfirhúðin er ysta lag húðarinnar og situr föst á leðurhúðinni. Hér deyja frumur hennar og hún losnar eins og eftir bruna.', b: 'Gr 24; Go 275; Ro 854', vissa: 'stadfest', sena: 'Hudin',
      lykill: [['#d8a088', 'Húðfrumur'], ['#7a8ae0', 'T-frumur'], ['#e8b84a', 'Lyf']],
      kostir: [
        { n: 'Heil húð', x: 'Yfirhúðin heldur sýklum úti og vökva inni.', b: 'Al 706' },
        { n: 'Frumur deyja', x: 'T-frumur koma upp úr leðurhúðinni. Húðfrumurnar deyja í stórum flekkjum.', b: 'Go 275', r: ['sjs_yfirlit'] },
        { n: 'Blaðra', x: 'Vökvi safnast undir dauðu yfirhúðina og lyftir henni af. Undir er opið sár.', b: 'Go 275', r: ['sjs_yfirlit'] },
      ],
      smatt: 'Þetta er bráðatilfelli. Útbrot með hita, sárum í munni eða augum eða blöðrum eftir nýtt lyf þarf að láta skoða strax. Neyðarnúmerið er 112.',
    },
    {
      t: 'Árásin', h: 'T-frumur ráðast á húðina', x: 'T-drápsfrumur eiga að drepa sýktar frumur. Hér fær lyf þær til að ráðast á heilar húðfrumur.', b: 'Go 275, 276', r: ['sjs_yfirlit'], vissa: 'stadfest', sena: 'Arasin',
      lykill: [['#7a8ae0', 'T-drápsfruma'], ['#e8b84a', 'Lyf á MHC I'], ['#f07858', 'Granúlýsín og perforín']],
      kostir: [
        { n: 'Lyfið þekkist', x: 'Lyfið situr við MHC I-sameind á húðfrumunni. T-fruman bregst við því eins og veiru.', b: 'Go 276', r: ['sjs_yfirlit'], vissa: 'liklegt' },
        { n: 'Efnin losna', x: 'T-fruman losar granúlýsín, perforín og fleiri efni sem gera göt á húðfrumuna. Granúlýsín virðist vega þyngst.', b: 'Go 276', r: ['sjs_yfirlit'] },
        { n: 'Fruman deyr', x: 'Hún eyðir sjálfri sér með stýrðum frumudauða. Granúlýsín berst líka lengra og drepur frumur án snertingar.', b: 'Go 275, 276', r: ['sjs_yfirlit'] },
      ],
    },
    {
      t: 'Umfang', h: 'Sama ástand, misstórt sár', x: 'Heitið fer eftir því hve stór hluti húðarinnar losnar. Alvarlegri gerðin heitir toxic epidermal necrolysis á ensku, stytt TEN.', b: 'Go 275', vissa: 'stadfest', sena: 'Umfangid',
      kostir: [
        { n: 'SJS', x: 'Minna en 10% húðarinnar losnar. Um 5 af hverjum 100 dóu í bandarískri rannsókn en 17 í ítalskri.', b: 'Go 275', r: ['sjs_usa', 'sjs_italia'] },
        { n: 'Á milli', x: 'Þegar 10 til 30% losna er talað um blöndu af SJS og TEN.', b: 'Go 275' },
        { n: 'TEN', x: 'Meira en 30% losna. Um 15 af hverjum 100 dóu í bandarískri rannsókn. Í ítalskri voru það 29 af 100 en hún náði aðeins til 17 manns með TEN.', b: 'Go 275', r: ['sjs_usa', 'sjs_italia'] },
      ],
      smatt: 'Rauðu flekkirnir þekja 8%, 20% og 45% líkansins. Lögun þeirra er teiknuð til skýringar.',
    },
    {
      t: 'Dagarnir', h: 'Byrjar eins og flensa', x: 'Færðu sleðann og fylgdu því sem gerist frá fyrsta degi á nýju lyfi.', b: 'Go 275', r: ['sjs_yfirlit'], vissa: 'stadfest', sena: 'Dagarnir', sledi: 'Tími',
      kostir: [
        { n: 'Lyfið byrjar', x: 'Fyrst finnst ekkert. Oftast líða 1 til 3 vikur en stundum allt að tveir mánuðir.', b: 'Go 275', r: ['sjs_yfirlit'] },
        { n: 'Hiti', x: 'Hiti, höfuðverkur og beinverkir koma fyrst. Þetta líkist flensu.', b: 'Go 275' },
        { n: '1 til 3 dögum síðar', x: 'Sár koma í augu, munn og kynfæri. Dökkrauðir og aumir blettir birtast í andliti og á bol.', b: 'Go 275', r: ['sjs_yfirlit'] },
        { n: '3 til 5 dögum síðar', x: 'Blettirnir verða að blöðrum og húðin losnar við létta snertingu.', b: 'Go 275' },
      ],
    },
    {
      t: 'Hvar', h: 'Slímhúðir líka', x: 'Um 9 af hverjum 10 fá sár á slímhúðir. Smelltu á staðina.', b: 'Go 275', r: ['sjs_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Sár og ör', med: { h: 'Augu', x: 'Bólga og sár í augum geta skilið eftir ör og blindu. Augnlæknir kemur því að strax í byrjun.', b: 'Go 276', r: ['sjs_yfirlit'] } },
        { id: 'munnur', n: 'Munnur', p: [-0.2, 6.35, 0.65], hl: -90, sv: 'blettur', d: 7, m: 'Sár og skorpur', med: { h: 'Munnur', x: 'Sár í munni og skorpur á vörum gera erfitt að borða og drekka.', r: ['sjs_yfirlit'] } },
        { id: 'ondun', n: 'Öndunarvegur', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Slímhúðin getur losnað', med: { h: 'Öndunarvegur', x: 'Slímhúð í barka og berkjum getur skemmst. Þá verður erfitt að anda.', r: ['sjs_yfirlit'] } },
        { id: 'bolur', n: 'Húðin', p: [0.45, 2.6, 0.8], hl: 90, sv: 'blettur', d: 7, m: 'Opið sár', med: { h: 'Húðin', x: 'Opin húð hleypir bakteríum inn. Sýklasótt er ein mesta hættan.', b: 'Go 276' } },
        { id: 'kyn', n: 'Kynfæri', p: [-0.15, -1, 0.7], hl: -90, sv: 'blettur', d: 7, m: 'Sár á slímhúð', med: { h: 'Kynfæri', x: 'Rúmlega 6 af hverjum 10 fengu sár þar í einni rannsókn.', r: ['sjs_yfirlit'] } },
      ],
    },
    {
      t: 'Genin', h: 'Af hverju sumir en ekki aðrir?', x: 'HLA-sameindir sýna ónæmiskerfinu hvað er inni í frumum. Þær eru ólíkar milli fólks og sumar gerðir taka við ákveðnum lyfjum.', b: 'GG 448', r: ['sjs_yfirlit', 'sjs_cpic'], vissa: 'stadfest', sena: 'Grop',
      lykill: [['#5aa898', 'HLA-sameind'], ['#c89ab0', 'Peptíð úr frumunni'], ['#e8b84a', 'Lyf']],
      kostir: [
        { n: 'Passar ekki', x: 'Langflestir taka lyfin án þess að þetta gerist.', b: 'Go 275' },
        { n: 'Passar í grópina', x: 'Fólk með HLA-B*15:02 er í miklu meiri hættu af karbamazepíni. HLA-B*58:01 tengist allópúrínóli á sama hátt.', b: 'GG 448', r: ['sjs_cpic', 'sjs_yfirlit'] },
      ],
      smatt: 'HLA-B*15:02 er algengast hjá fólki frá Suðaustur-Asíu. Blóðprufa sýnir gerðina áður en lyfið er gefið. Fleiri lyf tengjast SJS, svo sem súlfalyf, lamótrigín, fenýtóín og sum bólgueyðandi lyf.',
      hlekkir: [['#/lyf/lamotrigin', 'Lamótrigín'], ['#/lyf/allopurinol', 'Allópúrínól']],
    },
    {
      t: 'Meðferðin', h: 'Lyfinu er hætt strax', x: 'Fólk er lagt inn á brunadeild eða gjörgæslu. Húðin er þá meðhöndluð eins og stórt brunasár.', b: 'Go 276', vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Hætta lyfinu', x: 'Því fyrr sem lyfið hverfur úr blóðinu, því betri eru horfurnar.', b: 'Go 276' },
        { n: 'Hlífa sárinu', x: 'Hreinar umbúðir halda sýklum úti meðan líkaminn fær vökva og næringu.', b: 'Go 276', r: ['sjs_yfirlit'] },
        { n: 'Gróið', x: 'Ný yfirhúð vex yfir sárið frá frumum sem lifðu.', b: 'Al 706', vissa: 'liklegt' },
      ],
      smatt: 'Óvíst er hvort lyf sem dempa ónæmiskerfið hjálpi. Rannsóknir eru fáar og litlar.',
    },
    {
      t: 'Fjöldinn', h: 'Mjög sjaldgæft', x: 'SJS og TEN greinast samtals hjá 2 til 3 af hverri milljón manna á ári. Hættan er miklu meiri hjá fólki með HIV.', b: 'Go 275', r: ['sjs_yfirlit'], vissa: 'stadfest', sena: 'Fjoldinn',
      smatt: 'Á myndinni eru 1000 punktar. Einn lýsir þótt hlutfallið sé enn lægra. Tíðnin er ólík milli landa.',
    },
  ],
  breytt: [
    { n: 'Erythema multiforme', adur: 'Þetta er væg útgáfa af Stevens-Johnson heilkenni.', nu: 'Nú er það talið annað ástand. Það fylgir oftast sýkingu, til dæmis herpes, en SJS fylgir oftast lyfi.', vissa: 'liklegt', b: 'Ro 854', r: ['sjs_yfirlit'] },
    { n: 'Óútreiknanlegt', adur: 'Enginn getur vitað fyrir fram hver fær þetta.', nu: 'Árið 2004 fundust tengsl við HLA-B*15:02. Nú má finna hluta þeirra sem eru í hættu með blóðprufu áður en lyf er gefið.', vissa: 'stadfest', r: ['sjs_cpic', 'sjs_yfirlit'] },
    { n: 'Aðeins lyf', adur: 'Lyf eru alltaf orsökin.', nu: 'Lyf valda langflestum tilfellum, en sýkingar eins og Mycoplasma geta líka gert það. Stundum finnst engin orsök.', vissa: 'stadfest', b: 'Go 275', r: ['sjs_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvað greinir SJS frá TEN?', o: ['Hve stór hluti húðarinnar losnar', 'Hvort hiti fylgir', 'Hvaða lyf olli því', 'Aldur fólks'], x: 'Undir 10% er SJS og yfir 30% er TEN.', b: 'Go 275' },
    { q: 'Hvaða frumur drepa húðfrumurnar?', o: ['T-drápsfrumur', 'Rauð blóðkorn', 'Mastfrumur', 'Bakteríur'], x: 'Þær losa meðal annars granúlýsín og perforín.', b: 'Go 275, 276' },
    { q: 'Hvað er gert fyrst þegar grunur vaknar um SJS?', o: ['Lyfinu sem er grunað er hætt', 'Beðið er í viku', 'Skammturinn er aukinn', 'Blöðrurnar eru skornar burt'], x: 'Það skiptir sköpum fyrir lífslíkur.', b: 'Go 275, 276' },
    { q: 'Hvaða erfðaþáttur tengist SJS af karbamazepíni?', o: ['HLA-B*15:02', 'BRCA1', 'HLA-B27', 'APP'], x: 'Mælt er með að kanna hann hjá fólki af asískum uppruna áður en lyfið er gefið.', b: 'GG 448', r: ['sjs_cpic'] },
    { q: 'Hvenær koma einkennin oftast?', o: ['1 til 3 vikum eftir að lyfið er tekið fyrst', 'Innan fimm mínútna', 'Eftir tíu ár', 'Aðeins þegar lyfinu er hætt'], x: 'Hættan er mest fyrstu tvo mánuðina.', b: 'Go 275' },
    { q: 'Hvers vegna er sýklasótt svona hættuleg hér?', o: ['Opin húð hleypir bakteríum inn', 'Hvít blóðkorn hverfa alveg', 'Lyfið nærir bakteríur', 'Lifrin hættir að starfa'], x: 'Yfirhúðin er helsta vörnin gegn sýklum.', b: 'Go 276' },
  ],
}
