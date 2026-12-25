/** Heimildir kaflans um heilann. Sér skrá svo hún rekist ekki á aðra kafla. */
import type { Heimild } from './refs'
const g = (id: string, texti: string, d: string): Heimild => ({ id, texti, url: 'https://doi.org/' + d, tegund: 'grein' })
export const REFS_HEILINN: Heimild[] = [
  g('hore91', 'Hore, J., Wild, B. og Diener, H. C. (1991). Cerebellar dysmetria at the elbow, wrist, and fingers. Journal of Neurophysiology, 65(3), 563–571.', '10.1152/jn.1991.65.3.563'),
  g('bhanpuri14', 'Bhanpuri, N. H., Okamura, A. M. og Bastian, A. J. (2014). Predicting and correcting ataxia using a model of cerebellar function. Brain, 137, 1931–1944.', '10.1093/brain/awu115'),
  g('shadmehr10', 'Shadmehr, R., Smith, M. A. og Krakauer, J. W. (2010). Error correction, sensory prediction, and adaptation in motor control. Annual Review of Neuroscience, 33, 89–108.', '10.1146/annurev-neuro-060909-153135'),
  g('lenz02', 'Lenz, F. A., Seike, M., Lin, Y., o.fl. (2002). Single-neuron analysis of human thalamus in patients with intention tremor and other clinical signs of cerebellar disease. Journal of Neurophysiology, 87, 2084–2094.', '10.1152/jn.00049.2001'),
  g('martin96', 'Martin, T. A., Keating, J. G., Goodkin, H. P., o.fl. (1996). Throwing while looking through prisms: I. Focal olivocerebellar lesions impair adaptation. Brain, 119, 1183–1198.', '10.1093/brain/119.4.1183'),
  g('mazzoni07', 'Mazzoni, P., Hristova, A. og Krakauer, J. W. (2007). Why don’t we move faster? Parkinson’s disease, movement vigor, and implicit motivation. Journal of Neuroscience, 27(27), 7105–7116.', '10.1523/JNEUROSCI.0264-07.2007'),
]
