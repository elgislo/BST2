import type { Lyfjagogn } from '../gerd'
import { HJ } from '../gogn'

const LYF = '#ff8fb3'

export const dobutamin: Lyfjagogn = {
  id: 'dobutamin', n: 'Dóbútamín', efni: 'Dóbútamín', serheiti: ['Dobutrex'], flokkur: 'hjarta', lina: 'Hjartabilun', litur: LYF,
  systur: [['Dópamín'], 'GG 279'],
  ferd: [
    { id: 'aed', n: 'Í æð', h: 'Gefið með dreypi', x: 'Lyfið er aðeins gefið í æð, oftast á gjörgæslu. Það helmingast á um tveimur mínútum, svo áhrifin hverfa fljótt ef dreypið er stöðvað.', b: 'RD 204', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'hjarta', n: 'Hjarta', h: 'Sest á beta-1-viðtaka', x: 'Lyfið sest beint á viðtakana. Það losar ekki noradrenalín úr taugaendum.', b: 'GG 290', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hjartað slær kröftugar', x: 'Lyfið kveikir á beta-1-viðtökum hjartavöðvans. Fruman myndar meira cAMP og hver samdráttur verður sterkari. Hjartað dælir meira blóði í hverju slagi en púlsinn hækkar lítið.', b: 'GG 290, 804; RD 209', r: ['dobbygg'], an: ['Adrenalín herðir á hjartanu', 'Noradrenalín og adrenalín setjast á beta-1-viðtaka. Þá hækkar cAMP og hjartað dregst fastar saman.', 'GG 804'], smatt: [['Raunveruleg bygging beta-1-viðtaka úr kalkún með dóbútamíni.', ['dobbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'dobutamin', teg: 'orvi', skali: 0.86, y: 0.9, himna: 1.5, litir: ['#d0707c', '#6e2836', '#f4c4c8'], n: ['Beta-1-viðtaki úr kalkún', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Dóbútamín', 130], uti: 'Utan frumu', inni: 'Inni í hjartavöðvafrumu' },
  ahrif: [
    { id: 'daela', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], d: 9, m: 'Meira blóð í hverju slagi', an: { h: 'Hjartað dælir of litlu', x: 'Í bráðri hjartabilun dælir veikur hjartavöðvi of litlu blóði til líffæranna.', b: 'GG 804' }, med: { h: 'Styður blóðrásina í stuttan tíma', x: 'Lyfið er notað í nokkra daga eftir hjartaaðgerð eða í bráðri hjartabilun. Eftir um fjóra daga dregur úr áhrifunum því viðtakarnir hætta að svara jafn vel.', b: 'GG 290, 805' } },
    { id: 'aedar', n: 'Æðar', p: [0.9, 3.2, 0.3], hl: -90, lif: [], d: 8, m: 'Blóðþrýstingur breytist lítið', med: { h: 'Tveir hlutar vega hvor annan upp', x: 'Lyfið er blanda tveggja spegilmynda. Önnur þrengir æðar gegnum alfa-1-viðtaka. Hin hindrar það og víkkar æðar gegnum beta-2-viðtaka. Viðnámið í æðunum breytist því lítið.', b: 'GG 290' } },
  ],
  auka: [
    { id: 'taktur', n: 'Hjarta', p: HJ, alv: true, tala: 'Hjá sumum', h: 'Hraður hjartsláttur og aukaslög', x: 'Boð berast hraðar um AV-hnútinn. Hjá fólki með gáttatif geta sleglarnir þá farið að slá mjög hratt.', b: 'GG 290' },
    { id: 'surefni', n: 'Eftir hjartaáfall', p: [-0.35, 4.3, 0.5], tala: 'Áhætta', h: 'Hjartað þarf meira súrefni', x: 'Kröftugri samdráttur eykur súrefnisþörfina. Það getur stækkað skemmdina eftir hjartaáfall.', b: 'GG 290, 809' },
  ],
  spurn: [
    { q: 'Hvers vegna slær hjartað kröftugar af dóbútamíni?', o: ['Beta-1-viðtakar auka cAMP í hjartavöðvanum', 'Lyfið losar noradrenalín', 'Lyfið lokar kalsíumgöngum', 'Lyfið hægir á gangráðnum'], x: 'Lyfið sest beint á viðtakana.', b: 'GG 290, 804' },
    { q: 'Hvers vegna breytist blóðþrýstingurinn lítið?', o: ['Önnur spegilmyndin þrengir æðar en hin víkkar þær', 'Lyfið fer ekki í æðarnar', 'Nýrun bæta það upp', 'Lyfið brotnar strax niður'], x: 'Áhrifin vega hvort annað upp.', b: 'GG 290' },
    { q: 'Hvers vegna er dóbútamín aðeins notað í nokkra daga?', o: ['Viðtakarnir hætta að svara jafn vel', 'Það skemmir lifrina', 'Það er of dýrt', 'Það veldur fíkn'], x: 'Eftir um fjóra daga dregur úr áhrifunum.', b: 'GG 805' },
  ],
}
