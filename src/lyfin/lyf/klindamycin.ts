import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#7fd0ff'

export const klindamycin: Lyfjagogn = {
  id: 'klindamycin', n: 'Klindamýcín', efni: 'Klindamýcín', serheiti: ['Dalacin'], flokkur: 'syking', lina: 'Bakteríusýkingar', litur: LYF,
  ferd: [
    { ...munnur('Hylki, í æð eða á húð', 'Lyfið er gleypt, gefið í æð eða borið á húðina við þrymlabólum.'), b: 'GG 1535; RD 363' },
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt kemst inn', x: 'Nær allt lyfið frásogast úr þörmunum og matur breytir litlu. Það helmingast á um þremur tímum.', b: 'GG 1535', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Það kemst vel inn í bein og safnast í ígerðir og hvít blóðkorn. Það kemst lítið inn í mænuvökvann.'), b: 'GG 1535' },
    { id: 'lifur', n: 'Lifur', h: 'Gert óvirkt', x: 'Lifrin breytir lyfinu í óvirk efni sem fara út með þvagi og galli. Aðeins um 10% fara óbreytt í þvagið. Ef lifrin bregst getur lyfið safnast upp.', b: 'GG 1535', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.9, lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Netkornið', g: 'mark', h: 'Próteinsmíðin stöðvast', x: 'Lyfið sest í stóru einingu netkornsins, þar sem amínósýrur eru tengdar saman. Bakterían getur ekki smíðað ný prótein. Erýtrómýcín og klóramfeníkól setjast rétt hjá, svo lyfin geta truflað hvert annað.', b: 'GG 1534; RD 670, 671', r: ['klinbygg'], an: ['Netkornið smíðar prótein', 'Stóra einingin tengir amínósýrurnar saman eftir uppskriftinni í mRNA. Án nýrra próteina getur bakterían ekki vaxið.', 'GG 1534'], smatt: [['Raunveruleg bygging stóru einingarinnar úr Cutibacterium acnes, bakteríu sem tengist þrymlabólum, með klindamýcíni. Aðeins næsta nágrenni lyfsins er sýnt.', ['klinbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'klindamycin', teg: 'kyrr', skali: 1, y: 0, litir: ['#c9a070', '#5e3e1c', '#f0dcc0'], n: ['Netkorn úr Cutibacterium acnes', [0.9, 1.3, 0.4], 60], inn: [LYF, 'Klindamýcín'], lyf: ['Klindamýcín', -120] },
  ahrif: [
    { id: 'hud', n: 'Húð', p: [-0.75, 4.35, 0.75], hl: -90, lif: [], d: 8, m: 'Gegn klasakokkum og keðjukokkum', an: { h: 'Sýking í húð og beinum', x: 'Klasakokkar og keðjukokkar valda oft sýkingum í húð, mjúkvef, beinum og liðum.', b: 'RD 671' }, med: { h: 'Kostur við penisillínofnæmi', x: 'Lyfið hittir gram-jákvæða kokka og er notað við sýkingum í húð, beinum og liðum, meðal annars hjá fólki með ofnæmi fyrir beta-laktamlyfjum. Á húð er það notað við þrymlabólum.', b: 'GG 1535; RD 363, 671' } },
    { id: 'lungu', n: 'Lungu', p: [-0.75, 3.9, 0.7], hl: -90, lif: ['lungu'], d: 8, m: 'Gegn loftfælnum bakteríum', med: { h: 'Ígerð í lunga', x: 'Lyfið hittir loftfælnar bakteríur betur en erýtrómýcín. Það er notað við ígerð í lunga og sýkingum af völdum loftfælinna baktería.', b: 'GG 1534, 1535' } },
  ],
  auka: [
    { id: 'cdiff', n: 'Sýking í ristli', p: KVID, kort: 'ristill', alv: true, tala: 'Helsta hættan', h: 'C. difficile fær pláss', x: 'Lyfið drepur margar bakteríur í ristlinum og áhrifin vara í allt að tvær vikur. C. difficile fjölgar sér þá og eitur hennar getur valdið lífshættulegri ristilbólgu.', b: 'GG 1535; RD 671' },
    { id: 'nidur', n: 'Niðurgangur', p: KVID, kort: 'ristill', tala: 'Algengt', h: 'Þarmaflóran breytist', x: 'Niðurgangur er algengur og þess vegna er lyfið aðeins notað þegar það hefur skýran kost.', b: 'GG 1535' },
  ],
  spurn: [
    { q: 'Hvar sest klindamýcín?', o: ['Í stóru einingu netkornsins', 'Í frumuvegg bakteríunnar', 'Á DNA', 'Í frumuhimnu'], x: 'Próteinsmíðin stöðvast.', b: 'GG 1534' },
    { q: 'Hver er helsta hættan af klindamýcíni?', o: ['C. difficile í ristlinum', 'Nýrnabilun', 'Heyrnartap', 'Blóðleysi'], x: 'Lyfið drepur gagnlegar bakteríur í ristlinum.', b: 'GG 1535; RD 671' },
    { q: 'Hvers vegna ætti ekki að gefa klindamýcín og erýtrómýcín saman?', o: ['Þau setjast rétt hjá hvort öðru á netkornið', 'Þau eyða hvort öðru í blóðinu', 'Þau valda bæði krömpum', 'Þau fara bæði í nýrun'], x: 'Lyfin geta truflað hvert annað.', b: 'GG 1534; RD 670' },
  ],
}
