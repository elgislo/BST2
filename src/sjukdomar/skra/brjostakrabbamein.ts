import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f4b0ba', 'Þekjufruma'], ['#c04a8a', 'Krabbameinsfruma'], ['#8ad0d8', 'Grunnhimna'], ['#ffd24a', 'Estrógen'], ['#8fd8a8', 'Sogæð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const brjostakrabbamein: Sjukdomur = {
  id: 'brjostakrabbamein', n: 'Brjóstakrabbamein', flokkur: 'krabbi', lina: 'Frumur í mjólkurgangi brjótast út', litur: '#e87ab0', leit: 'breast cancer brjóst hnútur brjóstaskimun brjóstamynd brca her2 estrógen tamoxifen krabbamein',
  hvar: {
    h: 'Byrjar oftast í mjólkurgangi', x: 'Um ein af hverjum átta konum í Bandaríkjunum fær þetta mein á ævinni. Karlar geta líka fengið það en það er sjaldgæft. Smelltu á stað.', b: 'Ro 708, 710, 714',
    stadir: [
      { id: 'brjost', n: 'Brjóst', p: [0.95, 3.68, 0.9], hl: 90, sv: 'blettur', d: 8, m: 'Upptökin', an: { h: 'Gangar og kirtlar', x: 'Kirtlarnir búa til mjólk og gangarnir flytja hana út í geirvörtuna.', b: 'Gu 1014' }, med: { h: 'Efst og utanvert', x: 'Um helmingur meina er í efri ytri hluta brjóstsins.', b: 'Ro 710' } },
      { id: 'eitlar', n: 'Eitlar í holhönd', p: [1.6, 4.3, 0.2], hl: 90, sv: 'blettur', d: 8, m: 'Fyrsti viðkomustaður', med: { h: 'Sogæðar liggja hingað', x: 'Fyrsti eitillinn á leiðinni kallast varðeitill. Sýni úr honum sýnir hvort meinið hefur dreift sér.', b: 'Ro 713' } },
      { id: 'bein', n: 'Bein', p: [0.02, 1.6, -0.3], hl: 90, sv: 'blettur', d: 9, m: 'Meinvörp', med: { h: 'Frumur geta sest að', x: 'Bein, lungu, lifur og nýrnahettur eru algengustu staðirnir.', b: 'Ro 713' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -80, lif: ['lungu'], m: 'Meinvörp', med: { h: 'Frumur geta sest að', x: 'Þær berast hingað með blóðinu.', b: 'Ro 713' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.75, 0.6], hl: -90, lif: ['lifur'], d: 8, m: 'Meinvörp', med: { h: 'Frumur geta sest að', x: 'Það getur gerst mörgum árum eftir að fyrsta meinið var tekið.', b: 'Ro 713' } },
    ],
  },
  bilun: {
    sena: 'Gangur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Eitt lag af frumum', x: 'Þekjufrumur klæða ganginn að innan. Grunnhimna skilur þær frá vefnum í kring.', b: 'Ro 710' },
    sjuk: { h: 'Himnan heldur ekki lengur', x: 'Frumurnar hafa fyllt ganginn og vaxa út í vefinn í kring. Þá kallast meinið ífarandi.', b: 'Ro 710, 711' },
  },
  framvinda: {
    sena: 'Gangur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Opinn gangur', x: 'Frumurnar endurnýja sig í takt við hormónin.', b: 'Gu 1014' },
      { n: 'Fjölgun', h: 'Frumurnar verða fleiri', x: 'Genabreytingar og estrógen ýta undir vöxt. Hættan eykst með aldri og eftir því sem estrógen hefur áhrif lengur.', b: 'Ro 708, 709, 713' },
      { n: 'Staðbundið', h: 'Enn innan himnunnar', x: 'Kalk í miðjunni sést oft á brjóstamynd þótt enginn hnútur finnist. Rúmlega 97% lifa lengi eftir aðgerð á þessu stigi.', b: 'Ro 710' },
      { n: 'Ífarandi', h: 'Út í vefinn', x: 'Meinið finnst nú oft sem harður hnútur. Um tveir þriðju ífarandi gangameina hafa viðtaka fyrir hormón.', b: 'Ro 711, 712' },
      { n: 'Dreifing', h: 'Í eitla og blóð', x: 'Frumurnar fara fyrst í eitla, oftast í holhönd, og geta svo sest að annars staðar.', b: 'Ro 713' },
    ],
    smatt: 'Hnútur í brjósti er ekki alltaf krabbamein. Aðeins rannsókn á sýni sker úr um það.',
  },
  einkenni: [
    { id: 'hnutur', n: 'Hnútur', p: [0.95, 3.68, 0.9], x: 'Oftast stakur og sársaukalaus.', kedja: ['Frumur hlaðast upp í vefnum.', 'Bandvefur þéttist í kringum þær.', 'Meinið hefur vaxið út fyrir ganginn.'], b: 'Ro 711, 712' },
    { id: 'inndregin', n: 'Inndregin húð eða geirvarta', p: [0.8, 3.5, 1], x: 'Getur verið fyrsta merkið.', kedja: ['Meinið togar í vefinn.', 'Það er fast við húðina eða vöðvann undir.'], b: 'Ro 712' },
    { id: 'appelsina', n: 'Húð eins og appelsínubörkur', p: [1.2, 3.85, 0.8], x: 'Húðin er þrútin með litlum dældum.', kedja: ['Vökvi safnast í húðina.', 'Sogæðar eru stíflaðar.', 'Krabbameinsfrumur hafa komist í þær.'], b: 'Ro 712' },
    { id: 'eitill', n: 'Hnútur í holhönd', p: [1.6, 4.3, 0.2], x: 'Eitill sem hefur stækkað.', kedja: ['Frumur hafa sest að í eitlinum.', 'Þær bárust þangað með sogæð.'], b: 'Ro 712, 713' },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Fyrst þarf að finna meinið og svo að vita hvaða gerð það er. Gerðin ræður því hvaða lyf virka.', b: 'Ro 710, 712, 713',
    lidir: [
      { id: 'mynd', n: 'Brjóstamynd', heil: 'Engir þéttir blettir og ekkert grunsamlegt kalk.', x: 'Kalk eða þéttur blettur getur sést áður en nokkuð finnst með höndunum.', b: 'Ro 710, 712', s: 0.5 },
      { id: 'hormon', n: 'Hormónaviðtakar', heil: 'Venjulegar frumur í brjósti hafa viðtaka fyrir estrógen.', x: 'Ef meinið hefur bæði estrógen- og prógesterónviðtaka svara um 80% meina lyfjum gegn hormónum.', b: 'Ro 713', s: 0.75 },
      { id: 'her2', n: 'HER2', heil: 'Lítið af þessu próteini á yfirborðinu.', x: 'Of mörg eintök af geninu gefa of mikið prótein. Þá fær fruman sterkari vaxtarboð.', b: 'Ro 711, 713; RD 727', s: 0.75 },
      { id: 'vardeitill', n: 'Varðeitill', heil: 'Engar krabbameinsfrumur.', x: 'Krabbameinsfrumur í honum sýna að meinið er farið að dreifa sér.', b: 'Ro 713', s: 1 },
    ],
  },
  kedja: ['Gen sem stýra vexti skemmast', 'Estrógen eða HER2 ýta undir vöxtinn', 'Frumurnar brjótast út úr ganginum', 'Þær dreifast með sogæðum og blóði'],
  lyf: [{ id: 'tamoxifen', skref: 'Rofinn', hlekkur: 1 }, { id: 'trastuzumab', skref: 'Parið', hlekkur: 1 }],
  inngrip: [
    { id: 'adgerd', n: 'Aðgerð og geislun', hlekkur: 2, an: 2, med: 5, h: 'Meinið tekið', x: 'Meinið er skorið burt og geislun eyðir frumum sem gætu hafa orðið eftir.', b: 'Ro 710' },
    { id: 'hormonalyf', n: 'Lyf gegn estrógeni', hlekkur: 1, an: 3, med: 6, h: 'Vaxtarboðin komast ekki að', x: 'Tamoxífen sest í estrógenviðtakann. Arómatasahemlar stöðva myndun estrógens. Í rannsóknum fækkaði tamoxífen í fimm ár dauðsföllum um nærri þriðjung hjá konum með estrógenviðtaka í meininu, en hafði lítil sem engin áhrif hjá hinum.', b: 'RD 459, 750', r: ['br_tamox'] },
    { id: 'her2lyf', n: 'Mótefni gegn HER2', hlekkur: 1, an: 3, med: 7, h: 'Mótefni á vaxtarviðtakanum', x: 'Trastúzúmab sest á HER2 og dregur úr vaxtarboðunum. Það hjálpar líka ónæmiskerfinu að þekkja frumurnar. Það gagnast aðeins þegar mikið er af HER2 í meininu.', b: 'RD 727; Ro 713' },
  ],
  spurn: [
    { q: 'Hvað skilur staðbundið mein frá ífarandi?', o: ['Grunnhimnan er heil', 'Það er alltaf minna en 1 cm', 'Það er sársaukafullt', 'Það er í eitlum'], x: 'Um leið og frumurnar brjótast í gegnum himnuna kallast meinið ífarandi.', b: 'Ro 710' },
    { q: 'Hvert dreifist meinið oftast fyrst?', o: ['Í eitla í holhönd', 'Í heila', 'Í nýru', 'Í hinn handlegginn'], x: 'Frumurnar berast þangað með sogæðum.', b: 'Ro 713' },
    { q: 'Hvernig virkar tamoxífen?', o: ['Sest í estrógenviðtakann', 'Eyðir eitlum', 'Lækkar blóðþrýsting', 'Bætir við estrógeni'], x: 'Þess vegna virkar það helst á mein sem hafa estrógenviðtaka.', b: 'RD 459', r: ['br_tamox'] },
    { q: 'Hvert er hlutverk BRCA1 og BRCA2 í heilbrigðri frumu?', o: ['Taka þátt í viðgerð á DNA', 'Mynda mjólk', 'Flytja súrefni', 'Búa til estrógen'], x: 'Þau eiga um helming þeirra arfgengu galla sem finnast hjá konum með brjóstakrabbamein. Hinn helmingurinn er í öðrum genum.', b: 'Ro 709, 713', r: ['buys17'] },
  ],
  visb: ['Kona á sextugsaldri fer í skimun.', 'Hún finnur engin einkenni.', 'Á myndinni er þéttur blettur með kalki.', 'Sýni sýnir krabbameinsfrumur úr mjólkurgangi.'],
}
