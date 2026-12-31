import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8a5fc0', 'Rófukjarni og gráhýði'], ['#4f8f86', 'Bleikhnöttur'], ['#3a5f92', 'Heilahol með vökva'], ['#46d8bc', 'Boð sem halda aftur af'], ['#ffb03a', 'Boð um hreyfingu'], ['#ff4f86', 'Huntingtin í kekkjum']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const huntington: Sjukdomur = {
  id: 'huntington', n: 'Huntington-sjúkdómur', flokkur: 'heili', lina: 'Lengt gen skemmir frumur djúpt í heilanum', litur: '#a884e0', iBlodi: false, leit: 'huntington huntingtons chorea kórea rykkir ósjálfráðar hreyfingar huntingtin htt cag erfðasjúkdómur striatum caudate putamen rákakjarni rófukjarni gráhýði djúpkjarnar tetrabenasín ríkjandi erfðir',
  hvar: {
    h: 'Djúpt í heilanum', x: 'Sjúkdómurinn er arfgengur og kemur oftast fram um miðjan aldur. Í lok árs 2022 voru um 4 af hverjum 100.000 á Íslandi með hann. Smelltu á stað.', b: 'Me 686; Ro 840', r: ['hd_island2'],
    stadir: [
      { id: 'heili', n: 'Heili', p: [0.15, 6.95, 0.35], hl: 90, lif: ['heili'], d: 9, m: 'Rákakjarninn rýrnar', an: { h: 'Djúpkjarnar stilla hreyfingar', x: 'Þeir hjálpa til við að hefja hreyfingu og stöðva hana.', b: '253' }, med: { h: 'Frumurnar þar hverfa', x: 'Rófukjarninn rýrnar mest og oft gráhýðið líka. Þá minnkar hömlunin á hreyfingar.', b: 'Ro 840; Gu 694' } },
      { id: 'hals', n: 'Kok', p: [0, 5.55, 0.7], hl: -90, sv: 'blettur', d: 8, m: 'Erfitt að kyngja', an: { h: 'Vöðvarnir vinna í réttri röð', x: 'Fæðan fer niður í vélindað og öndunarvegurinn lokast á meðan.', b: '432' }, med: { h: 'Röðin ruglast', x: 'Matur getur farið ofan í lungu og valdið lungnabólgu.', b: 'Me 686', r: ['hd_kyng'] } },
      { id: 'hendur', n: 'Hendur', p: [2.88, -1.35, 0.45], hl: 40, sv: 'blettur', d: 10, m: 'Rykkir og fettur', an: { h: 'Höndin er kyrr í hvíld', x: 'Óþarfar hreyfingar eru bældar niður.', b: '253; Gu 694' }, med: { h: 'Höndin hreyfist sjálf', x: 'Fyrst koma smáir kippir og seinna stærri hreyfingar. Fínhreyfingar verða líka hægari.', b: 'Gu 694; Me 686' } },
      { id: 'fotur', n: 'Fætur', p: [1, -3.6, 0.3], hl: 80, sv: 'blettur', d: 10, m: 'Óstöðug ganga', an: { h: 'Taktfast göngulag', x: 'Djúpkjarnar stilla vöðvaspennuna í hverju skrefi.', b: '253' }, med: { h: 'Fólk dettur oftar', x: 'Rykkir trufla skrefin og jafnvægið versnar.', b: 'Me 686; GG 624' } },
    ],
  },
  bilun: {
    sena: 'Djupkjarnasneid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Rákakjarninn heldur aftur af hreyfingum', x: 'Þetta er heilinn skorinn í tvennt, séður framan frá. Boð frá rófukjarna og gráhýði hamla næstu kjörnum og hreyfingar verða yfirvegaðar.', b: '250, 253; Gu 691, 694' },
    sjuk: { h: 'Hömlunin dofnar', x: 'Frumur í rákakjarna hafa dáið. Heilabörkurinn fær of mörg boð og línan á mælinum sýnir rykki sem enginn ætlaði sér.', b: 'GG 623; Gu 694' },
  },
  framvinda: {
    sena: 'Djupkjarnasneid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Stuttur CAG-kafli', x: 'Í geninu fyrir huntingtin eru stafirnir CAG endurteknir. Flestir eru með um 20 endurtekningar.', b: 'Me 686; 56' },
      { n: 'Án einkenna', h: 'Langur kafli frá fæðingu', x: 'Kaflinn er oftast 40 til 49 endurtekningar. Hann lengist hægt í frumum rákakjarna en fólk finnur ekkert í áratugi.', r: ['hd_lengd'] },
      { n: 'Fyrstu merki', h: 'Hugsun og skap breytast', x: 'Oft verður erfiðara að skipuleggja og muna. Litlir kippir sjást í fingrum eða andliti.', b: 'Ro 840; Me 686; Gu 694' },
      { n: 'Rykkir', h: 'Chorea', x: 'Fleiri frumur deyja. Hreyfingarnar minna á dans og þær er ekki hægt að stöðva.', b: 'Me 686; Gu 694' },
      { n: 'Langt gengið', h: 'Heilaholin stækka í skarðið', x: 'Rófukjarninn er orðinn að þunnri rönd. Stirðleiki bætist við og fólk þarf hjálp við flest.', b: 'Ro 840; Me 686', r: ['hd_lengd'] },
    ],
    smatt: 'Fólk lifir að meðaltali um 15 ár eftir að einkenni byrja en gangurinn er misjafn. Rannsókn frá 2025 bendir til að fruman skaðist ekki fyrr en kaflinn fer yfir um 150 endurtekningar. Þá deyr hún fljótt.',
  },
  einkenni: [
    { id: 'rykkir', n: 'Rykkir og fettur', p: [2.88, -1.35, 0.45], x: 'Snöggar hreyfingar fara á milli líkamshluta. Þetta er kallað chorea.', kedja: ['Heilabörkurinn sendir vöðvum óþörf boð.', 'Djúpkjarnar hamla ekki nóg.', 'Frumur í rákakjarna deyja.', 'Huntingtin er með of langan kafla.'], b: 'Gu 694; GG 623' },
    { id: 'hugsun', n: 'Erfitt að skipuleggja', p: [0.3, 7.25, 0.6], x: 'Athygli og minni versna og heilabilun þróast með tímanum.', kedja: ['Boð milli rákakjarna og framheila truflast.', 'Frumur deyja í rákakjarna og heilaberki.', 'Huntingtin skemmir þær.'], b: 'Me 686; Ro 840' },
    { id: 'skap', n: 'Depurð og pirringur', p: [-0.3, 7, 0.7], x: 'Þetta getur komið á undan rykkjunum. Hætta á sjálfsvígi er aukin og því skiptir máli að segja frá líðan sinni.', kedja: ['Hringrásir fyrir tilfinningar truflast.', 'Þær liggja líka um rákakjarna.', 'Frumurnar þar deyja.'], b: 'Me 686; Ro 840' },
    { id: 'kynging', n: 'Óskýrt tal og svelging', p: [0, 5.55, 0.7], x: 'Lungnabólga eftir svelging er algengasta dánarorsökin.', kedja: ['Vöðvar í munni og koki vinna ekki saman.', 'Boðin frá djúpkjörnum eru trufluð.', 'Frumur í rákakjarna deyja.'], b: 'Me 686', r: ['hd_kyng'] },
  ],
  maeling: {
    h: 'Hve langur er kaflinn?', x: 'Blóðsýni nægir til að telja endurtekningarnar í geninu. Talan segir ekki hvenær einkenni byrja hjá hverjum og einum.', b: 'GG 623; Me 685', r: ['kay16'], heiti: 'CAG-endurtekningar í lengra eintakinu', eining: 'sinnum', min: 10, max: 70, skref: 1, byrjun: 19,
    bil: [
      { til: 26, n: 'Venjuleg lengd', litur: '#7fe0b0', x: 'Miðgildið er 19 endurtekningar.', s: 0 },
      { til: 35, n: 'Löng en veldur ekki einkennum', litur: '#c8d86a', x: 'Kaflinn getur lengst þegar sáðfrumur myndast. Þá getur barnið fengið lengra eintak.', s: 0 },
      { til: 39, n: 'Sumir veikjast', litur: '#ffc45a', x: 'Í fjölskyldum með sjúkdóminn veikist um fjórðungur við 36 endurtekningar en um 90% við 39. Hjá fólki almennt eru líkurnar minni við 36 til 38.', s: 0.25 },
      { til: 999, n: 'Veldur sjúkdómnum', litur: '#ff6a5a', x: 'Nær allir veikjast ef þeir lifa nógu lengi. Lengri kafla fylgja einkenni oftast fyrr á ævinni.', s: 0.75 },
    ],
  },
  kedja: ['CAG-kaflinn er of langur', 'Huntingtin verður skaðlegt og kekkjast', 'Frumur í rákakjarna deyja', 'Hreyfingar, hugsun og skap breytast'],
  lyf: [],
  inngrip: [
    { id: 'vmat', n: 'Tetrabenasín og skyld lyf', hlekkur: 3, an: 3, med: 5, h: 'Minna dópamín, minni rykkir', x: 'Þau stöðva VMAT2 sem fyllir blöðrur af dópamíni. Af deutetrabenasíni lækkuðu stig fyrir rykki úr 12,1 í 7,7 á tólf vikum en úr 13,2 í 11,3 af lyfleysu. Frumurnar halda áfram að deyja. Depurð og sjálfsvígshugsanir eru þekktar aukaverkanir.', b: 'Me 686; GG 624', r: ['hd_tetra'] },
    { id: 'aso', n: 'Lyf gegn boðunum frá geninu', hlekkur: 1, an: 3, med: 6, h: 'Minna huntingtin verður til', x: 'Stuttur erfðaþráður binst RNA-sameindinni og hún er klippt niður. Í lítilli rannsókn minnkaði skaðlegt huntingtin í mænuvökva um allt að 42%. Stærri rannsókn var stöðvuð árið 2021 því fólki sem fékk lyfið oftast leið verr en af lyfleysu.', r: ['hd_aso', 'hd_ny'], vissa: 'ovist' },
    { id: 'gen', n: 'Genameðferð', hlekkur: 1, an: 3, med: 7, h: 'Veira ber uppskrift inn í rákakjarna', x: 'Skaðlaus veira fær frumurnar til að búa til stutt RNA sem lækkar huntingtin. Fyrstu tölur eftir þrjú ár voru jákvæðar en meðferðin er enn í rannsókn.', r: ['hd_ny', 'hd_gen'], vissa: 'ovist' },
    { id: 'thjalfun', n: 'Þjálfun', hlekkur: 3, an: 3, med: 8, h: 'Betra þol og öruggari ganga', x: 'Þolþjálfun og gönguþjálfun bæta hreyfigetu en byltum fækkaði ekki. Minna er vitað um þjálfun í tali og kyngingu.', r: ['hd_thjalf', 'hd_kyng'] },
  ],
  hjalp: 'lidan',
  tenglar: [['Flúoxetín', '#/lyf/fluoxetin'], ['Alzheimer', '#/sjukdomar/alzheimer'], ['Parkinsonsveiki', '#/sjukdomar/parkinson']],
  spurn: [
    { q: 'Hvaða hluti heilans rýrnar mest?', o: ['Rákakjarni, einkum rófukjarni', 'Litli heili', 'Sortukjarni', 'Mænukylfa'], x: 'Rófukjarninn rýrnar mest og heilaholin víkka í staðinn.', b: 'Ro 840; 250' },
    { q: 'Hvers vegna koma ósjálfráðar hreyfingar?', o: ['Hömlun frá rákakjarna minnkar', 'Vöðvarnir bólgna', 'Mænan skaddast', 'Of lítið dópamín myndast'], x: 'Frumurnar sem deyja losa GABA sem heldur aftur af næstu kjörnum.', b: 'Gu 694; GG 623' },
    { q: 'Foreldri er með lengda genið. Hve líklegt er að barn erfi það?', o: ['50%', '25%', '100%', '5%'], x: 'Erfðirnar eru ríkjandi og eitt eintak nægir.', b: 'Me 685; 580' },
    { q: 'Hvað gera tetrabenasín og skyld lyf?', o: ['Minnka rykki en hægja ekki á sjúkdómnum', 'Stytta CAG-kaflann', 'Mynda nýjar frumur í rákakjarna', 'Auka dópamín'], x: 'Þau tæma blöðrur af dópamíni.', b: 'Me 686' },
  ],
  visb: ['Fertug manneskja er orðin pirruð og á erfitt með að skipuleggja daginn.', 'Fingurnir kippast til án þess að hún taki eftir því.', 'Faðir hennar fékk sömu einkenni um fimmtugt.', 'Mynd af heilanum sýnir rýran rófukjarna og stór heilahol.'],
}
