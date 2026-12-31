import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const BETA = 'Fólk með hjartabilun í 9 rannsóknum á betablokkum. Myndin sýnir þá sem bætast við miðað við lyfleysu.'

export const metoprolol: Lyfjagogn = {
  id: 'metoprolol', n: 'Metóprólól', efni: 'Metóprólól', serheiti: ['Seloken', 'Lopressor'], flokkur: 'hjarta', lina: 'Háþrýstingur og hjartabilun', litur: '#5ff0c8',
  systur: [['Bísóprólól', 'Atenólól', 'Karvedílól', 'Nebivólól'], 'RD 205, 306'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Næstum allt frásogast', x: 'Lyfið kemst hratt og nær allt úr þörmunum yfir í blóðið og fer svo beint til lifrarinnar.', b: '396', r: ['metocyp'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Helmingurinn hverfur strax', x: 'Ensímið CYP2D6 brýtur mikið af lyfinu niður í fyrstu ferð um lifrina. Um helmingur kemst áfram út í blóðrásina.', r: ['metocyp'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.5, lif: ['lifur'] },
    hjarta(' Þetta lyf á þó einmitt að virka í hjartanu.'),
    { id: 'nyru', n: 'Nýru', h: 'Dregur líka úr reníni', x: 'Nýrun losa ensímið renín sem hækkar blóðþrýsting. Betablokkar draga úr þeirri losun. Niðurbrotsefni lyfsins fara út með þvagi.', b: '400', r: ['metocyp'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið situr í sætinu', x: 'Metóprólól sest í β1-viðtakann án þess að kveikja á honum. Noradrenalín kemst þá ekki að og boðið um hraðari slátt berst ekki inn.', b: '272', r: ['beta1'], an: ['Bensíngjöf hjartans', 'Semjuhlutinn losar noradrenalín þegar þú hreyfir þig eða verður hrædd eða hræddur. Það sest í β1-viðtaka í hjartanu, sem slær þá hraðar og fastar.', '272, 363'], lykill: [['#5ff0c8', 'Metóprólól'], ['#ffb14a', 'Noradrenalín']], smatt: 'Raunveruleg bygging β1-viðtakans úr mönnum. Hún var leyst með náskyldu lyfi, karasólóli. Metóprólóli er komið fyrir á sama stað.' },
    { t: 'Hjartað', g: 'vefur', sena: 'Slattur', horn: { fra: [1.2, 1, 14.5], a: [0.4, -0.2, 0] }, ked: 'slattur', rofi: ['Án lyfs', 'Með lyfi'], h: 'Rólegri og mýkri sláttur', x: 'Noradrenalínið er enn til staðar en nær ekki í gegn. Sínushnúturinn sendir færri boð og sleglarnir slá ekki eins fast.', b: '272', r: ['beta1bp'], an: ['Hjartað í streitu', 'Taugar semjuhlutans losa noradrenalín við sínushnútinn og í hjartavöðvanum. Púlsinn hækkar og hver sláttur verður kröftugri.', '363'], lykill: [['#ffb14a', 'Noradrenalín'], ['#5ff0c8', 'Metóprólól'], ['#ffe27a', 'Sínushnútur']], smatt: 'Línuritið er einfölduð teikning af hjartalínuriti, ekki mæling.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { slattur: [['Þú verður fyrir álagi.', 'Taugaendar losa noradrenalín í hjartanu.', 'β1-viðtakar kveikja á sínushnút og hjartavöðva.', 'Hjartað slær hraðar og fastar.', 'Blóðþrýstingurinn hækkar.'], ['Lyfið situr í β1-viðtökunum.', 'Noradrenalín nær ekki að kveikja á þeim.', 'Hjartað slær hægar og mýkra.', 'Það þarf minna súrefni og blóðþrýstingur lækkar.']] },
  mark: { skra: 'metoprolol', teg: 'blokki', skali: 0.95, y: 0.6, himna: 1.5, litir: ['#d0707c', '#6e2836', '#f4c4c8'], n: ['β1-viðtaki', [1.2, 0.2, 0.4], 60], inn: ['#ffb14a', 'Noradrenalín'], ut: ['#ffe27a', 'cAMP'], lyf: ['Metóprólól', -120], uti: 'Utan frumu', inni: 'Inni í hjartavöðvafrumu' },
  ahrif: [
    { id: 'hjarta', n: 'Hjartsláttur', p: [-0.05, 3.95, 0.7], hl: -90, lif: ['hjarta'], d: 7, m: 'Hægari púls', an: { h: 'Semjuhlutinn hraðar slættinum', x: 'Noradrenalín úr taugum og adrenalín úr nýrnahettum auka bæði hraða og kraft hjartans.', b: '363' }, med: { h: 'Um 11 slögum færri á mínútu', x: 'Svo mikið lækkaði púlsinn að meðaltali í rannsóknum á háþrýstingi. Hjartað þarf þá minna súrefni og fær lengri tíma til að fyllast.', r: ['beta1bp', 'metogen'] } },
    { id: 'bilun', n: 'Hjartabilun', p: [0.35, 3.45, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Hvíld fyrir veikt hjarta', an: { h: 'Veikt hjarta undir stöðugri pressu', x: 'Í hjartabilun dælir hjartað ekki nógu miklu blóði. Líkaminn bregst við með því að auka boð semjuhlutans.', b: '363', r: ['merit'] }, med: { h: 'Færri dóu', x: 'Rannsókn á 3.991 manns með hjartabilun. Á einu ári dóu um 7 af hverjum 100 á lyfinu en 11 af hverjum 100 á lyfleysu. Allir fengu líka aðra meðferð.', r: ['merit'] } },
    { id: 'aedar', n: 'Blóðþrýstingur', p: [0.9, 1.5, 0.5], hl: 90, sv: 'aedar', d: 9, m: 'Þrýstingur lækkar', an: { h: 'Hraði og kraftur hækka þrýsting', x: 'Því meira blóði sem hjartað dælir á mínútu, því meiri verður þrýstingurinn í slagæðunum.', b: '272, 400' }, med: { h: 'Um 10 yfir 8 lægri', x: 'Efri mörkin lækkuðu um 10 mmHg að meðaltali og þau neðri um 8 mmHg hjá fólki með háþrýsting.', b: '400', r: ['beta1bp'] } },
    { id: 'nyru', n: 'Nýru', p: [-0.6, 1.95, 0.5], hl: -90, lif: ['nyru'], d: 9, m: 'Minna renín', an: { h: 'Renín hækkar þrýstinginn', x: 'Það kemur af stað keðju sem endar í angíótensíni II og þá þrengjast æðarnar.', b: '322' }, med: { h: 'Keðjan fer hægar af stað', x: 'Betablokkar draga úr losun reníns. Það er önnur leið til að lækka blóðþrýstinginn.', b: '400' } },
    { id: 'lungu', n: 'Berkjur', p: [-0.55, 4.45, 0.6], hl: -90, lif: ['lungu'], d: 9, m: 'Berkjur sleppa að mestu', an: { h: 'Berkjurnar hafa aðra gerð viðtaka', x: 'Þar eru β2-viðtakar. Astmalyf eins og salbútamól kveikja á þeim svo berkjurnar víkki.', r: ['astbeta'] }, med: { h: 'Valvísin er ekki fullkomin', x: 'Metóprólól velur β1 fram yfir β2 í litlum skömmtum. Í stærri skömmtum dregur úr þeim mun og þá getur lyfið líka haft áhrif á berkjur.', r: ['betaval', 'astbeta'] } },
  ],
  auka: [
    { id: 'svimi', n: 'Svimi', p: HOFUD, lyf: 57, af: 1000, tala: '57 fleiri af 1.000 á ári', heiti: 'Betablokkar', hopur: BETA, rh: ['betaauka'], h: 'Lægri þrýstingur upp í höfuð', x: 'Þegar þú stendur upp þarf líkaminn að hækka þrýstinginn hratt. Betablokki dregur úr því viðbragði. Svimi var líka algengur á lyfleysu.', b: '376', r: ['betaauka'] },
    { id: 'haegur', n: 'Of hægur púls', p: [0.25, 3.8, 0.9], lyf: 38, af: 1000, tala: '38 fleiri af 1.000 á ári', heiti: 'Betablokkar', hopur: BETA, rh: ['betaauka'], h: 'Sama verkun, bara of mikil', x: 'Lyfið hægir á sínushnútnum. Fólk sem hefur lítið af ensíminu CYP2D6 fær meira af lyfinu í blóðið og er í meiri hættu.', r: ['betaauka', 'metogen'] },
    { id: 'threyta', n: 'Þreyta', p: [0, 3.8, 0.9], lyf: 18, af: 1000, tala: '18 fleiri af 1.000 á ári', heiti: 'Betablokkar', hopur: '15 rannsóknir með yfir 35.000 manns á betablokkum. Myndin sýnir þá sem bætast við miðað við lyfleysu.', rh: ['betathr'], h: 'Minni en margir halda', x: 'Munurinn á lyfi og lyfleysu var lítill. Þunglyndi var ekki algengara hjá þeim sem tóku lyfin.', r: ['betathr', 'betathung'] },
    { id: 'lagur', n: 'Lágur blóðþrýstingur', p: [0.9, 1.5, 0.5], lyf: 11, af: 1000, tala: '11 fleiri af 1.000 á ári', heiti: 'Betablokkar', hopur: BETA, rh: ['betaauka'], h: 'Þrýstingurinn fer of langt niður', x: 'Þá berst minna blóð til heilans og fólki getur sortnað fyrir augum.', r: ['betaauka'] },
    { id: 'stopp', n: 'Hætt of snögglega', p: [0.25, 3.8, 0.9], alv: true, kort: 'hjarta', h: 'Hjartað tekur kipp', x: 'Í lítilli rannsókn fengu allir 8 sem hættu snögglega á metóprólóli hraðari púls í marga daga. Hjartað varð líka næmara fyrir adrenalínlíku efni. Þetta gerðist síður þegar skammturinn var minnkaður hægt.', r: ['betastopp'] },
    { id: 'astmi', n: 'Þrengri berkjur', p: [-0.55, 4.45, 0.7], alv: true, kort: 'lungu', h: 'Skiptir máli í astma', x: 'Ef lyfið lokar líka β2-viðtökum geta berkjurnar dregist saman. Hættan er miklu minni en af betablokkum sem velja ekki á milli viðtaka.', r: ['astbeta', 'betaval'] },
  ],
  spurn: [
    { q: 'Hvað gerir metóprólól við β1-viðtakann?', o: ['Situr í honum svo noradrenalín kemst ekki að', 'Kveikir á honum', 'Brýtur hann niður', 'Býr til fleiri viðtaka'], x: 'Lyfið er blokki. Boðið um hraðari slátt nær þá ekki inn í frumuna.', b: '272' },
    { q: 'Hvernig lækkar lyfið blóðþrýsting?', o: ['Hjartað slær hægar og mýkra og minna renín losnar', 'Blóðið þynnist', 'Þvagið eykst mikið', 'Æðarnar hætta að draga til sín kalsíum'], x: 'Hvort tveggja minnkar þrýstinginn í slagæðunum.', b: '272, 400' },
    { q: 'Hvar er β1-viðtaki sérstaklega mikilvægur?', o: ['Í hjartanu', 'Í hársekkjum', 'Í tönnum', 'Í hornhimnu'], x: 'Noradrenalín kveikir á þeim þar og hjartað slær hraðar.', b: '272', r: ['beta1'] },
  ],
}
