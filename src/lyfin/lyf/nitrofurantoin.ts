import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffd25a'

export const nitrofurantoin: Lyfjagogn = {
  id: 'nitrofurantoin', n: 'Nítrófúrantóín', efni: 'Nítrófúrantóín', serheiti: ['Furadantin'], flokkur: 'syking', lina: 'Blöðrubólga', litur: LYF,
  ferd: [
    { ...munnur('Hylki sem er kyngt', 'Lyfið er aðeins notað við sýkingum í þvagfærum.'), b: '462; RD 673' },
    { id: 'tharmar', n: 'Þarmar', h: 'Allt fer inn', x: 'Lyfið frásogast hratt og að fullu.', b: 'GG 1475; RD 673', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Nýrun hreinsa lyfið svo hratt að í blóðinu verður aldrei nóg af því til að vinna á bakteríum.'), b: '367; GG 1475' },
    { id: 'nyru', n: 'Þvagið', h: 'Safnast í þvaginu', x: 'Magnið í blóði helmingast á 20 mínútum til klukkustundar. Um 40% fara óbreytt í þvagið, og þar verður nóg af því. Lyfið verkar betur í súru þvagi. Ef nýrun starfa illa kemst minna í þvagið og meira situr eftir í líkamanum.', b: 'GG 1475', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Bakterían virkjar lyfið sjálf', x: 'Í bakteríunni grípur ensímið NfsA lyfið og breytir því í mjög hvarfgjörn efni. Þau skemma DNA bakteríunnar. Bakteríur gera þetta mun hraðar en frumur okkar, og því bitnar lyfið mest á þeim. Ónæmi myndast sjaldan á meðan á meðferð stendur.', b: 'GG 1475; RD 673', r: ['nfsabygg'], an: ['Verkar á E. coli', 'Lyfið verkar á margar gerðir E. coli. Margar aðrar bakteríur í þvagfærum eru ónæmar fyrir því.', 'GG 1475'], smatt: [['Raunveruleg bygging NfsA úr E. coli með nítrófúrantóíni, skorin í tvennt. Rauða sameindin er FMN, sem ensímið notar til að breyta lyfinu.', ['nfsabygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'nitrofurantoin', teg: 'kyrr', skali: 1, y: 0, litir: ['#a8c070', '#4a5a24', '#e0ecc0'], n: ['NfsA', [0.9, 1.4, 0.4], 60], inn: ['#ffd25a', 'Nítrófúrantóín'], lyf: ['Nítrófúrantóín', -120] },
  ahrif: [
    { id: 'thvag', n: 'Þvagblaðra', p: [0, -0.45, 0.6], hl: 80, lif: ['thvagbladra'], d: 8, m: 'Bakteríur hætta að vaxa', med: { h: 'Aðeins í neðri þvagfærum', x: 'Lyfið er aðeins notað við þvagfærasýkingum. Það dugar ekki við sýkingu í nýrum eða blöðruhálskirtli, því þangað nær of lítið af því.', b: 'GG 1475; RD 673' } },
    { id: 'litur', n: 'Þvagið', p: [0.55, 2.35, 0.1], hl: -70, lif: ['nyru'], m: 'Brúnt þvag', med: { h: 'Þvagið litast', x: 'Lyfið litar þvagið brúnt.', b: 'GG 1475' } },
  ],
  auka: [
    { id: 'magi', n: 'Maginn', p: MAGI, tala: 'Algengast', h: 'Ógleði, uppköst og niðurgangur', x: 'Þetta eru algengustu aukaverkanirnar.', b: 'GG 1475; RD 673' },
    { id: 'lungu', n: 'Lungun', p: [-0.95, 3.9, 0.4], tala: 'Sjaldgæft', h: 'Bólga í lungum', x: 'Á fyrstu klukkustundum eða dögum getur komið hiti, hósti og mæði. Það lagast fljótt þegar lyfinu er hætt. Við langa notkun getur lungnavefurinn stífnað. Eldra fólk er viðkvæmast.', b: 'GG 1475' },
    { id: 'taugar', n: 'Taugar', p: [2.9, -1.3, 0.5], tala: 'Sjaldgæft', h: 'Taugaskemmdir', x: 'Sjaldan skemmast taugar til húðar og vöðva. Það er líklegast þegar nýrun starfa illa og við langa meðferð.', b: 'GG 1475; RD 673' },
  ],
  spurn: [
    { q: 'Hvers vegna bitnar lyfið meira á bakteríum en frumum okkar?', o: ['Bakteríur virkja það mun hraðar', 'Frumur okkar hafa ekkert DNA', 'Lyfið kemst ekki inn í frumur okkar', 'Frumur okkar dæla því út'], x: 'Virka efnið verður til inni í bakteríunni.', b: 'GG 1475' },
    { q: 'Hvers vegna dugar lyfið ekki við sýkingu í nýrum?', o: ['Of lítið af því er í blóði og vefjum', 'Það skemmir nýrun', 'Nýrun brjóta það niður', 'Það fer ekki í þvagið'], x: 'Lyfið safnast aðeins í þvaginu.', b: 'GG 1475' },
    { q: 'Hvaða ensím í bakteríunni virkjar lyfið?', o: ['NfsA', 'DHFR', 'Gýrasi', 'PBP3'], x: 'NfsA breytir lyfinu í hvarfgjörn efni.', b: 'GG 1475', r: ['nfsabygg'] },
  ],
}
