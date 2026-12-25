/** Gerðir og sameiginlegir hlutar fyrir ferð lyfsins, brautir heilans og áhrif á líffærin. Efni hvers lyfs er í lyf/. */
type P3 = [number, number, number]
/** Heiti lyfs. Töflurnar hér byrja tómar og skra.ts fyllir þær úr skránum í lyf/. */
export type Lyf = string
export type Form = 'virkt' | 'ovirkt' | 'forlyf' | 'tafla'
export interface Texti { h: string; x: string; b?: string; r?: string[] }
/** Stöð á ferð lyfsins. vegur vísar í leiðir í Ferdin.tsx. hlut segir hve stór hluti breytist úr fra í til á leiðinni. */
export interface Stod extends Texti { id: string; n: string; vegur: string; fra: Form; til: Form; hlut?: number; lif: string[]; /** Nafn á staðnum ef heiti leiðarinnar passar ekki. */ merki?: string }
/** Leið um heilann sem lyfið breytir. */
export interface Braut { id: string; n: string; litur: string; efni: string; upp: { p: P3; n: string; hl?: number }; leidir: P3[][]; mark: { p: P3; r: P3; n?: string; hl?: number; m?: P3 }[]; hlutar: string[]; an: Texti; med: Texti }
export interface Ahrif { id: string; n: string; p: P3; hl: number; /** Hæð merkisins þegar allir staðir sjást, svo merki skarist ekki. */ my?: number; lif?: string[]; sv?: 'aedar' | 'har' | 'taugar' | 'bolga' | 'heilastofn' | 'flogur' | 'blettur'; d?: number; blettur?: number; m: string; an?: Texti; med: Texti }
export const LYFLITUR: Record<Lyf, string> = {}, VIRKTEFNI: Record<Lyf, string> = {}
export const FERDIR: Record<Lyf, Stod[]> = {}, AHRIF: Record<Lyf, Ahrif[]> = {}

export const SMA = ['skeifugorn', 'asgorn', 'dausgorn'], THVAG = ['nyru', 'thvagleidarar', 'thvagbladra']
export const hjarta = (x = '', r?: string[]): Stod => ({ id: 'hjarta', n: 'Hjarta og lungu', h: 'Út um allan líkamann', x: `Blóðið fer í hægri hlið hjartans, gegnum lungun og þaðan með ósæðinni af stað. Lyfið fer því alls staðar, ekki bara þangað sem það á að virka.${x}`, b: '367', r, vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta', 'lungu'] })
export const munnur = (h: string, x: string, r?: string[]): Stod => ({ id: 'munnur', n: 'Munnur', h, x, b: '462', r, vegur: 'munnur', fra: 'tafla', til: 'tafla', lif: ['tunga', 'velinda'] })
export const HJ: P3 = [0.25, 3.8, 0.6], GONG: P3 = [0.6, 1.1, 0.9]
