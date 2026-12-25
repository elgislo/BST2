import type { Heilkenni } from '../gerd'

const FOLK = { fra: [1.4, 5.6, 13] as [number, number, number], a: [0.45, 0, 0] as [number, number, number] }

export const refeeding: Heilkenni = {
  id: 'refeeding', n: 'Refeeding syndrome', lina: 'Þegar næring eftir svelti raskar söltum blóðsins', litur: '#e8a040', leit: 'refeeding syndrome næring svelti fosfat vannæring kalíum magnesíum þíamín b1',
  skref: [
    {
      t: 'Sveltið', h: 'Líkaminn skiptir um eldsneyti', x: 'Án matar gengur líkaminn á birgðir sínar og hægir á sér. Um leið ganga steinefni og vítamín til þurrðar.', b: 'Gu 852', r: ['rfs_yfirlit'], vissa: 'stadfest', sena: 'Fordinn',
      kostir: [
        { n: 'Í byrjun', x: 'Glýkógen í lifur og vöðvum endist innan við sólarhring.', b: 'Gu 852', r: ['rfs_born'] },
        { n: 'Eftir fáa daga', x: 'Glýkógenið er búið og fita er orðin aðalorkugjafinn.', b: 'Gu 852', r: ['rfs_yfirlit'] },
        { n: 'Eftir langan tíma', x: 'Fitan minnkar og líkaminn gengur á prótín úr vöðvum.', b: 'Gu 852' },
      ],
      smatt: 'Súlurnar eru til skýringar en ekki mæld gildi.',
    },
    {
      t: 'Maturinn', h: 'Insúlín dregur söltin inn', x: 'Þegar kolvetni berast aftur hækkar insúlín. Frumurnar taka þá inn glúkósa og með honum fosfat, kalíum og magnesíum.', r: ['rfs_yfirlit', 'rfs_born'], vissa: 'stadfest', sena: 'Flutningur',
      lykill: [['#e8a040', 'Fosfat'], ['#a080d8', 'Kalíum'], ['#60b890', 'Magnesíum'], ['#5aa0e0', 'Insúlín'], ['#f0e8d8', 'Glúkósi']],
      kostir: [
        { n: 'Í sveltinu', x: 'Magnið í blóðinu getur virst nægt þótt lítið sé eftir af birgðum líkamans.', r: ['rfs_born'] },
        { n: 'Eftir máltíð', x: 'Söltin streyma inn í frumurnar og magnið í blóðinu hrapar.', r: ['rfs_yfirlit', 'rfs_born'] },
      ],
      smatt: 'Myndin er einfölduð. Fruman tæmist aldrei alveg.',
    },
    {
      t: 'Fosfatið', h: 'Orkan stendur á einu efni', x: 'ATP er orkumiðill frumunnar og í því eru þrjú fosföt. Vanti fosfat kemst orkan úr matnum ekki til skila.', b: '497', r: ['rfs_yfirlit'], vissa: 'stadfest', sena: 'Orkan',
      lykill: [['#e8a040', 'Fosfat'], ['#5a8ac0', 'Adenósín']],
      kostir: [
        { n: 'Nóg fosfat', x: 'Þriðja fosfatið sest á og losnar aftur þegar orkan er notuð.', b: '497' },
        { n: 'Lítið fosfat', x: 'Minna ATP myndast. Vöðvar missa afl, öndunin slaknar og rauð blóðkorn geta rofnað.', r: ['rfs_yfirlit'] },
      ],
      smatt: 'Fall í fosfati er helsta einkenni heilkennisins.',
    },
    {
      t: 'B1-vítamín', h: 'Lykillinn að hvatberanum', x: 'B1-vítamín þarf til að koma efnum úr glúkósa inn í hvatberann. Birgðirnar duga aðeins í um tvær vikur.', b: '499', r: ['rfs_yfirlit'], vissa: 'stadfest', sena: 'Vegamot',
      lykill: [['#e0d050', 'B1-vítamín'], ['#f0e8d8', 'Efni úr glúkósa'], ['#d86a50', 'Mjólkursýra']],
      kostir: [
        { n: 'Með B1', x: 'Efnin fara í hvatberann og gefa mikla orku.', r: ['rfs_yfirlit'] },
        { n: 'Án B1', x: 'Þau verða að mjólkursýru í staðinn. Heilinn getur líka skaddast.', b: '499', r: ['rfs_yfirlit'] },
      ],
      hlekkir: [['#/heilkenni/wernicke', 'Wernicke-Korsakoff-heilkenni']],
    },
    {
      t: 'Einkennin', h: 'Hjarta, öndun og heili', x: 'Einkennin eru ósértæk og því er auðvelt að missa af þeim. Smelltu á staðina.', r: ['rfs_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Takttruflanir', med: { h: 'Hjarta', x: 'Lítið kalíum og magnesíum getur valdið hættulegum takttruflunum. Vökvi safnast líka fyrir og íþyngir hjartanu.', r: ['rfs_yfirlit'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Slök öndun', med: { h: 'Öndun', x: 'Öndunarvöðvana skortir orku þegar fosfatið er lágt.', r: ['rfs_yfirlit'] } },
        { id: 'heili', n: 'Heili', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Rugl', med: { h: 'Heili', x: 'Skortur á B1-vítamíni og söltum getur valdið rugli.', r: ['rfs_yfirlit'] } },
      ],
      smatt: 'Bjúgur er líka algengur því líkaminn heldur í salt og vatn.',
    },
    {
      t: 'Fyrstu dagarnir', h: 'Hættan er mest í byrjun', x: 'Heilkennið kemur oftast fram á fyrstu 72 klukkustundunum. Það er hægt að fyrirbyggja.', r: ['rfs_yfirlit'], vissa: 'stadfest', sena: 'Fallid',
      kostir: [
        { n: 'Án eftirlits', x: 'Fosfatið getur fallið hratt á fyrstu dögunum.', r: ['rfs_yfirlit'] },
        { n: 'Með eftirliti', x: 'Á sjúkrahúsi er blóðið mælt oft og steinefni og B1-vítamín bætt upp um leið og næringin er aukin.', r: ['rfs_yfirlit'] },
      ],
      smatt: 'Ferlarnir eru teiknaðir til skýringar. Næring eftir langt svelti á að vera í höndum heilbrigðisstarfsfólks.',
    },
    {
      t: 'Sagan', h: 'Lærdómur úr stríðinu', x: 'Í lok seinni heimsstyrjaldar fengu sveltir fangar aftur venjulegan mat. Um einn af hverjum fimm lést á næstu dögum.', r: ['rfs_yfirlit'], vissa: 'liklegt', sena: 'Stridid', horn: FOLK,
      smatt: 'Lýsingarnar eru frá þeim tíma og talan því ónákvæm.',
    },
    {
      t: 'Fjöldinn', h: 'Algengt við vannæringu', x: 'Af 967 vannærðum á sjúkrahúsi fékk 141 heilkennið, eða um 15 af hverjum 100.', r: ['rfs_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn', horn: FOLK,
      smatt: 'Tölur eru mjög misjafnar því skilgreiningin hefur ekki verið alls staðar sú sama.',
    },
  ],
  breytt: [
    { n: 'Skilgreiningin', adur: 'Engin ein skilgreining var í notkun.', nu: 'Árið 2020 var lagt til að miða við hve mikið fosfat, kalíum eða magnesíum fellur á fyrstu fimm dögunum.', vissa: 'liklegt', r: ['rfs_aspen'] },
    { n: 'Hve hægt þarf að fara?', adur: 'Byrjað var mjög varlega af ótta við heilkennið.', nu: 'Í rannsókn á ungu fólki með lystarstol á sjúkrahúsi mátti fara hraðar af stað undir eftirliti án þess að saltatruflunum fjölgaði. Óvíst er hvort það eigi við um aðra hópa.', vissa: 'liklegt', r: ['rfs_honos'] },
  ],
  spurn: [
    { q: 'Hvaða hormón kemur atburðarásinni af stað?', o: ['Insúlín', 'Adrenalín', 'Glúkagon', 'Melatónín'], x: 'Það hækkar þegar kolvetni berast aftur.', r: ['rfs_yfirlit'] },
    { q: 'Hvaða efni er helst fylgst með í blóðinu?', o: ['Fosfati', 'Járni', 'Joði', 'Kólesteróli'], x: 'Kalíum og magnesíum geta fallið líka.', r: ['rfs_yfirlit'] },
    { q: 'Hvert fara söltin?', o: ['Inn í frumurnar', 'Út með svita', 'Í hárið', 'Í beinin'], x: 'Þau fylgja glúkósanum þegar insúlín hækkar.', r: ['rfs_yfirlit', 'rfs_born'] },
    { q: 'Hvers vegna skiptir fosfat svona miklu?', o: ['Það er hluti af ATP', 'Það litar blóðið', 'Það er hormón', 'Það drepur bakteríur'], x: 'Án þess vantar frumurnar orku.', b: '497' },
    { q: 'Hvað gerist ef B1-vítamín vantar?', o: ['Mjólkursýra hleðst upp', 'Fosfat hækkar', 'Insúlín hverfur', 'Fita breytist í prótín'], x: 'Efnin úr glúkósa komast þá ekki inn í hvatberann.', r: ['rfs_yfirlit'] },
    { q: 'Hvenær er hættan mest?', o: ['Fyrstu þrjá sólarhringana', 'Eftir mánuð', 'Áður en næring hefst', 'Eftir ár'], x: 'Þess vegna er blóðið mælt oft í byrjun.', r: ['rfs_yfirlit'] },
  ],
}
