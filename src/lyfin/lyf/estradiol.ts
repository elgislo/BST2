import { HOFUD, MAGI, LAERI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const estradiol: Lyfjagogn = {
  id: 'estradiol', n: 'Estradíól', efni: 'Estradíól', serheiti: ['Estrogel', 'Vagifem'], flokkur: 'hormon', lina: 'Hormónameðferð við tíðahvörf', litur: '#ff8fc0', form: { virkt: 'Estradíól', ovirkt: 'Niðurbrotsefni' },
  ferd: [
    { ...munnur('Tafla, plástur, gel eða hringur', 'Sama hormón og eggjastokkarnir búa til. Þegar þeir hætta við tíðahvörf kemur lyfið í stað þess sem vantar.', undefined), b: 'GG 1173; RD 458' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fituleysanlegt og fer vel inn', x: 'Í töflunum er duftið malað mjög fínt. Þá er yfirborðið stórt og hormónið smýgur hratt gegnum þarmavegginn.', b: 'GG 1173', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Mikið brotnar niður strax', x: 'Lifrin breytir estradíóli hratt í veikara estrón. Plástur og gel fara fram hjá lifrinni og gefa jafnara magn í blóði. Pillan notar etinýlestradíól, sem lifrin ræður illa við.', b: 'GG 1173, 1174', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { ...hjarta(' Mest af hormóninu hangir á SHBG og albúmíni. Aðeins það sem er laust kemst inn í frumurnar.'), b: '367; GG 1174' },
    { id: 'heili', n: 'Heili og vefir', h: 'Inn í kjarna frumunnar', x: 'Estradíól smýgur gegnum frumuhimnuna og sest á viðtaka í kjarnanum. Viðtakarnir eru meðal annars í undirstúku, beinum, leggöngum og legi.', b: 'GG 1172; RD 458', vegur: 'heiladingull', fra: 'virkt', til: 'virkt', lif: ['undirstuka', 'leg'] },
    { id: 'nyru', n: 'Út aftur', h: 'Hringferð um gallið', x: 'Lifrin festir sykur eða súlfat á niðurbrotsefnin. Hluti fer með galli í þarmana, þar sem bakteríur losa hann aftur og hormónið er tekið upp á ný. Afgangurinn fer með þvagi, mest sem estríól.', b: 'GG 1174', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónið kveikir á genum', x: 'Estradíól sest í vasa estrógenviðtakans. Lítill gormur leggst yfir það eins og lok og myndar gróp fyrir hjálparprótein. Tveir viðtakar setjast saman á DNA og fruman les genin sem estrógen stýrir.', b: 'GG 1172; RD 458', r: ['tamestr', 'tamrofi'], an: ['Viðtakinn bíður tómur', 'Eftir tíðahvörf er lítið estrógen í blóði. Viðtakarnir standa þá auðir og genin sem estrógen stýrir eru lesin minna.', 'GG 1172; RD 460'], lykill: [['#ffd24a', 'Estradíól'], ['#7ce0ff', 'RNA, afrit af geni']], smatt: 'Raunveruleg bygging þess hluta estrógenviðtakans sem heldur í hormónið. Aðeins annar viðtakinn í parinu sést. DNA og hin próteinin eru einfölduð.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'estradiol', teg: 'kjarni', fylgd: true, skali: 0.86, y: 0.95, litir: ['#c987b0', '#6e3560', '#f4d0e6'], n: ['Estrógenviðtaki', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['Estradíól', 60], inni: 'Kjarni frumunnar' },
  ahrif: [
    { id: 'hitakof', n: 'Hitakóf', p: [0.05, 6.55, 0.2], hl: 80, lif: ['undirstuka'], d: 8, m: 'Hitakófin dvína', an: { h: 'Hitastjórnin fer úr skorðum', x: 'Þegar eggjastokkarnir hætta fá flestar konur hitakóf, svita og kuldahroll á víxl.', b: 'GG 1175; RD 460' }, med: { h: 'Ekkert lyf virkar betur á hitakóf', x: 'Í mörgum konum dvína kófin sjálf á nokkrum árum.', b: 'GG 1175' } },
    { id: 'bein', n: 'Bein', p: [0.02, 1.6, -0.3], hl: 90, sv: 'blettur', d: 9, m: 'Beinið þynnist hægar', an: { h: 'Niðurbrotið eykst', x: 'Estrógen heldur aftur af frumunum sem brjóta beinið niður. Án þess þynnast beinin og brotna auðveldar.', b: 'GG 1175, 1176' }, med: { h: 'Færri beinbrot', x: 'Lyfið dregur úr niðurbroti og ver því beinin betur en það byggir þau upp. Þegar töku lýkur fer beinið aftur að þynnast.', b: 'GG 1176' } },
    { id: 'leggong', n: 'Leggöng og þvagrás', p: [0, -0.35, 0.85], hl: 70, d: 8, m: 'Slímhúðin styrkist', an: { h: 'Slímhúðin þynnist', x: 'Þurrkur, kláði, sársauki við samfarir og tíð þvaglát fylgja oft tíðahvörfum.', b: 'GG 1176' }, med: { h: 'Hægt að bera lyfið beint á', x: 'Krem, hringur eða tafla í leggöng virka á staðnum. Eitthvað fer samt út í blóðið.', b: 'GG 1173, 1176' } },
    { id: 'kolesterol', n: 'Blóðfita', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'HDL hækkar', med: { h: 'Lifrin breytir blóðfitunni', x: 'HDL hækkar en þríglýseríð geta hækkað aðeins. Í stórum tilraunum varði það ekki eldri konur gegn hjartasjúkdómum.', b: 'GG 1175, 1176; RD 458' } },
  ],
  auka: [
    { id: 'leg', n: 'Krabbamein í legslímu', p: [-0.1, -0.1, 0.25], tala: '5 til 15 sinnum algengara', h: 'Estrógen eitt lætur slímhúðina vaxa', x: 'Konur sem hafa leg fá því líka prógestín. Það kemur í veg fyrir aukninguna.', b: 'GG 1174' },
    { id: 'tappi', n: 'Blóðtappi og heilaslag', p: LAERI, alv: true, tala: 'Um 8 fleiri af 10.000', hopur: 'Eldri konur á estrógeni og prógestíni í bandarískri tilraun (WHI). Lungnablóðrek jókst álíka.', h: 'Estrógen eykur storknun', x: 'Hættan er mest hjá konum sem reykja líka. Plástur fer fram hjá lifrinni og ætti því að hafa minni áhrif á storkuprótein.', b: 'GG 1173, 1175; RD 458' },
    { id: 'brjost', n: 'Brjóstakrabbamein', p: [0.45, 3.95, 0.95], alv: true, tala: 'Um 6 fleiri af 1.000', hopur: 'Konur á estrógeni og prógestíni í 3 ár eða lengur (WHI). Hjá konum án legs á estrógeni einu jókst það ekki.', h: 'Prógestínið skiptir mestu', x: 'Aukningin virðist hverfa um fimm árum eftir að töku lýkur.', b: 'GG 1174' },
    { id: 'gall', n: 'Gallsteinar', p: [-0.45, 2.55, 0.7], tala: '2 til 3 sinnum algengara', h: 'Meira kólesteról í galli', x: 'Estrógen eykur kólesteról í gallinu og þá falla steinar frekar út.', b: 'GG 1175' },
    { id: 'ogledi', n: 'Ógleði og eymsli', p: MAGI, h: 'Oft í byrjun', x: 'Ógleði líður oft hjá. Brjóstin geta orðið aum og bjúgur myndast.', b: 'GG 1175' },
    { id: 'migreni', n: 'Mígreni', p: HOFUD, h: 'Getur versnað', x: 'Hjá sumum konum veldur estrógen slæmu mígreni.', b: 'GG 1175' },
  ],
  spurn: [
    { q: 'Hvar er estrógenviðtakinn?', o: ['Inni í frumunni, í kjarnanum', 'Utan á frumuhimnunni eingöngu', 'Í blóðvökvanum', 'Í lifrarensímum'], x: 'Hormónið smýgur gegnum himnuna og viðtakinn stýrir genum.', b: 'GG 1172; RD 458' },
    { q: 'Af hverju fá konur með leg líka prógestín?', o: ['Estrógen eitt eykur hættu á krabbameini í legslímu', 'Prógestín bætir frásog estradíóls', 'Prógestín minnkar hitakóf meira', 'Estrógen virkar ekki án þess'], x: 'Prógestínið kemur í veg fyrir að slímhúðin vaxi stjórnlaust.', b: 'GG 1174' },
    { q: 'Hvers vegna gefur plástur jafnara magn en tafla?', o: ['Hormónið fer fram hjá lifrinni', 'Plásturinn inniheldur annað hormón', 'Húðin breytir því í estríól', 'Nýrun skilja það ekki út'], x: 'Taflan fer fyrst um portæðina til lifrarinnar.', b: 'GG 1173' },
  ],
}
