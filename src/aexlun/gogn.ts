import type { Spurn } from '../svid/Prof'
import type { Vorn } from './Liffaeri'

export interface T { t: string; h: string; x: string; b: string; r?: string[] }
export const SAD: T[] = [
  { t: 'Eista', h: 'Hér byrjar ferðin', x: 'Eistað skiptist í 200 til 300 hólf með hlykkjóttum sáðpíplum. Þar verða til um 300 milljón sáðfrumur á dag. Pungurinn er 2 til 3 °C svalari en líkaminn og það þurfa þær.', b: '537, 539' },
  { t: 'Sáðpípla', h: 'Hver stýrir hverju?', x: '', b: '' },
  { t: 'Eistnalyppa', h: 'Lært að synda', x: 'Sáðfrumurnar þroskast hér á 10 til 14 dögum. Þær verða hreyfanlegar og geta frjóvgað egg. Þær geymast hér í nokkra mánuði.', b: '542' },
  { t: 'Sáðrás', h: 'Upp í kviðinn', x: 'Sáðrásin liggur upp úr pungnum, yfir þvagblöðruna og niður aftan við hana. Bylgjuhreyfingar í vöðvum veggjarins flytja sáðfrumurnar áfram.', b: '542' },
  { t: 'Sáðblöðrur', h: '60% af vökvanum', x: 'Basískur vökvi með frúktósa, prostaglandínum og storkupróteinum. Frúktósinn er orka fyrir sundið. Basinn ver gegn sýru í þvagrás og leggöngum.', b: '542' },
  { t: 'Blöðruhálskirtill', h: '25% af vökvanum', x: 'Kirtillinn umlykur þvagrásina rétt neðan við þvagblöðruna. Þaðan kemur mjólkurlitur vökvi með sýrustig rétt undir hlutlausu. Hann hjálpar sáðfrumunum að hreyfa sig og lifa.', b: '542, 543' },
  { t: 'Þvagrás', h: 'Út úr líkamanum', x: 'Klumbuþvagrásarkirtlar losa basískan vökva og slím á undan sæðinu. Sæði er 2,5 til 5 ml með 50 til 150 milljón sáðfrumum í hverjum ml.', b: '543' },
  { t: 'Leggöng', h: 'Um 200 milljónir leggja af stað', x: 'Leggöngin eru súr og það hamlar bakteríum. Basískt sæðið ver sáðfrumurnar. Innan við 2 milljónir komast að leghálsinum.', b: '548, 565' },
  { t: 'Leg', h: 'Þröngt í gegnum leghálsinn', x: 'Sáðfrumurnar synda með halanum. Samdrættir í leginu hjálpa þeim upp. Flestar deyja á leiðinni.', b: '565' },
  { t: 'Eggjaleiðari', h: 'Um 200 ná alla leið', x: 'Hér verður frjóvgun, oftast innan 12 til 24 klukkustunda eftir egglos. Aðeins ein sáðfruma kemst inn í eggið.', b: '565, 566' },
]
type P = [number, number, number]
/** Hlutar kvenlíffæranna. u: merki að utan, m: á miðjusniði, s: á skurði að framan. Talan er hliðrun merkis. Hnitin eru í beina líkaninu nema bein: true. */
export const KVEN: { id: string; n: string; x: string; b: string; r?: string[]; u?: [P, number]; m?: [P, number]; s?: [P, number]; bein?: boolean }[] = [
  { id: 'leg', n: 'Leg', x: 'Í laginu eins og pera, milli þvagblöðru og endaþarms. Hjá flestum hallar það fram yfir blöðruna. Botninn er hvelfingin ofan við eggjaleiðarana. Bolurinn mjókkar niður að leghálsinum. Fóstrið vex hér.', b: '548', r: ['appelbaum'], m: [[0, -3.3, -1.25], 120], u: [[-0.9, -2.2, 1.3], -150], s: [[-1.9, -2.6, 0.1], -120] },
  { id: 'slima', n: 'Legslíma', x: 'Slímhúðin innst í leginu. Kirtlar í henni næra sáðfrumur og okfrumu. Hún nærir fóstur en losnar annars við blæðingar.', b: '548', m: [[0, -2.3, 0.1], -170], s: [[0.75, -1.75, 0.1], 150] },
  { id: 'vodvi', n: 'Vöðvalag', x: 'Sléttur vöðvi sem er megnið af legveggnum. Samdrættir hans hjálpa til við að ýta barninu út í fæðingu.', b: '548', m: [[0, -2.2, 1.4], -120], s: [[-1.35, -4, 0.1], -130] },
  { id: 'leghals', n: 'Legháls', x: 'Þröngi hlutinn neðst á leginu. Hann opnast út í leggöngin og mætir þeim í um 80° horni.', b: '548', r: ['appelbaum'], m: [[0, -6.7, -0.55], 210], u: [[0.75, -5.9, 0.6], 150], s: [[0.75, -6.6, 0.1], 130] },
  { id: 'leidari', n: 'Eggjaleiðari', x: 'Tengist efra horni legsins og sveigir út að eggjastokknum. Ysti hlutinn er eins og trekt. Bifhár og vöðvar flytja eggið í átt að leginu.', b: '546', m: [[-4.6, 3.35, 0], 120], u: [[6.29, 0.81, -0.92], 40], s: [[5.25, 3.3, 0.1], 60] },
  { id: 'kogur', n: 'Kögur', x: 'Fingur á trektinni sem lykja um þroskaða eggbúið rétt fyrir egglos. Hreyfing þeirra sópar egginu inn í eggjaleiðarann.', b: '546', m: [[-2.8, 1.8, 0.8], -120], u: [[-3.34, 1.69, 0.63], -110], s: [[-2.7, 1.9, 0.8], -110] },
  { id: 'stokkur', n: 'Eggjastokkur', x: 'Á stærð og í laginu eins og mandla. Einn er hvorum megin í mjaðmagrindinni. Hér þroskast eggin og kvenhormónin myndast.', b: '544, 546', m: [[-4.75, 1, 0.35], -130], u: [[4.82, -0.28, -0.11], 110], s: [[-4.75, 0.35, 0.1], -120] },
  { id: 'eggbu', n: 'Eggbú', x: 'Hvert eggbú geymir eina eggmóðurfrumu. Oftast nær aðeins eitt fullum þroska í hverjum hring og springur við egglos.', b: '546', s: [[3.85, 1.95, 0.1], 160] },
  { id: 'gulbu', n: 'Gulbú', x: 'Tómt eggbúið verður að gulbúi eftir egglos. Fjögur hormón koma frá því: prógesterón, estrógen, relaxín og inhibín.', b: '553', s: [[4.45, 0.75, 0.1], 110] },
  { id: 'bond', n: 'Eggjastokksband', x: 'Bönd halda eggjastokkunum á sínum stað. Þetta tengir eggjastokkinn við legið.', b: '544', u: [[-2.78, -1.55, -0.26], -100] },
  { id: 'aedar', n: 'Æðar', x: 'Slagæðar eru rauðar og bláæðar bláar. Legslagæðin kemur oftast úr innri mjaðmarslagæð (a. iliaca interna). Þegar prógesterón og estrógen falla herpast slagæðar legsins og blæðingar hefjast.', b: '553', r: ['ostrowski'], u: [[-1.3, 0.1, 0.75], -170] },
  { id: 'leggong', n: 'Leggöng', x: 'Göng úr vöðva og slímhúð frá leghálsinum út úr líkamanum. Þau halla upp og aftur og hvelfing efst lykur um leghálsinn. Súrt umhverfi hamlar bakteríum.', b: '548', r: ['luo16'], m: [[0, -11.2, -0.9], 190], u: [[1.2, -10.4, 0.6], 110], s: [[1.3, -10.8, 0.1], 110] },
  { id: 'snipur', n: 'Snípur', x: 'Úr risvef sem stækkar við örvun. Aðeins fremsti hlutinn (glans) sést utan frá. Inni í líkamanum eru tveir armar (crura), um 5 cm hvor. Tvær klumbur (bulbi vestibuli) liggja til hliðar við þvagrás og leggöng.', b: '548, 549', r: ['longhurst', 'oconnell'], m: [[0, -13.5, 3.2], -90], u: [[0.3, -13.9, 3.2], -110] },
  { id: 'bladra', n: 'Þvagblaðra', x: 'Holur vöðvapoki sem geymir þvag. Hún liggur framan við leggöngin og undir leginu.', b: '517', bein: true, m: [[0, -8.9, 5.7], -80] },
  { id: 'thvagras', n: 'Þvagrás', x: 'Gengur frá þvagblöðrunni niður framan við leggöngin. Op hennar er milli snípsins og leggangaopsins.', b: '518', bein: true, m: [[0, -12.5, 1.65], -190] },
  { id: 'sambryskja', n: 'Klyftasambryskja', x: 'Brjóskið sem tengir lífbeinin saman að framan. Þvagblaðran er rétt fyrir aftan hana.', b: '517', bein: true, m: [[0, -11.4, 5.1], -90] },
  { id: 'endatharmur', n: 'Endaþarmur', x: 'Liggur aftan við legið og leggöngin.', b: '548', bein: true, m: [[0, -3.6, -6.3], 60] },
]
export const EGG: T[] = [
  { t: 'Ævin', h: '', x: '', b: '' },
  { t: 'Egglos', h: 'Kögrið grípur eggið', x: 'Eggbúið gefur sig og eggið fer út. Kögrið sópar því inn í eggjaleiðarann. Bifhár og vöðvar flytja það áfram.', b: '546' },
  { t: 'Frjóvgun', h: '', x: '', b: '' },
  { t: 'Klofnun', h: '', x: '', b: '' },
  { t: 'Blöðrustig', h: 'Tveir hópar frumna', x: 'Á 4. til 5. degi er komið vökvafyllt hol. Innri frumumassinn verður að fósturvísinum. Næringarhýðið yst verður að fósturhluta fylgjunnar.', b: '567, 568' },
  { t: 'Bólfesta', h: 'Um sex dögum eftir frjóvgun', x: 'Innri frumumassinn snýr að legslímunni. Næringarhýðið losar ensím og grefur sig inn. Það myndar hCG sem heldur gulbúinu á lífi, svo blæðingar hefjast ekki.', b: '567, 568' },
]
export const FRJ: [string, string][] = [
  ['Síðasti spölurinn', 'Um 200 sáðfrumur ná hingað. Í líkama konunnar verða þær virkari og tilbúnar að renna saman við eggið.'],
  ['Í gegnum kragann', 'Kragafrumur umlykja eggið. Sáðfruman þrýstir sér á milli þeirra og binst glærhjúpnum.'],
  ['Ensím opna leið', 'Akrósómið er hetta fremst á höfðinu. Ensím úr því melta gang gegnum glærhjúpinn.'],
  ['Eggið lokast', 'Sú fyrsta sem nær að himnu eggsins rennur saman við hana. Þá lokast eggið fyrir hinum. Eggið klárar meiósu II og önnur skautfruman myndast.'],
  ['Okfruma', 'Kjarnarnir renna saman. Hvor kom með 23 litninga. Nú eru þeir 46.'],
]
export const KLO: [string, string, string][] = [
  ['Okfruma', 'Frjóvgað egg er ein fruma með 46 litninga.', '566'],
  ['Eftir um 30 klukkustundir', 'Fyrstu skiptingunni er lokið. Hún er mítósa, svo báðar frumurnar fá alla 46 litningana.', '567, 568'],
  ['Annar dagur', 'Fjórar frumur. Þær minnka við hverja skiptingu því klasinn sjálfur stækkar ekki.', '567'],
  ['Áfram skipt', 'Átta frumur á leið niður eggjaleiðarann.', '567'],
  ['Dagur 3 til 4: morula', 'Þéttur frumuklasi. Hann er enn á stærð við okfrumuna og nálgast legið.', '567, 568'],
]
export const MED = ['Vikurnar', 'Fylgjan', 'Fæðingin', 'Brjóstagjöf']
export const VARNIR: { id: Vorn | 'karl'; n: string; h: string; x: string; r: [number, string]; b: string }[] = [
  { id: 'ekkert', n: 'Engin vörn', h: 'Engin hindrun', x: 'Af hverjum 100 konum sem nota enga vörn verða 85 óvart þungaðar á fyrsta árinu.', r: [85, '85'], b: '555' },
  { id: 'smokkur', n: 'Smokkur', h: 'Hindrun við upphaf leiðar', x: 'Latexhlíf sem heldur sæðinu frá leggöngunum. Hún ver líka að hluta gegn kynsjúkdómum.', r: [2, '15'], b: '555, 556' },
  { id: 'saedi', n: 'Sæðisdrepandi efni', h: 'Sáðfrumurnar deyja', x: 'Efnið rífur frumuhimnu sáðfrumnanna. Það virkar betur með hettu eða smokk en eitt og sér.', r: [15, '29'], b: '555, 556' },
  { id: 'hetta', n: 'Hetta', h: 'Lok á leghálsinn', x: 'Gúmmíhvelfing sem er sett yfir leghálsinn með sæðisdrepandi kremi.', r: [6, '16'], b: '555, 556' },
  { id: 'pilla', n: 'Samsetta pillan', h: 'Ekkert egglos', x: 'Estrógen og prógestín halda FSH og LH niðri. LH-toppurinn kemur ekki, svo ekkert egg losnar. Slímið í leghálsinum þykknar líka.', r: [0.3, '1 til 2'], b: '555, 556' },
  { id: 'lykkja', n: 'Koparlykkja', h: 'Stopp í leginu', x: 'Lykkjan situr í leginu og kemur í veg fyrir að sáðfrumur komist í eggjaleiðarana. Hún endist í allt að 10 ár.', r: [0.6, '0,8'], b: '555, 556' },
  { id: 'bond', n: 'Aðgerð konu', h: 'Eggjaleiðurunum lokað', x: 'Ófrjósemisaðgerð þar sem báðum eggjaleiðurum er lokað. Egg og sáðfruma ná þá ekki saman.', r: [0.5, '0,5'], b: '555' },
  { id: 'karl', n: 'Aðgerð karls', h: 'Skorið á sáðrásina', x: 'Ófrjósemisaðgerð. Sáðfrumur verða áfram til en komast ekki út. Átfrumur eyða þeim. Testósterón fer með blóðinu og helst óbreytt.', r: [0.1, '0,15'], b: '555' },
]
export const SPURN: Spurn[] = [
  { q: 'Hvar verða sáðfrumur hreyfanlegar?', o: ['Í eistnalyppunni', 'Í sáðpíplunum', 'Í sáðrásinni', 'Í þvagrásinni'], x: 'Þroskunin þar tekur 10 til 14 daga.', b: '542' },
  { q: 'Hvaða kirtill myndar mest af vökvanum í sæði?', o: ['Sáðblöðrur, um 60%', 'Blöðruhálskirtill, um 60%', 'Klumbuþvagrásarkirtlar, um 60%', 'Eistun, um 60%'], x: 'Blöðruhálskirtillinn leggur til um 25%.', b: '542' },
  { q: 'Hvað gerir LH í eistum?', o: ['Lætur Leydig-frumur mynda testósterón', 'Lætur Sertoli-frumur mynda inhibín', 'Stöðvar testósterón', 'Lætur sáðfrumur synda'], x: 'FSH og testósterón vinna saman á Sertoli-frumunum og örva sáðfrumumyndun.', b: '541' },
  { q: 'Hvað hemur FSH hjá karli þegar nóg er af sáðfrumum?', o: ['Inhibín', 'Oxýtósín', 'Prólaktín', 'hCG'], x: 'Sertoli-frumur losa inhibín.', b: '541' },
  { q: 'Hvað veldur egglosi?', o: ['Skyndileg hækkun á LH', 'Skyndilegt fall í estrógeni', 'Hækkun prógesteróns', 'Hækkun inhibíns'], x: 'Hátt estrógen kveikir á LH-toppnum. Það er jákvæð afturvirkni.', b: '552, 553' },
  { q: 'Hvað myndar gulbúið?', o: ['Prógesterón og estrógen', 'FSH og LH', 'Aðeins GnRH', 'hCG'], x: 'Líka relaxín og inhibín.', b: '553' },
  { q: 'Hvers vegna hefjast blæðingar ef eggið frjóvgast ekki?', o: ['Gulbúið rýrnar og prógesterón og estrógen falla', 'LH rýkur upp', 'Legið missir vöðvakraft', 'Eggið springur í leginu'], x: 'Án hCG lifir gulbúið í um tvær vikur.', b: '553, 554' },
  { q: 'Hvað verður um líkamshitann eftir egglos?', o: ['Hann hækkar um 0,3 til 0,6 °C', 'Hann lækkar um 1 °C', 'Hann breytist ekki', 'Hann hækkar um 3 °C'], x: 'Það er prógesterón frá gulbúinu sem veldur því.', r: ['sharkey', 'baker'] },
  { q: 'Eggmóðurfrumum fækkar frá fæðingu. Hve margar eru í hvorum eggjastokk við kynþroska?', o: ['Um 40.000', 'Um 400', 'Um 2 milljónir', 'Um 4 milljónir'], x: 'Um 400 þeirra þroskast og losna á ævinni.', b: '546' },
  { q: 'Hvenær lýkur eggið meiósu II?', o: ['Þegar sáðfruma kemst inn', 'Við fæðingu', 'Við kynþroska', 'Rétt fyrir egglos'], x: 'Þá myndast önnur skautfruman.', b: '546, 566' },
  { q: 'Hvar verður frjóvgun oftast?', o: ['Í eggjaleiðara', 'Í legi', 'Í eggjastokki', 'Í leghálsi'], x: 'Innan 12 til 24 klukkustunda eftir egglos.', b: '565' },
  { q: 'Hvað verður úr næringarhýði blöðrustigsins?', o: ['Fósturhluti fylgjunnar', 'Fósturvísirinn sjálfur', 'Legslíman', 'Gulbúið'], x: 'Innri frumumassinn verður að fósturvísinum.', b: '567' },
  { q: 'Hvaða hormón nema þungunarpróf?', o: ['hCG', 'FSH', 'Oxýtósín', 'Relaxín'], x: 'Það er mælanlegt í þvagi um átta dögum eftir frjóvgun.', b: '568, 576' },
  { q: 'Hvernig er blóðið í naflaslagæðunum?', o: ['Súrefnissnautt, á leið til fylgju', 'Súrefnisríkt, á leið til fósturs', 'Blandað blóði móður', 'Súrefnisríkt, á leið til fylgju'], x: 'Naflabláæðin flytur súrefnisríka blóðið til fóstursins.', b: '571' },
  { q: 'Hvernig stöðvast jákvæða afturvirknin í fæðingu?', o: ['Barnið fæðist og hættir að teygja á leghálsinum', 'Oxýtósín klárast', 'Prógesterón rýkur upp', 'Legið þreytist'], x: 'Þá hætta teygjunemarnir að senda boð til undirstúku.', b: '577' },
  { q: 'Hvaða hormón losar mjólkina út í gangana?', o: ['Oxýtósín', 'Prólaktín', 'Estrógen', 'hPL'], x: 'Prólaktín sér um framleiðsluna en oxýtósín um afhendinguna.', b: '578, 579' },
]
export function hringtexti(d: number): { h: string; x: string; b: string; r?: string[] } {
  if (d < 5.2) return { h: 'Dagur 1 til 5: blæðingar', x: 'Gulbúið er horfið og prógesterón og estrógen lág. Æðarnar þrengjast, efsta lag slímunnar fær ekki blóð og flagnar af. Það eru 50 til 150 ml af blóði, vökva og frumum.', b: '552, 553' }
  if (d < 11.3) return { h: 'Dagur 6 til 13: fyrir egglos', x: 'FSH hefur ræst nokkur eggbú. Eitt verður ríkjandi og myndar estrógen. Estrógenið þykkir legslímuna á ný.', b: '553' }
  if (d < 13.6) return { h: 'Estrógenið kveikir á LH', x: 'Nú er estrógenið svo hátt að það örvar GnRH og LH í stað þess að halda þeim niðri. Þetta er jákvæð afturvirkni.', b: '553' }
  if (d < 15.4) return { h: 'Dagur 14: egglos', x: 'LH-toppurinn sprengir eggbúið. Eggið losnar og kögrið grípur það.', b: '553' }
  if (d < 24.5) return { h: 'Dagur 15 til 28: gulbúsfasi', x: 'LH breytir tóma eggbúinu í gulbú. Það myndar prógesterón og estrógen. Kirtlar og æðar í legslímunni vaxa og bíða eftir fósturvísi. Hitinn hækkar um 0,3 til 0,6 °C.', b: '553', r: ['sharkey', 'baker'] }
  return { h: 'Engin frjóvgun', x: 'Gulbúið rýrnar eftir um tvær vikur og verður að ljósabúi. Án hormónanna endist slíman ekki og blæðingar byrja. Ef egg hefði frjóvgast hefði hCG bjargað gulbúinu.', b: '553, 554' }
}
export function aevitexti(a: number): [string, string, string, string[]?] {
  if (a < 1) return ['Við fæðingu: 200.000 til 2 milljónir', 'Allar eggmóðurfrumurnar eru komnar. Meiósa I hófst í fósturlífi en stöðvaðist. Engar nýjar bætast við síðar.', '546']
  if (a < 12) return ['Bernskan', 'Flestar eggmóðurfrumurnar hrörna. Hinar bíða í hálfkláraðri meiósu I.', '546']
  if (a < 16) return ['Kynþroski: um 40.000 eftir', 'Hormónabreytingar byrja um 10 ára. GnRH, FSH og LH ræsa eggbú í hverjum mánuði.', '546, 557']
  if (a < 40) return ['Frjósemisárin', 'Um 400 egg losna á allri ævinni. Úr hverri eggmóðurfrumu verður eitt egg og litlar skautfrumur sem eyðast.', '546']
  if (a < 51) return ['Eggbúin klárast', 'Milli fertugs og fimmtugs klárast eggbúin. Estrógen minnkar þótt FSH og LH séu há. Hitakóf og svitaköst eru algeng.', '557']
  return ['Tíðahvörf', 'Blæðingar hætta fyrir fullt og allt. Þau teljast orðin þegar heilt ár er liðið án blæðinga.', '557', ['harlow']]
}
