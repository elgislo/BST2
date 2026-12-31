import { HOFUD, KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ff8fb0', KAL = '#ffc24a'

export const glimepirid: Lyfjagogn = {
  id: 'glimepirid', n: 'Glímepíríð', efni: 'Glímepíríð', serheiti: ['Amaryl'], flokkur: 'hormon', lina: 'Sykursýki 2', litur: LYF,
  systur: [['Glíklasíð', 'Glípísíð'], 'GG 1255, 1256'],
  ferd: [
    munnur('Ein tafla á dag', 'Glímepíríð er súlfónýlúrealyf af annarri kynslóð. Það er tekið einu sinni á dag.', undefined),
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt kemst inn', x: 'Nánast allt lyfið frásogast. Það nær hámarki í blóði eftir 2 til 3 tíma. Matur og mjög hár blóðsykur geta tafið upptökuna.', b: 'GG 1256, 1936; RD 417', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Meira en 99,5% af lyfinu hanga á albúmíni í blóðinu.'),
    { id: 'lifur', n: 'Lifur', h: 'Lifrin brýtur það niður', x: 'Lifrin breytir lyfinu í efni sem nýrun skila út. Magnið í blóði helmingast á um 7 til 9 tímum, en áhrifin á blóðsykurinn vara í 12 til 24 tíma.', b: 'GG 1256', r: ['glimkin25'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.6, lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila niðurbrotsefnunum', x: 'Ef nýrun starfa illa safnast efnin fyrir og blóðsykurinn getur fallið of mikið. Það á helst við um eldra fólk.', b: 'GG 1256; RD 417', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Göngin', g: 'mark', h: 'Lyfið lokar kalíumgöngunum', x: 'Lyfið sest á SUR1, próteinið sem situr utan um kalíumgöngin. Þá lokast göngin og kalíum kemst ekki lengur út úr frumunni.', b: 'GG 1255; RD 416', r: ['glimbygg'], an: ['Kalíum lekur út', 'Þegar lítið er af sykri í betafrumunni er lítið af ATP. Þá eru kalíumgöngin opin, kalíum lekur út og fruman er í hvíld.', 'Gu 945'], lykill: [[KAL, 'Kalíum'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Myndin sýnir glíbenklamíð, ekki glímepíríð. Engin bygging er til með glímepíríði, svo hér eru raunveruleg KATP-göng með glíbenklamíði, skorin í tvennt. Glíbenklamíð er náskylt lyf sem sest í sama vasa. ', ['glimbygg']], ['Byggingin er úr rottu og hamstri. Fjögur SUR1 sitja utan um göngin í miðjunni.', ['glimbygg']]] },
    { t: 'Betafruman', g: 'vefur', sena: 'Beta', horn: { fra: [1.2, 1.3, 15.5], a: [0.4, -0.25, 0] }, ked: 'beta', h: 'Insúlín losnar, líka þegar sykur er lágur', x: 'Göngin eru lokuð hvort sem blóðsykurinn er hár eða lágur. Fruman losar því insúlín þótt sykurinn sé þegar orðinn lágur. Fylgstu með sykrinum í blóðinu.', b: 'GG 1255, 1256; RD 416', an: ['Sykurinn stýrir göngunum', 'Þegar blóðsykur hækkar fer sykur inn í betafrumuna og hún býr til ATP. ATP lokar kalíumgöngunum, kalsíum streymir inn og insúlín losnar. Þegar sykurinn lækkar opnast göngin aftur.', 'Gu 945; 320–321'], lykill: [['#ffffff', 'Glúkósi'], ['#7df09a', 'Insúlín'], [KAL, 'Kalíum']], smatt: 'Blóðsykurinn sveiflast hér á nokkrum sekúndum. Í líkamanum tekur það klukkustundir.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { beta: [['Blóðsykur hækkar eftir máltíð.', 'Betafruman býr til ATP og ATP lokar kalíumgöngunum.', 'Kalsíum streymir inn og insúlín losnar.', 'Þegar sykurinn lækkar opnast göngin og losunin hættir.'], ['Lyfið lokar kalíumgöngunum.', 'Kalsíum streymir inn og insúlín losnar.', 'Þetta gerist líka þegar blóðsykur er lágur.', 'Blóðsykurinn getur fallið of mikið.']] },
  mark: { skra: 'glimepirid', teg: 'gong', utur: true, skali: 0.48, y: 0.6, himna: 2.2, litir: ['#7fa8c8', '#33506e', '#c8dcee'], n: ['KATP-göng', [2.6, 1.6, 0.3], 60], inn: [KAL, 'Kalíum út'], lyf: ['Glíbenklamíð, ekki glímepíríð', 120], uti: 'Utan frumu', inni: 'Inni í frumu', kol: LYF },
  ahrif: [
    { id: 'bris', n: 'Bris', p: [-0.1, 2.2, 0.5], hl: -90, lif: ['bris'], d: 7, m: 'Meira insúlín', an: { h: 'Brisið stillir blóðsykurinn', x: 'Betafrumur losa insúlín þegar blóðsykur hækkar. Í sykursýki 2 dugar það ekki til.', b: '320–321; GG 1255' }, med: { h: 'Langtímasykurinn lækkar', x: 'Í fimm ára rannsókn á 5.047 manns á metformíni fór langtímasykurinn yfir mörkin hjá 30 af hverjum 100 á ári með glímepíríði. Það var örlítið síðra en með insúlíni og lyfi eins og semaglútíði.', r: ['glimgrade'] } },
    { id: 'hjarta', n: 'Hjarta og æðar', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Sama hætta og með öðru lyfi', an: { h: 'Sykursýki skemmir æðar', x: 'Hár blóðsykur til langs tíma eykur hættu á hjartaáfalli og heilablóðfalli.', b: 'GG 1237, 1247' }, med: { h: 'Álíka mörg áföll og með linagliptíni', x: 'Á sex árum fengu 12 af 100 hjartaáfall, heilablóðfall eða dóu úr hjartasjúkdómi, hvort sem þeir tóku glímepíríð eða linagliptín.', r: ['glimcarolina'] } },
    { id: 'vigt', n: 'Þyngd', p: KVID, hl: -90, sv: 'blettur', d: 10, m: 'Þyngist um 1 til 3 kg', an: { h: 'Insúlín geymir orku', x: 'Insúlín lætur frumurnar taka upp sykur og fitu og geyma.', b: 'Gu 943' }, med: { h: 'Meira insúlín, meiri forði', x: 'Með meira insúlíni geymir líkaminn meira af orkunni sem fitu. Lyfið eykur líka matarlyst.', b: 'GG 1256; RD 417' } },
  ],
  auka: [
    { id: 'blodsykur', n: 'Blóðsykurfall', p: HOFUD, alv: true, tala: '38 af 100 á sex árum', hopur: '6.033 manns með sykursýki 2. Borið saman við linagliptín, sem 11 af 100 fengu blóðsykurfall á. Ekki lyfleysa.', rh: ['glimcarolina'], h: 'Insúlín losnar þótt sykurinn sé lágur', x: 'Skjálfti, sviti og rugl eru fyrstu merkin. Alvarlegt fall getur valdið meðvitundarleysi. Áfengi og léleg nýrnastarfsemi auka hættuna.', b: 'GG 1256; RD 417', r: ['glimcarolina'] },
    { id: 'alvarlegt', n: 'Alvarlegt blóðsykurfall', p: HOFUD, alv: true, tala: '2,2 af 100 á fimm árum', hopur: 'Um 5.000 manns á metformíni sem fengu eitt af fjórum lyfjum til viðbótar. Með sitagliptíni var talan 0,7 af 100. Ekki lyfleysa.', rh: ['glimgrade'], h: 'Þarf hjálp annarra', x: 'Þá getur fólk ekki bjargað sér sjálft og þarf sykur frá öðrum.', r: ['glimgrade'] },
    { id: 'vigt', n: 'Þyngdaraukning', kort: 'vigt', tala: '1 til 3 kg', h: 'Algengt', x: 'Þetta fylgir því að blóðsykurinn kemst betur í lag.', b: 'GG 1256' },
    { id: 'magi', n: 'Ógleði og magaóþægindi', p: MAGI, tala: 'Um 3 af 100', h: 'Sjaldgæft', x: 'Magaóþægindi koma fyrir hjá fáum á súlfónýlúrealyfjum.', b: 'RD 417' },
    { id: 'hud', n: 'Útbrot og ofnæmi', p: [0.6, 1.5, 0.6], tala: 'Sjaldgæft', h: 'Húðin bregst við', x: 'Ofnæmisútbrot geta komið. Sjaldan skemmist beinmergur.', b: 'GG 1256; RD 417' },
  ],
  spurn: [
    { q: 'Hvar sest glímepíríð?', o: ['Á SUR1, við kalíumgöngin í betafrumunni', 'Á insúlínviðtakann', 'Á GLP-1-viðtakann', 'Í kjarna lifrarfrumna'], x: 'SUR1 situr utan um kalíumgöngin og lokar þeim.', b: 'GG 1255; RD 416' },
    { q: 'Hvað gerist þegar kalíumgöngin lokast?', o: ['Fruman afskautast, kalsíum fer inn og insúlín losnar', 'Fruman hvílist og losar ekkert', 'Glúkagon losnar', 'Insúlín brotnar niður'], x: 'Þetta er sama leið og sykurinn sjálfur notar með ATP.', b: 'Gu 945' },
    { q: 'Hvers vegna getur glímepíríð valdið blóðsykurfalli en semaglútíð síður?', o: ['Glímepíríð losar insúlín líka þegar sykurinn er lágur', 'Glímepíríð inniheldur insúlín', 'Semaglútíð hækkar blóðsykur', 'Glímepíríð stöðvar glúkagon alveg'], x: 'Lyfið lokar göngunum óháð sykrinum.', b: 'GG 1256' },
    { q: 'Hvaða hópur er í mestri hættu á blóðsykurfalli?', o: ['Eldra fólk með skerta nýrnastarfsemi', 'Ungt fólk sem hreyfir sig', 'Fólk sem borðar reglulega', 'Börn'], x: 'Lyfið og niðurbrotsefni þess safnast fyrir.', b: 'GG 1256; RD 417' },
  ],
}
