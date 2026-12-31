import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

export const levetirasetam: Lyfjagogn = {
  id: 'levetirasetam', n: 'Levetírasetam', efni: 'Levetírasetam', serheiti: ['Keppra'], flokkur: 'heili', lina: 'Flogaveiki', litur: '#9fd0ff',
  systur: [['Brívarasetam'], 'RD 585'],
  ferd: [
    { ...munnur('Tafla eða mixtúra', 'Lyfið var smíðað sem afbrigði af öðru lyfi sem átti að bæta hugsun. Fyrir tilviljun kom í ljós að það stöðvaði flog í dýrum.'), b: 'RD 589' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast hratt og nær allt', x: 'Nær allt lyfið í töflunni kemst inn í blóðið.', b: 'GG 600', r: ['levetkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Það binst varla próteinum í blóðinu og ýtir ekki öðrum lyfjum af þeim.', ['levetkin']),
    { id: 'heili', n: 'Heili', h: 'Sest á blöðrur í taugaendum', x: 'Markið er SV2A, prótein í himnu litlu blaðranna sem geyma boðefnin í taugaendunum.', b: 'RD 586', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifrin kemur lítið við sögu', h: 'Ensím lifrarinnar láta það vera', x: 'Um fjórðungur lyfsins er klofinn í óvirkt efni, en ekki af CYP-ensímum lifrarinnar. Lyfið hvorki örvar né hindrar þau. Þess vegna truflar það fá önnur lyf.', b: 'GG 600', r: ['levetkin'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila mestu óbreyttu', x: 'Um tveir þriðju fara óbreyttir út með þvagi. Magnið helmingast á um 7 tímum. Ef nýrun starfa illa safnast lyfið upp.', b: 'GG 600; RD 585', r: ['levetkin'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Blaðran', g: 'mark', h: 'Lyfið lokar holinu í SV2A', x: 'Levetírasetam sest í miðholið í SV2A. Þá færist einn hluti próteinsins inn og lokar opinu sem snýr inn í blöðruna. Talið er að þetta dragi úr losun boðefna, en ekki er vitað nákvæmlega hvað SV2A gerir.', b: 'GG 587, 600; RD 586', r: ['levbygg'], an: ['Blöðrur geyma boðefnin', 'Í taugaendanum bíða boðefnin í litlum blöðrum. Þegar boð berst rennur blaðran saman við himnuna og boðefnið fer út í taugamótin.', '233'], smatt: 'Raunveruleg bygging SV2A úr mönnum með levetírasetami, skorin í tvennt. Efri hliðin snýr inn í blöðruna.' },
    { t: 'Flogið', g: 'vefur', sena: 'Stormur', horn: { fra: [1.2, 0.8, 14.5], a: [0.45, -0.1, 0] }, ked: 'flog', h: 'Minna boðefni, minni hrina', x: 'Ekki hefur fundist að lyfið verki á natríumgöng, GABA eða glútamat eins og mörg önnur flogalyf. Í tilraunum á dýrum stöðvar það önnur flog en þau.', b: 'GG 600; RD 589', an: ['Stormur í heilanum', 'Í flogi skjóta milljónir taugafruma í takt. Hrinan getur byrjað á einum stað og breiðst út til beggja heilahvela.', '236; GG 587'], smatt: 'Einfölduð mynd af neti taugafruma, sú sama og hjá lamótrigíni.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { flog: [['Nokkrar taugafrumur skjóta hratt.', 'Boðefni flæðir til næstu fruma.', 'Þær fara að skjóta í takt.', 'Flogið breiðist út.'], ['Lyfið situr í SV2A í blöðrunum.', 'Minna boðefni losnar.', 'Nágrannarnir halda ró sinni.', 'Hrinan deyr út.']] },
  mark: { skra: 'levetirasetam', teg: 'kyrr', skali: 0.8, y: 0.1, himna: 1.6, litir: ['#3f6a9a', '#1a3458', '#86aad4'], n: ['SV2A', [1.3, 1.5, 0.3], 55], inn: ['#ffd27a', 'Boðefni'], lyf: ['Levetírasetam', -120], uti: 'Inni í blöðrunni', inni: 'Í taugaendanum' },
  ahrif: [
    { id: 'flog', n: 'Flog', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Notað við staðbundnum og útbreiddum flogum', an: { h: 'Margar gerðir floga', x: 'Sum flog byrja á einum stað í heilanum, önnur ná strax yfir allan heilann. Vöðvakippaflog eru stuttir rykkir í vöðvum.', b: 'GG 584, 605' }, med: { h: 'Ekki eins gott og lamótrigín', x: 'Hjá 990 manns með nýgreind staðbundin flog hélt lamótrigín fólki oftar flogalausu í heilt ár. Við útbreiddum flogum var valpróat betra.', r: ['levsanad', 'valsanad'] } },
    { id: 'onnur', n: 'Önnur lyf', p: [-0.55, 2.7, 0.8], hl: -90, lif: ['lifur'], m: 'Truflar fá önnur lyf', med: { h: 'Lifrin kemur lítið við sögu', x: 'Lyfið breytir ekki virkni CYP-ensímanna. Það hefur því ekki áhrif á getnaðarvarnarpillur, blóðþynningarlyf eða önnur flogalyf.', b: 'GG 600' } },
  ],
  auka: [
    { id: 'skap', n: 'Pirringur og depurð', p: HOFUD, tala: '30 af 100', hopur: 'Um 330 manns sem byrjuðu á lyfinu við staðbundnum flogum. Með lamótrigíni voru það 13 af 100.', rh: ['levsanad'], h: 'Algengasti munurinn á lyfjunum', x: 'Kvíði, depurð og skapsveiflur voru algengari en með lamótrigíni, og lífsgæðin sem fólk mat sjálft voru lakari.', r: ['levsanad'] },
    { id: 'syfja', n: 'Syfja og þreyta', p: [0.1, 7.4, 0.4], tala: 'Algengt', h: 'Algengustu aukaverkanirnar', x: 'Syfja, máttleysi og svimi eru það sem oftast er nefnt.', b: 'GG 600' },
    { id: 'kvef', n: 'Höfuðverkur og særindi í hálsi', p: [0.55, 6.6, 0.5], tala: 'Algengt', h: 'Nef og kok bólgna', x: 'Höfuðverkur, bólga í nefi og koki og uppköst eru líka algeng.', b: 'RD 589' },
    { id: 'fostur', n: 'Fósturgallar', p: KVID, tala: '3 af 100 meðgöngum', hopur: '599 meðgöngur þar sem móðirin tók levetírasetam. Með valpróati voru það 10 af 100.', rh: ['valeurap'], h: 'Nálægt því sem er án lyfja', x: 'Hættan var minnst af átta flogalyfjum sem voru borin saman.', r: ['valeurap'] },
  ],
  spurn: [
    { q: 'Hvar sest levetírasetam?', o: ['Á SV2A í blöðrum taugaendanna', 'Í natríumgöng', 'Á GABA-viðtaka', 'Á ensím í lifrinni'], x: 'SV2A er prótein í himnu blaðranna sem geyma boðefnin.', b: 'RD 586' },
    { q: 'Hvers vegna truflar levetírasetam fá önnur lyf?', o: ['CYP-ensím lifrarinnar koma ekki við sögu', 'Það fer aldrei í blóðið', 'Það brotnar niður í maganum', 'Það binst öllum próteinum í blóðinu'], x: 'Lyfið hvorki örvar né hindrar CYP-ensímin og fer að mestu óbreytt út með þvagi.', b: 'GG 600' },
    { q: 'Hvaða aukaverkun var algengari með levetírasetami en lamótrigíni?', o: ['Pirringur, kvíði og depurð', 'Útbrot', 'Hárlos', 'Lágur blóðsykur'], x: '30 af 100 fengu slík einkenni, en 13 af 100 með lamótrigíni.', r: ['levsanad'] },
  ],
}
