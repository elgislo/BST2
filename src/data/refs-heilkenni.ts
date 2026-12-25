/** Heimildir kaflans Heilkenni. Hvert heilkenni á sína skrá í src/heilkenni/heimildir/ svo spjöll sem vinna samtímis rekist ekki á. */
import type { Heimild } from './refs'
const skrar = import.meta.glob<{ default: Heimild[] }>('../heilkenni/heimildir/*.ts', { eager: true })
export const REFS_HEILK: Heimild[] = Object.values(skrar).flatMap((m) => m.default)
