import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#8fd0c8'

export const minoxidil: Lyfjagogn = {
  id: 'minoxidil', n: 'Mínoxídíl', efni: 'Mínoxídíl', serheiti: ['Regaine', 'Rogaine'], flokkur: 'hjarta', lina: 'Mjög háur blóðþrýstingur og hárlos', litur: LYF,
  ferd: [
    { ...munnur('Tafla við háþrýstingi', 'Taflan sogast vel upp úr þörmunum. Við hárlosi er lyfið borið á hársvörðinn í staðinn.'), b: 'GG 781; RD 368' },
    { id: 'lifur', n: 'Lifrin', h: 'Lítill hluti verður virkur', x: 'Mínoxídíl verkar ekki sjálft. Ensím í lifrinni, súlfótransferasi, setur á það súlfathóp og þá verður það virkt. Aðeins lítill hluti fer þessa leið. Mest af lyfinu er gert óvirkt á annan hátt.', b: 'GG 131, 781; RD 135', vegur: 'lifur', fra: 'ovirkt', til: 'virkt', hlut: 0.3, lif: ['lifur'] },
    hjarta(),
    { id: 'aedar', n: 'Slagæðlingar', h: 'Víkkar smáar slagæðar', x: 'Virka efnið opnar kalíumgöng í sléttum vöðvum í veggjum smárra slagæða. Vöðvinn slaknar og æðin víkkar. Það verkar nær ekkert á bláæðar. Áhrifin vara í sólarhring þótt lyfið hverfi fljótar úr blóðinu.', b: 'GG 781; RD 297', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'nyru', n: 'Út aftur', h: 'Um fimmtungur óbreyttur', x: 'Lifrin brýtur mest niður. Um 20% fara óbreytt út með þvagi.', b: 'GG 781', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Kalíumgöngin', g: 'mark', h: 'Kalíum lekur út og vöðvinn slaknar', x: 'Kalíumgöngin lokast þegar mikið er af ATP í frumunni. Opnari sest á stýrihluta ganganna og heldur þeim opnum. Kalíum fer út, fruman verður neikvæðari að innan og kalsíumgöng opnast síður. Án kalsíums slaknar vöðvinn.', b: 'GG 781; RD 62, 297', r: ['minbygg'], an: ['Vöðvinn í æðaveggnum herpist', 'Þegar kalsíum flæðir inn í sléttan vöðva dregst hann saman og æðin þrengist. Þröngar æðar hækka blóðþrýstinginn.', 'RD 292, 297'], smatt: [['Þetta er ekki mínoxídíl. Bygging með virka efni mínoxídíls er ekki til. Hér sést stýrihlutinn SUR2B úr mönnum með P1075, öðrum opnara sömu ganga, skyldum pínasidíli. Opnarar af ólíkri gerð setjast á sama stað.', ['minbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'minoxidil', teg: 'kyrr', skali: 0.8, y: 0, himna: 1.5, litir: ['#7cc4bc', '#245650', '#cdeae6'], n: ['SUR2B', [1.3, 1.6, 0.4], 60], inn: ['#ffd27f', 'ATP'], lyf: ['P1075, ekki mínoxídíl', -120], uti: 'Utan frumu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'thrystingur', n: 'Slagæðar', p: [0.9, 3.2, 0.3], hl: -90, lif: [], d: 9, m: 'Blóðþrýstingur lækkar', an: { h: 'Háþrýstingur sem lætur ekki undan', x: 'Hjá sumum lækkar þrýstingurinn ekki þótt önnur lyf séu reynd.', b: 'GG 781; RD 304' }, med: { h: 'Notað þegar annað bregst', x: 'Mínoxídíl er eitt öflugasta æðavíkkandi lyfið. Það er gefið með þvagræsilyfi og betablokka, því annars safnar líkaminn vatni og hjartað herðir á sér.', b: 'GG 781, 782; RD 297, 304' } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], d: 8, m: 'Hjartað svarar á móti', med: { h: 'Púlsinn hækkar', x: 'Þrýstinemar skynja lægri þrýsting og örva driftaugakerfið. Hjartað slær hraðar og kröftugar og dælir allt að þrefalt til fjórfalt meira blóði.', b: 'GG 781' } },
    { id: 'har', n: 'Hár', p: [0, 7.9, 0], hl: 90, sv: 'har', m: 'Meira hár', an: { h: 'Hárið þynnist', x: 'Hársekkir festast í hvíldarfasa og hárið verður þynnra.', b: 'RD 368' }, med: { h: 'Hárum fjölgaði meira en á lyfleysu', x: 'Borið á hársvörðinn breytist lyfið í virka efnið í hársekkjunum. Það gæti aukið blóðflæði til þeirra og ýtt þeim úr hvíld í vöxt. Í 8 rannsóknum á 1242 konum fjölgaði hárum meira á mínoxídíli en lyfleysu.', b: 'RD 368', r: ['minhar'] } },
  ],
  auka: [
    { id: 'bjugur', n: 'Fætur', p: [0.75, -7.6, 0.3], tala: 'Algengt', h: 'Bjúgur', x: 'Nýrun halda í salt og vatn, svo bjúgur myndast. Það getur verið mikið og þá þarf sterkt þvagræsilyf.', b: 'GG 781; RD 302' },
    { id: 'hjarta', n: 'Hjarta', p: HJ, alv: true, tala: 'Ef kransæðar eru þröngar', h: 'Hjartaöng og hjartabilun', x: 'Hraðari og kröftugri hjartsláttur eykur súrefnisþörf hjartans. Hjá fólki með þröngar kransæðar getur það valdið blóðþurrð. Hjá fólki með þykkan og stífan hjartavöðva getur hjartabilun komið fram.', b: 'GG 781, 782' },
    { id: 'gollurshus', n: 'Gollurshús', p: [0.1, 3.95, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Vökvi í gollurshúsi', x: 'Vökvi getur safnast kringum hjartað. Hann hverfur yfirleitt þegar hætt er á lyfinu.', b: 'GG 782' },
    { id: 'harvoxtur', n: 'Andlit og líkami', p: [0.1, 7.25, 0.7], tala: 'Algengt', h: 'Hárvöxtur', x: 'Við langa notkun taflna vex hár á andliti, baki, handleggjum og fótum, líklega af því kalíumgöngin opnast líka í hársekkjum.', b: 'GG 782; RD 297' },
    { id: 'harlos', n: 'Hársvörður', p: [0, 7.9, 0], tala: 'Algengt í byrjun', h: 'Hárlos fyrst', x: 'Gömul hár í hvíld detta fyrst af til að rýma fyrir nýjum. Því getur hárlos aukist fyrstu vikurnar.', b: 'RD 368' },
  ],
  spurn: [
    { q: 'Hvernig víkkar mínoxídíl æðar?', o: ['Það opnar kalíumgöng í sléttum vöðvum', 'Það lokar beta-viðtökum', 'Það hindrar ACE', 'Það losar köfnunarefnisoxíð'], x: 'Fruman verður neikvæðari að innan og kalsíum kemst síður inn.', b: 'GG 781; RD 297' },
    { q: 'Af hverju er mínoxídíl gefið með þvagræsilyfi og betablokka?', o: ['Annars safnast vatn og hjartað herðir á sér', 'Til að það frásogist betur', 'Svo það fari í hársekkina', 'Til að lifrin virki það'], x: 'Líkaminn svarar lægri þrýstingi.', b: 'GG 782; RD 304' },
    { q: 'Hvað þarf að gerast við mínoxídíl áður en það verkar?', o: ['Súlfathópur er settur á það', 'Það er klofið í tvennt', 'Það binst albúmíni', 'Nýrun virkja það'], x: 'Það gerist í lifrinni og í hársekkjunum.', b: 'GG 781; RD 368' },
  ],
}
