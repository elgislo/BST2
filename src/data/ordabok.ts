import { LIFFAERI } from '../liffaerin/gogn'
import { HLUTAR as FRUMAN } from '../fruman/gogn'
import { NOFN as HJARTA } from '../hjarta/gogn'
import { ORD } from '../upprifjun/gogn'

/** Ein setning um hvert nafn sem hægt er að smella á í myndunum. b = bls. í bókinni, r = greinar. */
export interface Skyring { n: string; x: string; b?: string; r?: string[] }
type Rod = [nofn: string, x: string, b?: string, r?: string[]]
/** Fyrsta nafnið er fyrirsögnin. Hin eru önnur orð sem standa á merkjum. */
const RADIR: Rod[] = [
  /* Varnir */
  ['Daufkyrningur|Daufkyrningar', 'Hvítt blóðkorn sem kemur fyrst að sýkingu. Það smýgur út úr æðinni og étur bakteríur.', '339, 412'],
  ['Stóræta|Stórætur|Stóræta étur bakteríur|Stóræta étur gömul blóðkorn', 'Átfruma sem verður til úr einkirningi þegar hann fer út í vef. Hún étur sýkla og slitin blóðkorn.', '410, 411, 412'],
  ['Átfruma|Átfrumur', 'Fruma sem étur sýkla og frumuleifar. Dæmi eru daufkyrningar og stórætur.', '411'],
  ['Mastfruma|Mastfrumur', 'Fruma í bandvef með korn full af histamíni. Hún losar það við bólgu og ofnæmi.', '79, 412, 425'],
  ['Histamín|Blöðrur með histamíni', 'Boðefni úr mastfrumum. Það víkkar æðar og gerir þær lekari.', '79, 412'],
  ['Þáttaprótein|Þáttakerfi', 'Prótein í blóði. Þegar þau virkjast bora þau göt á bakteríur svo þær springa.', '411, 412'],
  ['Interleukin-1|Interleukin-1 til undirstúku', 'Boðprótein frá stórætum. Það stillir hitastilli undirstúkunnar hærra og þá kemur hiti.', '413'],
  ['Interleukin-2', 'Boðprótein frá T-hjálparfrumum. Það örvar aðrar T-frumur og NK-frumur.', '418'],
  ['Interferón|Nágrannar verjast', 'Boðprótein frá sýktri frumu. Nágrannafrumurnar mynda þá prótein sem trufla fjölgun veirunnar.', '411'],
  ['NK-fruma', 'Náttúruleg drápsfruma. Hún drepur sýktar frumur án þess að þekkja tiltekna veiru.', '412'],
  ['T-drápsfruma|T-drápsfrumur|T-drápsfrumur fjölga sér', 'Hún þekkir sýkta frumu á mótefnavakanum og losar efni sem drepa hana.', '419'],
  ['T-hjálparfruma|Hjálpar-T-fruma|T-hjálparfrumur', 'Hún losar boðefni sem setja aðrar varnarfrumur í gang.', '418'],
  ['T-fruma|T-frumur', 'Eitilfruma sem þroskast í hóstarkirtli. Sumar drepa sýktar frumur og aðrar hjálpa til.', '409, 414'],
  ['B-fruma|B-frumur|B-frumur, hver með sinn viðtaka|Rétta B-fruman', 'Eitilfruma sem þroskast í rauðum beinmerg. Hver B-fruma þekkir einn ákveðinn mótefnavaka.', '414'],
  ['Plasmafruma|Plasmafrumur|B-fruma verður plasmafruma|B-fruma verður að plasmafrumum', 'Virk B-fruma sem losar mótefni, hundruð milljóna á dag.', '420'],
  ['Minnisfruma|Minnisfrumur', 'Fruma sem verður eftir þegar sýkingin er búin. Hún getur lifað í áratugi og svarar hratt næst.', '415, 421'],
  ['Sýnifruma', 'Fruma sem étur sýkil og sýnir T-frumum bút af honum á MHC-próteini.', '417'],
  ['Mótefnavaki á MHC|MHC', 'MHC er prótein á yfirborði frumna sem heldur á bút úr sýklinum. T-frumur þekkja vakann aðeins þannig.', '417'],
  ['Bindistaður', 'Endinn á mótefninu. Hann passar aðeins við einn ákveðinn mótefnavaka.', '416'],
  ['Sýkt fruma', 'Veirur fjölga sér aðeins inni í frumum. Þar ná mótefni ekki til þeirra.', '411, 415'],
  ['Bakteríur|Bakteríur í sári', 'Örverur sem komast inn í vefinn þegar húðin rofnar. Átfrumur éta þær.', '411'],
  ['Hvítt blóðkorn|Hvít blóðkorn|Hvítkorn', 'Blóðkorn með kjarna sem berst gegn sýklum. Gerðirnar eru fimm.', '337, 339'],
  ['IgE-mótefni|Vaki tengir tvö IgE', 'Mótefni sem situr á mastfrumum. Þegar ofnæmisvaki binst því losar fruman histamín.', '425'],
  ['Ofnæmisvaki', 'Meinlaust efni, til dæmis frjókorn, sem ónæmiskerfið svarar eins og sýkli.', '425'],

  /* Blóð og æðar */
  ['Rautt blóðkorn|Rauðkorn', 'Fruma án kjarna, full af blóðrauða sem flytur súrefni.', '336, 337'],
  ['Æðaþel', 'Einfalt lag af flötum frumum sem klæðir allar æðar að innan.', '69, 70'],
  ['Sléttur vöðvi|Sléttur vöðvi í æðavegg', 'Vöðvi í veggjum æða og hola líffæra. Þú stjórnar honum ekki með viljanum.', '88'],
  ['Slagæðlingur', 'Grönn slagæð með sléttum vöðva í veggnum. Hún ræður hve mikið blóð fer í háræðarnar.', '371'],
  ['Bláæðlingur', 'Grönn bláæð sem tekur við blóði úr háræðum.', '371, 372'],
  ['Blóðflögutappi', 'Blóðflögur sem loða saman og stífla lítið gat á æð.', '341, 342'],
  ['Fíbrín|Fíbrínþræðir', 'Próteinþræðir sem mynda net í storkunni og halda blóðkornum föstum.', '342, 343'],
  ['Kornin kekkjast og rofna|Kekkjun', 'Mótefni í blóðinu bindast vökum á röngum blóðkornum. Kornin klumpast saman og rofna.', '346'],
  ['Portæð', 'Lifrarportæð. Hún ber blóð frá meltingarvegi beint til lifrar.', '396'],
  ['Blóðtappi', 'Storka sem myndast í heilli æð og getur lokað henni.', '344'],
  ['Hvít kvika', 'Eitilvefur í milta. B- og T-frumur svara þar sýklum úr blóðinu.', '410'],
  ['Rauð kvika', 'Blóðfylltur vefur í milta. Stórætur fjarlægja þar slitin rauð blóðkorn.', '410'],

  /* Sogæðar */
  ['Sogæðaháræð', 'Byrjar lokuð í vefnum og tekur við vökva sem háræðarnar ná ekki til baka.', '406'],
  ['Vessi', 'Millifrumuvökvi sem er kominn inn í sogæð.', '406'],
  ['Millifrumuvökvi', 'Vökvinn á milli frumnanna. Næring og úrgangur fara um hann á leið í og úr blóði.', '371, 406'],
  ['Þelfrumur skarast', 'Frumurnar í vegg sogæðaháræðar opnast aðeins inn á við. Vökvinn kemst inn en ekki út aftur.', '406'],
  ['Loka', 'Lokur í sogæðum hindra að vessinn renni til baka.', '406, 408'],
  ['Hylki|Hylki úr bandvef', 'Þéttur bandvefur utan um eitilinn.', '409'],
  ['Aðlægar sogæðar', 'Þær bera vessa inn í eitilinn. Þær eru margar og því rennur hægt í gegn.', '409'],
  ['Frálæg sogæð', 'Hún ber vessa út úr eitlinum þegar hann hefur verið síaður.', '409'],
  ['Brjóstrás opnast í bláæð|Brjóstrás|Um brjóstrás í bláæð við viðbein', 'Stærsta sogæðin. Hún skilar vessa í bláæð við vinstra viðbein.', '406'],
  ['Hægri sogæðarás', 'Stutt rás sem tekur við vessa frá efri hluta líkamans hægra megin.', '406'],
  ['Peyer-blettir í dausgörn|Peyer-blettir', 'Hópar eitlinga í vegg dausgarnar. Þeir vakta sýkla sem berast með fæðunni.', '410'],
  ['Beinagrindarvöðvi|Vöðvi', 'Vöðvi sem þú stjórnar með viljanum. Þegar hann dregst saman þrýstir hann blóði og vessa áfram.', '88, 375, 406'],

  /* Öndun */
  ['Hægra lunga', 'Hægra lungað er með þrjú blöð, efra, mið og neðra.', '435'],
  ['Vinstra lunga', 'Vinstra lungað er með tvö blöð því hjartað tekur pláss vinstra megin.', '435'],
  ['Millirifjavöðvar|Millirifjavöðvar milli rifja', 'Ytri millirifjavöðvar lyfta rifjunum út og upp þegar þú andar að þér.', '438'],
  ['Öndunarstöð í mænukylfu|Öndunarstöð', 'Taugafrumur í mænukylfu sem stýra grunntakti öndunar.', '248'],
  ['Þindartaug', 'Taug úr hálshluta mænu sem lætur þindina dragast saman.', '243'],
  ['Speldi', 'Lok úr brjóski sem lokar barkakýlinu þegar þú kyngir.', '432'],
  ['Berklingur|Berklingur með sléttum vöðva|Berklingur opinn|Berklingur þrengist', 'Grönn grein í loftvegunum. Sléttur vöðvi í veggnum getur þrengt hana eða víkkað.', '433, 435'],
  ['Bíkarbónat í plasma|Bíkarbónat|H⁺ + HCO₃⁻', 'Um 70% af koltvísýringi í blóði ferðast sem bíkarbónat.', '444'],
  ['H₂CO₃|CO₂ + H₂O', 'CO₂ og vatn mynda kolsýru, H₂CO₃. Hún klofnar í H⁺ og bíkarbónat.', '531'],
  ['Glærhimna', 'Próteinrík himna sem getur lagst innan á lungnablöðrur í alvarlegri veikindum og truflað loftskiptin.', undefined, ['carsana']],
  ['Vefjafruma', 'Fruma sem tekur súrefni og næringu úr blóði og skilar koltvísýringi.', '371, 443'],

  /* Taugar */
  ['Frumubolur', 'Hluti taugafrumunnar með kjarna og frumulíffærum.', '224, 225'],
  ['Sími án mýelíns|Inni í símanum', 'Sími er langur angi taugafrumu sem ber taugaboð áfram.', '225, 226'],
  ['Raníver-hnútur', 'Bil í mýelínslíðrinu. Taugaboðið endurnýjast þar og hoppar frá hnúti til hnúts.', '227, 231'],
  ['Símaendi|Símaendar|Inni í símahnúðnum|Símahnúður', 'Endi símans. Þar eru blöðrur fullar af taugaboðefni.', '178'],
  ['Taugamótablöðrur|Taugamótablaðra', 'Blöðrur með taugaboðefni. Þær tæmast út í taugamótabilið þegar boð kemur.', '178, 233'],
  ['Taugamótabil', 'Örmjótt bil á milli tveggja taugafrumna. Boðefnið flæðir yfir það.', '178, 233'],
  ['Viðtakar|Viðtaki', 'Prótein sem ákveðin boðsameind binst við. Þá breytist eitthvað í frumunni.', '233, 307'],
  ['Eftirmótafruma', 'Fruman sem tekur við boðinu hinum megin við taugamótabilið.', '233'],
  ['Na⁺ göng', 'Himnugöng fyrir natríum. Þegar þau opnast streymir Na⁺ inn og afskautun verður.', '230, 231'],
  ['K⁺ göng|K⁺-göng', 'Himnugöng fyrir kalíum. Þegar K⁺ streymir út verður himnan aftur neikvæð að innan.', '230, 231'],
  ['Na⁺/K⁺ dæla', 'Dæla sem flytur Na⁺ út og K⁺ inn með orku úr ATP.', '46'],
  ['Ca²⁺ göng|Ca²⁺ streymir inn', 'Göng fyrir kalsíum. Kalsíum sem streymir inn lætur blöðrurnar tæma sig.', '233'],
  ['Taugahnoð|Skyntaugahnoð', 'Þyrping af frumubolum taugafrumna utan miðtaugakerfisins.', '226, 241'],
  ['Mænutaug', 'Mænutaugarnar eru 31 par. Þær tengja mænuna við húð, vöðva og líffæri.', '241, 242'],
  ['Framrót', 'Símar hreyfitaugafrumna fara hér út úr mænunni á leið til vöðva og kirtla.', '241'],
  ['Vöðvaspóla', 'Skynnemi inni í vöðva sem finnur þegar vöðvinn teygist.', '243'],
  ['Fjórhöfði læris', 'Vöðvinn framan á lærinu. Hann réttir úr hnénu.', '243'],
  ['Hnéskeljarband', 'Band frá hnéskel að sköflungi. Högg á það teygir á fjórhöfðanum og kveikir á viðbragðinu.', '166, 243'],
  ['Verkjanemi|Verkjanemi, fá boð|Verkjanemi sendir boð', 'Taugaendi sem svarar vefjaskemmd. Prostaglandín örva hann.', '277, 280'],

  /* Hormón */
  ['Framhluti heiladinguls|framhluti', 'Hann myndar sjö hormón. Undirstúkan stýrir honum með losunar- og hömluhormónum.', '309'],
  ['Heiladingull|Undirstúka og heiladingull', 'Hangir á stilk neðan úr undirstúkunni og stýrir mörgum öðrum kirtlum.', '309'],
  ['Kirtilfrumur', 'Frumur sem mynda efni og losa það, til dæmis hormón út í blóðið.', '306, 307'],
  ['Markfruma', 'Fruma með viðtaka fyrir hormónið. Aðrar frumur svara því ekki.', '307'],
  ['cAMP', 'Boðsameind inni í frumunni. Hún ber boð hormóns áfram frá viðtaka í himnunni.', '308'],
  ['Beinátfruma', 'Stór fruma sem brýtur niður bein og losar kalk út í blóðið.', '114, 317'],
  ['Vaxtarlína|Vaxtarlína úr brjóski|Lokuð vaxtarlína', 'Brjósk nálægt enda langra beina. Þar lengjast beinin þar til brjóskið verður að beini.', '112, 119'],
  ['Sortufruma', 'Fruma í yfirhúð sem myndar litarefnið melanín.', '95'],
  ['Heilaköngull', 'Lítill kirtill í heilanum sem losar melatónín.', '251, 259'],
  ['Mjólkurgangur|Gangur að geirvörtu', 'Gangur sem ber mjólkina frá mjólkurblöðrunum að geirvörtunni.', '550'],
  ['Mjólkurblaðra', 'Kirtilblaðra í brjósti. Frumurnar í henni mynda mjólk.', '549, 550'],
  ['Oxýtósín', 'Hormón úr undirstúku. Það lætur legið dragast saman í fæðingu og losar mjólk við brjóstagjöf.', '9, 311'],
  ['Legvöðvi|Vöðvalag|Vöðvalag legsins', 'Þykkt lag af sléttum vöðva í legveggnum. Samdrættir þess fæða barnið.', '548'],
  ['Hóstarkirtill', 'Kirtill aftan við bringubeinið. T-frumur þroskast í honum.', '409'],
  ['Rauður beinmergur|Úr beinmerg', 'Vefur inni í beinum þar sem öll blóðkorn verða til.', '335, 409'],
  ['Lifrarfruma', 'Aðalfruma lifrar. Hún geymir glýkógen, myndar gall og vinnur úr næringu og lyfjum.', '469, 470'],
  ['Kalk', 'Steinefnið sem herðir beinin. Vöðvar, taugar og blóðstorknun þurfa það líka.', '120'],
  ['GLUT1 og GLUT2', 'Ferjur sem hleypa glúkósa inn í betafrumuna.', undefined, ['rorsman']],

  /* Nýru og blaðra */
  ['Vatnsgöng', 'Prótein sem hleypa vatni í gegnum frumuhimnu. ADH fjölgar þeim í safnrásum.', '513'],
  ['Aðfærsluslagæðlingur', 'Hann ber blóð inn í æðahnoðrann þar sem það síast.', '506'],
  ['Þvag', 'Það sem er eftir þegar nýrun hafa síað blóðið og tekið það nýtilega til baka. Yfirleitt um 1,5 lítrar á dag.', 'Gu 319'],
  ['Innri hringvöðvi', 'Sléttur vöðvi við op þvagrásar. Þú stjórnar honum ekki með viljanum.', '517, 518'],
  ['Ytri hringvöðvi', 'Beinagrindarvöðvi neðan við þann innri. Honum stjórnar þú með viljanum.', '517, 518'],
  ['Blöðruveggur', 'Þrjú lög af sléttum vöðva. Þau dragast saman þegar þú pissar.', '517, 518'],

  /* Lifur */
  ['Kupffer-fruma|Kupffer-frumur', 'Átfruma sem situr föst í sínusum lifrarinnar og étur bakteríur sem koma með blóðinu frá þörmunum.', 'Gu 837, 839'],
  ['Ito-fruma|Ito-frumur', 'Fruma í bili Disse sem geymir A-vítamín. Við langvinna bólgu vaknar hún og myndar örvef.', 'Ro 607'],
  ['Bil Disse', 'Mjóa bilið milli æðaþelsins og lifrarfrumnanna. Þangað síast blóðvökvinn í gegnum göt í æðaþelinu.', 'Gu 837, 838'],
  ['Albúmín', 'Algengasta próteinið í blóðvökvanum. Lifrin býr það til. Það heldur vökva í æðunum og ber fituleysin efni eins og bilirúbín.', 'Gu 840; Ro 604'],
  ['Bilirúbín', 'Gult niðurbrotsefni úr blóðrauða. Lifrin gerir það vatnsleysið og sendir það út með galli.', 'Gu 840, 841'],
  ['Úróbílínógen', 'Litlaust efni sem þarmabakteríur búa til úr bilirúbíni. Um 5% af því enda í þvagi.', 'Gu 840, 841'],
  ['Sterkóbílín', 'Brúna litarefnið í hægðum. Það verður til úr bilirúbíni.', 'Gu 841'],
  ['Glútaþíon', 'Lítil sameind í frumunum sem grípur hvarfgjörn eiturefni áður en þau skemma prótein.', 'RD 735, 736'],
  ['NAPQI', 'Hvarfgjarnt eiturefni sem verður til úr litlum hluta af parasetamóli. Glútaþíon gerir það óvirkt.', 'Go 473, 474'],

  /* Melting og ensím */
  ['Gallrás|Sameiginleg gallrás', 'Rás sem ber gall frá lifur og gallblöðru niður í skeifugörn.', '467, 468'],
  ['Brisrás', 'Rás eftir endilöngu brisinu. Hún ber brissafa niður í skeifugörn.', '467, 468'],
  ['Gallsteinn', 'Steinn úr kólesteróli sem kristallast í gallinu.', '470'],
  ['Hringvöðvi opinn|Hringvöðvi lokaður', 'Hringvöðvinn við mynni lifrar- og brisrásar ræður hvenær gall og brissafi komast út.', '468'],
  ['Hvarfstöð', 'Staðurinn á ensíminu þar sem hvarfefnið sest og hvarfið verður.', '35'],
  ['Trypsín, virkt|Trypsín|Trypsínógen, óvirkt|Trypsínógen', 'Ensím úr brisi sem klýfur prótein. Brisið losar það óvirkt svo það melti ekki sjálft sig.', '467'],
  ['Enteropeptíðasi', 'Ensím í smáþörmum sem virkjar trypsín.', '467'],
  ['Magasýra', 'Saltsýra úr magaveggnum. Hún drepur örverur og virkjar pepsín.', '464'],
  ['Slímlag|Þynnra slímlag', 'Slím sem ver magavegginn fyrir sýrunni.', '71, 464'],
  ['Slím|Þekja öndunarvegar|Slímið berst með bifhárum að koki', 'Slímið fangar ryk og sýkla. Bifhárin færa það upp að koki.', '411'],

  /* Æxlun */
  ['Eista', 'Hér verða sáðfrumur og testósterón til.', '537'],
  ['Sáðpíplur|Sáðpípla', 'Hlykkjóttar píplur í eistanu. Sáðfrumurnar verða til í vegg þeirra.', '537'],
  ['Eistnalyppa', 'Undin pípa aftan á eistanu. Sáðfrumurnar þroskast þar á 10 til 14 dögum og geymast.', '542'],
  ['Sáðrás', 'Vöðvarík pípa sem flytur sáðfrumur frá eistnalyppu upp í kvið.', '542'],
  ['Skorið á sáðrásina', 'Við ófrjósemisaðgerð er skorið á sáðrásina. Sáðfrumur verða áfram til en komast ekki út.', '555'],
  ['Sáðblaðra', 'Kirtill aftan við þvagblöðru. Hann leggur til um 60% af vökvanum í sæðinu.', '542'],
  ['Sáðfallsrás', 'Stutt rás þar sem sáðrás og sáðblaðra mætast. Hún opnast út í þvagrásina.', '542'],
  ['Blöðruhálskirtill', 'Kirtill utan um þvagrásina, rétt neðan við blöðruna. Hann leggur til um 25% af vökvanum.', '542, 543'],
  ['Þvagrás', 'Ber þvag út úr líkamanum. Hjá körlum fer sæði líka um hana.', '518, 543'],
  ['Klumbuþvagrásarkirtill', 'Hann losar basískan vökva og slím í þvagrásina á undan sæðinu.', '542, 543'],
  ['Risvefur', 'Svampkenndur vefur með blóðhólfum. Þegar þau fyllast af blóði rís limurinn.', '543'],
  ['Leggöng', 'Vöðvarík göng frá leghálsi og út. Súrt umhverfið þar hamlar bakteríum.', '548'],
  ['Legháls|Þykkara leghálsslím|Hettan lokar leghálsinum', 'Neðsti og þrengsti hluti legsins. Hann opnast niður í leggöngin.', '9, 547'],
  ['Leg', 'Vöðvaríkt líffæri þar sem fósturvísir festist og fóstur vex.', '547, 548'],
  ['Legslíma|Legslímhúð|Legkirtill', 'Innsta lag legsins. Hún þykknar í hverjum tíðahring og ysta lagið losnar við blæðingar.', '548, 552'],
  ['Eggjaleiðari', 'Leiðin frá eggjastokk í leg. Frjóvgun verður oftast hér.', '547, 565'],
  ['Eggjastokkur|Ekkert egglos', 'Hér þroskast eggin. Hann myndar líka estrógen og prógesterón.', '545'],
  ['Kögur', 'Totur á enda eggjaleiðarans. Þær sópa egginu inn eftir egglos.', '545, 546'],
  ['Egg|Eggfruma|Eggið losnar|Eitt egg í hverjum hring', 'Eggið er eggmóðurfruma sem losnar úr eggbúi, venjulega eitt í hverjum hring.', '546'],
  ['Eggbú|Eggbú í vexti|Fullþroska eggbú|Sprungið eggbú', 'Eggmóðurfruma og frumurnar utan um hana. Þær mynda estrógen.', '545'],
  ['Kragafrumur', 'Frumur utan um eggið. Sáðfruman þarf að komast á milli þeirra.', '566'],
  ['Glærhjúpur', 'Gegnsætt lag utan um eggið. Sáðfruman binst honum og ensím hennar opna leið í gegn.', '566'],
  ['Skautfruma', 'Lítil fruma sem verður afgangs þegar eggið skiptir sér. Hún tekur nær ekkert umfrymi með sér.', '546'],
  ['Innri frumumassi', 'Frumurnar inni í kímblöðrunni. Þær verða að fósturvísinum.', '567, 568'],
  ['Næringarhýði', 'Ysta lag kímblöðrunnar. Það verður að fósturhluta fylgjunnar.', '567, 568'],
  ['Blöðruhol', 'Vökvafyllt hol í kímblöðrunni á 4. til 5. degi.', '567, 568'],
  ['hCG út í blóð móður|hCG', 'Hormón frá næringarhýðinu. Það heldur gulbúinu á lífi svo blæðingar hefjast ekki.', '567, 568'],
  ['Naflastrengur|Æðar fósturs í fylgjutotu', 'Æðar í naflastreng tengja fóstrið við fylgjuna.', '396, 397'],
  ['Koparlykkja', 'Hún situr í leginu og hindrar að sáðfrumur komist í eggjaleiðarana.', '555, 556'],
  ['Sertoli-fruma', 'Stoðfruma í vegg sáðpíplu. Hún ver sáðfrumurnar og nærir þær á meðan þær þroskast.', '537'],
  ['Leydig-frumur', 'Frumur á milli sáðpíplanna. Þær losa testósterón.', '537'],
  ['Sáðstofnfruma', 'Upphafsfruma sáðfrumna, yst í vegg sáðpíplunnar. Hún hefur 46 litninga.', '537'],
  ['Sáðmóðurfruma', 'Fruman sem fer í gegnum meiósu. Úr henni verða fjórar sáðfrumur.', '537, 538'],
  ['Sáðfrumuvísir', 'Afurð meiósu með 23 litninga. Hann þroskast í sáðfrumu.', '537, 538'],
  ['Sáðfrumur|Sáðfruma', 'Kynfruma karla með 23 litninga. Um 300 milljónir þroskast á dag.', '537, 539'],

  /* Húð, vefir og liðir */
  ['Húð', 'Ysta vörn líkamans, úr yfirhúð og leðurhúð.', '94, 411'],
  ['Naglplata', 'Sýnilegi hluti naglarinnar, úr hörðum, dauðum og hyrndum frumum.', '100'],
  ['Naglmáni', 'Hvíti hálfmáninn við rót naglarinnar.', '100'],
  ['Naglband', 'Mjó rönd af yfirhúð við rót naglarinnar.', '100'],
  ['Naglrót', 'Hluti naglarinnar sem er falinn undir húðinni.', '100'],
  ['Vaxtarsvæði|Vaxtarsvæði (matrix)', 'Frumur sem skipta sér og verða að nýrri nögl.', '100, 101'],
  ['Fingurbein', 'Ysta kjúkan í fingrinum, undir naglbeðnum.', '100'],
  ['Grunnhimna', 'Þunnt lag sem festir þekjuvef við bandvefinn fyrir neðan.', '68'],
  ['Þekja|Heilbrigðar þekjufrumur|Þekja í meltingarvegi', 'Þekjuvefur klæðir líkamann að utan og hol líffæri að innan. Frumurnar liggja þétt saman.', '70'],
  ['Veggblað', 'Ytra blað háluhimnu. Það klæðir vegg líkamsholsins.', '17, 86'],
  ['Líffærisblað', 'Innra blað háluhimnu. Það liggur utan á líffærinu.', '17, 86'],
  ['Hálvökvi', 'Þunn filma af vökva á milli blaðanna. Hún smyr svo líffærin renni til.', '17'],
  ['Liðhimna', 'Himna innan í lið. Hún seytir liðvökva.', '86, 88'],
  ['Liðvökvi', 'Vökvi í liðnum sem smyr hann og nærir brjóskið.', '88, 160'],
  ['Liðhylki', 'Hylki utan um liðinn. Ytra lagið er bandvefur og innra lagið liðhimna.', '160'],
  ['Brjósk', 'Seigur vefur án æða. Á beinendum minnkar hann núning og deyfir högg.', '84, 112'],
  ['Bein', 'Harður bandvefur með kalki. Beinin bera líkamann uppi og verja líffærin.', '112, 114'],
  ['Kollagenþræðir', 'Sterkir þræðir sem þola tog.', '79, 80'],
  ['Fitufruma|Fitudropi', 'Fruma sem geymir fitu í einum stórum dropa.', '79, 81'],

  /* Sjúkdómar */
  ['Kirtilæxli', 'Góðkynja æxli. Frumurnar hrannast upp en halda sig réttum megin við grunnhimnuna.', '62, 63'],
  ['Stökkbreyttar frumur', 'Gen sem stýrir vexti hefur skaddast og fruman skiptir sér of oft.', '62, 63'],
  ['Æxli|Æxlið|Æxli í brishöfði', 'Vefur sem vex of mikið því frumurnar skipta sér án stjórnar.', '62'],
  ['Æðavaxtarþættir|Nýjar æðar', 'Efni frá æxlinu sem lætur nýjar æðar vaxa að því.', '62'],
  ['Víxlriti|Víxlriti stöðvaður', 'Ensím HIV sem gerir DNA-afrit af RNA veirunnar.', '424'],
  ['Innlimunarensím|Innlimunarensím stöðvað', 'Ensím sem skeytir DNA veirunnar inn í DNA frumunnar.', '424'],
  ['Próteasi|Próteasi stöðvaður', 'Ensím sem klippir löng veiruprótein í bita fyrir nýjar veirur.', '425'],
  ['HIV', 'Veira sem ræðst á hjálpar-T-frumur og veldur alnæmi.', '424'],
  ['Gaddaprótein|Gaddaprótein veirunnar', 'Prótein sem stendur út úr kórónuveirunni. Það binst ACE2 á frumunni.', undefined, ['hoffmann', 'jackson']],
  ['ACE2|ACE2 á lungnafrumu', 'Viðtaki á yfirborði frumna sem SARS-CoV-2 notar til að komast inn.', undefined, ['hoffmann', 'jackson']],
  ['Fituhjúpur|Fituhjúpur með RNA innan í', 'Ysta lag veirunnar. Það rennur saman við himnu frumunnar og þá fer RNA inn.', undefined, ['jackson']],

  /* Lyf */
  ['Metýlfenídat', 'Virka efnið í Concerta. Það lokar ferjunum sem sækja dópamín og noradrenalín aftur.', undefined, ['volkow', 'hannestad']],
  ['Dexamfetamín', 'Virka efnið sem verður til úr Elvanse. Það snýr dópamínferjunni við.', undefined, ['delapena', 'sitte']],
  ['Lýsín', 'Amínósýra sem er fest við dexamfetamín í Elvanse. Lyfið er óvirkt á meðan hún situr á því.', undefined, ['pennick13']],
  ['Dópamínferja', 'Prótein sem dælir dópamíni aftur inn í taugaendann.', undefined, ['volkow']],
  ['Serótónínferja', 'Prótein sem dælir serótóníni aftur inn í taugaendann.', '234'],
  ['Prostaglandín', 'Boðefni sem ýta undir bólgu, verki og hita.', '326'],
  ['COX-2', 'Ensím sem býr til forvera prostaglandína úr arakídonsýru.', undefined, ['orlando']],
  ['Arakídonsýra', 'Fitusýra úr frumuhimnunni. COX-ensím búa til prostaglandín úr henni.', '325'],
  ['Skaut spólunnar', 'Annar endi spólunnar sem dregur litningana í sundur við mítósu.', '50, 58'],

  ['Sertralín', 'Virka efnið í Zoloft. Það hindrar endurupptöku serótóníns.', '234'],

  /* Grunnur og ýmislegt */
  ['Nemi', 'Hann fylgist með breytingu og sendir boð til stjórnstöðvar.', '7, 8'],
  ['Stjórnstöð|Stjórnstöð: undirstúka|Stjórnstöð: heili', 'Hún ber gildið saman við það sem á að vera og sendir út skipun.', '7, 8'],
  ['Svari|Svari: hjarta|Svari: svitakirtlar og vöðvar', 'Líffæri eða vefur sem framkvæmir skipunina, oftast vöðvi eða kirtill.', '7, 8'],
  ['Broca-svæði', 'Svæði í ennisblaði, oftast vinstra megin. Það stýrir myndun talmáls.', '254, 255'],
  ['Wernicke-svæði', 'Svæði sem túlkar merkingu orða. Það er oftast vinstra megin í heilanum.', '254, 255'],
  ['Skemmt mýelín', 'Í MS-sjúkdómi skemmist mýelínið. Þá hægir á taugaboðum eða þau stöðvast.', '235'],
  ['Endurupptaka|Endurupptakan er hindruð', 'Taugafruman sækir boðefnið aftur í taugamótabilið. Þannig endar boðið.', '233'],
  ['Slagæðarendi', 'Hér er blóðþrýstingurinn hærri og vökvi þrýstist út í vefinn.', '372, 406'],
  ['Bláæðarendi', 'Hér er þrýstingurinn lægri og blóðprótein draga mestan vökvann aftur inn.', '372, 406'],
  ['Slagæð', 'Æð sem ber blóð frá hjartanu. Veggurinn er þykkur og teygjanlegur.', '367, 370'],
  ['Laus bandvefur', 'Mjúkur bandvefur með mörgum gerðum fruma og þráða. Hann fyllir upp á milli líffæra og vefja.', '80, 81'],
  ['Lungun', 'Þegar þú andar frá þér CO₂ minnkar sýran í blóðinu.', '531'],
  ['Nýrun', 'Þau seyta H⁺ út í þvagið og halda þannig sýrustigi blóðsins réttu.', '513, 531'],
  ['Glúkókínasi', 'Ensím sem fangar glúkósa inni í betafrumunni og virkar þannig eins og sykurnemi.', undefined, ['wang97']],

  /* Fruma og erfðir */
  ['DNA|DNA frumunnar', 'Erfðaefni frumunnar. Röð basanna er uppskrift að próteinum.', '35, 55, 56'],
  ['mRNA', 'Afrit af geni sem ber uppskriftina frá kjarna til netkorns.', '56'],
  ['RNA-pólýmerasi', 'Ensím sem les DNA og smíðar RNA eftir því.', '56'],
  ['ATP', 'Orkumynt frumunnar. Orka losnar þegar einn fosfathópur er klofinn af.', '37'],
  ['Hvatberi|Hvatberi myndar ATP', 'Orkuver frumunnar. Þar verður mest af ATP til.', '53'],
]

const lykill = (t: string) => t.toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').trim()
const KORT = new Map<string, Skyring>()
const setja = (nafn: string, s: Skyring) => { const l = lykill(nafn); if (!KORT.has(l)) KORT.set(l, s) }
for (const [nofn, x, b, r] of RADIR) { const [n, ...onnur] = nofn.split('|'), s = { n, x, b, r }; for (const m of [n, ...onnur]) setja(m, s) }
for (const h of FRUMAN) if (h.x) setja(h.n, { n: h.n, x: h.x, b: h.b })
for (const h of Object.values(HJARTA)) if (h.x) setja(h.nafn, { n: h.nafn, x: h.x, b: h.b })
for (const l of LIFFAERI) setja(l.n, { n: l.n, x: l.x, b: l.b })
for (const o of ORD) setja(o.i, { n: o.i, x: o.x, b: o.b })

/** Leitar fyrst að öllu nafninu og svo að því sem stendur fyrir framan fyrstu kommuna. */
export function skyra(texti: string): Skyring | undefined { const l = lykill(texti); return KORT.get(l) ?? (l.includes(',') ? KORT.get(l.split(',')[0]) : undefined) }
