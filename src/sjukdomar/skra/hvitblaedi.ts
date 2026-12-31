import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#9a6ae8', 'Sprengifruma'], ['#ee8a86', 'Forveri rauðkorna'], ['#f2e6c4', 'Kyrningur'], ['#9cc4f0', 'Eitilfruma'], ['#d0242c', 'Rauðkorn'], ['#ffd87a', 'Blóðflaga']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const hvitblaedi: Sjukdomur = {
  id: 'hvitblaedi', n: 'Bráðahvítblæði', flokkur: 'krabbi', lina: 'Frumur sem neita að þroskast', litur: '#a87af0', leit: 'leukemia all aml blóðkrabbamein beinmergur sprengifrumur börn hvít blóðkorn',
  iBlodi: true,
  hvar: {
    h: 'Í beinmergnum', x: 'Krabbameinið byrjar þar sem blóðfrumurnar verða til. Smelltu á stað.', b: '347; Ro 430, 431',
    stadir: [
      { id: 'mergur', n: 'Beinmergur', p: [0.95, -2.3, 0.2], hl: 90, lif: ['beinmergur'], d: 8, m: 'Upptökin', an: { h: 'Blóðfrumuverksmiðja', x: 'Hér verða til rauðkorn, hvítkorn og blóðflögur.', b: '336' }, med: { h: 'Fyllist af óþroskuðum frumum', x: 'Þær ryðja venjulegum frumum burt.', b: 'Ro 431' } },
      { id: 'milta', n: 'Milta', p: [1.1, 2.7, 0], hl: 90, lif: ['milta'], d: 8, m: 'Stækkar', med: { h: 'Frumur safnast fyrir', x: 'Milta, lifur og eitlar geta stækkað.', b: '347; Ro 431' } },
      { id: 'heili', n: 'Heilahimnur', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Stundum', med: { h: 'Höfuðverkur og uppköst', x: 'Frumur geta sest á heilahimnurnar, oftar hjá börnum en fullorðnum.', b: 'Ro 431' } },
    ],
  },
  bilun: {
    sena: 'Mergurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Allar gerðir þroskast', x: 'Fullþroskaðar frumur fara jafnt og þétt út í blóðið.', b: '336' },
    sjuk: { h: 'Mergurinn er fullur', x: 'Óþroskaðar sprengifrumur taka plássið. Of fá rauðkorn, blóðflögur og daufkyrningar verða til.', b: 'Ro 431' },
  },
  framvinda: {
    sena: 'Mergurinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jafnvægi', x: 'Forverar skipta sér, þroskast og fara út í blóðið.', b: '336' },
      { n: 'Stökkbreyting', h: 'Þroskinn stöðvast', x: 'Genin sem stýra þroska forverans bila. Hann situr fastur sem óþroskuð fruma.', b: 'Ro 431' },
      { n: 'Fjölgun', h: 'Hún skiptir sér áfram', x: 'Aðrar stökkbreytingar láta frumuna fjölga sér án vaxtarboða.', b: 'Ro 431' },
      { n: 'Þrengsli', h: 'Hinar víkja', x: 'Sprengifrumurnar ryðja venjulegum forverum burt og bæla þá.', b: 'Ro 431' },
      { n: 'Mergbilun', h: 'Blóðið tæmist', x: 'Það vantar rauðkorn, blóðflögur og daufkyrninga. Þaðan koma einkennin.', b: 'Ro 431' },
    ],
    smatt: 'Myndin á við bráðahvítblæði. Langvinnt hvítblæði er annar sjúkdómur og þróast oftast hægar.',
  },
  einkenni: [
    { id: 'threyta', n: 'Þreyta og fölvi', p: [0.1, 6.4, 0.8], x: 'Kemur oftast fram á fáum vikum eða mánuðum.', kedja: ['Of lítið súrefni berst um líkamann.', 'Rauðkornin eru fá.', 'Mergurinn er fullur af sprengifrumum.'], b: '347; Ro 431' },
    { id: 'syking', n: 'Hiti og sýkingar', p: [0.05, 5.6, 0.6], x: 'Sýkingar koma aftur og aftur.', kedja: ['Varnirnar eru veikar.', 'Daufkyrningar eru fáir.', 'Forverar þeirra komast ekki að í mergnum.'], b: '347; Ro 431' },
    { id: 'mar', n: 'Marblettir og blóðnasir', p: [2.2, 1.15, 0.35], x: 'Litlar blæðingar sjást líka í húð og tannholdi.', kedja: ['Blóðið storknar illa.', 'Blóðflögur eru fáar.', 'Stórkjörnungum hefur fækkað.'], b: '347; Ro 431' },
    { id: 'bein', n: 'Verkir í beinum', p: [0.95, -2.3, 0.2], x: 'Algengt hjá börnum.', kedja: ['Beinhimnan er ert.', 'Mergurinn þenst út.', 'Sprengifrumum fjölgar.'], b: 'Ro 431' },
  ],
  maeling: {
    h: 'Hvað sýna blóð og mergur?', x: 'Greiningin byggist á því að finna sprengifrumur.', b: 'Ro 431',
    lidir: [
      { id: 'mergur', n: 'Mergsýni', heil: 'Forverar af öllum gerðum.', x: 'Í bráðaeitilfrumuhvítblæði eru sprengifrumur meira en fjórðungur frumnanna.', b: 'Ro 431', s: 1 },
      { id: 'flogur', n: 'Blóðflögur', heil: '150.000 til 400.000 í hverjum míkrólítra.', x: 'Oftast færri en 100.000.', b: '341; Ro 431', s: 1 },
      { id: 'hvit', n: 'Hvít blóðkorn', heil: '5.000 til 10.000 í hverjum míkrólítra.', x: 'Geta verið fleiri en 100.000. Hjá um helmingi eru þau þó færri en 10.000.', b: '340; Ro 431', s: 0.75 },
    ],
  },
  kedja: ['Forveri blóðfrumu stökkbreytist', 'Hann skiptir sér en þroskast ekki', 'Mergurinn fyllist', 'Það vantar heilbrigðar blóðfrumur'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 1 }],
  spurn: [
    { q: 'Hvað einkennir sprengifrumurnar?', o: ['Þær skipta sér en þroskast ekki', 'Þær þroskast of hratt', 'Þær skipta sér aldrei', 'Þær eru stækkuð rauðkorn'], x: 'Þroskastöðvunin er kjarninn í sjúkdómnum.', b: 'Ro 431' },
    { q: 'Hvers vegna fær fólk marbletti?', o: ['Það vantar blóðflögur', 'Það vantar járn', 'Æðarnar eru stíflaðar', 'Blóðið er of þykkt'], x: 'Mergurinn býr til of fáar.', b: '347; Ro 431' },
    { q: 'Er fjöldi hvítra blóðkorna alltaf mjög hár?', o: ['Nei, oft er hann undir 10.000', 'Já, alltaf yfir 100.000', 'Já, annars er þetta ekki hvítblæði', 'Nei, hann er alltaf núll'], x: 'Þess vegna þarf stundum mergsýni.', b: 'Ro 431' },
    { q: 'Hvert er markmið meðferðarinnar?', o: ['Að fækka sprengifrumum svo mergurinn nái sér', 'Að auka fjölda sprengifrumna', 'Að fjarlægja öll beinin', 'Að þynna blóðið'], x: 'Um 90% barna og unglinga með eitilfrumugerðina eru á lífi fimm árum eftir greiningu.', r: ['hunger12'] },
  ],
  visb: ['Barn er óvenju þreytt og fölt.', 'Það fær hita aftur og aftur og er með verki í fótleggjum.', 'Marblettir koma án skýringar.', 'Óþroskaðar frumur fylla beinmerginn.'],
}
