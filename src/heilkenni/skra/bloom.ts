import type { Heilkenni } from '../gerd'

export const bloom: Heilkenni = {
  id: 'bloom', n: 'Bloom', lina: 'Litningar skiptast á of mörgum bútum', litur: '#4a9ad8', leit: 'bloom blm helicase sister chromatid exchange smávöxtur sólarútbrot krabbamein hvítblæði ónæmisbrestur dna viðgerð',
  skref: [
    {
      t: 'Litningarnir', h: 'Bútar víxlast á milli systurþráða', x: 'Afritaður litningur er tveir eins þræðir. Stundum skiptast þeir á bútum. Í Bloom gerist það mjög oft.', r: ['blo_blm', 'blo_bygging'], vissa: 'stadfest', sena: 'Skiptin',
      lykill: [['#4a9ad8', 'Annar þráðurinn'], ['#f0c060', 'Hinn þráðurinn']],
      kostir: [
        { n: 'Aðrir', x: 'Þræðirnir skiptast sjaldan á bútum.', r: ['blo_blm'] },
        { n: 'Bloom', x: 'Bútar víxlast víða. Það er notað við greiningu.', r: ['blo_bygging'] },
      ],
      smatt: 'Þræðirnir eru litaðir í sundur til að sýna skiptin. Fjöldi þeirra á myndinni er til skýringar.',
    },
    {
      t: 'Ensímið', h: 'BLM leysir flækjuna', x: 'Þegar DNA brotnar notar fruman eins þráð sem fyrirmynd að viðgerð. Þá tengjast sameindirnar um stund. BLM skilur þær aftur að.', b: 'Al 216–218', r: ['blo_blm', 'blo_bygging'], vissa: 'stadfest', sena: 'Leysing',
      lykill: [['#4a9ad8', 'DNA'], ['#f0c060', 'Fyrirmyndin'], ['#c87ab0', 'BLM']],
      kostir: [
        { n: 'Með BLM', x: 'Tengslin renna saman og leysast upp. Hvor sameind er heil.', r: ['blo_bygging'] },
        { n: 'Án BLM', x: 'Tengslin losna á annan hátt og endarnir víxlast oftar.', r: ['blo_blm', 'blo_bygging'] },
      ],
    },
    {
      t: 'Húðin', h: 'Roði sem versnar í sól', x: 'Roði kemur snemma á kinnar og nef, oft í laginu eins og fiðrildi.', r: ['blo_ristill', 'blo_fita'], vissa: 'stadfest', sena: 'Andlitid',
      kostir: [
        { n: 'Lítil sól', x: 'Roðinn er daufari.', r: ['blo_ristill'] },
        { n: 'Mikil sól', x: 'Roðinn versnar þar sem sólin skín.', r: ['blo_ristill'] },
      ],
      smatt: 'Roði á kinnum á sér miklu oftar aðrar skýringar.',
    },
    {
      t: 'Einkennin', h: 'Áhrifin eru víða', x: 'Smelltu á staðina.', r: ['blo_eftirlit', 'blo_aldur'], vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Andlit', p: [-0.3, 6.4, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Roði í sól', med: { h: 'Andlit', x: 'Roði á kinnum og nefi versnar í sól.', r: ['blo_ristill'] } },
        { id: 'onaemi', n: 'Ónæmiskerfið', p: [0.85, 2.4, 0.3], hl: 90, lif: ['milta'], d: 7, m: 'Fleiri sýkingar', med: { h: 'Ónæmiskerfið', x: 'Ónæmiskerfið er oft vægt skert og sýkingar algengari.', b: 'Ja 536', r: ['blo_aldur'] } },
        { id: 'blod', n: 'Blóð', p: [0.35, 0.6, 0.4], hl: 90, lif: ['beinmergur'], d: 7, m: 'Hvítblæði', med: { h: 'Blóð', x: 'Hvítblæði og eitilfrumukrabbamein eru meðal algengustu krabbameinanna.', r: ['blo_aldur'] } },
        { id: 'ristill', n: 'Ristill', p: [-0.6, 1.35, 0.6], hl: -90, lif: ['risristill', 'thverristill', 'fallristill'], d: 7, m: 'Krabbamein', med: { h: 'Ristill', x: 'Krabbamein í ristli er líka algengt. Meðalaldur við greiningu var 35 ár.', r: ['blo_aldur', 'blo_ristill'] } },
        { id: 'bris', n: 'Efnaskipti', p: [0.2, 2.3, 0.6], hl: -90, lif: ['bris'], d: 7, m: 'Sykursýki', med: { h: 'Efnaskipti', x: 'Insúlín virkar oft verr og sumir fá sykursýki.', r: ['blo_fita', 'blo_aldur'] } },
        { id: 'frjosemi', n: 'Frjósemi', p: [0.1, -0.3, 0.6], hl: -90, sv: 'blettur', d: 7, m: 'Minni frjósemi', med: { h: 'Frjósemi', x: 'Karlar eru oft ófrjóir og frjósemi kvenna er minni.', r: ['blo_ristill'] } },
      ],
    },
    {
      t: 'Hæðin', h: 'Fólk með Bloom er smávaxið', x: 'Vöxturinn er hægur strax fyrir fæðingu. Í skránni voru karlar að meðaltali 149 cm og konur 138 cm.', r: ['blo_ristill'], vissa: 'stadfest', sena: 'Haedin',
      smatt: 'Meðaltalið er úr 95 manna hópi. Karlar voru 128 til 164 cm og konur 115 til 160 cm.',
    },
    {
      t: 'Krabbamein', h: 'Hættan er mikil og kemur snemma', x: 'Þegar DNA er óstöðugt safnast upp breytingar. Þess vegna fær fólk krabbamein oftar og fyrr en aðrir.', b: 'Ro 197', r: ['blo_born'], vissa: 'stadfest', sena: 'Krabbamein',
      kostir: [
        { n: 'Allir', x: '155 af 290 í skránni höfðu fengið krabbamein.', r: ['blo_born'] },
        { n: 'Fleiri en eitt', x: 'Af þeim sem fengu krabbamein fékk rúmur þriðjungur fleiri en eitt.', r: ['blo_born'] },
        { n: 'Ung', x: 'Af krabbameinunum greindust 29 af hverjum 100 fyrir 18 ára aldur.', r: ['blo_born'] },
      ],
      smatt: 'Tillögur eru til að reglulegu eftirliti. Þær byggjast mest á áliti sérfræðinga.',
      hlekkir: [['#/heilkenni/lifraumeni', 'Li-Fraumeni'], ['#/sjukdomar/hvitblaedi', 'Hvítblæði']],
    },
    {
      t: 'Geislar', h: 'Geislar og sum krabbameinslyf hitta fastar', x: 'Geislar og mörg krabbameinslyf brjóta DNA. Frumur í Bloom þola það verr og meðferðinni þarf oft að breyta.', b: 'Ro 197', r: ['blo_born', 'blo_leid'], vissa: 'stadfest', sena: 'Geislar',
      lykill: [['#d8c8ff', 'Geislar'], ['#e0503c', 'Brotið DNA']],
      kostir: [
        { n: 'Aðrir', x: 'Flest brot lagast.', b: 'Al 216–218' },
        { n: 'Bloom', x: 'Frumurnar eru viðkvæmari. Aukaverkanir af meðferð geta orðið miklar.', b: 'Ro 197', r: ['blo_born'] },
      ],
      smatt: 'Fjöldi brota og frumna er til skýringar.',
    },
    {
      t: 'Erfðir', h: 'Bæði genin þurfa að vera breytt', x: 'Genið BLM er á litningi 15. Erfðirnar eru víkjandi.', b: 'Ro 197', r: ['blo_blm'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Tvö heil', x: 'Barnið er ekki með heilkennið og ber það ekki áfram.' },
        { n: 'Arfberi', x: 'Arfberar eru oftast einkennalausir.', r: ['blo_ristill'] },
        { n: 'Tvö breytt', x: 'Barnið er með Bloom.', r: ['blo_blm'] },
      ],
    },
    {
      t: 'Fjöldinn', h: 'Mjög fáir í öllum heiminum', x: 'Hver punktur er ein skráð manneskja. Árið 2023 voru 294 í alþjóðlegri skrá um Bloom.', r: ['blo_born', 'blo_mexiko'], vissa: 'stadfest', sena: 'Fjoldinn',
      smatt: 'Heilkennið er algengara meðal Ashkenazi-gyðinga en annarra. Einhverjir eru líklega óskráðir.',
      hlekkir: [['#/heilkenni/werner', 'Werner']],
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'David Bloom lýsti heilkenninu árið 1954. Orsökin var óþekkt.', nu: 'Genið BLM fannst á tíunda áratugnum og nú er greint með genaprófi.', vissa: 'stadfest', r: ['blo_skimun', 'blo_born'] },
    { n: 'Öldrunin', adur: 'Fólk með Bloom fær ekki drer og hármissi snemma, ólíkt fólki með Werner.', nu: 'Mælingar á DNA í blóði benda samt til þess að frumurnar eldist hraðar.', vissa: 'liklegt', r: ['blo_aldur'] },
    { n: 'Eftirlitið', adur: 'Samræmdar tillögur að eftirliti vantaði.', nu: 'Árið 2018 komu tillögur sem byggjast á skránni og reynslu sérfræðinga.', vissa: 'stadfest', r: ['blo_eftirlit'] },
  ],
  spurn: [
    { q: 'Hvað sést í litningum fólks með Bloom?', o: ['Mörg skipti á milli systurþráða', 'Aukalitningur nr. 21', 'Engir litningar', 'Aðeins einn X-litningur'], x: 'Skiptin hjálpa við greiningu.', r: ['blo_bygging'] },
    { q: 'Hvað gerir BLM?', o: ['Skilur að DNA-sameindir eftir viðgerð', 'Myndar mótefni', 'Dælir út kalíum', 'Brýtur niður bilirúbín'], x: 'Án BLM víxlast endarnir oftar.', r: ['blo_blm', 'blo_bygging'] },
    { q: 'Hvar er roðinn oftast?', o: ['Á kinnum og nefi', 'Á iljum', 'Á baki', 'Í hársverði'], x: 'Hann versnar í sól.', r: ['blo_ristill'] },
    { q: 'Hve stór hluti fólks í skránni hafði fengið krabbamein?', o: ['Um helmingur', 'Um einn af hundrað', 'Enginn', 'Allir'], x: 'Það voru 155 af 290.', r: ['blo_born'] },
    { q: 'Hvers vegna þarf að fara varlega með geisla?', o: ['Frumurnar þola brotið DNA verr', 'Húðin er of þykk', 'Beinin leiða geisla', 'Blóðið storknar strax'], x: 'Frumurnar eru viðkvæmar fyrir því sem brýtur DNA.', b: 'Ro 197', r: ['blo_born'] },
    { q: 'Hvernig erfist Bloom?', o: ['Víkjandi', 'Ríkjandi', 'Kynbundið', 'Það erfist ekki'], x: 'Bæði genin þurfa að vera breytt.', b: 'Ro 197', r: ['blo_blm'] },
  ],
}
