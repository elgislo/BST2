import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d8c0a0', 'Hornlag'], ['#8fd0a0', 'Sveppaþráður'], ['#e6e08a', 'Gró'], ['#dc9480', 'Lifandi yfirhúð'], ['#b8a0e8', 'Daufkyrningur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const fotsveppur: Sjukdomur = {
  id: 'fotsveppur', n: 'Fótsveppur', flokkur: 'syking', lina: 'Sveppur lifir á dauðri húð á milli tánna', litur: '#9ac8a0', leit: 'sveppur tinea pedis húðsveppur tær kláði athlete naglsveppur trichophyton terbínafín fótur sveppasýking',
  hvar: {
    h: 'Í dauðri húð á fótum', x: 'Sveppurinn lifir á keratíni í hornlagi, nöglum og hári. Smelltu á stað.', b: 'Ro 316, 857',
    stadir: [
      { id: 'taer', n: 'Á milli tánna', p: [1.05, -8.9, 1.1], hl: 90, sv: 'blettur', m: 'Rakur staður', an: { h: 'Þurr húð', x: 'Heilt og þurrt hornlag er erfitt fyrir gróin.', r: ['fot_hysill', 'fot_djup'] }, med: { h: 'Kláði og sprungur', x: 'Raki á milli tánna hjálpar sveppnum að vaxa. Húðin flagnar og springur.', b: 'Ro 857', r: ['fot_hysill', 'fot_yfirlit'] } },
      { id: 'il', n: 'Il og jaðar', p: [1.15, -8.5, 0.1], hl: 90, sv: 'blettur', m: 'Þurrt hreistur', med: { h: 'Þykk og flagnandi húð', x: 'Í öðru formi þykknar húðin á ilinni og jöðrunum, eins og mokkasína í laginu.', r: ['fot_yfirlit'] } },
      { id: 'fotleggur', n: 'Fótleggur', p: [0.95, -6.6, 0.25], hl: 90, sv: 'blettur', m: 'Bakteríur komast inn', med: { h: 'Netjubólga', x: 'Sprungur á milli tánna geta hleypt bakteríum inn. Bakteríusýking í fótlegg var um þrefalt líklegri.', r: ['fot_netjubolga'] } },
    ],
  },
  bilun: {
    sena: 'Fotsveppurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hornlagið er þétt', x: 'Dauðar frumur fullar af keratíni raðast eins og þakskífur og flagna jafnt og þétt af.', b: '96' },
    sjuk: { h: 'Þræðir vaxa á milli frumnanna', x: 'Sveppurinn losar ensím sem leysa upp keratín. Svo nærist hann á því.', b: 'Ro 316', r: ['fot_flokk'] },
  },
  framvinda: {
    sena: 'Fotsveppurinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þurrt og þétt', x: 'Frumur flagna af og taka gróin með sér.', b: '96' },
      { n: 'Smit', h: 'Gró festast við húðina', x: 'Þau berast með húðflögum og geta lifað í þeim í meira en hálft ár. Festing tekur nokkrar klst.', b: 'RD 366', r: ['fot_flokk', 'fot_hysill'] },
      { n: 'Spírun', h: 'Þræðir vaxa inn', x: 'Gróin spíra innan sólarhrings. Þræðirnir leysa upp keratín.', r: ['fot_flokk', 'fot_hysill'] },
      { n: 'Bólga', h: 'Kláði, roði og flögnun', x: 'Sveppurinn fer sjaldan niður í lifandi húð. Líkaminn bregst samt við og sendir hvítfrumur.', b: 'Ro 857; Ja 44', r: ['fot_hysill'] },
      { n: 'Útbreiðsla', h: 'Sprungur og neglur', x: 'Sveppurinn getur farið í neglur. Þar er erfiðara að losna við hann.', b: 'Ro 316; RD 366', r: ['fot_nogl', 'fot_netjubolga'] },
    ],
    smatt: 'Fólk með sykursýki þarf að láta skoða sár og sprungur á fótum fljótt.',
  },
  einkenni: [
    { id: 'kladi', n: 'Kláði á milli tánna', p: [1.05, -8.9, 1.15], x: 'Húðin verður líka rauð.', kedja: ['Bólga ertir húðina.', 'Húðfrumur senda bólguboð og hvítfrumur koma.', 'Efni frá sveppnum berast niður í lifandi yfirhúð.', 'Sveppaþræðir vaxa í hornlaginu.'], b: 'Ro 857', r: ['fot_hysill'] },
    { id: 'flagnar', n: 'Húðin flagnar og springur', p: [1.1, -8.85, 0.9], x: 'Algengasta formið er á milli tánna.', kedja: ['Hornlagið heldur ekki lengur saman.', 'Ensím leysa upp keratín.', 'Sveppurinn nærist á keratíninu.'], b: 'Ro 316', r: ['fot_flokk', 'fot_yfirlit'] },
    { id: 'nogl', n: 'Þykk og gulleit nögl', p: [0.9, -8.9, 1.2], x: 'Naglsveppur fylgir oft fótsvepp.', kedja: ['Nöglin er úr keratíni og sveppurinn étur sig inn í hana.', 'Sveppurinn berst úr húðinni í kring.', 'Fótsveppur er fyrir á sama fæti.'], b: 'Ro 316', r: ['fot_nogl'] },
  ],
  maeling: {
    h: 'Hvernig þekkist hann?', x: 'Útlitið eitt getur blekkt. Exem og sóri geta litið eins út.', b: 'Ro 857', r: ['fot_yfirlit'],
    lidir: [
      { id: 'skaf', n: 'Húðskaf í smásjá', heil: 'Aðeins húðflögur.', x: 'Smávegis hreistur er skafið af jaðri blettsins og leyst upp með lút. Þá sjást þræðirnir.', r: ['fot_yfirlit'], s: 0.7 },
      { id: 'raektun', n: 'Ræktun', heil: 'Enginn húðsveppur vex.', x: 'Hún sýnir hvaða tegund þetta er. Trichophyton rubrum er algengust.', b: 'Ja 44', r: ['fot_yfirlit'], s: 0.8 },
      { id: 'dna', n: 'DNA-próf', heil: 'Ekkert DNA úr húðsvepp.', x: 'Það finnur erfðaefni sveppsins í skafinu án ræktunar.', r: ['fot_yfirlit'], s: 0.8 },
    ],
  },
  kedja: ['Gró festast í raka', 'Þræðir vaxa í hornlaginu', 'Keratín leysist upp', 'Bólga og sprungur'],
  lyf: [{ id: 'flukonazol', skref: 'Himnan', hlekkur: 1 }],
  inngrip: [
    { id: 'terbinafin', n: 'Krem með terbínafíni', hlekkur: 1, an: 3, med: 5, h: 'Himna sveppsins gefur sig', x: 'Lyfið stöðvar ensím sem sveppurinn þarf til að búa til ergósteról. Himnan veikist og fituefni hleðst upp í frumunni.', b: 'GG 1586, 1588; RD 691–692', r: ['fot_krem'] },
    { id: 'thurrt', n: 'Þurrar tær', hlekkur: 0, an: 1, med: 6, h: 'Gróin spíra síður', x: 'Gróin þurfa raka til að spíra. Þess vegna skiptir máli að þurrka á milli tánna.', r: ['fot_hysill', 'fot_djup'] },
  ],
  spurn: [
    { q: 'Á hverju lifir fótsveppur?', o: ['Keratíni í dauðri húð', 'Sykri í blóði', 'Fitu undir húðinni', 'Svita'], x: 'Hann finnst því í hornlagi, nöglum og hári.', b: 'Ro 316' },
    { q: 'Hvers vegna eru tærnar algengur staður?', o: ['Þar safnast raki', 'Þar er ekkert hornlag', 'Þar vantar T-frumur', 'Þar er blóðið súrara'], x: 'Raki hjálpar gróum að spíra.', r: ['fot_hysill'] },
    { q: 'Hvað vantar í himnu sveppsins þegar terbínafín er notað?', o: ['Ergósteról', 'Kólesteról', 'Keratín', 'Kollagen'], x: 'Okkar frumur nota kólesteról í staðinn.', b: 'GG 1586; RD 691' },
    { q: 'Hvers vegna getur fótsveppur leitt til bakteríusýkingar?', o: ['Bakteríur komast inn um sprungur', 'Sveppurinn breytist í bakteríu', 'Sveppurinn eyðir öllum mótefnum', 'Bakteríur lifa inni í sveppnum'], x: 'Heil húð er vörn gegn bakteríum.', r: ['fot_netjubolga'] },
  ],
  visb: ['Hann berst með húðflögum og hlutum sem fólk deilir.', 'Hann nærist á keratíni.', 'Það klæjar á milli tánna.', 'Sveppur í húðinni á fótum.'],
}
