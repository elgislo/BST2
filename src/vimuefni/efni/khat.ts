/** Khat og betel nut: lauf og hnetur sem eru tuggin. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6], MUN: P3 = [0.05, 6.02, 1.4], MAGI: P3 = [0.45, 2.6, 0.6]

/* ---------- Khat ---------- */
const kferd: Stod[] = [
  { id: 'munnur', n: 'Munnur', h: 'Laufin eru tuggin', x: 'Khat er runni frá Austur-Afríku og Arabíuskaga. Fersk lauf eru tuggin. Í þeim er katínón, efni sem er náskylt amfetamíni.', b: '462', r: ['bkhame', 'bkharg'], vegur: 'munnur', fra: 'tafla', til: 'virkt', lif: ['tunga', 'velinda'] },
  { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'Katínón fer út í blóðið.', b: '470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { ...hjarta(), x: 'Efnið berst með blóðinu í öll líffæri.' },
  { id: 'heili', n: 'Heili', h: 'Eins og veikt amfetamín', x: 'Katínón líkist dópamíni og amfetamíni að lögun. Þegar laufin eldast breytist katínón í katín, sem örvar aðeins um tíunda hluta á við amfetamín. Þess vegna missa laufin styrkinn á um viku.', b: '245', r: ['bkhagf', 'bkhame'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'nyru', n: 'Út aftur', h: 'Út með þvagi', x: 'Leifarnar fara að lokum út með þvagi.', b: '470, 505', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
]
const khatVara: Vara = {
  id: 'khat', n: 'Khat', tolur: [], ferd: kferd,
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ferjan', g: 'mark', lykill: [['#ff9ad0', 'Dópamín'], ['#b6ff4a', 'Metamfetamín']], smatt: 'Raunveruleg bygging dópamínferju úr mönnum með metamfetamíni, skorin í tvennt. Engin mæld bygging er til með katínóni, svo myndin sýnir metamfetamín.', st: [
      { n: AN, h: 'Ferjan tekur dópamín til baka', x: 'Eftir hvert boð flytur ferjan dópamín aftur inn í taugaendann.', b: '235' },
      { n: VIMA, h: 'Katínón er af sama flokki', x: 'Katínón er amfetamín með ketónhópi. Það örvar eins og amfetamín en veikar.', r: ['bkhagf', 'bkhame'] }] },
    { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vakandi, glaður eða kvíðinn', an: { h: 'Dópamín í hófi', x: 'Dópamín og noradrenalín stilla vöku og athygli.', b: '235' }, med: { h: 'Örvun', x: 'Khat eykur árvekni og vellíðan en getur líka valdið kvíða og ofvirkni. Svefninn truflast.', r: ['bkhagf'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Álag á hjartað', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti.', b: '359, 360' }, med: { h: 'Hjartað finnur fyrir því', x: 'Tugga á khat hefur verið tengd hjartasjúkdómum.', r: ['bkhagf'] } },
    { id: 'magi', n: 'Meltingin', p: MAGI, hl: 90, lif: ['magi'], m: 'Meltingarsjúkdómar', med: { h: 'Maginn og þarmarnir', x: 'Tugga á khat hefur líka verið tengd sjúkdómum í meltingarvegi.', r: ['bkhagf'] } },
  ],
  langt: [
    { id: 'fikn', n: 'Fíkn', p: HOFUD, hl: 90, lif: ['heili'], m: 'Andleg fíkn', med: { h: 'Erfitt að hætta', x: 'Khat getur valdið andlegri fíkn.', r: ['bkhagf'] } },
    { id: 'munnur', n: 'Munnur', p: MUN, hl: 90, sv: 'blettur', blettur: 0.16, m: 'Hvítir blettir í munni', med: { h: 'Slímhúðin breytist', x: 'Hvítir blettir í slímhúð munnsins hafa sést hjá þeim sem tyggja khat.', r: ['bkhagf'] } },
  ],
  brad: [
    { id: 'hjarta', n: 'Brjóstverkur', p: HJ, hl: 90, lif: ['hjarta'], m: 'Verkur fyrir brjósti eða hraður púls', med: { h: 'Hringdu í 112', x: 'Örvandi efni geta valdið hjartaáfalli og hjartsláttartruflunum.', r: ['bkhagf', 'bamfgf'] } },
    { id: 'gedrof', n: 'Ofsahræðsla', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Ranghugmyndir eða ofsahræðsla', med: { h: 'Örvandi efni geta valdið geðrofi', x: 'Geðrof af amfetamíni og skyldum efnum getur komið aftur við næstu notkun. Hringdu í 112 ef manneskjan er í hættu.', r: ['bamfgf'] } },
  ],
}

/* ---------- Betelhneta ---------- */
const bferd: Stod[] = [
  { id: 'munnur', n: 'Munnur', h: 'Hnetan er tuggin', x: 'Betel nut er fræ plöntunnar Areca catechu. Hún er oft tuggin í laufblaði með kalki og stundum tóbaki. Um 200 milljónir manna nota hana, mest í Asíu.', b: '462', r: ['bbetgf', 'bbetrob'], vegur: 'munnur', fra: 'tafla', til: 'virkt', lif: ['tunga', 'velinda'] },
  { ...hjarta(), x: 'Efnið berst með blóðinu í öll líffæri.' },
  { id: 'heili', n: 'Heili', h: 'Líkist asetýlkólíni', x: 'Virka efnið heitir arekólín. Það kveikir á múskarínviðtökum, sömu viðtökum og boðefnið asetýlkólín notar í ósjálfráða taugakerfinu.', b: '245', r: ['bbetrd', 'bbetgg'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'nyru', n: 'Út aftur', h: 'Út með þvagi', x: 'Leifarnar fara að lokum út með þvagi.', b: '470, 505', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
]
const betelVara: Vara = {
  id: 'betel', n: 'Betel nut', tolur: [], ferd: bferd,
  skref: [{ t: 'Ferðin', g: 'ferd' }, { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' }],
  ahrif: [
    { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Væg örvun og vellíðan', an: { h: 'Asetýlkólín ber boð', x: 'Asetýlkólín er boðefni bæði í heila og ósjálfráða taugakerfinu.', b: '234' }, med: { h: 'Vægt örvandi', x: 'Betel nut er vægt örvandi og veldur vellíðan.', r: ['bbetrd', 'bbetgf'] } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -90, lif: ['lungu'], m: 'Berkjurnar geta þrengst', med: { h: 'Erfiðara að anda', x: 'Betel nut getur valdið berkjukrampa, sérstaklega hjá fólki með astma.', r: ['bbetgf'] } },
  ],
  langt: [
    { id: 'munnur', n: 'Munnur', p: MUN, hl: 90, sv: 'blettur', blettur: 0.16, m: 'Krabbamein í munni', med: { h: 'Eitt af því sem veldur krabbameini í munni', x: 'Í Indlandi og Suðaustur-Asíu er tugga á betel einn mikilvægasti áhættuþáttur flöguþekjukrabbameins í munni og koki. Fyrst koma oft hvítir blettir í slímhúðina.', r: ['bbetrob', 'bbetgf'] } },
  ],
  brad: [
    { id: 'eitrun', n: 'Eitrun', p: MAGI, hl: 90, lif: ['magi'], m: 'Sviti, munnvatn, hægur púls', med: { h: 'Of mikil örvun á múskarínviðtaka', x: 'Eitrun líkist ofvirku sefkerfi: mikill sviti og munnvatn, uppköst og hægur púls. Hringdu í 112.', r: ['bbetgg'] } },
  ],
}

export const khat: Efni = {
  id: 'khat', n: 'Khat', virkt: 'Katínón', flokkur: 'orvandi', lina: 'Lauf sem líkjast amfetamíni', leit: 'qat kat catha edulis katínón cathinone katín', litur: '#8fd06a', stadir: [AN, VIMA, LANGT], vorur: [khatVara],
  mark: { skra: 'metamfetamin', teg: 'sog', skali: 0.98, y: -0.25, himna: 1.9, litir: ['#6fa86a', '#2b5a2a', '#c6e6bf'], n: ['Dópamínferja', [1.35, -0.9, 0.3], 60], inn: ['#ff9ad0', 'Dópamín'], lyf: ['Metamfetamín, ekki katínón', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  spurn: [
    { q: 'Hvaða efni í khat veldur vímunni?', o: ['Katínón', 'Koffín', 'Nikótín', 'THC'], x: 'Það er náskylt amfetamíni.', r: ['bkhagf', 'bkhame'] },
    { q: 'Hvers vegna missa khat-lauf styrkinn á um viku?', o: ['Katínón breytist í veikara efni, katín', 'Laufin þorna og verða eitruð', 'Bakteríur borða efnið', 'Þau gera það ekki'], x: 'Katín örvar aðeins um tíunda hluta á við amfetamín.', r: ['bkhagf'] },
  ],
}
export const betel: Efni = {
  id: 'betel', n: 'Betel nut', virkt: 'Arekólín', flokkur: 'orvandi', lina: 'Hneta sem er tuggin í Asíu', leit: 'betel areca areca catechu arecoline arekólín paan pinang', litur: '#c86a4a', stadir: [AN, VIMA, LANGT], vorur: [betelVara],
  spurn: [
    { q: 'Á hvaða viðtaka verkar arekólín úr betel nut?', o: ['Múskarínviðtaka', 'Ópíóíðviðtaka', 'CB1', 'GABA-B'], x: 'Þetta eru viðtakar fyrir asetýlkólín.', r: ['bbetrd', 'bbetgg'] },
    { q: 'Hvaða krabbamein tengist tuggu á betel?', o: ['Krabbamein í munni og koki', 'Húðkrabbamein', 'Brjóstakrabbamein', 'Blóðkrabbamein'], x: 'Það er einn helsti áhættuþátturinn í Indlandi og Suðaustur-Asíu.', r: ['bbetrob'] },
  ],
}
