import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const lisinopril: Lyfjagogn = {
  id: 'lisinopril', n: 'Lísínópríl', efni: 'Lísínópríl', serheiti: ['Zestril'], flokkur: 'hjarta', lina: 'Háþrýstingur og hjartabilun', litur: '#58d0ff',
  systur: [['Ramipríl', 'Enalapríl', 'Kaptópríl', 'Perindópríl'], 'RD 299'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Aðeins um fjórðungur kemst inn', x: 'Lyfið er vatnssækið og á erfitt með að komast gegnum þarmavegginn. Mest af skammtinum fer út með hægðum án þess að gera neitt.', r: ['lisferd'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin lætur lyfið í friði', x: 'Blóðið frá þörmunum fer fyrst til lifrar. Mörg lyf breytast þar en lísínópríl fer óbreytt í gegn.', b: '396', r: ['lisferd'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Í háræðum lungnanna er mikið af ensíminu ACE og þar hittir lyfið skotmark sitt.', ['acelunga']),
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi, óbreytt', x: 'Nýrun sjá ein um að losa líkamann við lyfið úr blóðinu. Það helmingast á um 12 tímum. Ef nýrun starfa illa safnast það upp.', r: ['lisferd'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Skærin festast', x: 'Lísínópríl sest djúpt inn í rauf ensímsins, þar sem klippingin fer fram. Angíótensín I kemst þá ekki að og helst heilt.', r: ['acebyg'], an: ['ACE klippir hormón', 'Angíótensín I er keðja úr 10 amínósýrum og gerir lítið sjálft. ACE klippir tvær þær síðustu af. Eftir verður angíótensín II, sem þrengir æðar.', '322, 377', ['acebyg']], lykill: [['#b9a7ff', 'Angíótensín I'], ['#ff5f92', 'Angíótensín II'], ['#58d0ff', 'Lísínópríl']], smatt: 'Raunveruleg bygging ACE úr mönnum með lísínópríli, skorin í tvennt.' },
    { t: 'Lungun', g: 'vefur', sena: 'Acelungu', horn: { fra: [1.4, 1.2, 14], a: [0.45, -0.25, 0] }, ked: 'acelungu', h: 'Hormónið fer óklippt í gegn', x: 'Lítið angíótensín II verður til. ACE brýtur líka niður efnið bradýkínín. Það safnast því upp og er talið valda þurrum hósta hjá sumum.', b: '322', r: ['acelunga', 'acehosti'], an: ['Klippt á leið um lungun', 'ACE situr á æðaþelinu í háræðum lungnanna og snýr út í blóðið. Angíótensín I flýtur hjá og er klippt í angíótensín II.', '322, 377', ['acelunga']], lykill: [['#b9a7ff', 'Angíótensín I'], ['#ff5f92', 'Angíótensín II'], ['#ffb14a', 'Bradýkínín'], ['#58d0ff', 'Lísínópríl']], smatt: 'Hver perla er ein amínósýra. Stærðir eru ýktar: ensímið er í raun örsmátt miðað við háræðina.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { acelungu: [['Nýrun losa renín og angíótensín I verður til.', 'Það berst með blóðinu til lungnanna.', 'ACE klippir tvær amínósýrur af.', 'Angíótensín II þrengir æðar um allan líkamann.', 'Blóðþrýstingurinn hækkar.'], ['Lyfið stíflar raufina í ACE.', 'Angíótensín I fer heilt fram hjá.', 'Minna angíótensín II verður til og æðarnar víkka.', 'Bradýkínín brotnar hægar niður og safnast upp.']] },
  mark: { skra: 'lisinopril', teg: 'ensim', skali: 1, litir: ['#6d9cc4', '#26456a', '#a9c4da'], n: ['ACE', [0.95, 1.1, 0.3], 50], inn: ['#b9a7ff', 'Angíótensín I'], ut: ['#ff5f92', 'Angíótensín II'], lyf: ['Lísínópríl', -120], fra: [-2.9, 1.9, 0.8], til: [3.2, 0.2, 0.9] },
  ahrif: [
    { id: 'aedar', n: 'Slagæðar', p: [-0.35, 4.75, 0.1], hl: -90, sv: 'aedar', d: 11, m: 'Æðar víkka', an: { h: 'Angíótensín II þrengir æðar', x: 'Það lætur slétta vöðvann í æðaveggnum dragast saman. Þá hækkar blóðþrýstingurinn.', b: '377' }, med: { h: 'Um 8 yfir 5 lægri', x: 'Svona mikið lækkuðu ACE-hemlar blóðþrýsting að meðaltali í 92 rannsóknum, mælt í mmHg rétt fyrir næsta skammt.', b: '400', r: ['acebp'] } },
    { id: 'hettur', n: 'Nýrnahettur', p: [-0.6, 2.2, 0], hl: -80, lif: ['nyrnahettur'], d: 7, m: 'Minna aldósterón', an: { h: 'Aldósterón heldur í salt', x: 'Angíótensín II lætur nýrnahettubörkinn losa aldósterón. Þá halda nýrun í natríum og vatn en skila kalíum út.', b: '322' }, med: { h: 'Meira salt fer út', x: 'Minna angíótensín II þýðir minna aldósterón. Nýrun sleppa meira af salti og vatni en halda frekar í kalíum.', b: '322', r: ['aceauka'] } },
    { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Léttara að dæla', an: { h: 'Hjartað dælir gegn mótstöðu', x: 'Í þröngum æðum er viðnámið mikið. Veikt hjarta á þá erfiðara með að koma blóðinu áfram.', b: '363, 377' }, med: { h: 'Hjálpar í hjartabilun', x: 'Í samantekt rannsókna á fólki með hjartabilun dóu færri á ACE-hemlum en á lyfleysu. Færri þurftu líka að leggjast inn.', r: ['acebilun'] } },
    { id: 'hosti', n: 'Loftvegir', p: [0.05, 5, 0.4], hl: 90, lif: ['lungu'], d: 8, m: 'Stundum þurr hósti', an: { h: 'ACE hreinsar burt bradýkínín', x: 'Bradýkínín er boðefni sem tengist bólgu. ACE í lungunum brýtur það niður jafnóðum.', b: '279', r: ['acehosti'] }, med: { h: 'Taugarnar verða viðkvæmari', x: 'Í naggrísum gerði bradýkínín hóstataugar loftveganna næmari. Það er líklegasta skýringin á hóstanum hjá fólki.', r: ['acehosti'] } },
    { id: 'fostur', n: 'Meðganga', p: [0, 0.35, 0.7], hl: -80, sv: 'blettur', d: 9, m: 'Getur skaðað fóstur', med: { h: 'Ekki notað á meðgöngu', x: 'Lyf af þessari gerð geta skaðað fóstrið á öðrum og síðasta þriðjungi meðgöngu.', r: ['acefostur'] } },
  ],
  auka: [
    { id: 'hosti', n: 'Þurr hósti', p: [0.05, 5, 0.6], ley: 4, lyf: 8, heiti: 'ACE-hemlar', hopur: '99 rannsóknir, yfir 100.000 manns samtals.', rh: ['aceauka'], h: 'Þekktasta aukaverkunin', x: 'Bradýkínín brotnar hægar niður og er talið gera hóstataugarnar viðkvæmari. Hjá fólki sem hafði fengið hósta af ACE-hemli kom hann aftur hjá nær öllum á lísínópríli en miklu færri á losartani.', r: ['acehosti', 'chan97'] },
    { id: 'lagur', n: 'Lágur blóðþrýstingur', p: [0.9, 1.5, 0.5], ley: 2, lyf: 5, heiti: 'ACE-hemlar', hopur: '40 rannsóknir, yfir 31.000 manns samtals.', rh: ['aceauka'], h: 'Verkunin gengur of langt', x: 'Minna angíótensín II þýðir víðari æðar. Stundum fellur þrýstingurinn meira en til stóð.', b: '377', r: ['aceauka'] },
    { id: 'svimi', n: 'Svimi', p: HOFUD, lyf: 17, af: 1000, tala: '17 fleiri af 1.000', heiti: 'ACE-hemlar', hopur: '59 rannsóknir. Myndin sýnir þá sem bætast við miðað við lyfleysu.', rh: ['aceauka'], h: 'Oft þegar staðið er upp', x: 'Þegar þú stendur upp fellur þrýstingurinn í höfðinu í augnablik. Ef æðarnar bregðast hægar við getur þig svimað.', b: '376', r: ['aceauka'] },
    { id: 'kalium', n: 'Of mikið kalíum', p: [0.72, 1.8, 0.6], lyf: 9, af: 1000, tala: '9 fleiri af 1.000', heiti: 'ACE-hemlar', hopur: '18 rannsóknir. Myndin sýnir þá sem bætast við miðað við lyfleysu.', rh: ['aceauka'], h: 'Sama ástæða og hjá losartani', x: 'Aldósterón lætur nýrun losa kalíum. Þegar það minnkar verður meira kalíum eftir í blóðinu.', b: '322', r: ['aceauka'] },
    { id: 'ofsa', n: 'Ofsabjúgur', p: [0.1, 6.5, 0.8], alv: true, lyf: 2, af: 1000, tala: '2 af 1.000', heiti: 'ACE-hemlar', hopur: '1,8 milljónir manna í Bandaríkjunum, fylgt í allt að eitt ár. Enginn lyfleysuhópur. Á betablokkum var þetta innan við 1 af 1.000.', rh: ['aceofs'], h: 'Andlit, varir og tunga bólgna', x: 'Talið er að bradýkínín geri æðarnar lekar svo vökvi safnist í vefinn. Ef hálsinn bólgnar getur öndunin stöðvast. Þetta er neyðartilvik og þá á að hringja í 112.', r: ['acebolga', 'aceofs'] },
    { id: 'fostur', n: 'Fósturskaði', kort: 'fostur', alv: true },
  ],
  spurn: [
    { q: 'Hvað gerir ACE?', o: ['Breytir angíótensíni I í angíótensín II', 'Breytir reníni í aldósterón', 'Opnar kalsíumgöng', 'Lokar viðtakanum fyrir angíótensín II'], x: 'Ensímið klippir tvær amínósýrur af keðjunni. Mikið af því er í háræðum lungnanna.', b: '322', r: ['acebyg'] },
    { q: 'Hver er munurinn á lísínópríli og losartani?', o: ['Lísínópríl stöðvar ensímið, losartan lokar viðtakanum', 'Lísínópríl lokar viðtakanum, losartan stöðvar ensímið', 'Bæði stöðva renín', 'Bæði hægja á hjartanu'], x: 'Lyfin grípa inn í sömu keðju á tveimur stöðum.', b: '322', r: ['acebyg', 'zhang15'] },
    { q: 'Af hverju getur lísínópríl valdið hósta?', o: ['Bradýkínín brotnar hægar niður og safnast upp', 'Lyfið þrengir berkjurnar beint', 'Taflan ertir vélindað', 'Hjartað slær hraðar'], x: 'ACE sér líka um að brjóta niður bradýkínín. Losartan snertir ekki ensímið og veldur því mun sjaldnar hósta.', r: ['acehosti', 'chan97'] },
  ],
}
