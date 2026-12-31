import { HOFUD, KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ff8ad0', DNA = '#ffc46a', DNB = '#7fe3ff', HASIN: [number, number, number] = [0.75, -7.1, -0.15]

export const ciprofloxacin: Lyfjagogn = {
  id: 'ciprofloxacin', n: 'Cíprófloxacín', efni: 'Cíprófloxacín', serheiti: ['Cipro'], flokkur: 'syking', lina: 'Þvagfærasýkingar og sýkingar í kvið', litur: LYF,
  systur: [['Levófloxacín', 'Moxífloxacín'], 'RD 669'],
  ferd: [
    munnur('Lyfið er gleypt', 'Vélindað ýtir því niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Rúmur helmingur fer í blóðið', x: 'Kalk í mjólk og jógúrt heldur í lyfið. Þá fer um þriðjungi minna af því í blóðið.', b: 'GG 1472, 1915', r: ['cipmjolk'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Mest er af því í blóði eftir einn til þrjá tíma.'),
    { id: 'vefir', n: 'Vefir', h: 'Safnast víða', x: 'Meira verður af lyfinu í nýrum, lungum, galli og blöðruhálskirtli en í blóðinu. Átfrumur safna því líka.', b: 'GG 1472', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Fer sterkt út í þvagið', x: 'Um helmingur lyfsins fer óbreyttur með þvagi. Magnið í blóði helmingast á þremur til fimm tímum.', b: 'GG 1472, 1915', r: ['ciphvarf'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'vefur', sena: 'Gyrasi', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'gyr', h: 'Skurðurinn lokast ekki', x: 'Tvær lyfjasameindir setjast í skurðinn í DNA. Ensímið situr þá fast og getur ekki límt þræðina saman aftur.', b: 'GG 1472', r: ['cipverkun', 'cipbygg'], an: ['Ensímið klippir og límir', 'DNA bakteríunnar vinst of fast upp þegar það er lesið eða afritað. Gýrasi klippir það, hleypir öðrum hluta í gegn og límir aftur.', 'GG 1470, 1472; Al 209'], lykill: [[DNA, 'DNA sem er klippt'], [DNB, 'DNA sem fer í gegn'], ['#6f9fd8', 'Gýrasi'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunverulegt gýrasi úr berklabakteríu, skorið að framan. Endar DNA eru lengdir og hreyfingin er teiknuð. ', ['cipbygg']], ['Svipað ensím er í frumum okkar en lyfið truflar það varla.', ['cipverkun']]] },
    { t: 'Litningurinn', g: 'vefur', sena: 'Litningur', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'litn', h: 'Litningurinn brotnar', x: 'Föstu ensímin skilja eftir brot í DNA. Bakterían hættir að skipta sér, teygist í langan þráð og deyr.', b: 'GG 1472', r: ['cipverkun', 'cipthradur'], an: ['Allt DNA í einum hring', 'Bakterían afritar litninginn og skiptir sér svo í tvennt. Gýrasi heldur honum hæfilega undnum.', 'Al 179, 199; GG 1470'], lykill: [[DNA, 'Litningur'], ['#6f9fd8', 'Gýrasi'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Litningurinn er teiknaður mun styttri en hann er. ', ['cipthradur']], ['Neyðarviðgerðir bakteríunnar geta gert villur og sumar villur gera hana ónæma.', ['cipthradur']]] },
    { t: 'Sinin', g: 'vefur', sena: 'Sinin', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'sin', h: 'Lyfið getur veikt sinar', x: [['Í frumurækt bjuggu sinafrumur til minna kollagen og meira af ensímum sem klippa það. ', ['cipsinafruma']], ['Hásinin slitnar sjaldan en oftar hjá fólki á svona lyfjum en öðrum.', ['cipsin']]], an: ['Sinin endurnýjar sig', 'Sinar eru úr þéttum knippum af kollageni. Sinafrumur liggja á milli þeirra og halda þeim við.', '78'], lykill: [['#c9a36c', 'Kollagen'], ['#e08a78', 'Sinafruma'], ['#7fd65a', 'Ensím sem klippa'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Breytingin er ýkt á myndinni. Um tvö fleiri slit á hásin verða á hverja 10.000 á ári. Hættan er mest eftir sextugt og með sterum.', ['cipsin']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    gyr: [['DNA vinst of fast upp.', 'Gýrasi klippir báða þræðina.', 'Annar hluti DNA fer í gegnum skurðinn.', 'Ensímið límir þræðina saman.'], ['Gýrasi klippir DNA.', 'Tvær lyfjasameindir setjast í skurðinn.', 'Skurðurinn helst opinn.', 'Ensímið situr fast á DNA.']],
    litn: [['Litningurinn er undinn upp.', 'Hann er afritaður.', 'Bakterían skiptir sér.'], ['Gýrasi festist víða á litningnum.', 'DNA-ið brotnar þar.', 'Bakterían getur ekki skipt sér.', 'Hún teygist og deyr.']],
    sin: [['Álag slítur örlítið á þráðum.', 'Sinafrumur búa til nýtt kollagen.', 'Sinin helst sterk.'], ['Sinafrumur búa til minna kollagen.', 'Meira verður af ensímum sem klippa það.', 'Sinin þolir minna álag.']],
  },
  ahrif: [
    { id: 'thvag', n: 'Þvagfæri', p: [0.55, 2.35, 0.1], hl: 70, lif: ['nyru', 'thvagbladra'], m: 'Bakteríur deyja', an: { h: 'E. coli berst upp í nýrun', x: 'Bakterían kemur yfirleitt úr hægðum. Sýkingin getur borist úr þvagblöðru upp í nýru.', b: 'Gu 404' }, med: { h: '97 af 100 náðu sér á viku', x: 'Það var í rannsókn á konum með nýrnasýkingu. Tvær vikur á lyfinu gáfu sama árangur.', r: ['cipnyru'] } },
    { id: 'tharmar', n: 'Þarmar', p: [0, 1, 0.9], hl: -80, lif: SMA, m: 'Styttri niðurgangur', an: { h: 'Niðurgangur ferðamanna', x: 'Hann stafar oft af E. coli sem gefur frá sér eitur.', b: 'GG 1473' }, med: { h: 'Úr 81 tíma í 29', x: 'Svo lengi stóð niðurgangurinn að meðaltali á lyfleysu og á lyfinu hjá fólki sem var nýkomið til Mexíkó.', r: ['cipferd'] } },
    { id: 'kirtill', n: 'Blöðruhálskirtill', p: [0, -0.45, 0.6], hl: 80, sv: 'blettur', d: 7, m: 'Lyfið kemst inn', an: { h: 'Erfitt að ná til', x: 'Sýking í kirtlinum getur verið þrálát.', b: 'GG 1473' }, med: { h: 'Meira þar en í blóði', x: 'Lyf í þessum flokki safnast í kirtilinn og hafa reynst vel þegar bakterían er næm.', b: 'GG 1472, 1473' } },
    { id: 'hasin', n: 'Hásin', p: HASIN, hl: 80, sv: 'blettur', d: 9, m: 'Getur veikst', an: { h: 'Sterk sin úr kollageni', x: 'Hún tengir kálfavöðvana við hælbeinið.', b: 'Gr 623' }, med: { h: 'Slitnar oftar en sjaldan þó', x: 'Líkurnar á sliti á hásin þrefölduðust á meðan fólk tók lyf í flokknum. Aukningin er samt aðeins um 2 af 10.000 á ári.', r: ['cipsin'] } },
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.6, 0.85], hl: 90, lif: ['ristill'], m: 'Flóran raskast', an: { h: 'Bakteríur sem gera gagn', x: 'Þær gerja fæðuleifar og búa til vítamín.', b: '477, 478' }, med: { h: 'Tekur langan tíma að jafna sig', x: 'Vika á þremur sýklalyfjum, þar á meðal þessu, breytti flórunni mikið. Hún var að mestu komin til baka eftir 8 til 31 mánuð.', r: ['cipflora'] } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði og magaverkir', p: MAGI, tala: '3 til 17 af 100', h: 'Algengasta aukaverkunin', x: 'Hún er oftast væg. Tölurnar eiga við allan lyfjaflokkinn.', b: 'GG 1473', r: ['cipauka'] },
    { id: 'hofud', n: 'Höfuðverkur og svimi', p: HOFUD, tala: '1 til 11 af 100', h: 'Lyfið nær til heilans', x: 'Það getur hindrað viðtaka fyrir GABA. Í sjaldgæfum tilfellum koma ofskynjanir eða krampar.', b: 'GG 1473, 1474', r: ['cipauka'] },
    { id: 'sin', n: 'Slitin hásin', p: HASIN, kort: 'hasin', tala: 'Um 2 fleiri af 10.000 á ári', alv: true, h: 'Verkur í sin er viðvörun', x: 'Hættan er mest eftir sextugt og hjá þeim sem taka líka steratöflur.', b: 'GG 1474', r: ['cipsin'] },
    { id: 'taugar', n: 'Taugaskemmdir', p: [2.1, 0.2, 0.5], tala: 'Um 2 fleiri af 10.000 á ári', alv: true, h: 'Dofi og sviði í höndum og fótum', x: 'Hættan eykst með hverjum degi á lyfinu og einkennin geta varað eftir að því er hætt.', r: ['ciptaug', 'ciporyggi'] },
    { id: 'cdiff', n: 'Sýking í ristli', p: KVID, kort: 'ristill', tala: 'Tíðni ekki þekkt', alv: true, h: 'C. difficile fær pláss', x: 'Bakterían fjölgar sér þegar aðrar hverfa. Hún veldur slæmum niðurgangi.', b: 'GG 1473', r: ['cipcdiff'] },
    { id: 'aeda', n: 'Rof í ósæð', p: HJ, tala: 'Óvíst hvort lyfið á sök', alv: true, h: 'Rannsóknum ber ekki saman', x: 'Samantekt á 11 rannsóknum sýndi um 20% meiri líkur. Stór bresk rannsókn fann engan mun miðað við önnur sýklalyf.', r: ['cipaed', 'cipaednei'] },
  ],
  spurn: [
    { q: 'Hvað gerir cíprófloxacín?', o: ['Heldur skurðinum í DNA opnum', 'Leysir upp frumuvegginn', 'Stíflar netkornið', 'Lokar þvagrásinni'], x: 'Það sest í skurðinn sem gýrasi býr til.', b: 'GG 1472', r: ['cipverkun'] },
    { q: 'Hvers vegna þarf baktería gýrasa?', o: ['Til að vinda ofan af spennu í DNA', 'Til að melta sykur', 'Til að synda', 'Til að festa sig við frumur'], x: 'DNA vinst of fast upp þegar þræðirnir eru teknir í sundur.', b: 'GG 1470; Al 209' },
    { q: 'Hvers vegna hentar lyfið við þvagfærasýkingum?', o: ['Mikið af því fer óbreytt út í þvagið', 'Það eykur þvagmyndun', 'Það deyfir þvagblöðruna', 'Það sýrir þvagið'], x: 'Um helmingur skilst út óbreyttur með nýrunum.', b: 'GG 1472', r: ['ciphvarf'] },
    { q: 'Hvaða vefur getur veikst af lyfinu?', o: ['Sinar', 'Tennur', 'Hár', 'Glerungur'], x: 'Hásinin er í mestri hættu, einkum eftir sextugt og með sterum.', b: 'GG 1474', r: ['cipsin'] },
  ],
}
