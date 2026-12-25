import type { P3 } from '../sjukdomar/Senur'
import type { Vefjagerd } from '../svid/vefur'

export const LIT = { vanga: '#e0a06a', kjalka: '#d9806a', tungu: '#c98ab0', tar: '#7ab8d8', gangur: '#ffe09a', taug: '#ffd84a', mjolk: '#fff2d8', fita: '#e8c06a' }
export const KIRTILL = (a: string, b: string): Vefjagerd => ({ a, b, tid: 1.6, hryf: 0.02, blodrur: 0.9, btid: 3.4, gljai: 0.55 })
export const BEIN: Vefjagerd = { a: '#d8c8a8', b: '#a08a68', tid: 1.4, hryf: 0.008, gljai: 0.15 }
export const TONN: Vefjagerd = { a: '#eee6d4', b: '#c8b894', tid: 2, hryf: 0.003, gljai: 0.8 }
export const VODVI: Vefjagerd = { a: '#a8433c', b: '#6e2420', tid: 1.3, hryf: 0.014, gljai: 0.45 }
export const TUNGA: Vefjagerd = { a: '#cf7a78', b: '#96484c', tid: 3, hryf: 0.03, gljai: 0.7 }
export const HUD: Vefjagerd = { a: '#c89078', b: '#b07a64', tid: 0.5, hryf: 0.004, gljai: 0.3 }

/** Gangar og taugar í höfðinu, í hnitum hofud.glb (1 eining = 10 mm, hægri hlið við -x). */
export const VANGAGANGUR: P3[] = [[-6.15, -2, 4.0], [-6.32, -2.05, 4.6], [-6.05, -2.2, 5.2], [-5.0, -2.8, 5.75], [-3.7, -3.6, 5.85], [-3.1, -3.95, 5.8]]
export const KJALKAGANGUR: P3[] = [[-2.1, -5.5, 4.9], [-1.5, -5.75, 5.8], [-0.95, -5.75, 6.6], [-0.55, -5.55, 7.3], [-0.25, -5.2, 7.8]]
export const ANDLIT: P3[][] = [
  [[-3.9, -1.2, -0.4], [-4.9, -2.1, 0.5], [-5.7, -2.6, 1.8]],
  [[-5.7, -2.6, 1.8], [-6.3, -1.4, 2.8], [-6.75, 0.2, 3.7], [-6.6, 1.8, 4.8]], [[-5.7, -2.6, 1.8], [-6.35, -1.7, 3.6], [-6.45, -0.6, 5.0], [-5.9, 0, 6.3]],
  [[-5.7, -2.6, 1.8], [-6.2, -3, 3.4], [-6.1, -3.2, 4.8], [-5.6, -3.6, 6.4], [-4.8, -4, 7.4]], [[-5.7, -2.6, 1.8], [-5.8, -4.6, 2.4], [-5.35, -6.2, 3.6], [-4.7, -6.9, 5.2], [-3.9, -7.1, 6.6]], [[-5.7, -2.6, 1.8], [-5.6, -4.8, 1.4], [-5.35, -6.8, 1.9], [-4.9, -8.6, 2.8]],
]

/** Hlutarnir sem hægt er að smella á. p er staður nafnsins og hl segir hvorum megin það er. */
export interface Hlutinn { id: string; n: string; l: string; x: string; b: string; r?: string[]; p: P3; hl: -1 | 1 }
export const HOFUD: Hlutinn[] = [
  { id: 'vangakirtill', n: 'Vangakirtill', l: 'Glandula parotidea', x: 'Stærsti munnvatnskirtillinn. Hann liggur framan við eyrað og nær fram á miðjan tyggivöðvann. Munnvatnið úr honum er þunnt og ríkt af amýlasa.', b: 'Gr 911, 913; Gu 775', p: [-6.3, -3.4, 2.4], hl: -1 },
  { id: 'vangagangur', n: 'Vangakirtilsgangur', l: 'Ductus parotideus', x: 'Fer yfir tyggivöðvann, beygir inn í gegnum kinnina og opnast við annan jaxlinn í efri gómi.', b: 'Gr 911, 1102', p: [-6.2, -2.1, 4.9], hl: 1 },
  { id: 'kjalkakirtill', n: 'Kjálkabarðskirtill', l: 'Glandula submandibularis', x: 'Krókur sem liggur undir kjálkanum og sveigist upp í munnbotninn. Hann losar bæði þunnt munnvatn og slím.', b: 'Gr 1103; Gu 775', p: [-2.6, -5.9, 4.6], hl: -1 },
  { id: 'kjalkagangur', n: 'Kjálkabarðsgangur', l: 'Ductus submandibularis', x: 'Liggur fram eftir munnbotninum og opnast á lítilli vörtu við tunguhaftið. Lyftu tungunni fyrir framan spegil og þú sérð opið.', b: 'Gr 1103', p: [-1.2, -5.8, 6.2], hl: 1 },
  { id: 'tungudalskirtill', n: 'Tungudalskirtill', l: 'Glandula sublingualis', x: 'Minnstur af stóru kirtlunum þremur og á stærð við möndlu. Hann opnast með mörgum litlum göngum undir tungunni.', b: 'Gr 1103, 1104', p: [-1.6, -6.1, 7.2], hl: 1 },
  { id: 'tarakirtill', n: 'Tárakirtill', l: 'Glandula lacrimalis', x: 'Situr ofan við augað, utan til, í gróf í ennisbeininu. Margir litlir gangar tæma hann undir efra augnlokið.', b: 'Gr 932; 286', p: [-4.3, 2.2, 7.4], hl: -1 },
  { id: 'tarapiplur', n: 'Lacrimal canaliculi', l: 'Canaliculi lacrimales', x: 'Tvær fínar pípur, ein í hvoru augnloki. Þær byrja í litlu gati í augnkróknum og soga til sín tárin.', b: 'Gr 932', p: [-1.8, 0.85, 8.15], hl: 1 },
  { id: 'tarapoki', n: 'Tárapoki', l: 'Saccus lacrimalis', x: 'Tekur við tárunum úr píplunum. Þegar þú blikkar togar vöðvi í vegginn og pokinn sogar.', b: 'Gr 932', p: [-1.55, 0.45, 7.95], hl: 1 },
  { id: 'taragangur', n: 'Táragöng', l: 'Ductus nasolacrimalis', x: 'Leiða tárin niður í nefholið. Þess vegna rennur úr nefinu þegar þú grætur.', b: 'Gr 932; 286', p: [-1.45, -1.2, 7.4], hl: 1 },
  { id: 'tyggjavodvi', n: 'Tyggivöðvi', l: 'Musculus masseter', x: 'Lokar munninum þegar þú bítur. Spenntu kjálkann og þú finnur hann undir fingrunum. Vangakirtillinn liggur að hluta ofan á honum.', b: 'Gr 911', p: [-5.3, -5, 3.6], hl: -1 },
  { id: 'andlitstaug', n: 'Andlitstaug', l: 'Nervus facialis [VII]', x: 'Greinist inni í vangakirtlinum í fimm greinahópa. Hún á því alltaf á hættu að skaddast þegar kirtillinn er fjarlægður.', b: 'Gr 912', p: [-6.6, 1, 4.2], hl: -1 },
]
export const BRJOST: Hlutinn[] = [
  { id: 'varta', n: 'Geirvarta', l: 'Papilla mammaria', x: 'Mjólkurgangarnir opnast hér hver fyrir sig. Fjórða millirifjataugin nemur snertinguna.', b: 'Gr 139', p: [0, -0.95, 6.2], hl: 1 },
  { id: 'gangar', n: 'Mjólkurgangar', l: 'Ductus lactiferi', x: 'Kennslubækur segja að þeir séu 15 til 20. Ómskoðun á konum með barn á brjósti fann að meðaltali 9, og þeir greinast strax innan við vörtubauginn.', b: 'Gr 139', r: ['ramsay05'], p: [-0.2, -0.6, 4], hl: 1 },
  { id: 'bledlar', n: 'Bleðlar', l: 'Lobuli glandulae mammariae', x: 'Klasar af blöðrum sem búa til mjólkina. Þeir eru litlir þar til á meðgöngu.', b: 'Gr 139; Gu 1014', p: [-0.2, 3.2, 2.3], hl: -1 },
  { id: 'fita', n: 'Fita', l: 'Tela adiposa', x: 'Stærstur hluti brjóstsins utan brjóstagjafar. Kirtilvefurinn er meiri meðan mjólk er framleidd.', b: 'Gr 139', p: [0, 5.4, 0.9], hl: 1 },
  { id: 'bond', n: 'Suspensory ligaments', l: 'Ligamenta suspensoria mammaria', x: 'Bandvefsbönd sem festast í leðurhúðina og halda brjóstinu uppi.', b: 'Gr 139', p: [-0.1, 4.6, 2.75], hl: 1 },
  { id: 'brjostvodvi', n: 'Stóri brjóstvöðvi', l: 'Musculus pectoralis major', x: 'Brjóstið hvílir á himnu yfir honum. Þunnt laust lag á milli leyfir því að hreyfast.', b: 'Gr 139', p: [0, 6.8, -0.5], hl: -1 },
  { id: 'rif', n: 'Rif', l: 'Costae', x: 'Botn brjóstsins nær frá öðru til sjötta rifs.', b: 'Gr 139', p: [0, -5.3, -1.7], hl: -1 },
]
