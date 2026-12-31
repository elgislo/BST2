import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const THV = '#f0cc3a', LYF = '#3fe0c8', NA = '#ff8fb0', HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }

export const tamsulosin: Lyfjagogn = {
  id: 'tamsulosin', n: 'Tamsúlósín', efni: 'Tamsúlósín', serheiti: ['Flomax'], flokkur: 'thvag', lina: 'Þvagtregða vegna stækkaðs blöðruhálskirtils', litur: LYF,
  systur: [['Alfúsósín', 'Doxasósín'], 'RD 205; GG 304'],
  ferd: [
    munnur('Hylki sem losar lyfið hægt', 'Kornin í hylkinu gefa frá sér lyfið smám saman.', ['tamskin']),
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt kemst í blóðið', x: 'Sé hylkið tekið á fastandi maga nýtist nær allur skammturinn. Matur breytir upptökunni.', b: 'GG 1981', r: ['tamskin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Tvö ensím brjóta það niður', x: 'Þau heita CYP3A4 og CYP2D6. Lyf sem hamla CYP3A4 mikið geta meira en tvöfaldað magnið í líkamanum. Helmingur er farinn á 5 til 10 klukkustundum.', b: 'GG 308', r: ['tamskin'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Um 99% af því eru bundin próteinum í blóðinu.'),
    { id: 'vefir', n: 'Blöðruhálskirtill', h: 'Þar er mikið af viðtakanum', x: 'Um 70% af α1-viðtökum í kirtlinum eru af gerðinni α1A. Lyfið binst þeim fastast.', r: ['tamsproto', 'tamssaekni'], vegur: 'vefir', merki: 'Blöðruhálskirtill', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Sætið er upptekið', x: 'Lyfið situr í α1A-viðtakanum án þess að kveikja á honum. Það binst α1A fastar en α1B og sleppir honum hægar.', b: 'GG 305; RD 205', r: ['tamsbygg', 'tamshaegt'], an: ['Noradrenalín kveikir á viðtakanum', 'Taugar í kirtlinum losa noradrenalín. Það sest í viðtakann og þá hækkar kalsíum í vöðvafrumunni.', 'GG 203, 383', ['tamsbygg']], lykill: [[NA, 'Noradrenalín'], ['#ffd84a', 'Boð inn í frumuna'], [LYF, 'Tamsúlósín', { medLyfi: true }]], smatt: [['Raunveruleg bygging α1A-viðtakans með tamsúlósíni, skorin í tvennt.', ['tamsbygg']], ['Í einni mælingu var sæknin 35 sinnum meiri í α1A en α1B, í annarri 11 sinnum.', ['tamssaekni', 'tamshaegt']]] },
    { t: 'Vöðvinn', g: 'vefur', sena: 'Klemman', ked: 'klemma', horn: HORN, h: 'Vöðvinn slaknar', x: 'Þvagrásin liggur í gegnum kirtilinn. Þegar vöðvinn í kring slakar á rýmkar hún. Kirtillinn er jafn stór og áður.', b: 'GG 308; RD 462', r: ['tamsproto'], an: ['Sléttur vöðvi herðir að þvagrásinni', 'Hnútar þrýsta á þvagrásina og vöðvinn klemmir hana líka. Taugarnar halda honum spenntum.', 'GG 308', ['tamsproto']], lykill: [['#e0506a', 'Sléttur vöðvi'], ['#f0d890', 'Taugaþráður'], [NA, 'Noradrenalín'], ['#b7a4ff', 'α1A-viðtaki'], [THV, 'Þvag'], [LYF, 'Tamsúlósín', { medLyfi: true }]], smatt: 'Þversnið af þvagrásinni þar sem hún fer í gegnum kirtilinn. Vöðvafrumurnar eru stækkaðar.' },
    { t: 'Bunan', g: 'vefur', sena: 'Bunan', hluti: 'Svorun', horn: { fra: [1, 1, 14], a: [0.45, 0, 0] }, h: 'Bunan verður betri', x: 'Flæðið jókst 4 til 8 klukkustundum eftir fyrsta skammt. Eftir 12 vikur var það 2,2 ml/s meira en á lyfleysu. Áhrifin eru misjöfn milli manna.', r: ['tamsfasi', 'tamsoelke', 'tamshaetta'], an: ['Blaðran tæmist illa', 'Þvagrásin er þröng svo bunan er slöpp og þvag verður eftir í blöðrunni.', 'Ro 664, 665'], lykill: [[THV, 'Þvag'], ['#c98a72', 'Blöðruhálskirtill'], ['#f0c8a0', 'Hnútar'], ['#ff9a3a', 'DHT']] },
    { t: 'Augað', g: 'vefur', sena: 'Lithimnan', ked: 'auga', horn: HORN, h: 'Lithimnan verður slöpp', x: 'Vöðvinn sem víkkar ljósopið notar sama viðtaka. Í augasteinsaðgerð getur lithimnan þá blakt og ljósopið þrengst. Augnlæknirinn þarf að vita af lyfinu, líka ef töku er hætt.', r: ['tamsaugfyrst', 'tamsauglitid', 'tamsaugmus'], an: ['Ljósopið helst vítt', 'Noradrenalín herðir vöðvaþræðina í lithimnunni. Þeir toga hana út og læknirinn sér augasteininn.', 'Gr 944'], lykill: [['#5aa0b0', 'Lithimna'], ['#e8788a', 'Vöðvi sem víkkar ljósopið'], [NA, 'Noradrenalín'], ['#c0a06a', 'Skýjaður augasteinn'], [LYF, 'Tamsúlósín', { medLyfi: true }]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    klemma: [['Taugin losar noradrenalín.', 'Það sest á α1A-viðtaka.', 'Kalsíum hækkar og vöðvinn herpist.', 'Þvagrásin þrengist.'], ['Lyfið sest á viðtakana.', 'Noradrenalín kemst ekki að.', 'Vöðvinn slaknar.', 'Þvagrásin rýmkar.']],
    auga: [['Noradrenalín sest á vöðvann.', 'Þræðirnir herpast.', 'Ljósopið helst vítt.'], ['Lyfið lokar viðtökunum.', 'Þræðirnir slakna.', 'Lithimnan blaktir í vökvanum.', 'Ljósopið þrengist.']],
  },
  mark: { skra: 'tamsulosin', teg: 'blokki', skali: 0.95, y: 0.6, himna: 1.5, litir: ['#6f9ad0', '#2c4a7c', '#c6daf4'], n: ['α1A-viðtaki', [1.2, 0.2, 0.4], 60], inn: [NA, 'Noradrenalín'], ut: ['#ffd84a', 'Boð um samdrátt'], lyf: ['Tamsúlósín', -120], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu' },
  ahrif: [
    { id: 'kirtill', n: 'Blöðruhálskirtill', p: [0.05, -0.75, 0.4], hl: 95, sv: 'blettur', d: 8, m: 'Vöðvinn slaknar', an: { h: 'Vöðvinn þrengir að', x: 'Slétti vöðvinn í kirtlinum og blöðruhálsinum heldur spennu.', b: 'GG 308', r: ['tamsproto'] }, med: { h: 'Þvagrásin rýmkar', x: 'Lyfið verkar fljótt en minnkar ekki kirtilinn. Fínasteríð minnkar hann, en það tekur marga mánuði.', b: 'GG 308', r: ['tamsfasi'] } },
    { id: 'bladra', n: 'Þvagblaðra', p: [0.1, -0.2, 0.55], hl: -90, lif: ['thvagbladra'], d: 8, m: 'Tæmist betur', med: { h: 'Einkennin minnka', x: 'Stig á einkennalista lækkuðu um 1,5 meira en á lyfleysu. Munurinn sást eftir eina viku.', r: ['tamsoelke'] } },
    { id: 'nyrna', n: 'Þvagleiðari', p: [0.75, 1.4, 0.1], hl: 90, lif: ['nyru'], m: 'Steinar geta skilað sér fyrr', an: { h: 'Nýrnasteinn getur fest', x: 'Bylgjur í vöðvanum ýta þvagi niður í blöðru. Steinn getur setið fastur á leiðinni.', b: 'Gu 309; Gr 413' }, med: { h: 'Rannsóknum ber ekki saman', x: 'Í samantekt skiluðu 116 fleiri af 1000 steininum en á lyfleysu. Í stórri rannsókn á litlum steinum var enginn munur.', r: ['tamssteinar', 'tamssteinar2'] } },
    { id: 'aedar', n: 'Æðar', p: [-0.35, 4.75, 0.1], hl: -90, sv: 'aedar', d: 11, m: 'Lítil áhrif á þrýsting', med: { h: 'Þrýstingurinn breytist lítið hjá flestum', x: 'Alfablokkar sem loka öllum gerðum α1-viðtaka jafnt lækka hann meira. En α1A er líka í slagæðum, svo sumir fá blóðþrýstingsfall.', b: 'GG 209, 308; RD 210', r: ['tamsaedar', 'tamsslag', 'tamsfall'] } },
  ],
  auka: [
    { id: 'sad', n: 'Minna sæði', p: [0, -0.75, 0.85], tala: 'Algengt', hopur: 'Líkurnar voru um níu sinnum meiri en á lyfleysu.', rh: ['tamssad'], h: 'Sáðblöðrurnar dragast minna saman', x: 'Sæðið minnkaði úr 2,7 í 1,5 ml í lítilli rannsókn. Það fór ekki upp í blöðruna, eins og áður var haldið. Þetta gengur til baka þegar töku er hætt.', b: 'RD 205', r: ['tamssadhvers'] },
    { id: 'svimi', n: 'Svimi', p: [0.33, 7.2, 0.6], ley: 0, lyf: 14, hopur: '48 hraustir karlar í fimm daga á tvöföldum skammti.', rh: ['tamshraust'], h: 'Blóðið sígur í fæturna', x: 'Æðarnar herpast minna þegar staðið er upp.', b: 'GG 310' },
    { id: 'fall', n: 'Blóðþrýstingsfall', p: [0.25, 4.3, 0.6], alv: true, tala: '42 innlagnir á 10.000 mannár', hopur: 'Karlar 40 til 85 ára. Á fínasteríði og skyldu lyfi voru þær 31.', rh: ['tamsfall'], h: 'Mest hætta fyrstu átta vikurnar', x: 'Hún eykst líka þegar byrjað er aftur eftir hlé.', r: ['tamsfall'] },
    { id: 'auga', n: 'Slöpp lithimna', p: [0.33, 6.75, 0.65], alv: true, tala: '10 af 16 í augasteinsaðgerð', hopur: 'Í fyrstu rannsókninni, árið 2005.', rh: ['tamsaugfyrst'], h: 'Aðgerðin verður erfiðari', x: 'Læknirinn getur búið sig undir þetta ef hann veit af lyfinu.', r: ['tamsauglitid'] },
  ],
  spurn: [
    { q: 'Hvað gerir tamsúlósín?', o: ['Það slakar á sléttum vöðva í kirtlinum', 'Það minnkar kirtilinn', 'Það stöðvar myndun DHT', 'Það eykur þvagmyndun'], x: 'Kirtillinn er jafn stór en klemman um þvagrásina linast.', b: 'GG 308' },
    { q: 'Hvaða boðefni kemst ekki að viðtakanum?', o: ['Noradrenalín', 'Asetýlkólín', 'Dópamín', 'Histamín'], x: 'Taugar í kirtlinum losa það á α1A-viðtaka.', r: ['tamsbygg'] },
    { q: 'Hvers vegna þarf augnlæknir að vita af lyfinu?', o: ['Lithimnan getur orðið slöpp í aðgerð', 'Lyfið litar augað', 'Lyfið veldur skýi á augasteini', 'Tárin hætta að renna'], x: 'Vöðvinn sem víkkar ljósopið notar sama viðtaka.', r: ['tamsaugfyrst'] },
    { q: 'Hvers vegna hefur lyfið minni áhrif á blóðþrýsting en eldri alfablokkar?', o: ['Það binst α1A fastar en α1B', 'Það kemst ekki í blóðið', 'Það þrengir æðar', 'Það hægir á hjartanu'], x: 'Hinir loka öllum gerðum α1-viðtaka jafnt.', b: 'GG 305; RD 210', r: ['tamssaekni'] },
  ],
}
