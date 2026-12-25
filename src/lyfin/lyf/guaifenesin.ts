import { HOFUD, KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffb14a', THRAD = '#f2f0a0'
const OPIN = 'Fólk með kvef og slím sem tók forðatöflur í 7 daga. Enginn fékk lyfleysu til samanburðar.'

export const guaifenesin: Lyfjagogn = {
  id: 'guaifenesin', n: 'Guaifenesín', efni: 'Guaifenesín', flokkur: 'ondun', lina: 'Slím í öndunarvegi', litur: LYF,
  form: { ovirkt: 'Niðurbrotsefni' },
  ferd: [
    munnur('Tafla eða mixtúra', 'Lyfið er líka í mörgum blönduðum kveflyfjum.', ['guayfir']),
    { id: 'magi', n: 'Magi', h: 'Kannski byrja áhrifin hér', x: 'Ein tilgáta er að lyfið erti magann og að taug beri boð þaðan til lungnanna.', r: ['guayfir'], vegur: 'magi', fra: 'tafla', til: 'virkt', lif: ['magi'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer vel inn í blóðið', x: 'Mest er af lyfinu í blóði tæpum tveimur tímum eftir venjulega töflu. Hjá börnum gerist það á um hálftíma.', r: ['guayfir'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(),
    { id: 'lungu', n: 'Lungu', h: 'Slímið í berkjunum', x: 'Slím klæðir öndunarveginn og grípur ryk og sýkla. Bifhár ýta því upp í kok.', b: 'Gu 473', vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'lifur', n: 'Lifur', h: 'Brotnar hratt niður', x: 'Helmingur er farinn úr blóðinu á innan við klukkustund. Niðurbrotsefnin eru óvirk.', r: ['guayfir'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Um 40% af skammtinum koma út sem eitt niðurbrotsefni á fyrstu þremur tímunum.', r: ['guayfir'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Slímið', g: 'vefur', sena: 'Slimid', horn: { fra: [1, 1.4, 14], a: [0.45, 0, 0] }, ked: 'slim', h: 'Þynnra slím í frumurækt', x: 'Frumur úr öndunarvegi losuðu minna slímprótein með lyfinu. Slímið varð þynnra og bifhárin fluttu það hraðar.', r: ['guafrum', 'guamuc'], an: ['Slím á færibandi', 'Bikarfrumur mynda slím. Bifhárin slá 10 til 20 sinnum á sekúndu og ýta því upp í kok.', 'Gu 473'], lykill: [[THRAD, 'Slímprótein'], ['#c9c06a', 'Bikarfruma'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Myndin sýnir það sem sást í ræktuðum frumum. Hraðinn og þykktin eru ekki í réttum hlutföllum.' },
    { t: 'Viðbragðið', g: 'vefur', sena: 'Vidbragdid', horn: { fra: [3.2, 0.9, 11.5], a: [0.2, 0, 0] }, ked: 'vidbragd', h: 'Boð úr maga til lungna', x: 'Þetta er tilgáta. Hjá rottum jókst vökvi í öndunarvegi þegar lyfið fór í magann en ekki þegar það fór beint í æð.', r: ['guayfir'], an: ['Taug sem tengir líffærin', 'Flökkutaugin liggur frá mænukylfu til bæði lungna og maga.', 'Gu 730'], lykill: [[LYF, 'Lyfið', { medLyfi: true }], ['#ffe27a', 'Boð upp', { medLyfi: true }], ['#6fe0ff', 'Boð niður', { medLyfi: true }]], smatt: 'Líffærin eru í réttum hlutföllum. Taugarnar eru teiknaðar einfaldar.' },
    { t: 'Prófið', g: 'vefur', sena: 'Hreinsun', horn: { fra: [1.2, 0.5, 11.5], a: [0.35, 0, 0] }, rofi: ['Lyfleysa', 'Guaifenesín'], h: 'Enginn munur mældist', x: 'Á klukkustund hreinsuðust 11,1% agnanna úr lungunum. Munurinn frá lyfleysu var ekki marktækur og slímið var svipað í báðum hópum.', r: ['gualungu'], an: ['Hve hratt hreinsast lungun?', '38 manns með kvef önduðu að sér örsmáum geislamerktum ögnum. Á lyfleysu hreinsuðust 11,8% þeirra á klukkustund.', undefined, ['gualungu']], lykill: [['#8affc0', 'Agnir sem hreinsast'], ['#ffd24a', 'Agnir sem sitja eftir']], smatt: 'Fólkið fékk einn skammt af forðatöflum. Agnirnar eru 100 á myndinni og miklu stærri en í raun.' },
    { t: 'Dagurinn', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Forðatafla endist lengur', hluti: 'Dagur', timi: { eining: 'klukka', max: 15.5, bil: [
      { fra: 0, x: 'Taflan er tekin klukkan 8. Lyfið nær hámarki tæpum tveimur tímum síðar.', r: ['guayfir'], lysa: [{ id: 'hjarta', texti: 'Berst í blóðið', hlid: 90 }] },
      { fra: 3, x: 'Lifrin brýtur lyfið hratt niður. Úr forðatöflu seytlar meira jafnóðum.', r: ['guayfir'], lysa: [{ id: 'lifur', texti: 'Brýtur lyfið niður', hlid: -80 }] },
      { fra: 8, x: 'Lyf úr venjulegri töflu mælist ekki lengur í blóðinu. Forðataflan endist í 12 tíma.', r: ['guayfir'], lysa: [{ id: 'nyru', texti: 'Út með þvagi', hlid: 90 }] },
      { fra: 12, x: 'Önnur forðatafla er tekin klukkan 20.', r: ['guayfir'], lysa: [{ id: 'hjarta', texti: 'Berst í blóðið', hlid: 90 }] },
    ] }, smatt: 'Kúrfurnar eru einfaldaðar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    slim: [['Bikarfruma losar slímprótein.', 'Þræðirnir flækjast saman og slímið verður seigt.', 'Bifhárin ýta því hægt áfram.'], ['Fruman losar minna slímprótein.', 'Slímið verður þynnra.', 'Bifhárin flytja það hraðar.']],
    vidbragd: [['Ekkert ertir magann.', 'Flökkutaugin sendir engin aukaboð.', 'Slímið helst óbreytt.'], ['Lyfið ertir magann.', 'Flökkutaugin ber boð upp í mænukylfu.', 'Boð fara niður til berkjanna.', 'Meira vatn blandast í slímið.']],
  },
  ahrif: [
    { id: 'hosti', n: 'Hósti í kvefi', p: [0.05, 5, 0.4], hl: 90, lif: ['lungu'], d: 8, m: 'Rannsóknum ber ekki saman', an: { h: 'Hóstinn hreinsar', x: 'Slím ertir berkjurnar. Þá þeytir hóstinn loftinu út og slímið fylgir með.', b: 'Gu 473' }, med: { h: 'Óvíst hvort það hjálpar', x: 'Lyfið var borið saman við lyfleysu í þremur rannsóknum á fullorðnum. Ein sýndi marktækan mun en tvær ekki.', r: ['nyqcoch'] } },
    { id: 'slim', n: 'Slím í kvefi', p: [-0.75, 3.9, 0.6], hl: -90, lif: ['lungu'], m: 'Lítill munur á líðan', an: { h: 'Meira slím', x: 'Í sýkingu getur slímið aukist og orðið seigara. Þá festist það frekar og veldur hósta.', b: 'Gu 473', r: ['guayfir'] }, med: { h: 'Heildartalan var svipuð', x: '378 manns skráðu einkenni sín í viku. Á fjórða degi komu sumar spurningar um hósta betur út með lyfinu en heildarstigin voru ekki marktækt betri.', r: ['guaprof'] } },
    { id: 'naemi', n: 'Hóstaviðbragðið', p: [0.02, 5.7, 0.5], hl: 100, d: 9, m: 'Minna næmi í kvefi', an: { h: 'Næmara í kvefi', x: 'Taugaendarnir í öndunarveginum eru viðkvæmari meðan á kvefi stendur.', r: ['guahosti'] }, med: { h: 'Þurfti meira til að hósta', x: 'Fólk andaði að sér efni sem ertir hálsinn. Lyfið dró úr næminu hjá 14 manns með kvef en ekki hjá 14 heilbrigðum.', r: ['guahosti'] } },
    { id: 'berkju', n: 'Langvinn berkjubólga', p: [0.75, 3.7, 0.6], hl: 80, lif: ['lungu'], m: 'Fáar rannsóknir', an: { h: 'Of mikið slím í langan tíma', x: 'Öndunarvegurinn myndar of mikið slím. Það tefur hreinsunina og kallar fram hósta.', r: ['guayfir'] }, med: { h: 'Lítið vitað um gagnið', x: 'Lyfið er notað til að losa um slím en fáar birtar rannsóknir sýna hvernig eða hvort það virkar.', r: ['guaberkju'] } },
  ],
  auka: [
    { id: 'magi', n: 'Magi og þarmar', p: MAGI, tala: '11 af 552', hopur: OPIN, rh: ['guaoryggi'], h: 'Oftast kviðverkir eða niðurgangur', x: 'Allar aukaverkanir í rannsókninni voru vægar.', r: ['guaoryggi'] },
    { id: 'hofud', n: 'Höfuðverkur og svimi', p: HOFUD, tala: '8 af 552', hopur: OPIN, rh: ['guaoryggi'], h: 'Fjórir fengu höfuðverk og fjórir svima', x: 'Höfuðverkur fylgir líka kvefi. Án samanburðar sést ekki hvort lyfið á sök.', r: ['guaoryggi'] },
    { id: 'steinar', n: 'Nýrnasteinar', p: [0.55, 1.9, -0.1], alv: true, tala: '7 tilfelli', hopur: 'Steinar sem voru greindir á rannsóknarstofu í Bandaríkjunum.', rh: ['guastein'], h: 'Niðurbrotsefnin kristallast', x: 'Fólkið sem vitað var um tók blöndu með efedríni. Flest þeirra höfðu tekið mjög mikið, oft til að örva sig. Steinarnir sjást ekki á venjulegri röntgenmynd.', r: ['guastein'] },
    { id: 'born', n: 'Börn', p: [0.3, 6.1, 0.7], alv: true, tala: 'Oftast óhöpp', hopur: '3.251 tilfelli hjá börnum yngri en 12 ára vegna átta algengra efna í kveflyfjum. Guaifenesín er eitt þeirra.', rh: ['guaborn'], h: 'Barnið náði sjálft í lyfið', x: 'Þannig var það í tveimur af hverjum þremur tilfellum. Enginn lést af venjulegum skammti. Ef barn hefur tekið lyf í ógáti á að hringja strax í 112.', r: ['guaborn'] },
    { id: 'medganga', n: 'Meðganga', p: KVID, tala: 'Lítið rannsakað', h: 'Engin skýr merki um hættu', x: 'Góðar rannsóknir á þunguðum konum vantar. Mjög stórir skammtar handa rottum vöktu spurningar um áhrif á fóstur.', r: ['guayfir'] },
  ],
  spurn: [
    { q: 'Hvað gerðist þegar guaifenesín var sett á frumur úr öndunarvegi?', o: ['Þær losuðu minna slímprótein', 'Bifhárin duttu af', 'Þær hættu að anda', 'Slímið varð seigara'], x: 'Slímið varð líka þynnra og fluttist hraðar.', r: ['guafrum', 'guamuc'] },
    { q: 'Hvernig hreinsa bifhárin lungun?', o: ['Þau ýta slími upp í kok', 'Þau gleypa bakteríur', 'Þau sía blóðið', 'Þau þrýsta lofti út'], x: 'Slímið er svo kyngt eða hóstað upp.', b: 'Gu 473' },
    { q: 'Hvaða taug er talin bera boðin frá maga í tilgátunni um lyfið?', o: ['Flökkutaugin', 'Sjóntaugin', 'Settaugin', 'Þindartaugin'], x: 'Hún tengir mænukylfu við bæði maga og lungu.', b: 'Gu 730', r: ['guayfir'] },
    { q: 'Hvað sýndi rannsóknin með geislamerktu ögnunum?', o: ['Lungun hreinsuðust jafn hratt og á lyfleysu', 'Lungun hreinsuðust tvöfalt hraðar', 'Hóstinn hvarf alveg', 'Slímið þornaði upp'], x: 'Í annarri rannsókn slógu bifhár í nefi tíu sjálfboðaliða heldur ekki hraðar með lyfinu.', r: ['gualungu', 'guanef'] },
  ],
}
