import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#4ad0c0', 'HPV-veira'], ['#e8a898', 'Heil fruma'], ['#b57ab8', 'Breytt fruma'], ['#ffd24a', 'Grunnhimna'], ['#6aa0e0', 'Eitilfruma'], ['#ffb24a', 'Mótefni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const leghalskrabbamein: Sjukdomur = {
  id: 'leghalskrabbamein', n: 'Leghálskrabbamein', flokkur: 'krabbi', lina: 'Veira slekkur á bremsum frumunnar og breytingin tekur mörg ár', litur: '#c58ad0', leit: 'HPV vörtuveira legháls frumubreytingar forstig skimun leghálsstrok bólusetning keiluskurður krabbamein cervix',
  hvar: {
    h: 'Neðst í leginu', x: 'Krabbameinið byrjar oftast þar sem tvær gerðir þekju mætast í leghálsinum. Smelltu á stað.', b: 'Ro 685; 560',
    stadir: [
      { id: 'leghals', n: 'Legháls', p: [0.02, -0.65, 0.6], hl: 90, sv: 'blettur', m: 'Hér byrjar það', an: { h: 'Mót tveggja þekja', x: 'Slétt flöguþekja leggangamegin mætir háum slímfrumum ofar.', b: 'Ro 685' }, med: { h: 'Viðkvæmt svæði', x: 'Hér eru óþroskaðar frumur nálægt yfirborðinu. HPV kemst auðveldlega í þær.', b: 'Ro 685–686' } },
      { id: 'eitlar', n: 'Eitlar í grindarholi', p: [0.55, 0.4, 0.4], hl: 90, sv: 'blettur', m: 'Dreifing', med: { h: 'Hingað getur það dreifst', x: 'Líkur á dreifingu aukast þegar meinið vex dýpra en þrjá millimetra.', b: 'Ro 688' } },
      { id: 'blara', n: 'Þvagblaðra', p: [0.1, -0.12, 0.85], hl: 90, lif: ['thvagbladra'], m: 'Næsti nágranni', med: { h: 'Rétt framan við leghálsinn', x: 'Langt gengið mein getur vaxið út fyrir leghálsinn og lokað þvagleiðurum.', b: 'Ro 688' } },
    ],
  },
  bilun: {
    sena: 'Leghalsthekja', horn: HORN, lykill: LYKILL,
    heil: { h: 'Frumur skipta sér aðeins neðst', x: 'Þær þroskast og fletjast út á leiðinni upp. Kjarninn minnkar um leið.', b: 'Ro 687' },
    sjuk: { h: 'Bremsurnar eru óvirkar', x: 'Tvö prótein veirunnar, E6 og E7, taka p53 og Rb úr umferð. Þá skipta frumur sér í öllum lögum.', b: 'Ro 686–687' },
  },
  framvinda: {
    sena: 'Leghalsthekja', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Regluleg lög', x: 'Grunnhimnan skilur þekjuna frá vefnum undir.', b: 'Ro 687' },
      { n: 'HPV-smit', h: 'Veiran fer í grunnfrumurnar', x: 'Hún smitast við kynlíf. Ónæmiskerfið hreinsar hana oftast burt.', b: 'Ro 686; 561' },
      { n: 'Vægar', h: 'Vægar breytingar', x: 'Um 60% þeirra hverfa af sjálfu sér, 30% standa í stað og 10% versna.', b: 'Ro 686–687' },
      { n: 'Miklar', h: 'Miklar breytingar', x: 'Þetta er forstig, ekki krabbamein. Um 10% þeirra verða að krabbameini á tíu árum. Hættan vex með tímanum: án fullrar meðferðar fengu 31 af hverjum 100 konum með mestu breytingarnar krabbamein innan 30 ára.', b: 'Ro 686–687', r: ['mccredie08'] },
      { n: 'Krabbamein', h: 'Frumur fara í gegnum grunnhimnuna', x: 'Nú komast þær að æðum og geta dreift sér. Þetta er algengast um 45 ára aldur.', b: 'Ro 686–688' },
    ],
    smatt: 'HPV-smit er mjög algengt og fæst þeirra sem smitast fá krabbamein. Veiran dugar ekki ein. Fleiri breytingar verða í erfðaefninu fyrst.',
  },
  einkenni: [
    { id: 'ekkert', n: 'Engin einkenni', p: [0.02, -0.5, 0.75], x: 'Forstig finnst ekki. Þess vegna er skimað.', kedja: ['Ekkert blæðir og ekkert er aumt.', 'Breyttu frumurnar halda sig ofan við grunnhimnuna.', 'HPV breytir frumunum hægt.'], b: 'Ro 686–687' },
    { id: 'blaeding', n: 'Blæðing', p: [0.02, -0.85, 0.75], x: 'Hún getur komið á milli blæðinga eða eftir kynlíf.', kedja: ['Yfirborðið verður viðkvæmt og æðar rofna.', 'Meinið vex í gegnum þekjuna og vefinn.', 'Frumurnar skipta sér án hemils.', 'E6 og E7 úr HPV taka bremsurnar úr sambandi.'], b: 'Ro 686; 561' },
    { id: 'thvag', n: 'Erfiðleikar við þvaglát', p: [0.1, -0.2, 0.9], x: 'Þeir fylgja langt gengnu meini.', kedja: ['Þvagleiðarar eða þvagblaðra þrengjast.', 'Meinið vex út í vefinn í kring.', 'Frumurnar komust út fyrir leghálsinn.'], b: 'Ro 688' },
  ],
  maeling: {
    h: 'Hvernig finnast breytingarnar?', x: 'Skimun finnur þær mörgum árum áður en krabbamein verður til.', b: 'Ro 686–687',
    lidir: [
      { id: 'hpv', n: 'HPV-próf', heil: 'Engin hááhættuveira finnst.', x: 'Tvær gerðir, HPV 16 og 18, valda um 77% leghálskrabbameina.', r: ['wei24'], s: 1 },
      { id: 'strok', n: 'Frumustrok', heil: 'Flatar frumur með litla kjarna.', x: 'Frumur eru teknar af leghálsinum og skoðaðar í smásjá. Stórir og dökkir kjarnar eru merki um breytingar.', b: 'Ro 687', s: 0.8 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Breytingar ná hvergi upp í þekjuna.', x: 'Sýnið sýnir hve mörg lög eru breytt og hvort grunnhimnan er heil.', b: 'Ro 687', s: 1 },
    ],
  },
  kedja: ['HPV sest að í grunnfrumum', 'E6 og E7 slökkva á bremsum', 'Breyttar frumur fylla þekjuna', 'Vöxtur í gegnum grunnhimnuna'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 3 }],
  inngrip: [
    { id: 'bolusetning', n: 'Bólusetning', hlekkur: 0, an: 1, med: 6, h: 'Mótefnin bíða eftir veirunni', x: 'Hjá stúlkum sem fengu hana 12 til 13 ára í Englandi varð leghálskrabbamein 84% sjaldgæfara. Hún læknar ekki smit sem er komið.', b: 'Ro 687', r: ['leg_bol'] },
    { id: 'keila', n: 'Keiluskurður', hlekkur: 2, an: 3, med: 5, h: 'Breytta svæðið er tekið', x: 'Keilulaga biti með breyttu frumunum er fjarlægður. Afgangurinn af leghálsinum er skilinn eftir.', b: 'Ro 688; 561' },
  ],
  spurn: [
    { q: 'Hvað gera E6 og E7 úr HPV?', o: ['Taka p53 og Rb úr umferð', 'Loka æðum í leghálsi', 'Eyða grunnhimnunni beint', 'Búa til mótefni'], x: 'Bæði próteinin hemja annars frumuskiptingu.', b: 'Ro 686' },
    { q: 'Hvenær verður forstig að krabbameini?', o: ['Þegar frumur fara í gegnum grunnhimnuna', 'Þegar HPV finnst', 'Þegar neðsti þriðjungurinn breytist', 'Þegar kjarnar minnka'], x: 'Fram að því komast frumurnar ekki að æðum.', b: 'Ro 687–688' },
    { q: 'Hvað verður oftast um vægar breytingar?', o: ['Þær hverfa af sjálfu sér', 'Þær verða að krabbameini', 'Þær dreifast í eitla', 'Þær valda blæðingu strax'], x: 'Um 60% hverfa og um 10% versna.', b: 'Ro 686' },
    { q: 'Af hverju er skimað þótt fólk sé bólusett?', o: ['Bóluefnið ver ekki gegn öllum gerðum HPV', 'Bóluefnið veldur frumubreytingum', 'Bóluefnið virkar í eitt ár', 'Skimun kemur í stað ónæmis'], x: 'Sumir eru líka smitaðir áður en þeir fá bóluefnið.', b: 'Ro 687' },
  ],
  visb: ['Þetta byrjar sem einkennalaust veirusmit.', 'Forstigið getur staðið árum saman.', 'Bólusetning og skimun koma í veg fyrir flest tilfelli.', 'Breyttar frumur neðst í leginu.'],
}
