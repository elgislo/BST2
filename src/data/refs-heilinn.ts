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
  g('horner15', 'Horner, A. J., Bisby, J. A., Bush, D., o.fl. (2015). Evidence for holistic episodic recollection via hippocampal pattern completion. Nature Communications, 6, 7462.', '10.1038/ncomms8462'),
  g('augustinack14', 'Augustinack, J. C., van der Kouwe, A. J. W., Salat, D. H., o.fl. (2014). H.M.’s contributions to neuroscience: A review and autopsy studies. Hippocampus, 24(11), 1267–1286.', '10.1002/hipo.22354'),
  g('cahill94', 'Cahill, L., Prins, B., Weber, M., o.fl. (1994). β-Adrenergic activation and memory for emotional events. Nature, 371, 702–704.', '10.1038/371702a0'),
  g('loftus05', 'Loftus, E. F. (2005). Planting misinformation in the human mind: A 30-year investigation of the malleability of memory. Learning & Memory, 12(4), 361–366.', '10.1101/lm.94705'),
  g('frankland05', 'Frankland, P. W. og Bontempi, B. (2005). The organization of recent and remote memories. Nature Reviews Neuroscience, 6, 119–130.', '10.1038/nrn1607'),
  g('moscovitch05', 'Moscovitch, M., Rosenbaum, R. S., Gilboa, A., o.fl. (2005). Functional neuroanatomy of remote episodic, semantic and spatial memory: a unified account based on multiple trace theory. Journal of Anatomy, 207(1), 35–66.', '10.1111/j.1469-7580.2005.00421.x'),
  g('meeter04', 'Meeter, M. og Murre, J. M. J. (2004). Consolidation of long-term memory: Evidence and alternatives. Psychological Bulletin, 130(6), 843–857.', '10.1037/0033-2909.130.6.843'),
  g('liu12', 'Liu, X., Ramirez, S., Pang, P. T., o.fl. (2012). Optogenetic stimulation of a hippocampal engram activates fear memory recall. Nature, 484, 381–385.', '10.1038/nature11028'),
  g('matsuzaki04', 'Matsuzaki, M., Honkura, N., Ellis-Davies, G. C. R., o.fl. (2004). Structural basis of long-term potentiation in single dendritic spines. Nature, 429, 761–766.', '10.1038/nature02617'),
  g('bliss73', 'Bliss, T. V. P. og Lømo, T. (1973). Long-lasting potentiation of synaptic transmission in the dentate area of the anaesthetized rabbit following stimulation of the perforant path. Journal of Physiology, 232(2), 331–356.', '10.1113/jphysiol.1973.sp010273'),
  g('dudek92', 'Dudek, S. M. og Bear, M. F. (1992). Homosynaptic long-term depression in area CA1 of hippocampus and effects of N-methyl-D-aspartate receptor blockade. PNAS, 89(10), 4363–4367.', '10.1073/pnas.89.10.4363'),
  g('murre15', 'Murre, J. M. J. og Dros, J. (2015). Replication and analysis of Ebbinghaus’ forgetting curve. PLOS ONE, 10(7), e0120644.', '10.1371/journal.pone.0120644'),
  g('roediger06', 'Roediger, H. L. og Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.', '10.1111/j.1467-9280.2006.01693.x'),
  g('cepeda06', 'Cepeda, N. J., Pashler, H., Vul, E., o.fl. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.', '10.1037/0033-2909.132.3.354'),
  g('miller56', 'Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.', '10.1037/h0043158'),
  g('cowan01', 'Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.', '10.1017/S0140525X01003922'),
]
