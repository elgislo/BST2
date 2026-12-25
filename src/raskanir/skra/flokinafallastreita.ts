import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff6a5a', 'Einkenni áfallastreitu'], ['#b48aff', 'Það sem bætist við'], ['#7ee0c0', 'Öryggi og úrvinnsla']]
export const flokinafallastreita: Roskun = {
  id: 'flokinafallastreita', n: 'Flókin áfallastreituröskun', flokkur: 'afall', lina: 'Þegar áföllin endurtaka sig breytist líka sjálfsmyndin og traustið', litur: '#c79aff', leit: 'complex PTSD CPTSD flókin áfallastreita ofbeldi í æsku vanræksla heimilisofbeldi', hjalp: 'afall', tenglar: [['Áfallastreituröskun', '#/raskanir/afallastreita'], ['Hugrofsraskanir', '#/raskanir/hugrof'], ['Jaðarpersónuleikaröskun', '#/raskanir/jadarpersonuleiki']],
  hvar: {
    h: 'Sama viðvörun, víðtækari áhrif', x: 'Flest sem hér sést er þekkt úr rannsóknum á áfallastreituröskun. Flókna formið er lítið rannsakað í heilanum. Smelltu á stað.', b: 'Me 584', r: ['rask_flo_yf'],
    stadir: [
      stad('mandla', 'Stöðugt á verði', { h: 'Varar við og róast', x: 'Viðvörun dvínar þegar hættan er liðin hjá.', b: 'Me 561' }, { h: 'Slaknar sjaldan á', x: 'Þegar hættan var heima lærir heilinn að hvergi sé öruggt.', b: 'Me 584', r: ['rask_flo_yf'], vissa: 'liklegt' }, undefined, 115),
      stad('dreki', 'Minning án tíma', { h: 'Raðar í tíma og rúm', x: 'Drekinn setur atburð í samhengi.', b: 'Me 584' }, { h: 'Samhengið er veikt', x: 'Í áfallastreituröskun mælist drekinn oft minni. Það gæti skýrt gloppur og endurupplifun.', b: 'Me 584, 586', vissa: 'liklegt' }, undefined, -115),
      stad('framheili', 'Tilfinningar flæða eða frjósa', { h: 'Temprar viðbrögð', x: 'Framheilinn hefur hemil á möndlunni.', b: 'Me 585' }, { h: 'Nær ekki að tempra', x: 'Fólk springur, dofnar eða skiptist á um hvort tveggja.', b: 'Me 585', r: ['rask_flo_yf'], vissa: 'liklegt' }, undefined, 60),
      stad('hettur', 'Löng streita', { h: 'Kortisól fer upp og niður', x: 'Streituhormónið hækkar í álagi og lækkar aftur.', b: 'Gu 933' }, { h: 'Kerfið stillist öðruvísi', x: 'Lágt kortisól tengist aukinni hættu á áfallastreitu. Saga um langvarandi streitu eykur hana líka.', b: 'Me 586', vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Lagskipt', horn: HORN, lykill: LYKILL,
    heil: { h: 'Kjarninn og tengslin haldast', x: 'Fólk getur orðið fyrir áfalli og haldið trausti á sjálfu sér og öðrum.', r: ['rask_flo_yf'] },
    sjuk: { h: 'Tvö lög af einkennum', x: 'Þrjú einkenni áfallastreitu og þrjú til viðbótar: tilfinningastjórn, sjálfsmynd og tengsl.', r: ['rask_flo_yf', 'rask_flo_itq'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Lagskipt', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Öryggi', h: 'Einhver heldur utan um mann', x: 'Stuðningur eftir áfall minnkar hættuna á röskun.', b: 'Me 586' },
      { n: 'Eitt áfall', h: 'Þrjú einkenni', x: 'Endurupplifun, forðun og stöðug spenna. Þetta er áfallastreituröskun.', r: ['rask_flo_itq'], vissa: 'stadfest' },
      { n: 'Aftur og aftur', h: 'Þrjú bætast við', x: 'Oftast eftir áföll sem erfitt er að flýja, svo sem ofbeldi í æsku, heimilisofbeldi eða stríð.', r: ['rask_flo_yf'], vissa: 'stadfest' },
      { n: 'Öryggi fyrst', h: 'Traust og jarðtenging', x: 'Oft er byrjað á öryggi, fræðslu og leiðum til að róa sig.', r: ['rask_flo_yf'], vissa: 'liklegt' },
      { n: 'Úrvinnsla', h: 'Minningarnar fá sinn stað', x: 'Meðferð sem virkar við áfallastreitu hjálpar líka hér. Áhrifin voru þó minni eftir áföll í æsku.', r: ['rask_flo_medf'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Bjarkarhlíð og Stígamót taka á móti fólki eftir ofbeldi. Hjálparsíminn 1717 er opinn allan sólarhringinn og 112 í neyð.',
  },
  einkenni: [
    { id: 'stjorn', n: 'Tilfinningar úr böndum', p: pt('framheili'), x: 'Lítið atvik kallar fram ofsa eða algjöran dofa.', kedja: ['Mandlan svarar sterkt.', 'Framheilinn nær ekki að tempra.'], b: 'Me 585', r: ['rask_flo_yf'] },
    { id: 'sjalf', n: '„Ég er ónýt“', p: pt('hjarta'), x: 'Djúp skömm og sektarkennd sem hverfur ekki við rök.', kedja: ['Langvarandi ofbeldi kennir fólki rangt um sjálft sig.', 'Myndin festist.'], r: ['rask_flo_yf', 'rask_flo_itq'] },
    { id: 'tengsl', n: 'Erfitt að treysta', p: pt('gyrdill'), x: 'Fólk dregur sig í hlé þegar aðrir nálgast.', kedja: ['Sá sem átti að vernda meiddi.', 'Nánd er orðin hættumerki.'], r: ['rask_flo_yf'] },
    { id: 'endur', n: 'Endurupplifun', p: pt('dreki'), x: 'Áfallið gerist aftur í huganum og líkamanum.', kedja: ['Minningin fær ekki tíma og stað.', 'Kveikja vekur möndluna.'], b: 'Me 584' },
  ],
  maeling: {
    h: 'Þrjú og þrjú', x: 'Greint er í viðtali. Oft er notaður stuttur alþjóðlegur spurningalisti sem fagfólk fer yfir.', r: ['rask_flo_itq'],
    lidir: [
      { id: 'afs', n: 'Áfallastreita', heil: 'Minningin er sár en liðin.', x: 'Endurupplifun, forðun og stöðug spenna.', r: ['rask_flo_itq'], s: 0.25 },
      { id: 'dso', n: 'Sjálfsskipulag', heil: 'Traust sjálfsmynd og tengsl.', x: 'Vandi með tilfinningastjórn, sjálfsmynd og tengsl við aðra.', r: ['rask_flo_itq'], s: 0.5 },
      { id: 'jadar', n: 'Hvað er ólíkt?', heil: 'Á ekki við.', x: 'Ofsahræðsla við höfnun, hvatvísi og sveiflukennd sjálfsmynd benda frekar til jaðarpersónuleikaröskunar.', r: ['rask_flo_klasar'], s: 0.5 },
    ],
  },
  kedja: ['Endurtekin áföll sem ekki er hægt að flýja', 'Viðvörunin slaknar ekki', 'Tilfinningastjórn og sjálfsmynd raskast', 'Tengsl við aðra rofna'],
  lyf: [{ id: 'zoloft', skref: 'Ferjan', hlekkur: 1 }],
  inngrip: [
    { id: 'oryggi', n: 'Öryggi og færni', hlekkur: 2, an: 2, med: 3, h: 'Lærir að róa kerfið', x: 'Æfð er öndun, að þekkja tilfinningar og setja mörk.', r: ['rask_flo_yf'], vissa: 'liklegt' },
    { id: 'urv', n: 'Úrvinnsla áfalla', hlekkur: 1, an: 2, med: 4, h: 'Farið í gegnum minninguna', x: 'Hugræn atferlismeðferð, berskjöldun og EMDR drógu úr einkennum áfallastreitu og neikvæðri sjálfsmynd.', r: ['rask_flo_medf'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Ný greining', adur: 'Allt fór undir áfallastreituröskun eða jaðarpersónuleikaröskun.', nu: 'ICD-11 hefur flókna áfallastreituröskun sem sérstaka greiningu. DSM-5 hefur hana ekki.', vissa: 'stadfest', r: ['rask_flo_yf'] },
    { n: 'Of viðkvæm fyrir úrvinnslu', adur: 'Fólk þurfti alltaf langan undirbúning áður en talað var um áfallið.', nu: 'Óvíst er hvort löng undirbúningsmeðferð sé nauðsynleg fyrir alla.', vissa: 'ovist', r: ['rask_flo_medf'] },
  ],
  spurn: [
    { q: 'Hvað bætist við áfallastreituröskun í flókna forminu?', o: ['Vandi með tilfinningastjórn, sjálfsmynd og tengsl', 'Ofskynjanir og ruglað tal', 'Lömun og flog', 'Hiti og útbrot'], x: 'Hin þrjú einkennin eru líka til staðar.', r: ['rask_flo_itq'] },
    { q: 'Hvers konar áföll eru oftast að baki?', o: ['Endurtekin áföll sem erfitt er að flýja', 'Eitt minni háttar óhapp', 'Próflestur', 'Flutningar'], x: 'Til dæmis ofbeldi í æsku eða á heimili.', r: ['rask_flo_yf'] },
    { q: 'Í hvaða greiningarkerfi er hún sérstök greining?', o: ['ICD-11', 'DSM-5', 'Hvorugu', 'Aðeins gömlu ICD-9'], x: 'DSM-5 hefur aðeins áfallastreituröskun.', r: ['rask_flo_yf'] },
    { q: 'Hvað benti frekar til jaðarpersónuleikaröskunar en flókinnar áfallastreitu?', o: ['Ofsahræðsla við að vera yfirgefin', 'Martraðir', 'Forðun', 'Stöðug spenna'], x: 'Hvatvísi og sveiflukennd sjálfsmynd bentu líka til þess.', r: ['rask_flo_klasar'] },
  ],
  visb: ['Kona ólst upp við ofbeldi í mörg ár.', 'Hún fær martraðir og forðast fjölskylduboð.', 'Hún er sannfærð um að hún sé einskis virði.', 'Hún slítur tengslum þegar einhver kemst nálægt henni.'],
}
