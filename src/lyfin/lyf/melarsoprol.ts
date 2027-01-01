import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#e8d070'
const HEILI: [number, number, number] = [0.05, 7.4, 0.6]

export const melarsoprol: Lyfjagogn = {
  id: 'melarsoprol', n: 'Melarsóprol', efni: 'Melarsóprol (arsen)', flokkur: 'syking', lina: 'Svefnsýki', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Hægt í æð', x: 'Lyfið er alltaf gefið hægt í æð. Það ertir mikið ef það lekur út í vefinn.', b: 'GG 1427', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það breytist á hálftíma í virka formið, melarsenoxíð.'), b: '367; GG 1427' },
    { id: 'heili', n: 'Heili', h: 'Lítið en nóg kemst inn', x: 'Lítill hluti kemst í mænuvökvann. Það dugar til að drepa sníkjudýrin í heilanum.', b: 'GG 1427', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heili', p: HEILI, hl: 90, lif: ['heili'], m: 'Eina lyfið við annarri tegundinni', an: { h: 'Svefnsýki frá Austur-Afríku', x: 'Trypanosoma brucei rhodesiense fer hratt í heilann. Án meðferðar deyja allir.', b: 'GG 1421, 1427' }, med: { h: 'Drepur sníkjudýrin í heilanum', x: 'Lyfið er eina lyfið sem verkar þegar þessi tegund er komin í heilann. Við hinni tegundinni hefur eflornitín tekið við.', b: 'GG 1427' } },
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Arsenið bindst prótínum', an: { h: 'Sníkjudýrið ver sig gegn oxun', x: 'Sníkjudýrið notar efni sem ver það gegn oxun.', b: 'GG 1427' }, med: { h: 'Gerir mörg ensím óvirk', x: 'Arsenið festist við brennisteinshópa í prótínum. Það bindur líka varnarefni sníkjudýrsins og hemur ensímið sem endurnýjar það. Sama ósértæka verkunin skaðar frumur okkar.', b: 'GG 1427' } },
    { id: 'onaemi', n: 'Ónæmi', p: [-0.95, 3.9, 0.4], hl: -80, lif: [], m: '20 til 27 af 100 læknast ekki', an: { h: 'Lengi eina lyfið', x: 'Lyfið hefur verið notað síðan 1949.', b: 'GG 1427' }, med: { h: 'Meðferð bregst oftar', x: 'Í Úganda, Angóla og Kongó brást meðferðin hjá 20 til 27 af 100. Hjá 10.461 sjúklingi Lækna án landamæra dóu um 4 til 5 af 100 meðan á meðferð með melarsóprólí stóð, en 1,2 af 100 með eflornitíni.', b: 'GG 1427', r: ['melmsf'] } },
  ],
  auka: [
    { id: 'heilakvilli', n: 'Heilakvilli', p: HEILI, alv: true, tala: '5 til 10 af 100, helmingur deyr', h: 'Lífshættulegt', x: 'Heilinn bólgnar, oftast níu til ellefu dögum eftir að meðferð hefst. Um helmingur þeirra sem fá þetta deyr. Orsökin er óþekkt.', b: 'GG 1427, 1428' },
    { id: 'taugar', n: 'Taugaskemmd', p: [0.85, -2.6, 0.5], tala: 'Um 10 af 100', h: 'Dofi í útlimum', x: 'Lyfið skaðar úttaugar beint.', b: 'GG 1428' },
    { id: 'magi', n: 'Uppköst og kviðverkir', p: KVID, tala: 'Algengt', h: 'Minna ef gefið hægt', x: 'Minna verður af þessu ef lyfið er gefið hægt í liggjandi og fastandi sjúkling.', b: 'GG 1428' },
    { id: 'hjarta', n: 'Hjarta og nýru', p: [0.25, 3.8, 0.6], alv: true, tala: 'Ekki sjaldgæft', h: 'Blóðþrýstingur og hjartavöðvi', x: 'Blóðþrýstingur hækkar og hjartavöðvinn getur skaðast. Prótín kemur oft fram í þvagi.', b: 'GG 1428' },
  ],
  spurn: [
    { q: 'Hvaða efni í melarsóprol drepur sníkjudýrið?', o: ['Arsen', 'Járn', 'Kvikasilfur', 'Antímon'], x: 'Arsenið festist við prótín.', b: 'GG 1427' },
    { q: 'Hver er hættulegasta aukaverkun melarsóprols?', o: ['Heilakvilli', 'Hárlos', 'Lágur blóðsykur', 'Eyrnasuð'], x: 'Um helmingur þeirra sem fá hann deyr.', b: 'GG 1427, 1428' },
  ],
}
