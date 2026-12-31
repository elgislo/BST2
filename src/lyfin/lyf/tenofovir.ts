import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const TEN = '#35d07a', FTC = '#4aa8ff', RNA = '#e8485a', DNA = '#ff8a3c'
const IPERGAY = '400 karlar og trans konur án HIV sem tóku lyfin í kringum kynlíf, í um 9 mánuði að miðgildi.'

export const tenofovir: Lyfjagogn = {
  id: 'tenofovir', n: 'Tenófóvír og emtrícítabín', efni: 'Tenófóvír og emtrícítabín', serheiti: ['Truvada'], flokkur: 'syking', lina: 'HIV, meðferð og forvörn', litur: TEN, heiti: 'Lyfin',
  systur: [['Abakavír', 'Lamivúdín', 'Sídóvúdín', 'Entekavír'], 'RD 684'],
  ferd: [
    munnur('Tvö lyf í einni töflu', 'Bæði lyfin stöðva sama ensím í HIV. Þau eru notuð með fleiri lyfjum við HIV og ein og sér til að koma í veg fyrir smit.', ['tfvprep']),
    { id: 'tharmar', n: 'Þarmar', h: 'Tenófóvír þarf hjálp inn', x: 'Tenófóvír kemst illa inn og er því gefið sem forlyf sem klofnar fljótt. Um 25% þess ná í blóðið en 93% af emtrícítabíni.', b: 'GG 1630, 1637', vegur: 'tharmar', fra: 'forlyf', til: 'virkt', hlut: 0.9, lif: SMA },
    { ...hjarta(' Hjálpar-T-frumur taka lyfin upp úr blóðinu.'), b: '367; GG 1632' },
    { id: 'nyru', n: 'Út aftur', h: 'Fara að mestu óbreytt með þvagi', x: 'Nýrun bæði sía lyfin og dæla þeim út. Magnið í blóði helmingast á 10 til 17 tímum. Inni í frumunum endist virka formið oft lengur.', b: 'GG 1630, 1637, 1638', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Virkjunin', g: 'vefur', sena: 'Virkjun', horn: { fra: [0.8, 0.8, 14], a: [0.4, 0, 0] }, rofi: ['Tenófóvír', 'Emtrícítabín'], h: 'Þrjú fosföt vantar', x: 'Emtrícítabín líkist stafnum C. Ensím frumunnar festa á það þrjú fosföt, eitt í einu. Fyrst þá getur veiran notað það.', b: 'GG 1631, 1638', an: ['Tvö fosföt vantar', 'Tenófóvír líkist stafnum A. Það er með eitt fosfat frá byrjun og ensím frumunnar bæta tveimur við.', 'GG 1631, 1637'], lykill: [['#ffb02a', 'Fosfat'], ['#7a5ac0', 'Ensím frumunnar'], [TEN, 'Tenófóvír'], [FTC, 'Emtrícítabín']], smatt: [['Raunveruleg lögun beggja lyfja. Ensímin eru einfölduð.', ['tfvrt', 'ftcrt']]] },
    { t: 'Víxlritinn', g: 'vefur', sena: 'Vixlriti', horn: { fra: [0.8, 0.8, 14], a: [0.4, 0, 0] }, h: 'Lyfið sest á endann', x: 'Víxlritinn þekkir lyfið ekki frá réttu kirni og setur það á endann. Næsta kirni getur ekki fest sig þar.', b: 'GG 1632, 1637', r: ['tfvrt'], an: ['Ensímið sem skrifar', 'Víxlriti er ensím veirunnar. Hann les RNA hennar og smíðar DNA eftir því, eitt kirni í einu.', 'RD 679; 424', ['tfvrt']], lykill: [[RNA, 'Strengurinn sem er lesinn'], [DNA, 'Nýi strengurinn'], [TEN, 'Tenófóvír', { medLyfi: true }]], smatt: [['Raunveruleg bygging víxlrita úr HIV-1, skorin að framan. Hér les hann DNA, sem hann gerir líka.', ['tfvrt']]] },
    { t: 'Strengurinn', g: 'vefur', sena: 'Kedjan', horn: { fra: [0.8, 0.8, 14], a: [0.4, 0, 0] }, ked: 'strengur', h: 'Hlekkur án festingar', x: 'Lyfin fara í strenginn í stað A og C. Á þau vantar festinguna sem næsta kirni þarf. Strengurinn endar þar.', b: 'GG 1632, 1637', r: ['tfvrt', 'ftcrt'], an: ['DNA lengist um einn staf í einu', 'Hvert kirni parast við staf í RNA veirunnar. Á enda þess er OH-hópur og þar festist næsta kirni.', 'Al 204; GG 1632'], lykill: [[RNA, 'RNA veirunnar'], [DNA, 'Nýtt DNA'], ['#f4f0e0', 'Festing (OH-hópur)'], [TEN, 'Tenófóvír', { medLyfi: true }], [FTC, 'Emtrícítabín', { medLyfi: true }]], smatt: 'Einfölduð teikning. Myndin sýnir lyfin til skiptis.' },
    { t: 'Fruman', g: 'vefur', sena: 'Hringras', horn: { fra: [1.2, 1, 14.5], a: [0.45, -0.25, 0] }, ked: 'hring', h: 'Veiran kemst inn en ekki lengra', x: 'DNA veirunnar verður aldrei fullbúið og ekkert fer í kjarnann. Fruman fer ekki að búa til veirur.', b: 'GG 1632', an: ['Veiran sest að í frumunni', 'RNA veirunnar er afritað í DNA. Það festist í DNA frumunnar og hún fer að búa til nýjar veirur.', '424'], lykill: [[RNA, 'RNA veirunnar'], [DNA, 'DNA veirunnar'], ['#5aa8ff', 'DNA frumunnar'], ['#c8f04a', 'Lyfin', { medLyfi: true }]], smatt: 'Stærðir og fjöldi eru einfaldaðir. Veiran er í raun margfalt minni en fruman.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    strengur: [['Kirni parast við staf í RNA.', 'Víxlritinn festir það á strenginn.', 'OH-hópurinn tekur við næsta kirni.', 'DNA veirunnar verður fullbúið.'], ['Lyfið parast eins og rétt kirni.', 'Víxlritinn festir það á strenginn.', 'Enginn OH-hópur er til staðar.', 'Strengurinn stöðvast.']],
    hring: [['Veiran fer inn í T-frumu.', 'RNA er afritað í DNA.', 'DNA festist í litningi.', 'Nýjar veirur verða til.'], ['Veiran fer inn í T-frumu.', 'Lyfin stöðva afritunina.', 'Ekkert DNA berst í kjarnann.', 'Engar nýjar veirur koma úr frumunni.']],
  },
  ahrif: [
    { id: 'eitlar', n: 'Ónæmiskerfið', p: [0.55, 5, 0.5], hl: 90, sv: 'blettur', blettur: 0.4, d: 8, m: 'T-frumum fjölgar', an: { h: 'Veiran eyðir hjálpar-T-frumum', x: 'Þegar færri en 200 eru eftir í hverjum míkrólítra af blóði kallast það alnæmi.', b: '424' }, med: { h: 'Veiran mælist varla lengur', x: 'Eftir 48 vikur var veiran ómælanleg hjá 80 af 100 sem fengu lyfin með efavírenzi. T-frumum fjölgaði um 190 í míkrólítra.', r: ['tfvefv'] } },
    { id: 'forvorn', n: 'Forvörn gegn smiti', p: [0, -0.2, 0.8], hl: 90, sv: 'blettur', blettur: 0.4, d: 9, m: 'Færri smitast', an: { h: 'Smitið byrjar í fáum frumum', x: 'HIV smitast við kynlíf, með blóði og frá móður til barns.', b: '424' }, med: { h: 'Lyfið bíður í frumunum', x: 'Í 11 rannsóknum á um 18.000 manns smituðust um helmingi færri en á lyfleysu eða engu lyfi. Vörnin var meiri hjá þeim sem tóku lyfin reglulega.', r: ['tfvprep'] } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.9, 0.6], hl: -90, lif: ['lifur'], m: 'Hemur lifrarbólgu B', an: { h: 'Lifrarbólguveira B notar líka víxlrita', x: 'Hún er önnur veira en HIV en ensímin eru skyld.', b: 'RD 684; GG 1637' }, med: { h: 'Tenófóvír nær líka til hennar', x: 'Í einum hópi fólks með langvinna lifrarbólgu B var mjög lítið eftir af veirunni hjá 93% eftir 48 vikur.', b: 'GG 1619' } },
    { id: 'bein', n: 'Bein', p: [-0.72, 0.35, 0.25], hl: -80, sv: 'blettur', d: 10, m: 'Beinþéttni minnkar aðeins', med: { h: 'Lítil breyting í byrjun', x: 'Beinþéttni í hrygg minnkaði um 0,9% umfram lyfleysu á 24 vikum. Eftir það breyttist hún lítið.', r: ['tfvbein'] } },
    { id: 'nyru', n: 'Nýru', p: [-0.6, 1.95, 0.5], hl: -90, lif: ['nyru'], d: 9, m: 'Sía aðeins minna', med: { h: 'Lyfið safnast í nýrnapíplur', x: 'Í 17 rannsóknum minnkaði hreinsun nýrna lítillega. Nýrra forlyf, tenófóvír alafenamíð, skilar minna af lyfinu í blóðið og hafði minni áhrif á nýru og bein.', r: ['tfvnyru', 'tfvtaf'] } },
    { id: 'onaemi', n: 'Ónæm veira', p: [0.6, 1.1, 0.9], hl: 100, sv: 'aedar', d: 9, m: 'Ein breyting getur dugað', an: { h: 'Víxlritinn gerir villur', x: 'Þess vegna breytist HIV hratt. Sumar breytingar hjálpa veirunni framhjá lyfjum.', b: 'RD 684' }, med: { h: 'Þrengra verður um lyfið', x: 'Breytingin M184V skiptir um eina amínósýru í víxlritanum. Emtrícítabín binst þá meira en 200 sinnum verr. Þess vegna eru fleiri lyf notuð saman.', b: 'GG 1638', r: ['ftcrt'] } },
  ],
  auka: [
    { id: 'melting', n: 'Ógleði, niðurgangur og kviðverkir', p: KVID, ley: 5, lyf: 14, hopur: IPERGAY, rh: ['tfvipergay'], h: 'Algengast fyrst', x: 'Talan á við einkenni í meltingarvegi sem talin voru vegna lyfjanna. Vindgangur er líka þekktur.', b: 'GG 1637', r: ['tfvipergay'] },
    { id: 'nyrnagildi', n: 'Breytt nýrnagildi', p: [-0.6, 1.95, 0.5], ley: 10, lyf: 18, hopur: IPERGAY, rh: ['tfvipergay'], h: 'Oftast væg hækkun á kreatíníni', x: 'Kreatínín er úrgangsefni sem nýrun losa. Þegar það hækkar í blóði geta nýrun verið að sía minna.', b: '503', r: ['tfvipergay'] },
    { id: 'beinthettni', n: 'Beinþéttni', kort: 'bein', tala: '0,9% minni í hrygg', hopur: '498 manns án HIV. Munur á lyfjunum og lyfleysu eftir 24 vikur.', rh: ['tfvbein'] },
    { id: 'nyrnabilun', n: 'Nýrnabilun', p: [-0.6, 1.95, 0.5], alv: true, tala: '7 fleiri af 1.000', hopur: 'Fólk með HIV í 17 rannsóknum, borið saman við fólk á HIV-meðferð án tenófóvírs.', rh: ['tfvnyru'], h: 'Sjaldgæf en alvarleg', x: 'Frumurnar í nýrnapíplunum geta skemmst svo sykur og sölt leka út í þvagið. Hættan er meiri ef nýrun starfa illa fyrir.', b: 'GG 1637', r: ['tfvnyru'] },
    { id: 'hbv', n: 'Lifrarbólga B blossar upp', p: [-0.6, 2.9, 0.6], alv: true, tala: 'Þegar lyfjunum er hætt', h: 'Veiran losnar úr haldi', x: 'Bæði lyfin halda lifrarbólgu B niðri. Hjá fólki sem er líka með hana getur lifrin bólgnað mikið þegar þeim er hætt.', b: 'GG 1637, 1638' },
    { id: 'hofud', n: 'Höfuðverkur og húðlitur', p: HOFUD, h: 'Húð getur dökknað', x: 'Emtrícítabín getur dekkt húð eftir langa notkun, helst þar sem sól skín. Höfuðverkur er þekktur af lyfjum í þessum flokki.', b: 'GG 1638; RD 684' },
  ],
  spurn: [
    { q: 'Hvernig stöðva tenófóvír og emtrícítabín DNA-smíðina?', o: ['Þau fara í strenginn en næsta kirni festist ekki við þau', 'Þau leysa upp RNA veirunnar', 'Þau loka viðtakanum á T-frumunni', 'Þau líma víxlritann við kjarnann'], x: 'Á þau vantar OH-hópinn sem tengir næsta kirni.', b: 'GG 1632' },
    { q: 'Hvaða skref í hringrás HIV stöðvast?', o: ['RNA er afritað í DNA', 'DNA er límt í litning', 'Veiran festir sig við frumuna', 'Prótein veirunnar eru klippt til'], x: 'Víxlritinn sér um það skref.', b: '424; RD 684' },
    { q: 'Af hverju þarf tenófóvír aðeins tvö fosföt í frumunni?', o: ['Það er með eitt frá byrjun', 'Það virkar án fosfats', 'Veiran gefur því tvö', 'Lifrin bætir hinum við'], x: 'Emtrícítabín byrjar án fosfats og þarf þrjú.', b: 'GG 1631' },
    { q: 'Af hverju getur verið hættulegt að hætta á lyfjunum með lifrarbólgu B?', o: ['Lifrarbólgan getur blossað upp', 'Lyfin safnast í lifur', 'HIV breytist í lifrarbólgu', 'Nýrun hætta að sía'], x: 'Lyfin héldu báðum veirunum niðri.', b: 'GG 1637' },
  ],
}
