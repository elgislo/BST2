import type { Heilkenni } from '../gerd'

export const stam: Heilkenni = {
  id: 'stam', n: 'Stam', lina: 'Þegar orðið er tilbúið en talið kemst ekki strax af stað', litur: '#ff9a5a', leit: 'stam stama stuttering stammering tal talmein málhelti talmeinafræðingur flæði',
  skref: [
    {
      t: 'Hvar', h: 'Tal er samspil margra vöðva', x: 'Stam er taugaþroskaröskun sem truflar flæði talsins. Manneskjan veit hvað hún ætlar að segja. Um 5 til 8% barna stama einhvern tíma en undir 1% allra á hverjum tíma. Smelltu á stað.', r: ['stam_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heilinn', p: [-0.3, 7.3, 0.2], hl: -90, sv: 'blettur', d: 7, m: 'Stillir saman', med: { h: 'Stillir saman', x: 'Broca-svæði mótar orðin og hreyfibörkur ræsir vöðvana. Litli heili og djúpkjarnar stilla röð og styrk.', b: '255; Gu 704' } },
        { id: 'munnur', n: 'Munnur', p: [0.2, 6.35, 0.7], hl: 90, sv: 'blettur', d: 7, m: 'Mótar hljóðin', med: { h: 'Mótar hljóðin', x: 'Varir, tunga og gómur breyta röddinni í málhljóð.', b: 'Gu 474, 475' } },
        { id: 'raddbond', n: 'Raddbönd', p: [-0.1, 5.7, 0.35], hl: -90, sv: 'blettur', d: 7, m: 'Búa til röddina', med: { h: 'Búa til röddina', x: 'Loft frá lungum lætur raddböndin titra. Vöðvar í barkakýli stilla þau.', b: '433; Gu 474' } },
        { id: 'lungu', n: 'Lungu', p: [0.55, 4, 0.4], hl: 90, sv: 'blettur', d: 7, m: 'Gefa loftið', med: { h: 'Gefa loftið', x: 'Tal þarf jafnan straum af lofti út. Öndunin þarf að falla að hreyfingum munnsins.', b: 'Gu 474, 668' } },
      ],
    },
    {
      t: 'Talið', h: 'Þrjár gerðir af stami', x: 'Hlustaðu með augunum. Sama setningin er sögð á fjóra vegu.', r: ['stam_yfirlit', 'stam_erfdir'], vissa: 'stadfest', sena: 'Taktur',
      lykill: [['#5fd0b8', 'Tal'], ['#ff9a5a', 'Stam']],
      kostir: [
        { n: 'Rennur', x: 'Hvert atkvæði tekur við af öðru.', b: 'Gu 704' },
        { n: 'Endurtekning', x: 'Hljóð eða atkvæði er sagt aftur og aftur. Þetta er algengast þegar stam byrjar.', r: ['stam_yfirlit'] },
        { n: 'Lenging', x: 'Sama hljóðinu er haldið lengi.', r: ['stam_yfirlit', 'stam_erfdir'] },
        { n: 'Stopp', x: 'Talið festist og ekkert hljóð kemur um stund, þótt manneskjan reyni.', r: ['stam_erfdir'] },
      ],
      smatt: 'Öll hika stundum þegar þau tala. Það er ekki stam. Hljóðmyndin er teiknuð til skýringar.',
    },
    {
      t: 'Heilinn', h: 'Merkið um að byrja', x: 'Djúpkjarnar taka þátt í að tímasetja hreyfingar, líka í tali. Margt bendir til að stam tengist þessari tímasetningu.', b: 'Gu 692, 704', r: ['stam_djup'], vissa: 'liklegt', sena: 'Taktgjafi',
      lykill: [['#7fe0a0', 'Orðið mótað'], ['#8fa4ff', 'Merki um að byrja'], ['#ffd84a', 'Taktur að utan']],
      kostir: [
        { n: 'Talið rennur', x: 'Hvert atkvæði fær merki á réttum tíma og næsta tekur við.', r: ['stam_djup', 'stam_likan'] },
        { n: 'Stam', vissa: 'liklegt', x: 'Kenningin er að merkið komi seint eða sé dauft. Hjá börnum sem stama eru tengslin í þessum hringrásum að meðaltali veikari.', r: ['stam_djup', 'stam_net'] },
        { n: 'Söngur og kór', vissa: 'stadfest', x: 'Flestir sem stama gera það minna þegar þeir syngja, tala í takt eða lesa með öðrum. Þá kemur takturinn að utan.', r: ['stam_djup', 'stam_songur', 'stam_kor'] },
      ],
      smatt: 'Merkin eru teiknuð stór og hæg. Orsök stams er ekki þekkt til fulls.',
    },
    {
      t: 'Í gegnum lífið', h: 'Flest börn hætta að stama', x: 'Hér eru tíu börn sem byrja að stama. Færðu sleðann.', r: ['stam_yfirlit'], vissa: 'stadfest', sena: 'Aldur', sledi: 'Aldur', horn: { fra: [0, 0.6, 13], a: [0, 0, 0] },
      lykill: [['#ff9a5a', 'Stamar'], ['#5a7a88', 'Stamar ekki']],
      kostir: [
        { n: '2 til 5 ára', x: 'Stam byrjar oftast á þessum árum, þegar málið vex hratt.', r: ['stam_yfirlit'] },
        { n: 'Næstu ár', x: 'Stamið hverfur smám saman hjá flestum.', r: ['stam_yfirlit', 'stam_brautir'] },
        { n: 'Fullorðin', x: 'Um 8 af hverjum 10 eru hætt að stama. Hjá hinum fylgir stamið oftast áfram.', r: ['stam_yfirlit', 'stam_brautir'] },
      ],
      smatt: 'Fólkið á myndinni er tilbúið. Ekki er hægt að segja fyrir um hvert barn hættir.',
    },
    {
      t: 'Erfðirnar', h: 'Genin ráða miklu', x: 'Í danskri rannsókn á rúmlega 33.000 tvíburum skýrðu erfðir um 80% af því hverjir höfðu stamað.', r: ['stam_tvib'], vissa: 'stadfest', sena: 'sam/Genin', stilling: { n: 57, merki: '57 staðir saman' },
      kostir: [
        { n: 'Eitt gen', vissa: 'liklegt', x: 'Í sumum fjölskyldum fundust breytingar í genum sem merkja ensím til leysikorna, eins og GNPTAB.', r: ['stam_gnptab'] },
        { n: 'Margir staðir', x: 'Rannsókn á meira en milljón manns fann 57 staði í erfðamenginu. Hver þeirra hefur lítil áhrif.', r: ['stam_erfdir'] },
      ],
      smatt: 'Hæð súlunnar er til skýringar, ekki mælt gildi.',
    },
    {
      t: 'Undir yfirborðinu', h: 'Aðeins hluti af stami heyrist', x: 'Aðrir heyra stamið sjálft. Manneskjan sem stamar finnur meira.', vissa: 'liklegt', r: ['stam_fyrir', 'stam_kvidi'], sena: 'Jakinn',
      kostir: [
        { n: 'Það sem heyrist', x: 'Endurtekningar, lengingar og stopp. Magnið breytist milli daga og aðstæðna.', r: ['stam_yfirlit', 'stam_ordsok'] },
        { n: 'Það sem heyrist ekki', x: 'Í hópi 30 fullorðinna fundu 77% oft eða alltaf fyrir stami áður en það kom. Sumir skipta þá um orð eða sleppa því að tala. Félagskvíði er algengari en hjá öðrum.', r: ['stam_fyrir', 'stam_kvidi'] },
      ],
      smatt: 'Ísjakinn er líking.',
    },
    {
      t: 'Stuðningur', h: 'Hjálpin er ólík eftir aldri', x: 'Talmeinafræðingar vinna með stam. Það sem gagnast er misjafnt milli fólks.', r: ['stam_yfirferd'], vissa: 'liklegt', sena: 'Studningur',
      kostir: [
        { n: 'Ung börn', vissa: 'stadfest', x: 'Í rannsókn á leikskólabörnum lærðu foreldrar að styðja við barnið heima. Eftir níu mánuði stömuðu börnin á um 3 atkvæðum af hverjum 200, en 8 í samanburðarhópnum.', r: ['stam_lidcombe'] },
        { n: 'Talþjálfun', x: 'Margar aðferðir gagnast sumum, til dæmis að hefja orðin mýkra. Áhrifin geta haldist en eru misjöfn.', r: ['stam_yfirferd'] },
        { n: 'Að segja frá', x: 'Þegar hlustendur heyrðu manneskju segja frá því að hún stamar mátu þeir hana betur en þegar hún gerði það ekki.', r: ['stam_segja'] },
        { n: 'Hópar', x: 'Fólk í stuðningshópum er með betra sjálfsálit og forðast sjaldnar að tala. Rannsóknirnar eru fáar.', r: ['stam_hopar'] },
      ],
      hlekkir: [['#/raskanir/felagskvidi', 'Félagskvíðaröskun í Röskunum']],
      smatt: 'Myndirnar eru til skýringar. Hver kúla í fyrsta kostinum er eitt atkvæði.',
    },
  ],
  breytt: [
    { n: 'Taugaveiklun', adur: 'Fólk stamar af því að það er kvíðið eða taugaveiklað.', nu: 'Leikskólabörn sem stama eru að jafnaði ekki feimnari eða kvíðnari en önnur börn. Kvíðinn kemur oft seinna, sem viðbragð við stami.', vissa: 'liklegt', r: ['stam_ordsok', 'stam_kvidi'] },
    { n: 'Foreldrar', adur: 'Foreldrar valda stami með því að gera athugasemdir við talið.', nu: 'Tvíburarannsókn fann að erfðir skýra mest. Uppeldi og heimili sem tvíburar deila skýrðu ekki muninn.', vissa: 'stadfest', r: ['stam_tvib'] },
    { n: 'Málþroski', adur: 'Börn sem stama eru sein til máls.', nu: 'Í rannsókn á 1.619 áströlskum börnum stóðu fjögurra ára börn sem stömuðu heldur betur í máli en hin.', vissa: 'liklegt', r: ['stam_astralia'] },
    { n: 'Tvö tungumál', adur: 'Börn sem læra tvö tungumál fara að stama.', nu: 'Tvítyngd börn sem stama ekki endurtaka oft orð og atkvæði á meðan þau læra málin. Það er auðvelt að rugla því saman við stam.', vissa: 'liklegt', r: ['stam_tvitunga'] },
    { n: 'Kynin', adur: 'Stam er strákamál.', nu: 'Hjá ungum börnum er munurinn lítill. Hjá fullorðnum eru um fjórir karlar á móti einni konu, meðal annars af því að fleiri stúlkur hætta að stama.', vissa: 'liklegt', r: ['stam_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvaða hluti heilans tekur þátt í að tímasetja hreyfingar og er talinn tengjast stami?', o: ['Djúpkjarnar', 'Heilaköngull', 'Dreki', 'Sjónbörkur'], x: 'Kenningin er að merkið um að hefja næsta atkvæði komi seint eða sé dauft.', b: 'Gu 692', r: ['stam_djup'] },
    { q: 'Hvað dregur oftast úr stami á meðan á því stendur?', o: ['Að syngja eða lesa í kór', 'Að flýta sér', 'Að halda niðri í sér andanum', 'Að tala í síma'], x: 'Þá kemur takturinn að utan.', r: ['stam_djup', 'stam_kor'] },
    { q: 'Hve mörg af hverjum tíu börnum sem byrja að stama hætta því aftur?', o: ['Um átta', 'Um tvö', 'Ekkert', 'Öll'], x: 'Stam hverfur oftast á fyrstu árunum.', r: ['stam_yfirlit'] },
    { q: 'Hvað gerist við stopp í tali?', o: ['Talið festist og ekkert hljóð kemur um stund', 'Orðið gleymist', 'Sama hljóðinu er haldið lengi', 'Röddin verður dýpri'], x: 'Manneskjan veit hvað hún ætlar að segja en hljóðið kemst ekki af stað.', r: ['stam_erfdir'] },
    { q: 'Hvernig tengjast kvíði og stam?', o: ['Kvíði kemur oft seinna, sem viðbragð við stami', 'Kvíði í æsku er aðalorsök stams', 'Stam læknar kvíða', 'Aðeins kvíðin börn stama'], x: 'Ung börn sem stama eru að jafnaði ekki kvíðnari en önnur.', r: ['stam_ordsok'] },
    { q: 'Hvað lætur raddböndin titra?', o: ['Loft sem streymir frá lungum', 'Boð frá eyranu', 'Hreyfing tungunnar', 'Samdráttur í hjarta'], x: 'Loftið ýtir böndunum í sundur og þau titra þegar það fer hjá.', b: '433; Gu 474' },
  ],
}
