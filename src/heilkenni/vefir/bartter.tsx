import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { KAL, KLOR, NA, Nyrungi, VATN, Veggur } from '../Pipla'

const TVO = [NA, KLOR, KAL, KLOR], EITT = [NA, KLOR], NATR = [NA]
export const Stadirnir = ({ v }: Senueigindi) => <Nyrungi lykill={v} merkt={v ? 'fjar' : 'lykkja'} efni={[{ c: NA, h: v ? 'fjar' : 'lykkja', tap: 0.8, n: 110 }, { c: VATN, h: 'safn', tap: v ? 0.25 : 0.7, n: 50 }]} merki={v ? 'Gitelman: minna salt tapast' : 'Bartter: mikið salt og vatn tapast'} />
export const Ferjan = ({ v }: Senueigindi) => <Veggur key={v === 2 ? 'g' : 'b'} d={{ opid: v ? 0.06 : 1, ferjur: 2, litir: v === 2 ? EITT : TVO }} nafn="Saltferja" lykill={v} merki={['Ferjan flytur salt inn', 'Saltið verður eftir', 'Önnur ferja bilar ofar'][v]} />
export const Kalium = ({ v }: Senueigindi) => <Nyrungi lykill={v} merkt={v ? 'safn' : ['lykkja', 'fjar']} efni={v === 2 ? [{ c: NA, h: 'safn', tap: 0.25, n: 70 }, { c: KAL, h: 'safn', tap: 1, inn: true, n: 60 }] : [{ c: NA, h: 'safn', tap: v ? 0.25 : 0.9, n: 110 }]} merki={['Of mikið salt er eftir', 'Aldósterón nær í salt', 'Kalíum fer út í staðinn'][v]} />
export const Lyfin = ({ v }: Senueigindi) => <Veggur key={v} d={{ opid: 1, ferjur: 2, tappi: 1, litir: v ? EITT : TVO }} nafn="Saltferja" lykill={v} merki={v ? 'Tíazíð stífla ferju Gitelman' : 'Fúrósemíð stíflar ferju Bartter'} />
export const Medferdin = ({ v }: Senueigindi) => v ? <Veggur key="e" d={{ opid: 1, ferjur: 2, tappi: 0.55, litir: NATR }} nafn="ENaC-göng" lykill={v} merki="Minna natríum inn, minna kalíum út" /> : <Nyrungi lykill={v} merkt="safn" efni={[{ c: NA, h: 'safn', tap: 0.5, n: 90 }, { c: KAL, h: 'safn', tap: 0.8, inn: true, n: 50 }]} merki="Salt og kalíum bætt upp" />
export const Fjoldinn = ({ v }: Senueigindi) => <Punktar key={v} n={1000} b={40} lit={v ? 2 : 1} c={v ? '#e0a050' : '#a88ae0'} merki={v ? 'Japan: um 2 af 1000' : 'Um 1 af 40.000'} />
