/** LSD, sveppir, NBOMe og salvía. Engir skammtar, engar notkunaraðferðir og engin leið til að greina sveppi. */
import { hjarta as hjartad, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Skref, type Vara } from '../gerd'

const hjarta = (): Stod => ({ ...hjartad(), x: 'Efnið berst með blóðinu í öll líffæri.' })
type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6]

/* ---------- Ferðin ---------- */
const MAGI: Stod = { id: 'magi', n: 'Magi', h: 'Áhrifin koma ekki strax', x: 'Áhrifin byrja oftast eftir 30 til 90 mínútur. Ógleði og uppköst koma stundum á undan, oftar af sveppum en LSD.', b: '467', r: ['bofme'], vegur: 'magi', fra: 'tafla', til: 'virkt', lif: ['magi'] }
const HEILI: Stod = { id: 'heili', n: 'Heili', h: 'Líkist boðefnum heilans', x: 'Efnin setjast á serótónínviðtaka af gerðinni 5-HT2A. Þeir eru meðal annars í heilaberkinum, þar sem heilinn vinnur úr því sem þú sérð og heyrir.', b: '245', r: ['bofme'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] }
const LIFUR: Stod = { id: 'lifur', n: 'Lifur', h: 'Efnið hverfur á undan vímunni', x: 'Lifrin breytir efnunum svo þau komist út. Helmingurinn af LSD er horfinn eftir um 2,5 tíma en víman varir í 10 til 12.', b: '470', r: ['bofgf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] }
const UT: Stod = { id: 'nyru', n: 'Út aftur', h: 'Út úr líkamanum', x: 'Niðurbrotsefnin fara út. Mjög lítið af LSD fer óbreytt út með þvagi.', r: ['bofgf'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG }

/* ---------- Skref ---------- */
const VIDTAKINN: Skref = { t: 'Viðtakinn', g: 'mark', lykill: [['#ffd24a', 'LSD'], ['#7ee0a0', 'Kalsíum']], smatt: 'Raunveruleg bygging 5-HT2A-viðtaka úr mönnum með G-próteini, skorin í tvennt. LSD er sett á staðinn þar sem það mældist í sama viðtaka. Kalsíum er einfaldað.', st: [
  { n: AN, h: 'Viðtaki fyrir serótónín', x: 'Serótónín er boðefni sem heilinn notar meðal annars til að stilla skynjun, skap og svefn.', b: '235' },
  { n: VIMA, h: 'Sami viðtaki, önnur boð', x: 'LSD, psílósín úr sveppum og NBOMe kveikja öll á þessum viðtaka. G-prótein losnar og kalsíum hækkar inni í frumunni. LSD og psílósín setjast líka á fleiri serótónínviðtaka en NBOMe heldur sig við þennan flokk.', r: ['kim5ht', 'bofme'] }] }
const KAPPA: Skref = { t: 'Viðtakinn', g: 'mark', lykill: [['#ffd24a', 'Efni úr salvíu'], ['#7fd0ff', 'cAMP']], smatt: 'Raunveruleg bygging κ-ópíóíðviðtaka úr mönnum með G-próteini, skorin í tvennt. Efnið í vasanum er smíðað úr salvinoríni og er náskylt salvinorín A, virka efninu í salvíu.', st: [
  { n: AN, h: 'Kappa-ópíóíðviðtaki', x: 'Hann er skyldur viðtakanum sem morfín notar en áhrifin eru önnur. Efni líkamans, dýnorfín, sest á hann.', r: ['hankor'] },
  { n: VIMA, h: 'Allt annar viðtaki en hjá LSD', x: 'Salvinorín A hefur lítil áhrif á serótónínviðtaka. Það kveikir á kappa-viðtakanum og cAMP minnkar. Þegar ópíóíðviðtakar voru lokaðir með lyfi hurfu áhrifin.', r: ['bofme', 'hankor'] }] }
const LOKID: Skref = { t: 'Lok viðtakans', g: 'sena', sena: 'lokid', lykill: [['#ffd24a', 'LSD'], ['#7fb8ff', 'Serótónín'], ['#ff9ad0', 'Lok viðtakans']], smatt: 'Skýringarmynd. Viðtakinn er einfaldaður en LSD-sameindin er úr mældum atómhnitum. Fyrst sást þetta í náskyldum viðtaka, 5-HT2B.', st: [
  { n: AN, h: 'Serótónín kemur og fer', x: 'Boðefnið sest í vasann stutta stund, sendir boð og losnar aftur.', b: '234' },
  { n: 'LSD', h: 'Lokið leggst yfir', x: 'Hluti viðtakans leggst eins og lok yfir LSD. Efnið losnar þá mjög hægt og boðin halda áfram.', r: ['wacker', 'bofme'] },
  { n: 'Tímum seinna', h: 'Föst í vímunni', x: 'Minna er eftir af LSD í blóðinu en það situr enn í viðtökunum. Víman gengur því hægt yfir, líka hjá þeim sem verða hræddir og vilja hætta.', r: ['wacker', 'bofgf'] }] }
const BORKUR: Skref = { t: 'Börkurinn', g: 'sena', sena: 'borkur', lykill: [['#ffd24a', 'Efnið'], ['#7ee0a0', 'Glútamat'], ['#ffe07a', 'Virkni']], smatt: 'Skýringarmynd. Heilinn er flóknari og ekki er fullvitað hvernig ofskynjanir verða til.', st: [
  { n: AN, h: 'Frumurnar ganga í takt', x: 'Taugafrumur í heilaberki vinna saman í bylgjum. Þær sjást á heilariti.', r: ['bofme'] },
  { n: VIMA, h: 'Takturinn riðlast', x: 'Efnið örvar stórar taugafrumur í heilaberki og meira glútamat losnar. Samstillti takturinn brotnar upp. Það er talið eiga þátt í því að skynjunin brenglast.', r: ['bofme'] }] }
const SVEPPUR: Skref = { t: 'Sveppurinn', g: 'sena', sena: 'sveppur', lykill: [['#ffd24a', 'Psílósín'], ['#ff8a3c', 'Fosfat'], ['#ff4a4a', 'Amatoxín']], smatt: 'Sveppirnir á myndinni eru ekki af ákveðinni tegund. Það er ekki hægt að þekkja sveppi af þessari mynd.', st: [
  { n: 'Í sveppnum', h: 'Efnið er óvirkt', x: 'Sveppurinn geymir psílósíbín. Fosfathópur hangir á sameindinni.', r: ['bofme', 'bofrd'] },
  { n: 'Í líkamanum', h: 'Fosfatið er klippt af', x: 'Ensím klippa fosfatið burt og eftir verður psílósín. Það er efnið sem veldur vímunni.', r: ['bofrd', 'bsvgf'] },
  { n: 'Rangur sveppur', h: 'Eitrið ræðst á lifrina', x: 'Eitraðir sveppir eru stundum teknir í misgripum. Amatoxín stöðvar próteinsmíð í lifrarfrumum og þær deyja. Uppköst og niðurgangur koma eftir 5 til 24 tíma og svo virðist fólki batna. Lifrin getur bilað 2 til 3 dögum eftir máltíðina.', r: ['bsvgf'] }] }
const HRADINN: Skref = { t: 'Hraðinn', g: 'sena', sena: 'hradiOf', lykill: [['#ffd24a', 'LSD'], ['#e8a06a', 'Sveppir'], ['#ff5a6a', 'NBOMe'], ['#6fe08a', 'Salvía']], smatt: 'Ferlarnir eru einfaldaðir og sýna tímann, ekki mælt magn.', st: [
  { n: 'LSD', h: 'Heill dagur', x: 'Áhrifin byrja eftir 30 til 60 mínútur og eru mest eftir um 3 til 6 tíma. Víman varir í 10 til 12 tíma.', r: ['bofme', 'bofgf'] },
  { n: 'Sveppir', h: 'Styttra en LSD', x: 'Áhrifin eru svipuð en vara í um 4 tíma. Flestir eru búnir að jafna sig eftir 6 til 12 tíma.', r: ['bofgf', 'bsvgf'] },
  { n: 'NBOMe', h: 'Misjafnt og óútreiknanlegt', x: 'Áhrifin geta varað í 3 til 10 tíma. Efnið er svo sterkt að örlítil skekkja í magni getur valdið eitrun.', r: ['bofme'] },
  { n: 'Salvía', h: 'Skellur á og hverfur', x: 'Áhrif af reyk koma á innan við mínútu og hverfa oft á um 15 mínútum.', r: ['bofme', 'bofgf'] }] }
const HITINN: Skref = { t: 'Hitinn', g: 'sena', sena: 'hitiOf', lykill: [['#ff9a3a', 'Varmi'], ['#9fdcff', 'Sviti'], ['#8a3fd0', 'Mýóglóbín']], smatt: 'Skorið í gegnum húð, fitu og vöðva. Ferlið er einfaldað.', st: [
  { n: AN, h: 'Líkaminn kælir sig', x: 'Vöðvar framleiða varma. Æðar í húðinni víkka og svitinn gufar upp. Þannig helst hitinn nálægt 37 °C.', b: '494, 500' },
  { n: VIMA, h: 'Mikill æsingur', x: 'NBOMe getur valdið ofsafengnum æsingi, hröðum hjartslætti og háum blóðþrýstingi. Æsingur og stífir vöðvar mynda mikinn varma.', r: ['bofme', 'bofgf'] },
  { n: 'Eitrun', h: 'Vöðvarnir brotna niður', x: 'Hitinn getur orðið lífshættulegur. Vöðvafrumur springa, mýóglóbín lekur út í blóðið og nýrun skaðast. Fólk hefur dáið af NBOMe.', b: '176', r: ['bofme', 'bofgf'] }] }

/* ---------- Líkaminn ---------- */
const AUGU: Ahrif = { id: 'augu', n: 'Augu', p: [-0.27, 6.78, 0.85], hl: -80, sv: 'blettur', blettur: 0.16, m: 'Víð sjáöldur', med: { h: 'Sjáöldrin víkka', x: 'Sympatíska kerfið fer í gang og sjáöldrin stækka.', r: ['bofme', 'bofgf'] } }
const SKYNJUN: Ahrif = { id: 'heili', n: 'Skynjun', p: HOFUD, hl: 90, lif: ['heili'], m: 'Litir, hljóð og tími brenglast', an: { h: 'Heilinn túlkar það sem þú skynjar', x: 'Heilabörkurinn vinnur úr boðum frá augum og eyrum og ber þau saman við það sem þú þekkir.', b: '254' }, med: { h: 'Skynfærin blandast', x: 'Hlutir breyta um lögun og lit og tíminn virðist hægja á sér. Sumir segjast heyra liti eða sjá hljóð. Flestir vita að þetta er af völdum efnisins en rökhugsun raskast.', r: ['bofme', 'bofgf'] } }
const LIDAN: Ahrif = { id: 'lidan', n: 'Líðan', p: [0.12, 6.2, 0.3], hl: 90, lif: ['heili'], m: 'Gleði eða skelfing', med: { h: 'Enginn veit fyrir fram hvernig fer', x: 'Víman getur orðið ánægjuleg eða skelfileg. Ofsahræðsla er algengasti bráði skaðinn. Líðan og umhverfi hafa áhrif en ekkert tryggir hvernig fer.', r: ['bofme', 'bofgf'] } }
const MILT: Ahrif = { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Aðeins hraðari púls', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti.', b: '359, 360' }, med: { h: 'Lítil hækkun hjá flestum', x: 'Púls, blóðþrýstingur og líkamshiti hækka yfirleitt lítillega.', r: ['bofme'] } }
const HART: Ahrif = { ...MILT, m: 'Hættulega hraður púls', med: { h: 'Hjartað undir miklu álagi', x: 'NBOMe getur valdið mjög hröðum hjartslætti og háum blóðþrýstingi.', r: ['bofme'] } }
const OGLEDI: Ahrif = { id: 'magi', n: 'Magi', p: [0.45, 2.6, 0.6], hl: 90, lif: ['magi'], m: 'Ógleði og uppköst', med: { h: 'Kemur oft fyrst', x: 'Ógleði getur komið áður en skynjunin breytist. Hún er algengari af sveppum en LSD.', r: ['bofme', 'bofgf'] } }
const SALVIA_A: Ahrif[] = [
  { ...SKYNJUN, m: 'Tengslin við líkamann rofna', med: { h: 'Úr tengslum við sjálfan sig', x: 'Fólk lýsir því að það yfirgefi líkamann, verði að hlut eða sé á mörgum stöðum í einu. Sumir hlæja stjórnlaust.', r: ['bofme'] } },
  { ...LIDAN, m: 'Vanlíðan og ógleði', med: { h: 'Mörgum líður illa', x: 'Vanlíðan og ógleði fylgja efninu. Það er talið draga úr því að fólk noti það lengi.', r: ['bofgf'] } },
  { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Meira þvag', med: { h: 'Meira vatn fer út', x: 'Salvía eykur þvagmyndun.', r: ['bofgf'] } },
]
const GEDROF: Ahrif = { id: 'gedrof', n: 'Geðrof', p: HOFUD, hl: 90, lif: ['heili'], m: 'Geðrof hjá viðkvæmum', med: { h: 'Víman endar ekki hjá öllum', x: 'Geðrofseinkenni hafa sést eftir LSD, sveppi og salvíu. Hættan virðist mest hjá þeim sem eru með geðsjúkdóm eða eru viðkvæmir fyrir honum.', r: ['bofme', 'bofgf'] } }
const LANGTIMA: Ahrif[] = [
  GEDROF,
  { id: 'hppd', n: 'Sjónin', p: [-0.3, 6.95, -0.6], hl: -90, lif: ['heili'], m: 'Sjóntruflanir sem hætta ekki', med: { h: 'Ofskynjanir án efnis', x: 'Brot úr vímunni geta komið aftur vikum eða mánuðum seinna. Hjá sumum verður þetta langvinnt: geislabaugar, blossar og slóðir á eftir hlutum. Það heitir HPPD og getur truflað daglegt líf. Óvíst er hve algengt það er.', r: ['bofgf', 'bofme', 'bofrd'] } },
  { id: 'thol', n: 'Þol og fíkn', p: [0.12, 6.95, 0.1], hl: 90, lif: ['heili'], m: 'Þol myndast á fáum dögum', med: { h: 'Viðtökunum fækkar', x: 'Dagleg notkun LSD hættir nánast að virka eftir þrjá til fjóra daga. Það er helst rakið til þess að 5-HT2A-viðtökum fækkar. Líkamleg fráhvörf eru ekki þekkt og fíkn er sjaldgæf en til.', r: ['bofme', 'bofgf'] } },
]

/* ---------- Bráð hætta ---------- */
const SLYS: Ahrif = { id: 'slys', n: 'Slys', p: [-0.95, 2.6, 0.35], hl: -90, sv: 'blettur', blettur: 0.3, m: 'Fall eða önnur slys', med: { h: 'Slys valda mestum skaða', x: 'Langflestir sem skaðast af ofskynjunarefnum skaðast í slysum. Hringdu í 112 við meiðsli.', r: ['bofgf'] } }
const HRAEDSLA: Ahrif = { id: 'hraedsla', n: 'Ofsahræðsla', p: HOFUD, hl: 90, lif: ['heili'], m: 'Mikil hræðsla eða ranghugmyndir', med: { h: 'Rólegur staður og róleg rödd', x: 'Vertu hjá manneskjunni og minntu hana á að þetta er af efni og líður hjá. Forðastu að halda henni niðri því þá getur hún ofhitnað. Hringdu í 112 ef hún er í hættu eða hræðslan gengur ekki yfir.', r: ['bofgf'] } }
const KRAMPI: Ahrif = { id: 'krampi', n: 'Krampar og hiti', p: [0.05, 5.4, 0.5], hl: 90, sv: 'blettur', blettur: 0.3, m: 'Krampar, mjög heit húð, æsingur', med: { h: 'Kannski var þetta ekki LSD', x: 'Í pappír sem er seldur sem LSD finnast oft önnur efni, einkum NBOMe. Krampar, hár hiti og ofsafenginn æsingur eru lífshættuleg. Hringdu strax í 112.', r: ['bofgf', 'bofme'] } }
const EITRADUR: Ahrif = { id: 'lifur', n: 'Rangur sveppur', p: [-0.5, 2.9, 0.6], hl: -90, lif: ['lifur'], m: 'Uppköst mörgum tímum seinna', med: { h: 'Getur verið lifrareitrun', x: 'Uppköst og niðurgangur sem byrja meira en 5 tímum eftir svepp geta verið merki um banvænt eitur. Hringdu strax í 112, líka þótt manneskjunni virðist batna.', r: ['bsvgf'] } }

const LOK: Skref[] = [{ t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' }], FERD: Skref = { t: 'Ferðin', g: 'ferd' }
const lsd: Vara = {
  id: 'lsd', n: 'LSD', tolur: [],
  ferd: [MAGI, { id: 'tharmar', n: 'Smáþarmar', h: 'Hratt út í blóðið', x: 'LSD fer hratt úr meltingarveginum út í blóðið.', b: '470', r: ['bofgf'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['skeifugorn', 'asgorn', 'dausgorn'] }, hjarta(), HEILI, LIFUR, UT],
  skref: [FERD, VIDTAKINN, LOKID, BORKUR, HRADINN, ...LOK], ahrif: [SKYNJUN, LIDAN, AUGU, MILT, OGLEDI], langt: LANGTIMA, brad: [HRAEDSLA, SLYS, KRAMPI],
}
const sveppir: Vara = {
  id: 'sveppir', n: 'Sveppir', tolur: [],
  ferd: [MAGI, { id: 'tharmar', n: 'Smáþarmar', h: 'Óvirkt efni verður virkt', x: 'Í sveppunum er psílósíbín. Líkaminn klippir fosfathóp af því og þá verður til psílósín, sem kemst í heilann.', b: '470', r: ['bofgf', 'bsvgf'], vegur: 'tharmar', fra: 'forlyf', til: 'virkt', lif: ['skeifugorn', 'asgorn', 'dausgorn'] }, hjarta(), HEILI, LIFUR, UT],
  skref: [FERD, VIDTAKINN, SVEPPUR, BORKUR, HRADINN, ...LOK], ahrif: [SKYNJUN, LIDAN, AUGU, MILT, OGLEDI], langt: LANGTIMA, brad: [HRAEDSLA, SLYS, EITRADUR],
}
const nbome: Vara = {
  id: 'nbome', n: 'NBOMe', tolur: [],
  ferd: [{ ...hjarta(), h: 'Úr munninum í blóðið', x: 'Lifrin eyðir miklu af NBOMe ef því er kyngt. Efnið fer aðallega í blóðið um slímhúð í munni.', r: ['bofme'] }, HEILI, LIFUR, UT],
  skref: [FERD, VIDTAKINN, BORKUR, HRADINN, HITINN, ...LOK], ahrif: [SKYNJUN, LIDAN, AUGU, HART, OGLEDI], langt: LANGTIMA, brad: [HRAEDSLA, SLYS, KRAMPI],
}
const salvia: Vara = {
  id: 'salvia', n: 'Salvía', tolur: [],
  ferd: [
    { id: 'loft', n: 'Lungu', h: 'Beint í blóðið', x: 'Salvinorín A fer hratt úr lungum í blóð. Það eyðist í meltingarveginum.', b: '435', r: ['bofme'], vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    hjarta(), { ...HEILI, h: 'Líkist engu hinna', x: 'Salvinorín A sest á kappa-ópíóíðviðtaka. Þeir eru meðal annars í stúku og heilaberki. Ekki er vitað hvar í heilanum ofskynjanirnar verða til.', b: undefined },
    { ...LIFUR, h: 'Stutt áhrif', x: 'Áhrifin af reyk hverfa oft á um 15 mínútum.', b: undefined, r: ['bofme'] }, { ...UT, x: 'Niðurbrotsefnin fara út.', r: undefined }],
  skref: [FERD, KAPPA, HRADINN, ...LOK], ahrif: SALVIA_A, langt: [GEDROF], brad: [HRAEDSLA, SLYS],
  mark: { skra: 'salvia', teg: 'orvi', deyfir: true, skali: 0.72, y: 0.8, himna: 1.6, litir: ['#6fbf8a', '#23573a', '#cdf0d8'], n: ['Kappa-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#7fd0ff', 'cAMP'], lyf: ['Efni úr salvíu', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
}

/* ---------- Fleiri ofskynjunarefni ---------- */
const LSDMARK = (efni: string): Vara['mark'] => ({ skra: 'lsd', teg: 'orvi', skali: 0.72, y: 0.8, himna: 1.6, litir: ['#8f9bff', '#39408a', '#d5d9ff'], n: ['5-HT2A-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#7ee0a0', 'Kalsíum'], lyf: [`LSD, ekki ${efni}`, -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' })
const vidt = (efni: string, x: string, r: string[]): Skref => ({ ...VIDTAKINN, lykill: [['#ffd24a', 'LSD'], ['#7ee0a0', 'Kalsíum']], smatt: `Raunveruleg bygging 5-HT2A-viðtaka úr mönnum með LSD og G-próteini, skorin í tvennt. Engin mæld bygging er til með ${efni} í þessum viðtaka, svo myndin sýnir LSD.`, st: [VIDTAKINN.st![0], { n: VIMA, h: 'Sami viðtaki og LSD notar', x, r }] })
const LIFUR_ALM: Stod = { ...LIFUR, h: 'Lifrin brýtur efnið niður', x: 'Lifrin breytir efninu svo það komist út.', b: '488', r: undefined }

const LOFT_DMT: Stod = { id: 'loft', n: 'Lungu', h: 'Reykt fer það beint í blóðið', x: 'DMT virkar ekki ef því er kyngt, því ensímið MAO í þörmum og lifur brýtur það niður. Reykt eða sogið upp í nef fer það fram hjá þeim.', b: '435', r: ['bdmtme', 'bdmtgf'], vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['lungu'] }
const dmt: Vara = {
  id: 'dmt', n: 'DMT', virkt: 'DMT', tolur: [], mark: LSDMARK('DMT'),
  ferd: [LOFT_DMT, hjarta(), { ...HEILI, h: 'Stutt en mjög sterkt', x: 'DMT er náskylt serótóníni. Reykt veldur það mjög sterkri vímu sem varir aðeins í um hálftíma.', b: '245', r: ['bdmtme'] }, { ...LIFUR_ALM, h: 'MAO eyðir því hratt', x: 'Ensímið MAO brýtur DMT hratt niður. Þess vegna er víman svona stutt.', r: ['bdmtme'] }, UT],
  skref: [FERD, vidt('DMT', 'DMT, psílósín og LSD eru öll lík serótóníni og setjast á serótónínviðtaka, meðal annars 5-HT2A. Þol virðist myndast lítið gegn DMT, ólíkt flestum hinum.', ['bdmtme', 'bofme']), BORKUR, ...LOK],
  ahrif: [SKYNJUN, LIDAN, AUGU, MILT], langt: [GEDROF], brad: [HRAEDSLA, SLYS],
}
const SEROTONIN: Ahrif = { id: 'serotonin', n: 'Með lyfjum', p: [0.05, 5.4, 0.5], hl: 90, sv: 'blettur', blettur: 0.3, m: 'Hiti, skjálfti, stífir vöðvar, rugl', med: { h: 'Serótónínheilkenni', x: 'Efnin í vínviðnum stöðva MAO. Með þunglyndislyfjum eða öðrum efnum sem auka serótónín getur serótónín orðið hættulega mikið. Hringdu strax í 112.', r: ['bajugf'] } }
const ajuaska: Vara = {
  id: 'ajuaska', n: 'Ayahuasca', virkt: 'DMT', tolur: [], mark: LSDMARK('DMT'),
  ferd: [
    { ...MAGI, h: 'Drykkur úr tveimur plöntum', x: 'Ayahuasca er rauðbrúnn drykkur frá Amasón. Í honum eru tvær plöntur: önnur gefur DMT, hin vínviður sem gefur efni sem kallast beta-karbólín, til dæmis harmín.', r: ['bdmtme', 'bajugf'] },
    { id: 'tharmar', n: 'Smáþarmar', h: 'MAO er stöðvað', x: 'Beta-karbólínin stöðva ensímið MAO í þörmum og lifur. Án þeirra myndi MAO eyða DMT áður en það kæmist út í blóðið.', b: '470', r: ['bdmtme', 'bdmtgf'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...LIFUR_ALM, h: 'Lifrin hleypir því í gegn', x: 'Þar sem MAO er stöðvað kemst DMT ósnert í gegnum lifrina og áfram til heilans.', r: ['bdmtme'], vegur: 'lifur', til: 'virkt' },
    hjarta(), { ...HEILI, h: 'Víman kemur hægar og varir lengur', x: 'DMT sest á serótónínviðtaka. Í heilaskanna sást meiri virkni í sjónberkinum þegar sjónin brenglaðist.', r: ['bdmtme'] }, UT],
  skref: [FERD, vidt('DMT', 'DMT úr drykknum sest á serótónínviðtaka, meðal annars 5-HT2A, eins og psílósín og LSD.', ['bdmtme', 'bofme']), BORKUR, ...LOK],
  ahrif: [SKYNJUN, LIDAN, AUGU, MILT, OGLEDI], langt: [GEDROF], brad: [SEROTONIN, { id: 'blanda', n: 'Önnur efni', p: HJ, hl: 90, lif: ['hjarta'], m: 'Óvænt eitrun', med: { h: 'Það sem var sett út í', x: 'Flest alvarleg tilfelli og dauðsföll hafa orðið þegar óvanir hafa blandað nýjum efnum í drykkinn, til dæmis atrópíni, skópólamíni eða nikótíni, eða skipt um plöntu. Hringdu í 112.', r: ['bajugf'] } }, HRAEDSLA],
}
const meskalin: Vara = {
  id: 'meskalin', n: 'Meskalín', virkt: 'Meskalín', tolur: [], mark: LSDMARK('meskalín'),
  ferd: [{ ...MAGI, h: 'Úr kaktus', x: 'Meskalín er í kaktusum, til dæmis peyote og San Pedro. Ógleði, uppköst og sviti koma oft á undan. Ofskynjanirnar byrja eftir 1 til 3 tíma og geta varað í allt að 12 tíma.', r: ['bmesgf', 'bmesme'] }, { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'Meskalín fer úr meltingarveginum út í blóðið.', b: '470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA }, hjarta(), { ...HEILI, h: 'Annar flokkur, sami viðtaki', x: 'Meskalín er fenýletýlamín, skylt amfetamíni að lögun en ekki serótóníni. Samt veldur það ofskynjunum eins og LSD.', b: '245', r: ['bmesgf', 'bdmtme'] }, LIFUR_ALM, UT],
  skref: [FERD, vidt('meskalíni', 'Meskalín hefur svipuð áhrif og LSD og psílósín. Sá sem hefur myndað þol gegn einu þeirra finnur líka minna fyrir hinum.', ['bmesgf', 'bdmtme']), BORKUR, ...LOK],
  ahrif: [SKYNJUN, LIDAN, AUGU, MILT, OGLEDI], langt: LANGTIMA, brad: [HRAEDSLA, SLYS],
}
const fimm: Vara = {
  id: '5meo', n: '5-MeO-DMT', virkt: '5-MeO-DMT', tolur: [], mark: LSDMARK('5-MeO-DMT'),
  ferd: [{ ...LOFT_DMT, h: 'Úr eitri frosks', x: '5-MeO-DMT finnst í eitri einnar froskategundar í eyðimörk Norður-Ameríku og í sumum plöntum. Eins og DMT eyðist það í þörmunum ef því er kyngt, svo það er reykt.', r: ['bdmtgf', 'bdmtme'] }, hjarta(), { ...HEILI, h: 'Skylt DMT', x: '5-MeO-DMT er náskylt DMT og serótóníni.', b: '245', r: ['bdmtme'] }, LIFUR_ALM, UT],
  skref: [FERD, vidt('5-MeO-DMT', '5-MeO-DMT er líkt serótóníni og sest á serótónínviðtaka, eins og DMT.', ['bdmtme']), ...LOK],
  ahrif: [SKYNJUN, LIDAN, MILT], langt: [GEDROF], brad: [HRAEDSLA, { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hjartsláttartruflun', med: { h: 'Froskaeitrið skaðar hjartað', x: 'Í eitri froska eru líka efni sem verka á hjartað eins og digoxín. Fólk hefur dáið af því að innbyrða eitrið. Hringdu í 112.', r: ['bdmtgf'] } }],
}
const tvo: Vara = {
  id: '2cb', n: '2C-B', virkt: '2C-B', tolur: [], mark: LSDMARK('2C-B'),
  ferd: [{ ...MAGI, h: 'Áhrifin koma innan klukkustundar', x: '2C-B er gerviefni skylt meskalíni. Það var vinsælt sem löglegur staðgengill MDMA. Áhrifin byrja innan klukkustundar og vara í 6 til 10 tíma.', r: ['bmesgf'] }, { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: '2C-B fer úr meltingarveginum út í blóðið.', b: '470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA }, hjarta(), { ...HEILI, h: 'Lítið rannsakað', x: 'Lítið er til um 2C-B í læknisfræðiritum. Það er fenýletýlamín eins og meskalín.', b: '245', r: ['bmesgf'] }, LIFUR_ALM, { ...UT, h: 'Finnst ekki á venjulegu prófi', x: 'Venjuleg þvagpróf fyrir vímuefnum finna ekki 2C-B.', r: ['bmesgf'] }],
  skref: [FERD, vidt('2C-B', '2C-B veldur ofskynjunum eins og meskalín. Það örvar líka sympatíska kerfið.', ['bmesgf']), BORKUR, ...LOK],
  ahrif: [SKYNJUN, LIDAN, AUGU, { ...MILT, m: 'Hraður púls og hár þrýstingur', med: { h: 'Hjartað örvast', x: '2C-B getur valdið háum blóðþrýstingi og hröðum hjartslætti.', r: ['bmesgf'] } }], langt: LANGTIMA,
  brad: [HRAEDSLA, KRAMPI, { id: 'aedar', n: 'Fingur', p: [-1.6, 1.6, 0.4], hl: -90, sv: 'blettur', blettur: 0.25, m: 'Kaldir, hvítir eða bláir fingur', med: { h: 'Skyld efni herpa æðarnar', x: 'Efni skylt 2C-B, Bromo-DragonFLY, herpir æðar svo mikið að fingur hafa dáið og verið teknir af. Það hefur líka valdið skyndidauða. Hringdu í 112.', r: ['bmesgf'] } }],
}
const ibogain: Vara = {
  id: 'ibogain', n: 'Íbógaín', virkt: 'Íbógaín', tolur: [],
  ferd: [{ ...MAGI, h: 'Úr rót runna', x: 'Íbógaín er í rótarberki iboga-runnans. Sumir sem hafa notað það segja að löngunin í kókaín og heróín hafi minnkað. Það hefur því verið rannsakað við fíkn.', r: ['bibord'] }, { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'Íbógaín fer úr meltingarveginum út í blóðið.', b: '470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA }, hjarta(), { ...HEILI, h: 'Ofskynjanir', x: 'Íbógaín veldur ofskynjunum.', b: '245', r: ['bibogf', 'bibord'] }, LIFUR_ALM, UT],
  skref: [FERD, ...LOK],
  ahrif: [SKYNJUN, LIDAN, { ...MILT, m: 'Hægur púls', med: { h: 'Hjartað hægir á sér', x: 'Íbógaín getur hægt á hjartanu og lengt tímann sem það þarf til að endurstilla sig eftir hvert slag. Það sést sem lengt QT-bil á hjartalínuriti.', r: ['bibogf'] } }], langt: [GEDROF],
  brad: [{ id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Yfirlið eða óreglulegur hjartsláttur', med: { h: 'Lífshættuleg hjartsláttartruflun', x: 'Lengt QT-bil getur leitt til torsade de pointes, hjartsláttartruflunar sem getur stöðvað hjartað. Það hefur gerst eftir íbógaínmeðferð við ópíóíðafíkn. Hringdu í 112.', r: ['bibogf'] } }, HRAEDSLA],
}
const berserkja: Vara = {
  id: 'berserkja', n: 'Berserkjasveppur', virkt: 'Múskímól', tolur: [],
  ferd: [{ ...MAGI, h: 'Rauður hattur með hvítum doppum', x: 'Berserkjasveppurinn er sveppurinn úr barnabókunum. Í honum eru íbótensýra og múskímól. Einkennin byrja 30 mínútum til 2 tímum eftir að hann er borðaður.', r: ['bbergf'] }, { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'Efnin fara úr meltingarveginum út í blóðið. Íbótensýra breytist í múskímól.', b: '470', r: ['bbergf'], vegur: 'tharmar', fra: 'forlyf', til: 'virkt', lif: SMA }, hjarta(), { ...HEILI, h: 'Allt aðrir viðtakar', x: 'Múskímól kveikir á GABA-A-viðtökum, sömu viðtökum og róandi töflur hafa áhrif á. Íbótensýra verkar á NMDA-viðtaka. Hvorugt verkar á serótónínviðtaka eins og LSD.', b: '234', r: ['bbergf'] }, LIFUR_ALM, UT],
  skref: [FERD, ...LOK],
  ahrif: [{ ...SKYNJUN, m: 'Syfja, svimi og ofskynjanir', med: { h: 'Sljór og ruglaður', x: 'Fólk verður syfjað og svimar og fær ofskynjanir í sjón og heyrn. Mörgum líður illa. Vöðvakippir koma líka.', r: ['bbergf'] } }, LIDAN], langt: [],
  brad: [{ id: 'krampi', n: 'Krampar', p: HOFUD, hl: 90, lif: ['heili'], sv: 'flogur', m: 'Krampar eða mikill æsingur', med: { h: 'Hringdu í 112', x: 'Sveppurinn getur valdið krömpum og æstu óráði. Hjá börnum eru krampar algengasta einkennið.', r: ['bbergf'] } }, SLYS],
}
const muskat: Vara = {
  id: 'muskat', n: 'Múskat', virkt: 'Myristicín', tolur: [],
  ferd: [{ ...MAGI, h: 'Krydd sem allir eiga', x: 'Múskat er krydd úr fræi trés. Unglingar prófa það frekar en annað af því að það er ódýrt og fæst alls staðar. Áhrifin byrja eftir um klukkustund og geta varað í meira en sólarhring.', r: ['bmusgf'] }, { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'Efnin í múskati fara út í blóðið.', b: '470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA }, hjarta(), { ...HEILI, h: 'Veikir MAO-hemlar', x: 'Myristicín og elemicín í múskati hemja MAO lítillega og hafa áhrif á serótónín. Það skýrir líklega áhrifin.', b: '245', r: ['bmusgf'] }, LIFUR_ALM, { ...UT, h: 'Finnst ekki á venjulegu prófi', x: 'Venjuleg þvagpróf fyrir vímuefnum finna ekki myristicín.', r: ['bmusgf'] }],
  skref: [FERD, ...LOK],
  ahrif: [SKYNJUN, { ...OGLEDI, med: { h: 'Ógleði, uppköst og svimi', x: 'Ógleði, uppköst, svimi og roði eru algeng.', r: ['bmusgf'] } }, { ...MILT, m: 'Hraður púls, lágur þrýstingur', med: { h: 'Hjartað slær hratt', x: 'Hjartsláttur verður hraður og blóðþrýstingur getur fallið.', r: ['bmusgf'] } }], langt: [],
  brad: [{ id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Yfirlið eða mikill hjartsláttur', med: { h: 'Hringdu í 112', x: 'Múskateitrun getur varað í meira en sólarhring. Tvö dauðsföll hafa verið skráð.', r: ['bmusgf'] } }],
}

export const ofskynjun: Efni = {
  id: 'ofskynjunarefni', n: 'Ofskynjunarefni', virkt: 'Virkt efni', flokkur: 'skynjun', lina: 'LSD, sveppir, DMT, meskalín og fleiri', leit: 'sýra acid psílósíbín psílósín ofskynjunarsveppir töfrasveppir n-bomb 25i salvinorín salvia divinorum dmt dímetýltryptamín ayahuasca ajúaska harmín meskalín mescaline peyote san pedro 5-meo-dmt froskur bufo 2c-b nexus íbógaín ibogaine iboga berserkjasveppur amanita muscaria múskímól muscimol fly agaric múskat nutmeg myristicín', litur: '#ffd24a', stadir: [AN, VIMA, LANGT], vorur: [lsd, sveppir, nbome, salvia, dmt, ajuaska, meskalin, fimm, tvo, ibogain, berserkja, muskat],
  mark: { skra: 'lsd', teg: 'orvi', skali: 0.72, y: 0.8, himna: 1.6, litir: ['#8f9bff', '#39408a', '#d5d9ff'], n: ['5-HT2A-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#7ee0a0', 'Kalsíum'], lyf: ['LSD', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  spurn: [
    { q: 'Á hvaða viðtaka verka LSD, psílósín og NBOMe þegar þau valda ofskynjunum?', o: ['5-HT2A', 'CB1', 'GABA-A', 'Dópamínferjuna'], x: 'Þetta er viðtaki fyrir serótónín. Salvía notar annan viðtaka.', r: ['bofme', 'kim5ht'] },
    { q: 'Hvers vegna varir LSD-víma svona lengi?', o: ['Hluti viðtakans leggst yfir efnið og heldur því föstu', 'LSD safnast fyrir í beinum', 'Lifrin býr til meira LSD', 'Efnið er aldrei brotið niður'], x: 'Helmingur efnisins er horfinn eftir um 2,5 tíma en það sem er í viðtökunum losnar hægt.', r: ['wacker', 'bofgf'] },
    { q: 'Á hvaða viðtaka verkar salvía?', o: ['Kappa-ópíóíðviðtaka', '5-HT2A', 'Nikótínviðtaka', 'NMDA-viðtaka'], x: 'Salvinorín A hefur lítil áhrif á serótónínviðtaka.', r: ['bofme'] },
    { q: 'Hvers vegna er psílósíbín kallað forlyf?', o: ['Líkaminn breytir því í psílósín sem er virka efnið', 'Það var fyrst notað sem lyf', 'Það virkar aðeins með öðru lyfi', 'Það eyðist áður en það virkar'], x: 'Fosfathópur er klipptur af sameindinni.', r: ['bofrd', 'bsvgf'] },
    { q: 'Hvað gerir NBOMe sérstaklega hættulegt?', o: ['Það getur valdið krömpum, ofhitnun og nýrnaskaða', 'Það veldur mestri fíkn', 'Það virkar lengst', 'Það stöðvar öndun eins og ópíóíðar'], x: 'Efnið er mjög sterkt og finnst í pappír sem er seldur sem LSD.', r: ['bofme', 'bofgf'] },
    { q: 'Hvenær koma fyrstu einkennin yfirleitt ef sveppur með amatoxíni er borðaður?', o: ['Eftir 5 til 24 tíma', 'Eftir 5 mínútur', 'Eftir viku', 'Einkenni koma aldrei'], x: 'Svo virðist fólki batna á meðan lifrin skaðast.', r: ['bsvgf'] },
  ],
}
