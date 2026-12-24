import type { Spurn } from '../svid/Prof'
/* ---------- Sýrustig ---------- */
export type Syra = 'edl' | 'halda' | 'ofondun' | 'hlaup' | 'uppkost' | 'keton'
export const SYRA: { id: Syra; n: string; h: string; x: string; b: string }[] = [
  { id: 'edl', n: 'Eðlilegt', h: 'pH 7,35 til 7,45', x: 'Þrjár varnir halda sýrustiginu stöðugu. Stuðpúðar í blóði bregðast við strax, lungun á mínútum og nýrun á dögum.', b: '530 til 532' },
  { id: 'halda', n: 'Halda í sér andanum', h: 'Súrnun af völdum öndunar', x: 'Koltvísýringur safnast fyrir, vetnisjónum fjölgar og pH fellur. Það örvar öndunarstöðina þar til þú verður að anda.', b: '447, 531' },
  { id: 'ofondun', n: 'Oföndun', h: 'Lýting af völdum öndunar', x: 'Þú blæst út meiri koltvísýringi en myndast. Vetnisjónir bindast og hverfa, jafnan fer til vinstri. Við það hækkar pH.', b: '531' },
  { id: 'hlaup', n: 'Áreynsla', h: 'Meiri bruni', x: 'Vöðvarnir mynda meiri koltvísýring. Efnanemar finna lækkað pH, þindin dregst örar og fastar saman og pH helst nærri eðlilegu.', b: '447, 531' },
  { id: 'uppkost', n: 'Langvinn uppköst', h: 'Lýting af völdum efnaskipta', x: 'Líkaminn missir sýru úr maganum, svo blóðið verður basískara. Hægari öndun heldur í koltvísýring og vinnur á móti.', b: '467, 532' },
  { id: 'keton', n: 'Ketónblóðsýring', h: 'Súrnun af völdum efnaskipta', x: 'Án insúlíns brenna frumur fitu og ketónar sýra blóðið. Hröð öndun vinnur á móti en meðferð er lífsnauðsynleg.', b: '321, 532' },
]
/* ---------- Blóðþrýstingur ---------- */
export type Atvik = 'ekkert' | 'blaeding' | 'salt' | 'standa'
export const ATVIK: { id: Atvik; n: string; h: string; x: string; b: string; s: string[] }[] = [
  { id: 'ekkert', n: 'Í hvíld', h: 'Útfall hjarta og viðnám æða', x: 'Blóðþrýstingur fer eftir útfalli hjartans, viðnámi æðanna og blóðmagni. Útfallið er slagmagn sinnum hjartsláttartíðni, um 5 lítrar á mínútu.', b: '362, 374', s: [] },
  { id: 'blaeding', n: 'Blæðing', h: 'Blóðmagnið minnkar', x: 'Þrýstingurinn fellur. Taugar svara á sekúndum en hormón vinna vökvann upp á löngum tíma.', b: '374 til 377', s: ['Þrýstinemar senda færri boð', 'Hraðari púls og þrengri æðar', 'Renín, svo angíótensín II', 'Aldósterón og ADH spara vatn'] },
  { id: 'salt', n: 'Saltmáltíð', h: 'Blóðmagnið eykst', x: 'Vatn fylgir saltinu og blóðmagnið eykst. Nú þarf að losna við bæði.', b: '376, 377, 526', s: ['Þrýstinemar senda fleiri boð', 'Flökkutaug hægir á hjartanu', 'Gáttir teygjast og losa ANP', 'Meira salt og vatn í þvagi'] },
  { id: 'standa', n: 'Standa upp', h: 'Blóðið sígur niður', x: 'Þrýstingur í höfðinu fellur en þrýstinemar laga það strax. Séu þeir seinir getur liðið yfir þig.', b: '376', s: ['Þrýstinemar senda færri boð', 'Mænukylfan bregst við', 'Púls hækkar og æðar þrengjast'] },
]
export const HATH: [string, string][] = [['Eðlilegt', 'undir 120 og undir 80'], ['Forstig', '120 til 139 eða 80 til 89'], ['1. stig', '140 til 159 eða 90 til 99'], ['2. stig', '160 eða meira, eða 100 eða meira']]
/* ---------- Hvað gerist ef ---------- */
export type Straumteg = 'taug' | 'hormon' | 'vatn' | 'blod' | 'loft'
export interface Skref { h: string; x: string; b: string; lysa: string[]; str?: [string, string, Straumteg][]; p: { puls?: number; ond?: number; thr?: number; vod?: number; mag?: number } }
export const EF: { id: string; n: string; h: string; s: Skref[] }[] = [
  { id: 'hlaup', n: 'Hlaup', h: 'Þú hleypur af stað', s: [
    { h: 'Drifkerfið kviknar', x: 'Undirstúkan sendir boð um driftaugar. Nýrnahettumergurinn losar adrenalín og noradrenalín.', b: '271, 324', lysa: ['heili', 'nyrnahettur'], str: [['heili', 'nyrnahettur', 'taug']], p: { puls: 1.3, ond: 1.1, vod: 0.3 } },
    { h: 'Hjartað hraðar sér', x: 'Driftaugar og adrenalín auka bæði hraða og kraft hjartsláttar. Útfallið eykst.', b: '324, 362', lysa: ['hjarta', 'nyrnahettur'], str: [['heili', 'hjarta', 'taug'], ['nyrnahettur', 'hjarta', 'hormon']], p: { puls: 2.3, ond: 1.3, thr: 0.75, vod: 0.45 } },
    { h: 'Blóðið fer til vöðvanna', x: 'Æðar í vöðvum víkka en þrengjast í meltingarfærum og nýrum. Melting og þvagmyndun hægja á sér.', b: '271', lysa: ['vodvar', 'hjarta'], str: [['hjarta', 'laeri', 'blod'], ['hjarta', 'laeriV', 'blod'], ['hjarta', 'armur', 'blod']], p: { puls: 2.4, ond: 1.7, thr: 0.8, vod: 0.9 } },
    { h: 'Vöðvarnir brenna meira', x: 'Hiti hækkar, koltvísýringur eykst og mjólkursýra lækkar pH. Þá sleppir blóðrauðinn súrefninu auðveldar.', b: '444', lysa: ['vodvar'], str: [['laeri', 'hjarta', 'loft'], ['laeriV', 'hjarta', 'loft']], p: { puls: 2.4, ond: 2, thr: 0.8, vod: 1 } },
    { h: 'Öndunin eykst', x: 'Efnanemar finna koltvísýringinn og lægra pH. Öndunarstöðin í mænukylfu lætur þindina vinna hraðar og dýpra.', b: '447, 531', lysa: ['lungu', 'thind', 'heili'], str: [['heili', 'thind', 'taug'], ['lungu', 'munnur', 'loft']], p: { puls: 2.4, ond: 2.7, thr: 0.8, vod: 1 } },
  ] },
  { id: 'blaeding', n: 'Blæðing', h: 'Þú missir blóð', s: [
    { h: 'Þrýstingurinn fellur', x: 'Blóðmagnið minnkar. Tapist meira en 10% fellur blóðþrýstingur og það getur verið lífshættulegt.', b: '374', lysa: ['hjarta'], str: [['hjarta', 'laeri', 'blod']], p: { puls: 1.2, thr: 0.15 } },
    { h: 'Blæðingin er stöðvuð', x: 'Æðin dregst saman, blóðflögur mynda tappa og blóðið storknar.', b: '342, 343', lysa: ['laeri'], p: { puls: 1.4, thr: 0.15 } },
    { h: 'Stillistöðin bregst við', x: 'Þrýstinemar senda færri boð til mænukylfu. Hjartað fer hraðar og æðarnar þrengjast. Það tekur sekúndur.', b: '376, 377', lysa: ['heili', 'hjarta'], str: [['hjarta', 'heili', 'taug'], ['heili', 'hjarta', 'taug']], p: { puls: 2.1, thr: 0.35 } },
    { h: 'Hormónin spara vökva', x: 'Renín fer út í blóðið frá nýrunum og úr verður angíótensín II. Aldósterón og ADH láta nýrun halda í salt og vatn.', b: '312, 377', lysa: ['nyru', 'nyrnahettur', 'heiladingull'], str: [['nyru', 'nyrnahettur', 'hormon'], ['nyrnahettur', 'nyru', 'hormon'], ['heiladingull', 'nyru', 'hormon']], p: { puls: 1.6, thr: 0.5 } },
    { h: 'Ný blóðkorn', x: 'Nýrun finna súrefnisskort og losa EPO. Rauði beinmergurinn myndar þá fleiri rauðkorn.', b: '338', lysa: ['nyru', 'beinmergur'], str: [['nyru', 'beinmergur', 'hormon']], p: { puls: 1.2, thr: 0.55 } },
  ] },
  { id: 'thurrkur', n: 'Ofþornun', h: 'Þú tapar meira vatni en þú drekkur', s: [
    { h: 'Blóðið þykknar', x: 'Blóðmagnið minnkar og osmótískur þrýstingur blóðsins hækkar.', b: '312', lysa: ['hjarta'], p: { puls: 1.3, thr: 0.35 } },
    { h: 'ADH losnar', x: 'Osmónemar í undirstúku finna breytinguna. Þeir kveikja á þorsta og ADH losnar úr afturhluta heiladinguls.', b: '312, 525', lysa: ['undirstuka', 'heiladingull'], str: [['heiladingull', 'nyru', 'hormon']], p: { puls: 1.3, thr: 0.4 } },
    { h: 'Nýrun spara vatn', x: 'ADH bætir vatnsgöngum í safnrásir. Vatn fer aftur í blóðið og þvagið verður lítið og sterkt.', b: '312, 526', lysa: ['nyru'], str: [['nyru', 'hjarta', 'vatn']], p: { puls: 1.2, thr: 0.5 } },
    { h: 'Áfengi gerir illt verra', x: 'Áfengi hemur losun ADH. Nýrun skila þá meira vatni og ofþornunin eykst. Þorsti og höfuðverkur í timburmönnum geta stafað af því.', b: '312', lysa: ['heiladingull', 'nyru', 'thvagbladra'], str: [['nyru', 'thvagbladra', 'vatn']], p: { puls: 1.4, thr: 0.3 } },
  ] },
  { id: 'maltid', n: 'Máltíð', h: 'Þú borðar', s: [
    { h: 'Sefkerfið tekur við', x: 'Flökkutaugin örvar meltingarkirtla og hreyfingar magans. Hjartað róast.', b: '272, 479', lysa: ['heili', 'magi'], str: [['heili', 'magi', 'taug']], p: { puls: 0.95, mag: 1 } },
    { h: 'Hormón stýra meltingunni', x: 'Gastrín örvar magann. Sekretín og CCK kalla á brissafa og gall þegar maukið kemur í skeifugörn.', b: '480', lysa: ['magi', 'skeifugorn', 'bris', 'gallbladra'], str: [['skeifugorn', 'bris', 'hormon'], ['skeifugorn', 'gallbladra', 'hormon']], p: { mag: 1 } },
    { h: 'Næringin fer í blóðið', x: 'Einsykrur frásogast í smáþörmum og berast með portæð til lifrar. Blóðsykurinn hækkar.', b: '474', lysa: ['asgorn', 'lifur'], str: [['asgorn', 'lifur', 'blod']], p: { mag: 0.7 } },
    { h: 'Insúlín losnar', x: 'Betafrumur í brisi losa insúlín. Vöðvar og fleiri frumur taka upp glúkósa og lifrin geymir hann sem glýkógen.', b: '321', lysa: ['bris', 'lifur', 'vodvar'], str: [['bris', 'lifur', 'hormon'], ['bris', 'laeri', 'hormon']], p: { mag: 0.4, vod: 0.35 } },
  ] },
]
export const SPURN: Spurn[] = [
  { q: 'Hvert er eðlilegt pH slagæðablóðs?', o: ['7,35 til 7,45', '7,0 til 7,2', '6,8 til 7,0', '7,6 til 7,8'], x: 'Fari það niður fyrir 7,35 heitir það súrnun, en lýting fari það yfir 7,45.', b: '530, 532' },
  { q: 'Þú heldur niðri í þér andanum. Hvað gerist?', o: ['Blóðið súrnar því CO₂ kemst ekki út', 'CO₂ minnkar og pH hækkar', 'CO₂ safnast upp og pH hækkar', 'pH breytist ekki'], x: 'CO₂ og vatn mynda kolsýru sem klofnar í H⁺ og bíkarbónat.', b: '531' },
  { q: 'Hver er hægasta en öflugasta vörnin gegn súrnun?', o: ['Nýrun, sem seyta H⁺ og halda í bíkarbónat', 'Öndunin', 'Prótein í blóði', 'Kolsýru-bíkarbónatkerfið'], x: 'Nýrun geta losað flestar sýrur sem líkaminn myndar en það tekur daga að ná fullum áhrifum.', b: '531, 532' },
  { q: 'Hvað verður um taugaboðin þegar blóðið er of súrt?', o: ['Þau dofna og kerfið slævist', 'Þau verða of ör', 'Þau valda krömpum', 'Ekkert'], x: 'Lýting gerir hið gagnstæða og oförvar taugar.', b: '532' },
  { q: 'Af hverju er þvag oftast súrt?', o: ['Nýrun seyta H⁺ í þvagið', 'Það inniheldur magasýru', 'Það inniheldur mikið bíkarbónat', 'Þvagblaðran myndar sýru'], x: 'Þannig losnar líkaminn við sýrur úr efnaskiptum.', b: '513, 531' },
  { q: 'Hvað hækkar blóðþrýsting?', o: ['Þrengri slagæðlingar', 'Víðari slagæðlingar', 'Minna blóðmagn', 'Hægari hjartsláttur'], x: 'Þrengri æðar auka viðnám.', b: '374' },
  { q: 'Hvar eru þrýstinemarnir sem fylgjast með blóðþrýstingi?', o: ['Í hálsslagæðastokk og ósæðarboga', 'Í nýrum og lifur', 'Í lungnablöðrum', 'Í þvagblöðru'], x: 'Þeir senda boð til stillistöðvar í mænukylfu.', b: '376, 377' },
  { q: 'Hvaða hormón lækkar blóðþrýsting?', o: ['ANP', 'ADH', 'Aldósterón', 'Adrenalín'], x: 'Frumur í gáttum hjartans losa það þegar þær teygjast.', b: '377' },
  { q: 'Hvað gerir angíótensín II?', o: ['Þrengir æðar og örvar losun aldósteróns', 'Víkkar æðar og eykur þvag', 'Hægir á hjartanu', 'Brýtur niður renín'], x: 'Hvort tveggja hækkar blóðþrýsting.', b: '377' },
  { q: 'Hvað bregst fyrst við eftir blæðingu?', o: ['Taugaviðbragð frá þrýstinemum', 'Aldósterón', 'EPO', 'Myndun nýrra rauðkorna'], x: 'Taugarnar bregðast við á sekúndum. Hormónin taka lengri tíma.', b: '376, 377' },
  { q: 'Hvað gerir áfengi við vökvabúskapinn?', o: ['Hemur ADH svo þvag eykst', 'Eykur ADH svo þvag minnkar', 'Eykur aldósterón', 'Hefur engin áhrif'], x: 'Þess vegna fylgir ofþornun oft drykkju.', b: '312' },
  { q: 'Hvert fer blóðið í hlaupi?', o: ['Meira til vöðva, minna til meltingar og nýrna', 'Meira til meltingar', 'Meira til nýrna', 'Jafnt um allan líkamann'], x: 'Driftaugakerfið stýrir því hvaða æðar víkka.', b: '271' },
]
