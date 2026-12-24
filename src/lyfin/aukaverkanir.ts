/** Algengar og alvarlegar aukaverkanir hvers lyfs. Tölur eru úr rannsóknum (rh) og skýringar úr bók (b) eða greinum (r). */
export interface Aukaverkun {
  id: string; n: string
  /** Glóandi staður á líkamanum, í sömu hnitum og AHRIF. */
  p?: [number, number, number]
  /** Fjöldi með einkennið á lyfleysu og á lyfi, af hverjum af (100 eða 1000). */
  ley?: number; lyf?: number; af?: 100 | 1000
  /** Texti í stað „x af 100“, til dæmis „Færri en 5 af 1.000“. */
  tala?: string
  hopur?: string; rh?: string[]
  /** Nafn á lyfjahópnum ef tölurnar eiga við fleiri lyf en þetta eina. */
  heiti?: string
  /** Fyrirsögn og skýring. Ef þær vantar kemur textinn úr AHRIF færslunni kort. */
  h?: string; x?: string; b?: string; r?: string[]
  /** Gengur þetta yfir? */
  yfir?: string; ry?: string[]
  alv?: boolean
  /** AHRIF-id sem er sýnt á líkamanum þegar engin tala er til. */
  kort?: string
}
type P3 = [number, number, number]
const MUNN: P3 = [0.05, 6, 0.75], HOFUD: P3 = [0.1, 7.25, 0.7], MAGI: P3 = [0.5, 2.6, 0.8], KVID: P3 = [0, 1, 0.9], ENNI: P3 = [0, 7.45, 0.75], LAERI: P3 = [0.85, -2.6, 0.5]
const FANGAR = '200 karlar á aldrinum 16 til 25 ára í fangelsi, í 8 vikur. Þeir tóku aðeins um helming skammtanna.', FULLORDNIR = '159 fullorðnir með ADHD, í 10 vikur.', NYRU = '201 með langvinnan nýrnasjúkdóm og þunglyndi, í 12 vikur.', KRABB = '302 sjúklingar á ýmsum krabbameinslyfjum sögðu sjálfir frá. Enginn lyfleysuhópur var í rannsókninni.'
const STEP = '3.379 fullorðnir með offitu eða ofþyngd, í 68 vikur.'
const OPI = 'Fólk með langvinna verki sem tók ópíóíðalyf í töflum. Tölurnar eiga við slík lyf í heild, ekki kódeín eitt.'
const BAK = '269 manns með brjósklos og verk niður í fót. Tveir af hverjum þremur fengu prednisón í 15 daga.'
const BETA = 'Fólk með hjartabilun í 9 rannsóknum á betablokkum. Myndin sýnir þá sem bætast við miðað við lyfleysu.'
const THURR = (n: string): Partial<Aukaverkun> => ({ h: 'Af hverju þornar munnurinn?', x: `${n} eykur noradrenalín, boðefni semjuhluta taugakerfisins. Þegar semjuhlutinn hefur yfirhöndina, til dæmis í streitu, þornar munnurinn.`, b: '272, 460' })
const LYST = (n: string): Partial<Aukaverkun> => ({ h: 'Hungrið byrjar í heilanum', x: `Dópamín og noradrenalín hafa áhrif á hungur, seddu og hversu freistandi matur er. ${n} eykur bæði boðefnin.`, b: '251', r: ['vangestel'] })
const HJARTALANGT: Aukaverkun = { id: 'hjarta', n: 'Hjarta og æðar', alv: true, kort: 'hjarta', h: 'Tengsl við háþrýsting eftir langa notkun', x: 'Í sænskri rannsókn á fólki með ADHD var háþrýstingur algengari hjá þeim sem höfðu notað ADHD-lyf í mörg ár. Slík rannsókn sýnir tengsl en sannar ekki að lyfin séu orsökin.', r: ['zhang24'] }
const gedrof = (n: number, t: string): Aukaverkun => ({ id: 'gedrof', n: 'Geðrof', p: HOFUD, lyf: n, af: 1000, alv: true, hopur: `110.923 á aldrinum 13 til 25 ára á ${t}. Enginn lyfleysuhópur.`, rh: ['moran'], h: 'Mjög sjaldgæft en alvarlegt', x: 'Í geðrofi missir fólk tengsl við raunveruleikann, sér til dæmis eða heyrir það sem er ekki til staðar. Tölurnar segja hve margir greindust. Þær sanna ekki að lyfið hafi valdið því.' })

export const AUKA: Record<string, Aukaverkun[]> = {
  concerta: [
    { id: 'lyst', n: 'Minni matarlyst', p: MAGI, ley: 19, lyf: 35, hopur: FANGAR, rh: ['asherson'], ...LYST('Metýlfenídat') },
    { id: 'munnur', n: 'Munnþurrkur', p: MUNN, ley: 10, lyf: 20, hopur: FANGAR, rh: ['asherson'], ...THURR('Metýlfenídat') },
    { id: 'sviti', n: 'Sviti', p: ENNI, ley: 8, lyf: 20, hopur: FANGAR, rh: ['asherson'], h: 'Svitakirtlar hlýða bara semjuhlutanum', x: 'Flest líffæri fá boð frá bæði semjuhluta og utansemjuhluta. Svitakirtlar fá þau aðeins frá semjuhlutanum. Lyf sem ýta undir hann geta því aukið svita.', b: '271, 272' },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 10, lyf: 18, hopur: FANGAR, rh: ['asherson'], h: 'Höfuðverkur er líka algengur án lyfs', x: 'Tíu af hverjum 100 fengu höfuðverk þótt þeir tækju gervilyf. Munurinn á hópunum sýnir hvað lyfið bætir við. Rannsóknin svarar ekki af hverju verkurinn kemur.', r: ['asherson'] },
    { id: 'svefn', n: 'Svefnvandi', kort: 'svefn' },
    gedrof(1, 'metýlfenídati'), HJARTALANGT,
  ],
  elvanse: [
    { id: 'lyst', n: 'Minni matarlyst', p: MAGI, ley: 6, lyf: 33, hopur: FULLORDNIR, rh: ['adler13'], ...LYST('Dexamfetamín'), yfir: 'Hjá börnum og unglingum varði lystarleysið oft lengi. Miðgildið var 169 dagar.', ry: ['coghill17'] },
    { id: 'munnur', n: 'Munnþurrkur', p: MUNN, ley: 8, lyf: 32, hopur: FULLORDNIR, rh: ['adler13'], ...THURR('Dexamfetamín') },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 3, lyf: 25, hopur: FULLORDNIR, rh: ['adler13'], h: 'Miklu algengari en á lyfleysu', x: 'Fjórði hver fékk höfuðverk á lyfinu en aðeins þrír af hverjum 100 á gervilyfi. Rannsóknin svarar ekki af hverju.', r: ['adler13'], yfir: 'Oftast fljótt. Hjá börnum og unglingum varði hann í 2 daga að miðgildi.', ry: ['coghill17'] },
    { id: 'eird', n: 'Eirðarleysi', p: [0, 3.8, 0.9], ley: 0, lyf: 13, hopur: FULLORDNIR, rh: ['adler13'], h: 'Líkaminn er í viðbragðsstöðu', x: 'Noradrenalín vekur og undirbýr líkamann fyrir átök. Þegar það eykst getur fólki fundist það vera á iði.', b: '234, 272' },
    { id: 'svefn', n: 'Svefnleysi', p: ENNI, ley: 4, lyf: 13, hopur: FULLORDNIR, rh: ['adler13'], h: 'Vakan er hluti af verkuninni', x: 'Lyfið eykur noradrenalín, sem á þátt í að halda þér vakandi. Dexamfetamín er enn í blóðinu um kvöldið.', b: '234', r: ['pennick13'], yfir: 'Hjá börnum og unglingum varði svefnleysið í um 43 daga að miðgildi.', ry: ['coghill17'] },
    { id: 'pirr', n: 'Pirringur', p: HOFUD, ley: 4, lyf: 10, hopur: FULLORDNIR, rh: ['adler13'], h: 'Boðefnin stýra líka skapinu', x: 'Dópamín tekur þátt í tilfinningum. Lyfið breytir því ekki bara í brautum athyglinnar.', b: '235' },
    gedrof(2, 'amfetamínlyfjum'), HJARTALANGT,
  ],
  zoloft: [
    { id: 'ogledi', n: 'Ógleði', p: KVID, ley: 10, lyf: 23, hopur: `${NYRU} Uppköst talin með.`, rh: ['hedayati'], h: 'Mest af serótóníninu er í þörmunum', x: 'Yfir 90% af serótóníni líkamans er í meltingarveginum. Lyfið lokar ferjunum þar líka. Þá verður meira serótónín við taugarnar í þarmaveggnum.', r: ['guzel', 'acharekar'], yfir: 'Líklega. Hjá börnum og unglingum á sertralíni minnkaði ógleðin á 12 vikum.', ry: ['strawn'] },
    { id: 'nidur', n: 'Niðurgangur', p: [0, 0.6, 0.85], ley: 3, lyf: 13, hopur: NYRU, rh: ['hedayati'], h: 'Þarmarnir hreyfast meira', x: 'Serótónín eykur hreyfingar þarmanna. Þegar ferjurnar lokast staldrar það lengur við í þarmaveggnum.', r: ['acharekar', 'guzel'], yfir: 'Óvíst. Hjá börnum og unglingum breyttist niðurgangur ekki marktækt á 12 vikum.', ry: ['strawn'] },
    { id: 'kyn', n: 'Kynlífsvandi', kort: 'kyn', h: 'Algengt en sjaldan nefnt', x: 'Fólk segir oft ekki frá þessu nema það sé spurt. Í samantekt voru tölurnar frá 26 til 80% á þeim þunglyndislyfjum sem höfðu þessi áhrif, og sertralín var þar efst. Seinkuð fullnæging er algengust.', r: ['serretti', 'ferguson'] },
    { id: 'haett', n: 'Þegar hætt er', p: HOFUD, ley: 17, lyf: 31, hopur: 'Samantekt á mörgum þunglyndislyfjum, ekki bara sertralíni. Fólk hætti ýmist á lyfi eða lyfleysu.', rh: ['henssler'], h: 'Heilinn hafði lagað sig að lyfinu', x: 'Taugafrumurnar laga sig að lyfinu á nokkrum vikum. Fyrstu dagana eftir að því er hætt geta komið einkenni eins og svimi, ógleði og taugaspenna. Svimi er algengastur.', r: ['blier', 'kalfas'] },
    { id: 'sjalf', n: 'Sjálfsvígshegðun', kort: 'skap', alv: true, h: 'Aldurinn skiptir máli', x: 'Hjá fólki undir 25 ára var sjálfsvígshegðun algengari á þunglyndislyfjum en á lyfleysu. Engin aukning sást hjá 25 til 64 ára og hjá 65 ára og eldri var hún fátíðari. Hjálparsími Rauða krossins er 1717.', r: ['stone09'] },
    { id: 'blaed', n: 'Blæðingar', kort: 'flogur', alv: true },
  ],
  ibufen: [
    { id: 'melting', n: 'Meltingaróþægindi', p: MAGI, ley: 11, lyf: 12, hopur: '2.187 manns í 1 til 10 daga, á skömmtum sem fást án lyfseðils.', rh: ['kellstein'], h: 'Nær enginn munur við stutta notkun', x: 'Íbúfen veikir vörnina í magaslímhúðinni. Við litla skammta í fáa daga urðu þó næstum jafn margir varir við óþægindi á gervilyfi.', r: ['ouellet', 'kellstein'] },
    { id: 'einhver', n: 'Einhver aukaverkun', p: [0, 3.8, 0.9], ley: 32, lyf: 27, hopur: '2.187 manns í 1 til 10 daga, á skömmtum sem fást án lyfseðils.', rh: ['kellstein'], h: 'Fleiri kvörtuðu á lyfleysu', x: 'Fólk fær höfuðverk, þreytu og magaverk hvort sem það tekur lyf eða ekki. Þess vegna þarf alltaf að bera lyfið saman við lyfleysu.', r: ['kellstein'] },
    { id: 'blaeding', n: 'Magablæðing', p: MAGI, lyf: 5, af: 1000, tala: 'Færri en 5 af 1.000', alv: true, hopur: 'Fólk sem tók bólgueyðandi lyf af þessari gerð í heilt ár.', rh: ['bjarnason'], h: 'Hættan vex með skammtinum', x: 'COX-1 lokast og slímhúðin missir vörn. Stórir skammtar til langs tíma fjórfalda um það bil hættu á alvarlegum kvillum eins og blæðingu.', r: ['bhala', 'ouellet'] },
    { id: 'hjarta', n: 'Hjarta', kort: 'hjarta', alv: true }, { id: 'nyru', n: 'Nýru', kort: 'nyru', alv: true },
  ],
  atorvastatin: [
    { id: 'vodvar', n: 'Vöðvaverkir', p: LAERI, ley: 5, lyf: 4, hopur: '2.838 með sykursýki 2, í tæp 4 ár.', rh: ['newman08'], h: 'Verkirnir eru sjaldnast af lyfinu', x: 'Hér voru vöðvaverkir álíka algengir á gervilyfi. Stærsta samantektin fann um 11 fleiri tilfelli á hverja 1.000 á fyrsta ári. Svo lítill munur sést ekki á 100 manns.', r: ['newman08', 'reith'], yfir: 'Eftir fyrsta árið var munurinn á lyfi og lyfleysu lítill sem enginn.', ry: ['reith'] },
    { id: 'melting', n: 'Melting', p: KVID, ley: 10, lyf: 9, hopur: '2.838 með sykursýki 2, í tæp 4 ár. Aðeins það sem læknar töldu geta tengst lyfinu.', rh: ['newman08'], h: 'Enginn munur á maga og þörmum', x: 'Óþægindi í meltingarvegi voru algengasta kvörtunin í báðum hópum. Lyfið bætti engu við þau.', r: ['newman08'] },
    { id: 'skemmd', n: 'Vöðvaskemmd', p: LAERI, lyf: 1, af: 1000, tala: '1 af 1.000 til 10.000', alv: true, hopur: 'Mat evrópskra sérfræðinga á venjulegum skömmtum af statínum.', rh: ['stroes'], h: 'Vöðvafrumur leka', x: 'Skaddaðar vöðvafrumur missa ensímið kreatínkínasa út í blóðið. Þar er hægt að mæla það. Tilraunir benda til að statín trufli hvatbera í vöðvum.', r: ['stroes'] },
    { id: 'sykur', n: 'Sykursýki 2', p: [0.2, 2.3, 0.7], lyf: 4, af: 1000, tala: '4 fleiri af 1.000', alv: true, hopur: 'Samantekt á 13 rannsóknum með 91.140 manns, í 4 ár. Myndin sýnir þá sem bætast við.', rh: ['sattar', 'gastaldi'], h: 'Lítil viðbót við þekkta hættu', x: 'Næmi fyrir insúlíni og losun þess virðast minnka lítillega. Í sömu rannsóknum fækkaði hjartaáföllum og dauðsföllum meira en sykursýkistilfellum fjölgaði.', r: ['gastaldi'] },
  ],
  amlodipin: [
    { id: 'okklar', n: 'Bjúgur á ökklum', p: [0.75, -7.6, 0.3], ley: 6, lyf: 17, hopur: '7.226 manns í 22 rannsóknum, oftast í um 8 vikur.', rh: ['vukadin'], h: 'Vökvi síast út úr háræðunum', x: 'Lyfið víkkar slagæðlingana svo hærri þrýstingur nær niður í háræðar fótanna. Þá síast vökvi út í vefinn. Þetta er algengara á 10 mg en á 2,5 til 5 mg.', b: '406', r: ['pedrinelli', 'vukadin'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 11, lyf: 8, hopur: '7.226 manns í 22 rannsóknum, oftast í um 8 vikur.', rh: ['vukadin'], h: 'Færri fá höfuðverk á lyfinu', x: 'Í lítilli rannsókn var höfuðverkur algengasta aukaverkunin. Stór samantekt sýnir annað: færri fengu höfuðverk en á lyfleysu. Mögulega er það vegna lægri blóðþrýstings.', r: ['williams88', 'vukadin'] },
    { id: 'tann', n: 'Bólgið tannhold', p: MUNN, lyf: 3, hopur: '115 tannlæknasjúklingar sem höfðu tekið lyfið í meira en 3 mánuði. Þetta sást ekki hjá þeim sem tóku það ekki.', rh: ['tejnani'], h: 'Tannholdið vex', x: 'Tannholdið þykknar á milli framtannanna. Bólga vegna tannsýklu og stærri skammtar tengdust þessu.', r: ['tejnani'], yfir: 'Já, ofvöxturinn minnkaði eða hvarf þegar lyfinu var hætt.', ry: ['tejnani'] },
  ],
  omeprazol: [
    { id: 'syking', n: 'Þarmasýking', p: KVID, ley: 10, lyf: 14, af: 1000, hopur: '17.598 manns í 3 ár. Lyfið var pantóprazól, sem er náskylt ómeprazóli.', rh: ['moayyedi'], h: 'Minni sýra, veikari vörn', x: 'Saltsýran drepur margar örverur sem berast með mat. Með minni sýru komast fleiri áfram niður í þarma.', b: '464', r: ['moayyedi'] },
    { id: 'ogledi', n: 'Ógleði og höfuðverkur', kort: 'magi', h: 'Oftast vægt og stutt', x: 'Ógleði, höfuðverkur, svimi og niðurgangur hafa komið fyrir. Þetta byggir á gögnum um meira en 19.000 manns, en þar er engin tala um hvert einkenni.', r: ['solvell'], yfir: 'Já, einkennin voru oftast tímabundin.', ry: ['solvell'] },
    { id: 'haett', n: 'Þegar hætt er', kort: 'haett' }, { id: 'b12', n: 'B12-vítamín', kort: 'b12', alv: true },
  ],
  salbutamol: [
    { id: 'hjarta', n: 'Hraður hjartsláttur', p: [0.25, 3.8, 0.9], lyf: 16, hopur: '58 rannsóknir með 12.961 manns á öllum formum lyfsins, líka í æð. Tölurnar eru því hærri en af innúða.', rh: ['ma23'], h: 'Hjartað er líka með beta-viðtaka', x: 'Lyfið er ætlað berkjunum en hluti þess fer í blóðið og nær til hjartans. Í rannsókn á innöndunarlyfi fengu 1% eða færri einkenni af þessu tagi, bæði á lyfi og lyfleysu.', b: '272', r: ['fowler', 'raphael'] },
    { id: 'skjalfti', n: 'Skjálfti', p: [2.85, -1.3, 0.5], lyf: 9, hopur: '58 rannsóknir með 12.961 manns á öllum formum lyfsins, líka í æð.', rh: ['ma23'], h: 'Vöðvarnir fá líka boð', x: 'Í beinagrindarvöðvum eru beta-2-viðtakar eins og í berkjunum. Því meira sem fer í blóðið, því meiri verður skjálftinn.', r: ['fowler'], yfir: 'Já, hann hverfur yfirleitt þegar lyfið er ekki lengur tekið.', ry: ['ma23'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 6, lyf: 4, hopur: '654 með astma á innöndunarlyfi, í 12 vikur.', rh: ['raphael'], h: 'Ekki algengari en á lyfleysu', x: 'Höfuðverkur var einn algengasti kvillinn í rannsókninni. Hann var samt aðeins fátíðari hjá þeim sem fengu lyfið.', r: ['raphael'] },
    { id: 'kalium', n: 'Lágt kalíum', kort: 'kalium', alv: true },
  ],
  parasetamol: [
    { id: 'melting', n: 'Meltingaróþægindi', p: MAGI, lyf: 13, hopur: '8.633 manns tóku eitt af þremur verkjalyfjum í 1 til 7 daga. Enginn lyfleysuhópur.', rh: ['rampal'], h: 'Svipað og á öðrum verkjalyfjum', x: 'Á íbúprófeni voru þetta 12 af 100 og 19 á aspiríni. Í samantekt 13 annarra rannsókna voru aukaverkanir í heild jafn algengar á parasetamóli og lyfleysu.', r: ['rampal', 'machado'] },
    { id: 'prof', n: 'Lifrarpróf', kort: 'lifur', h: 'Lifrargildi í blóði hækka stundum', x: 'Óeðlileg lifrarpróf voru nær fjórum sinnum algengari en á lyfleysu. Óvíst er hvort það skiptir máli fyrir heilsuna.', r: ['machado'] },
    { id: 'ofskammtur', n: 'Of stór skammtur', kort: 'lifur', alv: true, h: 'Lifrin getur eyðilagst', x: 'Þá verður til meira af efninu NAPQI en lifrin ræður við. Fyrsta sólarhringinn finna margir lítið sem ekkert þótt skaðinn sé hafinn. Meðferð virkar vel ef hún byrjar snemma. Ef grunur er um of stóran skammt á því að hringja strax í 112.', r: ['ramach', 'humphries'] },
  ],
  levotyroxin: [
    { id: 'einhver', n: 'Einhver aukaverkun', p: [0, 3.8, 0.9], ley: 29, lyf: 30, hopur: '251 manns, 80 ára og eldri, með vægan hormónaskort. Fylgt eftir í að minnsta kosti eitt ár.', rh: ['mooijaart'], h: 'Nær enginn munur á lyfi og lyfleysu', x: 'Lyfið er sama sameind og hormón líkamans. Aukaverkanir koma því helst ef skammturinn er of stór. Þá fá frumurnar meira hormón en þær þurfa.', r: ['mooijaart', 'mammen'] },
    { id: 'skammtur', n: 'Of mikið hormón', p: [0.05, 5.25, 0.6], lyf: 10, hopur: '1.450 manns í bandarískri rannsókn, ekki lyfleysurannsókn. TSH var of lágt hjá 10 af 100 á lyfinu en 1 af 100 án þess.', rh: ['mammen'], h: 'Lágt TSH er viðvörunin', x: 'Þá er meira hormón í blóðinu en líkaminn þarf. Einkennin eru þau sömu og í ofvirkum skjaldkirtli: hraður og þungur hjartsláttur og taugaspenna.', b: '314', r: ['mammen'], yfir: 'Ekki alltaf af sjálfu sér. Hjá þriðjungi var TSH enn of lágt eftir tvö ár.', ry: ['mammen'] },
    { id: 'gattatif', n: 'Gáttatif', p: [0.25, 3.8, 0.9], lyf: 5, alv: true, hopur: '21.035 manns á lyfinu, frá 2012 til 2019. Enginn hópur án lyfsins.', rh: ['kravchenko'], h: 'Hjartað missir taktinn', x: 'Gáttir hjartans slá þá óreglulega. Hættan var meiri hjá þeim sem voru með mest af T4 í blóðinu. Talan segir hve margir greindust en sannar ekki að lyfið sé orsökin.', r: ['kravchenko'] },
    { id: 'bein', n: 'Beinþynning', kort: 'bein', alv: true },
  ],
  losartan: [
    { id: 'kalium', n: 'Of mikið kalíum', p: [0.72, 1.8, 0.6], ley: 23, lyf: 38, hopur: 'Fólk með sykursýki 2 og nýrnaskaða, eftir 6 mánuði.', rh: ['miao'], h: 'Aldósterón losar kalíum út', x: 'Lyfið minnkar aldósterón og þá verður meira kalíum eftir í blóðinu. Veik nýru ráða verr við það. Í rannsókninni taldist 5,0 mmól/l eða meira of mikið.', b: '322', r: ['miao'] },
    { id: 'hosti', n: 'Hósti', p: [0.05, 5, 0.6], lyf: 18, hopur: '84 eldri með háþrýsting sem allir höfðu áður fengið hósta af ACE-hemli. Á þvagræsilyfi voru þetta 21 af 100.', rh: ['chan97'], h: 'Hóstinn fylgir öðrum lyfjaflokki', x: 'Sama fólk fékk nær alltaf hósta á ACE-hemlinum lísínópríl, eða 97 af 100. ACE brýtur líka niður efnið bradýkínín. Þegar ensímið er stöðvað safnast það upp og er talið valda hóstanum.', r: ['chan97', 'alharbi'] },
    { id: 'svimi', n: 'Svimi og höfuðverkur', kort: 'svimi' },
    { id: 'fostur', n: 'Fósturskaði', kort: 'fostur', alv: true },
  ],
  metformin: [
    { id: 'melting', n: 'Magaóþægindi', p: KVID, lyf: 19, hopur: 'Fólk með sykursýki 2 sem hafði ekki tekið sykursýkislyf áður. Samantekt á 5 rannsóknum, enginn lyfleysuhópur í þessari tölu.', rh: ['dpp13'], h: 'Ógleði, magaverkir og niðurgangur', x: 'Samantektum ber saman um að ógleði og magaverkir séu algengari en á lyfleysu. Í einni þeirra var ógleði um þrefalt algengari. Þeim ber ekki saman um niðurgang.', r: ['gimet', 'szym'], yfir: 'Oftast. Einkennin koma helst í byrjun og minnka yfirleitt þegar skammturinn er aukinn rólega eða lyfið losnar hægt úr töflunni.', ry: ['domopt'] },
    { id: 'b12', n: 'B12-skortur', p: [-0.35, 0.35, 0.8], ley: 3, lyf: 10, hopur: '390 manns með sykursýki 2 sem voru líka á insúlíni, í rúm 4 ár.', rh: ['dejager'], h: 'Kemur hægt', x: 'B12 í blóðinu minnkar smám saman á meðan lyfið er tekið. Líkaminn þarf B12 til að mynda rauð blóðkorn.', b: '497', r: ['dejager'] },
    { id: 'laktat', n: 'Mjólkursýrublóðsýring', p: [-0.6, 2.9, 0.7], lyf: 1, af: 1000, tala: '1 af 10.000 á ári', alv: true, hopur: '77.601 á metformíni í Bretlandi. Enginn samanburðarhópur. Myndin sýnir 1.000 manns, svo jafnvel einn er of mikið.', rh: ['richy'], h: 'Mjög sjaldgæft en alvarlegt', x: 'Mjólkursýra safnast upp og blóðið súrnar. Hættan eykst ef lyfið safnast upp vegna nýrnabilunar og eitthvað annað bætist við, til dæmis blóðeitrun, hjartabilun eða lifrarbilun.', r: ['domopt'] },
  ],
  semaglutid: [
    { id: 'ogledi', n: 'Ógleði', p: MAGI, ley: 16, lyf: 44, hopur: STEP, rh: ['wharton'], h: 'Algengast á meðan skammturinn er aukinn', x: 'Ekki er vitað nákvæmlega hvers vegna. Líklega skipta bæði GLP-1-viðtakar í heila og meltingarvegi máli og það að maginn tæmist hægar.', r: ['semafaers'], yfir: 'Oftast. Ógleðin var yfirleitt væg eða miðlungs og stóð að miðgildi í 8 daga.', ry: ['semafaers', 'step1'] },
    { id: 'nidur', n: 'Niðurgangur', p: KVID, ley: 16, lyf: 30, hopur: STEP, rh: ['wharton'], h: 'Oftast stutt í einu', x: 'Hvert skipti stóð að miðgildi í 3 daga. Einkennin voru algengust fyrst eftir að skammtur var aukinn.', r: ['semafaers', 'wharton'] },
    { id: 'uppkost', n: 'Uppköst', p: MUNN, ley: 6, lyf: 25, hopur: STEP, rh: ['wharton'], h: 'Fjórum sinnum algengari en á lyfleysu', x: 'Hvert skipti stóð að miðgildi í 2 daga. Um 5 af hverjum 100 hættu á lyfinu vegna einkenna frá meltingarvegi.', r: ['semafaers', 'step1'] },
    { id: 'haegd', n: 'Hægðatregða', p: KVID, ley: 11, lyf: 24, hopur: STEP, rh: ['wharton'], h: 'Hægari ferð um þarmana', x: 'Hægðatregða verður þegar hreyfingar þarmanna minnka. Þá sogast meira vatn úr hægðunum og þær harðna.', b: '479', r: ['obr24'] },
    { id: 'gall', n: 'Gallsteinar', p: [-0.45, 2.45, 0.8], ley: 12, lyf: 26, af: 1000, alv: true, hopur: '1.961 fullorðinn með offitu eða ofþyngd, í 68 vikur. Talan nær yfir alla kvilla í gallblöðru, mest gallsteina.', rh: ['step1'], h: 'Tengist líka hröðu þyngdartapi', x: 'Hætta á gallsteinum eykst þegar fólk léttist hratt, líka án lyfja. Í samantekt á 9 rannsóknum voru gallsteinar um tvöfalt líklegri en á lyfleysu.', r: ['step1', 'obr24'] },
    { id: 'brisbolga', n: 'Brisbólga', p: [0.25, 2.45, 0.7], ley: 3, lyf: 3, af: 1000, alv: true, hopur: '17.604 manns með hjarta- eða æðasjúkdóm og ofþyngd, í um 3 ár.', rh: ['select23'], h: 'Rannsóknum ber ekki alveg saman', x: 'Í þessari stóru rannsókn var enginn munur. Samantekt á 62 rannsóknum á lyfjum af sömu gerð fann örlítið meiri hættu. Brisbólga er sjaldgæf en getur verið hættuleg.', r: ['select23', 'semabris'] },
  ],
  parkodin: [
    { id: 'ogledi', n: 'Ógleði', p: MAGI, ley: 6, lyf: 21, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Morfín getur kveikt á uppköstum', x: 'Stöð í mænukylfunni stýrir uppköstum og morfín er eitt þeirra lyfja sem geta örvað hana. Í rannsókn á fólki með slitgigt í mjöðm fengu 87% aukaverkun fyrstu vikuna á kódeíni með parasetamóli en 38% á parasetamóli einu.', b: '467', r: ['kodslit'] },
    { id: 'haegd', n: 'Hægðatregða', p: KVID, ley: 5, lyf: 15, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Þarmarnir hreyfast minna', x: 'Hægðirnar eru lengur í ristlinum og meira vatn sogast úr þeim. Þá verða þær þurrar og harðar.', b: '479', r: ['oic'] },
    { id: 'syfja', n: 'Syfja', p: ENNI, ley: 4, lyf: 14, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Róar fleira en verkina', x: 'Viðtakar fyrir morfín eru víða í heilanum og áhrifin ná því ekki bara til verkja.', r: ['opmor'] },
    { id: 'svimi', n: 'Svimi', p: HOFUD, ley: 5, lyf: 14, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Þrefalt algengari en á lyfleysu', x: 'Svimi var meðal þeirra einkenna sem fólk nefndi oftast þegar kódeíni var bætt við parasetamól.', r: ['kodslit'] },
    { id: 'kladi', n: 'Kláði', p: [-0.4, 3.6, 0.9], ley: 2, lyf: 13, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Þekkt við ópíóíðalyf', x: 'Um 13 af hverjum 100 fundu fyrir kláða í rannsóknunum þar sem spurt var um hann.', r: ['moore05'] },
    { id: 'avani', n: 'Þol og ávani', p: HOFUD, kort: 'verkir', h: 'Líkaminn venst lyfinu', x: 'Við reglulega notkun aðlagast taugafrumurnar og lyfið verkar minna en áður. Það kallast þol. Líkaminn verður líka háður lyfinu og þá koma fráhvarfseinkenni ef því er hætt snögglega.', r: ['frahvarf', 'opmor'] },
    { id: 'ondun', n: 'Hæg öndun', p: [0.05, 6.5, 0.5], alv: true, kort: 'ondun', h: 'Sjaldgæft en getur verið lífshættulegt', x: 'Hættan er meiri hjá þeim sem mynda óvenju mikið morfín úr kódeíni. Vegna þessa á ekki að nota kódeín handa börnum yngri en 12 ára í löndum Evrópusambandsins.', r: ['cpic', 'kodbarn'] },
    { id: 'lifur', n: 'Lifrarskemmd', p: [-0.6, 2.9, 0.7], alv: true, kort: 'lifur', h: 'Hættan kemur frá parasetamólinu', x: 'Parasetamól er líka í töflunni. Of stór skammtur af því skemmir lifrina, þótt engin einkenni sjáist í byrjun.', r: ['ramach', 'mazal'] },
  ],
  metoprolol: [
    { id: 'svimi', n: 'Svimi', p: HOFUD, lyf: 57, af: 1000, tala: '57 fleiri af 1.000 á ári', heiti: 'Betablokkar', hopur: BETA, rh: ['betaauka'], h: 'Lægri þrýstingur upp í höfuð', x: 'Þegar þú stendur upp þarf líkaminn að hækka þrýstinginn hratt. Betablokki dregur úr því viðbragði. Svimi var líka algengur á lyfleysu.', b: '376', r: ['betaauka'] },
    { id: 'haegur', n: 'Of hægur púls', p: [0.25, 3.8, 0.9], lyf: 38, af: 1000, tala: '38 fleiri af 1.000 á ári', heiti: 'Betablokkar', hopur: BETA, rh: ['betaauka'], h: 'Sama verkun, bara of mikil', x: 'Lyfið hægir á sínushnútnum. Fólk sem hefur lítið af ensíminu CYP2D6 fær meira af lyfinu í blóðið og er í meiri hættu.', r: ['betaauka', 'metogen'] },
    { id: 'threyta', n: 'Þreyta', p: [0, 3.8, 0.9], lyf: 18, af: 1000, tala: '18 fleiri af 1.000 á ári', heiti: 'Betablokkar', hopur: '15 rannsóknir með yfir 35.000 manns á betablokkum. Myndin sýnir þá sem bætast við miðað við lyfleysu.', rh: ['betathr'], h: 'Minni en margir halda', x: 'Munurinn á lyfi og lyfleysu var lítill. Þunglyndi var ekki algengara hjá þeim sem tóku lyfin.', r: ['betathr', 'betathung'] },
    { id: 'lagur', n: 'Lágur blóðþrýstingur', p: [0.9, 1.5, 0.5], lyf: 11, af: 1000, tala: '11 fleiri af 1.000 á ári', heiti: 'Betablokkar', hopur: BETA, rh: ['betaauka'], h: 'Þrýstingurinn fer of langt niður', x: 'Þá berst minna blóð til heilans og fólki getur sortnað fyrir augum.', r: ['betaauka'] },
    { id: 'stopp', n: 'Hætt of snögglega', p: [0.25, 3.8, 0.9], alv: true, kort: 'hjarta', h: 'Hjartað tekur kipp', x: 'Í lítilli rannsókn fengu allir 8 sem hættu snögglega á metóprólóli hraðari púls í marga daga. Hjartað varð líka næmara fyrir adrenalínlíku efni. Þetta gerðist síður þegar skammturinn var minnkaður hægt.', r: ['betastopp'] },
    { id: 'astmi', n: 'Þrengri berkjur', p: [-0.55, 4.45, 0.7], alv: true, kort: 'lungu', h: 'Skiptir máli í astma', x: 'Ef lyfið lokar líka β2-viðtökum geta berkjurnar dregist saman. Hættan er miklu minni en af betablokkum sem velja ekki á milli viðtaka.', r: ['astbeta', 'betaval'] },
  ],
  lisinopril: [
    { id: 'hosti', n: 'Þurr hósti', p: [0.05, 5, 0.6], ley: 4, lyf: 8, heiti: 'ACE-hemlar', hopur: '99 rannsóknir, yfir 100.000 manns samtals.', rh: ['aceauka'], h: 'Þekktasta aukaverkunin', x: 'Bradýkínín brotnar hægar niður og er talið gera hóstataugarnar viðkvæmari. Hjá fólki sem hafði fengið hósta af ACE-hemli kom hann aftur hjá nær öllum á lísínópríli en miklu færri á losartani.', r: ['acehosti', 'chan97'] },
    { id: 'lagur', n: 'Lágur blóðþrýstingur', p: [0.9, 1.5, 0.5], ley: 2, lyf: 5, heiti: 'ACE-hemlar', hopur: '40 rannsóknir, yfir 31.000 manns samtals.', rh: ['aceauka'], h: 'Verkunin gengur of langt', x: 'Minna angíótensín II þýðir víðari æðar. Stundum fellur þrýstingurinn meira en til stóð.', b: '377', r: ['aceauka'] },
    { id: 'svimi', n: 'Svimi', p: HOFUD, lyf: 17, af: 1000, tala: '17 fleiri af 1.000', heiti: 'ACE-hemlar', hopur: '59 rannsóknir. Myndin sýnir þá sem bætast við miðað við lyfleysu.', rh: ['aceauka'], h: 'Oft þegar staðið er upp', x: 'Þegar þú stendur upp fellur þrýstingurinn í höfðinu í augnablik. Ef æðarnar bregðast hægar við getur þig svimað.', b: '376', r: ['aceauka'] },
    { id: 'kalium', n: 'Of mikið kalíum', p: [0.72, 1.8, 0.6], lyf: 9, af: 1000, tala: '9 fleiri af 1.000', heiti: 'ACE-hemlar', hopur: '18 rannsóknir. Myndin sýnir þá sem bætast við miðað við lyfleysu.', rh: ['aceauka'], h: 'Sama ástæða og hjá losartani', x: 'Aldósterón lætur nýrun losa kalíum. Þegar það minnkar verður meira kalíum eftir í blóðinu.', b: '322', r: ['aceauka'] },
    { id: 'ofsa', n: 'Ofsabjúgur', p: [0.1, 6.5, 0.8], alv: true, lyf: 2, af: 1000, tala: '2 af 1.000', heiti: 'ACE-hemlar', hopur: '1,8 milljónir manna í Bandaríkjunum, fylgt í allt að eitt ár. Enginn lyfleysuhópur. Á betablokkum var þetta innan við 1 af 1.000.', rh: ['aceofs'], h: 'Andlit, varir og tunga bólgna', x: 'Talið er að bradýkínín geri æðarnar lekar svo vökvi safnist í vefinn. Ef hálsinn bólgnar getur öndunin stöðvast. Þetta er neyðartilvik og þá á að hringja í 112.', r: ['acebolga', 'aceofs'] },
    { id: 'fostur', n: 'Fósturskaði', kort: 'fostur', alv: true },
  ],
  escitalopram: [
    { id: 'ogledi', n: 'Ógleði', p: KVID, lyf: 17, hopur: '23 rannsóknir á þunglyndi og kvíða, fyrstu 8 vikurnar.', rh: ['escauka2', 'escauka'], h: 'Stendur upp úr í samanburði við lyfleysu', x: 'Þetta var eina algenga aukaverkunin þar sem munurinn á lyfi og lyfleysu var yfir 5 af hverjum 100. Serótónín er líka í þörmunum og lyfið lokar ferjunum þar.', r: ['escauka', 'acharekar'], yfir: 'Oftast. Eftir um 30 daga var ógleði orðin álíka algeng og á lyfleysu.', ry: ['escauka2'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, lyf: 18, hopur: '23 rannsóknir á þunglyndi og kvíða, fyrstu 8 vikurnar.', rh: ['escauka2'], h: 'Algengur, en líka á lyfleysu', x: 'Höfuðverkur er algengur hjá fólki almennt. Munurinn á lyfi og lyfleysu var innan við 5 af hverjum 100.', r: ['escauka'] },
    { id: 'kyn', n: 'Kynlífsvandi', p: [0, -0.75, 0.55], lyf: 10, hopur: '23 rannsóknir á þunglyndi og kvíða, fyrstu 8 vikurnar.', rh: ['escauka2'], h: 'Líklega vantalið', x: 'Fólk segir oft ekki frá þessu nema það sé spurt. Þegar spurt er beint verða tölurnar hærri.', r: ['serretti', 'ferguson'] },
    { id: 'svefn', n: 'Svefnleysi og þreyta', p: HOFUD, lyf: 8, hopur: '23 rannsóknir á þunglyndi og kvíða, fyrstu 8 vikurnar. Um 8 af 100 nefndu svefnleysi og álíka margir þreytu.', rh: ['escauka2'], h: 'Getur farið í báðar áttir', x: 'Serótónín tekur þátt í að stjórna svefni. Sumir sofa verr en aðrir verða þreyttir.', b: '235', r: ['escauka2'] },
    { id: 'gafust', n: 'Hættu á lyfinu', p: [0, 3.8, 0.9], ley: 3, lyf: 7, hopur: 'Fólk sem hætti á fyrstu 8 vikunum vegna aukaverkana.', rh: ['escauka'], h: 'Hversu margir gáfust upp?', x: 'Þessi tala segir oft meira en listi af einkennum. Flestir á lyfinu héldu áfram.', r: ['escauka'] },
    { id: 'haett', n: 'Þegar hætt er', p: HOFUD, ley: 17, lyf: 31, heiti: 'Þunglyndislyf', hopur: 'Samantekt á mörgum þunglyndislyfjum. Fólk hætti ýmist á lyfi eða lyfleysu.', rh: ['henssler'], h: 'Heilinn hafði lagað sig að lyfinu', x: 'Fyrstu dagana eftir að lyfinu er hætt geta komið svimi, ógleði og taugaspenna. Svimi er algengastur.', r: ['blier', 'kalfas'] },
    { id: 'qt', n: 'Hjartsláttartruflun', kort: 'hjarta', alv: true, h: 'Lengra QT-bil', x: 'Lengingin er lítil hjá flestum. Ef QT-bilið verður mjög langt eykst hætta á alvarlegum takttruflunum. Hún vex með skammtinum.', r: ['qtssri', 'qtemr'] },
    { id: 'natrium', n: 'Of lítið natríum', p: HOFUD, alv: true, kort: 'skap', h: 'Sést helst í blóðprufu', x: 'Í danskri rannsókn á 638.352 manns tengdust nær öll þunglyndislyf lágu natríum í blóði. Tengslin voru sterkust við sítalópram, sem inniheldur escítalópram.', r: ['natrium'] },
    { id: 'sjalf', n: 'Sjálfsvígshegðun', kort: 'skap', alv: true, h: 'Aldurinn skiptir máli', x: 'Hjá fólki undir 25 ára var sjálfsvígshegðun algengari á þunglyndislyfjum en á lyfleysu. Engin aukning sást hjá 25 til 64 ára og hjá 65 ára og eldri var hún fátíðari. Hjálparsími Rauða krossins er 1717.', r: ['stone09'] },
  ],
  loratadin: [
    { id: 'syfja', n: 'Syfja', p: HOFUD, ley: 8, lyf: 10, hopur: '317 manns með frjókornaofnæmi í 14 daga. Þriðjungur fékk lóratadín.', rh: ['lor89'], h: 'Nær sama tala á lyfleysu', x: 'Munurinn á hópunum var ekki marktækur. Lyfið kemst illa inn í heilann og nær aðeins til fárra histamínviðtaka þar.', b: '245', r: ['lorpet', 'lorsedbmj'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 31, lyf: 36, af: 1000, hopur: 'Börn á aldrinum 6 til 11 ára með frjókornaofnæmi, í 14 daga.', rh: ['lorborn'], h: 'Líka algengur án lyfs', x: 'Munurinn er 5 börn af hverjum 1.000. Höfuðverkur er algengur hvort sem fólk tekur lyf eða ekki.' },
    { id: 'hals', n: 'Hálsbólga', p: [0.05, 5.5, 0.55], ley: 35, lyf: 27, af: 1000, hopur: 'Börn á aldrinum 6 til 11 ára með frjókornaofnæmi, í 14 daga.', rh: ['lorborn'], h: 'Algengari á lyfleysu', x: 'Hér voru tölurnar hærri á lyfleysu. Í rannsóknum er allt skráð sem kemur upp á meðan, líka venjulegt kvef. Þess vegna þarf samanburðarhóp.', r: ['lorborn'] },
    { id: 'sol', n: 'Viðkvæmari fyrir sól', p: [-0.75, 4.35, 0.75], tala: 'Tíðni ekki þekkt', h: 'Bókin nefnir sum ofnæmislyf', x: 'Sum lyf gera húðina næmari fyrir útfjólubláu ljósi og hún brennur þá fyrr. Bókin telur sum andhistamín þar með en tilgreinir ekki hver.', b: '106' },
    { id: 'lifur', n: 'Lifrarskaði', p: [-0.6, 2.5, 0.8], alv: true, tala: 'Einstök tilfelli', h: 'Örsjaldan lýst', x: 'Til er grein frá 1996 um alvarlegan lifrarskaða hjá fólki á lóratadíni. Slík tilfelli segja ekki hversu algengt þetta er.', r: ['lorlifur'] },
  ],
  prednisolon: [
    { id: 'svefn', n: 'Svefnleysi', p: HOFUD, ley: 10, lyf: 26, heiti: 'Prednisón', hopur: BAK, rh: ['predbak'], h: 'Lyfið líkir eftir álagshormóni', x: 'Kortisól á þátt í viðbragði líkamans við álagi. Lyfið líkir eftir því og margir eiga þá erfiðara með svefn.', b: '327', r: ['predbak'] },
    { id: 'lyst', n: 'Meiri matarlyst', p: MAGI, ley: 10, lyf: 22, heiti: 'Prednisón', hopur: BAK, rh: ['predbak'], h: 'Tvöfalt algengari en á lyfleysu', x: 'Rannsóknin sýnir að lystin eykst en skýrir ekki hvernig.', r: ['predbak'] },
    { id: 'spenna', n: 'Taugaspenna', p: HOFUD, ley: 8, lyf: 18, heiti: 'Prednisón', hopur: BAK, rh: ['predbak'], h: 'Lyfið nær líka til heilans', x: 'Flestar frumur eru með viðtaka fyrir kortisól, líka taugafrumur. Sumir verða órólegir eða pirraðir.', r: ['predbak', 'gcfrumur'] },
    { id: 'sykur', n: 'Hár blóðsykur', p: [-0.6, 2.5, 0.8], ley: 11, lyf: 19, heiti: 'Prednisón', hopur: '785 manns á sjúkrahúsi með lungnabólgu, í 7 daga. Talið er fólk sem þurfti insúlín.', rh: ['predlungna'], kort: 'sykur' },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 15, lyf: 18, heiti: 'Prednisón', hopur: BAK, rh: ['predbak'], h: 'Lítill munur', x: 'Höfuðverkur var líka algengur hjá þeim sem fengu gervilyf.', r: ['predbak'] },
    { id: 'andlit', n: 'Kringlótt andlit', p: [0.1, 6.5, 0.8], tala: 'Eftir langa notkun', h: 'Eins og í Cushing-heilkenni', x: 'Þegar of mikið er af kortisóli eða skyldu lyfi færist fita til. Andlitið verður kringlótt og fita safnast á maga og bak, en handleggir og fætur grennast.', b: '330' },
    { id: 'bein', n: 'Beinbrot', kort: 'bein', alv: true, tala: 'Um 51 af 10.000', h: 'Hættan fylgir skammtinum', x: 'Eftir stutta meðferð brotnuðu 51 af hverjum 10.000 innan 90 daga en 39 af 10.000 hjá þeim sem fengu ekki stera. Við daglega notkun í marga mánuði þynnast beinin.', b: '151', r: ['sterastutt', 'sterabein'] },
    { id: 'syking', n: 'Alvarleg sýking', kort: 'onaemi', alv: true, tala: 'Um 5 af 10.000', h: 'Sjaldgæft en algengara á sterum', x: 'Um 5 af hverjum 10.000 lögðust inn með blóðsýkingu innan 90 daga frá stuttri meðferð. Hjá öðrum voru það um 2 af 10.000. Rannsóknin sýnir tengsl, ekki örugga orsök.', r: ['sterastutt'] },
    { id: 'haett', n: 'Kortisólskortur', kort: 'nyrnahettur', alv: true, h: 'Þegar lyfinu er hætt snögglega', x: 'Þá geta nýrnahetturnar verið of seinar í gang. Fólk verður slappt, missir lystina og fær ógleði. Hættan er mest eftir stóra skammta og langa meðferð.', b: '330', r: ['predhradi'] },
  ],
  xylometazolin: [
    { id: 'slim', n: 'Blóð í slími', p: [0, 6.45, 0.95], tala: '10 til 26 af 100', hopur: 'Samantekt á fjórum rannsóknum á fólki með kvef.', rh: ['xylyfir'], h: 'Slímhúðin er þunn og æðarík', x: 'Rétt undir yfirborðinu liggur þétt net af háræðum. Þess vegna þarf lítið til að það blæði aðeins.', b: '431', r: ['xylyfir'] },
    { id: 'blodnasir', n: 'Blóðnasir', p: [0, 6.45, 0.95], lyf: 3, hopur: 'Samantekt á fjórum rannsóknum á fólki með kvef.', rh: ['xylyfir'], h: 'Oftast vægar', x: 'Í samantektinni voru aukaverkanir í nefi oftast vægar og gengu fljótt yfir.', r: ['xylyfir'] },
    { id: 'thurr', n: 'Þurrkur og sviði', p: [0, 6.45, 0.95], h: 'Slímhúðin ertist', x: 'Þurrkur, stingir og sviði í nefi eru þekkt óþægindi af lyfinu.', r: ['xylthurr'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, lyf: 3, hopur: 'Samantekt á fjórum rannsóknum á fólki með kvef.', rh: ['xylyfir'], h: 'Kvef veldur líka höfuðverk', x: 'Ekki er hægt að sjá hvort lyfið eða kvefið olli verknum þegar tölur fyrir lyfleysu vantar.', r: ['xylyfir'] },
    { id: 'endurkast', n: 'Stífla af lyfinu', p: [0, 6.45, 0.95], tala: 'Eftir langa notkun', h: 'Viðtakarnir hætta að svara vel', x: 'Hjá 19 heilbrigðum minnkaði loftflæðið um nefið eftir 14 daga á oxýmetazólíni, sem er náskylt lyf. Í stuttum rannsóknum á xýlómetazólíni sást þetta ekki.', r: ['oxyendur', 'xylyfir'] },
    { id: 'eitrun', n: 'Eitrun hjá börnum', p: HOFUD, alv: true, tala: 'Einstök tilfelli', h: 'Lyfið nær þá til heilans', x: 'Þrjú þriggja ára börn fengu 40 sinnum of sterka dropa. Þau misstu meðvitund og það síðasta vaknaði eftir 20 tíma.', r: ['xyleitrun'] },
  ],
}
const krabb = (sidast: Aukaverkun): Aukaverkun[] => [
  { id: 'har', n: 'Hárlos', p: [0, 7.8, 0.2], lyf: 68, hopur: KRABB, rh: ['vardy'], h: 'Hársekkirnir stöðvast', x: 'Frumur í hársekkjum skipta sér hratt. Lyfin hitta allar slíkar frumur.', b: '63' },
  { id: 'bragd', n: 'Breytt bragð', p: MUNN, lyf: 58, hopur: KRABB, rh: ['vardy'], h: 'Matur bragðast öðruvísi', x: 'Meira en helmingur sagði bragðskynið hafa dofnað eða breyst.', r: ['vardy'] },
  { id: 'ogledi', n: 'Ógleði', p: MAGI, lyf: 58, hopur: KRABB, rh: ['vardy'], h: 'Þarmar og heilastofn senda boð', x: 'Frumur í þörmum losa serótónín sem kveikir á uppkastaviðbragðinu. Síðar tekur efnið P í heilastofni við. Uppköst eru þó mun sjaldgæfari en áður.', b: '248', r: ['darmani', 'vardy'] },
  { id: 'threyta', n: 'Þreyta', p: [0, 3.8, 0.9], lyf: 56, hopur: KRABB, rh: ['vardy'], h: 'Oft tengd blóðleysi', x: 'Beinmergurinn myndar færri rauð blóðkorn. Þá berst minna súrefni til vefjanna.', b: '63, 338', r: ['carelle'] },
  { id: 'svefn', n: 'Svefnvandi', p: ENNI, lyf: 52, hopur: KRABB, rh: ['vardy'], h: 'Annar hver sefur illa', x: 'Áhyggjur af framtíðinni og fjölskyldunni voru líka meðal þess sem fólki fannst erfiðast.', r: ['vardy'] },
  { id: 'syking', n: 'Hiti og sýking', p: [-0.6, 0.6, 0.6], lyf: 13, alv: true, hopur: '7.449 með brjóstakrabbamein í Singapúr. Enginn lyfleysuhópur.', rh: ['lim23'], h: 'Hiti í lyfjameðferð er neyðartilvik', x: 'Lyfin fækka hvítum blóðkornum. Líkaminn ræður þá illa við sýkingu og hiti er stundum eina merkið.', b: '63', r: ['gwak', 'zimmer'] },
  sidast,
]
AUKA.paklitaxel = krabb({ id: 'serstakt', n: 'Dofi', kort: 'taugar', alv: true })
AUKA.cisplatin = krabb({ id: 'serstakt', n: 'Nýrnaskaði', kort: 'nyru', alv: true })
AUKA.doxorubisin = krabb({ id: 'serstakt', n: 'Hjartaskaði', kort: 'hjarta', alv: true })
