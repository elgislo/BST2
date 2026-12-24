import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { NyttLyf } from '../skra'

export const metformin: NyttLyf = {
  id: 'metformin', n: 'Metformín', efni: 'Metformín', flokkur: 'hormon', lina: 'Sykursýki 2', litur: '#5fd0ff',
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Um helmingur kemst inn', x: 'Smáþarmarnir taka lyfið upp og um 55% af skammtinum ná út í blóðið. Afgangurinn verður eftir í þörmunum.', r: ['graham11'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Hér vinnur lyfið', x: 'Portæðin ber lyfið beint til lifrarinnar. Þar hleypir flutningspróteinið OCT1 því inn í frumurnar.', b: '396', r: ['oct25', 'graham11'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(),
    { id: 'nyru', n: 'Nýru', h: 'Óbreytt út með þvagi', x: 'Nýrun seyta lyfinu út í þvagið með hjálp flutningspróteinsins OCT2. Það fer óbreytt út. Helmingunartíminn er um 5 tímar ef nýrun starfa vel. Annars safnast lyfið upp.', r: ['graham11', 'oct25'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Dyrnar', g: 'mark', h: 'Lyfið fer inn um OCT1', x: 'Metformín er jákvætt hlaðið og kemst varla í gegnum frumuhimnuna af sjálfsdáðum. OCT1 grípur það utan frumunnar og sleppir því inni í henni. Fólk hefur mismikið af OCT1 í lifrinni.', r: ['graham11', 'zeng23'], an: ['Próteinið flytur jákvætt hlaðin efni', 'OCT1 er í himnu lifrarfrumna. Það tekur upp alls konar efni með jákvæða hleðslu, bæði úr líkamanum sjálfum og úr lyfjum.', undefined, ['zeng23', 'oct25']], lykill: [['#ffc46b', 'Efni með jákvæða hleðslu'], ['#5fd0ff', 'Metformín']], smatt: 'Raunveruleg bygging OCT1 úr mönnum með metformíni, skorin í tvennt.' },
    { t: 'Lifrin', g: 'vefur', sena: 'nysykur', ked: 'nysykur', h: 'Minna verður til af nýjum sykri', x: 'Lyfið hægir á nýmyndun glúkósa. Glýkógenið í lifrinni losar áfram sykur eins og áður. Nákvæmlega hvernig þetta gerist er enn umdeilt. Ein tilgátan er að lyfið hamli ensími í hvatberum sem þarf til að nýta glýseról og mjólkursýru.', r: ['lamoia'], an: ['Lifrin býr til sykur', 'Milli máltíða heldur lifrin blóðsykrinum uppi. Hún brýtur niður glýkógen og smíðar líka nýjan glúkósa úr mjólkursýru, glýseróli og sumum amínósýrum. Það heitir glúkósanýmyndun.', '489–490'], lykill: [['#ffffff', 'Glúkósi'], ['#ff9ac0', 'Mjólkursýra og glýseról'], ['#5fd0ff', 'Lyfið']], smatt: 'Tvær litlar sameindir þarf í hvern glúkósa.' },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  kedjur: { nysykur: [['Mjólkursýra og glýseról berast til lifrarinnar.', 'Lifrarfruman setur þau saman í glúkósa.', 'Glúkósinn fer út í blóðið.', 'Blóðsykurinn hækkar.'], ['Lyfið fer inn í lifrarfrumuna.', 'Glúkósanýmyndun hægir á sér.', 'Glýkógen losar áfram glúkósa.', 'Minni sykur fer út í blóðið og blóðsykurinn lækkar.']] },
  mark: { skra: 'metformin', teg: 'ferja', skali: 1.05, y: -0.75, himna: 1.55, litir: ['#4f8fc4', '#1f4470', '#a9d0ec'], n: ['OCT1', [1.45, 0.95, 0.2], 60], inn: ['#ffc46b', 'Efni með jákvæða hleðslu'], lyf: ['Metformín', -120], uti: 'Blóð', inni: 'Inni í lifrarfrumu' },
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.9, 0.6], hl: -90, lif: ['lifur'], d: 9, m: 'Minni sykur út í blóð', an: { h: 'Lifrin sendir sykur í blóðið', x: 'Glúkagon örvar lifrina til að losa glúkósa. Insúlín dregur úr því. Í sykursýki 2 svara frumurnar insúlíni illa og blóðsykurinn helst hár.', b: '320–321' }, med: { h: 'Glúkósanýmyndun minnkar', x: 'Þetta er talið vera helsta ástæða þess að blóðsykurinn lækkar.', r: ['lamoia'] } },
    { id: 'tharmar', n: 'Þarmar', p: [0, 0.9, 0.8], hl: 90, lif: SMA, m: 'Þarmar nota meiri sykur', med: { h: 'Þarmarnir taka til sín glúkósa', x: 'Á myndum sem sýna sykurnotkun lýsa þarmarnir meira hjá fólki á metformíni. Óvíst er hve mikið það lækkar blóðsykurinn.', r: ['lamoia'] } },
    { id: 'bris', n: 'Bris', p: [0.25, 2.45, 0.5], hl: 90, lif: ['bris'], d: 7, m: 'Sjaldan blóðsykurfall', an: { h: 'Brisið losar insúlín', x: 'Betafrumur í briseyjunum losa insúlín þegar blóðsykur hækkar. Insúlín hleypir glúkósa inn í frumur.', b: '320–321' }, med: { h: 'Blóðsykurinn fellur sjaldan of lágt', x: 'Lyfið hindrar ekki lifrina í að nýta amínósýrur í nýjan glúkósa. Það gæti skýrt hvers vegna blóðsykurfall er sjaldgæft af lyfinu einu.', r: ['lamoia'] } },
    { id: 'thyngd', n: 'Þyngd', p: [-0.5, 1.2, 0.8], hl: -90, sv: 'blettur', d: 10, m: 'Örlítið þyngdartap', med: { h: 'Um tvö kíló', x: 'Í tvíblindri rannsókn á fólki í hættu á sykursýki léttist hópurinn á metformíni um 2,1 kg að meðaltali. Hópurinn á lyfleysu stóð í stað.', r: ['dppos'] } },
    { id: 'nyru', n: 'Nýru', p: [0.72, 1.8, 0.1], hl: 80, lif: ['nyru'], m: 'Losa lyfið út', an: { h: 'Hár blóðsykur skemmir nýru', x: 'Hann skaðar æðarnar í nýrunum með árunum. Þá sía þau blóðið verr.', b: '321' }, med: { h: 'Lyfið treystir á nýrun', x: 'Ef nýrun starfa illa safnast metformín upp í blóðinu.', r: ['graham11', 'domopt'] } },
    { id: 'b12', n: 'B12-vítamín', p: [-0.35, 0.35, 0.8], hl: -90, lif: ['dausgorn'], m: 'Minna B12', med: { h: 'B12 lækkar með tímanum', x: 'Eftir rúm fjögur ár á lyfinu var B12 í blóði 19% lægra en á lyfleysu.', r: ['dejager'] } },
  ],
  spurn: [
    { q: 'Hvernig lækkar metformín helst blóðsykur?', o: ['Lifrin býr til minna af nýjum glúkósa', 'Brisið losar meira insúlín', 'Nýrun skila glúkósa út með þvagi', 'Glúkósi frásogast ekki úr mat'], x: 'Lyfið hamlar glúkósanýmyndun í lifur.', r: ['lamoia'] },
    { q: 'Úr hverju getur lifrin smíðað nýjan glúkósa?', o: ['Mjólkursýru, glýseróli og sumum amínósýrum', 'Kólesteróli og B12', 'Kalíum og natríum', 'Súrefni og járni'], x: 'Þetta heitir glúkósanýmyndun.', b: '490' },
    { q: 'Hvernig fer metformín úr líkamanum?', o: ['Óbreytt með þvagi', 'Lifrin brýtur það niður og það fer í gall', 'Með útöndun', 'Það brotnar niður í maga'], x: 'Þess vegna skiptir nýrnastarfsemi miklu máli.', r: ['graham11'] },
  ],
}
