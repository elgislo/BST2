import type { Lyfjagogn } from '../gerd'

const LYF = '#a8e8ff'

export const surefni: Lyfjagogn = {
  id: 'surefni', n: 'Súrefni', efni: 'Súrefni (O₂)', flokkur: 'ondun', lina: 'Súrefnisskortur', litur: LYF,
  ferd: [
    { id: 'loft', n: 'Öndunarvegur', h: 'Gríma eða nefslanga', x: 'Súrefni er gefið með grímu, nefslöngu eða í tjaldi. Fólk andar þá að sér meira súrefni en er í venjulegu lofti.', b: 'Gu 521', vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['barki', 'lungu'] },
    { id: 'lungu', n: 'Lungun', h: 'Meira fer yfir í blóðið', x: 'Þegar meira súrefni er í lungnablöðrunum fer meira af því yfir í blóðið.', b: 'Gu 521', vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'blod', n: 'Blóðið', h: 'Blóðrauðinn er fljótt fullur', x: 'Blóðrauðinn ber mest af súrefninu og mettast fljótt. Eftir það eykst aðeins súrefnið sem leysist í blóðvökvanum, og það er lítið.', b: 'GG 552', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta', 'lungu'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lungu', n: 'Lungun', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], d: 8, m: 'Meira súrefni í blóðið', an: { h: 'Of lítið súrefni', x: 'Súrefnisskortur slævir hugsun, getur endað í dái og dregur úr vöðvakrafti. Ef hann er mikill deyja frumur.', b: 'Gu 521' }, med: { h: 'Virkar þegar loftið er vandinn', x: 'Súrefni gagnast vel ef lítið súrefni er í loftinu, fólk andar of grunnt eða súrefni á erfitt með að komast yfir himnuna í lungunum.', b: 'Gu 521' } },
    { id: 'shunt', n: 'Þegar það dugar ekki', p: [0.75, 3.9, 0.4], hl: 80, lif: ['lungu'], m: 'Blóð fer framhjá', med: { h: 'Blóð sem fer framhjá loftinu', x: 'Ef blóð rennur gegnum hluta lungna þar sem ekkert loft kemst að, nær aukasúrefnið ekki til þess.', b: 'GG 553' } },
    { id: 'frumur', n: 'Frumurnar', p: [0.15, 2.2, 0.5], hl: 90, lif: [], m: 'Ekki við blásýru', med: { h: 'Frumurnar geta ekki notað það', x: 'Við blásýrueitrun er ensímið sem notar súrefnið í frumunum stíflað. Þá hjálpar meira súrefni lítið.', b: 'Gu 521' } },
  ],
  auka: [
    { id: 'lungnask', n: 'Lungnaskaði', p: [0.75, 3.9, 0.4], alv: true, tala: 'Hreint súrefni lengi', h: 'Hvarfgjarnar súrefnissameindir', x: 'Lungun þola fyrst illa. Eftir nokkra tíma af hreinu súrefni byrjar starfsemin að breytast. Háræðarnar fara að leka og bjúgur myndast.', b: 'GG 557; Gu 536, 537' },
    { id: 'augu', n: 'Augu fyrirbura', p: [0.33, 6.75, 0.65], alv: true, tala: 'Fyrirburar', h: 'Æðar vaxa óeðlilega í sjónhimnu', x: 'Hjá fyrirburum getur súrefni valdið því að æðar í sjónhimnunni vaxa óeðlilega. Það getur endað í blindu.', b: 'GG 557' },
    { id: 'heili', n: 'Krampar', p: [0.05, 7.4, 0.6], alv: true, tala: 'Aðeins undir þrýstingi', h: 'Í háþrýstiklefa eða köfun', x: 'Undir miklum þrýstingi getur súrefni valdið krömpum og sjóntruflunum.', b: 'GG 557; Gu 536' },
  ],
  spurn: [
    { q: 'Hvers vegna eykur hreint súrefni ekki mikið súrefni í blóði hjá heilbrigðum?', o: ['Blóðrauðinn er þegar nær fullur', 'Lungun hleypa því ekki inn', 'Nýrun skila því', 'Það brotnar niður'], x: 'Aðeins uppleysta súrefnið eykst.', b: 'GG 552' },
    { q: 'Hvenær gagnast súrefnisgjöf lítið?', o: ['Við blásýrueitrun', 'Þegar fólk andar of grunnt', 'Hátt uppi á fjöllum', 'Við bjúg í lungum'], x: 'Frumurnar geta ekki notað súrefnið.', b: 'Gu 521' },
    { q: 'Hvaða líffæri þolir hreint súrefni verst?', o: ['Lungun', 'Lifrin', 'Nýrun', 'Hjartað'], x: 'Þau fá mest af því.', b: 'GG 557' },
  ],
}
