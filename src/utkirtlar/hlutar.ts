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
  { id: 'vangakirtill', n: 'Vangakirtill', l: 'Glandula parotidea', x: 'Losar þunnt munnvatn með ensíminu amýlasa, sem byrjar að melta sterkju. Munnvatnið bleytir líka matinn svo hann renni niður. Vanti það er erfitt að kyngja þurrum mat, þótt þú drekkir með. Þetta er stærsti munnvatnskirtillinn og liggur framan við eyrað.', b: '460; Gr 911, 913; Gu 775', p: [-6.3, -3.4, 2.4], hl: -1 },
  { id: 'vangagangur', n: 'Vangakirtilsgangur', l: 'Ductus parotideus', x: 'Ber munnvatnið úr vangakirtlinum inn í munninn. Stífli steinn ganginn kemst það ekki út og þá er sárt að borða, mest eitthvað súrt. Gangurinn fer yfir tyggivöðvann, beygir inn í gegnum kinnina og opnast við annan jaxlinn í efri gómi.', b: 'Gr 911, 913, 1102', p: [-6.2, -2.1, 4.9], hl: 1 },
  { id: 'kjalkakirtill', n: 'Kjálkabarðskirtill', l: 'Glandula submandibularis', x: 'Losar bæði þunnt munnvatn og slím. Slímið smyr matinn og leggst yfir slímhúðina, svo maturinn særi hana ekki. Kirtillinn er eins og krókur í laginu, liggur undir kjálkanum og sveigist upp í munnbotninn.', b: '460; Gr 1103; Gu 775', p: [-2.6, -5.9, 4.6], hl: -1 },
  { id: 'kjalkagangur', n: 'Kjálkabarðsgangur', l: 'Ductus submandibularis', x: 'Ber munnvatnið úr kjálkabarðskirtlinum fram í munninn. Hann er langur og liggur upp í móti og munnvatnið er slímugt, svo steinar myndast oftar hér en við vangakirtilinn. Hann opnast á lítilli vörtu við tunguhaftið. Lyftu tungunni fyrir framan spegil og þú sérð opið.', b: 'Gr 1103, 1130', p: [-1.2, -5.8, 6.2], hl: 1 },
  { id: 'tungudalskirtill', n: 'Tungudalskirtill', l: 'Glandula sublingualis', x: 'Losar munnvatn og slím beint undir tunguna um marga litla ganga. Munnvatnið skolar burt bakteríum og matarleifum. Þorni munnurinn koma sár í slímhúðina og tennurnar skemmast. Þetta er minnstur af stóru kirtlunum þremur og hann er möndlulaga.', b: 'Gr 1103, 1104; Gu 775, 776', p: [-1.6, -6.1, 7.2], hl: 1 },
  { id: 'tarakirtill', n: 'Tárakirtill', l: 'Glandula lacrimalis', x: 'Býr til tár allan tímann. Þau halda auganu röku, skola það og í þeim er lýsósím sem drepur bakteríur. Erti eitthvað augað losar kirtillinn miklu meira til að skola því burt. Hann situr ofan við augað, utan til, í gróf í ennisbeininu.', b: '286; Gr 932', p: [-4.3, 2.2, 7.4], hl: -1 },
  { id: 'tarapiplur', n: 'Lacrimal canaliculi', l: 'Canaliculi lacrimales', x: 'Taka við tárunum þegar þau eru komin yfir augað. Komi meira en þær ráða við renna tárin niður kinnarnar. Þetta eru tvær fínar pípur, ein í hvoru augnloki, og þær byrja í litlu gati í augnkróknum.', b: '286; Gr 932', p: [-1.8, 0.85, 8.15], hl: 1 },
  { id: 'tarapoki', n: 'Tárapoki', l: 'Saccus lacrimalis', x: 'Dregur tárin inn úr píplunum þegar þú blikkar. Líklega togar vöðvi þá í vegginn svo pokinn víkkar og sogar. Þaðan renna tárin niður táragöngin.', b: 'Gr 932', p: [-1.55, 0.45, 7.95], hl: 1 },
  { id: 'taragangur', n: 'Táragöng', l: 'Ductus nasolacrimalis', x: 'Leiða tárin úr tárapokanum niður í nefholið, þar sem þau blandast slíminu. Þess vegna rennur úr nefinu þegar þú grætur.', b: '286; Gr 932', p: [-1.5, -0.4, 7.7], hl: 1 },
  { id: 'tyggjavodvi', n: 'Tyggivöðvi', l: 'Musculus masseter', x: 'Lyftir kjálkanum og lokar munninum þegar þú bítur. Spenntu kjálkann og þú finnur vöðvann undir fingrunum. Hann er ekki kirtill, en vangakirtillinn liggur að hluta ofan á honum.', b: 'Gr 911, 977', p: [-5.3, -5, 3.6], hl: -1 },
  { id: 'andlitstaug', n: 'Andlitstaug', l: 'Nervus facialis [VII]', x: 'Hreyfir vöðvana í andlitinu. Hún greinist inni í vangakirtlinum í fimm greinahópa. Skaddist hún þegar kirtillinn er fjarlægður lamast andlitið þeim megin. Hún stýrir samt ekki vangakirtlinum, það gerir tungu- og koktaugin.', b: 'Gr 901, 912, 1104', p: [-6.6, 1, 4.2], hl: -1 },
]
