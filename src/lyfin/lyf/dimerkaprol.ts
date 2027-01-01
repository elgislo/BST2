import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#b08a50'

export const dimerkaprol: Lyfjagogn = {
  id: 'dimerkaprol', n: 'Dímerkapról', efni: 'Dímerkapról (BAL)', flokkur: 'verkir', lina: 'Blý-, arsen- og kvikasilfurseitrun', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Vöðvi', h: 'Sprautað í vöðva', x: 'Lyfið er leyst í jarðhnetuolíu og því aðeins gefið í vöðva. Það var fundið upp í seinni heimsstyrjöld sem vörn gegn arsengasi.', b: 'Go 1251', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'nyru', n: 'Nýrun', h: 'Málmurinn fer með þvagi', x: 'Lyfið grípur málminn og flókið fer út með þvaginu.', b: 'Go 1251', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'malmur', n: 'Vefirnir', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 8, m: 'Grípur málminn', an: { h: 'Arsengas sest á prótein', x: 'Arsengasið lewisít skaðar vefi með því að bindast brennisteinshópum í próteinum. Lyfið var búið til svo eitthvað annað gripi arsenið fyrst.', b: 'Go 1251' }, med: { h: 'Tveir brennisteinshópar', x: 'Lyfið hefur tvo brennisteinshópa sem klemma málminn á milli sín. Flókið fer svo út með þvaginu. Þetta virkar best á blý, arsen og kvikasilfur.', b: 'Go 1251' } },
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Ver heilann í blýeitrun', an: { h: 'Blý getur færst í heilann', x: 'Ef EDTA er gefið eitt í alvarlegri blýeitrun getur blý losnað og flust í heilann.', b: 'Go 1251' }, med: { h: 'Gefið á undan EDTA', x: 'Í alvarlegri blýeitrun er dímerkapról gefið fyrst og EDTA nokkru síðar. Þá flyst minna blý í heilann.', b: 'Go 1251' } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði og sviði', p: [0.05, 6.4, 0.75], tala: 'Kemur fyrir', h: 'Oftar ef meira er gefið', x: 'Ógleði, uppköst, höfuðverkur, sviði í vörum, munni og augum, tár og nefrennsli. Einkennin ganga yfir innan klukkustundar.', b: 'Go 1252' },
    { id: 'thryst', n: 'Hærri blóðþrýstingur og hjartsláttur', p: [0.25, 3.8, 0.6], tala: 'Kemur fyrir', h: 'Fylgir meira magni', x: 'Blóðþrýstingur og hjartsláttur hækka.', b: 'Go 1252' },
    { id: 'g6pd', n: 'Blóðrof', p: [0.25, 3.8, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Hjá fólki með G6PD-skort', x: 'Rauðkorn geta sprungið.', b: 'Go 1252' },
    { id: 'hneta', n: 'Jarðhnetuofnæmi', p: [0.6, 1.1, 0.9], alv: true, tala: 'Sjaldgæft', h: 'Vegna olíunnar', x: 'Lyfið er í jarðhnetuolíu.', b: 'Go 1252' },
  ],
  spurn: [
    { q: 'Hvernig verkar dímerkapról?', o: ['Brennisteinshópar þess klemma málminn svo hann fari út með þvagi', 'Það bindur málminn í görninni', 'Það eykur svita', 'Það lokar ensími í lifrinni'], x: 'Málmurinn losnar af próteinunum.', b: 'Go 1251' },
    { q: 'Af hverju er lyfið gefið á undan EDTA í alvarlegri blýeitrun?', o: ['Svo minna blý flytjist í heilann', 'Svo nýrun skili því hraðar', 'Svo EDTA frásogist betur', 'Svo beinin losni við kalk'], x: 'EDTA eitt getur fært blý til.', b: 'Go 1251' },
  ],
}
