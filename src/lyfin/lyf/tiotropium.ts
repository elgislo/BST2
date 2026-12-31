import { HOFUD, KVID, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, SMA, THVAG } from '../gogn'

const LYF = '#4fd88a', ACH = '#ffd24a'
const SAMAN = 'Fólk með langvinna lungnateppu, úr 35 rannsóknum. 12.929 á lyfinu og 11.626 á lyfleysu.'

export const tiotropium: Lyfjagogn = {
  id: 'tiotropium', n: 'Tíótrópíum', efni: 'Tíótrópíum', serheiti: ['Spiriva'], flokkur: 'ondun', lina: 'Langvinn lungnateppa og astmi', litur: LYF,
  systur: [['Glýkópyrróníum', 'Úmeklidíníum', 'Aklidíníum', 'Ipratrópíum'], 'RD 184, 377; GG 226'],
  ferd: [
    { id: 'lungu', n: 'Lungu', h: 'Andað beint á staðinn', x: 'Um fimmtungur af duftinu nær lungunum. Hitt lendir í munni og koki.', r: ['tiopk'], vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['barki', 'lungu'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Hitt er gleypt en nýtist lítið', x: 'Sameindin er hlaðin og kemst illa gegnum frumuhimnur. Lítið fer því úr þörmum í blóðið.', b: 'GG 230; RD 377', r: ['tiopk'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', hlut: 0.9, lif: SMA },
    { ...hjarta(' Vegna hleðslunnar kemst það heldur ekki inn í heilann.', ['tioyfirlit']), h: 'Lítið fer í blóðið' },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Það sem fer í blóðið er lítið brotið niður. Nýrun skila því út nær óbreyttu.', r: ['tioyfirlit'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið lokar M3', x: 'Það situr djúpt í viðtakanum þar sem asetýlkólín sest annars. Vöðvinn fær þá ekki boð um að herpast.', b: 'GG 1044', r: ['tiobygg'], an: ['Asetýlkólín kveikir á M3', 'Taugar losa það við berkjurnar. Viðtakinn hækkar kalsíum í vöðvafrumunni og hún dregst saman.', 'GG 1044'], lykill: [[ACH, 'Asetýlkólín'], ['#ff8f7a', 'Boð um að herpast']], smatt: [['Raunveruleg bygging M3-viðtaka úr rottu með tíótrópíum.', ['tiobygg']]] },
    { t: 'Berkjan', g: 'vefur', sena: 'Taugin', horn: { fra: [0.8, 0.8, 14], a: [0.4, 0.1, 0] }, ked: 'taug', h: 'Berkjan víkkar', x: 'Slakinn í vöðvanum munar mest þar sem berkjan er þröng fyrir. Lyfið gerir ekki við skemmdir í lungunum.', b: 'GG 1045', an: ['Taug heldur vöðvanum spenntum', 'Seftaugakerfið sendir stöðugt væg boð. Í langvinnri lungnateppu er það stundum eini hluti þrengslanna sem hægt er að losa um.', 'GG 1044, 1045'], lykill: [[ACH, 'Asetýlkólín'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Taugin og viðtakarnir eru stækkuð.' },
    { t: 'Lásinn', g: 'vefur', sena: 'Lasinn', horn: { fra: [0.5, 0.8, 14], a: [0.4, 0.1, 0] }, h: 'Lyfið læsist í M3', x: 'Helmingur þess situr enn í M3 eftir meira en sólarhring. Úr M2 fer það mun fyrr. Þess vegna dugar einn skammtur á dag.', b: 'GG 231', r: ['tiolas', 'tiohradi'], an: ['Asetýlkólín stoppar stutt við', 'Á vöðvanum herpir það berkjuna. Á taugarendanum er M2 sem bremsar losun á meira asetýlkólíni.', 'GG 231; RD 377'], lykill: [[ACH, 'Asetýlkólín'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Báðir viðtakar eru teiknaðir eftir byggingu M3. Tíminn í M2 er valinn til skýringar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { taug: [['Boð berst niður taugina.', 'Asetýlkólín losnar við vöðvann.', 'Það sest á M3-viðtaka.', 'Vöðvinn herpist og berkjan þrengist.'], ['Boð berst niður taugina.', 'Asetýlkólín losnar eins og áður.', 'Lyfið situr á M3-viðtökunum.', 'Vöðvinn slakar á og berkjan víkkar.']] },
  mark: { skra: 'tiotropium', teg: 'blokki', skali: 1.05, y: 0.25, himna: 1.5, litir: ['#6f9ae0', '#2f4a8a', '#c2d6f4'], n: ['M3-viðtaki', [1.1, 0.75, 0.4], 60], inn: [ACH, 'Asetýlkólín'], ut: ['#ff8f7a', 'Boð um að herpast'], lyf: ['Tíótrópíum', -120], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu' },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.75, 4.1, 0.5], hl: -90, lif: ['lungu'], m: 'Færri versnanir', an: { h: 'Þrengslin aukast með árunum', x: 'Smáar berkjur bólgna og stífna í langvinnri lungnateppu. Versnun fylgir oft kvefi.', b: 'RD 379' }, med: { h: 'Einn af hverjum 16 slapp við versnun', x: 'Það var munurinn á lyfi og lyfleysu. Lungnastarfsemin batnaði en hélt áfram að dala jafnhratt í fjögurra ára rannsókn.', r: ['tiococh', 'tiouplift'] } },
    { id: 'areynsla', n: 'Áreynsla', p: [0.75, 3.2, 0.55], hl: 90, sv: 'blettur', d: 9, m: 'Meira úthald', an: { h: 'Loft lokast inni', x: 'Smáar berkjur falla saman í útöndun og lungun þenjast um of. Það versnar við áreynslu.', b: 'GG 1033' }, med: { h: 'Fólk hjólaði 21% lengur', x: 'Minna loft sat eftir í lungunum eftir sex vikur á lyfinu. Mæðin var líka minni.', b: 'GG 1045', r: ['tioaerf'] } },
    { id: 'munnur', n: 'Munnvatnskirtlar', p: MUNN, hl: 80, sv: 'blettur', d: 8, m: 'Minna munnvatn', an: { h: 'Asetýlkólín kveikir á munnvatni', x: 'M3-viðtakar eru líka í munnvatnskirtlum.', b: 'RD 166' }, med: { h: 'Munnurinn þornar', x: 'Hluti skammtsins sest í munninn. Þurrkurinn hverfur oft þótt fólk haldi áfram á lyfinu.', b: 'GG 230, 1045' } },
    { id: 'blodra', n: 'Þvagblaðra', p: [0, 0.35, 0.7], hl: 80, lif: ['thvagbladra'], m: 'Samdráttur getur veikst', an: { h: 'Asetýlkólín tæmir blöðruna', x: 'Það lætur vöðvann í blöðruveggnum dragast saman.', b: 'RD 166' }, med: { h: 'Sumum gengur verr að pissa', x: 'Það snertir helst eldra fólk og karla með stóran blöðruhálskirtil.', b: 'GG 1045', r: ['tiothvag'] } },
  ],
  auka: [
    { id: 'munnthurrkur', n: 'Munnþurrkur', p: MUNN, af: 1000, ley: 17, lyf: 40, hopur: SAMAN, rh: ['tiosaman'], h: 'Algengasta aukaverkunin', x: 'Lyfið lokar líka M3-viðtökum í munnvatnskirtlum. Í eldri heimild er talan 10 til 15 af 100.', b: 'GG 230, 1045', r: ['tiosaman'] },
    { id: 'haegd', n: 'Hægðatregða', p: KVID, af: 1000, ley: 16, lyf: 20, hopur: SAMAN, rh: ['tiosaman'], h: 'Þarmarnir hægja aðeins á sér', x: 'Asetýlkólín heldur þörmunum á hreyfingu. Lítið af lyfinu nær þangað, svo munurinn er lítill.', r: ['tiosaman'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, af: 1000, ley: 34, lyf: 37, hopur: SAMAN, rh: ['tiosaman'], h: 'Jafn algengur og á lyfleysu', x: 'Þegar tekið var tillit til tíma í rannsókn var enginn munur.', r: ['tiosaman'] },
    { id: 'thvag', n: 'Þvagteppa', kort: 'blodra', alv: true, af: 1000, ley: 3, lyf: 5, hopur: SAMAN, rh: ['tiosaman'], h: 'Blaðran tæmist ekki', x: 'Skyndileg þvagteppa er sár og þarf meðferð strax. Hættan virðist mest fyrst eftir að lyfið er byrjað.', b: 'GG 1045', r: ['tiosaman', 'tiothvag'] },
    { id: 'hjarta', n: 'Hjartaáföll og slag', p: HJ, alv: true, af: 1000, ley: 31, lyf: 27, hopur: SAMAN, rh: ['tiosaman'], h: 'Ekki algengari en á lyfleysu', x: 'Eldri samantekt vakti ótta um fleiri dauðsföll með einu innúðatækinu. Rannsókn á 17.135 manns fann svo engan mun á tækjunum.', r: ['tiococh', 'tiospir', 'tiosaman'] },
    { id: 'glaka', n: 'Gláka', p: [0.22, 6.75, 0.85], alv: true, af: 1000, ley: 3, lyf: 3, hopur: SAMAN, rh: ['tiosaman'], h: 'Ef duft eða úði fer í augað', x: 'Þá getur ljósopið víkkað og þrýstingur í auganu hækkað. Það hefur sést með skyldu lyfi, ípratrópíum.', b: 'GG 1045', r: ['tiosaman'] },
  ],
  spurn: [
    { q: 'Hvaða viðtaka á vöðvanum lokar tíótrópíum?', o: ['M3', 'Beta-2', 'CysLT1', 'H1'], x: 'Asetýlkólín kveikir á honum og vöðvinn herpist.', b: 'GG 1044' },
    { q: 'Hvers vegna dugar að taka tíótrópíum einu sinni á dag?', o: ['Það losnar mjög hægt af M3', 'Það safnast í fitu', 'Lifrin endurvinnur það', 'Það eyðir viðtökunum'], x: 'Helmingunartíminn á viðtakanum er meira en sólarhringur.', b: 'GG 231', r: ['tiolas'] },
    { q: 'Hvers vegna veldur tíótrópíum litlum sljóleika?', o: ['Það ber hleðslu og kemst ekki í heilann', 'Það er brotið niður í munni', 'Heilinn hefur enga M-viðtaka', 'Það örvar heilann'], x: 'Hlaðnar sameindir komast illa í gegnum himnur.', b: 'GG 225, 230' },
    { q: 'Hver er munurinn á tíótrópíum og salbútamóli?', o: ['Annað lokar viðtaka en hitt kveikir á viðtaka', 'Bæði kveikja á beta-2', 'Bæði loka M3', 'Annað er steri'], x: 'Salbútamól örvar beta-2 en tíótrópíum lokar M3. Bæði slaka á vöðvanum.', b: 'GG 1044, 1045' },
  ],
}
