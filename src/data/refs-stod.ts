/** Heimildir stoðkerfisins. Sér skrá svo hún rekist ekki á lyfja- og sjúkdómakaflana. */
import type { Heimild } from './refs'
const g = (id: string, texti: string, d: string): Heimild => ({ id, texti, url: 'https://doi.org/' + d, tegund: 'grein' })
export const REFS_STOD: Heimild[] = [
  g('gordon66', 'Gordon, A. M., Huxley, A. F., & Julian, F. J. (1966). The variation in isometric tension with sarcomere length in vertebrate muscle fibres. The Journal of Physiology, 184(1), 170–192.', '10.1113/jphysiol.1966.sp007909'),
]
