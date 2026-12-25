/** Heimildir ofnæmiskaflans. Sér skrá svo hún rekist ekki á aðra kafla. */
import type { Heimild } from './refs'
const g = (id: string, texti: string, d: string): Heimild => ({ id, texti, url: 'https://doi.org/' + d, tegund: 'grein' })
export const REFS_OFN: Heimild[] = [
  g('ahammer17', 'Ahammer, L., Grutsch, S., Kamenik, A. S. o.fl. (2017). Structure of the major apple allergen Mal d 1. Journal of Agricultural and Food Chemistry, 65(8), 1606–1612.', '10.1021/acs.jafc.6b05752'),
  g('bohle06', 'Bohle, B. (2006). The impact of pollen-related food allergens on pollen allergy. Allergy, 62(1), 3–10.', '10.1111/j.1398-9995.2006.01258.x'),
  g('shamji21', 'Shamji, M. H., Valenta, R., Jardetzky, T. S. o.fl. (2021). The role of allergen-specific IgE, IgG and IgA in allergic disease. Allergy, 76(12), 3627–3641.', '10.1111/all.14908'),
  { id: 'pdbofn', tegund: 'gogn', texti: 'Próteinin í Ofnæmi: RCSB Protein Data Bank, CC0. 8YWA (IgE á viðtakanum FcεRI: Chen, M., Su, Q. og Shi, Y. (2025). Molecular mechanism of IgE-mediated FcεRI activation. Nature, 637, 453–460) og 1FSK (birkivakinn Bet v 1 á mótefni). Breytilegir endar IgE eru fengnir úr 1FSK og lagðir á 8YWA. Eplavakinn Mal d 1 er 5MMU, lagður á birkivakann. Halarnir innan frumunnar sjást ekki í mældu byggingunni og eru teiknaðir.', url: 'https://doi.org/10.1038/s41586-024-08229-8' },
  { id: 'eiginofn', tegund: 'gogn', texti: 'Eigin líkön í Ofnæmi, gerð í Blender eða reiknuð í kóða: frjókorn, rykmaur, jarðhneta, broddur, þarmatotur, berklingur og þroti í húð. Þau eru teiknuð eftir lýsingum og ekki í réttum innbyrðis stærðum.' },
]
