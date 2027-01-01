import type { Lyfjagogn } from '../gerd'
import { munnur, hjarta } from '../gogn'

const LYF = '#f4d020'

export const riboflavin: Lyfjagogn = {
  id: 'riboflavin', n: 'B2-vítamín', efni: 'Ríbóflavín (B2-vítamín)', flokkur: 'melting', lina: 'Skortur á B2-vítamíni', litur: LYF,
  ferd: [
    { ...munnur('Tafla', 'Ríbóflavín er vatnsleysanlegt vítamín. Líkaminn geymir lítið af B-vítamínum.'), b: 'Gu 852' },
    hjarta(),
    { id: 'vefir', n: 'Frumurnar', h: 'Verður að FMN og FAD', x: 'Í vefjunum tengist ríbóflavín fosfórsýru og verður að tveimur hjálparensímum, FMN og FAD.', b: 'Gu 854', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'orka', n: 'Hvatberarnir', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 8, m: 'Orkan kemst alla leið', an: { h: 'Orkuvinnslan hægist', x: 'Vægur skortur veldur meltingartruflunum, sviða í húð og augum, sprungum í munnvikum, höfuðverk og depurð.', b: 'Gu 854' }, med: { h: 'Ber vetni til súrefnisins', x: 'FMN og FAD taka við vetni frá NAD og skila því áfram í hvatberunum þar sem það sameinast súrefni og orka losnar.', b: 'Gu 854' } },
    { id: 'munn', n: 'Munnurinn', p: [0.05, 6.4, 0.75], hl: 90, lif: ['tunga'], m: 'Munnvikin gróa', an: { h: 'Sjaldan einn', x: 'Skortur á B2 fylgir oft skorti á þíamíni eða níasíni, til dæmis í pellagru og taugakröm.', b: 'Gu 854' }, med: { h: 'Skortinum bætt upp', x: 'Þegar B2 bætist við geta frumurnar aftur búið til FMN og FAD.', b: 'Gu 854' } },
  ],
  auka: [
    { id: 'engin', n: 'Aukaverkanir', p: [0.6, 1.1, 0.9], tala: 'Ekki þekktar', h: 'Umframmagn skaðar ekki', x: 'Ekki er vitað um eitrun af of miklu ríbóflavíni.', b: 'Go 654' },
  ],
  spurn: [
    { q: 'Hvað verður úr ríbóflavíni í frumunum?', o: ['FMN og FAD', 'NAD og NADP', 'Kóensím A', 'Þíamínpýrófosfat'], x: 'Þau bera vetni í hvatberunum.', b: 'Gu 854' },
    { q: 'Hvaða einkenni fylgja vægum B2-skorti?', o: ['Sprungur í munnvikum og sviði í augum', 'Náttblinda', 'Blæðingar í tannholdi', 'Krampar'], x: 'Skorturinn er oftast vægur hjá fólki.', b: 'Gu 854' },
  ],
}
