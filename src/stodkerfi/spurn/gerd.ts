import type { Spurn } from '../../svid/Prof'

/** Spurning úr stoðkerfinu. s segir hvaða atriði úr kaflanum sýnir svarið, til dæmis „retti:hamar“. */
export interface Stodspurn extends Spurn { s: string }
/** q spurning, o kostir (sá fyrsti er réttur), x skýring, b blaðsíður, s atriði, r greinar. */
export const sp = (q: string, o: [string, string, string, string], x: string, b: string, s: string, r?: string[]): Stodspurn => ({ q, o, x, b: b || undefined, s, r })
