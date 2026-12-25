/** Raskanir sem er auðvelt að rugla saman. Ferlarnir eru skýringarmynd á því sem greinir þær helst að. */
const slembi = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const T = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2)), stall = (u: number, a: number, b: number, m = 0.02) => 1 / (1 + Math.exp(-(u - a) / m)) - 1 / (1 + Math.exp(-(u - b) / m))
/** Hvassar sveiflur sem koma óreglulega. */
const kippir = (u: number, n: number) => { const x = u * n, i = Math.floor(x), w = x - i, s = w * w * (3 - 2 * w); return slembi(i) * (1 - s) + slembi(i + 1) * s }

export interface Hlid { /** Röskun í skránni. */ id?: string; /** Heiti ef það er annað en í skránni. */ n?: string; /** Slóð ef efnið er í öðrum kafla. */ slod?: string; litur: string; f: (u: number) => number; /** Svörin við spurningunum í q, í sömu röð. */ s: string[] }
export interface Par { id: string; n: string; h: string; x: string; b?: string; r?: string[]; /** Hvað ferillinn sýnir. */ hvad: string; bil: [string, string]; q: string[]; hlidar: Hlid[]; /** Það sem ruglar. */ likt: string; rl?: string[]; bl?: string }

export const POR: Par[] = [
  { id: 'jadar-gedhvorf', n: 'Jaðar og geðhvörf', h: 'Klukkustundir eða vikur', x: 'Í jaðarpersónuleikaröskun breytist líðan hratt og oft eftir samskipti. Í geðhvörfum stendur hver lota í daga eða vikur, óháð aðstæðum.', b: 'Me 602, 603, 607; RD 620', r: ['rask_jad_prim', 'rask_jad_lyf'], hvad: 'Skapið í tvo mánuði', bil: ['Vika 1', 'Vika 8'],
    q: ['Hve lengi?', 'Hvað kveikir?', 'Meðferð'], likt: 'Miklar skapsveiflur og hvatvísi. Sumir eru með hvort tveggja.', rl: ['rask_jad_yf'],
    hlidar: [
      { id: 'jadarpersonuleiki', litur: '#ff8fb0', f: (u) => 0.1 + 0.75 * kippir(u, 34), s: ['Klukkustundir til daga', 'Oft höfnun eða ótti við hana', 'Samtalsmeðferð, ekkert lyf á kjarnann'] },
      { id: 'gedhvorf', litur: '#ffc04a', f: (u) => 0.48 + 0.45 * stall(u, 0.12, 0.38) - 0.4 * stall(u, 0.5, 0.86), s: ['Dagar til vikur', 'Passar oft ekki við aðstæður', 'Lyf sem jafna skapið og reglulegur svefn'] },
    ] },
  { id: 'jadar-flokin', n: 'Jaðar og flókin áfallastreita', h: 'Sveiflukennd eða stöðugt neikvæð sjálfsmynd', x: 'Í flókinni áfallastreitu er myndin af sjálfum sér föst og neikvæð. Í jaðarpersónuleikaröskun sveiflast hún og óttinn við höfnun er mikill.', r: ['rask_flo_klasar', 'rask_flo_yf'], hvad: 'Myndin af sjálfum sér í eitt ár', bil: ['Janúar', 'Desember'],
    q: ['Sjálfsmynd', 'Tengsl', 'Áfall'], likt: 'Erfitt er að tempra tilfinningar og treysta öðrum. Margir með jaðarpersónuleikaröskun hafa líka orðið fyrir áföllum.', rl: ['rask_flo_klasar', 'rask_jad_yf'],
    hlidar: [
      { id: 'jadarpersonuleiki', litur: '#ff8fb0', f: (u) => 0.12 + 0.78 * kippir(u + 3, 15), s: ['Sveiflast', 'Hræðsla við að vera yfirgefin', 'Algengt en ekki skilyrði'] },
      { id: 'flokinafallastreita', litur: '#8fb8ff', f: (u) => 0.2 + 0.03 * Math.sin(u * 16), s: ['Stöðugt neikvæð', 'Fjarlægð frá öðrum', 'Alltaf hluti af sögunni'] },
    ] },
  { id: 'aratta-personuleiki', n: 'Árátta og þráhyggjukennd persónuleikaröskun', h: 'Óvelkomin hugsun eða rétt regla', x: 'Í áráttu- og þráhyggjuröskun ryðst hugsun inn og athöfn léttir á kvíðanum. Í persónuleikaröskuninni finnst fólki reglurnar yfirleitt réttar.', b: 'Me 585', r: ['rask_kvh_ocr', 'rask_kvh_thr'], hvad: 'Kvíði á einum degi', bil: ['Morgunn', 'Kvöld'],
    q: ['Upplifun', 'Athafnir', 'Kvíðinn'], likt: 'Listar, röð og endurtekning. Flestir með aðra eru þó ekki með hina.', rl: ['rask_kvh_ocr'],
    hlidar: [
      { id: 'aratta', litur: '#c98aff', f: (u) => { const w = (u * 6) % 1; return 0.12 + 0.75 * Math.min(1, w / 0.55) * (w > 0.72 ? Math.max(0, 1 - (w - 0.72) / 0.12) : 1) }, s: ['Óvelkomnar hugsanir', 'Gerðar til að losna við ótta', 'Rís og léttir eftir athöfnina'] },
      { id: 'kvidinhad', n: 'Þráhyggjukennd persónuleikaröskun', litur: '#8fd0b8', f: (u) => 0.32 + 0.04 * Math.sin(u * 19), s: ['Reglurnar eru réttar', 'Gerðar til að allt sé fullkomið', 'Jafnari spenna'] },
    ] },
  { id: 'felags-kvidin', n: 'Félagskvíði og kvíðin persónuleikaröskun', h: 'Aðstæðurnar eða maður sjálfur', x: 'Í félagskvíða er óttinn mestur þegar aðrir horfa á. Í kvíðinni persónuleikaröskun er sjálfsmyndin líka neikvæð og fólk forðast nánd.', r: ['rask_kvh_for', 'rask_fel_yf'], hvad: 'Ótti við ólíkar aðstæður', bil: ['Ræða fyrir hópi', 'Heima með vini'],
    q: ['Kjarninn', 'Nánir vinir', 'Skörun'], likt: 'Ótti við að vera dæmd af öðrum. Margir telja þetta tvær myndir af skyldum vanda.', rl: ['rask_kvh_for'],
    hlidar: [
      { id: 'felagskvidi', litur: '#ffb05a', f: (u) => 0.1 + 0.82 / (1 + Math.exp((u - 0.5) * 11)), s: ['Ótti við að vera metin af öðrum', 'Oft auðveldara', 'Þarf ekki að fylgja hinni'] },
      { id: 'kvidinhad', n: 'Kvíðin persónuleikaröskun', litur: '#7fb0ff', f: (u) => 0.82 - 0.16 * u + 0.02 * Math.sin(u * 20), s: ['Finnst maður vera minna virði', 'Nánd er líka erfið', 'Um tveir þriðju án félagskvíða'] },
    ] },
  { id: 'gedrof', n: 'Þrjár gerðir geðrofs', h: 'Hve lengi og hvað með skapið?', x: 'Skammvinnt geðrof hverfur á dögum eða vikum. Í geðklofa varir vandinn miklu lengur. Í geðhvarfaklofa fylgja miklar skaplotur en geðrofið er líka til staðar án þeirra.', b: 'Me 634, 635', r: ['rask_grf_grein', 'rask_grf_sad'], hvad: 'Styrkur geðrofs í eitt ár', bil: ['Janúar', 'Desember'],
    q: ['Hve lengi?', 'Skapið', 'Horfur'], likt: 'Raddir og ranghugmyndir líta eins út. Aðeins tíminn og sagan greina á milli.', rl: ['rask_grf_grein', 'rask_grf_umbr'],
    hlidar: [
      { id: 'gedrofannad', n: 'Skammvinnt geðrof', litur: '#8fe0c0', f: (u) => 0.03 + 0.85 * T(u, 0.17, 0.045), s: ['Dagar eða vikur', 'Engin löng skaplota', 'Betri en eftir fyrsta geðrof í geðklofa'] },
      { id: 'gedklofi', litur: '#ff8a7a', f: (u) => 0.08 + 0.72 * stall(u, 0.14, 0.5, 0.035) + 0.38 * stall(u, 0.5, 1.2, 0.04), s: ['Mánuðir eða ár', 'Oft flatt', 'Misjafnar, betri með hjálp snemma'] },
      { id: 'gedrofannad', n: 'Geðhvarfaklofi', litur: '#ffd05a', f: (u) => 0.3 + 0.5 * T(u, 0.25, 0.09) + 0.52 * T(u, 0.75, 0.1), s: ['Mánuðir eða ár', 'Oflæti eða djúp lægð hluta tímans', 'Mitt á milli að mati margra'] },
    ] },
  { id: 'orad-heilabilun', n: 'Óráð og heilabilun', h: 'Dagar eða ár', x: 'Óráð kemur á klukkustundum eða dögum og sveiflast. Heilabilun kemur hægt og athyglin helst lengi í lagi. Heilabilun eykur líka hættu á óráði.', r: ['rask_ora_yfir'], hvad: 'Skýrleiki í eitt ár', bil: ['Janúar', 'Desember'],
    q: ['Byrjar', 'Athygli', 'Gengur til baka?'], likt: 'Fólk er ringlað og man illa. Oft er hvort tveggja til staðar í einu.', rl: ['rask_ora_yfir', 'rask_ora_vitglop'],
    hlidar: [
      { id: 'orad', litur: '#7fd0e8', f: (u) => 0.88 - 0.72 * stall(u, 0.4, 0.49, 0.008) * (0.72 + 0.28 * Math.sin(u * 150)) - 0.03 * (u > 0.5 ? 1 : 0), s: ['Á klukkustundum eða dögum', 'Skert og sveiflast', 'Oftast, þegar orsökin lagast'] },
      { n: 'Alzheimer-sjúkdómur', slod: 'sjukdomar/alzheimer', litur: '#c8a0ff', f: (u) => 0.8 - 0.26 * u, s: ['Á mánuðum og árum', 'Helst lengi vel', 'Nei, versnar hægt'] },
    ] },
  { id: 'oyndi-thunglyndi', n: 'Óyndi og þunglyndi', h: 'Langt og lágt eða djúpar lotur', x: 'Óyndi er vægara en stendur í tvö ár eða lengur. Þunglyndislota er dýpri og stendur í vikur eða mánuði. Lota getur líka lagst ofan á óyndi.', b: 'St 146, 147; Me 603', r: ['rask_oyn_yfir'], hvad: 'Skapið í þrjú ár', bil: ['Ár 1', 'Ár 3'],
    q: ['Hve lengi?', 'Hve djúpt?', 'Upplifun'], likt: 'Depurð, þreyta og vonleysi. Bæði samtalsmeðferð og lyf hjálpa.', rl: ['rask_oyn_medf'],
    hlidar: [
      { id: 'oyndi', litur: '#7f9ae0', f: (u) => 0.36 + 0.035 * Math.sin(u * 34) + 0.025 * Math.sin(u * 71), s: ['Að minnsta kosti tvö ár', 'Vægara og jafnt', '„Ég er bara svona“'] },
      { id: 'thunglyndi', litur: '#ff9a6a', f: (u) => 0.68 + 0.04 * Math.sin(u * 30) - 0.58 * stall(u, 0.2, 0.37, 0.018) - 0.55 * stall(u, 0.68, 0.84, 0.018), s: ['Tvær vikur eða lengur', 'Djúpt', 'Skýr breyting frá því sem var'] },
    ] },
  { id: 'hring-gedhvorf', n: 'Hringlyndi og geðhvörf', h: 'Innan markanna eða yfir þau', x: 'Í hringlyndi sveiflast skapið árum saman en nær hvorki oflæti né djúpri lægð. Hjá sumum þróast það síðar í geðhvörf.', b: 'GG 444; Me 603', r: ['rask_hri_yfir'], hvad: 'Skapið í eitt ár', bil: ['Janúar', 'Desember'],
    q: ['Hæst og lægst', 'Á milli', 'Daglegt líf'], likt: 'Sama róf. Hringlyndi er talið á rófi geðhvarfa.', rl: ['rask_hri_yfir'],
    hlidar: [
      { id: 'hringlyndi', litur: '#ffe08a', f: (u) => 0.5 + 0.17 * Math.sin(u * 44) + 0.05 * Math.sin(u * 97), s: ['Örlyndi og væg depurð', 'Sjaldan stöðugt lengi', 'Getur truflað mjög mikið'] },
      { id: 'gedhvorf', litur: '#ff9a4a', f: (u) => 0.5 + 0.47 * stall(u, 0.14, 0.27) - 0.46 * stall(u, 0.42, 0.7), s: ['Oflæti og djúp lægð', 'Loturnar eru skýrt afmarkaðar', 'Lotur geta endað á sjúkrahúsi'] },
    ] },
  { id: 'martrod-hraedsla', n: 'Martröð og svefnhræðsla', h: 'Seint og man allt eða snemma og man lítið', x: 'Martröð kemur úr draumsvefni undir morgun. Svefnhræðsla kemur úr djúpsvefni á fyrsta hluta nætur og fólk vaknar ekki að fullu.', b: 'Gu 721', r: ['rask_mar_aasm', 'rask_sve_nrem'], hvad: 'Líkur yfir eina nótt', bil: ['Kvöld', 'Morgunn'],
    q: ['Hvenær?', 'Minnið', 'Þegar einhver huggar'], likt: 'Hræðsla, hjartsláttur og svefninn rofnar.', bl: 'Gu 721',
    hlidar: [
      { id: 'martradir', litur: '#ff9ad0', f: (u) => 0.04 + 0.86 * Math.max(...[[0.17, 0.12], [0.36, 0.25], [0.55, 0.5], [0.74, 0.8], [0.93, 1]].map(([m, h]) => h * T(u, m, 0.045))), s: ['Seinni hluta nætur', 'Man drauminn skýrt', 'Vaknar og róast'] },
      { id: 'svefnganga', n: 'Svefnhræðsla', litur: '#8f9cff', f: (u) => 0.04 + 0.86 * (T(u, 0.09, 0.05) + 0.4 * T(u, 0.27, 0.04)), s: ['Fyrsta hluta nætur', 'Man lítið eða ekkert', 'Vaknar varla'] },
    ] },
  { id: 'ofsa-almenn', n: 'Ofsakvíði og almenn kvíðaröskun', h: 'Köst eða stöðugar áhyggjur', x: 'Í ofsakvíða skellur óttinn skyndilega á og líður svo hjá. Í almennri kvíðaröskun er spennan stöðug og áhyggjurnar um margt.', b: 'Me 563, 580; RD 569', hvad: 'Kvíði í einn dag', bil: ['Morgunn', 'Kvöld'],
    q: ['Tíminn', 'Hugsunin', 'Hvað er forðast?'], likt: 'Hjartsláttur, spenna og ótti. Flestir sem fá stakt kvíðakast fá aldrei ofsakvíða.', rl: ['rask_ofs_tidni'],
    hlidar: [
      { id: 'ofsakvidi', litur: '#ff7a6a', f: (u) => 0.12 + 0.82 * (T(u, 0.27, 0.018) + 0.9 * T(u, 0.7, 0.018)) + 0.08 * stall(u, 0.27, 1.2, 0.03), s: ['Köst sem líða hjá', '„Ég er að deyja“', 'Staðir þar sem kast gæti komið'] },
      { id: 'kvidi', n: 'Almenn kvíðaröskun', litur: '#e8c86a', f: (u) => 0.52 + 0.06 * Math.sin(u * 17) + 0.04 * Math.sin(u * 41), s: ['Flesta daga, lengi', '„Hvað ef eitthvað kemur fyrir?“', 'Óvissa'] },
    ] },
]
