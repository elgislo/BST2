export interface Kaflaheiti { slod: string; nafn: string; x: string; hluti: string[]; leit?: string }
export const KAFLAR: { hopur: string; k: Kaflaheiti[] }[] = [
  { hopur: 'Grunnur, frumur og vefir', k: [
    { slod: 'grunnur', nafn: 'Grunnurinn', x: 'Áttir, snið, líkamshol, samvægi og öldrun', hluti: [] },
    { slod: 'liffaerin', nafn: 'Lærðu nöfnin', x: 'Öll helstu líffærin og nafnaleikur', hluti: [] },
    { slod: 'fruman', nafn: 'Fruman', x: 'Frumulíffærin, hvatberinn og leið próteins út', hluti: [] },
    { slod: 'himna', nafn: 'Frumuhimnan', x: 'Flæði, osmósa, dælan og blöðrur', hluti: [] },
    { slod: 'frumuskipting', nafn: 'Frumuskipting', x: 'Mítósa, meiósa, víxlun og kynfrumur', hluti: [], leit: 'mítósa meiósa litningar' },
    { slod: 'vefir', nafn: 'Vefirnir', x: 'Byggðu þekju, togaðu í bandvef og greindu sýni', hluti: [] },
    { slod: 'hudin', nafn: 'Húðin', x: 'Lögin, kirtlarnir, neglur, húðlitur, sól, bruni og sár', hluti: [] },
  ] },
  { hopur: 'Blóð, hjarta og öndun', k: [
    { slod: 'hjarta', nafn: 'Hjartað', x: 'Opnaðu það, fylgdu rafboðinu og fljúgðu með blóðinu', hluti: ['hjarta'] },
    { slod: 'blodras', nafn: 'Blóðrásin', x: 'Vertu blóðkorn og rataðu um æðarnar', hluti: ['aedar'] },
    { slod: 'blodid', nafn: 'Blóðið', x: 'Settu það í skilvindu, stöðvaðu blæðingu og gefðu blóð', hluti: ['aedar'] },
    { slod: 'ondun', nafn: 'Lungun', x: 'Andaðu, farðu á fjall og ofan í sjó og sjáðu hvað fer úrskeiðis', hluti: ['berkjur'] },
    { slod: 'munnur', nafn: 'Munnur og kok', x: 'Tyggðu, smakkaðu og kyngdu', hluti: [], leit: 'munnur kok kynging tunga bragð bragðlaukar sætt súrt salt beiskt umami tennur tönn glerungur tannbein tannkvika tannáta tannskemmd flúor jaxlar gómur úfur barkakýlislok kæfisvefn hrotur nefkirtlar hálskirtlar' },
    { slod: 'rodd', nafn: 'Barkakýli og rödd', x: 'Opnaðu barkakýlið, láttu raddböndin titra og mótaðu hljóð í tal', hluti: [], leit: 'barkakýli raddbönd rödd tal sérhljóð barkakýlislok hósti hæsi raddhnútar aðskotahlutur skjaldbrjósk hringbrjósk könnubrjósk' },
  ] },
  { hopur: 'Stjórnkerfi líkamans', k: [
    { slod: 'taugar', nafn: 'Taugafruman', x: 'Sendu boð, opnaðu göngin og fylgdu boðefninu', hluti: ['heili'] },
    { slod: 'heilinn', nafn: 'Heilinn', x: 'Teygðu þig í glas, vektu minningu og fylgdu heilanum gegnum nóttina', hluti: ['heili'], leit: 'heilinn litli heili djúpkjarnar hreyfibörkur hreyfing samhæfing skjálfti dópamín parkinson ataxía purkinje putamen læra hreyfingu minni minnið minning gleyma gleymska læra nám dreki hippocampus skammtímaminni langtímaminni vinnsluminni ltp long-term potentiation nmda ampa griplunabbi ebbinghaus svefn svefninn sofa nótt heilarit eeg heilabylgjur delta alfa beta theta draumsvefn rem djúpsvefn svefnsnælda svefnþörf líkamsklukka dægursveifla melatónín adenósín koffín kaffi svefnskuld lúr endurspilun adenósínviðtaki a2a viðtaki xantín koffín púrín g-prótein camp próteinbygging röntgengreining líffærið heilabörkur börkur grátt efni hvítt efni heilahvel hvelin hvelatengsl corpus callosum klofinn heili split brain sjónsvið málstöðvar broca wernicke barkarlög lag iv píramídafruma spólufruma granule cell stúka stúku-barkarkerfið gyrðilfelling randkerfi heilastofn heiladingull heilaköngull innra hylki fellingar skorur' },
    { slod: 'heili', nafn: 'Taugakerfið', x: 'Taktu heilann í sundur, flýðu hund og sláðu á hné', hluti: ['heili'] },
    { slod: 'maena', nafn: 'Mænan og taugarnar', x: 'Skerðu mænuna, stígðu á nagla og prófaðu heilataugarnar tólf', hluti: ['heili'], leit: 'mæna mænutaugar heilataugar húðgeirar húðgeiri dermatome vöðvageiri mænustunga utanbast deyfing mænuvökvi mænuskaði lömun þverlömun ferlömun brown sequard mænusjokk mænuviðbragð viðbrögð brjósklos þjótak þjótaug settaug ristill andlitslömun bell þrenndartaug flökkutaug andlitstaug heyrnartaug oculomotor trochlear abducens hypoglossal hryggur hryggjarliðir mænutagl cauda equina' },
    { slod: 'kirtlar', nafn: 'Hormónin', x: 'Veldu kirtil og fylgdu hormóninu á markstað', hluti: ['heiladingull', 'undirstuka', 'hostarkirtill', 'milta'] },
    { slod: 'innkirtlar', nafn: 'Innkirtlarnir', x: 'Farðu inn í skjaldkirtilinn og nýrnahettuna, smíðaðu hormónin og sjáðu hvað bilar', hluti: ['nyrnahettur'], leit: 'innkirtlar skjaldkirtill nýrnahetta nýrnahettur T3 T4 TSH ACTH joð joðskortur struma eggbú colloid kolloid þýróglóbúlín Graves Hashimoto Addison Cushing Conn feókrómócýtóma kortisól aldósterón andrógen adrenalín noradrenalín sterar kólesteról börkur mergur kalkkirtlar' },
    { slod: 'jafnvaegi', nafn: 'Jafnvægið', x: 'Raskaðu blóðþrýstingi og sýrustigi og sjáðu líkamann svara', hluti: [] },
  ] },
  { hopur: 'Skynfærin', k: [
    { slod: 'auga', nafn: 'Augað', x: 'Stilltu fókusinn, slökktu ljósið og finndu blinda blettinn þinn', hluti: ['heili'], leit: 'augað sjón hornhimna lithimna sjáaldur ljósop augasteinn sjónhimna stafir keilur litblinda nærsýni fjarsýni gleraugu gláka drer sjóntaug augnvöðvar tvísýni tár blindi bletturinn náttblinda norðurljós' },
    { slod: 'eyra', nafn: 'Eyrað', x: 'Láttu hljóðhimnuna titra, rúllaðu upp kuðungnum og snúðu þér þar til þig svimar', hluti: ['heili'], leit: 'eyra heyrn hljóð hljóðhimna hamar steðji ístað kuðungur hárfrumur kokhlust jafnvægi bogagöng svimi eyrnasteinar sjóveiki heyrnarskerðing heyrnartap hávaði desibel tíðni eyrnamergur hella fyrir eyrum' },
    { slod: 'nef', nafn: 'Nefið', x: 'Andaðu að þér frosti, stíflaðu aðra nösina og eltu lykt upp í heilann', hluti: ['heili'], leit: 'nef nefið nefhol nasir nös miðsnesi nefskel nefskeljar slím hor nefrennsli kvef stíflað nef nasal cycle lykt lyktarskyn þefskyn þefa ilmur lyktarklumba lyktartaug olfactory anosmia hyposmia skútar kinnhola ennishola blóðnasir nefúði hnerri bifhár bikarfruma' },
    { slod: 'utkirtlar', nafn: 'Útkirtlarnir', x: 'Fáðu vatn í munninn, blikkaðu tárunum niður í nef og fylgdu mjólkinni frá frumu að geirvörtu', hluti: ['munnvatnskirtlar'], leit: 'útkirtlar munnvatn munnvatnskirtlar vangakirtill kjálkabarðskirtill tungudalskirtill slef tár tárakirtill gráta tárast brjóst brjóstakirtill mjólk brjóstamjólk brjóstagjöf broddur prólaktín oxýtósín munnþurrkur þurr augu hettusótt Sjögren munnvatnssteinn brjóstabólga amýlasi geirvarta' },
  ] },
  { hopur: 'Melting, nýru og æxlun', k: [
    { slod: 'melting', nafn: 'Meltingin', x: 'Sendu samloku alla leið í blóðið', hluti: ['magi', 'smatharmar', 'ristill'] },
    { slod: 'magi', nafn: 'Maginn', x: 'Flettu veggnum í lög, hnoðaðu matinn og stýrðu portverðinum', hluti: ['magi'], leit: 'magi magasýra saltsýra pepsín gastrín histamín slímhúð portvörður ropi uppköst ógleði b12 innri þáttur ecl' },
    { slod: 'tharmar', nafn: 'Þarmarnir', x: 'Rektu garnirnar upp, eltu sykurinn inn í blóðið og hittu bakteríurnar', hluti: ['smatharmar', 'ristill'], leit: 'smáþarmar ristill skeifugörn ásgörn dausgörn botnlangi endaþarmur totur örtotur frásog hægðir hægðatregða niðurgangur kólera þarmaflóra bakteríur trefjar sglt hengi' },
    { slod: 'botnlangi', nafn: 'Botnlanginn', x: 'Finndu punktinn á kviðnum, stíflaðu opið og sjáðu hvers vegna verkurinn færist', hluti: ['ristill'], leit: 'botnlangi botnlanginn botnlangabólga botnlangakast appendix appendicitis mcburney botnristill eitilvefur saurkökkur kviðverkur lífhimnubólga botnlanganám sýklalyf hengi' },
    { slod: 'ensim', nafn: 'Ensím', x: 'Gefðu raunverulegum ensímum að borða', hluti: ['smatharmar'] },
    { slod: 'bris', nafn: 'Brisið og blóðsykurinn', x: 'Brissafi, gall, insúlín, glúkagon og sykursýki', hluti: ['bris'], leit: 'blóðsykur insúlín glúkagon briseyja beta-fruma' },
    { slod: 'lifur', nafn: 'Lifrin', x: 'Vertu lifrin, leystu gulumál og skerðu burt geira sem vaxa aftur', hluti: ['lifur'], leit: 'lifur gall gallblaðra gallsteinar gula bilirúbín afeitrun skorpulifur portæð glýkógen' },
    { slod: 'nyrun', nafn: 'Nýrun', x: 'Síaðu blóðið, stilltu þrýstinginn og fylltu blöðruna', hluti: ['nyru', 'thvagbladra'] },
    { slod: 'aexlun', nafn: 'Æxlunin', x: 'Frá sáðfrumu og eggi að fæðingu', hluti: ['eistu'] },
  ] },
  { hopur: 'Varnir og sjúkdómar', k: [
    { slod: 'sogaedar', nafn: 'Sogæðar og eitlar', x: 'Fylgdu vessanum úr vefnum aftur í blóðið', hluti: ['hostarkirtill', 'milta'] },
    { slod: 'varnir', nafn: 'Ónæmiskerfið', x: 'B- og T-frumur, klónval, minni og mótefni', hluti: ['hostarkirtill', 'milta'], leit: 'b- og t-frumur mótefni bólusetning' },
    { slod: 'ofnaemi', nafn: 'Ofnæmi', x: 'Frá fyrsta frjókorni að losti: IgE, leiðirnar inn og gerðirnar fjórar', hluti: ['berkjur', 'smatharmar', 'hostarkirtill'], leit: 'ige mastfruma histamín frjókorn birki rykmaur jarðhneta fæðuofnæmi ofnæmislost bráðaofnæmi ofsakláði exem nikkel snertiofnæmi gell coombs treg þol astmi' },
    { slod: 'sjukdomar', nafn: 'Sjúkdómar', x: 'Hvað bilar, hvernig það versnar og hvaðan einkennin koma', hluti: ['berkjur', 'bris', 'hjarta'], leit: 'sykursýki háþrýstingur astmi hjartabilun liðagigt krabbamein alnæmi hiv lungnabólga covid ofnæmi' },
  ] },
  { hopur: 'Raskanir og taugafjölbreytileiki', k: [
    { slod: 'raskanir', nafn: 'Raskanir', x: 'Þunglyndi, kvíði, geðklofi, svefnleysi og hvað gerist í heilanum', hluti: ['heili'], leit: 'geðheilsa geðröskun geðraskanir þunglyndi kvíði kvíðaröskun geðhvörf geðklofi geðrof árátta þráhyggja ocd áfallastreita áfallastreituröskun ptsd lystarstol anorexía átröskun svefnleysi uppgerðarröskun munchausen factitious' },
    { slod: 'heilkenni', nafn: 'Heilkenni', x: 'Ólíkir heilar, nýjustu rannsóknir og hvað hefur breyst', hluti: ['heili'], leit: 'gardner turcot fap desmoid osteoma crest scleroderma systemic sclerosis raynaud griscelli rab27a silfrað hár cockayne klippel trenaunay port-wine stain stór fótur joubert molar tooth vermis werner bloom ótímabær öldrun progeria plummer vinson paterson kelly járnskortur kyngingarerfiðleikar lesröskun lesblinda dyslexía dyslexia stam stammering stuttering málþroskaröskun dld málhömlun hreyfiþroskaröskun dcd dyspraxía dyspraxia dubin johnson rotor cowden pten hamartoma west infantile spasms hypsarrhythmia osler weber rendu hht blóðnasir dravet scn1a lemierre fusobacterium hepatopulmonary hps chediak higashi silfrað hár myelodysplastic mds mccune albright fibrous dysplasia café-au-lait waterhouse friderichsen nýrnahettublæðing hepatorenal hrs terlipressin men multiple endocrine neoplasia wermer sturge weber port-wine stain mallory weiss uppköst boerhaave lynch hnpcc ristilkrabbamein von hippel lindau vhl eisenmenger hjartagalli efnaskiptavilla metabolic syndrome refeeding svelti hurler hunter mps lennox gastaut budd chiari compartment syndrome fascia krabbalíki carcinoid serótónín toxic shock syndrome tss túrtappar superantigen hyper igm cd40l wiskott aldrich ónæmisgalli lesch nyhan þvagsýra andfosfólípíð antiphospholipid aps blóðtappi fósturlát ards andnauð öndunarvél grúfulega stevens johnson sjs ten lyfjaútbrot edwards patau þrístæða 18 13 li fraumeni p53 tp53 fílar peutz jeghers separ garnasmokkun wolff parkinson white wpw delta bylgja zollinger ellison gastrínæxli gilbert crigler najjar gula bilirúbín lambert eaton lems alport fanconi cystínsöfnun bartter gitelman liddle kalíum nýrungaheilkenni goodpasture hus e. coli nýru bjúgur serótónínheilkenni illkynja sefunarheilkenni reye aspirín börn wernicke korsakoff b1 vítamín horner sjáaldur augnlok langt qt yfirlið takttruflun guillain barre gbs lömun fasd áfengi á meðgöngu áfengisheilkenni fósturs ehlers danlos eds heds kollagen liðugur ofurliðugleiki pots marfan fíbrillín fbn1 ósæð prader willi angelman ube3a ghrelín erfðamerking brotgjarn x fragile fmr1 22q11 digeorge úrfelling turner klinefelter xxy down litningar einhverfa einhverfuróf autism tourette túrett kippir kækir adhd athyglisbrestur ofvirkni taugafjölbreytileiki taugsegin neurodivergent neurodiversity taugaþroskaröskun' },
  ] },
  { hopur: 'Lyf og vímuefni', k: [
    { slod: 'lyf', nafn: 'Lyfin', x: 'Algeng lyf: ferð um líkamann, verkunarháttur, áhrif og aukaverkanir', hluti: ['heili', 'magi'], leit: 'concerta elvanse zoloft íbúfen parasetamól insúlín krabbameinslyf' },
    { slod: 'vimuefni', nafn: 'Vímuefnin', x: 'Áfengi, nikótín, kannabis, kókaín, MDMA, amfetamín og ópíóíðar', hluti: ['heili', 'hjarta'], leit: 'eiturlyf fíkniefni heróín fentanýl' },
  ] },
  { hopur: 'Upprifjun og próf', k: [
    { slod: 'upprifjun', nafn: 'Prófundirbúningur', x: 'Stóra prófið, æfingaspjöld, námsglósur, samanburður, tölur, hormónakort og orðasafn', hluti: [], leit: 'æfingaspjöld spjöld próf glósur orðasafn' },
  ] },
]
/** Stoðkerfisflipinn. Hér eru aðeins kaflar sem eru tilbúnir. */
export const STODKAFLAR: { hopur: string; k: Kaflaheiti[] }[] = [
  { hopur: 'Bein', k: [
    { slod: 'stod-beinvefur', nafn: 'Beinvefur', x: 'Brjóttu bein, skerðu í þau og dragðu beinþátt sundur', hluti: ['laerleggir'], leit: 'kollagen hýdroxýapatít kalk beinþáttur osteon frauðbein þétt bein beinbjálkar beinfruma beinhimna mergur beinkröm lögun beina sesambein' },
    { slod: 'stod-beinvoxtur', nafn: 'Vöxtur og viðgerð', x: 'Fylgdu beini frá fóstri til fullorðins og sjáðu brot gróa', hluti: ['hofudkupa', 'fotleggir'], leit: 'vaxtarplata vaxtarlína brjósk beinkjarni höfuðmót fontanelle saumur rauður mergur gulur mergur kalk pth kalkkirtlahormón rankl opg estrógen beinbrjótur beinmyndunarfruma beinbrot callus achondroplasia' },
    { slod: 'stod-beinagrind', nafn: 'Burðargrindin', x: 'Sveigðu hrygginn, andaðu með rifjunum og stígðu í fótbogann', hluti: ['hryggur', 'brjostkassi', 'mjadmagrind'], leit: 'beinagrind ásgrind útlimagrind hryggur hryggsúla hryggjarliðir hryggskekkja herðakistill fetta kryppa rif rifbein öndun bringubein kjálkaliður tygging mjaðmagrind spjaldbein fæðing grindarop fótbogi plattfótur ilsig iljarfell viðbein herðablað höfuðkúpa' },
  ] },
  { hopur: 'Liðir', k: [
    { slod: 'stod-lidir', nafn: 'Liðir og brjósk', x: 'Hreyfðu sex gerðir liða, kreistu brjósksvampinn og togaðu í sin', hluti: ['axlargrind', 'hendur'], leit: 'liður liðamót liðvökvi liðhimna liðpoki glærbrjósk próteóglýkön hjöruliður snúningsliður renniliður eggliður söðulliður kúluliður trefjaliður brjóskliður saumur beygja rétta fráfærsla aðfærsla snúningur rétthverfing ranghverfing iljarbeygja ristarbeygja þumall úlnliður olnbogi sin sinaslíður gikkfingur slímbelgur' },
    { slod: 'stod-alag', nafn: 'Liðir undir álagi', x: 'Togaðu öxl úr lið, reyndu á krossböndin og horfðu á hryggþófa gefa sig', hluti: ['mjadmagrind', 'laerleggir'], leit: 'öxl mjöðm hné úr lið liðhlaup brjóskvör labrum krossband hliðarband liðþófi slit hryggþófi brjósklos hlaupkjarni trefjahringur taugarót slitgigt iktsýki liðagigt þvagsýrugigt pannus beinnabbi' },
  ] },
  { hopur: 'Vöðvar', k: [
    { slod: 'stod-vodvar', nafn: 'Vöðvarnir', x: 'Stattu upp, ýttu hurð og sjáðu hvaða vöðvar toga', hluti: ['v_hofud', 'v_brjost', 'v_kvidur', 'v_bak', 'v_oxl', 'v_framhandleggur', 'v_rass', 'v_laeri', 'v_kalfi'], leit: 'vöðvar nöfn upptök festa hreyfingar hreyfifræði ganga göngulag standa upp axlarvöðvi deltoid sjalvöðvi trapezius sagvöðvi serratus brjóstvöðvi pectoralis bakvöðvi latissimus snúningshetta rotator cuff tognun vöðvatognun snúinn ökkli liðbönd sprain strain tvíhöfði biceps þríhöfði triceps rassvöðvi gluteus fjórhöfði quadriceps aftanlærisvöðvar hamstring kálfi gastrocnemius sólavöðvi soleus hásin kviðvöðvar rectus abdominis skávöðvi oblique þind öndun millirifjavöðvar grindarbotn taugar geislabeinstaug radialis miðtaug medianus ölnartaug ulnaris settaug ischiadicus dálkstaug peroneus lærtaug femoralis holhandartaug axillaris lömun klóhönd úlnliður lafir fóturinn lafir trendelenburg úlnliðsgöng carpal tunnel armflækja brachial plexus' },
    { slod: 'stod-sinar', nafn: 'Sinar', x: 'Teygðu á hásininni, gríptu fast og sjáðu hvað gerist þegar sin slitnar', hluti: ['v_kalfi', 'v_framhandleggur', 'hendur'], leit: 'sin sinar hásin achilles tendon kollagen gormur teygja orka réttisin beygisin grip gripstyrkur úlnliður hamarfingur mallet hnappagatsfingur boutonniere svanshálsfingur swan neck tennisolnbogi tennis elbow de quervain sinaslíðursbólga tenosynovitis dupuytren lófakreppa sinafell aponeurosis slit rof ofnotkun rsi' },
    { slod: 'stod-samdrattur', nafn: 'Vöðvasamdráttur', x: 'Frá taugaboði að togi: sarkómerinn, mýósín, kalk og ATP', hluti: ['v_upphandleggur'], leit: 'sarkómer aktín mýósín taugavöðvamót asetýlkólín kippur stífkrampi líkstirðnun bótox kúrare' },
    { slod: 'stod-kraftur', nafn: 'Kraftur', x: 'Lyftu lóði, kveiktu á hreyfieiningum og hlustaðu á nemana', hluti: ['v_upphandleggur', 'v_framhandleggur'], leit: 'vogarstöng tvíhöfði þríhöfði hreyfieining harðsperrur vöðvaspóla golgi sléttur vöðvi hjartavöðvi teygjuviðbragð' },
    { slod: 'stod-orka', nafn: 'Orka og þjálfun', x: 'Hlauptu, þreyttu vöðvann og sjáðu hann stækka eða rýrna', hluti: ['v_laeri', 'v_kalfi'], leit: 'atp kreatínfosfat glýkógen mjólkursýra laktat hvatberi þreyta hægir hraðir þræðir gerð i gerð ii mýóglóbín rýrnun ofvöxtur gifs hlaup maraþon' },
  ] },
  { hopur: 'Sjúkdómar', k: [
    { slod: 'stod-sjukdomar', nafn: 'Þegar stoðkerfið bregst', x: 'Prófaðu bein, liði og vöðva og finndu hvað bilaði í tólf málum', hluti: ['hryggur', 'hendur', 'v_kalfi'], leit: 'beinþynning osteoporosis samfallsbrot beinkröm beinmeyra osteomalacia d-vítamín osteogenesis imperfecta stökk bein kollagen slitgigt iktsýki þvagsýrugigt heberden vöðvaslensfár myasthenia gravis lambert-eaton duchenne becker dystrófín vöðvarýrnun kreatínkínasi greining þraut' },
  ] },
]
export const ALLIR_KAFLAR = [...KAFLAR, ...STODKAFLAR].flatMap((h) => h.k)
/** Kafli hvers svæðis á stoðkerfislíkamanum. */
export const SLOD_SVAEDIS: Record<string, string> = {
  v_hofud: 'stod-vodvar', v_brjost: 'stod-vodvar', v_kvidur: 'stod-vodvar', v_bak: 'stod-vodvar', v_rass: 'stod-vodvar', v_laeri: 'stod-vodvar', v_kalfi: 'stod-vodvar',
  hofudkupa: 'stod-beinvoxtur', hryggur: 'stod-beinagrind', brjostkassi: 'stod-beinagrind', mjadmagrind: 'stod-beinagrind', axlargrind: 'stod-lidir', armleggir: 'stod-lidir', hendur: 'stod-lidir', laerleggir: 'stod-beinvefur', fotleggir: 'stod-beinvoxtur', faetur: 'stod-beinagrind',
  v_oxl: 'stod-vodvar', v_upphandleggur: 'stod-vodvar', v_framhandleggur: 'stod-vodvar',
}
export const SLOD_LIFFAERIS: Record<string, string> = { hjarta: 'hjarta', bris: 'bris', hostarkirtill: 'sogaedar', milta: 'sogaedar', nyrnahettur: 'innkirtlar', undirstuka: 'kirtlar', heiladingull: 'kirtlar', heilakongull: 'kirtlar', eistu: 'aexlun', nyru: 'nyrun', thvagbladra: 'nyrun', berkjur: 'ondun', heili: 'heili', magi: 'magi', smatharmar: 'tharmar', ristill: 'tharmar', lifur: 'lifur' }
