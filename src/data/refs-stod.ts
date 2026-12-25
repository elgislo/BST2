/** Heimildir stoðkerfisins. Sér skrá svo hún rekist ekki á lyfja- og sjúkdómakaflana. */
import type { Heimild } from './refs'
const g = (id: string, texti: string, d: string): Heimild => ({ id, texti, url: 'https://doi.org/' + d, tegund: 'grein' })
export const REFS_STOD: Heimild[] = [
  g('gordon66', 'Gordon, A. M., Huxley, A. F., & Julian, F. J. (1966). The variation in isometric tension with sarcomere length in vertebrate muscle fibres. The Journal of Physiology, 184(1), 170–192.', '10.1113/jphysiol.1966.sp007909'),
  g('katz39', 'Katz, B. (1939). The relation between force and speed in muscular contraction. The Journal of Physiology, 96(1), 45–64.', '10.1113/jphysiol.1939.sp003756'),
  g('chapman05', 'Chapman, D. W., Newton, M. J., & Nosaka, K. (2005). Eccentric torque-velocity relationship of the elbow flexors. Isokinetics and Exercise Science, 13(2), 139–145.', '10.3233/ies-2005-0192'),
  g('proske01', 'Proske, U., & Morgan, D. L. (2001). Muscle damage from eccentric exercise: Mechanism, mechanical signs, adaptation and clinical applications. The Journal of Physiology, 537(2), 333–345.', '10.1111/j.1469-7793.2001.00333.x'),
  g('lauritzen09', 'Lauritzen, F., Paulsen, G., Raastad, T., o.fl. (2009). Gross ultrastructural changes and necrotic fiber segments in elbow flexor muscles after maximal voluntary eccentric action in humans. Journal of Applied Physiology, 107(6), 1923–1934.', '10.1152/japplphysiol.00148.2009'),
  g('henneman65', 'Henneman, E., Somjen, G., & Carpenter, D. O. (1965). Functional significance of cell size in spinal motoneurons. Journal of Neurophysiology, 28(3), 560–580.', '10.1152/jn.1965.28.3.560'),
  g('milner73', 'Milner-Brown, H. S., Stein, R. B., & Yemm, R. (1973). The orderly recruitment of human motor units during voluntary isometric contractions. The Journal of Physiology, 230(2), 359–370.', '10.1113/jphysiol.1973.sp010192'),
  g('nichols18', 'Nichols, T. R. (2018). Distributed force feedback in the spinal cord and the regulation of limb mechanics. Journal of Neurophysiology, 119(3), 1186–1200.', '10.1152/jn.00216.2017'),
  g('cox17', 'Cox, P. G. (2017). The jaw is a second-class lever in Pedetes capensis (Rodentia: Pedetidae). PeerJ, 5, e3741. Skilgreining á vogarstöngum.', '10.7717/peerj.3741'),
]
