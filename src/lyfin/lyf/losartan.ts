import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const losartan: Lyfjagogn = {
  id: 'losartan', n: 'Losartan', efni: 'Losartan', serheiti: ['Cozaar'], flokkur: 'hjarta', lina: 'Háþrýstingur', litur: '#7ce08a',
  systur: [['Valsartan', 'Kandesartan', 'Irbesartan', 'Telmisartan'], 'RD 299; GG 736'],
  form: { forlyf: 'Losartan', virkt: 'E-3174, sterkara efnið' },
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Hröð upptaka', x: 'Losartan frásogast hratt. Mest er af því í blóði 1 til 2 tímum eftir inntöku og matur skiptir litlu máli.', r: ['sica'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin býr til sterkara lyf', x: 'Ensímin CYP2C9 og CYP3A4 breyta um 14% af skammtinum í efnið E-3174. Það er 10 til 40 sinnum öflugra en losartan sjálft. Sumir erfa hægvirkara CYP2C9 og mynda þá minna af því.', b: '396', r: ['sica', 'park21'], vegur: 'lifur', fra: 'forlyf', til: 'virkt', hlut: 0.3, lif: ['lifur'] },
    hjarta(),
    { id: 'aedar', n: 'Æðarnar', h: 'Á áfangastað', x: 'Viðtakar fyrir angíótensín II eru í sléttum vöðvum æðanna og í nýrnahettunum. Þar sest lyfið. E-3174 helmingast á 6 til 9 tímum.', b: '322, 377', r: ['sica', 'israili'], vegur: 'frumur', merki: 'Slagæðar', fra: 'virkt', til: 'virkt', lif: ['nyrnahettur', 'nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Sætið er upptekið', x: 'Lyfið sest djúpt í viðtakann án þess að kveikja á honum. Angíótensín II kemst ekki að og boðið berst ekki inn í frumuna.', r: ['zhang15', 'israili'], an: ['Angíótensín II kveikir á viðtakanum', 'Hormónið sest á AT1-viðtakann í himnu vöðvafrumunnar. Þá fær vöðvinn boð um að dragast saman.', '377', ['zhang15']], lykill: [['#ff8fb0', 'Angíótensín II'], ['#ffd84a', 'Boð inn í frumuna']], smatt: 'Raunveruleg bygging AT1-viðtakans úr mönnum með losartani, skorin í tvennt.' },
    { t: 'Æðin', g: 'vefur', sena: 'Angio', horn: { fra: [1.6, 1.4, 13.5], a: [0.5, -0.2, 0] }, ked: 'angio', h: 'Æðin fær að slaka á', x: 'Lyfið lækkar blóðþrýstinginn aðallega með því að minnka viðnám í æðum. Púlsinn hækkar yfirleitt ekki.', r: ['israili'], an: ['Líkaminn ver blóðþrýstinginn', 'Þegar blóðþrýstingur fellur losa nýrun renín. Þá verður til angíótensín I. Ensímið ACE, meðal annars í lungunum, breytir því í angíótensín II.', '322, 377'], lykill: [['#ff8fb0', 'Angíótensín II'], ['#7ce08a', 'Lyfið']], smatt: 'Vídd æðarinnar er ýkt svo munurinn sjáist.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { angio: [['Angíótensín II berst með blóðinu.', 'Það sest á viðtaka á sléttum vöðva.', 'Vöðvinn herpist og æðin þrengist.', 'Blóðþrýstingurinn hækkar.'], ['Lyfið situr á viðtökunum.', 'Angíótensín II er áfram í blóðinu en kemst ekki að.', 'Vöðvinn slakar á og æðin víkkar.', 'Blóðþrýstingurinn lækkar.']] },
  mark: { skra: 'losartan', teg: 'blokki', skali: 0.95, y: 0.6, himna: 1.5, litir: ['#8f86d8', '#453c8c', '#cbc6f2'], n: ['AT1-viðtaki', [1.2, 0.2, 0.4], 60], inn: ['#ff8fb0', 'Angíótensín II'], ut: ['#ffd84a', 'Boð um samdrátt'], lyf: ['Losartan', -120], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu' },
  ahrif: [
    { id: 'aedar', n: 'Slagæðar', p: [-0.35, 4.75, 0.1], hl: -90, sv: 'aedar', d: 11, m: 'Æðar víkka', an: { h: 'Angíótensín II þrengir æðar', x: 'Hormónið lætur slétta vöðvann í æðaveggnum herpast. Þá hækkar blóðþrýstingurinn.', b: '377' }, med: { h: 'Blóðþrýstingurinn lækkar', x: 'Boðið nær ekki til vöðvans svo æðarnar víkka og viðnámið minnkar.', r: ['israili'] } },
    { id: 'hettur', n: 'Nýrnahettur', p: [-0.6, 2.2, 0], hl: -80, lif: ['nyrnahettur'], d: 7, m: 'Minna aldósterón', an: { h: 'Aldósterón heldur í salt', x: 'Angíótensín II lætur nýrnahettubörkinn losa aldósterón. Nýrun halda þá í natríum og vatn en skila kalíum út.', b: '322' }, med: { h: 'Kallið berst ekki', x: 'Nýrnahetturnar fá veikara boð og losa minna aldósterón. Þá fer meira af salti og vatni út með þvagi.', b: '322', r: ['israili'] } },
    { id: 'nyru', n: 'Nýru', p: [0.72, 1.8, 0.1], hl: 80, lif: ['nyru'], m: 'Kalíum getur hækkað', an: { h: 'Nýrun stýra blóðmagninu', x: 'Þegar nýrun halda í salt og vatn eykst blóðið og þrýstingurinn hækkar.', b: '322, 377' }, med: { h: 'Nýrun endast lengur í sykursýki', x: 'Í rannsókn á fólki með sykursýki 2 og nýrnaskaða minnkaði lyfið líkur á nýrnabilun á lokastigi um 25 til 35%. En þegar aldósterón minnkar getur kalíum safnast upp.', r: ['remuzzi', 'miao'] } },
    { id: 'svimi', n: 'Höfuð', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Stundum svimi', med: { h: 'Lægri þrýstingur finnst í höfðinu', x: 'Í samantekt 716 rannsókna á blóðþrýstingslyfjum fengu færri höfuðverk en á lyfleysu á lyfjum af þessari gerð, en fleiri svima.', r: ['wang26'] } },
    { id: 'fostur', n: 'Meðganga', p: [0, 0.35, 0.7], hl: -80, sv: 'blettur', d: 9, m: 'Getur skaðað fóstur', med: { h: 'Nýru fóstursins þurfa angíótensín', x: 'Á öðrum og síðasta þriðjungi meðgöngu getur lyfið skaðað nýru fóstursins. Þá myndast of lítið legvatn. Þess vegna er það ekki notað á meðgöngu.', r: ['sica', 'saar'] } },
  ],
  auka: [
    { id: 'kalium', n: 'Of mikið kalíum', p: [0.72, 1.8, 0.6], ley: 23, lyf: 38, hopur: 'Fólk með sykursýki 2 og nýrnaskaða, eftir 6 mánuði.', rh: ['miao'], h: 'Aldósterón losar kalíum út', x: 'Lyfið minnkar aldósterón og þá verður meira kalíum eftir í blóðinu. Veik nýru ráða verr við það. Í rannsókninni taldist 5,0 mmól/l eða meira of mikið.', b: '322', r: ['miao'] },
    { id: 'hosti', n: 'Hósti', p: [0.05, 5, 0.6], lyf: 18, hopur: '84 eldri með háþrýsting sem allir höfðu áður fengið hósta af ACE-hemli. Á þvagræsilyfi voru þetta 21 af 100.', rh: ['chan97'], h: 'Hóstinn fylgir öðrum lyfjaflokki', x: 'Sama fólk fékk nær alltaf hósta á ACE-hemlinum lísínópríl, eða 97 af 100. ACE brýtur líka niður efnið bradýkínín. Þegar ensímið er stöðvað safnast það upp og er talið valda hóstanum.', r: ['chan97', 'alharbi'] },
    { id: 'svimi', n: 'Svimi og höfuðverkur', kort: 'svimi' },
    { id: 'fostur', n: 'Fósturskaði', kort: 'fostur', alv: true },
  ],
  spurn: [
    { q: 'Hvað gerir losartan?', o: ['Það situr á viðtakanum fyrir angíótensín II', 'Það stöðvar ensímið sem býr til angíótensín II', 'Það lokar kalsíumgöngum', 'Það eyðir reníni'], x: 'Angíótensín II verður áfram til en kemst ekki að viðtakanum.', r: ['zhang15', 'israili'] },
    { q: 'Hvaða ensím breytir angíótensín I í angíótensín II?', o: ['ACE', 'Renín', 'CYP2C9', 'COX-1'], x: 'Þetta gerist meðal annars þegar blóðið fer um lungun.', b: '322' },
    { q: 'Af hverju getur kalíum hækkað í blóði af losartani?', o: ['Minna aldósterón þýðir að minna kalíum fer út með þvagi', 'Lyfið er gert úr kalíum', 'Vöðvarnir leka kalíum', 'Þarmarnir taka upp meira kalíum'], x: 'Aldósterón örvar útskilnað kalíums í nýrum. Losartan minnkar það boð.', b: '322', r: ['miao'] },
  ],
}
