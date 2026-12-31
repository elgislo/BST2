import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#9fe0c0'

export const oktreotid: Lyfjagogn = {
  id: 'oktreotid', n: 'Oktreótíð', efni: 'Oktreótíð', serheiti: ['Sandostatin'], flokkur: 'hormon', lina: 'Sómatóstatínhliðstæður', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð eða vöðvi', h: 'Sprauta eða forðasprauta', x: 'Lyfið er sprautað undir húð nokkrum sinnum á dag, eða sem forðasprauta í vöðva á fjögurra vikna fresti. Nær allt skilar sér í blóðið.', b: 'GG 1113; RD 433', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Það helmingast á um einum og hálfum tíma, mun hægar en sómatóstatín.'),
    { id: 'heili', n: 'Heiladingull', h: 'Á sómatóstatínviðtaka', x: 'Lyfið sest mest á sómatóstatínviðtaka 2 og 5, meðal annars í heiladinglinum.', b: 'GG 1113', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónin haldast inni', x: 'Lyfið líkir eftir sómatóstatíni og kveikir á viðtakanum. Viðtakinn virkjar hamlandi G-prótein og fruman losar minna af hormónum sínum. Lyfið er stuttur hringur úr átta amínósýrum, með sama kjarna og sómatóstatín.', b: 'GG 1108, 1112; RD 432', r: ['sstbygg'], an: ['Sómatóstatín bremsar hormón', 'Sómatóstatín dregur úr losun vaxtarhormóns, TSH, insúlíns, glúkagons og flestra meltingarhormóna. Það brotnar niður á fáum mínútum.', 'RD 432'], smatt: [['Raunveruleg bygging sómatóstatínviðtaka 2 úr mönnum með oktreótíði og G-próteini.', ['sstbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'oktreotid', teg: 'orvi', skali: 0.86, y: 0.9, himna: 1.5, litir: ['#a0c8b8', '#2e5a4a', '#d4f0e4'], n: ['Sómatóstatínviðtaki 2', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Oktreótíð', -120], uti: 'Utan frumu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'gh', n: 'Heiladingull', p: [0, 6.55, 0.3], hl: 90, lif: ['heili'], d: 9, m: 'Minna vaxtarhormón', an: { h: 'Æxli sem myndar vaxtarhormón', x: 'Hjá fullorðnum stækka þá hendur, fætur og kjálki.', b: 'RD 435' }, med: { h: 'Gildin verða eðlileg hjá um 65%', x: 'Forðalyfið færir vaxtarhormón og IGF-1 í eðlilegt horf hjá um 65% og getur minnkað æxlið. Það vex aftur ef hætt er.', b: 'GG 1113, 1126' } },
    { id: 'thormar', n: 'Þarmar', p: [0.2, 1.2, 0.8], hl: -90, lif: [], d: 8, m: 'Minni seyti', an: { h: 'Krabbalíki', x: 'Æxli úr innkirtlafrumum þarma losar efni sem valda niðurgangi og roða.', b: 'RD 225' }, med: { h: 'Æxlið losar minna', x: 'Lyfið dregur úr losun frá innkirtlaæxlum, þar á meðal krabbalíki. Það þrengir líka æðar í kviðnum og er notað við blæðingu frá æðahnútum í vélinda.', b: 'RD 225, 297, 432' } },
  ],
  auka: [
    { id: 'magi', n: 'Kviður', p: KVID, tala: 'Allt að helmingur', h: 'Niðurgangur, ógleði og kviðverkir', x: 'Einkennin minnka oftast með tímanum.', b: 'GG 1113' },
    { id: 'gall', n: 'Gallblaðra', p: [-0.35, 2.6, 0.75], tala: 'Um fjórðungur', h: 'Gallgrugg og gallsteinar', x: 'Gallblaðran dregst minna saman og minna gall er seytt.', b: 'GG 1113; RD 433' },
  ],
  spurn: [
    { q: 'Hvers vegna er oktreótíð notað í stað sómatóstatíns?', o: ['Það endist mun lengur', 'Það er sterkara á insúlín', 'Það fer í heilann', 'Það er tekið inn'], x: 'Sómatóstatín brotnar niður á fáum mínútum.', b: 'GG 1113; RD 432' },
    { q: 'Hvað gerir oktreótíð við losun hormóna?', o: ['Dregur úr henni', 'Eykur hana', 'Breytir henni ekki', 'Eykur aðeins insúlín'], x: 'Það líkir eftir sómatóstatíni.', b: 'RD 432' },
    { q: 'Hvaða aukaverkun kemur hjá um fjórðungi?', o: ['Gallgrugg eða gallsteinar', 'Hárlos', 'Hósti', 'Svefnleysi'], x: 'Gallblaðran dregst minna saman.', b: 'GG 1113' },
  ],
}
