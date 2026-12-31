import type { Heilkenni } from '../gerd'

export const men: Heilkenni = {
  id: 'men', n: 'MEN-heilkenni', lina: 'Æxli í mörgum innkirtlum', litur: '#d86a9a', leit: 'men multiple endocrine neoplasia men1 men2 men2a men2b wermer sipple ret kalkkirtlar litfíklaæxli pheochromocytoma skjaldkirtill innkirtlar',
  skref: [
    {
      t: 'Kirtlarnir', h: 'Sama breyting, margir kirtlar', x: 'MEN stendur fyrir multiple endocrine neoplasia, æxli í mörgum innkirtlum. Til eru tvær megingerðir. Hér eru kirtlarnir í MEN1.', b: 'Ro 761', vissa: 'stadfest',
      stadir: [
        { id: 'heiladingull', n: 'Heiladingull', p: [0.2, 7.0, 0.5], hl: 90, lif: ['heiladingull'], d: 7, m: 'Oftast prólaktín', med: { h: 'Heiladingull', x: 'Æxlið myndar oftast prólaktín. Sum mynda vaxtarhormón.', b: 'Ro 762' } },
        { id: 'hals', n: 'Kalkkirtlar', p: [-0.15, 5.45, 0.35], hl: -90, sv: 'blettur', d: 7, m: 'Oftast fyrst', med: { h: 'Kalkkirtlar', x: 'Kirtlarnir verða ofvirkir hjá 80 til 95 af hverjum 100. Þetta er oftast fyrsta merkið.', b: 'Ro 761' } },
        { id: 'bris', n: 'Bris', p: [0.2, 2.3, 0.6], hl: 90, lif: ['bris'], d: 7, m: 'Gastrín eða insúlín', med: { h: 'Bris', x: 'Æxlin geta myndað gastrín, sem veldur sárum, eða insúlín, sem lækkar blóðsykur. Þau eru oft mörg og geta dreift sér.', b: 'Ro 762' } },
      ],
      hlekkir: [['#/heilkenni/zollinger', 'Zollinger-Ellison']],
    },
    {
      t: 'Bremsan', h: 'MEN1: bremsan hverfur', x: 'Genið MEN1 er æxlisbæligen, eins konar bremsa. Fólk með heilkennið fæðist með annað eintakið gallað.', b: 'Ro 761', r: ['men1_hogg'], vissa: 'stadfest', sena: 'Bremsan',
      lykill: [['#5ab4c8', 'Heilt eintak'], ['#e8553a', 'Gallað eintak']],
      kostir: [
        { n: 'Flestir', x: 'Þótt annað eintakið bili bremsar hitt áfram.', b: 'Ro 183' },
        { n: 'MEN1', x: 'Bili heila eintakið í einni kirtilfrumu hverfur bremsan og fruman fjölgar sér.', b: 'Ro 183', r: ['men1_hogg'] },
      ],
    },
    {
      t: 'Kalkið', h: 'Of mikið kalk í blóði', x: 'Kalkkirtlarnir eru aftan á skjaldkirtlinum. Hormón þeirra, PTH, losar kalk úr beinum.', b: 'Gr 1017; Gu 964', vissa: 'stadfest', sena: 'Kalkkirtlar',
      lykill: [['#e8c050', 'PTH'], ['#e8e4d8', 'Kalk']],
      kostir: [
        { n: 'Hæfilegt', x: 'Hækki kalkið draga kirtlarnir úr PTH.', b: 'Gu 965' },
        { n: 'Of mikið', x: 'Stækkaðir kirtlar mynda of mikið PTH. Beinin missa kalk og nýrnasteinar geta myndast.', b: 'Gu 967, 968' },
      ],
      hlekkir: [['#/sjukdomar/nyrnasteinar', 'Nýrnasteinar']],
      smatt: 'Skjaldkirtillinn er sýndur aftan frá.',
    },
    {
      t: 'Bensíngjöfin', h: 'MEN2: viðtakinn er fastur á', x: 'MEN2 stafar af breytingu í geninu RET. Það er uppskrift að viðtaka sem segir frumu að vaxa. Hér nægir eitt breytt eintak.', b: 'Ro 762', r: ['men2_gen'], vissa: 'stadfest', sena: 'Vidtakinn',
      kostir: [
        { n: 'Flestir', x: 'Viðtakinn kveikir aðeins á sér þegar boðefni sest á hann.', b: 'Ro 731' },
        { n: 'MEN2', x: 'Viðtakinn sendir vaxtarboð án boðefnis.', b: 'Ro 762', r: ['men2_gen'] },
      ],
      smatt: 'MEN1 er biluð bremsa, MEN2 er föst bensíngjöf.',
    },
    {
      t: 'C-frumur', h: 'Skjaldkirtillinn í MEN2', x: 'C-frumur í skjaldkirtlinum mynda kalsítónín. Þær fjölga sér í MEN2 og verða nær alltaf að krabbameini ef ekkert er gert.', b: 'Gu 966; Ro 762', vissa: 'stadfest', sena: 'Cfrumur',
      kostir: [
        { n: 'Fáar', x: 'C-frumur eru lítill hluti af skjaldkirtlinum.', b: 'Gu 966' },
        { n: 'Fjölgun', x: 'Þær fjölga sér á mörgum stöðum í einu.', b: 'Ro 762' },
        { n: 'Krabbamein', x: 'Kirtillinn er oft fjarlægður í barnæsku, áður en krabbamein myndast.', b: 'Ro 762', r: ['men_born'] },
      ],
      hlekkir: [['#/sjukdomar/skjaldkirtilskrabbamein', 'Krabbamein í skjaldkirtli']],
      smatt: 'Hvenær það er gert fer meðal annars eftir því hvaða breyting er í RET.',
    },
    {
      t: 'Adrenalín', h: 'Hviður úr nýrnahettu', x: 'Um þriðjungur fólks með MEN2A fær litfíklaæxli, æxli í nýrnahettumerg. Með algengustu breytinguna í RET er það helmingur. Æxlið losar adrenalín og noradrenalín.', b: 'Ro 760, 762', r: ['men2_litf'], vissa: 'stadfest', sena: 'Adrenalin',
      lykill: [['#e86a50', 'Adrenalín'], ['#8a4a90', 'Æxli']],
      kostir: [
        { n: 'Án æxlis', x: 'Nýrnahettan losar adrenalín þegar líkaminn þarf á því að halda.', b: 'Gu 737' },
        { n: 'Með æxli', x: 'Blóðþrýstingur er hár, stundum í hviðum með hjartslætti, höfuðverk og svita.', b: 'Ro 761' },
      ],
    },
    {
      t: 'Hlutföllin', h: 'Gerðirnar eru ólíkar', x: 'Súlurnar sýna hve margir af hverjum 100 fá æxli eða ofvöxt í hverjum kirtli.', b: 'Ro 762', r: ['men1_hud'], vissa: 'liklegt', sena: 'Hlutfoll',
      kostir: [
        { n: 'MEN1', x: 'Kalkkirtlar um 90, gastrínæxli um 40 og heiladingull 30 til 40. Miðað er við fertugt.', r: ['men1_hud'] },
        { n: 'MEN2A', x: 'C-frumur nær allir án meðferðar, nýrnahettur um 32 og kalkkirtlar 10 til 20.', b: 'Ro 762', r: ['men2_litf'] },
      ],
      smatt: 'Þriðja gerðin er MEN2B. Þar eru kalkkirtlarnir ekki með en litlir hnútar myndast á taugum í slímhúð.',
    },
    {
      t: 'Fjöldinn', h: 'Sjaldgæft og arfgengt', x: 'Um 1 af hverjum 30.000 er með MEN2 og MEN1 er álíka sjaldgæft. Barn erfir breytta genið í helmingi tilfella.', b: 'Ro 762', r: ['men_born', 'men1_hud'], vissa: 'liklegt', sena: 'Fjoldinn',
    },
  ],
  breytt: [
    { n: 'Genapróf', adur: 'Börn í fjölskyldum með MEN2 fóru í hormónapróf á hverju ári í leit að krabbameini.', nu: 'Nú sýnir genapróf hver er með breytinguna í RET. Þá er hægt að fjarlægja kirtilinn áður en krabbamein myndast.', vissa: 'stadfest', b: 'Ro 762', r: ['men_born'] },
    { n: 'Brjóst', adur: 'Eftirlit með MEN1 beindist að innkirtlunum.', nu: 'Konur með MEN1 eru líka í aukinni hættu á brjóstakrabbameini.', vissa: 'liklegt', r: ['men1_medferd'] },
  ],
  spurn: [
    { q: 'Hvað er sameiginlegt með MEN-heilkennum?', o: ['Æxli í fleiri en einum innkirtli', 'Skortur á öllum hormónum', 'Sýking í kirtlum', 'Bilun í hjartalokum'], x: 'MEN stendur fyrir multiple endocrine neoplasia.', b: 'Ro 761' },
    { q: 'Hvað er oftast fyrsta merkið um MEN1?', o: ['Ofvirkir kalkkirtlar', 'Krabbamein í skjaldkirtli', 'Flog', 'Útbrot'], x: 'Kalk í blóði hækkar.', b: 'Ro 761' },
    { q: 'Hvernig breytist RET í MEN2?', o: ['Viðtakinn er alltaf virkur', 'Viðtakinn hverfur', 'Viðtakinn eyðir insúlíni', 'Genið færist á Y-litning'], x: 'Fruman fær vaxtarboð án boðefnis.', b: 'Ro 762' },
    { q: 'Hvaða frumur í skjaldkirtli eiga í hlut í MEN2?', o: ['C-frumur', 'Rauð blóðkorn', 'Beinfrumur', 'Stafir'], x: 'Þær mynda kalsítónín.', b: 'Gu 966; Ro 762' },
    { q: 'Hvað losar litfíklaæxli?', o: ['Adrenalín og noradrenalín', 'Insúlín', 'Gastrín', 'Melatónín'], x: 'Blóðþrýstingur hækkar.', b: 'Ro 760' },
    { q: 'Hvers vegna er skjaldkirtill stundum fjarlægður úr börnum með MEN2?', o: ['Til að koma í veg fyrir krabbamein', 'Til að lækka blóðsykur', 'Til að laga genið', 'Til að stöðva flog'], x: 'Genapróf sýnir hverjir eru með breytinguna.', b: 'Ro 762', r: ['men_born'] },
  ],
}
