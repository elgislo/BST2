import type { P3 } from '../sjukdomar/Senur'
import type { Vefjagerd } from '../svid/vefur'
import type { Hlutinn } from '../utkirtlar/hlutar'

export const LIT = { skjald: '#c4563e', kalk: '#e8b84a', slag: '#d8383a', blaaed: '#3f6cc4', taug: '#ffd84a', brjosk: '#c8d4dc', hnod: '#f0c858', band: '#f3a23a', net: '#c0603c', mergur: '#9a4a78' }
export const SKJALD: Vefjagerd = { a: LIT.skjald, b: '#7a2620', tid: 16, hryf: 0.0015, blodrur: 0.7, btid: 46, gljai: 0.6 }
export const HETTA: Vefjagerd = { a: '#e0a03c', b: '#a9661e', tid: 12, hryf: 0.002, blodrur: 0.5, btid: 40, gljai: 0.5 }
export const NYRA: Vefjagerd = { a: '#a2453a', b: '#6a2420', tid: 6, hryf: 0.002, gljai: 0.55 }

/** Æðar og taugar í hnitum atlas.glb. Hægri hlið líkamans er við -x. */
export const HALSAED: P3[][] = [[[0.27, 4.62, 0], [0.31, 5, 0.02], [0.32, 5.4, 0.04], [0.3, 5.72, 0.02], [0.31, 6, -0.02]], [[0.3, 5.68, 0.03], [0.26, 5.82, 0.12], [0.28, 6, 0.12]]]
export const EFRI: P3[][] = [[[0.27, 5.78, 0.1], [0.23, 5.79, 0.17], [0.2, 5.7, 0.18], [0.19, 5.56, 0.12]], [[0.19, 5.56, 0.12], [0.2, 5.46, 0.17], [0.12, 5.28, 0.26], [0.02, 5.2, 0.28]], [[0.19, 5.56, 0.12], [0.22, 5.46, 0.04], [0.22, 5.32, 0]]]
export const NEDRI: P3[][] = [[[0.46, 4.66, -0.06], [0.4, 4.86, -0.08], [0.4, 5.08, -0.1], [0.34, 5.18, -0.12], [0.24, 5.12, -0.06], [0.2, 5.04, 0.01]], [[0.24, 5.12, -0.06], [0.2, 5.22, -0.05], [0.19, 5.36, -0.02]], [[0.24, 5.12, -0.06], [0.18, 5.08, -0.03]]]
export const RADDTAUG = (s: 1 | -1): P3[] => [[s * 0.15, 4.45, -0.12], [s * 0.12, 4.75, -0.07], [s * 0.115, 5.05, -0.01], [s * 0.12, 5.25, 0.005], [s * 0.12, 5.4, 0.04]]

export const HALS: Hlutinn[] = [
  { id: 'skjaldkirtill', n: 'Skjaldkirtill', l: 'Glandula thyroidea', x: 'Býr til T3 og T4, hormónin sem stilla hraða efnaskiptanna. Hann er tveir hlutar sitt hvorum megin við barkann og mjó brú á milli, vegur 15 til 20 g og er með stærstu innkirtlum líkamans.', b: 'Gu 907; Gr 1017', p: [-0.2, 5.25, 0.2], hl: -1 },
  { id: 'kalkkirtlar', n: 'Kalkkirtlar', l: 'Glandulae parathyroideae', x: 'Losa hormónið PTH, sem hækkar kalsíum í blóði þegar það lækkar. Tvö pör af litlum gulleitum kirtlum aftan á skjaldkirtlinum. Þeir geta skaddast við aðgerð á skjaldkirtli.', b: 'Gu 962, 965; Gr 1020, 1021', p: [0.17, 5.1, -0.03], hl: 1 },
  { id: 'barkakyli', n: 'Barkakýli', l: 'Larynx', x: 'Myndar hljóð með raddböndunum, sem eru inni í því, og getur lokað öndunarveginum fyrir neðan sig. Skjaldkirtillinn liggur rétt neðan við það.', b: 'Gr 1052, 1061; Gu 907', p: [-0.08, 5.66, 0.28], hl: -1 },
  { id: 'barki', n: 'Barki', l: 'Trachea', x: 'Leiðir loftið frá barkakýlinu niður í brjóstið. Brú skjaldkirtilsins liggur þvert framan á honum og stór kirtill getur þrengt að honum.', b: 'Gr 1017, 1021', p: [-0.06, 4.75, 0.1], hl: -1 },
  { id: 'velinda', n: 'Vélinda', l: 'Oesophagus', x: 'Vöðvarör frá koki niður í maga sem leiðir fæðuna þangað. Í hálsinum liggur það aftan við barkann. Í grófinni á milli þeirra ganga taugarnar upp að raddböndunum.', b: 'Gr 222, 1017, 1020', p: [0.06, 4.7, -0.12], hl: 1 },
  { id: 'raddtaug', n: 'Raddbandataug', l: 'Nervus laryngeus recurrens', x: 'Stýrir vöðvunum í barkakýlinu sem stilla raddböndin, öllum nema cricothyroid. Hún kemur úr flökkutauginni fyrir neðan kirtilinn, krækist þar undir stóra slagæð og fer svo upp grófina milli barka og vélinda. Hún er í hættu við aðgerð á kirtlinum og skaði breytir röddinni.', b: 'Gr 1020, 1021, 1069', p: [-0.12, 4.95, -0.03], hl: -1 },
  { id: 'efri', n: 'Efri skjaldkirtilsslagæð', l: 'Arteria thyroidea superior', x: 'Flytur blóð til skjaldkirtilsins og er önnur af tveimur aðalslagæðum hans. Hún er fyrsta grein ytri hálsslagæðar og kemur að kirtlinum ofan frá.', b: 'Gr 1019', p: [-0.2, 5.68, 0.17], hl: -1 },
  { id: 'nedri', n: 'Neðri skjaldkirtilsslagæð', l: 'Arteria thyroidea inferior', x: 'Nærir neðri hluta skjaldkirtilsins og kalkkirtlana. Hún kemur neðan frá, fer bak við hálsslagæðina og inn í kirtilinn.', b: 'Gr 1019, 1020', p: [0.4, 5, -0.09], hl: 1 },
  { id: 'halsaed', n: 'Samhálsslagæð', l: 'Arteria carotis communis', x: 'Ber blóð til höfuðsins og hálsins. Hún liggur utan við kirtilinn. Leggðu tvo fingur hjá barkakýlinu og þú finnur púlsinn.', b: 'Gr 216, 1018, 1128', p: [0.31, 5.2, 0.05], hl: 1 },
]
export const KVIDUR: Hlutinn[] = [
  { id: 'haegri', n: 'Hægri nýrnahetta', l: 'Glandula suprarenalis dextra', x: 'Börkurinn býr til kortisól og aldósterón og mergurinn adrenalín og noradrenalín. Hún er eins og píramídi í laginu og situr á efri enda nýrans, bak við lifrina. Hvor nýrnahetta vegur um 4 g.', b: 'Gu 921; Gr 386', p: [-0.42, 2.25, 0], hl: -1 },
  { id: 'vinstri', n: 'Vinstri nýrnahetta', l: 'Glandula suprarenalis sinistra', x: 'Býr til sömu hormón og sú hægri. Hún er hálfmánalaga og stærri og liggur bak við magann og brisið.', b: 'Gu 921; Gr 386', p: [0.5, 2.42, -0.08], hl: 1 },
  { id: 'nyru', n: 'Nýra', l: 'Ren', x: 'Síar blóðið og losar líkamann við úrgang í þvagi. Nýrnahettan situr ofan á því og er vafin í fitu ásamt því, en þunnt skilrúm er á milli.', b: 'Gu 303; Gr 386', p: [0.72, 1.6, 0], hl: 1 },
  { id: 'osaed', n: 'Kviðarósæð', l: 'Aorta abdominalis', x: 'Flytur blóð niður eftir kviðnum til líffæranna. Blóðið til nýrnahettunnar kemur úr þremur áttum: frá þindarslagæð, beint frá ósæðinni og frá nýrnaslagæð.', b: 'Gr 343, 387', p: [0.07, 1.45, 0.42], hl: 1 },
  { id: 'holaed', n: 'Neðri holæð', l: 'Vena cava inferior', x: 'Flytur blóð frá öllu neðan við þind aftur til hjartans. Hægri nýrnahettubláæðin er stutt og opnast beint hingað.', b: 'Gr 387, 390', p: [-0.13, 1.55, 0.36], hl: -1 },
  { id: 'slagaedar', n: 'Nýrnahettuslagæðar', l: 'Arteriae suprarenales', x: 'Flytja blóð til nýrnahettnanna. Margar grannar slagæðar koma ofan frá, frá hlið og neðan frá. Bláæðin út er aftur á móti yfirleitt bara ein.', b: 'Gr 387', p: [0.27, 2.36, 0.08], hl: 1 },
  { id: 'blaaedar', n: 'Nýrnahettubláæð', l: 'Vena suprarenalis', x: 'Tæmir kirtilinn og flytur blóðið burt. Vinstra megin liggur hún niður í nýrnabláæðina en hægra megin beint í holæðina.', b: 'Gr 387', p: [-0.27, 2.24, 0.14], hl: -1 },
]
