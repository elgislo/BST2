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
  { id: 'skjaldkirtill', n: 'Skjaldkirtill', l: 'Glandula thyroidea', x: 'Tveir hlutar sitt hvorum megin við barkann og mjó brú á milli. Hann vegur 15 til 20 g og er með stærstu innkirtlum líkamans.', b: 'Gu 907; Gr 1018', p: [-0.2, 5.25, 0.2], hl: -1 },
  { id: 'kalkkirtlar', n: 'Kalkkirtlar', l: 'Glandulae parathyroideae', x: 'Tvö pör af litlum gulleitum kirtlum aftan á skjaldkirtlinum. Þeir stýra kalsíum í blóði og geta skaddast við aðgerð á skjaldkirtli.', b: 'Gr 1020, 1021', p: [0.17, 5.1, -0.03], hl: 1 },
  { id: 'barkakyli', n: 'Barkakýli', l: 'Larynx', x: 'Skjaldkirtillinn liggur rétt neðan við það. Raddböndin eru inni í því.', b: 'Gu 907; Gr 1018', p: [-0.08, 5.66, 0.28], hl: -1 },
  { id: 'barki', n: 'Barki', l: 'Trachea', x: 'Brú skjaldkirtilsins liggur þvert framan á barkanum. Stór kirtill getur þrengt að honum.', b: 'Gr 1018, 1021', p: [-0.06, 4.75, 0.1], hl: -1 },
  { id: 'velinda', n: 'Vélinda', l: 'Oesophagus', x: 'Liggur aftan við barkann. Í grófinni á milli þeirra ganga taugarnar upp að raddböndunum.', b: 'Gr 1020', p: [0.06, 4.7, -0.12], hl: 1 },
  { id: 'raddtaug', n: 'Afturhverf barkakýlistaug', l: 'Nervus laryngeus recurrens', x: 'Fer niður í brjóst, snýr þar við og kemur aftur upp bak við skjaldkirtilinn. Hún er í hættu við aðgerð á kirtlinum og skaði breytir röddinni.', b: 'Gr 1020, 1021', p: [-0.12, 4.95, -0.03], hl: -1 },
  { id: 'efri', n: 'Efri skjaldkirtilsslagæð', l: 'Arteria thyroidea superior', x: 'Fyrsta grein ytri hálsslagæðar. Hún kemur niður að efri enda kirtilsins.', b: 'Gr 1019', p: [-0.2, 5.68, 0.17], hl: -1 },
  { id: 'nedri', n: 'Neðri skjaldkirtilsslagæð', l: 'Arteria thyroidea inferior', x: 'Kemur neðan frá, fer bak við hálsslagæðina og inn í neðri hluta kirtilsins. Hún nærir líka kalkkirtlana.', b: 'Gr 1019, 1020', p: [0.4, 5, -0.09], hl: 1 },
  { id: 'halsaed', n: 'Samhálsslagæð', l: 'Arteria carotis communis', x: 'Liggur utan við kirtilinn. Leggðu tvo fingur hjá barkakýlinu og þú finnur púlsinn.', b: 'Gr 1018', p: [0.31, 5.2, 0.05], hl: 1 },
]
export const KVIDUR: Hlutinn[] = [
  { id: 'haegri', n: 'Hægri nýrnahetta', l: 'Glandula suprarenalis dextra', x: 'Eins og píramídi í laginu og situr á efri enda nýrans, bak við lifrina. Hvor nýrnahetta vegur um 4 g.', b: 'Gr 386; Gu 921', p: [-0.42, 2.25, 0], hl: -1 },
  { id: 'vinstri', n: 'Vinstri nýrnahetta', l: 'Glandula suprarenalis sinistra', x: 'Hálfmánalaga og stærri en sú hægri. Hún liggur bak við magann og brisið.', b: 'Gr 386', p: [0.5, 2.42, -0.08], hl: 1 },
  { id: 'nyru', n: 'Nýra', l: 'Ren', x: 'Nýrnahettan er vafin í fitu ásamt nýranu en þunnt skilrúm er á milli.', b: 'Gr 386', p: [0.72, 1.6, 0], hl: 1 },
  { id: 'osaed', n: 'Kviðarósæð', l: 'Aorta abdominalis', x: 'Blóðið til nýrnahettunnar kemur úr þremur áttum: frá þindarslagæð, beint frá ósæðinni og frá nýrnaslagæð.', b: 'Gr 387', p: [0.07, 1.45, 0.42], hl: 1 },
  { id: 'holaed', n: 'Neðri holæð', l: 'Vena cava inferior', x: 'Hægri nýrnahettubláæðin er stutt og opnast beint hingað.', b: 'Gr 387', p: [-0.13, 1.55, 0.36], hl: -1 },
  { id: 'slagaedar', n: 'Nýrnahettuslagæðar', l: 'Arteriae suprarenales', x: 'Margar grannar slagæðar koma ofan frá, frá hlið og neðan frá. Bláæðin út er aftur á móti yfirleitt bara ein.', b: 'Gr 387', p: [0.27, 2.36, 0.08], hl: 1 },
  { id: 'blaaedar', n: 'Nýrnahettubláæð', l: 'Vena suprarenalis', x: 'Tæmir kirtilinn. Vinstra megin liggur hún niður í nýrnabláæðina en hægra megin beint í holæðina.', b: 'Gr 387', p: [-0.27, 2.24, 0.14], hl: -1 },
]
