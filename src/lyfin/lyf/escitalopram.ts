import { GONG, hjarta, munnur, SMA, THVAG } from '../gogn'
import type { NyttLyf } from '../skra'

export const escitalopram: NyttLyf = {
  id: 'escitalopram', n: 'Escítalópram', efni: 'Escítalópram', flokkur: 'heili', lina: 'Þunglyndi og kvíði', litur: '#8fb8ff',
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Matur skiptir engu', x: 'Lyfið frásogast hratt, hvort sem maginn er tómur eða fullur. Mest er af því í blóði eftir 3 til 4 tíma.', r: ['escferd'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Genin ráða hraðanum', x: 'Ensímið CYP2C19 sér mest um að brjóta lyfið niður. Sumir erfa óvirkt ensím. Í norskri rannsókn höfðu þeir rúmlega þrefalt meira af lyfinu í blóðinu á sama skammti.', b: '396', r: ['esccyp', 'escferd'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.25, lif: ['lifur'] },
    hjarta(' Rúmur helmingur lyfsins hangir á próteinum í blóðinu.', ['escferd']),
    { id: 'heili', n: 'Heili', h: 'Gegnum blóð-heila-þröskuldinn', x: 'Háræðar heilans eru þéttar en fituleysanleg efni komast yfir. Í heilanum hittir lyfið serótónínferjurnar á taugaendunum.', b: '234, 245', r: ['sertescit'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Rúman sólarhring að helmingast', x: 'Magnið í blóði helmingast á 27 til 33 tímum. Þess vegna safnast lyfið upp fyrstu dagana og nær jafnvægi eftir 7 til 10 daga.', r: ['escferd'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Ferjan', g: 'mark', h: 'Ferjan festist opin út á við', x: 'Lyfið sest í miðja serótónínferjuna, þar sem serótónín ætti að vera. Ferjan getur þá ekki lokað sér og snúið inn. Serótónín safnast upp í taugamótunum.', b: '234', r: ['sertescit'], an: ['Ferjan tekur til eftir boðin', 'Serótónín ber boð yfir taugamótin. Svo sýgur ferjan það aftur inn í taugaendann og boðið þagnar.', '234', ['sertescit']], lykill: [['#ff8ad0', 'Serótónín'], ['#ffd24a', 'Escítalópram']], smatt: 'Raunveruleg bygging serótónínferjunnar úr mönnum með escítalóprami, skorin í tvennt.' },
    { t: 'Spegilmyndin', g: 'vefur', sena: 'spegill', rofi: ['Hlið við hlið', 'Ofan á hvor aðra'], h: 'Þær passa ekki saman', x: 'Þótt hringirnir falli saman lenda armarnir hvor á sínum stað. Vasinn í ferjunni finnur þennan mun. Í tilraunaglasi var S-myndin 167 sinnum öflugri við að stöðva upptökuna.', r: ['eudis'], an: ['Eins og hægri og vinstri hönd', 'Eldra lyfið sítalópram er jöfn blanda tveggja spegilmynda, R og S. Atómin eru þau sömu og tengd eins. Escítalópram er aðeins S-myndin.', undefined, ['rcital', 'eudis']], lykill: [['#8fb8ff', 'S-mynd'], ['#ff9d5c', 'R-mynd'], ['#5a8cff', 'Nitur'], ['#ff4a4a', 'Súrefni'], ['#6be06b', 'Flúor']], smatt: 'S-myndin er með hnitum úr kristalbyggingu. R-myndin er sama sameind spegluð. Vetni er ekki sýnt.' },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  mark: { skra: 'escitalopram', teg: 'sog', skali: 0.98, y: -0.35, himna: 1.7, litir: ['#6f86c8', '#33407e', '#b9c6ea'], n: ['Serótónínferja', [1.45, -0.9, 0.3], 60], inn: ['#ff8ad0', 'Serótónín'], lyf: ['Escítalópram', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  ahrif: [
    { id: 'skap', n: 'Skap', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Einkenni minnka smám saman', an: { h: 'Serótónín og skap', x: 'Serótónín er talið taka þátt í stjórn skaps, matarlystar og svefns.', b: '235' }, med: { h: 'Batinn tekur vikur', x: 'Ferjan lokast strax en taugafrumurnar þurfa tíma til að laga sig að breytingunni. Lyfið slær lyfleysu við þunglyndi að meðaltali.', r: ['cipriani', 'blier'] } },
    { id: 'kvidi', n: 'Kvíði', p: [-0.27, 6.89, 0.45], hl: -90, lif: ['mandla', 'dreki'], sv: 'heilastofn', m: 'Kvíði minnkar', an: { h: 'Randkerfið vaktar hættur', x: 'Mandlan í randkerfinu tengist ótta. Serótónínfrumur úr heilastofni senda boð þangað.', b: '253', r: ['ohmura'] }, med: { h: 'Kvíðinn minnkaði meira en á lyfleysu', x: 'Þrjár rannsóknir á um 850 manns með almenna kvíðaröskun stóðu í 8 vikur. Einkennin minnkuðu meira á escítalóprami en á lyfleysu.', r: ['gadesc'] } },
    { id: 'tharmar', n: 'Þarmar', p: GONG, hl: 100, lif: SMA, m: 'Ógleði í byrjun', an: { h: 'Serótónín er líka í þörmunum', x: 'Þar eykur það hreyfingar þarmanna. Serótónínferjur í þarmaveggnum fjarlægja það svo aftur.', r: ['acharekar'] }, med: { h: 'Ferjurnar þar lokast líka', x: 'Lyfið velur ekki á milli heila og þarma. Ógleði kemur helst fyrstu vikurnar.', r: ['acharekar', 'escauka2'] } },
    { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'QT-bil getur lengst', an: { h: 'Hjartað hleður sig milli slaga', x: 'Sleglarnir afskautast, dragast saman og endurskautast svo fyrir næsta slag. Á hjartalínuriti heitir þessi tími QT-bil.', b: '360, 361' }, med: { h: 'Hleðslan tekur örlítið lengri tíma', x: 'Á SSRI-lyfjum lengist QT-bilið að meðaltali um 6 millisekúndur og meira á stærri skömmtum. Mest var lengingin á sítalóprami, blöndunni sem escítalópram er unnið úr.', r: ['qtssri', 'qtemr'] } },
    { id: 'kyn', n: 'Kynlíf', p: [0, -0.75, 0.55], hl: 100, d: 7, m: 'Kynlífsvandi', med: { h: 'Kynlífsvandi', x: 'Seinkuð fullnæging er algengust á SSRI-lyfjum en minni kynlöngun sést líka. Ekki er vitað nákvæmlega hvernig lyfin valda þessu.', r: ['ferguson'] } },
  ],
  spurn: [
    { q: 'Hvað gerir escítalópram?', o: ['Lokar ferjunni sem tekur serótónín aftur upp', 'Brýtur niður serótónín', 'Sest á viðtaka serótóníns og kveikir á þeim', 'Býr til meira serótónín'], x: 'SSRI stendur fyrir lyf sem hindra endurupptöku serótóníns. Boðefnið staldrar þá lengur við í taugamótunum.', b: '234', r: ['sertescit'] },
    { q: 'Hvernig tengjast sítalópram og escítalópram?', o: ['Escítalópram er önnur af tveimur spegilmyndum í sítalóprami', 'Þetta eru alveg óskyld lyf', 'Lifrin breytir escítalóprami í sítalópram', 'Escítalópram er tvöfalt stærri sameind'], x: 'Sítalópram er jöfn blanda af S og R. Virknin er nær öll í S-myndinni.', r: ['rcital', 'eudis'] },
    { q: 'Af hverju mælist mismikið af lyfinu í blóði fólks á sama skammti?', o: ['Ensímið CYP2C19 er misvirkt eftir erfðum', 'Nýrun losa lyfið aðeins á nóttunni', 'Lyfið eyðist í maganum hjá sumum', 'Lyfið binst fituvef hjá sumum'], x: 'Þeir sem erfa óvirkt CYP2C19 brjóta lyfið hægar niður.', r: ['esccyp'] },
  ],
}
