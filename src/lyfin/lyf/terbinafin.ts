import { HOFUD, MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#b48aff'

export const terbinafin: Lyfjagogn = {
  id: 'terbinafin', n: 'Terbínafín', efni: 'Terbínafín', serheiti: ['Lamisil'], flokkur: 'syking', lina: 'Sveppasýkingar í nöglum og húð', litur: LYF, form: { virkt: 'Terbínafín', ovirkt: 'Niðurbrotsefni' },
  ferd: [
    { ...munnur('Tafla eða krem', 'Krem dugar á húð. Í nöglum og hársverði þarf töflur, því krem kemst ekki nógu djúpt.', undefined), b: '462; GG 1586' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyfið fer vel gegnum þarmavegginn.', b: 'GG 1586', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Rúmur helmingur tapast', x: 'Lifrin brýtur svo mikið niður í fyrstu umferð að aðeins um 40% komast út í blóðið.', b: 'GG 1586', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { ...hjarta(' Yfir 99% hanga á próteinum í blóðinu.'), b: '367; GG 1586' },
    { id: 'neglur', n: 'Húð og neglur', h: 'Safnast þar sem sveppurinn er', x: 'Lyfið safnast í húð, neglur og fitu. Þegar jafnvægi er náð tekur 200 til 400 tíma fyrir magnið að helmingast.', b: 'GG 1586', vegur: 'vefir', merki: 'Húð og neglur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Hægt og rólega', x: 'Lifrin breytir lyfinu og niðurbrotsefnin fara út. Rífampisín flýtir niðurbrotinu en címetidín hægir á því.', b: 'GG 1586', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Himna sveppsins fær ekkert ergósteról', x: 'Terbínafín hemur squalene epoxidase í sveppnum. Þá verður ekkert ergósteról til í frumuhimnuna. Auk þess hleðst squalene upp í frumunni og hamlar vexti hennar.', b: 'GG 1572, 1586', r: ['terbygg'], an: ['Sveppurinn smíðar ergósteról', 'Squalene epoxidase er snemma í smíðinni. Flúkónazól stöðvar hana seinna, á öðru ensími.', 'GG 1572'], smatt: [['Myndin sýnir NB-598, ekki terbínafín. Engin bygging er til með terbínafíni, svo hér er raunverulegur hvatahluti squalene epoxidase úr mönnum með FAD og NB-598, efni skyldu terbínafíni.', ['terbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'terbinafin', teg: 'ensim', kol: LYF, skali: 0.86, y: 0.25, litir: ['#7fa6d0', '#24405e', '#c4d6ea'], n: ['Squalene epoxidase', [1.3, 1.1, 0.4], 50], inn: ['#9fe0a0', 'Squalene'], ut: ['#ffd24a', 'Ergósteról'], lyf: ['NB-598, ekki terbínafín', -110], fra: [-3, -1.6, 0.9], til: [3.1, 1.2, 0.9] },
  ahrif: [
    { id: 'neglur', n: 'Neglur', p: [0.75, -6.9, 0.6], hl: 90, sv: 'blettur', d: 8, m: 'Ný nögl vex heil', an: { h: 'Sveppur í nöglinni', x: 'Nöglin þykknar og verður gul. Krem nær illa inn í hana.', b: 'GG 1585, 1586' }, med: { h: 'Virkar betur en ítrakónazól', x: 'Meðferðin tekur oftast 6 til 12 vikur. Lyfið situr áfram í nöglinni á meðan hún vex fram.', b: 'GG 1586' } },
    { id: 'hars', n: 'Hársvörður', p: [0, 7.3, 0.2], hl: 90, d: 8, m: 'Sveppurinn hverfur', med: { h: 'Algengast hjá börnum', x: 'Sveppurinn er í hárinu og hársverðinum, svo lyfið er gefið í korni um munn.', b: 'GG 1586' } },
  ],
  auka: [
    { id: 'magi', n: 'Óþægindi í maga', p: MAGI, h: 'Fátítt', x: 'Lyfið þolist yfirleitt vel.', b: 'GG 1586' },
    { id: 'hofud', n: 'Höfuðverkur og útbrot', p: HOFUD, h: 'Fátítt', x: 'Mjög sjaldan verða alvarleg húðviðbrögð þar sem húðin flagnar.', b: 'GG 1586' },
    { id: 'lifur', n: 'Lifrarskaði', p: [-0.6, 2.7, 0.75], alv: true, tala: 'Mjög sjaldgæft', h: 'Getur verið banvænn', x: 'Lifrarskaði og mikil fækkun hvítra blóðkorna hafa komið fyrir í örfáum tilfellum. Í fólki með lifrarbilun hækkar magn lyfsins í blóði ófyrirsjáanlega.', b: 'GG 1586' },
  ],
  spurn: [
    { q: 'Hvaða ensím hemur terbínafín?', o: ['Squalene epoxidase', '14-alfa-demetýlasa', 'Glúkansmíðaensím', 'DNA-pólýmerasa'], x: 'Þá verður ekkert ergósteról til í himnu sveppsins.', b: 'GG 1572, 1586' },
    { q: 'Af hverju dugar lyfið á neglur eftir að töku lýkur?', o: ['Það safnast í nöglinni og situr þar lengi', 'Það breytir genum sveppsins', 'Nöglin hættir að vaxa', 'Það drepur allar bakteríur'], x: 'Helmingunartíminn er 200 til 400 tímar við jafnvægi.', b: 'GG 1586' },
  ],
}
