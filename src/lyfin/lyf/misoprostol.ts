import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffb38a'

export const misoprostol: Lyfjagogn = {
  id: 'misoprostol', n: 'Mísóprostól', efni: 'Mísóprostól', serheiti: ['Cytotec'], flokkur: 'hormon', lina: 'Magasár, fæðing og þungunarrof', litur: LYF,
  systur: [['Gemeprost'], 'RD 466'],
  form: { forlyf: 'Mísóprostól', virkt: 'Mísóprostólsýra' },
  ferd: [
    { ...munnur('Tafla', 'Mísóprostól er stöðug eftirmynd af prostaglandíni E1. Það má gleypa töfluna, en við fæðingu og þungunarrof er hún líka sett í leggöng.'), b: 'RD 400, 466' },
    { id: 'tharmar', n: 'Þarmar', h: 'Verður að virku sýrunni', x: 'Lyfið frásogast hratt og breytist strax í mísóprostólsýru, virka efnið. Matur hægir á frásoginu.', b: 'GG 1315', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(), b: '367' },
    { id: 'nyru', n: 'Út aftur', h: 'Með þvagi', x: 'Sýran fer aðallega út með þvagi. Magnið í blóði helmingast á 20 til 40 mínútum.', b: 'GG 1315', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'magi', n: 'Magi', p: [0.35, 2.75, 0.85], hl: 90, lif: ['magi'], d: 8, m: 'Minni sýra, sterkari slímhúð', an: { h: 'Bólgueyðandi lyf taka vörnina', x: 'Prostaglandín verja magann. Þau draga úr sýru, auka slím og bíkarbónat og halda blóðflæði í slímhúðinni. Lyf eins og íbúprófen stöðva myndun þeirra og þá geta komið sár.', b: 'GG 1314; RD 396, 400' }, med: { h: 'Kemur í stað þess sem vantar', x: 'Lyfið sest á prostaglandínviðtaka á frumunum sem mynda sýru og dregur úr sýrunni. Það ver gegn sárum af bólgueyðandi lyfjum álíka vel og ómeprazól.', b: 'GG 952, 1314' } },
    { id: 'leg', n: 'Legið', p: [-0.1, -0.1, 0.25], hl: -90, lif: ['leg'], m: 'Legið dregst saman', an: { h: 'Leghálsinn þarf að opnast', x: 'Í fæðingu þarf leghálsinn að mýkjast og opnast og legið að dragast saman í takti.', b: 'RD 466' }, med: { h: 'Samdráttur og mýkri legháls', x: 'Prostaglandín af E-gerð láta legið dragast saman og slaka á leghálsinum. Mísóprostól er notað til að koma fæðingu af stað. Í rannsókn WHO á yfir 18.000 konum var það gefið eftir fæðingu til að minnka blæðingu. Lítri eða meira blæddi hjá 4% eftir mísóprostól en 3% eftir oxýtósín.', b: 'RD 240, 466', r: ['misowho'] } },
    { id: 'rof', n: 'Þungunarrof', p: [0.35, -0.6, 0.4], hl: 90, lif: ['leg'], m: 'Með mífepristóni', med: { h: 'Lyfin tvö vinna saman', x: 'Mífepristón gerir legið næmara fyrir prostaglandínum. Síðan lætur mísóprostól legið dragast saman og tæma sig. Saman binda lyfin enda á þungun snemma á meðgöngu.', b: 'GG 952, 1185; RD 466' } },
  ],
  auka: [
    { id: 'nidurg', n: 'Niðurgangur', p: [0.6, 1.1, 0.9], tala: 'Allt að 30 af 100', h: 'Þarmarnir hreyfast meira', x: 'Niðurgangur og kviðverkir koma oftast á fyrstu tveimur vikunum og hverfa oft sjálf. Lyfið getur gert bólgusjúkdóm í þörmum verri.', b: 'GG 1315' },
    { id: 'thungun', n: 'Meðganga', p: [-0.1, -0.1, 0.25], alv: true, tala: 'Ef kona er þunguð', h: 'Legið getur dregist saman', x: 'Þess vegna má ekki nota lyfið við magasári á meðgöngu.', b: 'GG 1315' },
    { id: 'verkir', n: 'Verkir og ógleði', p: [0, 1, 0.9], tala: 'Algengt í fæðingu og þungunarrofi', h: 'Samdrættir í leginu', x: 'Verkir í legi, ógleði, uppköst og niðurgangur.', b: 'RD 466' },
  ],
  spurn: [
    { q: 'Hvers vegna valda lyf eins og íbúprófen magasárum?', o: ['Þau stöðva myndun prostaglandína sem verja magann', 'Þau auka sýru beint', 'Þau drepa frumur í maganum', 'Þau valda sýkingu'], x: 'Mísóprostól kemur í stað prostaglandínanna.', b: 'RD 400' },
    { q: 'Hvaða efni er virka efnið?', o: ['Mísóprostólsýra', 'Mísóprostól óbreytt', 'Prostaglandín E2', 'Mífepristón'], x: 'Lyfið breytist strax eftir frásog.', b: 'GG 1315' },
    { q: 'Hvers vegna má ekki nota lyfið við magasári á meðgöngu?', o: ['Það lætur legið dragast saman', 'Það hækkar blóðþrýsting', 'Það skaðar nýrun', 'Það veldur blóðleysi'], x: 'Sama verkun og nýtist í fæðingu.', b: 'GG 1315' },
  ],
}
