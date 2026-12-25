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
  g('allen08', 'Allen, D. G., Lamb, G. D., & Westerblad, H. (2008). Skeletal muscle fatigue: Cellular mechanisms. Physiological Reviews, 88(1), 287–332.', '10.1152/physrev.00015.2007'),
  g('westerblad02', 'Westerblad, H., Allen, D. G., & Lännergren, J. (2002). Muscle fatigue: Lactic acid or inorganic phosphate the major cause? News in Physiological Sciences, 17(1), 17–21.', '10.1152/physiologyonline.2002.17.1.17'),
  g('bogdanis95', 'Bogdanis, G. C., Nevill, M. E., Boobis, L. H., o.fl. (1995). Recovery of power output and muscle metabolites following 30 s of maximal sprint cycling in man. The Journal of Physiology, 482(2), 467–480.', '10.1113/jphysiol.1995.sp020533'),
  g('morales15', 'Morales-Alamo, D., Losa-Reyna, J., Torres-Peralta, R., o.fl. (2015). What limits performance during whole-body incremental exercise to exhaustion in humans? The Journal of Physiology, 593(20), 4631–4648.', '10.1113/jp270487'),
  g('schiaffino11', 'Schiaffino, S., & Reggiani, C. (2011). Fiber types in mammalian skeletal muscles. Physiological Reviews, 91(4), 1447–1531.', '10.1152/physrev.00031.2010'),
  g('kadi04', 'Kadi, F., Schjerling, P., Andersen, L. L., o.fl. (2004). The effects of heavy resistance training and detraining on satellite cells in human skeletal muscles. The Journal of Physiology, 558(3), 1005–1012.', '10.1113/jphysiol.2004.065904'),
  g('wall13', 'Wall, B. T., Dirks, M. L., Snijders, T., o.fl. (2014). Substantial skeletal muscle loss occurs during only 5 days of disuse. Acta Physiologica, 210(3), 600–611.', '10.1111/apha.12190'),
  g('cox17', 'Cox, P. G. (2017). The jaw is a second-class lever in Pedetes capensis (Rodentia: Pedetidae). PeerJ, 5, e3741. Skilgreining á vogarstöngum.', '10.7717/peerj.3741'),
  g('parsons02', 'Parsons, M., Apreleva, M., Fu, F. H., o.fl. (2002). The effect of rotator cuff tears on reaction forces at the glenohumeral joint. Journal of Orthopaedic Research, 20(3), 439–446.', '10.1016/s0736-0266(01)00137-1'),
  g('markolf95', 'Markolf, K. L., Burchfield, D. M., Shapiro, M. M., o.fl. (1995). Combined knee loading states that generate high anterior cruciate ligament forces. Journal of Orthopaedic Research, 13(6), 930–935.', '10.1002/jor.1100130618'),
  g('li04', 'Li, G., Zayontz, S., Most, E., o.fl. (2004). In situ forces of the anterior and posterior cruciate ligaments in high knee flexion: An in vitro investigation. Journal of Orthopaedic Research, 22(2), 293–297.', '10.1016/s0736-0266(03)00179-7'),
  g('jentzsch20', 'Jentzsch, T., Farshad-Amacker, N. A., Farei-Campagna, J. M., o.fl. (2020). Diurnal T2-changes of the intervertebral discs of the entire spine and the influence of weightlifting. Scientific Reports, 10.', '10.1038/s41598-020-71003-z'),
  g('wilke99', 'Wilke, H.-J., Neef, P., Caimi, M., o.fl. (1999). New in vivo measurements of pressures in the intervertebral disc in daily life. Spine, 24(8), 755–762.', '10.1097/00007632-199904150-00005'),
  g('neidlinger06', 'Neidlinger-Wilke, C., Wuertz, K., Urban, J. P. G., o.fl. (2006). Regulation of gene expression in intervertebral disc cells by low and high hydrostatic pressure. European Spine Journal, 15(S3), 372–378.', '10.1007/s00586-006-0112-1'),
  g('chiu15', 'Chiu, C.-C., Chuang, T.-Y., Chang, K.-H., o.fl. (2015). The probability of spontaneous regression of lumbar herniated disc: A systematic review. Clinical Rehabilitation, 29(2), 184–195.', '10.1177/0269215514540919'),
  g('petrof93', 'Petrof, B. J., Shrager, J. B., Stedman, H. H., o.fl. (1993). Dystrophin protects the sarcolemma from stresses developed during muscle contraction. Proceedings of the National Academy of Sciences, 90(8), 3710–3714.', '10.1073/pnas.90.8.3710'),
]
