import type { Heilkenni } from '../gerd'

export const brotgjarnx: Heilkenni = {
  id: 'brotgjarnx', n: 'Brotgjarn X', lina: 'Slökkt á einu geni á X-litningi', litur: '#ff9ac0', leit: 'brotgjarn x fragile x fmr1 fmrp cgg endurtekning martin bell þroskahömlun',
  skref: [
    {
      t: 'Genið', h: 'Þrír stafir, aftur og aftur', x: 'Fremst í FMR1-geninu endurtaka stafirnir CGG sig. Verði endurtekningarnar of margar slokknar á geninu.', b: 'Ro 241, 242', r: ['fx_fmrp'], vissa: 'stadfest', sena: 'Endurtekning', sledi: 'Fjöldi CGG',
      lykill: [['#ffd84a', 'CGG'], ['#5fb8ff', 'Genið'], ['#ff7a6a', 'Metýlhópur']],
      kostir: [
        { n: 'Um 30', h: 'Algengast', x: 'Genið er lesið og fruman býr til próteinið FMRP.', b: 'Ro 243', r: ['fx_fmrp'] },
        { n: 'Um 100', h: 'Forstig', x: 'Milli 52 og 200 kallast forstig. Genið vinnur enn og flestir þroskast eins og aðrir.', b: 'Ro 243', r: ['fx_medf'] },
        { n: 'Um 800', h: 'Brotgjarn X', x: 'Yfir um 200 festir fruman metýlhópa á genið og slekkur á því. Ekkert FMRP verður til.', b: 'Ro 242', r: ['fx_fmrp'] },
      ],
      smatt: 'Hver gul kúla er ein CGG-endurtekning. Heilkennið er hjá um 1 af 4000 strákum og 1 af 7000 stelpum.',
    },
    {
      t: 'Erfðir', h: 'Lengist í egginu', x: 'Forstig getur farið leynt í margar kynslóðir. Röðin lengist þegar egg verða til en ekki þegar sáðfrumur verða til.', b: 'Ro 242, 243', vissa: 'stadfest', sena: 'Erfdir',
      kostir: [
        { n: 'Frá föður', x: 'Allar dætur fá forstigið, nánast óbreytt. Synir fá Y frá föður og eru lausir við það.', b: 'Ro 242' },
        { n: 'Frá móður', x: 'Röðin getur lengst svo mikið í egginu að slokknar á geninu hjá barninu. Helmingslíkur eru á að barn fái þann X.', b: 'Ro 242, 243' },
      ],
    },
    {
      t: 'Strákar og stelpur', h: 'Annar X getur bætt upp', x: 'Strákar eru með einn X. Stelpur eru með tvo og hver fruma notar aðeins annan.', b: 'Ro 241, 242', r: ['fx_medf'], vissa: 'stadfest', sena: 'Frumur',
      lykill: [['#ffd06a', 'Fruma með FMRP'], ['#5a4a6a', 'Fruma án FMRP']],
      kostir: [
        { n: 'Strákur', x: 'Engin fruma getur búið til FMRP. Þroskahömlun er oftast miðlungs eða mikil.', b: 'Ro 241' },
        { n: 'Stelpa', x: 'Um helmingur frumna notar hinn X og býr til FMRP. Áhrifin eru oft væg.', b: 'Ro 242', r: ['fx_medf'] },
        { n: 'Önnur stelpa', x: 'Hlutfallið ræðst af tilviljun. Hér nota færri frumur X með virkt gen og áhrifin geta orðið meiri.', b: 'Ro 241', r: ['fx_medf'] },
      ],
    },
    {
      t: 'Hemillinn', h: 'FMRP heldur aftur af próteinum', x: 'Taugamót búa til sín eigin prótein á staðnum. FMRP bremsar það.', b: 'Me 240; Al 352', r: ['fx_fmrp'], vissa: 'stadfest', sena: 'Hemillinn',
      lykill: [['#b07cf5', 'FMRP'], ['#ffd84a', 'mRNA'], ['#6fd0f0', 'Ný prótein']],
      kostir: [
        { n: 'Með FMRP', x: 'FMRP situr á mRNA. Prótein verða aðeins til þegar þeirra er þörf.', b: 'Me 240' },
        { n: 'Án FMRP', x: 'Ekkert heldur aftur af. Of mikið verður til og tengingin mótast öðruvísi.', b: 'Me 240; Al 352' },
      ],
    },
    {
      t: 'Tengingarnar', h: 'Griplunabbar haldast mjóir', x: 'Griplunabbar taka við boðum í taugamótum. Þeir eru mjóir í fyrstu en þroskast og fækkar með aldri.', r: ['fx_nabb'], vissa: 'liklegt', sena: 'Nabbar',
      kostir: [
        { n: 'Þroskaðir', x: 'Flestir eru stuttir með breiðan haus.', r: ['fx_nabb'] },
        { n: 'Brotgjarn X', x: 'Fleiri eru langir og mjóir, eins og snemma í þroskanum. Í músum koma þeir og fara örar en ella.', r: ['fx_nabb'] },
      ],
      smatt: 'Munurinn sést í heilum fólks og í músum en er minni í músunum.',
    },
    {
      t: 'Hvar', h: 'Mest í heila', x: 'FMRP er mest í heila og eistum. Smelltu á stað.', b: 'Ro 242', vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.25, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Nám og skynjun', med: { h: 'Nám og skynjun', x: 'Kvíði, feimni og sterk viðbrögð við hljóði eða snertingu eru algeng. Um helmingur er líka með einhverfu. Flog fá um 16 til 20 af hverjum 100.', r: ['fx_medf', 'fx_fmrp'] } },
        { id: 'eyru', n: 'Andlit og eyru', p: [-0.68, 6.75, 0.05], hl: -90, sv: 'blettur', d: 7, m: 'Oft langt andlit', med: { h: 'Oft langt andlit', x: 'Eyrun geta verið stór og eyrnabólga er tíð. Útlitið er stundum svo líkt öðrum að enginn tekur eftir neinu.', b: 'Ro 241', r: ['fx_medf'] } },
        { id: 'lidir', n: 'Liðir', p: [-1.75, 2.9, 0.1], hl: -90, sv: 'blettur', d: 8, m: 'Sveigjanlegir liðir', med: { h: 'Sveigjanlegir liðir', x: 'Fingurnir eru oft mjög liðugir og vöðvarnir slakir.', r: ['fx_medf'] } },
      ],
      smatt: 'Eistun stækka eftir kynþroska hjá að minnsta kosti 9 af hverjum 10 körlum með heilkennið.',
    },
    {
      t: 'Forstigið', h: 'Forstig getur líka haft áhrif', x: 'Hér standa 100 manns með forstig. Þau eru ekki með heilkennið en sum finna fyrir öðru síðar.', b: 'Ro 242, 243', vissa: 'liklegt', sena: 'Forstigid', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Konur', x: 'Um 20 af hverjum 100 greinast með of snemmbúna bilun í eggjastokkum, fyrir fertugt. Fleiri fá hana án greiningar: í einni rannsókn voru 35 af 100 hættar á blæðingum.', r: ['fx_poi', 'fx_greining'] },
        { n: 'Karlar', x: 'Líkur á skjálfta og óstöðugu göngulagi aukast með aldri. Um 17 af hverjum 100 eru með það á sextugsaldri en 47 á áttræðisaldri. Hér sjást 47.', r: ['fx_fxtas'] },
      ],
    },
    {
      t: 'Lyfin', h: 'Virkaði í músum, ekki í fólki', x: 'Viðtakinn mGluR5 ýtir undir próteinsmíðina. Hugmyndin var að loka honum.', b: 'Me 240, 241', r: ['fx_medf'], vissa: 'ovist', sena: 'Lyfin',
      kostir: [
        { n: 'Hugmyndin', x: 'Lyf sest á viðtakann og minna verður til af próteinum. Þetta lagaði taugamótin í músum.', b: 'Me 240' },
        { n: 'Rannsókn á fólki', x: 'Lítill munur sást á lyfi og lyfleysu eftir 12 vikur. Aðstandendum fannst margir í báðum hópum taka framförum.', b: 'Me 240, 241' },
      ],
      smatt: 'Fjöldinn sem lýsir á myndinni er táknrænn.',
    },
  ],
  breytt: [
    { n: 'Nafnið', adur: 'X-litningurinn er brotinn.', nu: 'Hann er heill. Í frumurækt án fólats virtist hann mjór á einum stað og þaðan kemur nafnið. Nú er genið sjálft skoðað.', vissa: 'stadfest', b: 'Ro 241' },
    { n: 'Kenningin', adur: 'Einn viðtaki, mGluR5, skýrir allt.', nu: 'FMRP kemur víða við í frumunni og viðtakinn er aðeins ein leið af mörgum.', vissa: 'liklegt', b: 'Me 241', r: ['fx_fmrp'] },
    { n: 'Ný lyf', adur: 'Lyf breyta engu í brotgjörnum X.', nu: 'Í lítilli rannsókn á 30 körlum gekk þeim betur á hugrænum prófum með lyfi sem hindrar ensímið PDE4D. Stærri rannsóknir þarf til að skera úr.', vissa: 'ovist', r: ['fx_pde'] },
  ],
  spurn: [
    { q: 'Hvað veldur brotgjörnum X?', o: ['CGG endurtekur sig of oft í FMR1-geninu', 'Auka X-litningur', 'X-litning vantar', 'Bút vantar í litning 22'], x: 'Yfir um 200 endurtekningar slokknar á geninu.', b: 'Ro 242' },
    { q: 'Hvernig slokknar á FMR1-geninu?', o: ['Metýlhópar festast á stýrisvæði þess', 'Genið dettur úr litningnum', 'Genið færist á Y', 'Próteinið eyðir geninu'], x: 'Þá er ekkert mRNA gert og ekkert FMRP.', b: 'Ro 242' },
    { q: 'Hvað gerir FMRP í taugamótum?', o: ['Heldur aftur af próteinsmíð', 'Brýtur niður glútamat', 'Flytur kalk inn', 'Býr til DNA'], x: 'Það binst mRNA og hemur lestur þess.', b: 'Me 240' },
    { q: 'Hvenær lengist CGG-röðin mest?', o: ['Þegar egg verða til', 'Þegar sáðfrumur verða til', 'Við kynþroska', 'Á efri árum'], x: 'Þess vegna kemur heilkennið frá móður með forstig.', b: 'Ro 242, 243' },
    { q: 'Hvers vegna eru áhrifin oft vægari hjá stelpum?', o: ['Hluti frumnanna notar hinn X-litninginn', 'Þær eru ekki með FMR1', 'Þær eru með auka Y', 'Genið er á litningi 21'], x: 'Hvor X er notaður ræðst af tilviljun í hverri frumu.', b: 'Ro 241, 242' },
    { q: 'Hvað getur fylgt forstigi hjá konum?', o: ['Eggjastokkar hætta snemma að starfa', 'Of mikið kalk í blóði', 'Ónæmisbilun', 'Ósæðarþrengsli'], x: 'Það gerist fyrir fertugt hjá um 20%.', r: ['fx_poi'] },
  ],
}
