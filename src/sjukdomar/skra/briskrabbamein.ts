import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d8a072', 'Bris'], ['#a8c03c', 'Gall'], ['#7ab0f0', 'Brissafi'], ['#b0609c', 'Krabbameinsfruma'], ['#4c5ca8', 'Portæð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const briskrabbamein: Sjukdomur = {
  id: 'briskrabbamein', n: 'Briskrabbamein', flokkur: 'krabbi', lina: 'Æxli sem vex hljóðlega djúpt í kviðnum', litur: '#b0609c', leit: 'krabbamein í brisi pancreas gula KRAS Whipple brishöfuð PDAC æxli',
  hvar: {
    h: 'Djúpt á bak við magann', x: 'Um 7 af hverjum 10 æxlum eru í höfðinu, við hliðina á gallganginum. Smelltu á stað.', r: ['bkr_jama'],
    stadir: [
      { id: 'bris', n: 'Brishöfuð', p: [0.05, 1.95, 0.4], hl: 95, lif: ['bris'], d: 8, m: 'Algengasti staðurinn', an: { h: 'Gangar mætast', x: 'Gallgangurinn og brisgangurinn opnast saman út í skeifugörnina.', b: '467' }, med: { h: 'Þrengt að gallganginum', x: 'Æxli í höfðinu getur lokað fyrir gallið. Í bol og hala tekur enginn eftir því í fyrstu.', b: 'Ro 654' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.9, 0.6], hl: -90, lif: ['lifur'], d: 10, m: 'Meinvörp', med: { h: 'Frumur setjast að', x: 'Meinið dreifist oft til lifrar og lungna og stundum í bein.', b: 'Ro 654' } },
      { id: 'augu', n: 'Augu', p: [0.25, 6.65, 0.85], hl: 90, lif: ['augu'], d: 9, m: 'Gul augnhvíta', med: { h: 'Gula', x: 'Gallrauði safnast í blóðið þegar gallið kemst ekki út í þarminn.', b: 'Ro 654; Gr 417' } },
    ],
  },
  bilun: {
    sena: 'Briskrabbinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Gall og brissafi renna út', x: 'Báðir vökvarnir fara um þrönga ganga í gegnum brishöfuðið út í skeifugörn.', b: '467; Ro 654' },
    sjuk: { h: 'Æxlið klemmir gangana', x: 'Gallið kemst ekki áfram. Gangurinn og gallblaðran þenjast út.', b: 'Ro 654; Gr 417' },
  },
  framvinda: {
    sena: 'Briskrabbinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Opnir gangar', x: 'Brisið sendir meltingarsafa út í skeifugörn.', b: '467' },
      { n: 'Forstig', h: 'Breytingar inni í gangi', x: 'Stökkbreytingar safnast upp í frumum ganganna. KRAS-genið er breytt í 80 til 90% æxla.', b: 'Ro 653' },
      { n: 'Æxli', h: 'Þétt og hart', x: 'Frumurnar brjótast út úr ganginum. Þéttur bandvefur myndast í kringum þær.', b: 'Ro 654' },
      { n: 'Þrengsli', h: 'Gallið kemst ekki út', x: 'Hjá um helmingi þeirra sem hafa æxli í höfðinu veldur þetta gulu.', b: 'Ro 654' },
      { n: 'Dreifing', h: 'Með æðum og taugum', x: 'Æxlið vex snemma út í vefina í kring. Um helmingur er með meinvörp við greiningu.', b: 'Ro 654', r: ['bkr_jama'] },
    ],
    smatt: 'Flestir greinast eftir sextugt. Reykingar um það bil tvöfalda hættuna. Gula, kviðverkir og sykursýki eiga sér miklu oftar aðrar skýringar en þarf alltaf að skoða.',
  },
  einkenni: [
    { id: 'gula', n: 'Gula og dökkt þvag', p: [0.25, 6.65, 0.85], x: 'Um helmingur hefur þetta við greiningu.', kedja: ['Gallrauði fer í húð, augu og þvag.', 'Hann safnast upp í blóðinu.', 'Gall kemst ekki út í þarminn.', 'Æxlið klemmir gallganginn.'], b: 'Ro 654', r: ['bkr_jama'] },
    { id: 'verkur', n: 'Verkur aftur í bak', p: [0.35, 1.95, 0.6], x: 'Verkur er oft fyrsta einkennið en þá er meinið gjarnan langt komið.', kedja: ['Taugar við brisið verða fyrir ertingu.', 'Æxlið vex meðfram þeim.'], b: 'Ro 654', r: ['bkr_jama'] },
    { id: 'thyngd', n: 'Þyngdartap', p: [-0.1, 0.9, 0.85], x: 'Rúmur helmingur hefur lést við greiningu.', kedja: ['Líkaminn gengur á forðann.', 'Lystin minnkar og fæðan nýtist verr.', 'Meinið truflar brisið og efnaskiptin.'], b: 'Ro 654', r: ['bkr_jama'] },
    { id: 'sykur', n: 'Ný sykursýki', p: [0.55, 2.15, 0.5], x: 'Hún getur komið á undan öðrum einkennum eftir fimmtugt. Langflestir með sykursýki eru þó ekki með krabbamein.', kedja: ['Blóðsykurinn hækkar.', 'Insúlín dugar ekki lengur.', 'Æxlið truflar brisið.'], b: 'Ro 653', r: ['bkr_syki', 'bkr_jama'] },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Brisið liggur djúpt og finnst sjaldan við þreifingu. Myndir ráða mestu.', r: ['bkr_jama'],
    lidir: [
      { id: 'ct', n: 'Tölvusneiðmynd', heil: 'Jafnt bris og grannir gangar.', x: 'Hún sýnir æxlið, víkkaða ganga og hvort það liggur utan um stórar æðar.', b: 'Gr 417', r: ['bkr_jama'], s: 0.75 },
      { id: 'galli', n: 'Gallrauði í blóði', heil: 'Lágt gildi.', x: 'Hann hækkar þegar gallgangurinn lokast. Gallsteinn getur gert það sama.', b: 'Ro 654; Gr 417', s: 0.75 },
      { id: 'ca', n: 'CA 19-9', heil: 'Oftast lágt.', x: 'Efni sem mælist oft hátt. Það er ekki nógu næmt til að leita að meininu hjá frísku fólki.', b: 'Ro 654', s: 0.75 },
      { id: 'mein', n: 'Leit að meinvörpum', heil: 'Engir hnútar í lifur.', x: 'Hún ræður því hvort aðgerð kemur til greina. 10 til 15 af 100 greinast nógu snemma.', r: ['bkr_jama'], s: 1 },
    ],
  },
  kedja: ['Stökkbreytingar í frumum brisgangs', 'Frumurnar skipta sér stjórnlaust', 'Æxlið klemmir gallganginn', 'Meinvörp í lifur og víðar'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 1 }],
  inngrip: [
    { id: 'whipple', n: 'Brishöfuðið tekið', hlekkur: 2, an: 3, med: 6, h: 'Nýjar tengingar', x: 'Höfuðið er tekið ásamt skeifugörn og neðsta hluta gallgangsins. Smágirni er svo saumað við brisið, gallganginn og magann. Aðgerðin er kennd við Whipple.', r: ['bkr_jama', 'bkr_teng'] },
    { id: 'lyfjagjof', n: 'Lyf eftir aðgerð', hlekkur: 1, an: 7, med: 5, h: 'Lyfin elta stakar frumur', x: 'Í einni rannsókn lifði helmingur lengur en 54 mánuði með blöndu af fjórum lyfjum eftir aðgerð. Með einu lyfi voru það 35 mánuðir.', r: ['bkr_jama'] },
  ],
  spurn: [
    { q: 'Af hverju veldur æxli í brishöfði gulu?', o: ['Það klemmir gallganginn', 'Það eyðir lifrinni', 'Það sprengir rauðkorn', 'Það litar húðina beint'], x: 'Gallrauðinn kemst ekki út í þarminn og safnast í blóðið.', b: 'Ro 654; Gr 417' },
    { q: 'Hvaða gen er breytt í langflestum briskrabbameinum?', o: ['KRAS', 'CFTR', 'HBB', 'HLA-B27'], x: 'Það er stökkbreytt í 80 til 90% æxla.', b: 'Ro 653' },
    { q: 'Hvers vegna finnst æxli í hala brissins oft seint?', o: ['Það þrengir ekki að gallganginum', 'Það er alltaf mjög lítið', 'Það er góðkynja', 'Það sést á húðinni'], x: 'Það getur orðið stórt áður en nokkuð finnst.', b: 'Ro 654' },
    { q: 'Hvert dreifist meinið oft?', o: ['Í lifur', 'Í augu', 'Í vöðva', 'Í tennur'], x: 'Blóð frá brisi fer um portæðina til lifrar.', b: 'Ro 654; Gr 275' },
  ],
  visb: ['Líffærið liggur djúpt á bak við magann.', 'Þyngdin fellur og þvagið dökknar.', 'Augnhvítan gulnar.', 'Æxli í brishöfði klemmir gallganginn.'],
}
