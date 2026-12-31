import type { Lyfjagogn } from '../gerd'

const LYF = '#a8c8f0'

export const polio: Lyfjagogn = {
  id: 'polio', n: 'Bóluefni gegn mænusótt', efni: 'Óvirkjaðar mænusóttarveirur (í sprautu) eða lifandi veiklaðar (um munn)', serheiti: ['IPV (í samsettum bóluefnum)', 'OPV'], flokkur: 'syking', lina: 'Mænusótt', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Tvær gerðir', h: 'Dauð veira eða lifandi', x: 'Til eru tvær gerðir. Önnur er dauð veira í sprautu, hin lifandi veikluð veira sem er gefin um munn.', b: 'Ja 701, 730, 733', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni í blóði og þörmum', x: 'B-frumur læra að búa til mótefni gegn hylki veirunnar. Bóluefnið um munn vekur líka IgA í slímhúð þarmanna, sem hlutleysir veiruna áður en hún kemst inn í vefina.', b: 'Ja 469, 497', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'taugar', n: 'Hreyfitaugafrumur', h: 'Engin önnur vörn dugar', x: 'Veiran sýkir hreyfitaugafrumur hratt og eyðir þeim. Þær koma ekki aftur. Mótefnin verða því að vera til áður en smit verður og stöðva veiruna strax.', b: 'Ja 469, 731, 732', vegur: 'frumur', merki: 'Hreyfitaugafrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefni í lendingarstaðnum', x: 'Á hylkinu er dæld þar sem veiran festist á viðtaka sinn á frumunni. Mótefnið á myndinni sest í dældina og ýtir viðtakanum frá. Það hlutleysir allar þrjár gerðir veirunnar.', r: ['poliobygg'], an: ['Ekkert mótefni', 'Veiran festist á viðtakann og kemst inn í frumuna. Í hreyfitaugafrumum stöðvar hún próteinsmíði frumunnar og drepur hana.', 'Ro 319, 828', ['poliobygg']], smatt: [['Raunveruleg bygging einnar einingar úr hylki mænusóttarveiru af gerð 1 með Fab-hluta mótefnisins 9H2 úr manni.', ['poliobygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'polio', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#e0b0a0', '#5a2a1e', '#f4e0d8'], n: ['Hylki veirunnar', [1.1, -0.9, 0.4], 60], inn: ['#e0b0a0', 'Veira'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'lomun', n: 'Lömun', p: [0, 5.6, 0.5], hl: 90, d: 9, m: 'Yfir 99% færri', an: { h: 'Veiran drepur hreyfitaugafrumur', x: 'Oftast veldur veiran vægri sýkingu í þörmum. Hjá fáum berst hún í taugakerfið og drepur hreyfitaugafrumur í mænu og heilastofni. Þá lamast vöðvarnir sem þær stýra.', b: 'Ro 318, 828' }, med: { h: 'Úr 350.000 í örfá tilfelli', x: 'Árið 1988 lömuðust um 350.000 börn á ári. Síðan hefur tilfellum fækkað um meira en 99%. Í Bandaríkjunum fækkaði þeim úr um 20.000 á ári í færri en 1000 eftir að dauða bóluefnið kom 1955.', r: ['polioutr'] } },
    { id: 'thermar', n: 'Smit í þörmum', p: [0, 1, 0.9], hl: -90, d: 6, m: 'IgA stöðvar', an: { h: 'Veiran fer inn um þarmana', x: 'Veiran kemst inn um sérhæfðar frumur í þarmaþekjunni og skilst út með hægðum.', b: 'Ro 316, 318' }, med: { h: 'IgA í slímhúðinni', x: 'IgA-mótefni í slímhúð þarmanna hlutleysa veiruna áður en hún kemst inn í vefina.', b: 'Ja 469' } },
  ],
  auka: [
    { id: 'vapp', n: 'Lömun af bóluefni', p: [0, 5.6, 0.5], alv: true, tala: 'Um 1 af milljón', h: 'Aðeins lifandi bóluefnið', x: 'Lifandi bóluefnið um munn getur í mjög sjaldgæfum tilvikum valdið lömun, um einu sinni á hverja milljón fyrstu gjafa. Þess vegna hefur verið rætt um að hætta notkun þess.', r: ['poliovapp'] },
  ],
  spurn: [
    { q: 'Af hverju verða mótefni gegn mænusótt að vera til áður en smit verður?', o: ['Veiran eyðir hreyfitaugafrumum sem koma ekki aftur', 'Veiran breytist á hverju ári', 'T-frumur ráða ein við veiruna', 'Mótefni myndast ekki eftir smit'], x: 'Hún verður að stöðvast strax.', b: 'Ja 469, 732' },
    { q: 'Hvar sest mótefnið 9H2 á veiruna?', o: ['Þar sem veiran festist á viðtakann', 'Á erfðaefnið inni í hylkinu', 'Á himnu frumunnar', 'Á fituhjúp veirunnar'], x: 'Það ýtir viðtakanum frá.', r: ['poliobygg'] },
    { q: 'Hvaða mótefni í þörmunum stöðvar mænusóttarveiruna?', o: ['IgA', 'IgE', 'IgD', 'Ekkert'], x: 'Það hlutleysir veiruna í slímhúðinni.', b: 'Ja 469' },
  ],
}
