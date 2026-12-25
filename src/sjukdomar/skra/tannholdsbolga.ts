import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#7ab84a', 'Baktería'], ['#a08c58', 'Tannsteinn'], ['#c8b8d8', 'Daufkyrningur'], ['#a04ab8', 'Beinátfruma'], ['#e0202a', 'Blóð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const tannholdsbolga: Sjukdomur = {
  id: 'tannholdsbolga', n: 'Tannholdsbólga', flokkur: 'melting', lina: 'Skán við tannholdið kveikir bólgu og beinið getur eyðst', litur: '#e06a7a', leit: 'gingivitis periodontitis tannvegsbólga tannlos blæðing úr tannholdi tannsteinn skán tannsýkla poki andfýla munnur tannlæknir tennur',
  hvar: {
    h: 'Þar sem tönnin kemur upp úr tannholdinu', x: 'Bakteríur safnast fyrir í rifunni á milli tannar og tannholds. Þar byrjar bólgan. Smelltu á stað.', b: '460, 482', r: ['tanh_yfir'],
    stadir: [
      { id: 'gomur', n: 'Tannhold', p: [0.05, 6.05, 0.75], hl: 90, sv: 'blettur', d: 7, m: 'Rautt og blæðir', an: { h: 'Þéttur kragi', x: 'Heilbrigt tannhold liggur þétt að tönninni. Neðst í rifunni er þekjan aðeins ein til tvær frumur á þykkt.', b: '460', r: ['tanh_yfir'] }, med: { h: 'Bólgið og viðkvæmt', x: 'Æðarnar víkka og það blæðir þegar tennurnar eru burstaðar.', r: ['tanh_flokk'] } },
      { id: 'kjalki', n: 'Kjálkabein', p: [0.3, 5.8, 0.6], hl: -90, sv: 'blettur', d: 8, m: 'Beinið eyðist', an: { h: 'Tönnin hangir í þráðum', x: 'Rótin situr í beinskál. Á milli eru stuttir þræðir úr þéttum bandvef sem festa hana.', b: '460, 157' }, med: { h: 'Festan minnkar', x: 'Þegar beinið við rótina hverfur verður tönnin laus.', b: '482', r: ['tanh_bein'] } },
      { id: 'blod', n: 'Blóðsykur', p: [0.35, 2.05, 0.35], hl: 90, sv: 'blettur', d: 9, m: 'Sykursýki', med: { h: 'Sykursýki gerir bólguna verri', x: 'Hún er einn þeirra þátta sem hafa mest áhrif á hve hratt þetta gengur. Reykingar eru annar.', r: ['tanh_yfir', 'tanh_reyk'] } },
    ],
  },
  bilun: {
    sena: 'Tannhold', horn: HORN, lykill: LYKILL,
    heil: { h: 'Tannholdið lokar', x: 'Fáeinar bakteríur eru alltaf við brúnina. Daufkyrningar halda þeim í skefjum.', r: ['tanh_yfir'] },
    sjuk: { h: 'Pokinn dýpkar og beinið hörfar', x: 'Bakteríur eru komnar niður með rótinni. Bólgan eyðir þráðunum og beininu.', r: ['tanh_bein', 'tanh_yfir'] },
  },
  framvinda: {
    sena: 'Tannhold', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Engin blæðing', x: 'Þræðir festa rótina í beinið. Beinbrúnin er rétt neðan við tannholdið.', b: '460, 157', r: ['tanh_flokk'] },
      { n: 'Skán', h: 'Bakteríur setjast á tönnina', x: 'Um 700 tegundir baktería lifa í munninum. Þær mynda tannsýklu, klístraða skán, ef ekki er burstað.', r: ['tanh_yfir'] },
      { n: 'Tannholdsbólga', h: 'Þetta gengur til baka', x: 'Tannholdið bólgnar og blæðir. Bólgan er enn aðeins í mjúka vefnum og hverfur ef skánin er hreinsuð.', r: ['tanh_yfir', 'tanh_tilr'] },
      { n: 'Tannvegsbólga', h: 'Nú tapast bein', x: 'Bólgan er komin niður að beininu. Boðefni eins og RANKL vekja beinátfrumur sem éta brúnina.', r: ['tanh_bein'] },
      { n: 'Tannlos', h: 'Tönnin missir festuna', x: 'Um 11% fólks í heiminum eru með alvarlega tannvegsbólgu. Ný tilfelli eru flest í kringum 38 ára aldur.', r: ['tanh_tidni'] },
    ],
    smatt: 'Aðeins hluti þeirra sem eru með tannholdsbólgu fær tannvegsbólgu. Beinið sem tapast kemur yfirleitt ekki aftur.',
  },
  einkenni: [
    { id: 'blaeding', n: 'Blæðing við burstun', p: [0.05, 6.05, 0.78], x: 'Oft er þetta fyrsta merkið.', kedja: ['Æðarnar í tannholdinu eru víðar og þekjan rofnar auðveldlega.', 'Bólgan er við brún tannholdsins.', 'Bakteríur sitja í skáninni á tönninni.'], r: ['tanh_flokk', 'tanh_yfir'] },
    { id: 'hopar', n: 'Tennurnar virðast lengri', p: [0.2, 6, 0.75], x: 'Þær lengjast ekki heldur sést meira af rótinni.', kedja: ['Tannholdið hopar niður.', 'Beinið undir því er horfið.', 'Beinátfrumur eyddu brúninni.', 'Bólgan náði niður að beininu.'], r: ['tanh_bein', 'tanh_flokk'] },
    { id: 'laus', n: 'Laus tönn', p: [0.3, 5.85, 0.65], x: 'Hún hreyfist þegar bitið er saman.', kedja: ['Þræðirnir og beinið halda ekki lengur.', 'Pokinn nær langt niður með rótinni.', 'Bólgan stóð lengi yfir.'], b: '482', r: ['tanh_yfir'] },
  ],
  maeling: {
    h: 'Hvað mælir tannlæknirinn?', x: 'Þetta er oftast sársaukalaust og þess vegna finnst það í skoðun.', r: ['tanh_flokk'],
    lidir: [
      { id: 'blaed', n: 'Blæðing við snertingu', heil: 'Lítil eða engin.', x: 'Mjóu mælipriki er strokið eftir rifunni. Blæðing er helsta merkið um bólgu í tannholdinu.', r: ['tanh_flokk'], s: 0.5 },
      { id: 'poki', n: 'Dýpt pokans', heil: 'Fáir millimetrar.', x: 'Því dýpra sem prikið kemst, því meira er tapað af festunni.', r: ['tanh_flokk', 'tanh_yfir'], s: 0.75 },
      { id: 'mynd', n: 'Röntgenmynd', heil: 'Beinið nær næstum upp að krónunni.', x: 'Beinbrúnin er lægri. Þannig sést að þetta er tannvegsbólga en ekki bara tannholdsbólga.', r: ['tanh_yfir'], s: 1 },
    ],
  },
  kedja: ['Skán safnast við tannholdið', 'Tannholdið bólgnar', 'Poki myndast niður með rótinni', 'Beinið eyðist og tönnin losnar'],
  lyf: [],
  inngrip: [
    { id: 'burstun', n: 'Hreinsun með bursta', hlekkur: 0, an: 2, med: 5, h: 'Skánin er burstuð burt', x: 'Í tilraunum hætti fólk að bursta í 9 til 28 daga og fékk tannholdsbólgu. Hún gekk til baka þegar það byrjaði aftur.', r: ['tanh_tilr', 'tanh_yfir'] },
    { id: 'djup', n: 'Hreinsun undir tannholdi', hlekkur: 2, an: 3, med: 6, h: 'Pokinn grynnist', x: 'Skán og tannsteinn eru skafin af rótinni. Hálfu ári síðar voru pokarnir að meðaltali 1,4 mm grynnri og um þrír af hverjum fjórum höfðu lokast.', r: ['tanh_hrein'] },
    { id: 'reykur', n: 'Að hætta að reykja', hlekkur: 3, an: 4, med: 6, h: 'Hættan minnkar', x: 'Reykingafólk er í um 80% meiri hættu á tannvegsbólgu. Hjá þeim sem hætta verður hættan svipuð og hjá þeim sem aldrei reyktu.', r: ['tanh_reyk'] },
  ],
  spurn: [
    { q: 'Hver er munurinn á tannholdsbólgu og tannvegsbólgu?', o: ['Í tannvegsbólgu tapast bein', 'Tannholdsbólga er alltaf sársaukafull', 'Tannvegsbólga er aðeins í börnum', 'Enginn, þetta er það sama'], x: 'Á meðan bólgan er aðeins í mjúka vefnum gengur hún til baka.', r: ['tanh_bein', 'tanh_yfir'] },
    { q: 'Hvaða frumur éta beinið við rótina?', o: ['Beinátfrumur', 'Beinmyndunarfrumur', 'Rauð blóðkorn', 'Bikarfrumur'], x: 'Boðefni úr bólgunni vekja þær, til dæmis RANKL.', r: ['tanh_bein'] },
    { q: 'Hvað er oft fyrsta merkið?', o: ['Það blæðir við burstun', 'Tönnin dettur úr', 'Kjálkinn læsist', 'Hár hiti'], x: 'Heilbrigt tannhold blæðir lítið sem ekkert við snertingu.', r: ['tanh_flokk'] },
    { q: 'Hvað festir tönnina við kjálkabeinið?', o: ['Þræðir úr þéttum bandvef', 'Glerungur', 'Vöðvi', 'Tannsteinn'], x: 'Þeir ganga á milli rótarinnar og beinskálarinnar.', b: '460, 157' },
  ],
  visb: ['Þetta er mjög algengt og oftast sársaukalaust.', 'Reykingar og sykursýki gera það verra.', 'Það blæðir þegar burstað er.', 'Bólga við brún tannanna sem getur eytt beininu.'],
}
