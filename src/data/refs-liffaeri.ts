/** Heimildir líffærakaflanna sem bætast við á eftir þörmunum. Sér skrá svo hún rekist ekki á aðra kafla. */
import type { Heimild } from './refs'
const g = (id: string, texti: string, d: string): Heimild => ({ id, texti, url: 'https://doi.org/' + d, tegund: 'grein' })
export const REFS_LIFF: Heimild[] = [
  g('hall18', 'Hall, C. A. og Chilcott, R. P. (2018). Eyeing up the future of the pupillary light reflex in neurodiagnostics. Diagnostics, 8(1), 19.', '10.3390/diagnostics8010019'),
  g('markwell10', 'Markwell, E. L., Feigl, B. og Zele, A. J. (2010). Intrinsically photosensitive melanopsin retinal ganglion cell contributions to the pupillary light reflex and circadian rhythm. Clinical and Experimental Optometry, 93(3), 137–149.', '10.1111/j.1444-0938.2010.00479.x'),
  g('birch12', 'Birch, J. (2012). Worldwide prevalence of red-green color deficiency. Journal of the Optical Society of America A, 29(3), 313–320.', '10.1364/JOSAA.29.000313'),
  g('vienot99', 'Viénot, F., Brettel, H. og Mollon, J. D. (1999). Digital video colourmaps for checking the legibility of displays by dichromats. Color Research and Application, 24(4), 243–252.', '10.1002/(SICI)1520-6378(199908)24:4<243::AID-COL5>3.0.CO;2-3'),
  g('schairer21', 'Schairer, K. S., Putterman, D. B., Keefe, D. H., o.fl. (2021). Automated adaptive wideband acoustic reflex threshold estimation in normal-hearing adults. Ear and Hearing.', '10.1097/aud.0000000000001102'),
  g('greenwood90', 'Greenwood, D. D. (1990). A cochlear frequency-position function for several species: 29 years later. Journal of the Acoustical Society of America, 87(6), 2592–2605.', '10.1121/1.399052'),
  g('fang12', 'Fang, J., Gao, J., Yu, Y., o.fl. (2012). Normal hearing sensitivity at low-to-middle frequencies with 34% prestin-charge density. PLoS ONE, 7(9), e45453.', '10.1371/journal.pone.0045453'),
  g('smith14itd', 'Smith, R. C. G. og Price, S. R. (2014). Modelling of human low frequency sound localization acuity demonstrates dominance of spatial variation of interaural time difference. PLoS ONE, 9(2), e89033.', '10.1371/journal.pone.0089033'),
  g('kimzee14', 'Kim, J.-S. og Zee, D. S. (2014). Benign paroxysmal positional vertigo. New England Journal of Medicine, 370(12), 1138–1147.', '10.1056/NEJMcp1309481'),
  g('hilton14', 'Hilton, M. P. og Pinder, D. K. (2014). The Epley (canalith repositioning) manoeuvre for benign paroxysmal positional vertigo. Cochrane Database of Systematic Reviews, 12, CD003162.', '10.1002/14651858.CD003162.pub3'),
  g('schacht12', 'Schacht, J., Talaska, A. E. og Rybak, L. P. (2012). Cisplatin and aminoglycoside antibiotics: hearing loss and its prevention. The Anatomical Record, 295(11), 1837–1850.', '10.1002/ar.22578'),
  g('huang24', 'Huang, X., Zhang, X., Deng, Q., o.fl. (2024). Three-dimensional characteristics of nystagmus induced by low frequency in semicircular canals of healthy young people. Frontiers in Neuroscience, 17, 1321906.', '10.3389/fnins.2023.1321906'),
  g('hageman20', 'Hageman, K. N., Chow, M. R., Roberts, D., o.fl. (2020). Binocular 3D otolith-ocular reflexes: responses of chinchillas to prosthetic electrical stimulation targeting the utricle and saccule. Journal of Neurophysiology, 123(1), 259–276.', '10.1152/jn.00883.2018'),
  g('elaziz26', 'Abd El-Aziz, T. M. og Singh, B. B. (2026). Ion channel integration and functional coupling in salivary gland fluid secretion. Cells, 15(4), 369.', '10.3390/cells15040369'),
  g('kondo15', 'Kondo, Y., Jaramillo, Y., Catalán, M. A., o.fl. (2015). Functional differences in the acinar cells of the murine major salivary glands. Journal of Dental Research, 94(5), 715–721.', '10.1177/0022034515570943'),
  g('ramsay05', 'Ramsay, D. T., Kent, J. C., Hartmann, R. A. og Hartmann, P. E. (2005). Anatomy of the lactating human breast redefined with ultrasound imaging. Journal of Anatomy, 206(6), 525–534.', '10.1111/j.1469-7580.2005.00417.x'),
  g('kent03', 'Kent, J. C., Ramsay, D. T., Doherty, D., o.fl. (2003). Response of breasts to different stimulation patterns of an electric breast pump. Journal of Human Lactation, 19(2), 179–186.', '10.1177/0890334403252473'),
  g('nguyen01', 'Nguyen, D. A., Parlow, A. F. og Neville, M. C. (2001). Hormonal regulation of tight junction closure in the mouse mammary epithelium during the transition from pregnancy to lactation. Journal of Endocrinology, 170(2), 347–356.', '10.1677/joe.0.1700347'),
  g('monks16', 'Monks, J., Dzieciatkowska, M., Bales, E. S., o.fl. (2016). Xanthine oxidoreductase mediates membrane docking of milk-fat droplets but is not essential for apocrine lipid secretion. The Journal of Physiology, 594(20), 5899–5921.', '10.1113/jp272390'),
  g('vinson16', 'Vinson, G. P. (2016). Functional zonation of the adult mammalian adrenal cortex. Frontiers in Neuroscience, 10, 238.', '10.3389/fnins.2016.00238'),
]
