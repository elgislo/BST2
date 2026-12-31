import { hjarta, HJ, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const levotyroxin: Lyfjagogn = {
  id: 'levotyroxin', n: 'Levótýroxín', efni: 'Levótýroxín', serheiti: ['Synthroid'], flokkur: 'hormon', lina: 'Vanvirkur skjaldkirtill', litur: '#c6ee5a',
  systur: [['Líótýrónín'], 'RD 453'],
  form: { forlyf: 'T4, lyfið sjálft', virkt: 'T3, virkara formið', ovirkt: 'Óvirkt niðurbrotsefni' },
  ferd: [
    munnur('Hormón í töflu', 'Levótýroxín er sama sameind og hormónið T4 sem skjaldkirtillinn myndar. Það bætir upp hormón sem líkaminn býr ekki lengur til nóg af.', ['kahaly']),
    { id: 'tharmar', n: 'Þarmar', h: 'Matur truflar upptökuna', x: 'Um 70 til 80% frásogast, mest í ásgörn og dausgörn. Matur, kalk og járn minnka upptökuna. Lyfið leysist betur upp í súru umhverfi, svo sýruhemjandi lyf geta líka minnkað hana.', r: ['lipp'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    hjarta(' Meira en 99,9% af T4 hanga á próteinum í blóðinu.', ['lipp']),
    { id: 'frumur', n: 'Frumurnar', h: 'T4 missir eitt joðatóm', x: 'T4 er með fjögur joðatóm. Ensím í frumunum taka eitt þeirra af og þá verður T3 til, sem er virkara. Um 80% af T3 í vefjum verða til svona en ekki í skjaldkirtlinum.', b: '314', r: ['lipp', 'kahaly'], vegur: 'frumur', fra: 'forlyf', til: 'virkt', lif: ['lifur', 'hjarta', 'heili', 'nyru'] },
    { id: 'heiladingull', n: 'Heiladingull', h: 'Heilinn mælir hormónið', x: 'Undirstúka og heiladingull fylgjast með T3 og T4 í blóðinu. Þegar nóg er af þeim losna minna TRH og TSH. Þess vegna er TSH mælt í blóði til að sjá hvort skammturinn passar.', b: '314, 316', r: ['lipp'], vegur: 'heiladingull', fra: 'forlyf', til: 'virkt', lif: ['heiladingull', 'undirstuka', 'skjaldkirtill'] },
    { id: 'ut', n: 'Niðurbrot', h: 'Endist í marga daga', x: 'Ensím taka fleiri joðatóm af og þá verður hormónið óvirkt. Það gengur hægt. T4 helmingast á um 7,5 dögum hjá fólki með vanvirkan skjaldkirtil en T3 á 1 til 1,4 dögum.', r: ['lipp'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.8, lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónið kveikir á geninu', x: 'T3 sest djúpt inn í viðtakann. Þá sleppir hann bælinum og prótein sem virkja gen koma í staðinn. Genið er lesið og fruman býr til ný prótein.', r: ['dace'], an: ['Slökkt á geninu', 'Þessi viðtaki er inni í kjarnanum og situr á DNA. Án hormóns heldur hann í bæli, prótein sem slekkur á geninu.', undefined, ['dace']], lykill: [['#ffd24a', 'T3'], ['#b58cff', 'Joð'], ['#7ce0ff', 'RNA, afrit af geninu']], smatt: 'Raunveruleg bygging þess hluta viðtakans sem heldur í T3, skorin í tvennt. DNA og hjálparpróteinin eru einfölduð.' },
    { t: 'Fruman', g: 'vefur', sena: 'Bruni', horn: { fra: [1.2, 1.3, 15.5], a: [0.4, -0.35, 0] }, ked: 'bruni', h: 'Fruman brennir meiru', x: 'Skjaldkirtilshormón hækka grunnefnaskiptin. Það er súrefnið sem líkaminn notar í hvíld.', b: '314', an: ['Hægur bruni', 'Flestar frumur líkamans eru með viðtaka fyrir skjaldkirtilshormón. Þess vegna finnst skorturinn um allan líkamann.', '314, 329'], lykill: [['#c6ee5a', 'Hormónið'], ['#b58cff', 'Joð'], ['#ffb04a', 'Varmi']], smatt: 'Stærðir og fjöldi á myndinni eru einfölduð.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { bruni: [['Skjaldkirtillinn myndar of lítið af T4.', 'Frumurnar fá þá lítið af T3.', 'Þær nota minna súrefni og mynda minna ATP og varma.'], ['T4 úr töflunni berst inn í frumuna.', 'Ensím tekur eitt joðatóm af og T3 verður til.', 'T3 kveikir á genum í kjarnanum.', 'Fruman notar meira súrefni og meiri varmi verður til.']] },
  mark: { skra: 't3', teg: 'kjarni', skali: 0.86, y: 0.95, litir: ['#d39a4c', '#7a4a1e', '#f0d2a0'], n: ['Viðtaki fyrir T3', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['T3', 60], inni: 'Kjarni frumunnar' },
  ahrif: [
    { id: 'heiladingull', n: 'Heiladingull', p: [0.05, 6.55, 0.2], hl: 80, lif: ['heiladingull'], d: 8, m: 'TSH lækkar', an: { h: 'Heiladingullinn kallar á meira', x: 'Þegar lítið er af T3 og T4 losar undirstúkan TRH og heiladingullinn TSH. TSH rekur á eftir skjaldkirtlinum.', b: '314, 316' }, med: { h: 'Kallinu er svarað', x: 'Lyfið hækkar T3 og T4 í blóðinu. Heiladingullinn skynjar það og losar minna TSH. Þetta er neikvæð afturvirkni.', b: 'Gu 915' } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Púls hækkar', an: { h: 'Hægur hjartsláttur', x: 'Hægur púls er eitt af einkennum hormónaskorts.', b: 'Gu 917' }, med: { h: 'Hjartað slær hraðar', x: 'Skjaldkirtilshormón auka hjartsláttinn. Of mikið af þeim getur valdið hröðum hjartslætti í hvíld.', b: '363' } },
    { id: 'lifur', n: 'Kólesteról', p: [-0.85, 2.75, 0.6], hl: -80, lif: ['lifur'], m: 'Kólesteról lækkar', an: { h: 'Kólesteról safnast upp', x: 'Skjaldkirtilshormón hjálpa líkamanum að losa sig við kólesteról. Í skorti gengur það hægar.', b: '314' }, med: { h: 'Meira kólesteról skilst út', x: 'Hormónin auka útskilnað kólesteróls og niðurbrot fitu. Þá lækkar kólesteról í blóðinu.', b: '314' } },
    { id: 'hiti', n: 'Líkamshiti', p: [0.95, -1.9, 0.35], hl: 80, sv: 'blettur', d: 12, m: 'Meiri varmi', an: { h: 'Kalt og þreytt', x: 'Lágur líkamshiti, kulvísi, máttlausir vöðvar og sljóleiki fylgja hormónaskorti. Fólk þyngist líka auðveldlega.', b: '329' }, med: { h: 'Bruninn eykst', x: 'Frumurnar nota meira súrefni til að búa til ATP. Við það losnar meiri varmi og líkamshitinn hækkar.', b: '314' } },
    { id: 'bein', n: 'Bein', p: [-0.72, 0.35, 0.25], hl: -80, sv: 'blettur', d: 10, m: 'Þynnast ef skammtur er of stór', an: { h: 'Hormónið og beinin', x: 'Eðlilegur vöxtur og þroski beina þarf skjaldkirtilshormón.', b: '314, 328' }, med: { h: 'Of mikið hormón veikir beinin', x: 'Of stór skammtur til langs tíma tengist minni beinþéttni. Mest er hættan hjá eldri konum. Réttur skammtur bætir aðeins upp það sem vantar.', r: ['mammen'] } },
  ],
  auka: [
    { id: 'einhver', n: 'Einhver aukaverkun', p: [0, 3.8, 0.9], ley: 29, lyf: 30, hopur: '251 manns, 80 ára og eldri, með vægan hormónaskort. Fylgt eftir í að minnsta kosti eitt ár.', rh: ['mooijaart'], h: 'Nær enginn munur á lyfi og lyfleysu', x: 'Lyfið er sama sameind og hormón líkamans. Aukaverkanir koma því helst ef skammturinn er of stór. Þá fá frumurnar meira hormón en þær þurfa.', r: ['mooijaart', 'mammen'] },
    { id: 'skammtur', n: 'Of mikið hormón', p: [0.05, 5.25, 0.6], lyf: 10, hopur: '1.450 manns í bandarískri rannsókn, ekki lyfleysurannsókn. TSH var of lágt hjá 10 af 100 á lyfinu en 1 af 100 án þess.', rh: ['mammen'], h: 'Lágt TSH er viðvörunin', x: 'Þá er meira hormón í blóðinu en líkaminn þarf. Einkennin eru þau sömu og í ofvirkum skjaldkirtli: hraður og þungur hjartsláttur og taugaspenna.', b: '314', r: ['mammen'], yfir: 'Ekki alltaf af sjálfu sér. Hjá þriðjungi var TSH enn of lágt eftir tvö ár.', ry: ['mammen'] },
    { id: 'gattatif', n: 'Gáttatif', p: [0.25, 3.8, 0.9], lyf: 5, alv: true, hopur: '21.035 manns á lyfinu, frá 2012 til 2019. Enginn hópur án lyfsins.', rh: ['kravchenko'], h: 'Hjartað missir taktinn', x: 'Gáttir hjartans slá þá óreglulega. Hættan var meiri hjá þeim sem voru með mest af T4 í blóðinu. Talan segir hve margir greindust en sannar ekki að lyfið sé orsökin.', r: ['kravchenko'] },
    { id: 'bein', n: 'Beinþynning', kort: 'bein', alv: true },
  ],
  spurn: [
    { q: 'Hvað gerist þegar T4 breytist í T3?', o: ['Eitt joðatóm er tekið af', 'Einu joðatómi er bætt við', 'Sykra er fest við', 'Hormónið klofnar í tvær amínósýrur'], x: 'T4 er með fjögur joðatóm og T3 þrjú. T3 er virkara.', b: '314' },
    { q: 'Hvar er viðtakinn sem T3 sest á?', o: ['Í kjarnanum, á DNA', 'Í frumuhimnunni', 'Í hvatberanum', 'Í blóðinu'], x: 'Hann stýrir því hvaða gen eru lesin.', r: ['dace'] },
    { q: 'Hvað verður um TSH þegar levótýroxín bætir upp skortinn?', o: ['Það lækkar', 'Það hækkar', 'Það stendur í stað', 'Það hverfur alveg'], x: 'Meira T3 og T4 í blóði hemur losun TRH og TSH. Það er neikvæð afturvirkni.', b: '314, 316' },
  ],
}
