import type { P3 } from '../sjukdomar/Senur'
import type { Spurn } from '../svid/Prof'

export type NemiId = 'meissner' | 'merkel' | 'pacini' | 'ruffini' | 'harsekkur' | 'lausir'

export interface NemaLysing {
  id: NemiId
  n: string
  l?: string
  h: string
  x: string
  b: string
  thradur: string
  adlogun: string
  p: P3
  hl: number
  /** Séð í hárlausri húð, hærðri húð eða báðum. */
  hud: 'harlaus' | 'haerd' | 'baedi'
}

export const NEMAR: NemaLysing[] = [
  {
    id: 'meissner',
    n: 'Meissner-korn',
    l: 'Corpusculum tactus',
    h: 'Létt snerting og hreyfing yfir húðina',
    x: 'Aflangur nemi í hylki efst í leðurhúðinni á hárlausri húð, sérstaklega þéttur í fingurgómum og vörum. Hann aðlagast á broti úr sekúndu og skynjar því hreyfingu hluta yfir húðina og lágtíðnititring (2 til 80 sveiflur á sekúndu).',
    b: 'Gu 571, 572',
    thradur: 'Aβ-þráður (30–70 m/s)',
    adlogun: 'Hröð (brot úr sekúndu)',
    p: [-1.45, 1.05, 0.55],
    hl: -80,
    hud: 'harlaus',
  },
  {
    id: 'merkel',
    n: 'Merkel-diskar',
    l: 'Meniscus tactus',
    h: 'Stöðug snerting, brúnir og áferð',
    x: 'Útvíkkaðir taugaendar rétt undir yfirhúðinni, bæði í hárlausri og hærðri húð, oft margir saman í einum hvolfnema (Iggo dome receptor). Þeir aðlagast hægt og halda áfram að senda boð á meðan hlutur liggur við húðina. Þeir skipta sköpum til að finna nákvæman stað og áferð.',
    b: 'Gu 572',
    thradur: 'Aβ-þráður (30–70 m/s)',
    adlogun: 'Hæg (stöðug boð)',
    p: [0.25, 1.32, 0.72],
    hl: 75,
    hud: 'baedi',
  },
  {
    id: 'pacini',
    n: 'Pacini-korn',
    l: 'Corpusculum lamellosum',
    h: 'Hraður þrýstingur og hátíðnititringur',
    x: 'Stór nemi djúpt í leðurhúð, húðbeð og bandvefshimnum, byggður úr mörgum þunnum lögum eins og laukur utan um taugaendann. Hann aðlagast á örfáum hundraðshlutum úr sekúndu og skynjar því hraðar þrýstingsbreytingar og titring frá 30 allt að 800 sveiflum á sekúndu.',
    b: 'Gu 561, 562, 572',
    thradur: 'Aβ-þráður (30–70 m/s)',
    adlogun: 'Mjög hröð (hundraðshlutar úr sekúndu)',
    p: [1.55, -1.55, 0.55],
    hl: 95,
    hud: 'baedi',
  },
  {
    id: 'ruffini',
    n: 'Ruffini-endar',
    l: 'Corpusculum bulbosum',
    h: 'Þungur þrýstingur, tog og liðstaða',
    x: 'Marggreindir taugaendar í hylki djúpt í leðurhúðinni, í djúpum vefjum og í liðpokum. Þeir aðlagast mjög hægt og láta heilann vita af langvarandi þrýstingi, togi í húðinni og hversu mikið liður er snúinn.',
    b: 'Gu 572, 580',
    thradur: 'Aβ-þráður (30–70 m/s)',
    adlogun: 'Mjög hæg (tónísk)',
    p: [-1.35, -0.78, 0.65],
    hl: -95,
    hud: 'baedi',
  },
  {
    id: 'harsekkur',
    n: 'Hársekkjanemi',
    h: 'Minnsta hreyfing á hári',
    x: 'Taugaþráður sem vefst utan um rót hvers hárs. Um leið og eitthvað strýkst við hárið sendir neminn boð. Hann aðlagast fljótt, innan um sekúndu, og skynjar fyrstu snertingu og hreyfingu yfir hærða húð.',
    b: 'Gu 562, 572',
    thradur: 'Aβ-þráður (30–70 m/s)',
    adlogun: 'Hröð (um 1 sekúnda)',
    p: [-1.15, 0.25, 0.45],
    hl: -85,
    hud: 'haerd',
  },
  {
    id: 'lausir',
    n: 'Lausir taugaendar',
    h: 'Sársauki, hiti, kuldi, kláði og gróf snerting',
    x: 'Óhulin taugagrein sem teygir sig upp í leðurhúð og yfirhúð. Lausir taugaendar eru alls staðar í húðinni og eru einu nemarnir í hornhimnu augans. Þeir skynja sársauka, hita, kulda, fiðring, kláða og grófa snertingu eftir Aδ-þráðum og C-þráðum.',
    b: 'Gu 571, 572, 583, 592',
    thradur: 'Aδ-þráður (5–30 m/s) og C-þráður (0,5–2 m/s)',
    adlogun: 'Mjög lítil eða engin við sársauka',
    p: [1.55, 1.38, 0.4],
    hl: 85,
    hud: 'baedi',
  },
]

export const SPURN: Spurn[] = [
  {
    q: 'Hvaða snertinemi finnst nær eingöngu í hárlausri húð, eins og í fingurgómum og vörum, og skynjar hreyfingu yfir húðina?',
    o: ['Meissner-korn', 'Hársekkjanemi', 'Golgi-nemi', 'Vöðvaspóla'],
    x: 'Meissner-korn eru þétt í fingurgómum og vörum og aðlagast á broti úr sekúndu. Hærð húð hefur nánast engin þeirra.',
    b: 'Gu 571, 572',
  },
  {
    q: 'Hvers vegna hættir þú að finna fyrir fötunum á þér skömmu eftir að þú klæðir þig?',
    o: ['Hraðaðlagandi nemar senda bara boð þegar þrýstingur breytist', 'Taugaþræðirnir klára boðefni á nokkrum sekúndum', 'Heilinn lokar öllum jónagöngum í húðinni', 'Fötin eru of létt til að vekja nokkurn nema'],
    x: 'Pacini-korn, Meissner-korn og hársekkjanemar aðlagast hratt og þagna þegar áreitið helst óbreytt.',
    b: 'Gu 562, 563',
  },
  {
    q: 'Hvað gerir Pacini-korn sérstaklega næmt fyrir hátíðnititringi (30 til 800 sveiflur á sekúndu)?',
    o: ['Vökvinn milli laganna í hylkinu jafnar út kyrran þrýsting á örfáum hundraðshlutum úr sekúndu', 'Það er tengt hægum C-þráðum', 'Það hefur enga jónaganga í himnunni', 'Það liggur utan á hornlagi yfirhúðar'],
    x: 'Vökvinn í lagskipta hylkinu flytur skyndilega aflögun beint inn á miðþráðinn en dreifir sér strax svo neminn þagnar þar til næsta sveifla kemur.',
    b: 'Gu 562, 572',
  },
  {
    q: 'Hvar verður fyrsta boðspennan til í Pacini-korni þegar því er þrýst saman?',
    o: ['Við fyrsta Ranvier-hnútinn inni í hylkinu', 'Í frumubolnum í mænukylfunni', 'Á ysta lagi hylkisins', 'Í leðurhúðaræðunum'],
    x: 'Aflögunin opnar natríumgöng á ómyeluðum endanum og myndar viðtakaspennu. Staðbundinn straumur afskautar fyrsta Ranvier-hnútinn inni í korninu.',
    b: 'Gu 561',
  },
  {
    q: 'Hvaða tveir snertinemar aðlagast hægt og halda áfram að senda boð á meðan stöðugur þrýstingur eða tog varir?',
    o: ['Merkel-diskar og Ruffini-endar', 'Pacini-korn og Meissner-korn', 'Pacini-korn og hársekkjanemar', 'Meissner-korn og hársekkjanemar'],
    x: 'Merkel-diskar nema samfellda snertingu og áferð en Ruffini-endar nema langvarandi þrýsting, tog og liðstöðu.',
    b: 'Gu 572',
  },
  {
    q: 'Hvaða skynfæri skynjar kulda hratt og yfir hvaða taugaþræði berast þau boð aðallega?',
    o: ['Kuldanemar sem senda eftir Aδ-þráðum á um 20 m/s', 'Meissner-korn sem senda eftir Aβ-þráðum', 'Hitanemar sem senda eftir Aα-þráðum', 'Pacini-korn sem senda eftir C-þráðum'],
    x: 'Kuldanemar hafa greinda Aδ-þræði (~20 m/s) og eru þrisvar til tífalt fleiri en hitanemar, sem senda hægar eftir C-þráðum (0,4–2 m/s).',
    b: 'Gu 592',
  },
  {
    q: 'Við hvaða húðhita byrja flestir að finna sársauka af hita, um leið og vefurinn fer að skemmast?',
    o: ['Yfir 45 °C', 'Við 37 °C', 'Við 30 °C', 'Ekki fyrr en við 65 °C'],
    x: 'Yfir um 45 °C kviknar á hitaverkjanemum og þá byrja vefir einnig að skemmast ef hitinn varir. Um leið geta kuldanemar skotið á ný.',
    b: 'Gu 584, 592',
  },
  {
    q: 'Hvers vegna kemur skyndilegur sársauki oft í tveimur bylgjum, fyrst hvassur stingur og síðan seiðandi verkur?',
    o: ['Aδ-þræðir bera hvassan verk hratt (6–30 m/s) en C-þræðir bera sljóan verk hægt (0,5–2 m/s)', 'Fyrri bylgjan fer um blóðið en sú seinni um taugarnar', 'Sársaukanemar aðlagast alveg á sekúndu og vakna svo aftur', 'Fyrri bylgjan kemur úr heilanum en sú seinni úr húðinni'],
    x: 'Hvassur sársauki berst á um 0,1 sekúndu með Aδ-þráðum en brennandi eða seiðandi verkur kemur sekúndu síðar með ómyeluðum C-þráðum.',
    b: 'Gu 583, 584',
  },
  {
    q: 'Hvers vegna dregur nudd á húðinni nálægt aumum stað oft úr verknum?',
    o: ['Stórir Aβ-snertiþræðir hemja verkjaboðin í afturhorni mænunnar', 'Nudd eyðir öllum lausum taugaendum í húðinni', 'Nudd stöðvar blóðflæði til taugarinnar', 'Aβ-þræðir breytast í verkjaþræði'],
    x: 'Boð frá snertinemum eftir stórum Aβ-þráðum draga úr sendingu verkjaboða frá sama svæði með staðbundinni hömlun í mænunni.',
    b: 'Gu 587, 588',
  },
  {
    q: 'Hvaða tveir boðefnaflokkar leika lykilhlutverk í innra verkjastillingarkerfi heilans frá periaqueductal gray niður í mænu?',
    o: ['Enkefalín og serótónín', 'Asetýlkólín og histamín', 'Insúlín og adrenalín', 'Melatónín og bradýkínín'],
    x: 'Taugar úr periaqueductal gray losa enkefalín í raphe magnus, þaðan fer serótónín niður í afturhornið og vekur enkefalínfrumur sem hemja verkjaboðin.',
    b: 'Gu 587',
  },
  {
    q: 'Hvers vegna finnst hjartaverkur oft í vinstri öxl og handlegg (útleiddur verkur)?',
    o: ['Verkjaþræðir úr hjartanu enda á sömu boðfrumum í mænunni og verkjaþræðir úr húðinni þar', 'Hjartað liggur rétt undir húðinni í vinstri handlegg', 'Blóðþrýstingurinn í handleggnum stíflar húðnemana', 'Hjartað hefur enga taugaþræði sjálft'],
    x: 'Í mænunni (C3–T5) tengjast innýflaverkjaþræðir frá hjarta við sömu boðfrumur og húðþræðir, svo heilinn túlkar boðin sem verk frá húðinni.',
    b: 'Gu 588, 589',
  },
  {
    q: 'Hver er helsti munurinn á hlutverki vöðvaspólu og Golgi-nema í stöðuskyni?',
    o: ['Vöðvaspólan nemur lengd vöðvans og lengdarbreytingu, en Golgi-neminn nemur spennu í sininni', 'Golgi-neminn nemur hita en vöðvaspólan nemur sársauka', 'Vöðvaspólan liggur í húðinni en Golgi-neminn í heilaberki', 'Báðir nema bara titring yfir 200 sveiflum á sekúndu'],
    x: 'Vöðvaspólur liggja í miðjum vöðvanum og mæla lengd (Ia og II þræðir), en Golgi-nemar liggja í sininni og mæla tog (Ib þræðir).',
    b: 'Gu 657, 661',
  },
  {
    q: 'Hvar fara boð um fína snertingu, titring og stöðuskyn yfir á gagnstæða hlið miðtaugakerfisins?',
    o: ['Í mænukylfunni (posterior column–medial lemniscal brautin)', 'Strax í mænunni þar sem þau koma inn', 'Í húðinni áður en þau ná mænunni', 'Þau fara aldrei yfir miðlínuna'],
    x: 'Posterior column fer óslitin upp sömu megin að kjörnum í mænukylfunni þar sem þræðirnir víxlast. Sársauki og hiti víxlast hins vegar strax í mænunni.',
    b: 'Gu 573, 574',
  },
  {
    q: 'Hver er eðlileg lágmarksfjarlægð í tveggja punkta prófi á fingurgómi samanborið við bakið?',
    o: ['1 til 2 mm á fingurgómi en 30 til 70 mm á baki', '30 til 70 mm á fingurgómi en 1 til 2 mm á baki', '10 mm alls staðar á líkamanum', '0,01 mm bæði á fingri og baki'],
    x: 'Þéttleiki sérhæfðra snertinema og stærð svæðisins í skynberkinum er margfalt meiri í fingurgómum en á bakinu. Hliðarhömlun skerpir mörkin enn frekar.',
    b: 'Gu 576, 578',
  },
]
