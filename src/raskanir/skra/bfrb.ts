import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffb347', 'Spenna'], ['#c98aff', 'Vanalykkja'], ['#8fd9a8', 'Ný hreyfing']]
export const bfrb: Roskun = {
  id: 'bfrb', n: 'Hárreyting og húðpikk', flokkur: 'aratta', lina: 'Höndin fer af stað áður en hugurinn tekur eftir', litur: '#ffb38a', leit: 'trichotillomania hárplokkun húðkroppun excoriation skin picking BFRB plokka hár kroppa í húð neglur', tenglar: [['Árátta og þráhyggja', '#/raskanir/aratta'], ['Húðin', '#/hud']],
  hvar: {
    h: 'Snyrting sem festist í vana', x: 'Hreyfingin losar spennu eða fer af stað án þess að tekið sé eftir henni. Smelltu á stað.', r: ['rask_bfr_yf', 'rask_bfr_hud'],
    stadir: [
      stad('djupkjarnar', 'Vaninn keyrir sjálfur', { h: 'Geyma vana', x: 'Rákakjarninn sér um hreyfingar sem við gerum án þess að hugsa.', b: 'Me 302' }, { h: 'Stoppar ekki', x: 'Talið er að lykkjur vana og hömlunar vinni öðruvísi en það er lítið rannsakað.', r: ['rask_bfr_yf'], vissa: 'ovist' }),
      stad('hond', 'Leitar sjálf', { h: 'Snertir hár og húð', x: 'Allir laga hár og kroppa stundum í húð.', r: ['rask_bfr_hud'] }, { h: 'Tekur ekki eftir', x: 'Oft er hreyfingin ómeðvituð, til dæmis yfir lestri. Stundum er löngunin mjög sterk.', r: ['rask_bfr_yf'], vissa: 'stadfest' }),
      stad('andlit', 'Hár og húð', { h: 'Hárið endurnýjast', x: 'Hársekkir framleiða ný hár.', r: ['rask_bfr_yf'] }, { h: 'Skallablettir og sár', x: 'Oftast er reytt úr hársverði, augabrúnum eða augnhárum.', r: ['rask_bfr_yf'], vissa: 'stadfest' }),
      stad('magi', 'Hár getur safnast hér', { h: 'Leysir upp mat', x: 'Magasýra og ensím brjóta niður fæðu en ekki hár.', b: 'Gu 777' }, { h: 'Hárbolti í maga', x: 'Meira en fimmtungur borðar hárið. Það getur í sjaldgæfum tilvikum stíflað meltingarveginn.', r: ['rask_bfr_yf'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Harsvordur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Lagar hárið og hættir', x: 'Höndin fer í hárið og svo er það búið.', r: ['rask_bfr_yf'] },
    sjuk: { h: 'Spenna, tog, léttir', x: 'Léttirinn kemur strax og kennir heilanum að gera þetta aftur.', r: ['rask_bfr_yf', 'rask_bfr_hud'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Harsvordur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Fikt', h: 'Allir gera þetta', x: 'Að fikta í hári er algengt og skaðlaust.', r: ['rask_bfr_yf'] },
      { n: 'Byrjar', h: 'Oft um 10 til 13 ára', x: 'Aldurinn er svipaður í mörgum löndum.', r: ['rask_bfr_yf'], vissa: 'stadfest' },
      { n: 'Lykkjan', h: 'Klukkutími líður', x: 'Um 1,7% fullorðinna reyta hár. Í stórri könnun var það jafn algengt hjá konum og körlum.', r: ['rask_bfr_tidni'], vissa: 'liklegt' },
      { n: 'Skömm', h: 'Húfa, hárkolla, síðar ermar', x: 'Margir fela þetta árum saman og vita ekki að til er meðferð.', r: ['rask_bfr_yf', 'rask_bfr_hud'], vissa: 'stadfest' },
      { n: 'Venjubreyting', h: 'Höndin fær annað verkefni', x: 'Fólk lærir að taka eftir fyrstu hreyfingunni og kreppa hnefann eða kreista bolta í staðinn.', r: ['rask_bfr_medf'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd af litlum bletti í hársverði. Hár vex oftast aftur en langvarandi reyting getur skemmt hársekki.',
  },
  einkenni: [
    { id: 'spenna', n: 'Spenna á undan', p: pt('djupkjarnar'), x: 'Kitl eða þrýstingur sem hverfur þegar hárið losnar.', kedja: ['Hreyfingin losar spennu.', 'Léttirinn styrkir vanann.'], r: ['rask_bfr_yf'] },
    { id: 'sjalf', n: 'Sjálfkrafa', p: pt('hond'), x: 'Fólk sér hárin á borðinu og man ekki eftir að hafa reytt þau.', kedja: ['Hreyfingin er orðin að vana.', 'Athyglin er annars staðar.'], b: 'Me 302', r: ['rask_bfr_yf'] },
    { id: 'blettir', n: 'Blettir og sár', p: pt('andlit'), x: 'Skallablettir, sár og stundum sýkingar.', kedja: ['Sama svæði verður aftur og aftur fyrir.', 'Hrúður býður upp á nýtt kropp.'], r: ['rask_bfr_hud'] },
    { id: 'skomm', n: 'Skömm', p: pt('framheili'), x: 'Forðast sund, vind og hárgreiðslustofur.', kedja: ['Blettirnir sjást.', 'Fólk heldur að það sé eitt um þetta.'], r: ['rask_bfr_yf'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Fyrst er athugað hvort húðin eða hársekkirnir skýri þetta.', r: ['rask_bfr_yf', 'rask_bfr_hud'],
    lidir: [
      { id: 'hud', n: 'Húðskoðun', heil: 'Engir blettir.', x: 'Hár eru mislöng og brotin. Kláði, sveppir og blettaskalli eru útilokuð.', r: ['rask_bfr_yf'], s: 0.5 },
      { id: 'reynt', n: 'Reynt að hætta', heil: 'Hættir þegar bent er á það.', x: 'Endurteknar tilraunir til að hætta hafa ekki tekist.', r: ['rask_bfr_yf'], s: 0.5 },
      { id: 'magi', n: 'Magi', heil: 'Engin óþægindi.', x: 'Spurt er hvort hárið sé borðað. Kviðverkir geta bent til hárbolta.', r: ['rask_bfr_yf'], s: 0.5 },
    ],
  },
  kedja: ['Spenna, leiði eða snerting', 'Höndin fer af stað', 'Hárið losnar og léttirinn kemur', 'Vaninn styrkist og skömmin vex'],
  lyf: [],
  inngrip: [
    { id: 'hrt', n: 'Venjubreyting', hlekkur: 1, an: 2, med: 4, h: 'Önnur hreyfing í staðinn', x: 'Þessi þjálfun hafði mest áhrif í samantekt á 24 rannsóknum á hárreytingu.', r: ['rask_bfr_medf'], vissa: 'stadfest' },
    { id: 'nac', n: 'N-asetýlsystein', hlekkur: 2, an: 2, med: 4, h: 'Hefur áhrif á glútamat', x: 'Efnið breytir magni glútamats í heila. Fleirum batnaði en af lyfleysu í tveimur fremur litlum rannsóknum á fullorðnum.', r: ['rask_bfr_nac', 'rask_bfr_nachud'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Ósiður', adur: 'Þetta er ósiður sem hægt er að hætta með viljanum.', nu: 'Þetta eru raskanir með sterkri vanalykkju og sérhæfð þjálfun hjálpar.', vissa: 'stadfest', r: ['rask_bfr_yf', 'rask_bfr_medf'] },
    { n: 'Sama og árátta', adur: 'Lyf við áráttu ættu að virka jafn vel hér.', nu: 'Margt er ólíkt. Sum lyf sem gagnast í áráttu virðast ekki hjálpa við hárreytingu.', vissa: 'liklegt', r: ['rask_bfr_yf'] },
  ],
  spurn: [
    { q: 'Hvaða meðferð hefur mest áhrif á hárreytingu?', o: ['Venjubreyting', 'Svefnlyf', 'Hárklipping', 'Sýklalyf'], x: 'Fólk lærir að grípa inn í hreyfinguna.', r: ['rask_bfr_medf'] },
    { q: 'Hvað er hárbolti?', o: ['Hár sem safnast saman í maga', 'Æxli í hársekk', 'Bólginn eitill', 'Flækja í hársverði'], x: 'Hann myndast ef hárið er borðað.', r: ['rask_bfr_yf'] },
    { q: 'Hvenær byrjar hárreyting oftast?', o: ['Um 10 til 13 ára', 'Um fertugt', 'Við fæðingu', 'Eftir sjötugt'], x: 'Aldurinn er svipaður í mörgum löndum.', r: ['rask_bfr_yf'] },
    { q: 'Hvað styrkir vanann?', o: ['Léttirinn sem kemur strax á eftir', 'Sólarljós', 'Hátt kalíum', 'Kaldar hendur'], x: 'Heilinn lærir að hreyfingin losar spennu.', r: ['rask_bfr_yf'] },
  ],
  visb: ['Unglingur er með þunna bletti í hársverði.', 'Hárin á blettinum eru mislöng.', 'Þetta gerist helst yfir heimanámi.', 'Hán finnur létti þegar hárið losnar.'],
}
