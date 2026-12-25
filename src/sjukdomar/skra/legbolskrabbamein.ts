import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c02a36', 'Legslíma'], ['#c85f66', 'Vöðvi'], ['#9a5aa4', 'Krabbameinsfruma'], ['#ffc04a', 'Estrógen'], ['#5ab0ff', 'Prógesterón'], ['#c0a868', 'Eitill']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const legbolskrabbamein: Sjukdomur = {
  id: 'legbolskrabbamein', n: 'Legbolskrabbamein', flokkur: 'krabbi', lina: 'Krabbamein sem byrjar í legslímunni', litur: '#c06a9a', leit: 'legkrabbamein krabbamein í legi legbol legslímu endometrial cancer estrógen blæðing eftir tíðahvörf hyperplasia lynch',
  hvar: {
    h: 'Í slímhúðinni innan í leginu', x: 'Hún svarar hormónum alla ævi. Annað krabbamein, leghálskrabbamein, byrjar neðar og er vegna veiru. Smelltu á stað.', b: 'Ro 686, 692',
    stadir: [
      { id: 'leg', n: 'Legbolur', p: [0, -0.7, 0.35], hl: 90, lif: ['leg'], m: 'Óvænt blæðing', an: { h: 'Slíma sem þykknar og þynnist', x: 'Estrógen lætur hana vaxa. Prógesterón stöðvar vöxtinn.', b: 'Ro 691; GG 1174' }, med: { h: 'Kirtlarnir vaxa stjórnlaust', x: 'Oftast er ofvöxtur í slímunni undanfarinn.', b: 'Ro 692' } },
      { id: 'eggjastokkar', n: 'Eggjastokkar', p: [0.5, -0.35, 0.3], hl: 90, lif: ['eggjastokkar'], m: 'Ekkert egglos', med: { h: 'Prógesterón vantar', x: 'Án eggloss myndast ekkert gulbú og estrógen er eitt að verki.', b: 'Ro 691' } },
      { id: 'fita', n: 'Fituvefur', p: [-0.6, 0.9, 0.7], hl: -90, sv: 'blettur', d: 12, m: 'Býr til estrógen', med: { h: 'Aukauppspretta', x: 'Ensímið aromatasi í fitufrumum breytir öðrum hormónum í estrógen. Þetta munar mest um eftir tíðahvörf.', b: 'Ro 691', r: ['lbk_estro'] } },
      { id: 'eitlar', n: 'Eitlar í grind', p: [-0.35, -0.6, 0.3], hl: -90, sv: 'blettur', d: 6, m: 'Fyrsti viðkomustaður', med: { h: 'Dreifist seint', x: 'Meinið berst oftast fyrst í eitla í nágrenninu og síðan lengra.', b: 'Ro 692' } },
    ],
  },
  bilun: {
    sena: 'Legbolur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Tvö hormón halda jafnvægi', x: 'Estrógen fjölgar frumunum og prógesterón hemur þær.', b: 'GG 1174' },
    sjuk: { h: 'Kirtlarnir þekkja ekki mörkin', x: 'Æxlið fyllir út í legholið, blæðir auðveldlega og getur vaxið út í vöðvann.', b: 'Ro 692' },
  },
  framvinda: {
    sena: 'Legbolur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þunn og regluleg slíma', x: 'Kirtlarnir eru stakir með stoðvef á milli.', b: 'Ro 691' },
      { n: 'Estrógen eitt', h: 'Ekkert heldur aftur af vextinum', x: 'Þetta gerist við offitu, fjölblöðrueggjastokka, egglosleysi eða estrógengjöf án prógestíns.', b: 'Ro 691; GG 1174' },
      { n: 'Ofvöxtur', h: 'Kirtlarnir þrengja hver að öðrum', x: 'Ef frumurnar eru líka afbrigðilegar verður krabbamein hjá 20–50%. Annars hjá innan við 5%.', b: 'Ro 692' },
      { n: 'Krabbamein', h: 'Blæðing segir oft til', x: 'Bremsugenið PTEN er oft óvirkt. Blæðing kemur snemma og þess vegna finnst meinið oft í tíma.', b: 'Ro 692', r: ['lbk_blaed', 'lbk_lancet'] },
      { n: 'Dreifing', h: 'Út í vöðva og eitla', x: 'Horfurnar ráðast mest af því hve langt meinið er komið.', b: 'Ro 692–693' },
    ],
    smatt: 'Um 15% eru af annarri gerð, serous. Hún tengist TP53 en ekki estrógeni, kemur í rýra slímu hjá eldri konum og dreifist fyrr.',
  },
  einkenni: [
    { id: 'blaeding', n: 'Blæðing eftir tíðahvörf', p: [0, -1.2, 0.4], x: 'Hún kemur hjá um 9 af 10 með meinið. Samt hafa flestar sem blæða ekki krabbamein.', kedja: ['Æxlið blæðir út í legholið.', 'Kirtlarnir hafa vaxið óreglulega.', 'Estrógen örvaði slímuna lengi.'], b: 'Ro 692', r: ['lbk_blaed'] },
    { id: 'reglulaus', n: 'Óregluleg blæðing', p: [0, -0.5, 0.4], x: 'Fyrir tíðahvörf sést hún á milli blæðinga eða sem mjög miklar blæðingar.', kedja: ['Þykk slíman brotnar niður á víð og dreif.', 'Prógesterón vantar.'], b: 'Ro 691' },
    { id: 'utferd', n: 'Ljósleit útferð', p: [0.05, -1.6, 0.4], x: 'Hún getur komið á undan blæðingunni.', kedja: ['Yfirborð æxlisins vætlar.', 'Afbrigðilegir kirtlar fylla legholið.'], b: 'Ro 692' },
    { id: 'thrysti', n: 'Þrýstingur í grind', p: [-0.25, -0.3, 0.45], x: 'Þetta er seint einkenni.', kedja: ['Legið stækkar.', 'Meinið vex út í vöðvann.'], b: 'Ro 692' },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Blæðing eftir tíðahvörf er alltaf skoðuð. Sýnið sker úr.', b: '558', r: ['lbk_blaed'],
    lidir: [
      { id: 'omun', n: 'Ómskoðun', heil: 'Þunn slímhúð.', x: 'Þykkt slímunnar er mæld. Þunn slíma útilokar mein ekki alveg, svo sýni er tekið ef grunur er áfram.', r: ['lbk_omun'], s: 0.5 },
      { id: 'syni', n: 'Sýni úr legslímu', heil: 'Stakir kirtlar.', x: 'Í smásjá sést hvort kirtlarnir eru þéttir og frumurnar afbrigðilegar.', b: 'Ro 691–692', s: 0.75 },
      { id: 'gerd', n: 'Gerð æxlisins', heil: 'Á ekki við.', x: 'Breytingar í POLE fylgja bestu horfunum en gallað p53 þeim verstu. Gölluð DNA-viðgerð segir til um hvort ónæmismeðferð geti virkað.', r: ['lbk_gerd'], s: 1 },
    ],
  },
  kedja: ['Estrógen án prógesteróns', 'Ofvöxtur í legslímunni', 'Krabbamein í legbol', 'Dreifing í eitla og víðar'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 3 }, { id: 'pembrolizumab', skref: 'Drápið', hlekkur: 3 }],
  inngrip: [
    { id: 'legnam', n: 'Legnám', hlekkur: 2, an: 3, med: 5, h: 'Meinið er tekið með leginu', x: 'Þetta læknar flest legbolskrabbamein því þau finnast oftast á meðan þau eru bundin við legið. Fimm ára lifun er þá um 90%.', b: 'Ro 692', r: ['lbk_lancet'] },
    { id: 'progestin', n: 'Prógestín', hlekkur: 0, an: 2, med: 6, h: 'Bremsan sem vantaði', x: 'Það líkir eftir prógesteróni og þynnir slímuna. Þess vegna er það haft með estrógeni eftir tíðahvörf ef legið er til staðar. Hver fimm ár á getnaðarvarnapillu fylgja um 24% minni hættu.', b: 'GG 1174, 1184', r: ['lbk_pillan'] },
  ],
  spurn: [
    { q: 'Hvaða hormón ýtir undir ofvöxtinn?', o: ['Estrógen', 'Insúlín', 'Prógesterón', 'Oxýtósín'], x: 'Prógesterón gerir hið gagnstæða og hemur vöxtinn.', b: 'Ro 691' },
    { q: 'Hvert er algengasta einkennið?', o: ['Blæðing eftir tíðahvörf', 'Hiti', 'Hósti', 'Kláði'], x: 'Um 91% þeirra sem greinast hafa blætt.', r: ['lbk_blaed'] },
    { q: 'Hvers vegna eykur offita hættuna?', o: ['Fituvefur býr til estrógen', 'Fita þrýstir á legið', 'Fita lokar eggjaleiðurum', 'Fita eyðir PTEN'], x: 'Ensímið heitir aromatasi.', b: 'Ro 691', r: ['lbk_estro'] },
    { q: 'Hvað er ólíkt með leghálskrabbameini?', o: ['Það er oftast vegna HPV-veiru', 'Það er í eggjastokkum', 'Það er sama meinið', 'Það er aðeins í körlum'], x: 'Legbolskrabbamein tengist hormónum en leghálskrabbamein veirusmiti.', b: 'Ro 686, 692' },
  ],
  visb: ['Oftast kem ég eftir sextugt.', 'Fituvefur getur ýtt undir mig.', 'Estrógen hefur verið eitt að verki.', 'Blæðing eftir tíðahvörf kom upp um mig.'],
}
