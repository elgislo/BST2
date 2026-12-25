/** Heimildir líffærakaflanna sem bætast við á eftir þörmunum. Sér skrá svo hún rekist ekki á aðra kafla. */
import type { Heimild } from './refs'
const g = (id: string, texti: string, d: string): Heimild => ({ id, texti, url: 'https://doi.org/' + d, tegund: 'grein' })
export const REFS_LIFF: Heimild[] = [
  g('hall18', 'Hall, C. A. og Chilcott, R. P. (2018). Eyeing up the future of the pupillary light reflex in neurodiagnostics. Diagnostics, 8(1), 19.', '10.3390/diagnostics8010019'),
  g('markwell10', 'Markwell, E. L., Feigl, B. og Zele, A. J. (2010). Intrinsically photosensitive melanopsin retinal ganglion cell contributions to the pupillary light reflex and circadian rhythm. Clinical and Experimental Optometry, 93(3), 137–149.', '10.1111/j.1444-0938.2010.00479.x'),
  g('birch12', 'Birch, J. (2012). Worldwide prevalence of red-green color deficiency. Journal of the Optical Society of America A, 29(3), 313–320.', '10.1364/JOSAA.29.000313'),
  g('vienot99', 'Viénot, F., Brettel, H. og Mollon, J. D. (1999). Digital video colourmaps for checking the legibility of displays by dichromats. Color Research and Application, 24(4), 243–252.', '10.1002/(SICI)1520-6378(199908)24:4<243::AID-COL5>3.0.CO;2-3'),
]
