import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

export const ibufen: Lyfjagogn = {
  id: 'ibufen', n: 'Íbúfen', efni: 'Íbúprófen', serheiti: ['Advil'], flokkur: 'verkir', lina: 'Verkir, bólga og hiti', litur: '#ff7a9a',
  systur: [['Naproxen', 'Ketóprófen', 'Indómetasín'], 'RD 156, 344'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Hröð upptaka', x: 'Íbúprófen frásogast hratt og nær allt skilar sér í blóðið. Þaðan fer það um portæð til lifrar.', b: '396', r: ['davies98'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Mest af íbúprófeni hangir á próteininu albúmíni í blóðinu.', ['davies98']),
    { id: 'bolga', n: 'Bólgan', h: 'Lyfið kemur að bólgunni', x: 'Íbúprófen fer með blóðinu út í vefina og nær líka inn í liðvökva. Í bólgnum vef hittir það ensímið COX-2 og stöðvar myndun prostaglandíns.', r: ['davies98', 'ouellet'], vegur: 'hne', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin gerir það vatnsleysanlegt', x: 'Með hverri umferð blóðsins fer hluti lyfsins um lifrina. Ensímin CYP2C9 og CYP2C8 breyta því og glúkúrónsýra er fest við. Þannig kemst það út með þvagi.', r: ['davies98', 'pacifici'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.9, lif: ['lifur'] },
    { id: 'nyru', n: 'Nýru', h: 'Farið á nokkrum tímum', x: 'Niðurbrotsefnin fara út með þvagi og lítið fer óbreytt. Helmingunartíminn er um 2 tímar hjá fullorðnum.', r: ['davies98', 'pacifici'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Sárið', g: 'vefur', sena: 'Sar', horn: { fra: [1.2, 1.2, 15], a: [0.4, -0.5, 0] }, ked: 'cox', h: 'Minna prostaglandín', x: 'Lyfið lagar ekki sárið. Það minnkar efnið sem veldur bólgunni og verknum á meðan líkaminn græðir það.', b: '280, 326', r: ['ouellet'], an: ['Sár kallar á prostaglandín', 'Prostaglandín er boðefni sem virkar á staðnum. Verkurinn og bólgan vernda svæðið.', '280, 326', ['ouellet']] },
    { t: 'Ensímið', g: 'vefur', sena: 'Cox', horn: { fra: [1.2, 0, 13.5], a: [0.6, -0.6, 0] }, h: 'Íbúprófen fyllir göngin', x: 'Lyfið sest þar sem arakídonsýran á að vera. Ekkert prostaglandín kemur út.', r: ['orlando'], an: ['COX-2 að störfum', 'Arakídonsýra úr frumuhimnunni fer inn um göng. Ensímið breytir henni og úr verður prostaglandín.', '325', ['orlando', 'ouellet']] },
    { t: 'Verkurinn', g: 'verkur', h: 'Færri boð leggja af stað', x: 'Íbúfen deyfir ekki taugina sjálfa. Það hindrar myndun prostaglandíns við meiðslin, svo verkjanemarnir róast. Færri boð berast þá upp til heilans.', b: '280', r: ['ouellet'], an: ['Verkurinn verður til í heilanum', 'Prostaglandín örvar verkjanemana við meiðslin. Boðin fara um taug inn í mænu, upp til stúkunnar og þaðan í líkamsskynbörkinn. Þá fyrst finnur þú hvar er sárt.', '256, 280'], smatt: 'Fjöldi boða á myndinni er einfaldaður.' },
    { t: 'Maginn', g: 'vefur', sena: 'Magaslim', horn: { fra: [1.2, 1.2, 15], a: [0.3, -0.5, 0] }, h: 'Aukaverkunin', x: 'Íbúfen gerir ekki greinarmun á COX-1 og COX-2. Slímhúðin missir vörnina og sýran nær til frumnanna. Stórir skammtar til langs tíma fjórfalda um það bil hættu á blæðingu og sári.', r: ['ouellet', 'bhala'], an: ['COX-1 ver magann', 'Í maganum er COX-1 alltaf að. Það myndar prostaglandín sem tekur þátt í að vernda slímhúðina.', undefined, ['ouellet']] },
    { t: 'Hitinn', g: 'hiti', h: 'Hiti lækkar', x: 'Lyfið minnkar prostaglandín við undirstúku. Hitastillirinn fer aftur niður á eðlilegt stig.', b: '500', an: ['Hvernig verður hiti til?', 'Átfrumur losa hitavald. Hann lætur frumur við undirstúku mynda prostaglandín sem stillir líkamshitann hærra.', '500'] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    cox: [['Frumur skaddast og mynda COX-2.', 'COX-2 býr til prostaglandín.', 'Æðar víkka og svæðið bólgnar.', 'Verkjanemar örvast.'], ['Lyfið sest í COX-2.', 'Minna verður til af prostaglandíni.', 'Bólgan minnkar.', 'Verkjanemar róast og verkurinn dofnar.']],
  },
  ahrif: [
    { id: 'hiti', n: 'Hitastillir', p: [0.1, 6.92, 0.15], hl: 100, lif: ['undirstuka'], d: 6, m: 'Hiti lækkar', an: { h: 'Hitastillir líkamans', x: 'Í sýkingu lætur prostaglandín undirstúkuna stilla hitann hærra.', b: '500' }, med: { h: 'Hitastillirinn fer niður', x: 'Minna verður til af prostaglandíni við undirstúku og hitinn lækkar aftur.', b: '500' } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Áhætta við stóra skammta', med: { h: 'Áhætta við stóra skammta', x: 'Í samantekt margra rannsókna urðu kransæðaáföll um tvöfalt algengari við stóra skammta. Hjartabilun varð líka um tvöfalt algengari.', r: ['bhala'] } },
    { id: 'magi', n: 'Magi', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Veikari vörn', an: { h: 'COX-1 ver magann', x: 'Prostaglandín hjálpar til við að vernda slímhúðina fyrir sýrunni.', r: ['ouellet'] }, med: { h: 'Slímhúðin missir vörn', x: 'Lyfið stöðvar líka COX-1. Stórir skammtar fjórfalda um það bil hættu á alvarlegum kvillum ofarlega í meltingarvegi, eins og blæðingu.', r: ['ouellet', 'bhala'] } },
    { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Minna blóðflæði', an: { h: 'Prostaglandín heldur æðum opnum', x: 'Það víkkar aðfærsluslagæðlingana, sem bera blóð í nýrnahnoðrana. Þannig síast nóg blóð.', r: ['sturrock'] }, med: { h: 'Nýrun geta síað minna', x: 'Með minna prostaglandíni getur blóðflæði og síun í nýrum minnkað. Líkaminn heldur þá í salt og vatn.', r: ['sturrock'] } },
    { id: 'flogur', n: 'Blóðflögur', p: [-0.42, -1.6, 0.45], hl: -90, sv: 'flogur', d: 9, m: 'Festast síður saman', an: { h: 'Blóðflögur loka sárum', x: 'Þær festast hver við aðra þegar æð rofnar. Tromboxan, sem COX-1 í flögunum býr til, tekur þátt í því.', b: '342', r: ['evans91'] }, med: { h: 'Lítið tromboxan um stund', x: 'Íbúprófen hindraði 93 til 99% af mynduninni í rannsókn. Áhrifin gengu til baka innan sólarhrings.', r: ['evans91'] } },
    { id: 'ductus', n: 'Ductus arteriosus', p: [0.05, 4.6, 0.6], hl: 80, lif: ['hjarta'], m: 'Æðin lokast hjá fyrirburum', an: { h: 'Æðin lokast ekki', x: 'Prostaglandín E2 heldur ductus arteriosus opinni í fóstri. Hjá fyrirburum lokast hún oft ekki sjálf fyrstu dagana, einkum hjá þeim sem fæðast fyrir 28 vikur.', b: 'GG 947', r: ['pdasjalf'] }, med: { h: 'Minna prostaglandín', x: 'Íbúprófen og indómetasín stöðva myndun prostaglandíns svo æðin lokast. Í 24 rannsóknum lokaðist hún jafn oft með báðum lyfjum, en íbúprófen olli sjaldnar minna þvagi og drepi í þörmum.', b: 'GG 947', r: ['ibupda'] } },
    { id: 'bolga', n: 'Bólga', p: [0.85, -4.45, 0.3], hl: 100, sv: 'bolga', d: 7, m: 'Minni verkur og bólga', an: { h: 'Bólgan', x: 'Prostaglandín eykur bólgu og örvar verkjanema.', b: '280, 326' }, med: { h: 'Verkur og bólga minnka', x: 'COX-2 stöðvast og minna verður til af prostaglandíni. Þetta er tilgangur lyfsins.', b: '326', r: ['ouellet'] } },
  ],
  auka: [
    { id: 'melting', n: 'Meltingaróþægindi', p: MAGI, ley: 11, lyf: 12, hopur: '2.187 manns í 1 til 10 daga, á skömmtum sem fást án lyfseðils.', rh: ['kellstein'], h: 'Nær enginn munur við stutta notkun', x: 'Íbúfen veikir vörnina í magaslímhúðinni. Við litla skammta í fáa daga urðu þó næstum jafn margir varir við óþægindi á gervilyfi.', r: ['ouellet', 'kellstein'] },
    { id: 'einhver', n: 'Einhver aukaverkun', p: [0, 3.8, 0.9], ley: 32, lyf: 27, hopur: '2.187 manns í 1 til 10 daga, á skömmtum sem fást án lyfseðils.', rh: ['kellstein'], h: 'Fleiri kvörtuðu á lyfleysu', x: 'Fólk fær höfuðverk, þreytu og magaverk hvort sem það tekur lyf eða ekki. Þess vegna þarf alltaf að bera lyfið saman við lyfleysu.', r: ['kellstein'] },
    { id: 'blaeding', n: 'Magablæðing', p: MAGI, lyf: 5, af: 1000, tala: 'Færri en 5 af 1.000', alv: true, hopur: 'Fólk sem tók bólgueyðandi lyf af þessari gerð í heilt ár.', rh: ['bjarnason'], h: 'Hættan vex með skammtinum', x: 'COX-1 lokast og slímhúðin missir vörn. Stórir skammtar til langs tíma fjórfalda um það bil hættu á alvarlegum kvillum eins og blæðingu.', r: ['bhala', 'ouellet'] },
    { id: 'hjarta', n: 'Hjarta', kort: 'hjarta', alv: true }, { id: 'nyru', n: 'Nýru', kort: 'nyru', alv: true },
  ],
  spurn: [
    { q: 'Hvaða ensím hindrar íbúfen?', o: ['COX', 'Pepsín', 'Víxlrita', 'Amýlasa'], x: 'Bæði COX-1 og COX-2.', b: '326', r: ['ouellet'] },
    { q: 'Hvað gerir prostaglandín við verkjanema?', o: ['Æsir þá', 'Deyfir þá', 'Drepur þá', 'Ekkert'], x: 'Þess vegna minnkar verkur þegar myndun þess er stöðvuð.', b: '280' },
    { q: 'Af hverju getur íbúfen skaðað magann?', o: ['COX-1 hættir að vernda slímhúðina', 'Lyfið er sterk sýra sem brennir', 'Það stöðvar gall', 'Það drepur þarmabakteríur'], x: 'Lyfið velur ekki á milli COX-1 og COX-2.', r: ['ouellet'] },
    { q: 'Hvernig lækkar íbúfen hita?', o: ['Minna prostaglandín við undirstúku', 'Meiri sviti vegna adrenalíns', 'Hægari hjartsláttur', 'Minni skjaldkirtilshormón'], x: 'Hitastillirinn í undirstúku fer aftur niður.', b: '500' },
    { q: 'Hvernig dregur íbúfen úr verk?', o: ['Verkjanemar við meiðslin örvast minna', 'Það stöðvar boð í mænunni', 'Það slekkur á líkamsskynberkinum', 'Það rýfur taugina'], x: 'Minna verður til af prostaglandíni á staðnum, svo færri boð leggja af stað.', b: '280' },
    { q: 'Hvernig getur íbúfen haft áhrif á nýrun?', o: ['Blóðflæði og síun geta minnkað', 'Nýrun mynda meira glúkagon', 'Þvagblaðran tæmist ekki', 'Nýrun stækka'], x: 'Prostaglandín heldur aðfærsluslagæðlingum nýrans víðum.', r: ['sturrock'] },
  ],
}
