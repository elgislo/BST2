import type { Lyfjagogn } from '../gerd'

const LYF = '#d8dce8'

export const silfursulfa: Lyfjagogn = {
  id: 'silfursulfa', n: 'Silfursúlfadíasín', efni: 'Silfursúlfadíasín', flokkur: 'syking', lina: 'Brunasár', litur: LYF, stadbundid: 'Lyfið verkar á sárinu', ekkiBlod: true,
  systur: [['Mafeníð'], 'GG 1466'],
  ferd: [
    { id: 'hud', n: 'Brunasár', h: 'Krem á brunasárið', x: 'Kremið er borið á brunasár. Lítið af silfrinu fer inn. Ef sárið er stórt getur þó nóg af súlfadíasíni borist í blóðið til að hafa áhrif.', b: 'GG 1466; RD 662', vegur: 'hud', merki: 'Brunasár', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'bakteriur', n: 'Bakteríurnar', h: 'Silfur losnar hægt', x: 'Silfrið losnar smám saman úr kreminu. Það er eitrað fyrir bakteríur og sveppi í magni sem skaðar ekki frumur okkar.', b: 'GG 1466', vegur: 'hud', merki: 'Bakteríur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Brunasár', p: [2.1, 0.2, 0.5], hl: -70, sv: 'blettur', d: 9, m: 'Færri bakteríur í sárinu', an: { h: 'Sýking er helsta hættan', x: 'Brunasár missa vörn húðarinnar. Af þeim sem deyja eftir bruna, eftir að fyrstu bráðameðferð lýkur, deyja yfir 75% úr sýkingu.', r: ['ssdbruni'] }, med: { h: 'Tvær leiðir gegn bakteríum', x: 'Silfrið eitrar fyrir bakteríunum. Súlfadíasín líkist PABA, efni sem bakteríur þurfa til að búa til fólat, og truflar þá smíði. Kremið er til að koma í veg fyrir sýkingu, ekki til að lækna djúpa sýkingu sem komin er.', b: 'GG 1466; RD 662' } },
    { id: 'groning', n: 'Gróning', p: [2.4, -0.6, 0.5], hl: -60, m: 'Önnur efni gætu grætt hraðar', an: { h: 'Sárið þarf að gróa', x: 'Í 56 rannsóknum á meðferð brunasára var oftast borið saman við silfursúlfadíasín.', r: ['ssdbruni'] }, med: { h: 'Hunang og annað silfur', x: 'Sár með öðrum silfurefnum greru að jafnaði um þremur dögum fyrr. Sár með hunangi greru líklega líka hraðar. Rannsóknirnar voru þó flestar litlar og óvissar.', r: ['ssdbruni'] } },
  ],
  auka: [
    { id: 'hud', n: 'Sviði og kláði', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Sjaldgæft', h: 'Sviði, útbrot og kláði', x: 'Þessar aukaverkanir eru sjaldgæfar.', b: 'GG 1466' },
    { id: 'onaemi', n: 'Ónæmi', p: [2.4, -0.6, 0.5], tala: 'Getur myndast', h: 'Bakteríur geta orðið ónæmar', x: 'Bakteríur geta orðið ónæmar fyrir silfursúlfadíasíni.', b: 'GG 1466' },
  ],
  spurn: [
    { q: 'Til hvers er silfursúlfadíasín notað?', o: ['Til að koma í veg fyrir sýkingu í brunasárum', 'Til að lækna djúpa sýkingu', 'Við bólum', 'Við sveppasýkingu í nöglum'], x: 'Það á ekki að nota við djúpri sýkingu sem komin er.', b: 'GG 1466' },
    { q: 'Hvaða efni líkist súlfadíasín?', o: ['PABA', 'Glúkósa', 'Kólesteróli', 'Ísóleucíni'], x: 'Bakteríur þurfa PABA til að búa til fólat.', b: 'RD 662' },
    { q: 'Hvenær getur súlfadíasín borist í blóðið?', o: ['Þegar sárið er stórt', 'Alltaf', 'Aldrei', 'Aðeins hjá börnum'], x: 'Lítið af silfrinu fer þó inn.', b: 'GG 1466' },
  ],
}
