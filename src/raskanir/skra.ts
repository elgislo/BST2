/** Skrá yfir allar raskanir. Hver skrá í skra/ kemur sjálfkrafa inn. */
import { safna } from '../sjukdomar/safna'
import type { Roskun } from './gerd'

export const RASKANIR = safna(import.meta.glob<Record<string, Roskun>>('./skra/*.ts', { eager: true }))
