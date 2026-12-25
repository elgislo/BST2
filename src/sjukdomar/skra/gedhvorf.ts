import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffa24a', 'Skapið ofan við jafnvægi'], ['#5a86ff', 'Skapið neðan við jafnvægi'], ['#ffffff', 'Núna'], ['#ff7ad0', 'Dópamín'], ['#6fc4f0', 'Noradrenalín']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1.2, 14], a: [0.45, 0, 0] }
export const gedhvorf: Sjukdomur = {
  id: 'gedhvorf', n: 'Geðhvörf', flokkur: 'gedheilsa', lina: 'Skapið sveiflast langt upp og langt niður', litur: '#ff9a5a', leit: 'bipolar oflæti örlyndi maníur manía geðlægð tvískautaröskun',
  hvar: {
    h: 'Skap, svefn og orka sveiflast saman', x: 'Geðhvörf koma í lotum. Milli þeirra líður mörgum vel. Smelltu á stað.', b: 'Me 602, 603, 608',
    stadir: [
      { id: 'umbun', n: 'Umbunarkerfið', p: [0.05, 6.9, 0.35], hl: 90, sv: 'blettur', d: 7, m: 'Of virkt í oflæti', an: { h: 'Gefur drifkraft', x: 'Dópamín hvetur okkur til að sækjast eftir því sem gleður.', b: 'Me 609' }, med: { h: 'Allt virðist spennandi', x: 'Margt bendir til að dópamínkerfið sé mjög virkt í oflæti. Þá sækir fólk hart í umbun.', b: 'Me 609' } },
      { id: 'klukka', n: 'Lífsklukkan', p: [0.05, 6.88, 0.17], hl: -90, lif: ['undirstuka'], d: 7, m: 'Takturinn riðlast', an: { h: 'Heldur sólarhringnum', x: 'Lítill kjarni í undirstúku stillir svefn, hita og hormón.', b: '251; Me 608' }, med: { h: 'Svefninn fer úr skorðum', x: 'Svefnleysi getur komið oflæti af stað hjá þeim sem hafa geðhvörf.', b: 'Me 607, 608' } },
      { id: 'ennis', n: 'Framheili', p: [0.2, 7.35, 0.75], hl: 90, lif: ['heili'], d: 7, m: 'Dómgreindin bregst', an: { h: 'Metur afleiðingar', x: 'Hann hjálpar okkur að staldra við áður en við ákveðum.', b: 'Me 421' }, med: { h: 'Fljótfærni', x: 'Í oflæti tekur fólk áhættu sem það myndi annars forðast, til dæmis með peninga eða akstur.', b: 'Me 603, 604' } },
    ],
  },
  bilun: {
    sena: 'Skapsveiflur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Skapið rís og hnígur', x: 'Allir eiga góða og slæma daga. Sveiflurnar eru litlar og tengjast því sem gerist.', b: 'Me 602' },
    sjuk: { h: 'Fjöll og djúpir dalir', x: 'Oflæti og geðlægð skiptast á. Hvert tímabil getur varað í vikur og passar ekki við aðstæður.', b: 'Me 602, 603' },
  },
  framvinda: {
    sena: 'Skapsveiflur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Jafnvægi', h: 'Litlar sveiflur', x: 'Skapið helst á þröngu bili. Svefn og orka fylgja taktinum.', b: 'Me 602, 608' },
      { n: 'Oflæti', h: 'Ósigrandi og svefnlaus', x: 'Hugsanir þjóta og fólk þarf varla svefn. Tímabilið varir í viku eða lengur og getur endað með sjúkrahúsvist.', b: 'Me 603' },
      { n: 'Geðlægð', h: 'Orkan hverfur', x: 'Lífið missir lit. Áhugi, svefn og matarlyst breytast í tvær vikur eða lengur.', b: 'Me 602, 603' },
      { n: 'Loturnar', h: 'Kemur aftur', x: 'Sjúkdómurinn byrjar oftast milli tvítugs og þrítugs og loturnar geta komið alla ævi.', b: 'Me 604' },
      { n: 'Milli lota', h: 'Sveiflurnar minnka', x: 'Reglulegur svefn skiptir máli. Lyf sem jafna skapið geta fækkað lotum.', b: 'Me 607; RD 620' },
    ],
    smatt: 'Orsökin er ekki þekkt. Myndin sýnir eina tilgátu um boðefnin. Í hættu er 112. Hjálparsími Rauða krossins, 1717, er opinn allan sólarhringinn.',
  },
  einkenni: [
    { id: 'svefn', n: 'Lítil svefnþörf', p: [0.05, 6.88, 0.17], x: 'Þrír tímar duga og orkan er samt næg.', kedja: ['Líkaminn finnur ekki fyrir þreytunni.', 'Lífsklukkan og vökukerfin eru úr takti.', 'Lota af oflæti er hafin.'], b: 'Me 603, 607, 608' },
    { id: 'tal', n: 'Hratt tal og hugarflug', p: [0.05, 6.05, 0.75], x: 'Aðrir ná varla að fylgja þræðinum.', kedja: ['Hugsanirnar þjóta hver á eftir annarri.', 'Boð með dópamíni og noradrenalíni eru líklega mikil.', 'Skapið er komið langt upp.'], b: 'Me 603, 609, 620' },
    { id: 'ahaetta', n: 'Áhættusamar ákvarðanir', p: [0.2, 7.35, 0.75], x: 'Stór kaup eða hraðakstur án umhugsunar.', kedja: ['Hættan virðist lítil.', 'Sjálfstraustið er takmarkalaust.', 'Umbunarkerfið er mjög næmt.'], b: 'Me 604, 609' },
    { id: 'depurd', n: 'Vonleysi og þreyta', p: [0.2, 3.95, 0.8], x: 'Erfitt er að fara fram úr rúminu.', kedja: ['Áhugi og gleði hverfa.', 'Boð með mónóamínum eru líklega lítil.', 'Skapið er komið langt niður.'], b: 'Me 602, 620' },
  ],
  maeling: {
    h: 'Hvernig greinist þetta?', x: 'Engin blóðprufa sýnir geðhvörf. Læknir metur söguna, líka tímabilin þegar fólki leið óvenju vel.', b: 'Me 603; GG 444',
    lidir: [
      { id: 'oflaeti', n: 'Saga um oflæti', heil: 'Góðir dagar trufla ekki lífið.', x: 'Uppspennt skap og mikil orka í viku eða lengur, svo það raskar vinnu eða samskiptum.', b: 'Me 603', s: 0.25 },
      { id: 'laegd', n: 'Saga um geðlægð', heil: 'Leiði sem líður hjá.', x: 'Oft leitar fólk hjálpar í geðlægð. Þá þarf að spyrja um fyrri uppsveiflur.', b: 'Me 603; GG 444', s: 0.5 },
      { id: 'gerd', n: 'Gerð I eða II', heil: 'Á ekki við.', x: 'Gerð I hefur oflæti. Gerð II hefur vægari uppsveiflur og djúpar geðlægðir.', b: 'GG 444', s: 0.75 },
      { id: 'annad', n: 'Annað útilokað', heil: 'Á ekki við.', x: 'Vímuefni, lyf og aðrir sjúkdómar geta líkst oflæti.', b: 'Me 603', s: 0.75 },
    ],
  },
  kedja: ['Erfðir og álag', 'Taktur og boðefni fara úr skorðum', 'Taugafrumur svara of sterkt', 'Lotur af oflæti og geðlægð'],
  lyf: [{ id: 'litium', skref: 'Innri boðin', hlekkur: 2 }, { id: 'lamotrigin', skref: 'Natríumgöngin', hlekkur: 2 }, { id: 'quetiapin', skref: 'Taugamótin', hlekkur: 1 }],
  spurn: [
    { q: 'Hvað greinir geðhvörf frá þunglyndi?', o: ['Tímabil með oflæti eða vægari uppsveiflum', 'Þreyta', 'Svefnvandi', 'Breytt matarlyst'], x: 'Hin einkennin geta komið í báðum.', b: 'Me 602, 603; GG 444' },
    { q: 'Hvað getur komið oflæti af stað hjá fólki með geðhvörf?', o: ['Svefnleysi', 'D-vítamín', 'Vatnsdrykkja', 'Reglulegur háttatími'], x: 'Flugþreyta, sorg og næturvökur geta gert það.', b: 'Me 607' },
    { q: 'Hvenær byrja geðhvörf oftast?', o: ['Milli tvítugs og þrítugs', 'Á fyrsta ári', 'Um sextugt', 'Eftir áttrætt'], x: 'Þau eru jafnalgeng hjá konum og körlum.', b: 'Me 604' },
    { q: 'Hvernig er talið að litíum virki?', o: ['Það dempar innri boð í taugafrumum', 'Það eykur dópamín', 'Það lokar GABA-viðtökum', 'Það lækkar blóðsykur'], x: 'Það hægir á ensími sem endurvinnur inósítól. Ekki er þó vitað með vissu hvað ræður mestu.', b: 'GG 445; RD 620, 621' },
  ],
  visb: ['26 ára maður kemur vegna þreytu og depurðar sem hefur staðið í mánuð.', 'Í vor svaf hann þrjá tíma á nóttu og var samt fullur af orku.', 'Þá keypti hann tvo bíla sama daginn og talaði svo hratt að enginn náði þræðinum.', 'Frændi hans tekur litíum og hefur átt svipaðar lotur.'],
}
