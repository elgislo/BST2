import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { NyttLyf } from '../skra'

export const sumatriptan: NyttLyf = {
  id: 'sumatriptan', n: 'Súmatriptan', efni: 'Súmatriptan', flokkur: 'heili', lina: 'Mígreni', litur: '#5fd0ff', form: { virkt: 'Súmatriptan', ovirkt: 'Niðurbrotsefni' },
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga. Í mígrenikasti tæmist maginn oft hægar og lyfið kemst þá seinna áfram.', ['sumhrad']),
    { id: 'tharmar', n: 'Þarmar', h: 'Hratt inn í blóðið', x: 'Lyfið frásogast hratt úr smáþörmunum. Portæðin ber það beint til lifrarinnar.', b: '396', r: ['sumkyn'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Aðeins um 14% komast í gegn', x: 'Mest af lyfinu brotnar niður í fyrstu ferð og verður óvirkt. Þegar því er sprautað undir húð sleppur það við þetta og nær allt nýtist.', b: '396', r: ['sumkyn'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.14, lif: ['lifur'] },
    hjarta(' Það fer líka um kransæðarnar og það skiptir máli fyrir aukaverkanir.', ['sumkrans']),
    { id: 'heili', n: 'Heilahimna', h: 'Virkar aðallega utan við heilann', x: 'Lyfið nær til slagæða í heilahimnunum og til skyntauga í kringum þær. Þessar taugar tilheyra þrenndartauginni.', b: '239, 260', r: ['migpath'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á 2 tímum', x: 'Lyfið hverfur hratt úr blóðinu, aðallega vegna þess að líkaminn breytir því í óvirkt efni.', r: ['sumkyn'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið líkist serótóníni', x: 'Lyfið sest í sæti serótóníns á 5-HT1B-viðtakanum og kveikir á honum. G-próteinið klofnar og dregur úr cAMP inni í frumunni. Í taugaendum losnar þá minna af boðefnum og í æðum dregst vöðvinn saman.', r: ['tripbygg', 'migpath', 'sumkrans'], an: ['Viðtakinn bíður eftir serótóníni', '5-HT1B er einn af mörgum viðtökum fyrir serótónín. Hann er á slagæðum í heilahimnum og á sumum taugaendum. Þegar hann er í hvíld myndast cAMP óhindrað.', undefined, ['tripbygg', 'migpath']], lykill: [['#ffd24a', 'Triptan'], ['#6fe3c4', 'cAMP']], smatt: 'Raunveruleg bygging 5-HT1B-viðtaka úr mönnum. Engin bygging fannst með súmatriptani, svo hér situr náskylt lyf, dónítriptan, í sætinu.' },
    { t: 'Heilahimnan', g: 'vefur', sena: 'himnuaed', ked: 'himnuaed', h: 'Taugin losar minna CGRP', x: 'Lyfið kveikir á viðtökum á taugaendunum og þeir losa þá minna CGRP. Æðin þrengist líka. Hjá þeim sem batnaði á einni klukkustund lækkaði CGRP í blóði en ekki hjá hinum.', r: ['migpath', 'sumcgrp', 'sumkrans'], an: ['Skyntaug í heilahimnu er ofvirk', 'Endar þrenndartaugar losa boðefnið CGRP við slagæðar í heilahimnunni. CGRP víkkar æðar og viðheldur verkjaboðunum. Mælingar sýna þó að æðarnar víkka lítið, svo víkkunin ein skýrir ekki verkinn.', '239, 260', ['migpath', 'migaed']], lykill: [['#ff5fae', 'CGRP'], ['#ffe27a', 'Verkjaboð'], ['#5fd0ff', 'Súmatriptan']], smatt: 'Stærðir eru einfaldaðar og breytingin á æðinni er ýkt.' },
    { t: 'Verkjaleiðin', g: 'vefur', sena: 'verkjaleid', ked: 'verkjaleid', h: 'Færri boð ná upp í heila', x: 'Lyfið dempar boðin fremst á leiðinni, við taugaendana. Þá berst minna til heilastofns og áfram upp. Kastið sjálft hefst í heilanum og lyfið kemur ekki í veg fyrir næsta kast.', r: ['migpath'], an: ['Frá himnu til heilabarkar', 'Boðin fara eftir þrenndartaug að taugahnoða og þaðan inn í heilastofn. Þar tekur næsta fruma við. Stúkan sendir boðin svo áfram í skynsvæði heilabarkarins.', '251, 254, 260', ['migpath']], lykill: [['#ffe27a', 'Verkjaboð'], ['#ff6a2a', 'Stúkan'], ['#5fd0ff', 'Súmatriptan']], smatt: 'Heilinn er úr líkani síðunnar. Taugar og æðar eru teiknaðar til að sýna leiðina.' },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  kedjur: {
    himnuaed: [['Endar þrenndartaugar verða ofvirkir.', 'Þeir losa CGRP við slagæðina.', 'Æðin víkkar svolítið og taugin helst æst.', 'Verkjaboð streyma til heilans.'], ['Lyfið sest á viðtaka á taug og æð.', 'Taugaendinn losar minna CGRP.', 'Vöðvinn í æðinni dregst saman.', 'Verkjaboðum fækkar.']],
    verkjaleid: [['Boðin byrja í heilahimnunni.', 'Þau fara um taugahnoða þrenndartaugar.', 'Fruma í heilastofni tekur við þeim.', 'Stúkan sendir þau í heilabörkinn og verkurinn finnst.'], ['Lyfið dempar boðin við taugaendann.', 'Minna berst í heilastofninn.', 'Stúkan fær færri boð.', 'Verkurinn dvínar.']],
  },
  mark: { skra: 'sumatriptan', teg: 'orvi', deyfir: true, skali: 0.8, y: 0.95, himna: 1.5, litir: ['#5fa8c8', '#22536e', '#bfe4f4'], n: ['5-HT1B-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#6fe3c4', 'cAMP'], lyf: ['Triptan', 130], uti: 'Utan frumu', inni: 'Inni í frumunni' },
  ahrif: [
    { id: 'hofud', n: 'Höfuðverkur', p: [0.1, 7.8, 0.4], hl: 90, lif: ['heili'], m: 'Verkurinn dvínar', an: { h: 'Mígreni er taugasjúkdómur', x: 'Kast byrjar með breyttri starfsemi í heila, stundum mörgum klukkustundum fyrir verkinn. Svo virkjast þrenndartaugin.', r: ['migpath'] }, med: { h: 'Verkjalaus eftir 2 tíma: 32 af 100', x: 'Á lyfleysu voru það 11 af 100. Verkurinn varð vægur eða hvarf hjá 61 af 100 á 100 mg en 32 á lyfleysu.', r: ['sumcoch'] } },
    { id: 'ljos', n: 'Ljós og hljóð', p: [0.27, 6.78, 0.85], hl: 100, sv: 'blettur', d: 6, m: 'Ljós ertir minna', an: { h: 'Skynjunin verður of næm', x: 'Í mígreni vinnur heilinn öðruvísi úr skynboðum. Þá verður venjulegt ljós og hljóð óþægilegt.', r: ['migpath'] }, med: { h: 'Lagast með verknum', x: 'Eftir tvo tíma höfðu ógleði, ljósfælni og hljóðfælni lagast hjá um helmingi. Á lyfleysu var það um þriðjungur.', r: ['sumcoch'] } },
    { id: 'magi', n: 'Magi', p: [0.38, 2.48, 0.8], hl: 90, lif: ['magi'], m: 'Ógleðin minnkar', an: { h: 'Maginn hægir á sér', x: 'Í kasti tæmist maginn oft hægar en venjulega. Ógleði er algeng.', r: ['sumhrad'] }, med: { h: 'Minni ógleði', x: 'Ógleði minnkar oft þegar kastið gengur yfir. Lyfið sjálft getur þó líka valdið vægri ógleði.', r: ['sumcoch', 'sumhrad'] } },
    { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: -90, lif: ['hjarta'], m: 'Kransæðar þrengjast svolítið', an: { h: 'Kransæðar hafa sama viðtaka', x: '5-HT1B-viðtakar eru líka á slagæðum hjartans, bæði stórum og litlum.', r: ['sumkrans'] }, med: { h: 'Lyfið velur ekki aðeins höfuðið', x: 'Í tilraun drógust kransæðar úr mönnum saman undan lyfinu. Þess vegna er það ekki gefið fólki með kransæðasjúkdóm.', r: ['sumkrans', 'triphja'] } },
  ],
  spurn: [
    { q: 'Á hvaða viðtaka verkar súmatriptan?', o: ['Viðtaka fyrir serótónín', 'Viðtaka fyrir histamín', 'Viðtaka fyrir GABA', 'Viðtaka fyrir insúlín'], x: 'Lyfið líkist serótóníni og kveikir á 5-HT1B-viðtökum og skyldum viðtökum.', r: ['tripbygg', 'migpath'] },
    { q: 'Hvaða heilataug ber verkjaboðin í mígreni?', o: ['Þrenndartaugin', 'Sjóntaugin', 'Skreyjutaugin', 'Andlitstaugin'], x: 'Skyngreinar þrenndartaugar liggja um höfuð og heilahimnur.', b: '260', r: ['migpath'] },
    { q: 'Af hverju er lyfið varasamt í kransæðasjúkdómi?', o: ['Það þrengir líka æðar í hjartanu', 'Það leysir upp skellur', 'Það þynnir blóðið', 'Það hækkar kólesteról'], x: 'Kransæðar hafa sama viðtaka og æðarnar í heilahimnunni.', r: ['sumkrans'] },
  ],
}
