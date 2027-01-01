import type { Lyfjagogn } from '../gerd'
import { munnur, THVAG } from '../gogn'

const LYF = '#c08040'

export const penisillamin: Lyfjagogn = {
  id: 'penisillamin', n: 'Penisillamín', efni: 'Penisillamín', flokkur: 'verkir', lina: 'Kopar og þungmálmar', litur: LYF,
  ferd: [
    { ...munnur('Tafla', 'Penisillamín fannst fyrst í þvagi fólks sem fékk penisillín. Það er tekið á fastandi maga því málmar í mat trufla það.'), b: 'GG 1875' },
    { id: 'tharmar', n: 'Þarmar', h: 'Tæpur helmingur eða meira fer í blóðið', x: 'Um 40 til 70 af hverjum 100 hlutum frásogast. Matur, sýrubindandi lyf og járn minnka það.', b: 'GG 1875', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: ['dausgorn'] },
    { id: 'nyru', n: 'Nýrun', h: 'Málmurinn fer með þvagi', x: 'Lyfið bindur kopar, kvikasilfur, sink og blý og nýrun skila þeim út.', b: 'GG 1875', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lifur', n: 'Lifur og heili', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], d: 8, m: 'Tekur kopar úr líkamanum', an: { h: 'Kopar safnast upp', x: 'Í Wilsons-sjúkdómi skilar líkaminn of litlu af kopar út. Hann safnast þá í lifur og heila.', b: 'GG 1875' }, med: { h: 'Kopar fer út með þvagi', x: 'Lyfið bindur koparinn svo hann fer út um nýrun. Koparinn í þvaginu er mældur til að sjá hvort nóg næst út.', b: 'GG 1875' } },
    { id: 'blod', n: 'Blóðið', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Heldur blýi lágu eftir aðra meðferð', med: { h: 'Veikara en hin lyfin', x: 'Lyfið er eitraðra og veikara en önnur lyf við bráðri eitrun. En það er tekið inn og er ódýrt, svo stundum er það gefið eftir EDTA eða dímerkapról.', b: 'GG 1875' } },
  ],
  auka: [
    { id: 'hud', n: 'Útbrot og kláði', p: [0.6, 1.1, 0.9], tala: 'Algengt', h: 'Allt að þriðjungur', x: 'Ofsakláði, útbrot, bjúgur og hiti. Sumt gæti stafað af skyldleika við penisillín.', b: 'GG 1875', kort: 'hud' },
    { id: 'blod', n: 'Skaði á blóðmerg', p: [0.25, 3.8, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Getur verið banvænt', x: 'Hvítum blóðkornum getur fækkað eða mergurinn hætt að búa til blóð. Það getur gerst hvenær sem er í meðferðinni.', b: 'GG 1875' },
    { id: 'nyru', n: 'Prótein og blóð í þvagi', p: [0.55, 2.35, 0.1], tala: 'Kemur fyrir', h: 'Oftast afturkræft', x: 'Nýrun geta skaddast. Sjaldan verður úr nýrungaheilkenni.', b: 'GG 1875' },
    { id: 'bragd', n: 'Bragðskyn breytist', p: [0.05, 6.4, 0.75], tala: 'Kemur fyrir', h: 'Sætt og salt', x: 'Fólk hættir um tíma að finna sætt og salt bragð. Ógleði og niðurgangur koma líka fyrir.', b: 'GG 1875' },
  ],
  spurn: [
    { q: 'Við hvaða sjúkdómi er penisillamín notað?', o: ['Wilsons-sjúkdómi, þar sem kopar safnast upp', 'Járnskorti', 'Sykursýki', 'Þvagsýrugigt'], x: 'Lyfið dregur kopar úr líkamanum.', b: 'GG 1875' },
    { q: 'Af hverju er lyfið tekið á fastandi maga?', o: ['Málmar í mat trufla það', 'Það ertir magann', 'Það verkar hraðar á nóttunni', 'Það brotnar niður í sýru'], x: 'Matur, járn og sýrubindandi lyf minnka frásog.', b: 'GG 1875' },
  ],
}
