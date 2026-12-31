import { KVID, LAERI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ff7ab8', TA: [number, number, number] = [1.05, -8.9, 1.1]

export const kolkisin: Lyfjagogn = {
  id: 'kolkisin', n: 'Kolkisín', efni: 'Kolkisín', flokkur: 'gigt', lina: 'Þvagsýrugigt og bólga í gollurshúsi', litur: LYF,
  ferd: [
    { ...munnur('Taflan er gleypt', 'Efnið kemur úr haustlilju, eitraðri plöntu sem var notuð við liðverkjum fyrir meira en þúsund árum.'), b: 'Go 501' },
    { id: 'tharmar', n: 'Þarmar', h: 'Tæpur helmingur kemst inn', x: 'Um 44% komast í blóðið en það er misjafnt milli manna. Dæla í þarmaveggnum, P-glýkóprótein, skilar hluta af lyfinu aftur út.', b: 'Go 502', r: ['koltaka', 'kolsam'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(),
    { id: 'frumur', n: 'Hvítu blóðkornin', h: 'Lyfið safnast í hvít blóðkorn', x: 'Það binst túbúlíni inni í frumunum og situr þar fast. Eftir einn skammt í æð fannst það enn í hvítum blóðkornum 9 dögum síðar.', b: 'GG 995; Go 502', vegur: 'frumur', merki: 'Hvít blóðkorn', fra: 'virkt', til: 'virkt', lif: ['beinmergur', 'milta'] },
    { id: 'gall', n: 'Lifur og gall', h: 'Hringferð um þarmana', x: 'Lifrin brýtur hluta niður með ensíminu CYP3A4 og skilar lyfi út með galli. Þarmarnir taka sumt af því upp aftur.', b: 'GG 995; Go 502', vegur: 'gall', fra: 'virkt', til: 'ovirkt', lif: ['lifur', 'gallbladra', ...SMA] },
    { id: 'nyru', n: 'Út aftur', h: 'Hluti fer um nýrun', x: 'Um 10 til 20% fara óbreytt út með þvagi. Lyfið safnast upp ef nýrun starfa illa.', b: 'GG 995; Go 502', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Túbúlínið', g: 'vefur', sena: 'Kubbur', horn: { fra: [1.6, 1.2, 14], a: [0.5, 0, 0] }, h: 'Lyfið sest á mótin', x: 'Kolkisín fer inn á milli alfa og beta. Kubburinn helst þá boginn og sá næsti situr illa á honum.', b: 'Go 502', r: ['kolbygg', 'kolverk'], an: ['Kubbar sem raðast saman', 'Túbúlín er tvö prótein sem hanga saman, alfa og beta. Kubbarnir raðast enda við enda í langa þræði.', 'Al 572'], lykill: [['#3f8f86', 'Alfa-túbúlín'], ['#86b98c', 'Beta-túbúlín'], [LYF, 'Kolkisín', { medLyfi: true }]], smatt: [['Raunveruleg bygging túbúlíns með kolkisíni, skorin í tvennt.', ['kolbygg']]] },
    { t: 'Örpíplan', g: 'vefur', sena: 'Pipan', horn: { fra: [1.2, 1.4, 14], a: [0.5, 0, 0] }, h: 'Endinn lokast', x: 'Fáeinir kubbar með lyfi á endanum duga til að stöðva vöxtinn. Ef mikið er af lyfinu brotna píplurnar niður.', b: 'Al 575; Go 502', r: ['kolendi'], an: ['Vex og hrynur á víxl', 'Örpípla er hol pípa úr 13 þráðum. Hún er hluti af grind frumunnar og burðarleið fyrir bólur. Kubbar bætast á endann og detta af honum aftur.', 'Al 572, 573'], lykill: [['#3f8f86', 'Alfa-túbúlín'], ['#86b98c', 'Beta-túbúlín'], [LYF, 'Kolkisín', { medLyfi: true }]], smatt: [['Píplan er byggð úr raunverulegum kubbum. Hraðinn er ýktur.', ['kolpipa']]] },
    { t: 'Liðurinn', g: 'vefur', sena: 'Aedin', horn: { fra: [0.6, 0.8, 14], a: [0.4, 0, 0] }, ked: 'lidur', h: 'Færri komast í liðinn', x: 'Án örpípla rata daufkyrningar illa og eiga erfiðara með að troða sér í gegn. Æðaveggurinn grípur líka síður í þá.', b: 'RD 358', r: ['kolsel', 'kolstif'], an: ['Kast í liðnum', 'Stórfruma gleypir þvagsýrukristal og losar interleukin-1β. Æðaveggurinn setur þá upp selektín og daufkyrningar streyma í liðinn.', 'Ja 116', ['alnalp', 'kolverk']], lykill: [['#8a68d0', 'Daufkyrningar'], ['#d8bc78', 'Þvagsýrukristallar'], ['#ff7a4a', 'Interleukin-1β'], ['#7ee0a0', 'Selektín'], ['#7fe0cc', 'Örpíplur']], smatt: 'Kristallarnir hverfa ekki. Lyfið dempar bólguna en lækkar ekki þvagsýru.' },
    { t: 'Dagurinn', g: 'timi', h: 'Fyrsti dagurinn í kasti', hluti: 'Blodmagn', timi: { eining: 'klukka', max: 15.5, bil: [
      { fra: 0, x: 'Taflan er tekin klukkan 8. Lyfið fer að sjást í blóðinu eftir um stundarfjórðung.', r: ['koltaka'], lysa: [{ id: 'skeifugorn', texti: 'Lyfið kemst inn', hlid: 120 }] },
      { fra: 1, x: 'Mest er í blóðinu eftir um klukkustund. Svo fellur styrkurinn hratt því lyfið fer inn í vefina.', r: ['koltaka'], lysa: [{ id: 'beinmergur', texti: 'Sest í hvít blóðkorn', hlid: 120 }] },
      { fra: 4, x: 'Lítið er eftir í blóðinu en lyfið situr enn í frumunum. Afgangurinn helmingast á um 30 tímum.', b: 'GG 995', r: ['koltaka'], lysa: [{ id: 'lifur', texti: 'Út með galli', hlid: -120 }] },
      { fra: 11, x: 'Verkur og bólga minnka oft innan 12 tíma hjá þeim sem svara lyfinu. Í rannsókn hafði verkurinn minnkað um helming eftir sólarhring hjá 38 af 100 á lyfinu og 16 af 100 á lyfleysu.', b: 'GG 995', r: ['kolagree'], lysa: [{ id: 'beinmergur', texti: 'Færri daufkyrningar í liðinn', hlid: 120 }] },
    ] }, smatt: [['Lögun ferilsins er einfölduð.', ['koltaka']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    lidur: [['Stórfruma gleypir kristal og sendir boð.', 'Selektín birtist á æðaveggnum.', 'Daufkyrningar rúlla, festast og smeygja sér út.', 'Þeir gleypa kristalla og bólgan magnast.'], ['Lyfið leysir upp örpíplur í daufkyrningum.', 'Færri festast við æðavegginn.', 'Færri komast í liðinn.', 'Bólgan dvínar.']],
  },
  ahrif: [
    { id: 'tain', n: 'Liðir', p: TA, hl: 70, m: 'Minni verkur í kasti', an: { h: 'Kast í stóru tá', x: 'Kristallar úr þvagsýru kveikja bólguna. Liðurinn verður heitur, rauður og sár.', r: ['algigtb', 'alnalp'] }, med: { h: 'Verkurinn minnkar fyrr', x: 'Verkurinn hafði minnkað um helming eftir sólarhring hjá 38 af 100 á lágum skammti og 16 af 100 á lyfleysu.', r: ['kolagree'] } },
    { id: 'gollur', n: 'Gollurshús', p: [0.15, 3.75, 0.7], hl: 80, lif: ['hjarta'], m: 'Bólgan kemur síður aftur', an: { h: 'Pokinn utan um hjartað', x: 'Gollurshúsið er tvöfaldur poki. Bólga í honum veldur brjóstverk og kemur oft aftur.', b: 'Gr 181', r: ['kolicap'] }, med: { h: 'Rúmlega helmingi færri', x: 'Bólgan hélt áfram eða kom aftur hjá 17 af 100 á lyfinu og 38 af 100 á lyfleysu. Allir fengu líka bólgueyðandi lyf.', r: ['kolicap'] } },
    { id: 'aedar', n: 'Kransæðar', p: [-0.42, -1.6, 0.45], hl: -90, sv: 'aedar', d: 9, m: 'Rannsóknum ber ekki saman', an: { h: 'Bólga í æðaveggnum', x: 'Bólga á þátt í æðakölkun. Þess vegna er lyfið rannsakað eftir hjartaáfall.', r: ['kolmace'] }, med: { h: 'Líklega færri áföll, en óvíst', x: 'Þegar rannsóknir á 30.808 manns voru teknar saman voru hjartaáföll og önnur æðaáföll 17% færri. Stærsta rannsóknin eftir hjartaáfall fann engan mun.', r: ['kolmace', 'kolclear'] } },
    { id: 'fmf', n: 'Miðjarðarhafssótt', p: KVID, hl: 80, sv: 'bolga', d: 8, m: 'Færri hitaköst', an: { h: 'Arfgeng bólguköst', x: 'Galli í próteininu pýríni veldur köstum með hita og verkjum, til dæmis í kvið.', b: 'Ja 556' }, med: { h: 'Ver líka nýrun', x: 'Dagleg notkun fækkar köstum. Hún hindrar líka mýlildi, próteinútfellingar sem geta skemmt líffæri.', b: 'GG 996' } },
    { id: 'mergur', n: 'Frumuskipting', p: [-0.95, 0.6, 0.1], hl: -80, sv: 'blettur', d: 8, m: 'Stöðvast við of stóran skammt', an: { h: 'Örpíplur toga litninga í sundur', x: 'Þegar fruma skiptir sér mynda örpíplur spólu sem dregur litningana hvorn í sína átt.', b: 'Al 575' }, med: { h: 'Spólan myndast ekki', x: 'Við mikið magn stöðvast skiptingin. Beinmergur og slímhúð í þörmum finna fyrst fyrir því.', b: 'RD 358; GG 996' } },
  ],
  auka: [
    { id: 'nidur', n: 'Niðurgangur', p: KVID, ley: 7, lyf: 10, hopur: '7.062 manns sem fengu lágan skammt á dag eftir hjartaáfall.', rh: ['kolclear'], h: 'Fyrsta merki um of mikið', x: 'Slímhúðin í þörmunum endurnýjast hratt og fær mikið af lyfinu, líka með gallinu. Á gamla, stóra skammtinum fengu 77 af 100 niðurgang.', b: 'GG 996', r: ['kolagree'] },
    { id: 'vodvar', n: 'Vöðvaeinkenni', p: LAERI, ley: 3, lyf: 4, hopur: 'Samantekt á 35 rannsóknum. Sumir í samanburðarhópnum fengu annað lyf.', rh: ['kolauka'], h: 'Munurinn var ekki marktækur', x: 'Verkir og eymsli í vöðvum voru álíka algeng í báðum hópum.', r: ['kolauka'] },
    { id: 'medganga', n: 'Meðganga', p: KVID, tala: 'Engin aukning fannst', hopur: 'Samantekt rannsókna, mest á konum með Miðjarðarhafssótt.', rh: ['kolmed'], h: 'Fósturgallar voru ekki algengari', x: 'Fósturlát voru heldur ekki fleiri hjá þeim sem tóku lyfið.', r: ['kolmed'] },
    { id: 'lyf', n: 'Með öðrum lyfjum', p: [-0.6, 3, 0.7], alv: true, tala: '9 af 88 létust', hopur: 'Sjúklingar sem fengu sýklalyfið klaritrómýsín á sama tíma. Þegar lyfin voru gefin hvort á eftir öðru lést 1 af 28.', rh: ['kolklar'], h: 'Útleiðin lokast', x: 'Klaritrómýsín hindrar bæði CYP3A4 og P-glýkóprótein. Þá safnast kolkisín upp. Greipaldinsafi og fleiri lyf geta gert það sama.', b: 'Go 502', r: ['kolklar', 'kolsam'] },
    { id: 'nyrnab', n: 'Vöðva- og taugaskemmd', p: LAERI, alv: true, tala: 'Tíðni óþekkt', h: 'Hættan er mest við nýrnabilun', x: 'Lyfið safnast upp og vöðvar verða máttlausir. Það gekk yfir á 3 til 4 vikum eftir að töku var hætt.', r: ['kolvod', 'kolstat'] },
    { id: 'blodkorn', n: 'Fá blóðkorn', p: [0, 3.4, 0.8], alv: true, tala: 'Um 6 af 1.000', hopur: 'Fólk á lyfinu. Í samanburðarhópnum voru það 4 af 1.000 og munurinn var ekki marktækur.', rh: ['kolauka'], h: 'Mergurinn hættir að skipta frumum', x: 'Alvarleg beinmergsbæling sést helst við stóra skammta eða þegar lyfið safnast upp.', b: 'RD 358; GG 996', r: ['kolauka'] },
    { id: 'eitrun', n: 'Ofskömmtun', p: KVID, alv: true, tala: 'Lífshættuleg', h: 'Lítið bil á milli', x: 'Stutt er á milli venjulegs skammts og eitrunar. Fyrst koma uppköst og niðurgangur en líffærin geta bilað sólarhring síðar. Við grun um ofskömmtun á að hringja í 112.', b: 'Go 501, 503' },
  ],
  spurn: [
    { q: 'Hverju binst kolkisín?', o: ['Túbúlíni', 'Xantínoxídasa', 'COX-2', 'Hemóglóbíni'], x: 'Það sest á mótin milli alfa- og beta-túbúlíns og stöðvar vöxt örpípla.', r: ['kolbygg'] },
    { q: 'Hvernig dregur kolkisín úr kasti í þvagsýrugigt?', o: ['Færri daufkyrningar komast í liðinn', 'Það leysir upp kristallana', 'Nýrun losa meiri þvagsýru', 'Minni þvagsýra myndast'], x: 'Lyfið dempar bólguna en breytir ekki þvagsýrunni.', b: 'RD 358' },
    { q: 'Af hverju getur klaritrómýsín gert kolkisín hættulegt?', o: ['Það hindrar CYP3A4 og P-glýkóprótein', 'Það eykur sýru í maga', 'Það binst líka túbúlíni', 'Það fjölgar hvítum blóðkornum'], x: 'Lyfið kemst þá verr út úr líkamanum og safnast upp.', r: ['kolklar', 'kolsam'] },
    { q: 'Hvers vegna finna þarmar og beinmergur fyrst fyrir of miklu kolkisíni?', o: ['Frumurnar þar skipta sér hratt', 'Þar eru engar örpíplur', 'Þar er súrt umhverfi', 'Þar vantar blóðflæði'], x: 'Spólan sem dregur litningana í sundur er úr örpíplum.', b: 'Al 575; GG 996' },
  ],
}
