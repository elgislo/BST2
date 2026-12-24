import { hjarta } from '../gogn'
import type { NyttLyf } from '../skra'

export const insulin: NyttLyf = {
  id: 'insulin', n: 'Insúlín', efni: 'Insúlín', flokkur: 'hormon', lina: 'Sykursýki', litur: '#ffc23a', form: { virkt: 'Insúlín', ovirkt: 'Amínósýrur' },
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Insúlín er prótein og meltingin myndi brjóta það niður. Þess vegna er því sprautað í fituna undir húðinni. Þaðan fer það inn í háræðar.', b: '93', r: ['insfras'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'vodvar', n: 'Vöðvar og fita', h: 'Opnar leið fyrir sykur', x: 'Í vöðvum og fituvef sest insúlín á viðtaka og sykur kemst hraðar inn í frumurnar.', b: '45, 320', r: ['glut4'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin geymir sykurinn', x: 'Insúlín lætur lifrina breyta glúkósa í glýkógen og draga úr eigin sykurframleiðslu. Lifrin brýtur líka niður mikið af insúlíninu.', b: '320 til 321', r: ['insnid'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.5, lif: ['lifur'] },
    { id: 'nyru', n: 'Nýru', h: 'Brotnar niður í amínósýrur', x: 'Nýrun og fleiri vefir taka insúlín inn í frumur sínar og ensím klippa það í sundur.', r: ['insnid'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', hlut: 0.1, lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Undir húðinni', g: 'vefur', sena: 'undirhud', ked: 'undirhud', rofi: ['Skjótvirkt', 'Langvirkt'], an: ['Losnar hratt úr fitunni', 'Í glasinu raðast insúlín saman, sex og sex í kringum sink. Slíkir sexlingar eru of stórir fyrir háræðar. Skjótvirkt insúlín er breytt þannig að þeir falla fljótt sundur í stakar sameindir.', '93', ['insfras']], h: 'Losnar hægt og jafnt', x: 'Langvirkt insúlín helst í stærri klösum eða örsmáum kristöllum undir húðinni. Ein og ein sameind losnar í einu og lyfið endist því miklu lengur.', r: ['insfras'], lykill: [['#e0962a', 'Sexlingur'], ['#ffc23a', 'Stakt insúlín']], smatt: 'Lögun insúlíns er raunveruleg en það er teiknað miklu stærra en frumurnar. Tíminn er styttur.' },
    { t: 'Viðtakinn', g: 'mark', h: 'Tveir helmingar dragast saman', x: 'Insúlín sest á viðtakann utan á frumunni og hann fær T-lögun. Þá nálgast endarnir undir himnunni hvor annan, kveikja hvor á öðrum og senda boð inn í frumuna. Lyfið verkar eins og insúlín líkamans.', r: ['insbygg', 'inst'], an: ['Viðtakinn bíður', 'Insúlínviðtakinn er úr tveimur eins helmingum sem ná í gegnum frumuhimnuna. Án insúlíns eru fætur hans í sundur og ensímin undir himnunni í hvíld.', '320', ['inst']], lykill: [['#ffc23a', 'Insúlín'], ['#ffe27a', 'Fosfat og boð']], smatt: 'Hlutinn utan frumu er raunveruleg bygging úr mönnum með fjórum insúlínum. Kínasarnir eru úr annarri mælingu og tengingin gegnum himnuna er teiknuð.' },
    { t: 'Vöðvafruman', g: 'vefur', sena: 'sykurhlid', ked: 'sykurhlid', h: 'Sykurhliðin fara upp í himnuna', x: 'Boðin frá viðtakanum senda blöðrur með flutningspróteininu GLUT4 upp að frumuhimnunni. Þar renna þær saman við hana. Sykur streymir þá inn og blóðsykurinn lækkar.', b: '45, 320', r: ['glut4'], an: ['Sykurinn kemst illa inn', 'Glúkósi þarf flutningsprótein til að komast yfir himnuna. Án insúlíns bíður mest af GLUT4 í blöðrum inni í vöðvafrumunni. Sykur safnast þá upp í blóðinu.', '45, 321', ['glut4']], lykill: [['#ffe6a0', 'Glúkósi'], ['#4fc8b0', 'GLUT4'], ['#ffc23a', 'Insúlín']], smatt: 'Viðtakar og flutningsprótein eru teiknuð miklu stærri en þau eru.' },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  kedjur: {
    undirhud: [['Sprautan skilur eftir dropa í fitunni.', 'Sexlingarnir falla fljótt sundur.', 'Stakar sameindir fara inn í háræðina.', 'Áhrifin koma hratt og hverfa fljótt.'], ['Sprautan skilur eftir dropa í fitunni.', 'Insúlínið helst í klösum.', 'Sameindir losna ein og ein.', 'Áhrifin eru jöfn og endast lengi.']],
    sykurhlid: [['Sykur kemur í blóðið eftir máltíð.', 'Ekkert insúlín sest á viðtakana.', 'GLUT4 bíður í blöðrum inni í frumunni.', 'Sykurinn hleðst upp í blóðinu.'], ['Insúlín sest á viðtakana.', 'Boð berast til blaðranna.', 'Þær renna saman við himnuna.', 'Sykur fer inn um GLUT4.']],
  },
  mark: { skra: 'insulin', teg: 'nemi', skali: 0.62, y: -0.7, himna: 1.2, litir: ['#6fa0e0', '#2c4a80', '#c8dcf6'], n: ['Insúlínviðtaki', [2.1, 4.2, 0.2], 60], inn: ['#ffe27a', 'Boð'], lyf: ['Insúlín', 50], uti: 'Utan frumu', inni: 'Inni í frumunni' },
  ahrif: [
    { id: 'vodvi', n: 'Vöðvar', p: [-1.5, 2.9, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Sykur fer inn í vöðva', an: { h: 'Frumurnar svelta þótt nóg sé til', x: 'Í sykursýki 1 framleiðir brisið lítið sem ekkert insúlín. Blóðið er fullt af sykri en vöðvafrumur ná illa í hann.', b: '321' }, med: { h: 'Orka og bygging', x: 'Insúlín eykur upptöku á glúkósa og amínósýrum og hjálpar frumum að búa til prótein.', b: '320 til 321', r: ['glut4'] } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.5, 0.8], hl: -90, lif: ['lifur'], m: 'Lifrin geymir sykur', an: { h: 'Lifrin bætir í', x: 'Þegar insúlín vantar brýtur lifrin niður glýkógen og býr til nýjan sykur, þótt nóg sé í blóðinu.', b: '320 til 321' }, med: { h: 'Glýkógen safnast fyrir', x: 'Insúlín snýr þessu við. Lifrin tekur sykur úr blóðinu og geymir hann sem glýkógen.', b: '320' } },
    { id: 'fita', n: 'Fituvefur', p: [0.45, 1.2, 0.95], hl: 90, sv: 'blettur', d: 9, m: 'Fitan helst í geymslu', an: { h: 'Fita brotnar niður í ketóna', x: 'Án insúlíns brenna frumur fitu í staðinn. Þá myndast ketónar sem sýra blóðið. Ketónblóðsýring getur verið banvæn.', b: '321' }, med: { h: 'Niðurbrotið stöðvast', x: 'Insúlín ýtir undir myndun fitu og dregur úr niðurbroti hennar. Ketónarnir hverfa smám saman.', b: '320 til 321' } },
    { id: 'aedar', n: 'Augu, nýru og taugar', p: [0.27, 6.78, 0.85], hl: 100, sv: 'blettur', d: 6, m: 'Minni skemmdir í smáæðum', an: { h: 'Hár sykur skemmir æðar', x: 'Í mörg ár skaðar hár blóðsykur æðar í augum, nýrum og hjarta og einnig taugar.', b: '321' }, med: { h: 'Góð stjórn hægir á skemmdum', x: 'Í rannsókn á 1.441 manni með sykursýki 1 fækkaði nýjum augnbotnaskemmdum um 76% þegar blóðsykri var haldið nálægt eðlilegu í 6,5 ár.', r: ['dcct'] } },
  ],
  spurn: [
    { q: 'Hvernig lækkar insúlín blóðsykur í vöðvum?', o: ['Flutningsprótein fyrir glúkósa fara upp í frumuhimnuna', 'Það brýtur glúkósa niður í blóðinu', 'Það stíflar sykurferjur í nýrum', 'Það hægir á þörmunum'], x: 'Blöðrur með GLUT4 renna saman við himnuna og hleypa sykri inn.', b: '45, 320', r: ['glut4'] },
    { q: 'Af hverju er insúlín ekki gefið sem venjuleg tafla?', o: ['Meltingin brýtur próteinið niður', 'Það er of beiskt', 'Það frásogast of hratt', 'Það skaðar tennurnar'], x: 'Insúlín er prótein. Því er sprautað undir húð.', b: '320', r: ['insfras'] },
    { q: 'Hvað gerir langvirkt insúlín langvirkt?', o: ['Sameindirnar losna hægt úr klösum undir húðinni', 'Það er gefið í stærri nál', 'Lifrin breytir því í glúkagon', 'Það festist við viðtakann í marga daga'], x: 'Aðeins stakar sameindir og tvenndir komast vel inn í háræðar.', r: ['insfras'] },
  ],
}
