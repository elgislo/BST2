import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffc070'

export const azatioprin: Lyfjagogn = {
  id: 'azatioprin', n: 'Azatíóprín', efni: 'Azatíóprín', serheiti: ['Imurel', 'Imuran'], flokkur: 'gigt', lina: 'Líffæraígræðsla', litur: LYF,
  form: { forlyf: 'Azatíóprín', virkt: '6-merkaptópúrín', ovirkt: 'Óvirkt niðurbrotsefni' },
  ferd: [
    { ...munnur('Tafla', 'Lyfið er forlyf. Það frásogast vel og nær hæsta gildi í blóði eftir eina til tvær klukkustundir.'), b: 'GG 1013; RD 137' },
    { id: 'lifur', n: 'Blóð og lifur', h: 'Verður að 6-merkaptópúríni', x: 'Glútaþíon og önnur svipuð efni klippa hluta af sameindinni. Eftir verður 6-merkaptópúrín (6-MP). Azatíóprín sjálft er horfið úr blóðinu á um tíu mínútum.', b: 'GG 1013', vegur: 'lifur', fra: 'forlyf', til: 'virkt', lif: ['lifur'] },
    hjarta(' 6-MP fer inn í frumur um allan líkamann, líka rauð blóðkorn.'),
    { id: 'frumur', n: 'Inni í frumunni', h: 'Þrjár leiðir', x: 'HGPRT breytir 6-MP í falskt gúanín, sem vinnur verkið. TPMT og xantínoxídasi gera það óvirkt. Nýrun skipta litlu máli fyrir áhrifin.', b: 'GG 1013, 1358', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: SMA },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'TPMT slekkur á lyfinu', x: 'Ef HGPRT nær 6-MP verður það að fölsku gúaníni sem fer inn í DNA og stöðvar skiptingu eitilfrumna. Ef TPMT nær því fyrst setur það metýlhóp á brennisteininn og efnið verður óvirkt. Um 1 af hverjum 300 hefur ekkert virkt TPMT. Þá fer allt lyfið í virku leiðina og beinmergurinn skemmist.', b: 'GG 139, 158, 1013, 1702', r: ['tpmtbygg'], an: ['Eitilfrumur skipta sér', 'Þegar ónæmissvar fer af stað skipta T- og B-frumur sér hratt. Lyfið hittir frumur sem eru að skipta sér, svo bæði frumubundið svar og mótefni minnka.', 'RD 354'], smatt: [['Raunveruleg bygging TPMT úr mús með 6-merkaptópúríni. Þetta er ekki azatíóprín sjálft heldur efnið sem það verður að. Hjálparsameindinni er sleppt.', ['tpmtbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'azatioprin', teg: 'kyrr', skali: 1, y: 0.1, litir: ['#8fb08a', '#34502e', '#d4e6cc'], n: ['TPMT', [0.75, 1.35, 0.4], 60], inn: [LYF, '6-MP'], lyf: ['6-MP, ekki azatíóprín', -110] },
  ahrif: [
    { id: 'nyru', n: 'Ígrætt líffæri', p: [0.55, 2.35, 0.1], hl: 70, lif: ['nyru'], d: 8, m: 'Minni höfnun', an: { h: 'Höfnun', x: 'T-frumur þekkja ígrætt líffæri sem framandi og ráðast á það.', b: 'GG 1006' }, med: { h: 'Gerði ígræðslu mögulega', x: 'Lyfið kom fram árið 1961 og átti stóran þátt í að hægt varð að græða nýru milli fólks.', b: 'GG 1013' } },
    { id: 'hendur', n: 'Liðir', p: [2.3, -0.75, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Liðagigt', x: 'Ónæmiskerfið ræðst á liðhimnuna og liðirnir skemmast.', b: 'RD 351' }, med: { h: 'Þegar annað dugar ekki', x: 'Lyfið er notað við liðagigt þegar önnur lyf hafa ekki dugað.', b: 'RD 352; GG 1013' } },
    { id: 'tharmar', n: 'Þarmar', p: [-0.98, 1.1, 0.5], hl: -80, lif: [], d: 9, m: 'Bólgan helst niðri', an: { h: 'Bólga í þörmum', x: 'Við Crohns-sjúkdómi og sáraristilbólgu koma bólgan og sárin í köstum.', b: 'GG 1357' }, med: { h: 'Heldur bólgunni niðri', x: 'Lyfið hjálpar til að halda sjúkdómnum rólegum. Það virkar á vikum til mánuðum, svo önnur lyf eru notuð í bráðu kasti.', b: 'GG 1357' } },
  ],
  auka: [
    { id: 'mergur', n: 'Beinmergur', p: [-0.95, 0.6, 0.1], tala: 'Algengt', h: 'Færri hvít blóðkorn', x: 'Þetta er helsta aukaverkunin. Blóðflögum getur líka fækkað. Fylgst er með blóðkornunum í blóðprufum.', b: 'GG 1013, 1014; RD 354' },
    { id: 'tpmt', n: 'Ekkert TPMT', kort: 'mergur', alv: true, tala: '1 af 300', h: 'Erfðir ráða', x: 'Hjá þeim sem erfa tvö óvirk eintök af geninu safnast virku efnin upp. Hægt er að kanna genið áður en lyfið er gefið.', b: 'GG 139, 158; RD 160' },
    { id: 'allop', n: 'Með allópúrínóli', kort: 'mergur', alv: true, tala: 'Milliverkun', h: 'Niðurbrotið stíflast', x: 'Allópúrínól lokar xantínoxídasa, einni af leiðunum sem gera 6-MP óvirkt. Þá safnast lyfið upp og mergurinn bælist meira.', b: 'GG 997, 1014; RD 139' },
    { id: 'magi', n: 'Meltingarvegur', p: MAGI, tala: 'Tíðni ekki gefin upp', h: 'Ógleði og uppköst', x: 'Útbrot geta líka komið.', b: 'RD 354' },
    { id: 'lifur', n: 'Lifur', p: [-0.55, 2.7, 0.8], tala: 'Sjaldgæft', h: 'Lifrin getur skaddast', x: 'Lifrarbólga með gallteppu er sjaldgæf en alvarleg. Brisbólga er líka þekkt.', b: 'GG 1014, 1358' },
    { id: 'syking', n: 'Sýkingar', p: [0, 5.9, 0.6], tala: 'Tíðni ekki gefin upp', h: 'Ónæmiskerfið er dempað', x: 'Hlaupabóla og áblástur eru dæmi um veirusýkingar sem verða algengari.', b: 'GG 1014' },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], alv: true, tala: 'Áhætta', h: 'Fóstrið skiptir sér hratt', x: 'Snemma á meðgöngu getur lyfið valdið fósturgöllum en oftar fósturláti.', b: 'RD 741' },
  ],
  spurn: [
    { q: 'Hvaða efni verður azatíóprín að í líkamanum?', o: ['6-merkaptópúrín', 'Mýkófenólsýra', 'Metótrexat', 'Allópúrínól'], x: 'Glútaþíon klippir hluta af sameindinni.', b: 'GG 1013' },
    { q: 'Hvað gerir ensímið TPMT við 6-MP?', o: ['Gerir það óvirkt', 'Breytir því í falskt gúanín', 'Flytur það inn í kjarnann', 'Brýtur niður DNA'], x: 'Það setur metýlhóp á efnið.', b: 'GG 139' },
    { q: 'Af hverju eykur allópúrínól áhrif azatíópríns?', o: ['Það lokar xantínoxídasa sem brýtur 6-MP niður', 'Það virkjar TPMT', 'Það eykur frásog úr görninni', 'Það sest á sama viðtaka'], x: 'Niðurbrotið hægist og efnið safnast upp.', b: 'GG 1014; RD 139' },
  ],
}
