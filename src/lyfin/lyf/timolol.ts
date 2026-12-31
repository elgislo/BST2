import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ } from '../gogn'

const LYF = '#9fd0ff', ADR = '#ffd24a'
const AUGA: [number, number, number] = [0.2, 6.85, 0.75]

export const timolol: Lyfjagogn = {
  id: 'timolol', n: 'Tímólól', efni: 'Tímólól', serheiti: ['Timoptic'], flokkur: 'hud', lina: 'Gláka', litur: LYF, stadbundid: 'Lyfið á að verka í auganu',
  ferd: [
    { id: 'auga', n: 'Augað', h: 'Dropi í augað', x: 'Lyfið fer gegnum hornhimnuna að brárklökkunum sem búa til augnvökvann. Það byrjar að verka á um hálftíma og verkunin endist hálfan til heilan sólarhring.', b: 'GG 23, 319', vegur: 'nef', merki: 'Augað', fra: 'tafla', til: 'virkt', lif: [] },
    { id: 'nef', n: 'Táragöngin', h: 'Hluti rennur niður í nefið', x: 'Það sem ekki fer inn í augað rennur um táragöngin niður í nefið. Slímhúðin þar er full af æðum, svo lyfið fer beint í blóðið án þess að lifrin brjóti það fyrst niður.', b: 'GG 23, 326, 1774', vegur: 'nef', merki: 'Nefið', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Þannig getur augndropi haft áhrif á hjarta og lungu.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Adrenalín kemst ekki að', x: 'Tímólól sest í beta-viðtaka í brárklökkunum og stíflar þá. Þá myndast minni augnvökvi og þrýstingurinn í auganu lækkar. Lyfið hittir bæði beta-1- og beta-2-viðtaka.', b: 'GG 319, 326', r: ['timbygg'], an: ['Of hár þrýstingur í auganu', 'Augnvökvi myndast stöðugt og rennur út. Ef meira myndast en rennur burt hækkar þrýstingurinn og skemmir sjóntaugina með tímanum.', 'GG 319, 1787'], smatt: [['Raunveruleg bygging beta-2-viðtaka úr mönnum með tímólóli.', ['timbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'timolol', teg: 'blokki', skali: 0.95, y: 0.6, himna: 1.5, litir: ['#6fa8d8', '#2f5a8a', '#b8dcf5'], n: ['Beta-2-viðtaki', [1.2, 0.2, 0.4], 60], inn: [ADR, 'Adrenalín'], ut: ['#ffd84a', 'cAMP'], lyf: ['Tímólól', -120], uti: 'Utan frumu', inni: 'Inni í frumu', kol: LYF },
  ahrif: [
    { id: 'thrystingur', n: 'Augað', p: AUGA, hl: 80, lif: [], d: 8, m: 'Lægri þrýstingur í auganu', an: { h: 'Þrýstingurinn skemmir sjóntaugina', x: 'Hár þrýstingur í auganu þrýstir á sjóntaugina og sjónsviðið þrengist smám saman.', b: 'GG 1787' }, med: { h: 'Um 3,7 mmHg lægri', x: 'Samantekt 114 rannsókna á 20.275 manns: eftir þrjá mánuði lækkaði tímólól þrýstinginn um 3,7 mmHg meira en lyfleysa. Prostaglandínlyf eins og latanóprost lækkuðu hann aðeins meira.', r: ['timnet'] } },
    { id: 'sjaaldur', n: 'Sjáaldrið', p: [0.33, 6.9, 0.75], hl: -80, lif: [], m: 'Sjónin helst skýr', med: { h: 'Sjáaldrið breytist ekki', x: 'Lyfið breytir hvorki stærð sjáaldursins né getu augans til að stilla sig á nálæga hluti. Sjónin verður því ekki óskýr.', b: 'GG 319' } },
  ],
  auka: [
    { id: 'hjarta', n: 'Hjarta', p: HJ, tala: 'Ef mikið berst í blóðið', h: 'Hægari hjartsláttur', x: 'Lyfið sem berst í blóðið lokar beta-1-viðtökum í hjartanu. Hjá fólki með hægan hjartslátt eða hjartabilun getur það verið hættulegt.', b: 'GG 319, 326, 330' },
    { id: 'astmi', n: 'Berkjur', p: [-0.55, 4.45, 0.7], alv: true, tala: 'Hættulegt í astma', h: 'Berkjurnar þrengjast', x: 'Beta-2-viðtakar halda berkjunum víðum. Þegar lyfið lokar þeim geta berkjurnar þrengst hjá fólki með astma eða langvinna lungnateppu.', b: 'GG 319, 326, 330' },
  ],
  spurn: [
    { q: 'Hvernig lækkar tímólól þrýstinginn í auganu?', o: ['Minni augnvökvi myndast', 'Augnvökvinn rennur greiðar út', 'Sjáaldrið þrengist', 'Augað minnkar'], x: 'Beta-viðtakar í brárklökkunum eru lokaðir.', b: 'GG 326' },
    { q: 'Hvers vegna getur augndropi haft áhrif á hjartað?', o: ['Lyfið rennur í nefið og fer þaðan beint í blóðið', 'Augað er tengt hjartanu með taug', 'Lyfið er gleypt', 'Það gerist ekki'], x: 'Lifrin brýtur það ekki niður fyrst.', b: 'GG 23' },
    { q: 'Hverjir þurfa að gæta sín sérstaklega?', o: ['Fólk með astma', 'Fólk með sykursýki af tegund 2 eingöngu', 'Fólk með nærsýni', 'Börn með kvef'], x: 'Berkjurnar geta þrengst þegar beta-2-viðtakar lokast.', b: 'GG 330' },
  ],
}
