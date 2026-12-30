import type { Spurn } from '../svid/Prof'
import type { Vorn } from './Liffaeri'

export interface T { t: string; h: string; x: string; b: string; r?: string[] }
export const SAD: T[] = [
  { t: 'Eista', h: 'Hér byrjar ferðin', x: 'Í sáðpíplum eistnanna myndast allt að um 120 milljónir sáðfrumna á dag. Pungurinn heldur þeim nokkrum gráðum svalari en kviðarholinu, því í of miklum hita eyðileggjast flestar frumur sáðpíplanna. Gangi eista ekki niður í punginn og sé ekkert gert rýrnar það, hætta á krabbameini eykst og fólk getur orðið ófrjótt.', b: 'Gu 973, 975, 977, 978; Gr 472; Ro 658' },
  { t: 'Sáðpípla', h: 'Hver stýrir hverju?', x: '', b: '' },
  { t: 'Eistnalyppa', h: 'Lært að synda', x: 'Um sex metra löng, hlykkjótt pípa þar sem sáðfrumurnar geymast og þroskast þar til þær verða hreyfanlegar og geta frjóvgað egg.', b: 'Gu 975, 976; Gr 471' },
  { t: 'Sáðrás', h: 'Upp í kviðinn', x: 'Sáðrásin liggur upp úr pungnum inn í grindarholið, aftan við þvagblöðruna, og sameinast gangi sáðblöðrunnar í sáðfallsrás.', b: 'Gr 472, 473' },
  { t: 'Sáðblöðrur', h: 'Orka og vernd', x: 'Kirtlar milli blöðru og endaþarms sem leggja til meginhluta sæðisvökvans, ríkan af frúktósa (orku handa sáðfrumunum) og prostaglandínum sem auðvelda leiðina upp legið.', b: 'Gu 976; Gr 473' },
  { t: 'Blöðruhálskirtill', h: 'Mjólkurlitur basískur vökvi', x: 'Umlykur þvagrásina neðan við blöðruna og losar þunnan, mjólkurlitan vökva sem hlutleysir sýru í leggöngum og örvar hreyfingu sáðfrumnanna.', b: 'Gu 976; Gr 468, 470' },
  { t: 'Þvagrás', h: 'Út úr líkamanum', x: 'Meðalstórt sáðlát er um 3,5 ml af sæði sem inniheldur sæðisvökva úr kirtlunum og hundruð milljóna sáðfrumna.', b: 'Gu 976, 978; Gr 470' },
  { t: 'Leggöng', h: 'Súrt umhverfi', x: 'Sýra í leggöngum hamlar bakteríum en dregur líka úr hreyfingu sáðfrumna. Vægt basískt sæðið ver þær þar til þær komast upp að leghálsi.', b: 'Gu 976; 548, 565' },
  { t: 'Leg', h: 'Þröngt í gegnum leghálsinn', x: 'Sáðfrumurnar synda með svipuhalanum og samdrættir í legi og eggjaleiðurum (m.a. vegna prostaglandína) hjálpa fyrstu sáðfrumunum upp á örfáum mínútum.', b: 'Gu 976' },
  { t: 'Eggjaleiðari', h: 'Frjóvgun í bungu leiðarans', x: 'Hér, í víðari hluta eggjaleiðarans (ampulla), verður frjóvgun. Aðeins ein sáðfruma kemst inn í eggið.', b: 'Gr 478, 479; Gu 977, 1003' },
]
type P = [number, number, number]
/** Hlutar kvenlíffæranna. u: merki að utan, m: á miðjusniði, s: á skurði að framan. Talan er hliðrun merkis. Hnitin eru í beina líkaninu nema bein: true. */
export const KVEN: { id: string; n: string; x: string; b: string; r?: string[]; u?: [P, number]; m?: [P, number]; s?: [P, number]; bein?: boolean }[] = [
  { id: 'leg', n: 'Leg', x: 'Liggur í grindarholi milli þvagblöðru og endaþarms og hallar yfirleitt fram yfir blöðruna. Efst er botninn, svo bolurinn þar sem fósturvísir tekur bólfestu og neðst leghálsinn.', b: 'Gr 424, 477, 478', r: ['appelbaum'], m: [[0, -3.3, -1.25], 120], u: [[-0.9, -2.2, 1.3], -150], s: [[-1.9, -2.6, 0.1], -120] },
  { id: 'slima', n: 'Legslíma', x: 'Innsta lag legsins sem þykknar í hverjum tíðahring fyrir estrógen og prógesterón, tekur á móti fósturvísi ef frjóvgun verður en flagnar annars af.', b: 'Gu 992, 993, 1005', m: [[0, -2.3, 0.1], -170], s: [[0.75, -1.75, 0.1], 150] },
  { id: 'vodvi', n: 'Vöðvalag', x: 'Þykkt lag af sléttum vöðva sem myndar meginhluta legveggjarins og knýr fæðingarhríðirnar undir áhrifum oxýtósíns.', b: 'Gu 988, 1012, 1013', m: [[0, -2.2, 1.4], -120], s: [[-1.35, -4, 0.1], -130] },
  { id: 'leghals', n: 'Legháls', x: 'Þröngi neðri hluti legsins sem opnast niður í leggöngin. Við fæðingu teygist á honum og það kveikir á oxýtósínlosun.', b: 'Gr 478, 480; Gu 1013', r: ['appelbaum'], m: [[0, -6.7, -0.55], 210], u: [[0.75, -5.9, 0.6], 150], s: [[0.75, -6.6, 0.1], 130] },
  { id: 'leidari', n: 'Eggjaleiðari', x: 'Gengur út frá efra horni legsins að eggjastokknum og endar í trekt. Bifhár og vöðvasamdrættir flytja eggið að leginu, en frjóvgun verður oftast í bungunni.', b: 'Gr 478, 479; Al 582; Gu 24', m: [[-4.6, 3.35, 0], 120], u: [[6.29, 0.81, -0.92], 40], s: [[5.25, 3.3, 0.1], 60] },
  { id: 'kogur', n: 'Kögur', x: 'Fingurlaga útskot á trekt eggjaleiðarans sem grípa eggið þegar það losnar úr eggjastokknum við egglos.', b: 'Gr 478, 479; Gu 988', m: [[-2.8, 1.8, 0.8], -120], u: [[-3.34, 1.69, 0.63], -110], s: [[-2.7, 1.9, 0.8], -110] },
  { id: 'stokkur', n: 'Eggjastokkur', x: 'Liggja á hliðarveggjum grindarholsins. Þar þroskast eggfrumur og kvenhormónin estrógen og prógesterón verða til.', b: 'Gr 476; Gu 987, 989', m: [[-4.75, 1, 0.35], -130], u: [[4.82, -0.28, -0.11], 110], s: [[-4.75, 0.35, 0.1], -120] },
  { id: 'eggbu', n: 'Eggbú', x: 'Eggmóðurfruma umvafin næringarfrumum (granulósufrumum). FSH vekur 6 til 12 eggbú í hverjum hring en oftast þroskast eitt til fulls og springur.', b: 'Gu 989, 990', s: [[3.85, 1.95, 0.1], 160] },
  { id: 'gulbu', n: 'Gulbú', x: 'Verður til úr tómum vegg eggbúsins eftir egglos og myndar mikið prógesterón ásamt estrógeni og inhibíni.', b: 'Gu 991, 998', s: [[4.45, 0.75, 0.1], 110] },
  { id: 'bond', n: 'Eggjastokksband', x: 'Bandvefsstrengur sem festir eggjastokkinn við legið og heldur honum á sínum stað í grindinni.', b: 'Gr 475; Gu 988', u: [[-2.78, -1.55, -0.26], -100] },
  { id: 'aedar', n: 'Æðar', x: 'Blóðflæði til legslímunnar minnkar skarpt þegar prógesterón og estrógen falla í lok tíðahringsins, og þá losnar efsta lagið sem blæðingar.', b: 'Gu 993, 998', r: ['ostrowski'], u: [[-1.3, 0.1, 0.75], -170] },
  { id: 'leggong', n: 'Leggöng', x: 'Teygjanleg göng frá leghálsi niður gegnum grindarbotninn, með hvelfingu efst kringum leghálsinn.', b: 'Gr 456, 480', r: ['luo16'], m: [[0, -11.2, -0.9], 190], u: [[1.2, -10.4, 0.6], 110], s: [[1.3, -10.8, 0.1], 110] },
  { id: 'snipur', n: 'Snípur', x: 'Risvefur sem festist við grindarbogann með tveimur örmum að innan, en aðeins fremsti hlutinn (glans) sést utan frá ásamt klumbum við leggangaopið.', b: 'Gr 425, 475', r: ['longhurst', 'oconnell'], m: [[0, -13.5, 3.2], -90], u: [[0.3, -13.9, 3.2], -110] },
  { id: 'bladra', n: 'Þvagblaðra', x: 'Holur vöðvapoki sem geymir þvag, liggur framan við leggöng og undir leginu aftan við lífbeinin.', b: 'Gr 424, 466; Gu 307', bein: true, m: [[0, -8.9, 5.7], -80] },
  { id: 'thvagras', n: 'Þvagrás', x: 'Stutt göng hjá konum frá þvagblöðru niður framan við leggöngin, sem opnast rétt framan við leggangaopið.', b: 'Gr 466, 469', bein: true, m: [[0, -12.5, 1.65], -190] },
  { id: 'sambryskja', n: 'Klyftasambryskja', x: 'Þráðbrjósksliður sem tengir hægra og vinstra lífbein saman að framan, rétt framan við þvagblöðruna.', b: 'Gr 448', bein: true, m: [[0, -11.4, 5.1], -90] },
  { id: 'endatharmur', n: 'Endaþarmur', x: 'Neðsti hluti digurgirnis á afturvegg grindarholsins, beint aftan við legið og leggöngin.', b: 'Gr 320, 424', bein: true, m: [[0, -3.6, -6.3], 60] },
]
export const EGG: T[] = [
  { t: 'Ævin', h: '', x: '', b: '' },
  { t: 'Egglos', h: 'Kögrið grípur eggið', x: 'Þroskað eggbú (1 til 1,5 cm) rofnar og eggið berst inn í eggjaleiðarann þar sem kögrið sópar því inn og bifhár flytja það áfram.', b: 'Gu 990; Gr 478, 479' },
  { t: 'Frjóvgun', h: '', x: '', b: '' },
  { t: 'Klofnun', h: '', x: '', b: '' },
  { t: 'Blöðrustig', h: 'Kímblaðran kemur í legið', x: 'Á ferðinni niður eggjaleiðarann skiptir okfruman sér nokkrum sinnum og verður að kímblöðru (blastocyst) sem nærist af legseyti.', b: 'Gu 1004; 567, 568' },
  { t: 'Bólfesta', h: 'Um viku eftir egglos', x: 'Næringarhýði kímblöðrunnar (trophoblast) grefur sig inn í prógesterónþykka legslímuna, nærir fósturvísinn og losar hCG sem heldur gulbúinu á lífi.', b: 'Gu 1004, 1005, 1008' },
]
export const FRJ: [string, string, string[]?][] = [
  ['Síðasti spölurinn', 'Í kvenlíffærunum losnar kólesteról úr himnu sáðfrumunnar og hún verður virk og tilbúin að opna höfuðhettuna (capacitation).'],
  ['Í gegnum kragann', 'Granulósufrumur (kraginn) umlykja eggið enn við egglos. Sáðfruman þarf að brjótast gegnum þær að glærhjúpnum.'],
  ['Ensím opna leið', 'Akrósóm-hettan á höfði sáðfrumunnar losar hýalúrónídasa og próteinkljúfandi ensím sem melta leið gegnum kragann og glærhjúpinn.'],
  ['Eggið lokast', 'Þegar fyrsta sáðfruman nær inn lokast eggið fyrir öðrum, klárar meiósu II og losar aðra skautfrumuna.'],
  ['Okfruma', 'Kjarnarnir renna saman. Hvor kom með 23 litninga og nýja fruman hefur aftur 46. Þess vegna lokast eggið strax: með tveimur sáðfrumum yrðu litningarnir 69 og þungunin endaði yfirleitt með fósturláti.', ['cheeseman16', 'zaragoza00']],
]
export const KLO: [string, string, string][] = [
  ['Okfruma', 'Frjóvgað egg er ein tvílitna fruma með 46 litninga.', 'Al 180, 647; Gu 1003'],
  ['Eftir um 30 klukkustundir', 'Fyrstu mítósuskiptingunni er lokið. Báðar frumurnar fá fullt sett af 46 litningum.', 'Al 622; 567, 568'],
  ['Annar dagur', 'Fjórar frumur. Þær minnka við hverja skiptingu því klasinn sjálfur stækkar ekki.', 'Gu 1004; 567'],
  ['Áfram skipt', 'Átta frumur á leið niður eggjaleiðarann á fyrstu þremur til fjórum dögunum.', 'Gu 1004; 567'],
  ['Dagur 3 til 4: morula', 'Þéttur frumuklasi sem breytist í kímblöðru þegar hann nær inn í legið.', 'Gu 1004; 567, 568'],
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
  { q: 'Hvar verða sáðfrumur hreyfanlegar?', o: ['Í eistnalyppunni', 'Í sáðpíplunum', 'Í sáðrásinni', 'Í þvagrásinni'], x: 'Sáðfrumurnar geymast og þroskast í 6 metra langri eistnalyppunni þar til þær geta synt og frjóvgað.', b: 'Gu 975, 976' },
  { q: 'Hvaða kirtlar leggja til meginhluta vökvans í sæði?', o: ['Sáðblöðrur', 'Blöðruhálskirtill', 'Klumbuþvagrásarkirtlar', 'Eistun'], x: 'Sáðblöðrurnar gefa meginhluta vökvans með frúktósa og prostaglandínum, en blöðruhálskirtillinn bætir við mjólkurlitum vökva.', b: 'Gu 976; Gr 473' },
  { q: 'Hvað gerir LH í eistum?', o: ['Lætur Leydig-frumur mynda testósterón', 'Lætur Sertoli-frumur mynda inhibín', 'Stöðvar testósterón', 'Lætur sáðfrumur synda'], x: 'FSH og testósterón vinna saman á Sertoli-frumunum og örva sáðfrumumyndun.', b: 'Gu 980, 984' },
  { q: 'Hvað hemur FSH hjá karli þegar nóg er af sáðfrumum?', o: ['Inhibín', 'Oxýtósín', 'Prólaktín', 'hCG'], x: 'Sertoli-frumurnar losa inhibín sem hemur FSH beint í framhluta heiladinguls.', b: 'Gu 984' },
  { q: 'Hvað veldur egglosi?', o: ['Skyndileg hækkun á LH', 'Skyndilegt fall í estrógeni', 'Hækkun prógesteróns', 'Hækkun inhibíns'], x: 'Hátt estrógen ræsir jákvæða afturvirkni og mikinn LH-topp sem sprengir eggbúið.', b: 'Gu 990, 995, 998' },
  { q: 'Hvað myndar gulbúið?', o: ['Prógesterón og estrógen', 'FSH og LH', 'Aðeins GnRH', 'hCG'], x: 'Einnig inhibín, sem heldur FSH niðri í seinni hluta hringsins.', b: 'Gu 991, 998' },
  { q: 'Hvers vegna hefjast blæðingar ef eggið frjóvgast ekki?', o: ['Gulbúið rýrnar og prógesterón og estrógen falla', 'LH rýkur upp', 'Legið missir vöðvakraft', 'Eggið springur í leginu'], x: 'Án hCG hrörnar gulbúið um tveimur vikum eftir egglos og hormónafallið veldur því að legslíman losnar.', b: 'Gu 991, 993, 998' },
  { q: 'Hvað verður um líkamshitann eftir egglos?', o: ['Hann hækkar um 0,3 til 0,6 °C', 'Hann lækkar um 1 °C', 'Hann breytist ekki', 'Hann hækkar um 3 °C'], x: 'Það er prógesterón frá gulbúinu sem veldur því.', r: ['sharkey', 'baker'] },
  { q: 'Hve mörg egg ná venjulega fullum þroska og losna á ævi konu?', o: ['Um 300 til 500', 'Um 40.000', 'Um 2 milljónir', 'Um 4 milljónir'], x: 'Mikill meirihluti eggbúa hrörnar með aldrinum og aðeins 300 til 500 egg losna.', b: 'Gu 987', r: ['trabert20'] },
  { q: 'Hvenær lýkur eggið meiósu II?', o: ['Þegar sáðfruma kemst inn', 'Við fæðingu', 'Við kynþroska', 'Rétt fyrir egglos'], x: 'Meiósu I lýkur rétt fyrir egglos (fyrsta skautfruma), en meiósu II aðeins við frjóvgun.', b: 'Gu 1003; 546' },
  { q: 'Hvar verður frjóvgun oftast?', o: ['Í bungu eggjaleiðarans', 'Í legi', 'Í eggjastokki', 'Í leghálsi'], x: 'Eggið berst inn í eggjaleiðarann og frjóvgast yfirleitt í víðari hluta hans (ampulla).', b: 'Gr 478, 479; Gu 1003' },
  { q: 'Hvað verður úr næringarhýði kímblöðrunnar (trophoblast)?', o: ['Fósturhluti fylgjunnar', 'Fósturvísirinn sjálfur', 'Legslíman', 'Gulbúið'], x: 'Næringarhýðið grefur sig inn í legslímuna, nærir fósturvísinn og myndar hCG og fylgju.', b: 'Gu 1005, 1006, 1008' },
  { q: 'Hvaða hormón nema þungunarpróf?', o: ['hCG', 'FSH', 'Oxýtósín', 'Relaxín'], x: 'Næringarhýðið losar hCG fljótt eftir bólfestu og það kemur fram í þvagi.', b: 'Gu 1008; 568' },
  { q: 'Hvernig er blóðið í naflaslagæðunum?', o: ['Súrefnissnautt, á leið til fylgju', 'Súrefnisríkt, á leið til fósturs', 'Blandað blóði móður', 'Súrefnisríkt, á leið til fylgju'], x: 'Tvær naflaslagæðar bera súrefnissnautt blóð frá fóstri til fylgju en ein naflabláæð ber súrefnisríkt blóð til baka.', b: 'Gu 1006, 1007; 571' },
  { q: 'Hvernig stöðvast jákvæða afturvirknin í fæðingu?', o: ['Barnið fæðist og hættir að teygja á leghálsinum', 'Oxýtósín klárast', 'Prógesterón rýkur upp', 'Legið þreytist'], x: 'Teygjan á leghálsinum heldur hríðum og oxýtósíni gangandi þar til barnið er fætt.', b: 'Gu 905, 1013' },
  { q: 'Hvaða hormón losar mjólkina út í gangana?', o: ['Oxýtósín', 'Prólaktín', 'Estrógen', 'hPL'], x: 'Prólaktín örvar mjólkurmyndunina en oxýtósín kreistir mjólkina út þegar barnið sýgur.', b: 'Gu 905, 1014, 1015' },
]
export function hringtexti(d: number): { h: string; x: string; b: string; r?: string[] } {
  if (d < 5.2) return { h: 'Dagur 1 til 5: blæðingar', x: 'Gulbúið er horfið og prógesterón og estrógen falla. Æðar legslímunnar dragast saman og ysta lagið losnar: um 40 ml blóðs og 35 ml vökva.', b: 'Gu 993, 998' }
  if (d < 11.3) return { h: 'Dagur 6 til 13: fyrir egglos', x: 'FSH vekur 6 til 12 eggbú en eitt tekur forystuna og myndar sífellt meira estrógen sem byggir legslímuna upp á ný.', b: 'Gu 989, 990, 992' }
  if (d < 13.6) return { h: 'Estrógenið kveikir á LH', x: 'Hátt estrógen snýr stjórninni í jákvæða afturvirkni og kveikir á miklum LH-toppi sem nauðsynlegur er fyrir egglos.', b: 'Gu 990, 995, 998' }
  if (d < 15.4) return { h: 'Dagur 14: egglos', x: 'LH-toppurinn fær þroskaða eggbúið til að rofna, eggið losnar og kögur eggjaleiðarans grípur það.', b: 'Gu 990; Gr 478, 479' }
  if (d < 24.5) return { h: 'Dagur 15 til 28: gulbúsfasi', x: 'Tóma eggbúið breytist í gulbú sem losar prógesterón og estrógen. Legslíman verður þykk og kirtlarík fyrir hugsanlegan fósturvísi og hitinn hækkar um 0,3–0,6 °C.', b: 'Gu 991–993', r: ['sharkey', 'baker'] }
  return { h: 'Engin frjóvgun', x: 'Um tveimur vikum eftir egglos hrörnar gulbúið ef ekkert hCG berst frá fósturvísi. Hormónafallið ræsir þá nýjar blæðingar og FSH rís á ný.', b: 'Gu 991, 998, 1008' }
}
export function aevitexti(a: number): [string, string, string, string[]?] {
  if (a < 1) return ['Við fæðingu', 'Öll eggbúin eru til staðar við fæðingu, hvert með eggmóðurfrumu sem bíður í prófasa I meiósu. Engar nýjar bætast við síðar.', 'Gu 987, 989']
  if (a < 12) return ['Bernskan', 'Granulósufrumur halda eggmóðurfrumunum í biðstöðu í prófasa I á meðan stór hluti eggbúa hrörnar.', 'Gu 989']
  if (a < 16) return ['Kynþroski', 'Heiladingullinn byrjar að losa meira FSH og LH og vekur 6 til 12 eggbú í hverjum mánuði.', 'Gu 989']
  if (a < 40) return ['Frjósemisárin', 'Aðeins um 300 til 500 egg ná fullum þroska og losna á ævinni, færri hjá þeim sem ganga með börn eða taka pilluna, því þá stöðvast egglosið. Úr hverri eggmóðurfrumu verður ein eggfruma og litlar skautfrumur.', 'Gu 987, 1003', ['trabert20']]
  if (a < 51) return ['Eggbúin klárast', 'Milli fertugs og fimmtugs þverra eggbúin. Estrógen fellur nær núlli þótt FSH og LH hækki mikið vegna skorts á neikvæðri afturvirkni.', 'Gu 999']
  return ['Tíðahvörf', 'Blæðingar hætta fyrir fullt og allt þegar eggjastokkarnir hætta að mynda estrógen og prógesterón.', 'Gu 999', ['harlow']]
}
