/** Kerfi sem koma fyrir í mörgum röskunum. Textinn um hverja röskun kemur beint úr skránni, ekkert er skrifað tvisvar. */
import type { Texti } from '../sjukdomar/gerd'
import type { Roskun } from './gerd'
import { RASKANIR } from './skra'
import type { P3 } from './vefir/sameiginlegt/Heilanet'

export interface Kerfi { id: string; n: string; h: string; x: string; b?: string; r?: string[]; litur: string; /** Staður í stadir.ts. */ stad?: string; /** Orðstofn boðefnis sem leitað er að í textunum. */ ord?: RegExp; /** Brautir boðefnisins í hnitum heili.glb. */ leidir?: P3[][]; /** Net sem lýsa. */ net?: string[]; p: P3 }
export interface Tengd { s: Roskun; t: Texti; an?: Texti }

const VTA: P3 = [0.03, 6.72, -0.08], LC: P3 = [0.04, 6.56, -0.2], RAPHE: P3 = [0.02, 6.62, -0.16], HYP: P3 = [0.05, 6.92, 0.11], BF: P3 = [0.08, 6.86, 0.22]
export const KERFI: Kerfi[] = [
  { id: 'mandla', n: 'Mandla', litur: '#ff7a7a', stad: 'mandla', p: [0.25, 6.87, 0.1], net: ['mandla'], h: 'Metur hvað skiptir máli', x: 'Mandlan gefur upplifunum tilfinningalegt vægi og varar við hættu.', b: 'Me 561' },
  { id: 'framheili', n: 'Framheili', litur: '#ffd27a', stad: 'framheili', p: [0.15, 7.4, 0.6], net: ['ennisblad'], h: 'Skipuleggur og hemur', x: 'Fremsti hluti framheilans tekur þátt í ákvörðunum, áætlunum og því að hemja viðbrögð.', b: 'Me 78, 563' },
  { id: 'umbun', n: 'Umbunarkjarni', litur: '#ffb347', stad: 'umbun', p: [0.12, 6.9, 0.32], leidir: [[VTA, [0.08, 6.78, 0.1], [0.12, 6.9, 0.32]]], h: 'Hér mætast hvöt og umbun', x: 'Dópamín berst hingað úr miðheila. Kerfið lætur okkur sækjast eftir því sem gafst vel síðast.', b: 'Me 74, 167' },
  { id: 'eyja', n: 'Eyjarbörkur', litur: '#7fd8d0', stad: 'eyja', p: [0.42, 7.1, 0.15], h: 'Les líkamann', x: 'Eyjarbörkurinn liggur djúpt og vinnur úr boðum um hvernig okkur líður í líkamanum.', b: 'Me 295' },
  { id: 'dreki', n: 'Dreki', litur: '#a8d87a', stad: 'dreki', p: [0.3, 6.87, -0.12], net: ['dreki'], h: 'Geymir samhengið', x: 'Drekinn tengir minningar við stað og stund.', b: 'Me 76, 563' },
  { id: 'undirstuka', n: 'Undirstúka', litur: '#ff9ad0', stad: 'undirstuka', p: HYP, net: ['undirstuka'], h: 'Stýrir líkamanum', x: 'Hungur, svefn, hiti og streita fara í gegnum undirstúkuna.', b: 'Me 74; Gu 846' },
  { id: 'stofn', n: 'Heilastofn', litur: '#8fb0ff', stad: 'stofn', p: [0.03, 6.62, -0.12], net: ['bru', 'midheili'], h: 'Kveikir og slekkur', x: 'Hér eru stöðvar sem stilla árvekni og svefn. Þaðan koma noradrenalín og serótónín.', b: 'Me 72, 80' },
  { id: 'djupkjarnar', n: 'Djúpkjarnar', litur: '#d8a0ff', stad: 'djupkjarnar', p: [0.15, 7.05, 0.15], net: ['djupkjarnar'], h: 'Vanar og hreyfing', x: 'Djúpkjarnarnir velja hreyfingar og festa vana í sessi.', b: 'Me 80, 167' },
  { id: 'dopamin', n: 'Dópamín', litur: '#ffb347', ord: /dópamín/i, p: VTA, net: ['midheili'], leidir: [[VTA, [0.08, 6.8, 0.1], [0.12, 6.9, 0.32]], [VTA, [0.1, 6.95, 0.35], [0.15, 7.3, 0.65]], [VTA, [0.1, 6.9, 0], [0.15, 7.05, 0.15]]], h: 'Hvöt, umbun og hreyfing', x: 'Þrjár aðalbrautir fara úr miðheila: í djúpkjarna, umbunarkerfið og framheilann.', b: 'Me 74, 167' },
  { id: 'serotonin', n: 'Serótónín', litur: '#8fe0a0', ord: /serótónín/i, p: RAPHE, net: ['bru'], leidir: [[RAPHE, [0.06, 6.9, 0.1], [0.14, 7.35, 0.6]], [RAPHE, [0.08, 7, -0.1], [0.12, 7.6, -0.2]], [RAPHE, [0.15, 6.8, 0], [0.25, 6.87, 0.1]]], h: 'Dreifist um allan heilann', x: 'Frumurnar eru í miðlínu heilastofnsins en þræðirnir ná víða. Áhrifin fara eftir viðtakanum.', b: 'Me 72, 196' },
  { id: 'noradrenalin', n: 'Noradrenalín', litur: '#ff8a6a', ord: /noradrenalín/i, p: LC, net: ['bru'], leidir: [[LC, [0.06, 6.9, 0], [0.14, 7.4, 0.55]], [LC, [0.08, 7, -0.25], [0.12, 7.55, -0.4]], [LC, [0.15, 6.75, -0.05], [0.25, 6.87, 0.1]]], h: 'Árvekni og viðbragð', x: 'Lítill kjarni í brúnni sendir það um allan heilann. Í líkamanum sér það um viðbúnað.', b: 'Me 72, 177' },
  { id: 'gaba', n: 'GABA', litur: '#7fc8ff', ord: /GABA/, p: [0.15, 7.05, 0.15], net: ['ennisblad', 'hvirfilblad', 'gagnaugablad'], h: 'Helsta bremsan', x: 'GABA er helsta hamlandi boðefni heilans. Benzódíazepín og áfengi magna áhrif þess.', b: 'Me 253, 587' },
  { id: 'glutamat', n: 'Glútamat', litur: '#ffa0b8', ord: /glútamat/i, p: [0.12, 7.35, 0.45], net: ['ennisblad', 'hvirfilblad', 'dreki'], h: 'Helsti hvatinn', x: 'Glútamat er helsta örvandi boðefni heilans og vegur salt við GABA. Það er lykill að námi og minni.', b: 'Me 251' },
  { id: 'kortisol', n: 'Kortisól', litur: '#ffe07a', ord: /kortisól/i, p: HYP, net: ['undirstuka', 'heiladingull'], leidir: [[HYP, [0.04, 6.8, 0.17], [0.03, 6.72, 0.2]]], h: 'Streitan sem endist', x: 'Undirstúka og heiladingull láta nýrnahetturnar losa kortisól. Það hefur svo áhrif aftur á heilann.', b: 'Me 76, 564' },
  { id: 'orexin', n: 'Órexín', litur: '#d0b0ff', ord: /órexín/i, p: HYP, net: ['undirstuka'], leidir: [[HYP, [0.06, 6.75, 0], [0.03, 6.6, -0.14]], [HYP, [0.08, 6.9, 0.2], BF]], h: 'Heldur vökunni stöðugri', x: 'Fáar frumur í undirstúku ná til allra helstu vökustöðva heilans.', b: 'Me 88' },
]
type Heimild = Texti & { h: string }
/** Allt sem skráin segir um röskunina sjálfa, í þeirri röð sem leitað er að boðefni. */
const textar = (s: Roskun): Heimild[] => [...s.hvar.stadir.map((x) => x.med as Heimild), s.bilun.sjuk, ...s.framvinda.stig.slice(1), ...s.einkenni.flatMap((e) => e.kedja.map((k) => ({ h: e.n, x: `${e.x} ${k}`, b: e.b, r: e.r }))), ...(s.inngrip ?? [])]
export const tengdar = (k: Kerfi): Tengd[] => RASKANIR.flatMap((s): Tengd[] => {
  if (k.stad) { const x = s.hvar.stadir.find((q) => q.id === k.stad); return x ? [{ s, t: x.med as Texti, an: x.an as Texti | undefined }] : [] }
  const t = textar(s).find((x) => k.ord!.test(`${x.h} ${x.x}`)); return t ? [{ s, t }] : []
})
