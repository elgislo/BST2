/** Heimildir ofnæmiskaflans. Sér skrá svo hún rekist ekki á aðra kafla. */
import type { Heimild } from './refs'
export const REFS_OFN: Heimild[] = [
  { id: 'pdbofn', tegund: 'gogn', texti: 'Próteinin í Ofnæmi: RCSB Protein Data Bank, CC0. 8YWA (IgE á viðtakanum FcεRI: Chen, M., Su, Q. og Shi, Y. (2025). Molecular mechanism of IgE-mediated FcεRI activation. Nature, 637, 453–460) og 1FSK (birkivakinn Bet v 1 á mótefni). Breytilegir endar IgE eru fengnir úr 1FSK og lagðir á 8YWA. Halarnir innan frumunnar sjást ekki í mældu byggingunni og eru teiknaðir.', url: 'https://doi.org/10.1038/s41586-024-08229-8' },
  { id: 'eiginofn', tegund: 'gogn', texti: 'Eigin líkön í Ofnæmi, gerð í Blender eða reiknuð í kóða: frjókorn, rykmaur, jarðhneta, broddur, þarmatotur, berklingur og þroti í húð. Þau eru teiknuð eftir lýsingum og ekki í réttum innbyrðis stærðum.' },
]
