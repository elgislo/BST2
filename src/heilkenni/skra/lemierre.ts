import type { Heilkenni } from '../gerd'

export const lemierre: Heilkenni = {
  id: 'lemierre', n: 'Lemierre syndrome', lina: 'Hálsbólga sem berst í bláæð og þaðan í lungun', litur: '#d86a50', leit: 'lemierre hálsbólga hálsbláæð jugular vein fusobacterium necrophorum septic thrombophlebitis sýklasótt blóðtappi lungu',
  skref: [
    {
      t: 'Leiðin', h: 'Úr hálsi í lungu', x: 'Sýking í hálsi berst í innri hálsbláæð og þar myndast sýktur blóðtappi. Bitar úr honum berast með blóðinu.', r: ['lem_saga', 'lem_yfirlit'], vissa: 'stadfest', sena: 'Leidin',
      lykill: [['#90b850', 'Bakteríur'], ['#8a2838', 'Sýktur blóðkökkur'], ['#5a68b8', 'Bláæð']],
      kostir: [
        { n: 'Hálsinn', x: 'Oftast byrjar þetta sem hálsbólga, til dæmis í hálskirtlum.', r: ['lem_yfirlit'] },
        { n: 'Bláæðin', x: 'Sýkingin fer úr bláæðum hálskirtlanna í innri hálsbláæð, oft nokkrum dögum síðar.', r: ['lem_saga', 'lem_yfirlit'] },
        { n: 'Lungun', x: 'Blóð úr bláæðum fer um hægri hluta hjartans til lungnanna. Þar festast bitarnir og geta myndað ígerð.', b: 'Ro 492', r: ['lem_saga'] },
      ],
      smatt: 'Langflestar hálsbólgur ganga yfir án þess að neitt þessu líkt gerist.',
    },
    {
      t: 'Bakterían', h: 'Þrífst án súrefnis', x: 'Oftast er það bakterían Fusobacterium necrophorum. Hún þolir illa súrefni en fjölgar sér vel í vef þar sem það vantar.', r: ['lem_saga', 'lem_yfirlit'], vissa: 'stadfest', sena: 'Bakterian',
      lykill: [['#90b850', 'Fusobacterium'], ['#7ac8f0', 'Súrefni']],
      kostir: [
        { n: 'Með súrefni', x: 'Bakterían fjölgar sér ekki.', r: ['lem_saga'] },
        { n: 'Súrefnislaust', x: 'Í ígerð er lítið súrefni og þar fjölgar henni.', b: 'Ro 492', r: ['lem_saga'] },
      ],
      smatt: 'Bakterían finnst líka í hálsi hjá hluta fólks sem er ekki veikt. Ekki er vitað með vissu hvers vegna hún kemst stundum út í blóðið.',
    },
    {
      t: 'Tappinn', h: 'Sýktur blóðtappi í bláæð', x: 'Bólga í æðaveggnum kemur storknun af stað. Bakteríur lifa inni í tappanum.', b: 'Ro 86', r: ['lem_saga'], vissa: 'stadfest', sena: 'Tappinn',
      lykill: [['#8a2838', 'Blóðtappi'], ['#90b850', 'Bakteríur']],
      kostir: [
        { n: 'Opin æð', x: 'Blóðið rennur greitt frá höfðinu niður að hjartanu.', b: '378, 388' },
        { n: 'Sýktur tappi', x: 'Tappinn þrengir æðina. Bitar losna og bera bakteríurnar með sér.', r: ['lem_saga', 'lem_yfirlit'] },
      ],
      hlekkir: [['#/sjukdomar/blodtappi', 'Blóðtappi']],
    },
    {
      t: 'Einkennin', h: 'Ný veikindi eftir hálsbólgu', x: 'Hár hiti og skjálfti koma nokkrum dögum eftir hálsbólguna. Það er bráðatilfelli. Smelltu á staðina.', r: ['lem_yfirlit', 'lem_dk'], vissa: 'stadfest',
      stadir: [
        { id: 'hals', n: 'Háls', p: [-0.15, 5.45, 0.35], hl: -90, sv: 'blettur', d: 7, m: 'Bólga öðrum megin', med: { h: 'Háls', x: 'Í danskri rannsókn voru um 63 af hverjum 100 með bólgu öðrum megin á hálsi.', r: ['lem_dk'] } },
        { id: 'lungu', n: 'Lungu', p: [0.55, 4.1, 0.7], hl: 90, lif: ['lungu'], d: 7, m: 'Verkur og mæði', med: { h: 'Lungu', x: 'Þau verða oftast fyrir bitum úr tappanum. Þá fylgja brjóstverkur, mæði, hósti og stundum blóð í hráka.', r: ['lem_yfirlit'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Sjaldan ígerð', med: { h: 'Lifur', x: 'Ígerð getur myndast þar en það er sjaldgæft.', r: ['lem_yfirlit'] } },
        { id: 'lidir', n: 'Liðir', p: [0.75, -4.2, 0.35], hl: 90, sv: 'blettur', d: 7, m: 'Sýktir liðir', med: { h: 'Liðir', x: 'Sýking í lið kemur hjá 5 til 15 af hverjum 100, oft í mjöðm, hné eða öxl.', r: ['lem_yfirlit'] } },
      ],
    },
    {
      t: 'Lyfin', h: 'Sýklalyf í nokkrar vikur', x: 'Metrónídasól drepur bakteríur sem lifa án súrefnis. Það er oft gefið með penisillíni.', b: 'GG 1429–1430; RD 672, 706', r: ['lem_yfirlit'], vissa: 'stadfest', sena: 'Lyfin',
      lykill: [['#90b850', 'Bakteríur'], ['#e8c860', 'Sýklalyf'], ['#a0a8f0', 'Blóðþynning']],
      kostir: [
        { n: 'Án lyfs', x: 'Bakteríurnar lifa í tappanum og bitar halda áfram að losna.', r: ['lem_saga'] },
        { n: 'Sýklalyf', x: 'Lyfið skemmir erfðaefni bakteríanna og þær deyja. Það tekur tíma að ná til þeirra inni í tappa og ígerð.', b: 'GG 1429; RD 706' },
        { n: 'Blóðþynning', x: 'Færri nýir tappar sáust hjá þeim sem fengu hana. Það er þó ekki sannað að hún hafi ráðið því.', r: ['lem_712'], vissa: 'ovist' },
      ],
    },
    {
      t: 'Horfurnar', h: 'Sýklalyf breyttu öllu', x: 'Hver manneskja á myndinni stendur fyrir einn af hverjum 100. Litaðir eru þeir sem dóu.', r: ['lem_yfirlit'], vissa: 'liklegt', sena: 'Horfur', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Árið 1936', x: 'Um 90 af hverjum 100 í hópi André Lemierre dóu. Hann lýsti 20 manns.', r: ['lem_yfirlit'] },
        { n: 'Nú', x: 'Um 2 til 4 af hverjum 100 deyja. Hættan eykst ef sýklalyf koma seint.', r: ['lem_yfirlit'] },
      ],
      smatt: 'Allt að 10 af hverjum 100 sem lifa fá varanlegar afleiðingar, til dæmis lömun í heilataug.',
    },
    {
      t: 'Fjöldinn', h: 'Sjaldgæft en kemur helst hjá ungu fólki', x: 'Tölurnar eru frá Danmörku.', r: ['lem_dk'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Allir', x: 'Um 4 af hverri milljón á ári.', r: ['lem_dk'] },
        { n: '15 til 24 ára', x: 'Um 14 af hverri milljón á ári.', r: ['lem_dk'] },
      ],
    },
  ],
  breytt: [
    { n: 'Gleymda heilkennið', adur: 'Eftir að sýklalyf komu varð það svo sjaldgæft að það var kallað gleymt.', nu: 'Tilfellum sem sagt er frá hefur fjölgað síðustu áratugi. Ekki er vitað hvers vegna.', vissa: 'ovist', r: ['lem_yfirlit', 'lem_saga'] },
    { n: 'Uppruninn', adur: 'Heilkennið er kennt við lýsingu Lemierre frá 1936.', nu: 'Aðrir höfðu lýst svipuðum veikindum um 1900.', vissa: 'stadfest', r: ['lem_saga', 'lem_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvar byrjar sýkingin oftast?', o: ['Í hálsi', 'Í fæti', 'Í maga', 'Í auga'], x: 'Hún kemur oftast eftir hálsbólgu.', r: ['lem_yfirlit'] },
    { q: 'Í hvaða æð myndast tappinn?', o: ['Innri hálsbláæð', 'Ósæð', 'Nýrnaslagæð', 'Portæð'], x: 'Hún flytur blóð frá höfði í átt að hjarta.', r: ['lem_saga'] },
    { q: 'Hvers vegna lenda bitarnir oftast í lungum?', o: ['Blóð úr bláæðum fer þangað frá hjartanu', 'Lungun soga þá um barkann', 'Þeir fara um vélindað', 'Þeir verða til í lungum'], x: 'Hægri hluti hjartans dælir bláæðablóði til lungna.', b: '378–379' },
    { q: 'Hvað einkennir bakteríuna?', o: ['Hún þrífst án súrefnis', 'Hún þarf sólarljós', 'Hún er veira', 'Hún lifir aðeins í vatni'], x: 'Þess vegna fjölgar henni vel í ígerð.', r: ['lem_saga'] },
    { q: 'Á hvaða aldri er heilkennið algengast?', o: ['15 til 24 ára', 'Á fyrsta ári', '40 til 50 ára', 'Eftir áttrætt'], x: 'Þar var tíðnin um fjórfalt meiri en hjá öllum saman.', r: ['lem_dk'] },
    { q: 'Hvað gerir metrónídasól?', o: ['Skemmir erfðaefni bakteríanna', 'Leysir upp tappann', 'Víkkar berkjurnar', 'Lækkar blóðþrýsting'], x: 'Það virkar á bakteríur sem lifa án súrefnis.', b: 'GG 1429; RD 706' },
  ],
}
