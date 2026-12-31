/** Annað: sykur og greipaldinsafi. Hversdagsleg efni sem tengjast vímuefnum og lyfjum. Engir skammtar og engar ráðleggingar. */
import { hjarta, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], LI: P3 = [-0.8, 2.75, 0.6], BR: P3 = [0.2, 2.3, 0.6], TH: P3 = [0.1, 1, 0.9]

/* ---------- Sykur ---------- */
const SYKUR_FERD: Stod[] = [
  { id: 'munnur', n: 'Munnur', h: 'Sætt bragð', x: 'Venjulegur sykur heitir súkrósi. Hann er tvær sykrur sem hanga saman, glúkósi og frúktósi.', b: 'Gu 790', vegur: 'munnur', fra: 'tafla', til: 'virkt', lif: ['tunga', 'velinda'] },
  { id: 'tharmar', n: 'Smáþarmar', h: 'Klipptur í tvennt', x: 'Ensím í smáþörmunum klippir súkrósann í glúkósa og frúktósa. Þær fara svo út í blóðið.', b: 'Gu 790; 470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { id: 'lifur', n: 'Lifur', h: 'Geymt sem forði', x: 'Blóð frá þörmunum fer fyrst til lifrar. Lifrin geymir hluta glúkósans sem glýkógen og losar hann aftur þegar blóðsykur lækkar.', b: 'Gu 811', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  { ...hjarta(), x: ' Glúkósinn berst til allra frumna.' },
  { id: 'heili', n: 'Heili', h: 'Kveikir á umbunarkerfinu', x: 'Sætt bragð losar dópamín í umbunarkerfinu, eins og annað sem okkur þykir gott. Í rottum sem fengu sykur aðeins með hléum varð losunin meiri og þær átu í lotum.', r: ['sykavena'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'frumur', n: 'Frumurnar', h: 'Insúlín opnar frumurnar', x: 'Þegar blóðsykur hækkar losar brisið insúlín. Það hjálpar frumunum að taka glúkósann inn, svo blóðsykurinn lækkar aftur.', b: 'Gu 811, 939; 320–321', vegur: 'frumur', merki: 'Bris', fra: 'virkt', til: 'ovirkt', lif: ['bris'] },
]
const SYKUR_A: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Umbun, en varla fíkn', an: { h: 'Umbunarkerfið kennir okkur', x: 'Dópamín losnar þegar eitthvað gott gerist. Heilinn lærir að sækjast eftir því aftur.', b: '234' }, med: { h: 'Er sykur ávanabindandi?', x: 'Rottur sem fá sykur með hléum sýna hegðun sem líkist fíkn. Í fólki er lítið sem styður það. Lotuátið virðist koma af því að fá sætan og góðan mat stopult, ekki af efninu sjálfu.', r: ['sykavena', 'sykwest', 'bsykme'] } },
  { id: 'bris', n: 'Bris', p: BR, hl: 90, lif: ['bris'], d: 7, m: 'Insúlín losnar', an: { h: 'Brisið gætir blóðsykursins', x: 'Insúlín lækkar blóðsykur og glúkagon hækkar hann.', b: 'Gu 949; 320' }, med: { h: 'Blóðsykurinn fer upp og niður', x: 'Brisið losar insúlín eftir sykurinn og blóðsykurinn lækkar aftur.', b: 'Gu 939' } },
  { id: 'lifur', n: 'Lifur', p: LI, hl: -90, lif: ['lifur'], m: 'Geymir glýkógen', med: { h: 'Forðinn fyllist', x: 'Lifrin og vöðvarnir geyma glúkósa sem glýkógen.', b: 'Gu 811' } },
]
const sykurVara: Vara = { id: 'sykur', n: 'Sykur', ferd: SYKUR_FERD, ahrif: SYKUR_A, langt: [], brad: [], tolur: [], skref: [{ t: 'Ferðin', g: 'ferd' }, { t: 'Líkaminn', g: 'likami' }] }

export const sykur: Efni = {
  id: 'sykur', n: 'Sykur', virkt: 'Glúkósi', flokkur: 'annad', lina: 'Umbun án fíknar', leit: 'sykur súkrósi sucrose glúkósi frúktósi sælgæti nammi gos sykurfíkn', litur: '#f4e8d0', stadir: [AN, 'Eftir sykur', LANGT], vorur: [sykurVara],
  spurn: [
    { q: 'Í hvaða tvær sykrur er súkrósi klipptur í smáþörmunum?', o: ['Glúkósa og frúktósa', 'Glúkósa og laktósa', 'Maltósa og galaktósa', 'Frúktósa og sterkju'], x: 'Ensím í þarmaveggnum klippir sameindina í tvennt.', b: 'Gu 790' },
    { q: 'Hvað sýna rannsóknir um sykurfíkn í fólki?', o: ['Lítið styður að sykur valdi fíkn í fólki', 'Sykur veldur sömu fíkn og heróín', 'Allir verða háðir sykri', 'Sykur losar ekkert dópamín'], x: 'Hegðun sem líkist fíkn sést í rottum sem fá sykur með hléum. Í fólki er lítið sem styður það.', r: ['sykwest'] },
  ],
}

/* ---------- Greipaldinsafi ---------- */
const GREIP_FERD: Stod[] = [
  { id: 'munnur', n: 'Munnur', h: 'Glas með morgunmatnum', x: 'Greipaldinsafi er ekki vímuefni. Í honum eru efni sem breyta því hvernig líkaminn fer með lyf.', b: 'GG 130', vegur: 'munnur', fra: 'tafla', til: 'virkt', lif: ['tunga', 'velinda'] },
  { id: 'tharmar', n: 'Smáþarmar', h: 'Slekkur á ensími í þarmaveggnum', x: 'Í þarmaveggnum er ensímið CYP3A4. Það brýtur niður hluta af mörgum lyfjum áður en þau komast í blóðið. Efnin í safanum hemja ensímið, svo meira af lyfinu kemst í gegn.', b: 'GG 139, 759; 470', r: ['bgreipgf'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { id: 'lifur', n: 'Lifur', h: 'Minna brotnar niður á leiðinni', x: 'Lyf sem gleypt eru fara um lifrina áður en þau dreifast. Þegar safinn hemur CYP3A4 brotnar minna niður í fyrstu umferð og lyfið mælist hærra í blóði.', b: 'GG 130', r: ['bgreipgf'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  { ...hjarta(), x: ' Meira af lyfinu berst nú um líkamann en til stóð.' },
  { id: 'nyru', n: 'Út aftur', h: 'Út með þvagi', x: 'Lyfið og leifar þess fara að lokum út.', b: '505', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const GREIP_A: Ahrif[] = [
  { id: 'tharmar', n: 'Þarmaveggur', p: TH, hl: 90, lif: ['asgorn', 'dausgorn'], m: 'CYP3A4 hamlað', an: { h: 'Fyrsta hindrunin', x: 'Ensím í þarmaveggnum brjóta hluta lyfja niður áður en þau ná blóðinu.', b: 'GG 139' }, med: { h: 'Hindrunin veikist', x: 'Efnin í safanum hemja CYP3A4 í þarmaveggnum. Meira af sumum lyfjum kemst þá út í blóðið.', b: 'GG 139' } },
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Róandi lyf verða sterkari', med: { h: 'Benzódíazepín og geðlyf', x: 'Sum benzódíazepín og mörg geðlyf eru brotin niður af CYP3A4. Með safanum getur meira af þeim verið í blóðinu og aukaverkanir orðið meiri.', b: 'GG 463', r: ['bgreipme'] } },
  { id: 'hjarta', n: 'Hjarta', p: [0.1, 3.7, 0.7], hl: -90, lif: ['hjarta'], m: 'Blóðþrýstingslyf', med: { h: 'Sum hjartalyf mælast hærra', x: 'Safinn getur aukið það sem kemst inn af sumum blóðþrýstingslyfjum og lyfjum sem bæla ónæmiskerfið.', b: 'GG 139, 759' } },
]
const greipVara: Vara = { id: 'greip', n: 'Greipaldinsafi', ferd: GREIP_FERD, ahrif: GREIP_A, langt: [], brad: [], tolur: [], skref: [{ t: 'Ferðin', g: 'ferd' }, { t: 'Líkaminn', g: 'likami' }] }

export const greip: Efni = {
  id: 'greipaldinsafi', n: 'Greipaldinsafi', virkt: 'Lyfið', flokkur: 'annad', lina: 'Gerir sum lyf sterkari', leit: 'greip greipaldin grapefruit safi cyp3a4 furanocoumarin naringin', litur: '#f28a6b', stadir: [AN, 'Með lyfi', LANGT], vorur: [greipVara],
  spurn: [
    { q: 'Hvaða ensím hemur greipaldinsafi í þarmaveggnum?', o: ['CYP3A4', 'Laktasa', 'Amýlasa', 'Pepsín'], x: 'Meira af lyfinu kemst þá út í blóðið.', b: 'GG 139' },
    { q: 'Hvað gerist þegar CYP3A4 er hamlað?', o: ['Sum lyf mælast hærra í blóði', 'Lyfin hætta að virka', 'Nýrun skila lyfinu hraðar', 'Maginn tæmist hraðar'], x: 'Minna af lyfinu brotnar niður áður en það kemst í blóðið.', b: 'GG 130' },
  ],
}
