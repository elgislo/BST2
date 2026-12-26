import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#5f7fe0', 'Svefn'], ['#ffc46a', 'Skýr vaka'], ['#8a7a6a', 'Þokukennd vaka']]
export const svefnsaekni: Roskun = {
  id: 'svefnsaekni', n: 'Svefnsækni', flokkur: 'svefn', lina: 'Þegar enginn svefn er nóg: idiopathic hypersomnia og Kleine-Levin', litur: '#8fa6ff', leit: 'ofsvefn idiopathic hypersomnia sjálfvakin svefnsækni kleine levin kleine-levin syndrome hypersomnolence dagsyfja langur svefn sleep drunkenness svefndrukkinn', hjalp: 'lidan', tenglar: [['Drómasýki', '#/raskanir/dromasyki'], ['Svefnleysi', '#/raskanir/svefnleysi']],
  hvar: {
    h: 'Vakan nær ekki flugi', x: 'Í idiopathic hypersomnia (IH) er syfjan á hverjum degi. Í Kleine-Levin kemur hún í lotum og hverfur á milli. Órexín vantar ekki eins og í drómasýki. Smelltu á stað.', r: ['rask_svs_yfir', 'rask_svs_klsnytt'],
    stadir: [
      stad('stofn', 'Vökuboðin duga ekki', { h: 'Sendir vökuboð', x: 'Frumur í heilastofni og undirstúku halda berkinum vakandi.', b: 'Me 72, 88' }, { h: 'Syfja þrátt fyrir svefn', x: 'Orsökin er óþekkt. Fólk sefur nóg eða lengi en er samt syfjað.', r: ['rask_svs_yfir'], vissa: 'stadfest' }),
      stad('framheili', 'Hluti af svefni í vöku', { h: 'Skipuleggur og velur', x: 'Fremsti hluti framheilans er lykilstaður fyrir ákvarðanir og skipulag.', b: 'Me 78' }, { h: 'Minna blóðflæði', x: 'Í lítilli rannsókn á 13 manns með IH var blóðflæði í vöku minna í miðjum framheila. Mynstrið líktist djúpsvefni.', r: ['rask_svs_blod'], vissa: 'ovist' }),
      stad('undirstuka', 'Dofnar í lotu', { h: 'Stýrir svefni og matarlyst', x: 'Margir kjarnar hér stilla grunnþarfir.', b: 'Gu 715, 717' }, { h: 'Breytt blóðflæði í Kleine-Levin', x: 'Myndir sýna oft minna blóðflæði í stúku og undirstúku í lotunni. Það gæti skýrt bæði svefninn og breytta matarlyst.', r: ['rask_svs_klsnytt', 'rask_svs_gen'], vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Dagatalid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Sofið á nóttunni, skýr á daginn', x: 'Hver súla er einn sólarhringur. Blátt er svefn og gult er skýr vaka.', b: 'Gu 721' },
    sjuk: { h: 'Lengri svefn og samt syfja', x: 'Í rannsókn svaf fólk með IH um 11 til 12 tíma á sólarhring en aðrir 8 til 9. Vakan var samt þokukennd.', r: ['rask_svs_maeling'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Dagatalid', horn: HORN, lykill: LYKILL, heiti: 'Tvö mynstur',
    stig: [
      { n: 'Venjulega', h: 'Svefninn endurnærir', x: 'Fjórar vikur með svipuðum svefni á hverri nóttu.', b: 'Gu 721' },
      { n: 'IH: dagarnir', h: 'Syfja alla daga', x: 'Byrjar oftast á unglingsárum eða snemma á fullorðinsárum. Blundar endurnæra lítið.', r: ['rask_svs_yfir', 'rask_svs_maeling'], vissa: 'stadfest' },
      { n: 'IH: morgunninn', h: 'Vekjaraklukkan dugar ekki', x: 'Rúmur þriðjungur vaknar svefndrukkinn: ringlaður, klaufskur og sofnar strax aftur.', r: ['rask_svs_maeling'], vissa: 'stadfest' },
      { n: 'Kleine-Levin: lota', h: 'Sefur næstum allan sólarhringinn', x: 'Í lotunni sefur fólk oft 18 tíma eða meira. Hún varir oft í 10 til 13 daga. Heimurinn virðist óraunverulegur.', r: ['rask_svs_gen', 'rask_svs_kls186', 'rask_svs_kls108'], vissa: 'stadfest' },
      { n: 'Milli lota', h: 'Aftur skýr', x: 'Svefn og hugsun jafna sig á milli. Loturnar hætta oftast að lokum, að jafnaði eftir nokkur ár eða lengur.', r: ['rask_svs_kls186', 'rask_svs_kls108', 'rask_svs_gen'], vissa: 'liklegt' },
    ],
    smatt: 'Súlurnar eru dæmi, ekki mæling á einni manneskju. Fólk er ólíkt.',
  },
  einkenni: [
    { id: 'dagsyfja', n: 'Dagsyfja', p: pt('auga'), x: 'Syfjan er til staðar þótt nóttin hafi verið löng.', kedja: ['Heilinn heldur ekki fullri vöku.', 'Orsökin er óþekkt.'], r: ['rask_svs_yfir'] },
    { id: 'drukk', n: 'Svefndrukkinn', p: pt('stofn'), x: 'Erfitt að vakna. Fólk getur slökkt á klukkunni án þess að muna það.', kedja: ['Heilinn er lengi á leið úr svefni í vöku.', 'Oft er meira um djúpsvefn undir morgun.'], r: ['rask_svs_yfir', 'rask_svs_maeling'] },
    { id: 'thoka', n: 'Heilaþoka', p: pt('framheili'), x: 'Minnið og einbeitingin svíkja.', kedja: ['Framheilinn vinnur eins og hálfsofandi.', 'Skiptin úr svefni í vöku virðast ófullkomin.'], r: ['rask_svs_yfir', 'rask_svs_blod'] },
    { id: 'matur', n: 'Breytt matarlyst í lotu', p: pt('magi'), x: 'Í Kleine-Levin borða margir miklu meira en þeir eru vanir, stundum minna. Hegðun getur líka orðið hömlulaus.', kedja: ['Undirstúkan stýrir matarlyst.', 'Þar og í stúkunni breytist blóðflæðið í lotunni.'], r: ['rask_svs_kls186', 'rask_svs_klsnytt'] },
  ],
  maeling: {
    h: 'Greining með útilokun', x: 'Fyrst er leitað að algengari skýringum. Greiningin dregst oft í mörg ár.', r: ['rask_svs_bid'],
    lidir: [
      { id: 'annad', n: 'Algengari skýringar', heil: 'Of stuttur svefn er algengasta orsök syfju.', x: 'Kæfisvefn, þunglyndi, lyf og of stuttur svefn geta öll valdið dagsyfju.', r: ['rask_svs_yfir'], s: 0.25 },
      { id: 'dagbok', n: 'Svefndagbók og úr', heil: 'Svefninn er svipaður dag frá degi.', x: 'Hreyfimælir á úlnlið og dagbók sýna svefninn í eina til tvær vikur.', r: ['rask_svs_yfir'], s: 0.25 },
      { id: 'solarhringur', n: 'Svefnrannsókn', heil: 'Um 8 til 9 tímar á sólarhring í rannsókninni.', x: 'Miðað er við 11 tíma eða meira á sólarhring, eða að fólk sofni á innan við 8 mínútum í blundaprófi.', r: ['rask_svs_yfir', 'rask_svs_maeling'], s: 0.25 },
      { id: 'lotur', n: 'Mynstrið yfir tíma', heil: 'Engar lotur.', x: 'Í Kleine-Levin er fólk skýrt á milli lota. Það er lykillinn að greiningunni.', r: ['rask_svs_klsnytt'], s: 0.75 },
    ],
  },
  kedja: ['Óþekkt orsök, erfðir geta átt þátt', 'Vökuboðin duga ekki', 'Langur svefn sem endurnærir ekki', 'Dagsyfja og þoka'],
  lyf: [],
  inngrip: [
    { id: 'modafinil', n: 'Módafíníl', hlekkur: 1, an: 1, med: 5, h: 'Styrkir vökuboðin', x: 'Það hindrar endurupptöku dópamíns en verkunin er ekki að fullu þekkt. Í aksturstilraun fór fólk með drómasýki og IH sjaldnar út af akreininni en með lyfleysu.', b: 'Me 422', r: ['rask_svs_moda'], vissa: 'stadfest' },
    { id: 'oxybat', n: 'Oxybat á nóttunni', hlekkur: 2, an: 2, med: 5, h: 'Verkar á GABA-B-viðtaka í svefni', x: 'Í rannsókn varð syfjan aftur verri hjá þeim sem fengu lyfleysu í stað lyfsins. Lyfið er skylt GHB, er slævandi og undir ströngu eftirliti.', b: 'Me 538, 540', r: ['rask_svs_oxy'], vissa: 'stadfest' },
    { id: 'litium', n: 'Litíum við Kleine-Levin', hlekkur: 3, an: 3, med: 6, h: 'Færri og styttri lotur', x: 'Í opinni rannsókn á 130 manns fækkaði lotum meira með litíum en án lyfja. Engin lyfleysa var notuð, svo óvissan er nokkur.', r: ['rask_svs_lit'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Hve algengt?', adur: 'IH var talin mjög sjaldgæf, um 1 af hverjum 20.000.', nu: 'Í hópi 792 fullorðinna passaði lýsingin við 12 manns, um 1,5%. Hópurinn var lítill svo talan er óviss.', vissa: 'ovist', r: ['rask_svs_maeling', 'rask_svs_algengi'] },
    { n: 'Svefnefni í mænuvökva?', adur: 'Árið 2012 fannst efni í mænuvökva sem styrkti GABA-A-viðtaka hjá fólki með svefnsækni.', nu: 'Önnur rannsókn árið 2016 fann engin slík áhrif. Spurningin er opin.', vissa: 'ovist', r: ['rask_svs_gaba', 'rask_svs_motgaba'] },
    { n: '„Bara leti“', adur: 'Fólk var sagt latt eða þunglynt.', nu: 'Lengri svefn sést í mælingum. Þetta er taugaröskun sem skerðir nám, vinnu og öryggi í akstri.', vissa: 'stadfest', r: ['rask_svs_maeling', 'rask_svs_bid'] },
    { n: 'Erfðir í Kleine-Levin', adur: 'Ekkert gen var þekkt.', nu: 'Breytileiki við genið TRANK1 tengist aukinni hættu, einkum hjá þeim sem áttu erfiða fæðingu. Það tókst ekki að staðfesta það í öllum seinni hópnum.', vissa: 'ovist', r: ['rask_svs_gen'] },
  ],
  spurn: [
    { q: 'Hvað einkennir idiopathic hypersomnia?', o: ['Dagsyfja þótt svefninn sé nógur eða langur', 'Vöðvar slakna við hlátur', 'Fólk getur ekki sofnað', 'Svefninn styttist í 3 tíma'], x: 'Blundar endurnæra lítið og það er erfitt að vakna.', r: ['rask_svs_yfir'] },
    { q: 'Hvað skilur Kleine-Levin frá IH?', o: ['Það kemur í lotum og fólk er skýrt á milli', 'Fólk sefur minna en aðrir', 'Það byrjar aldrei fyrir fertugt', 'Það er smitandi'], x: 'Lota varir oft í 10 til 13 daga.', r: ['rask_svs_kls186', 'rask_svs_klsnytt'] },
    { q: 'Hvað er algengasta skýringin á dagsyfju?', o: ['Of stuttur svefn', 'Kleine-Levin', 'Idiopathic hypersomnia', 'Skortur á órexíni'], x: 'Þess vegna er svefndagbók skoðuð fyrst.', r: ['rask_svs_yfir'] },
    { q: 'Hvað er að vera svefndrukkinn?', o: ['Ringlaður og klaufskur lengi eftir að maður vaknar', 'Að drekka áfengi fyrir svefn', 'Að tala upp úr svefni', 'Að sofna við stýri'], x: 'Rúmur þriðjungur fólks með IH lýsti þessu í rannsókn.', r: ['rask_svs_maeling'] },
    { q: 'Hvað vitum við um GABA og svefnsækni?', o: ['Rannsóknir stangast á', 'Það er sönnuð orsök', 'GABA er ekki til í mænuvökva', 'GABA heldur fólki vakandi'], x: 'Ein rannsókn fann áhrif en önnur ekki.', r: ['rask_svs_gaba', 'rask_svs_motgaba'] },
  ],
  visb: ['17 ára unglingur svaf í 11 daga og vaknaði varla til að borða.', 'Honum fannst allt vera eins og draumur.', 'Fyrir þremur mánuðum gerðist það sama, stuttu eftir flensu.', 'Á milli er hann skýr og gengur vel í skólanum.'],
}
