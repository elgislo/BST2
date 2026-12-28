import type { P3 } from '../sjukdomar/Senur'
import type { Vefjagerd } from '../svid/vefur'

/** Hlutar hægra augans úr auga.glb. Nefið er við +x og sjónásinn vísar að +z. */
export interface Augnhluti { id: string; n: string; l: string; x: string; b: string; r?: string[]; p: P3; hl: -1 | 1; gerd: Vefjagerd }
const V = { a: '#b8443c', b: '#6e201e', tid: 5, hryf: 0.012, gljai: 0.7 }, T = { a: '#f2dfa8', b: '#c49c58', tid: 6, hryf: 0.01, gljai: 0.5 }
/** Kvarði svo augað úr líkaninu passi við Framauga. */
export const KV = 23
export const TOTT: Augnhluti[] = [
  { id: 'efri', n: 'Efri beini vöðvinn', l: 'Musculus rectus superior', x: 'Lyftir auganu og snýr því um leið aðeins inn á við. III. heilataug stýrir honum.', b: 'Gr 937, 939', p: [0.04, 0.14, -0.06], hl: -1, gerd: V },
  { id: 'nedri', n: 'Neðri beini vöðvinn', l: 'Musculus rectus inferior', x: 'Lætur augað síga og snýr því um leið aðeins inn á við. III. heilataug stýrir honum.', b: 'Gr 937, 939', p: [0.03, -0.13, -0.05], hl: -1, gerd: V },
  { id: 'mid', n: 'Miðlægi beini vöðvinn', l: 'Musculus rectus medialis', x: 'Snýr auganu að nefinu. III. heilataug stýrir honum.', b: 'Gr 937, 940', p: [0.15, 0.03, -0.04], hl: 1, gerd: V },
  { id: 'hlid', n: 'Hliðlægi beini vöðvinn', l: 'Musculus rectus lateralis', x: 'Snýr auganu frá nefinu. Hann er eini vöðvinn sem VI. heilataug stýrir.', b: 'Gr 937, 940', p: [-0.13, 0.02, -0.05], hl: -1, gerd: V },
  { id: 'efriska', n: 'Efri skávöðvi', l: 'Musculus obliquus superior', x: 'Sinin fer í gegnum litla trissu við nefið og snýr þar við. Vöðvinn dregur sjáaldrið niður og út og IV. heilataug stýrir honum.', b: 'Gr 940, 941', p: [0.17, 0.13, -0.02], hl: 1, gerd: { ...V, a: '#c8605a' } },
  { id: 'nedriska', n: 'Neðri skávöðvi', l: 'Musculus obliquus inferior', x: 'Kemur frá gólfi augntóttarinnar framan til, ólíkt hinum sem koma aftan að. Hann dregur sjáaldrið upp og út.', b: 'Gr 940, 941', p: [0.06, -0.135, 0.08], hl: 1, gerd: { ...V, a: '#c8605a' } },
  { id: 'trissa', n: 'Trissan', l: 'Trochlea', x: 'Lykkja úr trefjabrjóski sem sin efri skávöðvans rennur í gegnum. Hún breytir stefnu togsins.', b: 'Gr 940', p: [0.16, 0.165, 0.13], hl: 1, gerd: { a: '#d8ecf0', b: '#8ab0bc', tid: 5, hryf: 0.01 } },
  { id: 'lyftir', n: 'Lyftivöðvi augnloks', l: 'Musculus levator palpebrae superioris', x: 'Liggur ofan á öllu hinu og lyftir efra augnlokinu. III. heilataug stýrir honum.', b: 'Gr 937, 938', p: [0.02, 0.19, 0.0], hl: -1, gerd: { ...V, a: '#d07a62', b: '#8a3a30' } },
  { id: 'lokplotur', n: 'Tarsal plates', l: 'Tarsus', x: 'Stífur bandvefur sem heldur lögun augnlokanna. Í þeim eru fitukirtlar sem hægja á uppgufun táranna.', b: 'Gr 929, 930', p: [-0.06, 0.1, 0.12], hl: -1, gerd: { a: '#e8cfc0', b: '#b08a78', tid: 4, hryf: 0.01, tvihlida: true } },
  { id: 'tarakirtill', n: 'Tárakirtill', l: 'Glandula lacrimalis', x: 'Situr ofan við augað, fjær nefinu. Tárin renna þaðan yfir hornhimnuna í átt að nefinu.', b: 'Gr 932', p: [-0.13, 0.13, 0.05], hl: -1, gerd: { a: '#e8b48a', b: '#a8683e', tid: 10, hryf: 0.02, blodrur: 0.2, btid: 22 } },
  { id: 'tarapoki', n: 'Tárapoki og táragöng', l: 'Saccus lacrimalis og ductus nasolacrimalis', x: 'Safna tárunum við nefið og leiða þau niður í nefholið. Þess vegna rennur úr nefinu þegar þú grætur.', b: 'Gr 932, 935, 1078', p: [0.15, -0.16, 0.08], hl: 1, gerd: { a: '#7ec4e0', b: '#3a7894', tid: 5, hryf: 0.01 } },
  { id: 'sjontaug', n: 'Sjóntaug', l: 'Nervus opticus', x: 'Flytur boðin úr sjónhimnunni. Hún er í raun hluti af heilanum og heilahimnurnar ná utan um hana alveg að auganu.', b: 'Gr 942', p: [0.24, 0.175, -0.42], hl: -1, gerd: T },
  { id: 'brarhnod', n: 'Ciliary ganglion', l: 'Ganglion ciliare', x: 'Hér skipta sefboðin úr III. heilataug um taugafrumu á leiðinni að hringvöðva lithimnunnar og brárvöðvanum.', b: 'Gr 943', p: [0.05, 0.07, -0.185], hl: -1, gerd: { a: '#ffd24a', b: '#c08a1c', tid: 5, hryf: 0.01 } },
  { id: 'taug3', n: 'III. heilataug', l: 'Nervus oculomotorius', x: 'Stýrir fjórum af vöðvunum sex og lyftivöðva augnloksins að auki. Hún ber líka sefboð til sjáaldursins.', b: 'Gr 897, 943', p: [0.148, 0.115, -0.349], hl: -1, gerd: { a: '#ffe27a', b: '#c89a34', tid: 6, hryf: 0.01 } },
  { id: 'taug4', n: 'IV. heilataug', l: 'Nervus trochlearis', x: 'Stýrir einum vöðva, efri skávöðvanum.', b: 'Gr 897, 940', p: [0.105, 0.097, -0.373], hl: -1, gerd: { a: '#c8f07a', b: '#7ea034', tid: 6, hryf: 0.01 } },
]
export interface Lagahluti { id: string; n: string; l: string; x: string; b: string; r?: string[]; z: number; m: number; gler?: number; gerd: Vefjagerd }
/** Lögin frá framhlið og aftur. z segir hvert hlutinn færist og m er miðja hans í líkaninu. */
export const LOGIN: Lagahluti[] = [
  { id: 'glaera', n: 'Hornhimna', l: 'Cornea', x: 'Glær gluggi sem þekur einn sjötta af yfirborðinu. Hér brotnar ljósið mest.', b: 'Gr 947; Gu 600', z: 0.46, m: 0.12, gler: 0.42, gerd: { a: '#bfe4ff', b: '#8ac0e8', tid: 2, hryf: 0.002, gljai: 1, tvihlida: true } },
  { id: 'lita', n: 'Lithimna', l: 'Iris', x: 'Litaði hringurinn. Opið í miðjunni er sjáaldrið.', b: 'Gr 947, 950', z: 0.36, m: 0.095, gerd: { a: '#5f93b8', b: '#2c5274', tid: 16, hryf: 0.03, gljai: 0.4, tvihlida: true } },
  { id: 'brarbaugur', n: 'Brárbaugur', l: 'Corpus ciliare', x: 'Vöðvi og fellingar. Vöðvinn stillir augasteininn og fellingarnar mynda augnvökvann.', b: 'Gr 950; Gu 606', z: 0.26, m: 0.085, gerd: { a: '#a8564a', b: '#5e2c2a', tid: 8, hryf: 0.02, tvihlida: true } },
  { id: 'augasteinn', n: 'Augasteinn', l: 'Lens', x: 'Glær og teygjanleg linsa sem breytir um lögun. Ský á honum kallast drer.', b: 'Gr 947', z: 0.17, m: 0.08, gler: 0.75, gerd: { a: '#ffe9b8', b: '#e0b870', tid: 2, hryf: 0.002, gljai: 1 } },
  { id: 'hlaup', n: 'Augnhlaup', l: 'Corpus vitreum', x: 'Glært hlaup sem fyllir aftari fjóra fimmtu augans. Það endurnýjast ekki. Með aldrinum verður hluti þess fljótandi og það getur losnað frá sjónhimnunni. Þá sjást oft flygsur og ljósglampar. Rifni sjónhimnan um leið getur hún losnað, svo það þarf að skoða strax.', b: 'Gr 947, 948; 302', r: ['legoff08', 'ramovecchi21'], z: 0.04, m: 0, gler: 0.35, gerd: { a: '#cfeaff', b: '#9cc8ea', tid: 2, hryf: 0.002, gljai: 1 } },
  { id: 'sjona', n: 'Sjónhimna', l: 'Retina', x: 'Innsta lagið. Hér eru ljósnemarnir.', b: 'Gr 951', z: -0.13, m: -0.01, gerd: { a: '#e88a5a', b: '#c4603c', tid: 3, hryf: 0.008, gljai: 0.6, tvihlida: true } },
  { id: 'aeda', n: 'Æða', l: 'Choroidea', x: 'Miðlagið. Þétt net æða og dökkt litarefni.', b: 'Gr 950', z: -0.3, m: 0, gerd: { a: '#8a3a2c', b: '#4a1a16', tid: 9, hryf: 0.02, tvihlida: true } },
  { id: 'hvita', n: 'Hvíta', l: 'Sclera', x: 'Þétt og ógegnsæ trefjahimna sem ver augað. Vöðvarnir festast á hana.', b: 'Gr 938, 949', z: -0.48, m: 0, gerd: { a: '#d8cec4', b: '#a8907e', tid: 3, hryf: 0.006, gljai: 0.7, tvihlida: true } },
]
