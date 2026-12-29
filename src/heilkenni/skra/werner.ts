import type { Heilkenni } from '../gerd'

export const werner: Heilkenni = {
  id: 'werner', n: 'Werner', lina: 'Merki öldrunar koma áratugum fyrr', litur: '#c87ab0', leit: 'werner progeria ótímabær öldrun öldrun wrn helicase oddhulsa telomere drer grátt hár sykursýki beinþynning',
  skref: [
    {
      t: 'Ensímið', h: 'WRN greiðir úr DNA', x: 'Þegar DNA er afritað þarf að opna það. Ensímið WRN hjálpar til þar sem DNA er flókið. Í Werner vantar það.', r: ['wer_wrn'], vissa: 'stadfest', sena: 'Vinda',
      lykill: [['#c87ab0', 'WRN'], ['#5aa8ff', 'DNA-þráður'], ['#ffb45a', 'DNA-þráður']],
      kostir: [
        { n: 'Með WRN', x: 'Þræðirnir opnast og afritunin heldur áfram.', r: ['wer_wrn'] },
        { n: 'Án WRN', x: 'Afritunin stöðvast oftar og DNA getur skemmst.', r: ['wer_wrn', 'wer_telo'], vissa: 'liklegt' },
      ],
      smatt: 'Nákvæmt hlutverk WRN í líkamanum er enn óljóst. Fleiri ensím opna DNA.',
    },
    {
      t: 'Frumurnar', h: 'Frumur hætta fyrr að skipta sér', x: 'Bandvefsfrumur geta aðeins skipt sér takmarkað oft. Í Werner er skammturinn mun minni.', b: 'Ro 26', r: ['wer_wrn'], vissa: 'stadfest', sena: 'Skiptingar',
      kostir: [
        { n: 'Aðrir', x: 'Frumur í ræktun tvöfaldast 40 til 100 sinnum.', r: ['wer_wrn'] },
        { n: 'Werner', x: 'Þær hætta oftast áður en þær ná 30 tvöföldunum. Þær lifa áfram en skipta sér ekki.', r: ['wer_wrn'] },
      ],
      smatt: 'Fjöldi frumna á myndinni er til skýringar.',
    },
    {
      t: 'Endarnir', h: 'Stöku litningsendar týnast', x: 'Á enda hvers litnings er oddhulsa, hetta sem ver endann. Án WRN hverfur ein og ein hetta við afritun.', b: 'Ro 26–27; Al 182', r: ['wer_wrn', 'wer_telo'], vissa: 'liklegt', sena: 'Endarnir',
      lykill: [['#f0b040', 'Oddhulsa'], ['#7a88c8', 'Litningur']],
      kostir: [
        { n: 'Með WRN', x: 'Hettan er á öllum endum. Hún styttist aðeins við hverja skiptingu.', b: 'Ro 26–27' },
        { n: 'Án WRN', x: 'Flestar hettur eru á sínum stað en stöku vantar. Fruman les beran enda sem brotið DNA og hættir að skipta sér.', b: 'Ro 27', r: ['wer_wrn'] },
      ],
      smatt: 'Í tilraunum náðu frumurnar sér þegar þær fengu telómerasa, ensím sem lengir hetturnar.',
    },
    {
      t: 'Ævin', h: 'Einkennin birtast hvert af öðru', x: 'Börnin fæðast án einkenna. Fyrsta merkið er oft að vaxtarkippinn á unglingsárum vantar.', b: '64', r: ['wer_yfirlit', 'wer_wrn'], vissa: 'stadfest', sena: 'Aevin',
      kostir: [
        { n: '12', x: 'Vöxturinn stöðvast snemma á unglingsárum.', r: ['wer_yfirlit'] },
        { n: '20+', x: 'Hárið gránar og þynnist. Drer kemur í bæði augu og húðin þynnist.', r: ['wer_yfirlit'] },
        { n: '30+', x: 'Beinþynning, æðakölkun og oft sykursýki af gerð 2.', r: ['wer_wrn'] },
        { n: '54', x: 'Meðalævin er um 54 ár. Hjartaáföll og krabbamein eru algengustu dánarorsakirnar.', r: ['wer_yfirlit', 'wer_wrn'] },
      ],
      smatt: 'Ekki eldist allt hraðar. Aðeins sum líffæri sýna merkin.',
    },
    {
      t: 'Einkennin', h: 'Mörg líffæri koma við sögu', x: 'Smelltu á staðina.', b: '64', r: ['wer_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'har', n: 'Hár', p: [-0.2, 7.3, 0.4], hl: -90, sv: 'blettur', d: 7, m: 'Grátt og þunnt', med: { h: 'Hár', x: 'Hárið gránar og þynnist oft upp úr tvítugu.', b: '64', r: ['wer_yfirlit'] } },
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Drer', med: { h: 'Augu', x: 'Nær allir fá drer í bæði augu og það er oft eitt af fyrstu merkjunum.', r: ['wer_augu'] } },
        { id: 'rodd', n: 'Rödd', p: [-0.15, 5.45, 0.35], hl: -90, sv: 'blettur', d: 7, m: 'Há rödd', med: { h: 'Rödd', x: 'Röddin er oft há eða hás.', r: ['wer_yfirlit', 'wer_tilfelli'] } },
        { id: 'hjarta', n: 'Hjarta og æðar', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Æðakölkun', med: { h: 'Hjarta og æðar', x: 'Æðakölkun kemur snemma og getur valdið hjartaáfalli.', b: '64', r: ['wer_wrn'] } },
        { id: 'bris', n: 'Efnaskipti', p: [0.2, 2.3, 0.6], hl: -90, lif: ['bris'], d: 7, m: 'Sykursýki', med: { h: 'Efnaskipti', x: 'Meirihlutinn fær sykursýki af gerð 2.', r: ['wer_wrn'] } },
        { id: 'bein', n: 'Bein', p: [0.75, -4.2, 0.35], hl: 90, sv: 'blettur', d: 7, m: 'Beinþynning', med: { h: 'Bein', x: 'Beinin þynnast áratugum fyrr en hjá flestum.', r: ['wer_wrn'] } },
        { id: 'faetur', n: 'Fætur', p: [-0.85, -5.2, 0.3], hl: -90, sv: 'blettur', d: 10, m: 'Sár', med: { h: 'Fætur', x: 'Sár sem gróa illa eru algeng, oft við hásin.', r: ['wer_tilfelli'] } },
      ],
    },
    {
      t: 'Augun', h: 'Drer er nær alltaf til staðar', x: 'Augasteinninn verður skýjaður og minna ljós kemst í gegn. Aðgerð getur bætt sjónina.', r: ['wer_augu'], vissa: 'stadfest', sena: 'Augasteinn',
      kostir: [
        { n: 'Tær', x: 'Ljósið mætist í einum punkti á sjónhimnunni.', b: 'Gu 600' },
        { n: 'Drer', x: 'Skýið hleypir minna ljósi í gegn og myndin verður óskýr.', b: 'Gu 604' },
        { n: 'Eftir aðgerð', x: 'Skýjaði augasteinninn er tekinn og gerviaugasteinn settur í staðinn.', r: ['wer_augu'], b: 'Gu 604' },
      ],
      hlekkir: [['#/sjukdomar/skyaauga', 'Ský á auga']],
    },
    {
      t: 'Fitan', h: 'Fitan undir húðinni hverfur', x: 'Fitufrumur geyma orku. Ef þær vantar sest fitan annars staðar og insúlínið virkar verr.', r: ['wer_fita'], vissa: 'liklegt', sena: 'Fitan',
      kostir: [
        { n: 'Aðrir', x: 'Forverar fitufrumna fjölga sér og fyllast af fitu.', r: ['wer_fita'] },
        { n: 'Werner', x: 'Forverarnir eldast áður en þeir ná að þroskast.', r: ['wer_fita'], vissa: 'liklegt' },
      ],
      hlekkir: [['#/sjukdomar/sykursyki2', 'Sykursýki 2']],
      smatt: 'Þetta sást í frumum í ræktun. Hlutföllin á myndinni eru til skýringar.',
    },
    {
      t: 'Rannsókn', h: 'Efni sem hækkar NAD⁺ var prófað', x: 'Minna er af NAD⁺ í Werner. Í tilraun fékk fólk nicotinamide riboside, sem líkaminn breytir í NAD⁺.', r: ['wer_nr'], vissa: 'ovist', sena: 'Sarid',
      kostir: [
        { n: 'Án efnisins', x: 'Þátttakendur fengu lyfleysu í 26 vikur.', r: ['wer_nr'] },
        { n: 'Með efninu', x: 'Sárin minnkuðu og slagæðarnar urðu mýkri. Engar alvarlegar aukaverkanir sáust.', r: ['wer_nr'], vissa: 'ovist' },
      ],
      smatt: 'Fleiri rannsóknir þarf til að staðfesta þetta. Stærð sársins á myndinni er til skýringar.',
    },
    {
      t: 'Erfðir', h: 'Bæði genin þurfa að vera breytt', x: 'Genið WRN er á litningi 8. Erfðirnar eru víkjandi.', r: ['wer_wrn'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Tvö heil', x: 'Barnið er ekki með heilkennið og ber það ekki áfram.' },
        { n: 'Arfberi', x: 'Barnið er ekki með heilkennið en getur borið breytinguna áfram.' },
        { n: 'Tvö breytt', x: 'Ekkert virkt WRN myndast og barnið er með Werner.', r: ['wer_wrn'] },
      ],
    },
    {
      t: 'Fjöldinn', h: 'Algengara í Japan en annars staðar', x: 'Hver punktur er ein manneskja.', r: ['wer_yfirlit', 'wer_augu'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Japan', x: 'Á milli eins af 20.000 og eins af 40.000.', r: ['wer_yfirlit', 'wer_augu'] },
        { n: 'Heimurinn', x: 'Á milli eins af 380.000 og eins af milljón.', r: ['wer_yfirlit'] },
      ],
      hlekkir: [['#/heilkenni/bloom', 'Bloom']],
      smatt: 'Mat á fjöldanum er mjög misjafnt eftir rannsóknum.',
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'Otto Werner lýsti fjórum systkinum árið 1904. Orsökin var óþekkt.', nu: 'Genið WRN fannst árið 1996.', vissa: 'stadfest', r: ['wer_tilfelli', 'wer_wrn'] },
    { n: 'Litningsendarnir', adur: 'Spurt var hvort allir litningsendar styttust hraðar en hjá öðrum.', nu: 'Að meðaltali styttast þeir ekki hraðar. Í staðinn hverfa stöku endar alveg.', vissa: 'liklegt', r: ['wer_wrn'] },
    { n: 'Dánarorsakir', adur: 'Hjartaáföll og krabbamein voru algengustu dánarorsakirnar.', nu: 'Í nýlegri könnun var krabbamein algengast og enginn lést úr hjarta- og æðasjúkdómum.', vissa: 'liklegt', r: ['wer_augu'] },
  ],
  spurn: [
    { q: 'Hvað gerir ensímið WRN?', o: ['Greiðir úr DNA', 'Brýtur niður fitu', 'Flytur súrefni', 'Myndar insúlín'], x: 'WRN er helicase, ensím sem opnar DNA.', r: ['wer_wrn'] },
    { q: 'Hvað einkennir frumur í ræktun úr fólki með Werner?', o: ['Þær hætta fyrr að skipta sér', 'Þær skipta sér endalaust', 'Þær hafa engan kjarna', 'Þær framleiða of mikið kollagen'], x: 'Þær hætta oftast fyrir 30 tvöfaldanir.', b: 'Ro 26', r: ['wer_wrn'] },
    { q: 'Hvert er oft fyrsta merkið?', o: ['Vaxtarkippinn vantar', 'Gula við fæðingu', 'Heyrnartap', 'Hiti'], x: 'Vöxturinn stöðvast snemma á unglingsárum.', r: ['wer_yfirlit'] },
    { q: 'Hvaða augnbreyting er nær alltaf til staðar?', o: ['Drer í báðum augum', 'Gláka í öðru auga', 'Litblinda', 'Sjónhimnulos'], x: 'Drer kemur oft upp úr tvítugu.', r: ['wer_augu', 'wer_yfirlit'] },
    { q: 'Hvað gerist við litningsendana án WRN?', o: ['Stöku hettur hverfa', 'Þeir lengjast allir', 'Þeir límast við himnuna', 'Ekkert breytist'], x: 'Flestar hettur haldast en ein og ein týnist við afritun.', r: ['wer_wrn'] },
    { q: 'Hvernig erfist Werner?', o: ['Víkjandi', 'Ríkjandi', 'Kynbundið', 'Aðeins frá móður'], x: 'Bæði genin þurfa að vera breytt.', r: ['wer_wrn'] },
  ],
}
