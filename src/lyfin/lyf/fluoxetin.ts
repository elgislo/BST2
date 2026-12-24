import { GONG, hjarta, munnur, SMA, THVAG } from '../gogn'
import type { NyttLyf } from '../skra'

export const fluoxetin: NyttLyf = {
  id: 'fluoxetin', n: 'Flúoxetín', efni: 'Flúoxetín', flokkur: 'heili', lina: 'Þunglyndi, þráhyggja og lotugræðgi', litur: '#ffd24a',
  ferd: [
    munnur('Hylkið er gleypt', 'Vélindað ýtir hylkinu niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyfið kemst vel úr þörmunum yfir í blóðið og fer með portæðinni til lifrarinnar.', r: ['flukin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Eitt virkt efni verður að öðru', x: 'Ensímið CYP2D6 breytir lyfinu í norflúoxetín. Það er líka virkt og endist enn lengur. Lyfið hægir um leið á ensíminu sjálfu.', r: ['flu2d6'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Mestur hluti lyfsins er bundinn próteinum í blóðinu.', ['flukin']),
    { id: 'heili', n: 'Heili', h: 'Gegnum blóð-heila-þröskuldinn', x: 'Háræðar heilans eru þéttar en fituleysanleg efni komast yfir. Þar hitta bæði efnin serótónínferjurnar á taugaendunum.', b: '234, 245', r: ['flu2d6'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Tekur daga og vikur', x: 'Magnið af flúoxetíni helmingast á 1 til 4 dögum. Norflúoxetín þarf 7 til 15 daga.', r: ['flukin'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Ferjan', g: 'mark', h: 'Lyfið stíflar ferjuna', x: 'Flúoxetín er SSRI-lyf. Það sest í vasann þar sem serótónín á að vera og ferjan stöðvast. Serótónínið staldrar þá lengur við í taugamótunum.', b: '234', r: ['flubygg'], an: ['Ferjan tekur til eftir boðin', 'Serótónín ber boð yfir taugamótin. Svo flytur ferjan það aftur inn í taugaendann og boðið þagnar.', '233, 234'], lykill: [['#ff8ad0', 'Serótónín'], ['#ffd24a', 'Flúoxetín']], smatt: 'Raunveruleg bygging, skorin í tvennt. Þetta er skyld ferja úr bakteríu. Vasanum var breytt svo hann líkist serótónínferju manna.' },
    { t: 'Langi halinn', g: 'vefur', sena: 'halinn', ked: 'halinn', rofi: ['Tekið daglega', 'Eftir síðustu töku'], h: 'Lyfið fjarar út á vikum', x: 'Flúoxetín minnkar fyrst en heldur áfram að breytast í norflúoxetín á meðan. Norflúoxetín hverfur mjög hægt. Til samanburðar er escítalópram nær horfið eftir viku.', r: ['flukin', 'escferd'], an: ['Tvö virk efni í blóðinu', 'Lifrin breytir flúoxetíni stöðugt í norflúoxetín. Þegar lyfið hefur verið tekið lengi helst magnið af báðum nokkuð jafnt.', undefined, ['flu2d6', 'flukin']], lykill: [['#ffd24a', 'Flúoxetín'], ['#ff9d5c', 'Norflúoxetín'], ['#8fb8ff', 'Escítalópram til samanburðar']], smatt: 'Reiknað út frá helmingunartíma: 2,5 dagar, 11 dagar og 30 klukkustundir. Fólk er misjafnt. Hvert glas sýnir hlutfall af eigin upphafsmagni.' },
    { t: 'Lifrarensímið', g: 'vefur', sena: 'umferd', ked: 'umferd', h: 'Önnur lyf komast ekki að', x: 'Flúoxetín og norflúoxetín setjast fast í CYP2D6. Lyf sem ensímið á að brjóta niður safnast þá upp, til dæmis metóprólól. Eftir að töku lýkur tekur 2 til 3 vikur fyrir ensímið að ná sér.', r: ['flu2d6', 'metocyp'], an: ['Ensímið vinnur á mörgum lyfjum', 'CYP2D6 er í lifrinni og breytir mörgum ólíkum lyfjum. Járnið í miðjum heme-hópnum tekur þátt í efnahvarfinu.', undefined, ['flu2d6']], lykill: [['#6fc8ff', 'Annað lyf'], ['#8a94a8', 'Niðurbrotsefni'], ['#ffd24a', 'Flúoxetín'], ['#e2483a', 'Heme-hópur']], smatt: 'Raunveruleg bygging CYP2D6 úr mönnum, skorin í tvennt. Lyfin eru einfölduð.' },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  kedjur: {
    halinn: [['Lyfið er tekið daglega.', 'Lifrin býr til norflúoxetín.', 'Bæði efnin loka serótónínferjum.'], ['Töku er hætt.', 'Flúoxetín minnkar um helming á fáum dögum.', 'Norflúoxetín situr eftir í margar vikur.']],
    umferd: [['Lyf kemur með blóðinu.', 'Það sest við heme-hópinn.', 'Ensímið breytir því.', 'Niðurbrotsefnið fer út.'], ['Flúoxetín situr í vasanum.', 'Hin lyfin bíða fyrir utan.', 'Magn þeirra í blóði hækkar.']],
  },
  mark: { skra: 'fluoxetin', teg: 'sog', skali: 1, y: -0.35, himna: 1.62, litir: ['#5f9c9a', '#24504f', '#b9e0da'], n: ['Serótónínvasi', [1.35, -0.9, 0.3], 60], inn: ['#ff8ad0', 'Serótónín'], lyf: ['Flúoxetín', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  ahrif: [
    { id: 'skap', n: 'Skap', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Einkenni minnka smám saman', an: { h: 'Serótónín og skap', x: 'Serótónín er talið taka þátt í stjórn skaps, matarlystar og svefns.', b: '235' }, med: { h: 'Batinn tekur vikur', x: 'Ferjurnar lokast strax en taugafrumurnar laga sig hægt að breytingunni. Í samantekt á 21 þunglyndislyfi verkuðu þau öll betur en lyfleysa að meðaltali, líka flúoxetín.', r: ['cipriani', 'blier'] } },
    { id: 'thrahyggja', n: 'Þráhyggja', p: [-0.27, 6.95, 0.6], hl: -90, lif: ['heili'], m: 'Þráhyggja dvínar', an: { h: 'Hugsanir sem festast', x: 'Í þráhyggju- og árátturöskun koma sömu hugsanirnar aftur og aftur. Fólk endurtekur athafnir til að losna við kvíðann.', r: ['ssriocd'] }, med: { h: 'Fleiri svara lyfi en lyfleysu', x: 'Í 13 rannsóknum á 2.700 manns svöruðu nær tvöfalt fleiri SSRI-lyfi en lyfleysu. Munurinn á lyfjunum innbyrðis var lítill.', r: ['ssriocd'] } },
    { id: 'lotur', n: 'Matarlyst', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Færri átköst', an: { h: 'Átköst og uppköst', x: 'Í lotugræðgi borðar fólk mikið á stuttum tíma og reynir svo að losna við matinn. Serótónín er talið taka þátt í stjórn matarlystar.', b: '235', r: ['flubul'] }, med: { h: 'Lotunum fækkar', x: 'Í rannsókn á 387 konum með lotugræðgi fækkaði átköstum og uppköstum meira á 60 mg af flúoxetíni en á lyfleysu.', r: ['flubul'] } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.5, 0.8], hl: -90, lif: ['lifur'], m: 'Hægara niðurbrot annarra lyfja', an: { h: 'Lifrin brýtur lyf niður', x: 'Ensím í lifrarfrumum gera mörg lyf og skaðleg efni óvirk.', b: '51' }, med: { h: 'CYP2D6 er upptekið', x: 'Kódín verður að morfíni í þessu sama ensími. Þegar flúoxetín situr þar verður minna morfín til og kódín verkar síður á verki.', r: ['flu2d6', 'cpic'] } },
    { id: 'tharmar', n: 'Þarmar', p: GONG, hl: -90, lif: SMA, m: 'Ógleði í byrjun', an: { h: 'Serótónín er líka í þörmunum', x: 'Þar eykur það hreyfingar þarmanna. Serótónínferjur í þarmaveggnum fjarlægja það svo aftur.', r: ['acharekar'] }, med: { h: 'Ferjurnar þar lokast líka', x: 'Lyfið velur ekki á milli heila og þarma. Það getur valdið ógleði.', r: ['acharekar', 'fluauka'] } },
  ],
  spurn: [
    { q: 'Hvað er norflúoxetín?', o: ['Virkt efni sem lifrin býr til úr flúoxetíni', 'Óvirkur úrgangur úr nýrum', 'Boðefni í heila', 'Ensím í lifur'], x: 'Það lokar líka serótónínferjunni og endist lengur en lyfið sjálft.', r: ['flu2d6', 'flukin'] },
    { q: 'Af hverju eru fráhvörf oft vægari eftir flúoxetín en önnur SSRI-lyf?', o: ['Lyfið og norflúoxetín hverfa hægt úr blóðinu', 'Lyfið kemst ekki í heilann', 'Lyfið virkar ekki á serótónínferjuna', 'Nýrun losa það á nokkrum mínútum'], x: 'Heilinn fær þá margar vikur til að laga sig aftur.', r: ['flustopp', 'flukin'] },
    { q: 'Hvað gerist þegar flúoxetín sest í CYP2D6?', o: ['Önnur lyf sem ensímið brýtur niður safnast upp', 'Ensímið framleiðir serótónín', 'Lifrin hættir að búa til gall', 'Flúoxetín breytist í morfín'], x: 'Áhrifin vara í 2 til 3 vikur eftir að töku lýkur.', r: ['flu2d6'] },
  ],
}
