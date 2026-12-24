/** Texti fyrir ferð lyfsins, brautir heilans og áhrif á líffærin. Allt er úr bókinni (b) eða ritrýndum greinum (r). */
type P3 = [number, number, number]
/** Heiti lyfs. Lyf í möppunni lyf/ bætast við þessar töflur í skra.ts. */
export type Lyf = string
export type Form = 'virkt' | 'ovirkt' | 'forlyf' | 'tafla'
export interface Texti { h: string; x: string; b?: string; r?: string[] }
/** Stöð á ferð lyfsins. vegur vísar í leiðir í Ferdin.tsx. hlut segir hve stór hluti breytist úr fra í til á leiðinni. */
export interface Stod extends Texti { id: string; n: string; vegur: string; fra: Form; til: Form; hlut?: number; lif: string[]; /** Nafn á staðnum ef heiti leiðarinnar passar ekki. */ merki?: string }
export const LYFLITUR: Record<Lyf, string> = { concerta: '#ff6a78', elvanse: '#ffd24a', zoloft: '#ff5a8a', ibufen: '#ff7a9a', paklitaxel: '#5ff0e0', cisplatin: '#cfe2ff', doxorubisin: '#ff6a3a' }
export const VIRKTEFNI: Record<Lyf, string> = { concerta: 'Metýlfenídat', elvanse: 'Dexamfetamín', zoloft: 'Sertralín', ibufen: 'Íbúprófen', paklitaxel: 'Paklítaxel', cisplatin: 'Cisplatín', doxorubisin: 'Doxórúbisín' }

export const SMA = ['skeifugorn', 'asgorn', 'dausgorn'], THVAG = ['nyru', 'thvagleidarar', 'thvagbladra']
export const hjarta = (x = '', r?: string[]): Stod => ({ id: 'hjarta', n: 'Hjarta og lungu', h: 'Út um allan líkamann', x: `Blóðið fer í hægri hlið hjartans, gegnum lungun og þaðan með ósæðinni af stað. Lyfið fer því alls staðar, ekki bara þangað sem það á að virka.${x}`, b: '367', r, vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta', 'lungu'] })
export const munnur = (h: string, x: string, r?: string[]): Stod => ({ id: 'munnur', n: 'Munnur', h, x, b: '462', r, vegur: 'munnur', fra: 'tafla', til: 'tafla', lif: ['tunga', 'velinda'] })
const krabba = (sidast: Stod): Stod[] => [
  { id: 'aed', n: 'Bláæð', h: 'Beint í blóðið', x: 'Lyfið rennur í bláæð. Þannig sleppur það við meltingarveginn og fer ekki fyrst um portæð til lifrar eins og efni sem frásogast úr þörmum.', b: '396', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
  hjarta(),
  { id: 'vefir', n: 'Vefirnir', h: 'Það hittir allar frumur sem skipta sér', x: 'Krabbameinsfrumur skipta sér hratt og eru því viðkvæmar fyrir lyfinu. En frumur í rauðum beinmerg, hársekkjum og klæðningu meltingarvegar skipta sér líka hratt. Lyfið þekkir þær ekki í sundur.', b: '61, 63', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: ['beinmergur', 'magi', 'asgorn', 'dausgorn'] },
  sidast,
]
export const FERDIR: Record<Lyf, Stod[]> = {
  concerta: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti. Lyfið er enn í töflunni.'),
    { id: 'magi', n: 'Magi', h: 'Húðin leysist upp', x: 'Um 22% af lyfinu eru í húð töflunnar og losna fyrst. Lítið af því brotnar niður í maganum. Fyrsti toppur í blóði kemur eftir um klukkustund.', r: ['childress'], vegur: 'magi', fra: 'tafla', til: 'virkt', hlut: 0.22, lif: ['magi'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Taflan dælir lyfinu út', x: 'Vatn dregst inn í töfluna og þrýstir hinum 78% smám saman út. Lyfið er fituleysanlegt og smýgur gegnum þarmavegginn út í blóðið. Tóm skelin fer út með hægðum.', b: '64', r: ['childress'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin tekur sinn toll', x: 'Blóð frá þörmum fer fyrst um portæð til lifrar. Ensímið CES1 breytir mestu af lyfinu í ritalínsýru, sem er óvirk. Í rannsókn komust aðeins um 23% af virka hlutanum, d-metýlfenídati, áfram.', b: '396', r: ['childress', 'arvidsson'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.77, lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Gegnum blóð-heila-þröskuldinn', x: 'Háræðar heilans eru svo þéttar að mörg efni komast ekki í gegn. Fituleysanleg efni sleppa þó auðveldlega yfir og metýlfenídat er eitt þeirra. Nú kemst það að taugamótunum.', b: '245', r: ['childress'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Um 60 til 80% af skammtinum skila sér sem ritalínsýra, mest í þvagi. Innan við 1% fer óbreytt. Helmingunartími lyfsins er um 3,5 tímar hjá fullorðnum.', r: ['childress'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  elvanse: [
    munnur('Hylkið er gleypt', 'Vélindað ýtir hylkinu niður í maga með bylgjusamdrætti. Í því er lísdexamfetamín, óvirkt forlyf.', ['wigal']),
    { id: 'tharmar', n: 'Þarmar', h: 'Flutningsprótein sækir forlyfið', x: 'Forlyfið er tekið upp úr smáþörmunum með virkum flutningi. Líklega sér peptíðferjan PEPT1 um það. Mest er af forlyfinu í blóði eftir 1 til 2 tíma.', r: ['childress'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    { id: 'lifur', n: 'Blóðið', h: 'Rauðu blóðkornin kveikja á lyfinu', x: 'Forlyfið berst með portæð og lifur út í blóðrásina. Ensím í rauðum blóðkornum klippa lýsínið af og þá losnar dexamfetamín, virka efnið. Forlyfið helmingast á innan við klukkustund.', b: '396', r: ['childress', 'pennick13'], vegur: 'lifur', fra: 'forlyf', til: 'virkt', hlut: 0.85, lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Virka efnið kemst inn', x: 'Forlyfið kemst illa yfir blóð-heila-þröskuldinn. Dexamfetamínið sem losnaði í blóðinu kemst hins vegar inn í heilann og að taugamótunum.', b: '245', r: ['childress'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Sýrustig þvagsins skiptir máli', x: 'Lifrin brýtur hluta af dexamfetamíninu niður. Um 30 til 40% fara óbreytt í þvag við venjulegt sýrustig. Það gengur hraðar í súru þvagi og hægar í basísku. Helmingunartíminn er 9 til 11 tímar.', r: ['childress'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', hlut: 0.65, lif: THVAG },
  ],
  zoloft: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Hæg upptaka', x: 'Sertralín frásogast hægt. Mest er af því í blóði 4 til 10 tímum eftir inntöku.', r: ['huddart'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Mörg ensím vinna á lyfinu', x: 'Portæðin ber lyfið til lifrar. Þar breyta nokkur CYP-ensím hluta þess í desmetýlsertralín. Það efni helmingast mjög hægt, á 56 til 120 tímum.', b: '396', r: ['huddart'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.4, lif: ['lifur'] },
    hjarta(' Um 98% af sertralíni hanga á próteinum í blóðinu.', ['huddart']),
    { id: 'heili', n: 'Heili', h: 'Gegnum blóð-heila-þröskuldinn', x: 'Háræðar heilans eru þéttar en fituleysanleg efni komast yfir. Sertralín er fituleysanlegt og nær þannig að serótónínferjunum.', b: '245', r: ['huddart'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Hægt út úr líkamanum', x: 'Lifrin brýtur lyfið niður og lítið fer óbreytt í þvag. Helmingunartíminn er 24 til 32 tímar. Um helmingur skammtsins er því enn í líkamanum daginn eftir.', r: ['huddart'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  ibufen: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Hröð upptaka', x: 'Íbúprófen frásogast hratt og nær allt skilar sér í blóðið. Þaðan fer það um portæð til lifrar.', b: '396', r: ['davies98'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Mest af íbúprófeni hangir á próteininu albúmíni í blóðinu.', ['davies98']),
    { id: 'bolga', n: 'Bólgan', h: 'Lyfið kemur að bólgunni', x: 'Íbúprófen fer með blóðinu út í vefina og nær líka inn í liðvökva. Í bólgnum vef hittir það ensímið COX-2 og stöðvar myndun prostaglandíns.', r: ['davies98', 'ouellet'], vegur: 'hne', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin gerir það vatnsleysanlegt', x: 'Með hverri umferð blóðsins fer hluti lyfsins um lifrina. Ensímin CYP2C9 og CYP2C8 breyta því og glúkúrónsýra er fest við. Þannig kemst það út með þvagi.', r: ['davies98', 'pacifici'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.9, lif: ['lifur'] },
    { id: 'nyru', n: 'Nýru', h: 'Farið á nokkrum tímum', x: 'Niðurbrotsefnin fara út með þvagi og lítið fer óbreytt. Helmingunartíminn er um 2 tímar hjá fullorðnum.', r: ['davies98', 'pacifici'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  paklitaxel: krabba({ id: 'ut', n: 'Lifur', h: 'Lifrin brýtur það niður', x: 'Ensímin CYP2C8 og CYP3A4 breyta paklítaxeli. Virkni þeirra er mjög misjöfn milli fólks. Því meira sem er af lyfinu í blóði, því meira fækkar hvítu blóðkornunum.', r: ['nakajima'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] }),
  cisplatin: krabba({ id: 'ut', n: 'Nýru', h: 'Nýrun safna því í sig', x: 'Cisplatín fer út um nýrun. Frumur í nærpíplunum taka það upp á leiðinni og þar verður styrkurinn um fimmfalt hærri en í blóðinu. Þess vegna geta nýrun skaðast.', r: ['miller10'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG }),
  doxorubisin: krabba({ id: 'ut', n: 'Lifur', h: 'Lifrin breytir því', x: 'Doxórúbisín umbrotnar að mestu í lifrinni. Helsta efnið sem verður til heitir doxórúbisínól.', r: ['hilmer'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.7, lif: ['lifur'] }),
}

/* ---------- Brautir í heilanum ---------- */
export interface Braut { id: string; n: string; litur: string; efni: string; upp: { p: P3; n: string; hl?: number }; leidir: P3[][]; mark: { p: P3; r: P3; n?: string; hl?: number; m?: P3 }[]; hlutar: string[]; an: Texti; med: Texti }
const VTA: P3 = [0.04, 6.85, 0], LC: P3 = [0.05, 6.75, -0.2], RAPHE: P3 = [0.01, 6.85, -0.15]
const DOPLIT = '#ff9ad0', NORLIT = '#7fd4ff', SERLIT = '#ffc24a'
const einb = (med: Texti): Braut => ({
  id: 'einbeiting', n: 'Einbeiting', litur: DOPLIT, efni: 'Dópamín', upp: { p: VTA, n: 'Miðheili' }, hlutar: ['ennisblad'], med,
  leidir: [[VTA, [0.08, 6.93, 0.18], [0.13, 7.0, 0.4], [0.2, 7.12, 0.6]], [VTA, [0.08, 6.94, 0.2], [0.15, 7.12, 0.42], [0.22, 7.4, 0.55]], [VTA, [0.08, 6.92, 0.16], [0.12, 6.95, 0.4], [0.18, 6.95, 0.62]]],
  mark: [{ p: [0.2, 7.16, 0.6], r: [0.16, 0.28, 0.12], n: 'Framheilabörkur', hl: 40 }],
  an: { h: 'Framheilinn heldur þér við efnið', x: 'Framhluti ennisbarkar sér um áætlanir, dómgreind og rökhugsun. Dópamínfrumur í miðheila teygja síma þangað og boð þeirra skipta miklu fyrir hugsun og athygli.', b: '255', r: ['engert'] },
})
const hvot = (med: Texti): Braut => ({
  id: 'ahugi', n: 'Áhugi', litur: DOPLIT, efni: 'Dópamín', upp: { p: VTA, n: 'Miðheili' }, hlutar: ['djupkjarnar'], med,
  leidir: [[VTA, [0.07, 6.89, 0.1], [0.11, 6.94, 0.22], [0.13, 6.97, 0.3]], [VTA, [0.09, 6.92, 0.08], [0.16, 6.98, 0.18], [0.19, 7.03, 0.27]]],
  mark: [{ p: [0.15, 6.99, 0.3], r: [0.08, 0.08, 0.08], n: 'Accumbens-kjarni', hl: 40 }],
  an: { h: 'Umbun gefur drifkraft', x: 'Önnur dópamínbraut úr miðheila fer í accumbens-kjarnann. Hún tengist hvöt: hvað dregur þig áfram og hvað þér finnst þess virði að gera.', r: ['engert'] },
})
const vaka = (med: Texti): Braut => ({
  id: 'vaka', n: 'Vaka', litur: NORLIT, efni: 'Noradrenalín', upp: { p: LC, n: 'Locus coeruleus' }, hlutar: ['ennisblad', 'hvirfilblad', 'hreyfiborkur', 'skynborkur'], med,
  leidir: [[LC, [0.08, 6.92, -0.1], [0.13, 7.0, 0.2], [0.18, 7.1, 0.6]], [LC, [0.09, 6.98, -0.12], [0.18, 7.3, 0.2], [0.24, 7.6, 0.25]], [LC, [0.09, 7, -0.2], [0.2, 7.35, -0.2], [0.26, 7.65, -0.25]], [LC, [0.09, 6.95, -0.3], [0.2, 7.2, -0.55], [0.24, 7.4, -0.75]], [LC, [0.12, 6.72, -0.35], [0.2, 6.68, -0.5]]],
  mark: [{ p: [0.2, 7.12, 0.6], r: [0.12, 0.2, 0.1] }, { p: [0.25, 7.6, 0.22], r: [0.12, 0.08, 0.16], n: 'Nær allur heilinn', hl: 40 }, { p: [0.26, 7.63, -0.25], r: [0.12, 0.08, 0.16] }, { p: [0.24, 7.36, -0.74], r: [0.12, 0.16, 0.1] }, { p: [0.2, 6.68, -0.52], r: [0.12, 0.1, 0.1] }],
  an: { h: 'Kveikt á árvekninni', x: 'Lítill kjarni í heilastofni, locus coeruleus, sendir noradrenalín um nær allan heilann. Noradrenalín á þátt í að vekja þig. Í tilraunum á músum réð virkni kjarnans því hvort þær vöknuðu eða sofnuðu.', b: '234', r: ['carter'] },
})
const ser = (id: string, n: string, leidir: P3[][], mark: Braut['mark'], hlutar: string[], an: Texti, med: Texti): Braut => ({ id, n, litur: SERLIT, efni: 'Serótónín', upp: { p: RAPHE, n: 'Raphe-kjarnar', hl: 90 }, leidir, mark, hlutar, an, med })
const adhd = (c: boolean) => [
  einb({ h: 'Skýrari boð í framheilanum', x: `${c ? 'Lyfið lokar ferjunum, svo dópamín og noradrenalín hækka' : 'Lyfið losar dópamín og noradrenalín, svo bæði hækka'} í framheilaberkinum. Hóflegt magn styrkir athyglina. Of mikið magn hefur öfug áhrif og truflar hana.`, r: ['arnsten', c ? 'hannestad' : 'childress'] }),
  hvot({ h: 'Meira dópamín í umbunarbrautinni', x: c ? 'Dópamín hækkar líka í djúpkjörnum heilans. Það tengist hvöt og drifkrafti. Um leið virðist matur höfða minna til manns.' : 'Dópamín hækkar líka hér. Það tengist hvöt og drifkrafti. Sömu áhrif skýra af hverju hægt er að misnota lyfið.', r: c ? ['volkow', 'engert', 'vedrenne'] : ['delapena', 'engert', 'kammerer'] }),
  vaka({ h: 'Meira noradrenalín, meiri vaka', x: `${c ? 'Metýlfenídat lokar líka noradrenalínferjunni' : 'Dexamfetamín virkar líka á noradrenalínferjuna'}, svo boðefnið staldrar lengur við. Börn og unglingar á örvandi lyfjum voru lengur að sofna og sváfu skemur.`, r: [c ? 'hannestad' : 'childress', 'kidwell'] }),
]
export const BRAUTIR: Partial<Record<Lyf, Braut[]>> = {
  concerta: adhd(true), elvanse: adhd(false),
  zoloft: [
    ser('skap', 'Skap', [[RAPHE, [0.07, 6.93, 0.1], [0.13, 7, 0.38], [0.2, 7.14, 0.6]], [RAPHE, [0.08, 7, 0], [0.16, 7.3, 0.25], [0.22, 7.52, 0.4]], [RAPHE, [0.08, 7, -0.2], [0.18, 7.35, -0.25], [0.25, 7.6, -0.3]]], [{ p: [0.2, 7.16, 0.6], r: [0.14, 0.24, 0.1], n: 'Heilabörkur', hl: 40 }, { p: [0.22, 7.52, 0.4], r: [0.12, 0.1, 0.14] }, { p: [0.25, 7.6, -0.3], r: [0.12, 0.08, 0.16] }], ['ennisblad'],
      { h: 'Serótónín á þátt í skapinu', x: 'Serótónínfrumur eru í raphe-kjörnum í miðjum heilastofninum. Þær teygja síma víða um heilann. Serótónín er talið taka þátt í að stjórna skapi.', b: '235', r: ['ohmura'] },
      { h: 'Meira serótónín í berkinum', x: 'Ferjurnar lokast og serótónín staldrar lengur við. Fyrst hægja frumurnar á sér til að vega á móti. Þegar sú bremsa dofnar styrkjast boðin. Það sést í skrefinu Vikurnar.', r: ['wang13', 'blier'] }),
    ser('tilfinningar', 'Tilfinningar', [[RAPHE, [0.1, 6.84, -0.05], [0.2, 6.86, 0.04], [0.27, 6.89, 0.1]], [RAPHE, [0.12, 6.88, -0.16], [0.24, 6.88, -0.16]]], [{ p: [0.27, 6.89, 0.09], r: [0.07, 0.06, 0.08], n: 'Mandla', hl: -70 }, { p: [0.25, 6.88, -0.15], r: [0.07, 0.06, 0.12], n: 'Dreki', hl: 80, m: [0.25, 6.98, -0.24] }], ['mandla', 'dreki'],
      { h: 'Randkerfið vinnur úr tilfinningum', x: 'Mandlan tengist ótta og drekinn nýjum minningum. Raphe-kjarnarnir taka þátt í tilfinningaviðbrögðum.', b: '253', r: ['mcdonald', 'ohmura'] },
      { h: 'Serótónín eykst líka hér', x: 'Lyfið virkar á serótónínferjur um allan heilann, ekki bara í berkinum. Ólíkir hópar serótónínfrumna hafa ólík áhrif á tilfinningar, svo heildarmyndin er flókin.', r: ['wang13', 'ohmura'] }),
    ser('svefn', 'Svefn og lyst', [[RAPHE, [0.04, 6.87, -0.02], [0.05, 6.9, 0.08], [0.05, 6.92, 0.12]]], [{ p: [0.05, 6.92, 0.12], r: [0.06, 0.07, 0.07], n: 'Undirstúka', hl: -70 }], ['undirstuka'],
      { h: 'Svefn, matarlyst og hiti', x: 'Undirstúkan stillir hungur, líkamshita og dægursveiflur. Serótónín er talið taka þátt í stjórn matarlystar, líkamshita og því að sofna.', b: '235, 251' },
      { h: 'Þess vegna getur svefninn breyst', x: 'Serótónín eykst alls staðar, líka í kerfum sem ekki var ætlunin að breyta. Svefntruflun og þyngdaraukning eru þekktar aukaverkanir.', r: ['ferguson'] }),
  ],
}
export const VERKUR: { an: Texti; med: Texti } = {
  an: { h: 'Verkurinn verður til í heilanum', x: 'Prostaglandín örvar verkjanemana við meiðslin. Boðin fara um taug inn í mænu, upp til stúkunnar og þaðan í líkamsskynbörkinn. Þá fyrst finnur þú hvar er sárt.', b: '256, 280' },
  med: { h: 'Færri boð leggja af stað', x: 'Íbúfen deyfir ekki taugina sjálfa. Það hindrar myndun prostaglandíns við meiðslin, svo verkjanemarnir róast. Færri boð berast þá upp til heilans.', b: '280', r: ['ouellet'] },
}

/* ---------- Áhrif á líffærin ---------- */
export interface Ahrif { id: string; n: string; p: P3; hl: number; lif?: string[]; sv?: 'aedar' | 'har' | 'taugar' | 'bolga' | 'heilastofn' | 'flogur' | 'blettur'; d?: number; blettur?: number; m: string; an?: Texti; med: Texti }
export const HJ: P3 = [0.25, 3.8, 0.6], GONG: P3 = [0.6, 1.1, 0.9]
const athygli = (r: string[]): Ahrif => ({ id: 'athygli', n: 'Athygli', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Betri athygli', an: { h: 'Athyglin', x: 'Framhluti ennisbarkar sér um áætlanir, dómgreind og rökhugsun.', b: '255' }, med: { h: 'Einkenni ADHD minnka', x: 'Meira dópamín og noradrenalín í framheila styrkir athyglina. Í rannsóknum minnka einkennin að meðaltali meira en með lyfleysu.', r } })
const svefn: Ahrif = { id: 'svefn', n: 'Svefn', p: [0, 6.75, -0.6], hl: -90, lif: ['heili'], sv: 'heilastofn', m: 'Lengur að sofna', an: { h: 'Svefn og vaka', x: 'Noradrenalín á þátt í að vekja þig úr djúpum svefni.', b: '234' }, med: { h: 'Erfiðara að sofna', x: 'Lyfið eykur noradrenalín, sem heldur manni vakandi. Börn og unglingar á örvandi lyfjum voru lengur að sofna og sváfu skemur.', b: '234', r: ['kidwell'] } }
const HJAN: Texti = { h: 'Venjulegur hjartsláttur', x: 'Driftaugar losa noradrenalín. Það sest á beta-viðtaka og lætur hjartað slá hraðar og fastar.', b: '272' }
const AEAN: Texti = { h: 'Æðarnar', x: 'Noradrenalín frá driftaugum sest líka á viðtaka í æðum og hefur þannig áhrif á blóðþrýstinginn.', b: '272' }
const LYST: Texti = { h: 'Matarlystin', x: 'Undirstúkan stýrir hungri og seddu.', b: '251' }
const krabb = (serstakt: Ahrif, r: string[]): Ahrif[] => [
  { id: 'mergur', n: 'Beinmergur', p: [-0.9, 0.6, 0], hl: -90, lif: ['beinmergur'], m: 'Færri hvít blóðkorn', an: { h: 'Verksmiðja blóðsins', x: 'Rauður beinmergur býr til blóðkornin. Frumurnar þar skipta sér hratt.', b: '63, 338' }, med: { h: 'Blóðkornum fækkar', x: 'Lyfið drepur líka frumur í beinmergnum. Þá verða til færri hvít blóðkorn og hætta á sýkingum eykst.', b: '63', r } },
  { id: 'har', n: 'Hár', p: [0, 7.9, 0], hl: 90, sv: 'har', m: 'Hárlos', an: { h: 'Hárið vex', x: 'Frumur í hársekkjum skipta sér hratt.', b: '63' }, med: { h: 'Hárið dettur af', x: 'Lyfið drepur frumurnar í hársekkjunum og hárið losnar.', b: '63' } },
  { id: 'tharmar', n: 'Meltingarvegur', p: GONG, hl: 100, lif: ['magi', ...SMA], m: 'Klæðningin skaddast', an: { h: 'Klæðning sem endurnýjast', x: 'Frumurnar sem klæða meltingarveginn skipta sér hratt.', b: '63' }, med: { h: 'Frumur í klæðningunni deyja', x: 'Lyfið drepur frumur sem klæða maga og þarma. Það veldur ógleði og uppköstum.', b: '63' } },
  { id: 'ogledi', n: 'Ógleði', p: [0.05, 6.35, -0.25], hl: 100, lif: ['heili'], sv: 'heilastofn', m: 'Uppkastaviðbragð örvast', an: { h: 'Uppkastaviðbragðið', x: 'Kjarnar í mænukylfu stýra uppköstum.', b: '248' }, med: { h: 'Fleiri en eitt boðefni', x: 'Fyrstu klukkutímana skiptir mestu serótónín sem losnar úr frumum í þörmum. Ógleði sem kemur seinna tengist frekar efninu P í heilastofni. Fleiri boðefni koma líka við sögu.', r: ['darmani'] } },
  serstakt,
]
export const AHRIF: Record<Lyf, Ahrif[]> = {
  concerta: [
    athygli(['arnsten', 'cortese']), svefn,
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Um 6 slögum hraðari', an: HJAN, med: { h: 'Hjartað slær aðeins hraðar', x: 'Lyfið virkar ekki bara í heilanum. Meira noradrenalín er talið örva beta1-viðtaka hjartans. Púls hækkar að meðaltali um 5,7 slög á mínútu hjá fullorðnum.', r: ['garcia', 'mick'] } },
    { id: 'aedar', n: 'Æðar', p: [-0.45, 3.2, 0.2], hl: -90, sv: 'aedar', d: 11, m: 'Þrýstingur hækkar lítillega', an: AEAN, med: { h: 'Æðarnar þrengjast lítillega', x: 'Noradrenalín í blóði er talið draga æðarnar saman. Efri mörk blóðþrýstings hækka um 2,0 mmHg að meðaltali hjá fullorðnum.', r: ['garcia', 'mick'] } },
    { id: 'lyst', n: 'Matarlyst', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Minni matarlyst', an: LYST, med: { h: 'Matur freistar minna', x: 'Lyfið virðist breyta því hvernig umbunarkerfi heilans bregst við mat. Áhrifin byrja því í höfðinu en ekki maganum. Kviðverkir eru líka algengari en með lyfleysu hjá börnum.', r: ['vedrenne', 'holmskov'] } },
  ],
  elvanse: [
    athygli(['arnsten', 'wigal']), svefn,
    { id: 'munnur', n: 'Munnur', p: [0.3, 6, 0.6], hl: 100, lif: ['munnvatn', 'tunga'], m: 'Munnþurrkur', med: { h: 'Munnurinn þornar', x: 'Munnþurrkur var meðal algengustu aukaverkana í rannsókn á fullorðnum.', r: ['wigal'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Púls hækkar lítillega', an: HJAN, med: { h: 'Hjartað slær aðeins hraðar', x: 'Púls hækkar lítillega að meðaltali. Amfetamín eykur noradrenalín, boðefnið sem hraðar hjartslættinum.', b: '272', r: ['coghill', 'childress'] } },
    { id: 'aedar', n: 'Æðar', p: [-0.45, 3.2, 0.2], hl: -90, sv: 'aedar', d: 11, m: 'Þrýstingur hækkar lítillega', an: AEAN, med: { h: 'Blóðþrýstingur hækkar lítillega', x: 'Meðalhækkunin er lítil í rannsóknum.', r: ['coghill'] } },
    { id: 'lyst', n: 'Matarlyst', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Minni matarlyst', an: LYST, med: { h: 'Minni matarlyst', x: 'Þetta er ein algengasta aukaverkunin og sást hjá 25 til 39% í stuttum rannsóknum.', r: ['coghill'] } },
  ],
  zoloft: [
    { id: 'skap', n: 'Skap', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Einkenni minnka smám saman', an: { h: 'Skapið', x: 'Serótónín er talið taka þátt í stjórn skaps, matarlystar og svefns.', b: '235' }, med: { h: 'Batinn kemur smám saman', x: 'SSRI-lyf slá lyfleysu við þunglyndi að meðaltali. Ferjan lokast strax en það tekur tíma fyrir boðin að styrkjast.', r: ['cipriani', 'blier'] } },
    { id: 'svefn', n: 'Svefn og þyngd', p: [0, 6.95, -0.6], hl: -80, lif: ['heili'], sv: 'heilastofn', m: 'Getur raskast', med: { h: 'Svefn og þyngd geta breyst', x: 'Svefntruflun og þyngdaraukning eru þekktar aukaverkanir SSRI-lyfja. Sertralín seinkar draumsvefni.', r: ['ferguson'] } },
    { id: 'tharmar', n: 'Þarmar', p: GONG, hl: 100, lif: SMA, m: 'Ógleði', an: { h: 'Serótónín er líka í þörmunum', x: 'Þar eykur það hreyfingar þarmanna. Serótónínferjur í þarmaveggnum fjarlægja það svo aftur.', r: ['acharekar'] }, med: { h: 'Ferjurnar í þörmunum lokast líka', x: 'Lyfið velur ekki á milli heila og þarma. Ógleði af SSRI-lyfjum hefur verið tengd meiri serótónínvirkni.', r: ['acharekar', 'ueda'] } },
    { id: 'flogur', n: 'Blóðflögur', p: [-0.42, -1.6, 0.45], hl: -90, sv: 'flogur', d: 9, m: 'Festast síður saman', an: { h: 'Blóðflögur loka sárum', x: 'Þær geta ekki búið til serótónín. Þær sækja það úr blóðinu með serótónínferju og losa það þegar æð rofnar.', b: '342', r: ['kumar09'] }, med: { h: 'Flögurnar verða serótónínsnauðar', x: 'Ferjan er lokuð svo flögurnar fá minna serótónín. SSRI-lyf hafa verið tengd meiri blæðingum í meltingarvegi, og enn frekar þegar íbúfen eða aspirín er tekið með.', r: ['mccloskey', 'kumar09'] } },
    { id: 'kyn', n: 'Kynlíf', p: [0, -0.75, 0.55], hl: 100, d: 7, m: 'Kynlífsvandi', med: { h: 'Kynlífsvandi', x: 'Seinkuð fullnæging er algengust en minni kynlöngun sést líka. Ekki er vitað nákvæmlega hvernig lyfið veldur þessu.', r: ['ferguson'] } },
  ],
  ibufen: [
    { id: 'hiti', n: 'Hitastillir', p: [0.1, 6.92, 0.15], hl: 100, lif: ['undirstuka'], d: 6, m: 'Hiti lækkar', an: { h: 'Hitastillir líkamans', x: 'Í sýkingu lætur prostaglandín undirstúkuna stilla hitann hærra.', b: '500' }, med: { h: 'Hitastillirinn fer niður', x: 'Minna verður til af prostaglandíni við undirstúku og hitinn lækkar aftur.', b: '500' } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Áhætta við stóra skammta', med: { h: 'Áhætta við stóra skammta', x: 'Í samantekt margra rannsókna urðu kransæðaáföll um tvöfalt algengari við stóra skammta. Hjartabilun varð líka um tvöfalt algengari.', r: ['bhala'] } },
    { id: 'magi', n: 'Magi', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Veikari vörn', an: { h: 'COX-1 ver magann', x: 'Prostaglandín hjálpar til við að vernda slímhúðina fyrir sýrunni.', r: ['ouellet'] }, med: { h: 'Slímhúðin missir vörn', x: 'Lyfið stöðvar líka COX-1. Stórir skammtar fjórfalda um það bil hættu á alvarlegum kvillum ofarlega í meltingarvegi, eins og blæðingu.', r: ['ouellet', 'bhala'] } },
    { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Minna blóðflæði', an: { h: 'Prostaglandín heldur æðum opnum', x: 'Það víkkar aðfærsluslagæðlingana, sem bera blóð í nýrnahnoðrana. Þannig síast nóg blóð.', r: ['sturrock'] }, med: { h: 'Nýrun geta síað minna', x: 'Með minna prostaglandíni getur blóðflæði og síun í nýrum minnkað. Líkaminn heldur þá í salt og vatn.', r: ['sturrock'] } },
    { id: 'flogur', n: 'Blóðflögur', p: [-0.42, -1.6, 0.45], hl: -90, sv: 'flogur', d: 9, m: 'Festast síður saman', an: { h: 'Blóðflögur loka sárum', x: 'Þær festast hver við aðra þegar æð rofnar. Tromboxan, sem COX-1 í flögunum býr til, tekur þátt í því.', b: '342', r: ['evans91'] }, med: { h: 'Lítið tromboxan um stund', x: 'Íbúprófen hindraði 93 til 99% af mynduninni í rannsókn. Áhrifin gengu til baka innan sólarhrings.', r: ['evans91'] } },
    { id: 'bolga', n: 'Bólga', p: [0.85, -4.45, 0.3], hl: 100, sv: 'bolga', d: 7, m: 'Minni verkur og bólga', an: { h: 'Bólgan', x: 'Prostaglandín eykur bólgu og örvar verkjanema.', b: '280, 326' }, med: { h: 'Verkur og bólga minnka', x: 'COX-2 stöðvast og minna verður til af prostaglandíni. Þetta er tilgangur lyfsins.', b: '326', r: ['ouellet'] } },
  ],
  paklitaxel: krabb({ id: 'taugar', n: 'Taugar', p: [2.9, -1.3, 0.5], hl: 40, sv: 'taugar', d: 26, m: 'Dofi í höndum og fótum', an: { h: 'Lengstu taugarnar', x: 'Símar skyntaugafrumna ná alla leið út í fingur og tær. Efni eru flutt eftir þeim á örpíplum.', r: ['klein21'] }, med: { h: 'Dofi í höndum og fótum', x: 'Paklítaxel festir örpíplurnar og truflar flutninginn eftir símunum. Lengstu símarnir verða verst úti. Þess vegna koma dofi og verkir í hendur og fætur.', r: ['klein21'] } }, ['nakajima']),
  cisplatin: krabb({ id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Píplur geta skaddast', an: { h: 'Nýrun sía blóðið', x: 'Píplurnar taka nýtileg efni aftur upp í blóðið og seyta öðrum út í þvagið.', b: '509' }, med: { h: 'Lyfið safnast í nærpíplum', x: 'Frumurnar þar taka lyfið upp og geta dáið. Nýrnaskaði takmarkar hve mikið er hægt að gefa.', r: ['miller10'] } }, []),
  doxorubisin: krabb({ id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Hjartavöðvi getur skaddast', an: { h: 'Orkufrekur vöðvi', x: 'Hjartavöðvafrumur eru með stærri og fleiri hvatbera en beinagrindarvöðvi.', b: '187' }, med: { h: 'Hjartavöðvinn er viðkvæmur', x: 'Lyfið myndar hvarfgjarnt súrefni sem skemmir hvatberana. Hjartavöðvafrumur eru fullar af þeim og verða því illa úti. Hættan eykst með heildarskammtinum.', r: ['syahputra'] } }, []),
}
/** Keðja orsaka og afleiðinga við örmyndirnar: án lyfs og með lyfi. */
export const KEDJUR: Record<string, [string[], string[]]> = {
  dop: [['Boð kemur niður símann.', 'Dópamín losnar og sest á viðtaka.', 'Ferjur sækja dópamínið aftur.', 'Boðið stöðvast.'], ['Boð kemur og dópamín losnar eins og áður.', 'Ferjurnar eru lokaðar, svo dópamínið safnast fyrir.', 'Það sest oftar á viðtakana.', 'Næsta taugafruma fær sterkara boð.']],
  amf: [['Boð kemur niður símann.', 'Dópamín losnar og sest á viðtaka.', 'Ferjur sækja dópamínið aftur.', 'Boðið stöðvast.'], ['Lyfið kemst inn í símahnúðinn.', 'Dópamín safnast upp þar inni, utan við blöðrurnar.', 'Ferjurnar snúast við og dópamín flæðir út.', 'Næsta taugafruma fær sterkara boð.']],
  ser: [['Boð kemur niður símann.', 'Serótónín losnar og sest á viðtaka.', 'Ferjur sækja serótónínið aftur.', 'Boðið stöðvast.'], ['Boð kemur og serótónín losnar.', 'Ferjurnar eru lokaðar, svo það safnast fyrir.', 'Það sest oftar á viðtakana.', 'Á nokkrum vikum laga frumurnar sig að þessu.']],
  cox: [['Frumur skaddast og mynda COX-2.', 'COX-2 býr til prostaglandín.', 'Æðar víkka og svæðið bólgnar.', 'Verkjanemar örvast.'], ['Lyfið sest í COX-2.', 'Minna verður til af prostaglandíni.', 'Bólgan minnkar.', 'Verkjanemar róast og verkurinn dofnar.']],
}
