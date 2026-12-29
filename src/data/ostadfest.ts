/** Orð sem standa á ensku eða latínu af því að íslenskt heiti hefur ekki verið staðfest í nútímaheimild. Búbblan segir frá því með grárri línu.
 *  Hér er n úr orðaskránni, óbreytt. Finnist íslenskt heiti fer orðið af listanum. node scripts/ordaprof.mjs prófar að hvert orð hér eigi skýringu. */
export const OSTADFEST = new Set([
  /* Heili, mæna og taugar */
  'Purkinje cell', 'Inferior olive', 'Climbing fibers', 'Subthalamic nucleus', 'Intention tremor', 'Long-term potentiation', 'Long-term depression', 'Vermis', 'Mega cisterna magna',
  'Visual word form area', 'Angular gyrus', 'Arcuate fasciculus', 'Intraparietal sulcus', 'Posterior column', 'Oculomotor nerve', 'Trochlear nerve', 'Abducens nerve', 'Hypoglossal nerve',
  'Locus coeruleus', 'Mammillary bodies', 'Enteric nervous system', 'Hypsarrhythmia',
  /* Skynjun */
  'Ciliary ganglion', 'Lacrimal canaliculi', 'Tectorial membrane', 'Cupula', 'Superior olive', 'Cribriform plate', 'Nasal cycle', 'Iggo dome receptor', 'Ventrobasal complex',
  'Periaqueductal gray', 'Raphe magnus', 'Substance P', 'Hyperalgesia', 'Astereognosis',
  /* Líffæri og vefir */
  'Hyaline membranes', 'Appendicular artery', 'Accessory pathway', 'Lipodystrophy', 'Colloid', 'Zona glomerulosa', 'Zona fasciculata', 'Zona reticularis', 'Cricothyroid', 'Periodontal ligament',
  'ECRB', 'Glycocalyx', 'Fasciotomy', 'Telangiectasia', 'Esophageal web', 'Port-wine stain', 'Fibrous dysplasia', 'Trichilemmoma', 'Hemangioblastoma', 'Lupus anticoagulant',
  /* Fruma og erfðir */
  'Primary cilium', 'Plasmalogen', 'Mismatch repair', 'Microsatellite', 'RASopathies', 'Mucopolysaccharide', 'Alpha-L-iduronidase', 'Iduronate sulfatase',
])
