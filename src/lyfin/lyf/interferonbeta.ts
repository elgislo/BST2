import { ENNI, HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ff9a4a', R1 = '#5f8fd0', R2 = '#58b0a0', TB = '#6fc4f0', VCAM = '#7ee0a0'
const ADV = '1.012 manns með MS í 48 vikur. Annar hópurinn fékk langvirka gerð á tveggja vikna fresti og hinn lyfleysu.'

export const interferonbeta: Lyfjagogn = {
  id: 'interferonbeta', n: 'Interferón beta', efni: 'Interferón beta', serheiti: ['Avonex', 'Rebif'], flokkur: 'heili', lina: 'MS', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð eða vöðvi', h: 'Sprautað inn', x: 'Interferón beta er prótein og myndi meltast í maga. Það er gefið frá annan hvern dag upp í á tveggja vikna fresti, eftir gerð.', b: 'RD 73, 74; GG 1026', r: ['ifnadv'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Af langvirku gerðinni er mest í blóði eftir 1 til 1,5 dag.', ['ifnkin']),
    { id: 'frumur', n: 'Frumurnar', h: 'Finnur viðtakann', x: 'Viðtakinn IFNAR er á frumum um allan líkamann. Þess vegna verða áhrifin og aukaverkanirnar víða.', b: 'Ja 122', vegur: 'vefir', merki: 'Frumur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nidur', n: 'Niðurbrot', h: 'Horfið á nokkrum dögum', x: 'Lyfið brotnar niður í amínósýrur eins og önnur prótein. Langvirka gerðin helmingast á 2 til 3 dögum.', b: 'RD 74', r: ['ifnkin'], vegur: 'hjarta', merki: 'Blóðrás', fra: 'virkt', til: 'ovirkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'vefur', sena: 'Vidtakinn', horn: { fra: [1.2, 0.8, 14], a: [0.45, 0, 0] }, h: 'Lyfið tengir hlutana saman', x: 'Interferón sest á milli IFNAR1 og IFNAR2. Þegar þeir mætast fer boð inn í frumuna.', b: 'Ja 122', r: ['ifnbygg'], an: ['Viðtaki í tveimur hlutum', 'IFNAR1 og IFNAR2 fljóta hvor í sínu lagi í himnunni. Líkaminn býr sjálfur til interferón beta þegar veira sýkir frumu.', 'Ja 109, 122', ['ifnbygg']], lykill: [[R1, 'IFNAR1'], [R2, 'IFNAR2'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Viðtakinn og interferón beta eru raunverulegar byggingar úr mönnum, lagðar saman eftir skyldu interferóni. Neðsti hlutinn er teiknaður.', ['ifnbygg', 'ifnb1au1']]] },
    { t: 'Boðið', g: 'vefur', sena: 'Bodid', horn: { fra: [1.4, 1.2, 14.5], a: [0.45, 0, 0] }, ked: 'bod', h: 'Boðið nær til genanna', x: 'Frumurnar smíða þá efni sem draga úr bólgu. Þær mynda líka minna af IL-1β.', b: 'Ja 122, 712', r: ['ifnmek'], an: ['Genin fá ekkert boð', 'Kínasarnir undir himnunni eru óvirkir og STAT er laust í umfryminu.', 'Ja 109, 110'], lykill: [[LYF, 'Lyfið', { medLyfi: true }], ['#9478d8', 'JAK-kínasar'], ['#4fa8a4', 'STAT'], ['#ffe070', 'Fosfat', { medLyfi: true }]], smatt: 'Á myndinni parast tvö STAT1. Í raun parast oftast STAT1 og STAT2 með þriðja próteininu, IRF9.' },
    { t: 'Æðaveggurinn', g: 'vefur', sena: 'Throskuldur', horn: { fra: [1.3, 1, 13], a: [0.4, 0, 0] }, ked: 'vegg', h: 'Færri komast inn í heilann', x: 'T-frumur losa minna af ensímum sem opna þeim leið. Festan VCAM losnar líka af æðinni og sest á þær.', b: 'GG 1026', r: ['ifnvcam', 'ifnyfir'], an: ['T-frumur brjótast í gegn', 'Æðar í heila eru mjög þéttar. Í MS festast ræstar T-frumur á veggnum og smeygja sér út í heilavefinn.', 'Ja 666', ['ifnmek']], lykill: [[TB, 'T-fruma'], [VCAM, 'VCAM'], ['#b88ad8', 'Stjarnfruma'], ['#b8903f', 'Mýli']], smatt: [['Lyfið verkar á marga vegu. Ekki er vitað hver þeirra skiptir mestu.', ['ifnmek']]] },
    { t: 'Taugin', g: 'vefur', sena: 'Myli', horn: { fra: [1.2, 0.9, 14.5], a: [0.45, -0.25, 0] }, ked: 'myli', h: 'Færri köst', x: 'Köstin voru 0,26 á ári á langvirku gerðinni en 0,40 á lyfleysu.', r: ['ifnadv'], an: ['Árás á mýlið', 'Mýli einangrar taugasíma svo boðin berist hratt. Þar sem það skemmist hægir á boðunum eða þau stöðvast.', '235; Ja 666'], lykill: [['#c89a4a', 'Mýli'], ['#ffe27a', 'Taugaboð'], ['#6fc4f0', 'Eitilfruma']], smatt: 'Einfölduð mynd af einum taugasíma í miðtaugakerfinu.' },
    { t: 'Vikurnar', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Svarið endist lengur en lyfið', hluti: 'Vikur', timi: { eining: 'vika', max: 8, bil: [
      { fra: 0, x: 'Lyfið seytlar úr húðinni í blóðið. Flensueinkenni standa oftast í allt að sólarhring.', r: ['ifnkin', 'ifnflensa'], lysa: [{ id: 'hjarta', texti: 'Berst í blóðið', hlid: 90 }] },
      { fra: 1, x: 'Lyfið er næstum horfið en frumurnar svara enn. Svarið endist í 10 til 14 daga.', r: ['ifnkin'], lysa: [{ id: 'hjarta', texti: 'Lítið eftir af lyfinu', hlid: 90 }] },
      { fra: 2, x: 'Næsta sprauta kemur þegar svarið er að fjara út. Lyfið safnast ekki upp.', r: ['ifnkin'], lysa: [{ id: 'hjarta', texti: 'Ný sprauta', hlid: 90 }] },
    ] }, smatt: 'Hér er miðað við langvirku gerðina. Kúrfurnar eru einfaldaðar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    bod: [['Ekkert interferón er á viðtakanum.', 'JAK-kínasarnir eru óvirkir.', 'STAT er laust í umfryminu.', 'Genin bíða.'], ['Interferón dregur viðtakann saman.', 'JAK-kínasar festa fosfat á STAT.', 'STAT parast og fer í kjarnann.', 'Mörg gen kveikja á sér.']],
    vegg: [['Ræst T-fruma rúllar eftir veggnum.', 'Hún festist á VCAM.', 'Hún opnar sér leið með ensímum.', 'Hún ræðst á mýlið.'], ['VCAM losnar af veggnum.', 'Það sest á T-frumurnar í blóðinu.', 'Þær festast síður.', 'Færri ná til taugarinnar.']],
    myli: [['Eitilfrumur komast úr blóði að taugasímanum.', 'Þær ráðast á mýlið.', 'Taugaboðin hægja á sér.', 'Einkenni kastsins koma fram.'], ['Færri T-frumur komast í heilann.', 'Þær losa minna af bólguefnum.', 'Mýlið helst oftar heilt.', 'Köstin verða færri.']],
  },
  ahrif: [
    { id: 'heili', n: 'MS með köstum', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], d: 8, m: 'Nokkru færri köst', an: { h: 'Köst og hlé', x: 'Einkenni koma í köstum og ganga til baka að hluta eða öllu leyti.', b: 'Ja 666' }, med: { h: 'Hóflegur munur', x: 'Á tveimur árum fengu um 16% færri kast en á lyfleysu. Mörg nýrri lyf fækka köstum meira.', b: 'RD 529', r: ['ifnnet'] } },
    { id: 'fyrsta', n: 'Eftir fyrsta kast', p: [-0.35, 7.2, 0.6], hl: -90, lif: ['heili'], d: 8, m: 'Næsta kasti seinkar', an: { h: 'Fyrsta kastið verður oft að MS', x: 'Af hverjum 100 á lyfleysu fengu 45 annað kast innan tveggja ára.', r: ['ifnben'] }, med: { h: 'Hættan um helmingi minni', x: 'Eftir 11 ár voru köstin enn aðeins færri hjá þeim sem byrjuðu strax. Fötlun var svipuð í báðum hópum.', r: ['ifnben', 'ifnben11'] } },
    { id: 'maena', n: 'Síversnandi MS', p: [0, 4.6, -0.2], hl: 100, sv: 'taugar', m: 'Hægir ekki á', an: { h: 'Færnin minnkar jafnt og þétt', x: 'MS með köstum getur breyst í síversnandi MS með tímanum.', b: 'Ja 666', r: ['ifnspms'] }, med: { h: 'Fötlun jókst jafn mikið', x: 'Þannig var það eftir þrjú ár í fimm rannsóknum á 3.122 manns. Köstin voru þó aðeins færri.', r: ['ifnspms'] } },
    { id: 'veirur', n: 'Veiruvarnir', p: [0.75, 3.9, 0.5], hl: 80, sv: 'blettur', d: 9, m: 'Frumur búast til varnar', an: { h: 'Interferón er viðvörun', x: 'Sýkt fruma losar það og nágrannarnir búa sig undir veiruna.', b: 'Ja 122; RD 249' }, med: { h: 'Sama viðvörun án veiru', x: 'Lyfið kveikir á sömu genum. Þess vegna líður fólki oft eins og það sé með flensu.', b: 'Ja 122', r: ['ifnyfir'] } },
  ],
  auka: [
    { id: 'rodi', n: 'Roði á stungustað', p: [0.3, 1.5, 0.9], ley: 7, lyf: 61, hopur: ADV, rh: ['ifnadv'], h: 'Húðin bólgnar þar sem sprautað er', x: 'Lyfið liggur undir húðinni í dálítinn tíma. Þar kveikir það á bólgu í kring.', r: ['ifnflensa'], yfir: 'Oft. Roðinn minnkar yfirleitt eftir þrjá mánuði.', ry: ['ifnflensa'] },
    { id: 'flensa', n: 'Flensueinkenni', p: HOFUD, ley: 13, lyf: 46, hopur: ADV, rh: ['ifnadv'], h: 'Standa í allt að sólarhring', x: 'Hiti, hrollur og beinverkir. Líkaminn heldur að veira sé á ferð.', b: 'Ja 122', r: ['ifnflensa'], yfir: 'Oft. Einkennin minnka yfirleitt eftir þrjá mánuði.', ry: ['ifnflensa'] },
    { id: 'hiti', n: 'Hiti', p: ENNI, ley: 15, lyf: 44, hopur: ADV, rh: ['ifnadv'], h: 'Hluti af flensueinkennunum', x: 'Íbúprófen dró úr þeim í rannsókn á eldri gerð lyfsins.', r: ['ifnibu'] },
    { id: 'hofud', n: 'Höfuðverkur', p: [0.35, 7.3, 0.6], ley: 33, lyf: 44, hopur: ADV, rh: ['ifnadv'], h: 'Algengur í báðum hópum', x: 'Þriðjungur fékk hann líka á lyfleysu.', r: ['ifnadv'] },
    { id: 'lifur', n: 'Hækkað lifrargildi', p: [-0.55, 2.7, 0.8], ley: 3, lyf: 6, hopur: ADV, rh: ['ifnadv'], h: 'Oftast vægt', x: 'Örfá dæmi eru um lifrarbilun. Þess vegna er fylgst með blóðprufum.', r: ['ifnlifur'] },
    { id: 'motefni', n: 'Mótefni gegn lyfinu', p: [-0.95, 0.6, 0.1], tala: '2 til 53 af 100', hopur: 'Mjög misjafnt eftir gerð lyfsins. Minnst þegar interferón beta-1a er gefið í vöðva.', rh: ['ifnnab'], h: 'Geta gert lyfið óvirkt', x: 'Ónæmiskerfið lærir að þekkja lyfið og mótefnin loka því.', r: ['ifnnab'] },
    { id: 'tunglyndi', n: 'Þunglyndi', p: [-0.3, 7.3, 0.6], ley: 4, lyf: 4, hopur: ADV, rh: ['ifnadv'], h: 'Óvíst hvort lyfið á sök', x: 'Þunglyndi er algengt í MS. Sumar rannsóknir tengja það við lyfið í byrjun, helst hjá þeim sem hafa fengið það áður.', r: ['ifnthung'] },
    { id: 'tma', n: 'Blóðtappar í smáæðum nýrna', p: [0.55, 1.9, -0.1], alv: true, tala: 'Örfá tilfelli', hopur: 'Tilkynningar til lyfjayfirvalda og lýsingar lækna.', rh: ['ifntma'], h: 'Getur komið eftir mörg ár', x: 'Nýrun skemmast og blóðþrýstingur rýkur upp. Áður getur þrýstingurinn hafa hækkað hægt í nokkra mánuði.', r: ['ifntma'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], tala: 'Engin aukin hætta sást', hopur: '948 þunganir. Fæðingargallar voru um 2 af 100 lifandi fæddum börnum, svipað og almennt gerist.', rh: ['ifnmed'], h: 'Fósturlát voru ekki heldur fleiri', x: 'Um 11 af 100 misstu fóstur, sem er innan þess sem er algengt.', r: ['ifnmed'] },
  ],
  spurn: [
    { q: 'Hvað gerist þegar interferón beta sest á viðtakann?', o: ['IFNAR1 og IFNAR2 dragast saman', 'Göng opnast fyrir natríum', 'Viðtakinn dettur úr himnunni', 'Fruman deyr strax'], x: 'Þá kveikja JAK-kínasar á STAT, sem fer með boðið í kjarnann.', b: 'Ja 122' },
    { q: 'Hvers vegna fær fólk flensueinkenni af lyfinu?', o: ['Interferón er viðvörun líkamans um veirur', 'Lyfið inniheldur flensuveiru', 'Það kælir líkamann', 'Það stíflar nefið'], x: 'Lyfið kveikir á sömu genum og veirusýking.', b: 'Ja 122' },
    { q: 'Hvernig ver lyfið heilann í MS?', o: ['Færri T-frumur komast út um æðavegginn', 'Það smíðar nýtt mýli', 'Það drepur allar B-frumur', 'Það sest á mýlið og hylur það'], x: 'T-frumurnar festast síður á æðaveggnum.', b: 'GG 1026', r: ['ifnmek'] },
    { q: 'Hvernig getur lyfið hætt að virka?', o: ['Líkaminn myndar mótefni gegn því', 'Lifrin hættir að framleiða það', 'Mýlið verður of þykkt', 'Viðtakinn breytist í jónagöng'], x: 'Hættan er mismikil eftir gerð lyfsins.', r: ['ifnnab'] },
  ],
}
