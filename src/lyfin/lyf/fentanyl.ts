import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffb0e0'

export const fentanyl: Lyfjagogn = {
  id: 'fentanyl', n: 'Fentanýl', efni: 'Fentanýl', serheiti: ['Durogesic'], flokkur: 'heili', lina: 'Sterkir verkir og svæfing', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Plástur, sprauta eða munnsogstafla', x: 'Fentanýl er svo öflugt að lítið magn dugar. Því kemst nóg í gegnum húðina úr plástri, eða slímhúð munnsins.', b: 'RD 554, 556', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið berst hratt til heilans.'),
    { id: 'heili', n: 'Heili og mæna', h: 'Sest á μ-viðtaka', x: 'Verkunin byrjar hraðar og varir skemur en af morfíni. Áhrifin dvína fljótt því lyfið dreifist úr heilanum út í aðra vefi. Það fer hægar úr líkamanum og magnið í blóðinu helmingast á um 2 til 7 tímum eftir gjöf í æð.', b: 'RD 556, 557', r: ['mather83', 'streisand91'], vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Fentanýl kveikir á μ-viðtakanum', x: 'Fentanýl sest í sama vasa og morfín og virkjar Gi-prótein. Taugafruman losar þá minna boðefni og boð um sársauka veikjast. Það gerir sama og morfín, en mun minna magn þarf.', b: 'RD 551, 557', r: ['nalfen'], an: ['Verkjaboð berast upp', 'Skyntaugar senda boð um sársauka um mænuna til heilans. Líkaminn á sín eigin efni sem dempa þau á μ-viðtökum.', 'RD 549, 551'], smatt: [['Raunveruleg bygging μ-viðtaka úr mönnum með fentanýli og G-próteini, skorin í tvennt.', ['nalfen']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'fentanyl', teg: 'orvi', deyfir: true, skali: 0.72, x: 0.3, y: 0.8, himna: 1.5, litir: ['#d88fb8', '#6e2f58', '#f4d0e4'], n: ['μ-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Fentanýl', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'verkir', n: 'Verkir', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Sársaukinn dofnar', med: { h: 'Bráðir verkir og svæfing', x: 'Lyfið er mikið notað í svæfingum og við bráðum verkjum. Plásturinn er notaður við langvinnum verkjum.', b: 'RD 556, 557' } },
  ],
  auka: [
    { id: 'ondun', n: 'Öndun', p: [0, 4.6, 0.7], tala: 'Hættulegast', h: 'Öndunin hægist', x: 'Eins og af morfíni. Ólöglega framleitt fentanýl er orðið stór orsök dauðsfalla af ofskömmtun, því örlítið magn er nóg.', b: 'RD 552, 557' },
    { id: 'haegdir', n: 'Hægðatregða', p: KVID, tala: 'Algengt', h: 'Þarmarnir hægja á sér', x: 'Eins og af morfíni.', b: 'RD 552, 556' },
  ],
  spurn: [
    { q: 'Hvers vegna er hægt að gefa fentanýl í plástri?', o: ['Það er svo öflugt að lítið magn dugar', 'Það er stórt prótein', 'Húðin breytir því í morfín', 'Það virkar bara í húðinni'], x: 'Lítið magn kemst í gegnum húðina.', b: 'RD 556' },
    { q: 'Hvernig er fentanýl ólíkt morfíni?', o: ['Byrjar hraðar og varir skemur', 'Virkar á annan viðtaka', 'Bælir ekki öndun', 'Er ekki ópíóíði'], x: 'Viðtakinn er sá sami.', b: 'RD 557' },
  ],
}
