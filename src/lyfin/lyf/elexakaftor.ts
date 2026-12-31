import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur } from '../gogn'

const LYF = '#ffb02e'
const HOPUR = '403 manns með slímseigjusjúkdóm og eitt eintak af F508del, í 24 vikur á lyfjunum þremur eða lyfleysu.'

export const elexakaftor: Lyfjagogn = {
  id: 'elexakaftor', n: 'Elexakaftor', efni: 'Elexakaftor, tezakaftor og ívakaftor', serheiti: ['Kaftrio', 'Trikafta'], flokkur: 'ondun', lina: 'Slímseigjusjúkdómur', litur: LYF,
  ferd: [
    munnur('Töflur', 'Elexakaftor er alltaf gefið með tveimur öðrum lyfjum, tezakaftori og ívakaftori. Saman bæta þau hvert annað upp.', ['etimidd']),
    hjarta(' Lyfin þurfa að komast inn í þekjufrumur í lungum, brisi, þörmum og svitakirtlum, þar sem CFTR er.', ['etimidd']),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Próteinið', g: 'mark', h: 'Þrjú lyf, þrír staðir', x: 'Án fenýlalaníns 508 leggst einn hluti CFTR ekki rétt að hinum. Fruman heldur gallaða próteininu eftir og nær ekkert kemst upp á yfirborðið. Elexakaftor og tezakaftor setjast hvort á sinn himnuhluta og halda próteininu saman, svo meira nær upp. Ívakaftor sest á hjör í himnunni og hjálpar göngunum að opnast.', b: 'Ro 224', r: ['etibygg', 'etimidd'], an: ['Saltið kemst ekki út', 'CFTR eru göng fyrir klóríð í þekjufrumum. Þegar þau vantar þornar slímið í öndunarvegum, verður seigt og stíflar. Sviti verður saltur.', 'Ro 223, 225; Ja 42'], smatt: [['Raunveruleg bygging CFTR úr mönnum með F508del og lyfjunum þremur. Aðeins elexakaftor er sýnt. Tezakaftor og ívakaftor sitja á sínum stöðum en eru falin hér.', ['etibygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'elexakaftor', teg: 'kyrr', skali: 0.8, y: 0, himna: 1.5, litir: ['#8ab8d8', '#2e5272', '#d2e4f2'], n: ['CFTR', [1.3, 1.6, 0.4], 60], inn: ['#7fb8ff', 'Klóríð'], lyf: ['Elexakaftor', -120], uti: 'Utan frumu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], d: 8, m: 'Betri lungnastarfsemi', an: { h: 'Seigt slím', x: 'Bakteríur festast í slíminu og lungnasýkingar koma aftur og aftur.', b: 'Ro 223, 225' }, med: { h: '14 prósentustigum betra', x: 'Eftir 24 vikur var blásturinn (FEV1) 14 prósentustigum betri en á lyfleysu. Köst í lungum voru 63% færri.', r: ['etimidd'] } },
    { id: 'hud', n: 'Svitinn', p: [0.5, 4.2, 0.6], hl: 80, lif: [], d: 8, m: 'Minna salt', an: { h: 'Saltur sviti', x: 'Mikið salt í svita er einkenni sjúkdómsins.', b: 'Ro 223' }, med: { h: 'Nær eðlilegu', x: 'Klóríð í svita fór að meðaltali úr 102 í 58 mmól/l. Greiningarmörkin eru 60.', r: ['etimidd'] } },
  ],
  auka: [
    { id: 'utbrot', n: 'Útbrot', p: [-0.75, 4.35, 0.75], ley: 7, lyf: 11, hopur: HOPUR, rh: ['etimidd'], h: 'Oftast væg', x: 'Algengari hjá konum, sérstaklega þeim sem notuðu hormónagetnaðarvörn.', r: ['etimidd'] },
    { id: 'lifur', n: 'Hækkuð lifrargildi', p: [-0.55, 2.7, 0.8], ley: 4, lyf: 11, hopur: HOPUR, rh: ['etimidd'], h: 'Fylgst er með lifrinni', x: 'Flest tilvikin voru væg og enginn hætti á lyfjunum vegna þeirra.', r: ['etimidd'] },
    { id: 'hjarta', n: 'Blóðþrýstingur', p: [0.15, 3.75, 0.7], tala: 'Lítil hækkun', h: 'Um 3 mmHg', x: 'Efri mörkin hækkuðu um 3 mmHg að meðaltali. Hugsanleg skýring er að líkaminn heldur betur í salti.', r: ['etimidd'] },
  ],
  spurn: [
    { q: 'Hvað gerist við F508del án lyfja?', o: ['Próteinið leggst rangt saman og nær ekki upp á yfirborðið', 'Göngin eru alltaf opin', 'Próteinið myndast ekki', 'Göngin hleypa natríum í stað klóríðs'], x: 'Fruman heldur gallaða próteininu eftir.', b: 'Ro 224', r: ['etibygg'] },
    { q: 'Hvaða lyf hjálpar göngunum að opnast?', o: ['Ívakaftor', 'Elexakaftor', 'Tezakaftor', 'Ekkert þeirra'], x: 'Hin tvö hjálpa próteininu að ná upp á yfirborðið.', r: ['etibygg'] },
    { q: 'Hvað gerðist við klóríð í svita á lyfjunum?', o: ['Það lækkaði úr 102 í 58 mmól/l', 'Það hækkaði', 'Það breyttist ekki', 'Það hvarf alveg'], x: 'Greiningarmörkin eru 60 mmól/l.', r: ['etimidd'] },
  ],
}
