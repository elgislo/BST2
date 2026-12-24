// Regla verkefnisins: hver fullyrðing er úr kennslubókinni (með blaðsíðutali) eða úr grein sem var staðfest í Scite.
export interface Heimild { id: string; texti: string; url?: string; tegund: 'bok' | 'grein' | 'gogn' }
const g = (id: string, texti: string, d: string): Heimild => ({ id, texti, url: 'https://doi.org/' + d, tegund: 'grein' })
export const REFS: Heimild[] = [
  { id: 'bok', tegund: 'bok', texti: 'Tortora, G. J., Derrickson, B. H., & Reynolds, S. Introduction to the Human Body (11. útg.). John Wiley & Sons. ISBN 978-1-119-30666-5.' },
  g('pajpach', 'Pajpach, F., Wu, T., Shearwin-Whyatt, L., o.fl. (2021). Flavors of non-random meiotic segregation of autosomes and sex chromosomes. Genes, 12(9), 1338.', '10.3390/genes12091338'),
  g('ojo', 'Ojo, A. S. (2020). Pancreatic duct variations and the risk of post-endoscopic retrograde cholangiopancreatography pancreatitis. Cureus.', '10.7759/cureus.10445'),
  g('walk', 'Walkowska, J., Zielińska, N., Karauda, P., o.fl. (2022). The pancreas and known factors of acute pancreatitis. Journal of Clinical Medicine, 11(19), 5565.', '10.3390/jcm11195565'),
  g('kimura', 'Kimura, W., & Nagai, H. (1995). Study of surgical anatomy for duodenum-preserving resection of the head of the pancreas. Annals of Surgery, 221(4), 359–363.', '10.1097/00000658-199504000-00005'),
  g('lal', 'Lal, H., Boruah, D. K., Yadav, A., o.fl. (2014). Anteriorly placed splenic vein: A case report. Indian Journal of Surgery, 77(S1), 135–136.', '10.1007/s12262-014-1202-7'),
  g('takase', 'Takase, M., & Nobukawa, B. (2011). Development and congenital anomalies of the pancreas. Anatomy Research International, 2011, 1–7.', '10.1155/2011/351217'),
  g('cabrera', 'Cabrera, O., Berman, D. M., Kenyon, N. S., o.fl. (2006). The unique cytoarchitecture of human pancreatic islets has implications for islet cell function. PNAS, 103(7), 2334–2339.', '10.1073/pnas.0510790103'),
  g('ionescu', 'Ionescu-Tirgoviste, C., Gagniuc, P. A., Gagniuc, E., o.fl. (2015). A 3D map of the islet routes throughout the healthy human pancreas. Scientific Reports, 5, 14634.', '10.1038/srep14634'),
  g('xu', 'Xu, S. F. S., Andersen, D. B., Izarzugaza, J. M. G., o.fl. (2020). In the rat pancreas, somatostatin tonically inhibits glucagon secretion and is required for glucose-induced inhibition of glucagon secretion. Acta Physiologica, 229(3).', '10.1111/apha.13464'),
  g('rorsman', 'Rorsman, P., & Ashcroft, F. M. (2018). Pancreatic β-cell electrical activity and insulin secretion: Of mice and men. Physiological Reviews, 98(1), 117–214.', '10.1152/physrev.00008.2017'),
  g('choi', 'Choi, K.-H., & Licht, S. (2012). ATP-sensitive potassium channels exhibit variance in the number of open channels below the limit predicted for identical and independent gating. PLoS ONE, 7(5), e37399.', '10.1371/journal.pone.0037399'),
  g('wang97', 'Wang, H., & Iynedjian, P. B. (1997). Acute glucose intolerance in insulinoma cells with unbalanced overexpression of glucokinase. Journal of Biological Chemistry, 272(41), 25731–25736.', '10.1074/jbc.272.41.25731'),
  g('khan', 'Khan, A. H., Thurmond, D. C., Yang, C., o.fl. (2001). Munc18c regulates insulin-stimulated GLUT4 translocation to the transverse tubules in skeletal muscle. Journal of Biological Chemistry, 276(6), 4063–4069.', '10.1074/jbc.M007419200'),
  g('han', 'Han, J., Zhang, M., Froese, D. S., o.fl. (2015). The identification of novel protein-protein interactions in liver that affect glucagon receptor activity. PLoS ONE, 10(6), e0129226.', '10.1371/journal.pone.0129226'),
  g('johnson', 'Johnson, K. A., & Goody, R. S. (2011). The original Michaelis constant: Translation of the 1913 Michaelis–Menten paper. Biochemistry, 50(39), 8264–8269.', '10.1021/bi201284u'),
  g('lu', 'Lu, D., Yuan, X., Zheng, X. L., o.fl. (1997). Bovine proenteropeptidase is activated by trypsin, and the specificity of enteropeptidase depends on the heavy chain. Journal of Biological Chemistry, 272(50), 31293–31300.', '10.1074/jbc.272.50.31293'),
  g('hu', 'Hu, Z., Lancaster, J. N., & Ehrlich, L. I. R. (2015). The contribution of chemokines and migration to the induction of central tolerance in the thymus. Frontiers in Immunology, 6, 398.', '10.3389/fimmu.2015.00398'),
  g('kim', 'Kim, C. H., & Liu, Q. (2020). Periarteriolar stroma cells guide T cells from the red to the white pulp in the spleen. Cellular and Molecular Immunology, 17(10), 1019–1021.', '10.1038/s41423-020-0506-8'),
  g('copp', 'Coppieters, K. T., Dotta, F., Amirian, N., o.fl. (2012). Demonstration of islet-autoreactive CD8 T cells in insulitic lesions from recent onset and long-term type 1 diabetes patients. Journal of Experimental Medicine, 209(1), 51–60.', '10.1084/jem.20111187'),
  g('kahn', 'Kahn, S. E., Zraika, S., Utzschneider, K. M., o.fl. (2009). The beta cell lesion in type 2 diabetes: There has to be a primary functional abnormality. Diabetologia, 52(6), 1003–1012.', '10.1007/s00125-009-1321-z'),
  g('wang19', 'Wang, Y., Qian, Z., Jin, W., o.fl. (2019). Acute pancreatitis with abdominal bloating and distension, normal lipase and amylase. Medicine, 98(15), e15138.', '10.1097/MD.0000000000015138'),
  g('whit', 'Whitcomb, D. C., Gorry, M. C., Preston, R. A., o.fl. (1996). Hereditary pancreatitis is caused by a mutation in the cationic trypsinogen gene. Nature Genetics, 14(2), 141–145.', '10.1038/ng1096-141'),
  g('mcdonald', 'McDonald, A. J., & Mott, D. D. (2016). Functional neuroanatomy of amygdalohippocampal interconnections and their role in learning and memory. Journal of Neuroscience Research, 95(3), 797–820.', '10.1002/jnr.23709'),
  g('rolls', 'Rolls, E. T. (2019). The cingulate cortex and limbic systems for emotion, action, and memory. Brain Structure and Function, 224(9), 3001–3018.', '10.1007/s00429-019-01945-2'),
  { id: 'bp3d', tegund: 'gogn', texti: 'Líffæramódel: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Einfölduð hér.', url: 'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html' },
  { id: 'pdb', tegund: 'gogn', texti: 'Próteinbyggingar: RCSB Protein Data Bank, færslur 1PSN (pepsín), 1HNY (brisamýlasi), 1TRN (trypsín), 1LPB (brislípasi) og 1IGT (mótefni úr mús). Yfirborðin eru reiknuð úr atómhnitunum.', url: 'https://www.rcsb.org' },
]
export const nr = (id: string) => {
  const i = REFS.findIndex((r) => r.id === id)
  if (i < 0) throw new Error('Heimild vantar: ' + id)
  return i + 1
}
