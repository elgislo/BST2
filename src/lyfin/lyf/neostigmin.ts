import { KVID, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#7fd4a0', VODVI: [number, number, number] = [0.6, 5.6, 0.4]

export const neostigmin: Lyfjagogn = {
  id: 'neostigmin', n: 'Neostigmín', efni: 'Neostigmín', serheiti: [], flokkur: 'verkir', lina: 'Vöðvaslökun eftir svæfingu og vöðvaslensfár', litur: LYF,
  systur: [['Pýridóstigmín'], 'RD 190'],
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Oftast gefið í æð', x: 'Neostigmín ber fasta jákvæða hleðslu. Það kemst því illa í gegnum þarmavegginn og inn í heilann. Í töflu þarf margfalt meira af því en í æð.', b: 'GG 247; RD 190, 193', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið verkar mest á mótin þar sem taugar mæta vöðvum.'),
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á 1 til 2 tímum', x: 'Ensím í blóðinu brjóta lyfið niður. Leifarnar og stór hluti lyfsins fara óbreytt út með þvagi.', b: 'GG 247; RD 140', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Ensímið situr fast um stund', x: 'Neostigmín sest í sömu gróf og asetýlkólín. Ensímið klippir lyfið, en hluti þess situr eftir á seríni í hvarfstaðnum. Asetýlkólín losnar þaðan á broti úr sekúndu, en lyfjahlutinn á mínútum. Á meðan klippir ensímið ekki asetýlkólín.', b: 'GG 241; RD 193', an: ['Ensímið stöðvar boðin', 'Asetýlkólínesterasi klippir asetýlkólín um leið og það hefur skilað boðinu. Þannig verður hvert boð stutt.', 'RD 193'], smatt: [['Myndin sýnir dónepezíl, ekki neostigmín. Engin bygging er til með neostigmíni, svo hér er raunveruleg bygging ensímsins úr mönnum með dónepezíli, skorin í tvennt. Neostigmín festist við serínið í hvarfstaðnum, en það sést ekki á myndinni.', ['donbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'donepezil', teg: 'ensim', skali: 1.04, litir: ['#5fa08c', '#23554a', '#bfe6da'], n: ['Asetýlkólínesterasi', [1.75, 1.75, 0.4], 50], inn: ['#7fe0c0', 'Asetýlkólín'], ut: ['#e8895a', 'Kólín og asetat'], lyf: ['Dónepezíl, ekki neostigmín', -120], fra: [-2.9, 1.9, 0.8], til: [3.2, 0.2, 0.9] },
  ahrif: [
    { id: 'vodvar', n: 'Vöðvar eftir svæfingu', p: VODVI, hl: 90, lif: [], d: 8, m: 'Vöðvarnir fá kraftinn aftur', an: { h: 'Vöðvaslakandi lyf sitja á viðtökunum', x: 'Í svæfingu eru oft gefin lyf sem stífla nikótínviðtaka á vöðvunum. Öndunarvöðvarnir þurfa að ná styrk aftur eftir aðgerðina.', b: 'RD 188, 189' }, med: { h: 'Asetýlkólín finnur lausa viðtaka', x: 'Asetýlkólínið endist lengur og dreifist víðar um bilið milli taugar og vöðva. Það hittir þá frekar viðtaka sem er laus. Lyfið hjálpar ekki gegn vöðvaslakandi lyfjum sem afskauta vöðvann, heldur eykur áhrif þeirra. Í yfirliti yfir 41 rannsókn losaði sugammadex miðlungs djúpa vöðvaslökun um sex sinnum hraðar en neostigmín. Eftir neostigmín voru hægur hjartsláttur og eftirstandandi slappleiki algengari.', b: 'RD 189; GG 246', r: ['neosug'] } },
    { id: 'slen', n: 'Vöðvaslensfár', p: [0.2, 6.85, 0.75], hl: -90, lif: [], m: 'Augnlokin síga síður', an: { h: 'Mótefni á viðtökunum', x: 'Í vöðvaslensfári ræðst ónæmiskerfið á nikótínviðtakana. Vöðvarnir þreytast fljótt, augnlokin síga og fólk sér tvöfalt.', b: 'RD 195' }, med: { h: 'Fleiri boð komast í gegn', x: 'Asetýlkólínið nær til viðtakanna sem eftir eru. Ef of fáir eru eftir hættir lyfið að duga.', b: 'RD 196' } },
    { id: 'tharmar', n: 'Þarmar', p: KVID, hl: 90, lif: [], m: 'Þarmarnir hreyfast', an: { h: 'Þarmarnir stöðvast', x: 'Eftir aðgerð geta þarmarnir hætt að hreyfast og kviðurinn þanist út.', b: 'GG 250' }, med: { h: 'Hreyfingin fer af stað', x: 'Asetýlkólín frá sefkerfinu verkar lengur á þarmavegginn og hann herpist.', b: 'GG 246, 250' } },
  ],
  auka: [
    { id: 'hjarta', n: 'Hægur hjartsláttur', p: HJ, alv: true, tala: 'Ef atrópín er ekki gefið með', h: 'Flökkutaugin verður of sterk', x: 'Asetýlkólín safnast líka fyrir við hjartað og hægir á því. Þess vegna er atrópín eða skylt lyf gefið með neostigmíni eftir aðgerð.', b: 'GG 234; RD 189' },
    { id: 'munnur', n: 'Munnvatn og slím', p: MUNN, tala: 'Ef atrópín er ekki gefið með', h: 'Kirtlarnir losa meira', x: 'Kirtlar í munni, berkjum og þörmum fá boð með asetýlkólíni. Þeir losa meira þegar það endist lengur, og berkjurnar geta herpst.', b: 'GG 246' },
    { id: 'magi', n: 'Kviðverkir', p: KVID, tala: 'Þekkt aukaverkun', h: 'Þarmarnir herpast', x: 'Sömu áhrif og hjálpa þegar þarmarnir eru stopp geta valdið krampa og niðurgangi.', b: 'GG 246; RD 190' },
    { id: 'krisa', n: 'Kólínvirk krísa', p: VODVI, alv: true, tala: 'Of mikið af lyfinu', h: 'Vöðvarnir slakna aftur', x: 'Ef of mikið asetýlkólín hleðst upp slappast vöðvarnir í stað þess að styrkjast. Þetta líkist versnun á vöðvaslensfári, en þá hjálpar minna af lyfinu en ekki meira.', b: 'GG 251; RD 195' },
  ],
  spurn: [
    { q: 'Hvað gerir neostigmín við asetýlkólínesterasa?', o: ['Festist við hann og stöðvar hann í nokkrar mínútur', 'Eyðir honum varanlega', 'Býr til meira af honum', 'Stíflar nikótínviðtakann'], x: 'Hluti lyfsins situr á seríni í hvarfstaðnum þar til hann losnar.', b: 'RD 193' },
    { q: 'Af hverju fer neostigmín illa inn í heilann?', o: ['Það ber fasta jákvæða hleðslu', 'Það er of stórt prótein', 'Lifrin eyðir því strax', 'Það binst rauðum blóðkornum'], x: 'Hlaðin efni komast illa í gegnum fituríkar frumuhimnur.', b: 'RD 193; GG 247' },
    { q: 'Af hverju er atrópín gefið með neostigmíni eftir aðgerð?', o: ['Til að hjartað hægi ekki of mikið á sér', 'Til að vöðvarnir slakni', 'Til að lyfið endist lengur', 'Til að svæfingin haldist'], x: 'Atrópín lokar múskarínviðtökunum en ekki nikótínviðtökunum á vöðvunum.', b: 'GG 234; RD 189' },
  ],
}
