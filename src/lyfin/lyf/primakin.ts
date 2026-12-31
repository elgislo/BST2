import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#f2a65a'

export const primakin: Lyfjagogn = {
  id: 'primakin', n: 'Prímakín', efni: 'Prímakín', flokkur: 'syking', lina: 'Malaría sem kemur aftur', litur: LYF,
  systur: [['Tafenókín'], 'RD 703; GG 1409'],
  ferd: [
    { ...munnur('Töflur', 'Lyfið er gefið með öðru malaríulyfi sem drepur sníkjudýrin í blóðinu.'), b: '462; GG 1409' },
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt fer inn', x: 'Nær allt lyfið frásogast úr þörmunum.', b: 'GG 1409', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Mest er af lyfinu í blóði innan þriggja tíma.'), b: '367; GG 1409' },
    { id: 'lifur', n: 'Lifur', h: 'Brotnar hratt niður', x: 'Lyfið dreifist víða um vefi og brotnar hratt niður. Lítið fer óbreytt út. Aðalniðurbrotsefnið er óvirkt.', b: 'GG 1409', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Sofandi sníklar drepast', an: { h: 'Sníklar sofa í lifrinni', x: 'P. vivax og P. ovale geta legið í dvala í lifrarfrumum. Þeir vakna síðar og valda nýju kasti, jafnvel þótt blóðið hafi verið hreinsað.', b: 'GG 1386; RD 701' }, med: { h: 'Eina algenga lyfið á dvalaformin', x: 'Ólíkt flestum malaríulyfjum verkar lyfið á sníkjudýrin í lifrinni. Á þau í blóðinu verkar það ekki, svo annað lyf þarf með. Ekki er vitað nákvæmlega hvernig það drepur þau. Það gæti truflað hvatbera sníkjudýrsins.', b: 'GG 1409; RD 703' } },
    { id: 'kost', n: 'Ný köst', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Færri ný köst', an: { h: 'Köstin koma aftur', x: 'Í rannsókn á 2.336 manns í fjórum löndum komu 96 ný köst á hverja 100 manns á ári hjá þeim sem fengu lyfleysu.', r: ['primimprov'] }, med: { h: '16 til 18 köst, ekki 96', x: 'Þeir sem fengu prímakín fengu miklu sjaldnar nýtt kast. Allir höfðu eðlilegt G6PD.', r: ['primimprov'] } },
    { id: 'fluga', n: 'Húð', p: [1.8, 1.2, 0.4], hl: -70, sv: 'blettur', d: 9, m: 'Færri moskítóflugur smitast', an: { h: 'Flugan sýkist af manninum', x: 'Sum sníkjudýr í blóðinu verða að kynformum. Fluga sem sýgur blóðið ber þau áfram.', b: 'RD 698' }, med: { h: 'Kynformin drepast', x: 'Lyfið drepur kynformin, líka hjá P. falciparum. Þá berst sýkingin síður áfram.', b: 'GG 1409; RD 702' } },
  ],
  auka: [
    { id: 'blod', n: 'Rauð blóðkorn springa', p: [0, -0.45, 0.6], alv: true, tala: 'Hjá fólki með G6PD-skort', h: 'Dökkt eða blóðlitað þvag', x: 'Lyfið oxar rauð blóðkorn. Fólk með G6PD-skort ver kornin verr og þau springa. Skorturinn erfist á X-litningi og hrjáir yfir 200 milljónir manna. Því er prófað fyrir honum áður en lyfið er gefið.', b: 'GG 1410; RD 153' },
    { id: 'magi', n: 'Magaverkir', p: KVID, tala: 'Hjá sumum', h: 'Óþægindi í kvið', x: 'Vægir eða meðalslæmir kviðverkir eru algengasta aukaverkunin.', b: 'GG 1409; RD 705' },
    { id: 'methem', n: 'Methemóglóbín í blóði', p: [-0.55, 3.9, 0.8], tala: 'Sjaldnar', h: 'Blóðið flytur minna súrefni', x: 'Blóðrauðinn breytist svo hann bindur ekki súrefni og húðin getur blánað. Þetta er verra hjá fólki sem skortir ensímið sem breytir honum til baka.', b: 'GG 1409; RD 705' },
    { id: 'lyf', n: 'Önnur lyf', p: [-0.6, 2.7, 0.75], tala: 'Milliverkun', h: 'Örvar ensím í lifrinni', x: 'Lyfið eykur ensímið CYP1A2. Það getur breytt niðurbroti lyfja sem það ensím brýtur niður, svo sem warfaríns.', b: 'GG 1409' },
  ],
  spurn: [
    { q: 'Á hvaða stig malaríusníkilsins verkar prímakín einkum?', o: ['Sofandi form í lifrinni', 'Sníkla inni í rauðum blóðkornum', 'Egg í þörmum', 'Sníkla í heila'], x: 'Lyfið kemur í veg fyrir að P. vivax og P. ovale valdi nýju kasti.', b: 'GG 1409; RD 703' },
    { q: 'Hvað er prófað áður en prímakín er gefið?', o: ['Hvort fólk hafi G6PD-skort', 'Blóðsykur', 'Nýrnastarfsemi', 'Hjartarit'], x: 'Án ensímsins springa rauð blóðkorn.', b: 'GG 1410' },
    { q: 'Hvers vegna er prímakín gefið með öðru malaríulyfi?', o: ['Það verkar ekki á sníklana í blóðinu', 'Það frásogast ekki eitt og sér', 'Hitt lyfið ver nýrun', 'Hitt lyfið ver magann'], x: 'Hitt lyfið hreinsar blóðið, prímakín lifrina.', b: 'GG 1409' },
  ],
}
