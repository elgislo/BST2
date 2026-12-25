import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d8ac98', 'Vöðvahnútur'], ['#c85f66', 'Legvöðvi'], ['#c02a36', 'Legslíma'], ['#ffc04a', 'Estrógen'], ['#5ab0ff', 'Prógesterón']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const vodvahnutar: Sjukdomur = {
  id: 'vodvahnutar', n: 'Vöðvahnútar í legi', flokkur: 'aexlun', iBlodi: false, lina: 'Góðkynja hnútar úr sléttum vöðva og bandvef', litur: '#d8a08c', leit: 'vöðvahnútar vöðvaæxli leg miklar blæðingar tíðir góðkynja sléttvöðvaæxli fibroids leiomyoma myoma',
  hvar: {
    h: 'Í vöðva legsins', x: 'Þetta eru mjög algeng, góðkynja æxli. Flestir hnútar valda engum einkennum. Smelltu á stað.', b: 'Ro 693', r: ['hnu_phys'],
    stadir: [
      { id: 'leg', n: 'Leg', p: [0, -0.7, 0.35], hl: 90, lif: ['leg'], d: 7, m: 'Hnútar í vöðvanum', an: { h: 'Þykkur sléttur vöðvi', x: 'Vöðvalagið er stærsti hluti legveggjarins og dregst saman í fæðingu.', b: '548' }, med: { h: 'Hnútar á þremur stöðum', x: 'Þeir geta verið inni í vöðvanum, undir slímhúðinni eða utarlega, undir hálunni.', b: 'Ro 693' } },
      { id: 'stokkar', n: 'Eggjastokkar', p: [0.5, -0.35, 0.3], hl: 90, lif: ['eggjastokkar'], d: 7, m: 'Hormónin örva vöxtinn', med: { h: 'Estrógen og prógesterón', x: 'Hnútarnir vaxa á meðan hormónin eru til staðar og skreppa oftast eftir tíðahvörf.', b: 'Ro 693', r: ['hnu_phys'] } },
      { id: 'bladra', n: 'Þvagblaðra', p: [0, -1.15, 0.55], hl: -90, lif: ['thvagbladra'], d: 7, m: 'Þrýstingur', med: { h: 'Stórir hnútar taka pláss', x: 'Þeir geta þrýst á blöðruna eða endaþarminn.', r: ['hnu_nytt'] } },
      { id: 'mergur', n: 'Beinmergur', p: [-0.55, -0.5, 0.1], hl: -90, lif: ['beinmergur'], d: 11, m: 'Vantar járn', med: { h: 'Blóðleysi', x: 'Miklar tíðablæðingar geta tæmt járnforðann.', r: ['hnu_blaed', 'hnu_nytt'] } },
    ],
  },
  bilun: {
    sena: 'Legvodvi', horn: HORN, lykill: LYKILL,
    heil: { h: 'Vöðvinn er jafn', x: 'Sléttvöðvafrumurnar liggja í knippum og geta dregist saman í takt.', b: '548' },
    sjuk: { h: 'Afmarkaðir hnútar', x: 'Frumuknippin liggja í hvirflum og mikið millifrumuefni er á milli þeirra. Þess vegna eru hnútarnir þéttir viðkomu.', b: 'Ro 693', r: ['hnu_phys'] },
  },
  framvinda: {
    sena: 'Legvodvi', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Samfelldur vöðvi', x: 'Sléttur vöðvi myndar mestan hluta legveggjarins.', b: '548' },
      { n: 'Upphaf', h: 'Ein fruma fjölgar sér', x: 'Hver hnútur er kominn af einni vöðvafrumu. Í um 70% hnúta er breyting í geninu MED12.', b: 'Ro 693', r: ['hnu_nytt', 'hnu_phys'] },
      { n: 'Vöxtur', h: 'Hormón halda honum gangandi', x: 'Estrógen gerir frumurnar næmar fyrir prógesteróni. Þá fjölgar þeim og þær mynda mikið millifrumuefni.', r: ['hnu_phys'] },
      { n: 'Einkenni', h: 'Hjá minnihluta', x: 'Um 70% fá hnúta fyrir fimmtugt en aðeins 15–30% þeirra finna fyrir þeim. Litlir hnútar geta valdið mikilli blæðingu ef þeir skaga inn í legholið.', r: ['hnu_nytt', 'hnu_phys', 'hnu_blaed'] },
      { n: 'Eftir tíðahvörf', h: 'Hnútarnir skreppa', x: 'Hormónin lækka og blæðingarnar hætta.', b: 'Ro 693' },
    ],
    smatt: 'Í aðgerð vegna hnúta finnst óvænt illkynja mein hjá um 1 af 495 til 1 af 1.110 konum. Blæðing eftir tíðahvörf á sér oftast aðrar skýringar en hnúta og þarf alltaf skoðun.',
  },
  einkenni: [
    { id: 'blaeding', n: 'Miklar tíðablæðingar', p: [0, -1.0, 0.4], x: 'Þær geta líka staðið lengur en áður.', kedja: ['Slímhúðin yfir hnútnum er stærri.', 'Æðar og samdrættir vöðvans raskast.', 'Hnútur skagar inn í legholið.'], r: ['hnu_blaed', 'hnu_nytt'] },
    { id: 'threyta', n: 'Þreyta og mæði', p: [-0.5, 3.9, 0.5], x: 'Hún getur bent til blóðleysis.', kedja: ['Færri rauð blóðkorn myndast.', 'Járnið klárast.', 'Mikið blóð tapast í hverjum mánuði.'], b: '338', r: ['hnu_nytt'] },
    { id: 'pissa', n: 'Þrýstingur á blöðru', p: [0, -1.15, 0.55], x: 'Hnútar aftan á leginu geta líka þrýst á endaþarminn.', kedja: ['Blaðran hefur minna pláss.', 'Stór hnútur ýtir á hana.'], r: ['hnu_nytt'] },
    { id: 'frjosemi', n: 'Erfitt að verða þunguð', p: [0, -0.6, 0.35], x: 'Fósturlát geta líka orðið fleiri.', kedja: ['Fósturvísirinn festist síður.', 'Hnútur er nálægt legholinu.'], r: ['hnu_phys', 'hnu_nytt'] },
  ],
  maeling: {
    h: 'Hvernig greinast þeir?', x: 'Myndgreining segir mest.', r: ['hnu_nytt'],
    lidir: [
      { id: 'omun', n: 'Ómskoðun', heil: 'Vöðvinn er jafn.', x: 'Hnútarnir sjást sem afmarkaðar kúlur. Stærðin ein segir ekki til um einkennin.', r: ['hnu_nytt'], s: 0.75 },
      { id: 'jarn', n: 'Blóðrauði og járn', heil: 'Innan marka.', x: 'Lág gildi sýna að meira blóð tapast en líkaminn ræður við að bæta upp.', r: ['hnu_blaed', 'hnu_nytt'], s: 0.75 },
      { id: 'vefur', n: 'Vefjasýni úr hnút', heil: 'Samsíða vöðvaknippi.', x: 'Eftir aðgerð er hnúturinn skoðaður í smásjá. Þar sjást knippi af vöðvafrumum sem líkjast venjulegum legvöðva.', b: 'Ro 693', s: 0.5 },
    ],
  },
  kedja: ['Ein vöðvafruma breytist', 'Hormónin örva vöxt', 'Hnúturinn stækkar', 'Blæðing og þrýstingur'],
  lyf: [{ id: 'ibufen', skref: 'Verkurinn', hlekkur: 3 }],
  inngrip: [
    { id: 'taka', n: 'Hnútataka', hlekkur: 2, an: 3, med: 6, h: 'Hnútarnir skornir burt', x: 'Legið er áfram. Í breskri rannsókn voru lífsgæði aðeins meiri tveimur árum eftir hnútatöku en eftir lokun slagæða.', r: ['hnu_femme', 'hnu_nytt'] },
    { id: 'lokun', n: 'Lokun legslagæða', hlekkur: 2, an: 3, med: 5, h: 'Hnútarnir fá ekki blóð', x: 'Agnir eru settar í slagæðarnar í gegnum legg og hnútarnir skreppa. Hjá 15–32% þarf aðra aðgerð innan fárra ára.', b: 'Gr 532', r: ['hnu_nytt'] },
    { id: 'hormon', n: 'Lyf sem slökkva á hormónunum', hlekkur: 1, an: 3, med: 7, h: 'Minna estrógen og prógesterón', x: 'Relugolix stöðvar boðin frá heiladingli til eggjastokka. Með litlum skammti af hormónum svöruðu rúm 70% meðferðinni en innan við 20% af lyfleysu.', r: ['hnu_rel'] },
    { id: 'lykkja', n: 'Hormónalykkja', hlekkur: 3, an: 3, med: 8, h: 'Þynnir slímhúðina', x: 'Hún gefur frá sér hormón sem líkist prógesteróni og blæðingin minnkar. Lykkjan dettur oftar út hjá konum með hnúta en öðrum.', r: ['hnu_blaed'] },
  ],
  spurn: [
    { q: 'Hvað eru vöðvahnútar?', o: ['Góðkynja æxli úr sléttum vöðva', 'Krabbamein í legslímu', 'Blöðrur á eggjastokkum', 'Sýking í leginu'], x: 'Þeir eru vel afmarkaðir frá vöðvanum í kring.', b: 'Ro 693' },
    { q: 'Hvað gerist oftast eftir tíðahvörf?', o: ['Hnútarnir skreppa', 'Þeir stækka hraðar', 'Þeir verða að krabbameini', 'Þeir færast í eggjastokkana'], x: 'Þá lækka estrógen og prógesterón.', b: 'Ro 693' },
    { q: 'Hvaða hnútar valda helst mikilli blæðingu?', o: ['Þeir sem skaga inn í legholið', 'Þeir sem eru utan á leginu', 'Aðeins þeir allra stærstu', 'Þeir sem eru hættir að vaxa'], x: 'Staðurinn skiptir oft meira máli en stærðin.', r: ['hnu_blaed'] },
    { q: 'Hvernig lítur hnúturinn út að innan?', o: ['Vöðvaknippi í hvirflum', 'Raðir af kirtlum', 'Fullur af fitu', 'Fullur af greftri'], x: 'Mikið millifrumuefni er líka á milli frumnanna.', b: 'Ro 693', r: ['hnu_phys'] },
  ],
  visb: ['Ég er mjög algeng en flestar konur vita ekki af mér.', 'Hormón láta mig vaxa og ég skrepp eftir tíðahvörf.', 'Ég get valdið miklum blæðingum.', 'Ég er hnútur úr sléttum vöðva.'],
}
