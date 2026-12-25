/** Heimildir kaflans Raskanir. Hver ný röskun á sína skrá í src/raskanir/heimildir/ svo spjöll sem vinna samtímis rekist ekki á. */
import type { Heimild } from './refs'
const skrar = import.meta.glob<{ default: Heimild[] }>('../raskanir/heimildir/*.ts', { eager: true })
export const REFS_RASK: Heimild[] = Object.values(skrar).flatMap((m) => m.default)
