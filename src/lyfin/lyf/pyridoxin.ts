import type { Lyfjagogn } from '../gerd'
import { munnur, hjarta } from '../gogn'

const LYF = '#f08a50'

export const pyridoxin: Lyfjagogn = {
  id: 'pyridoxin', n: 'B6-vítamín', efni: 'Pýridoxín (B6-vítamín)', flokkur: 'melting', lina: 'Skortur á B6-vítamíni', litur: LYF,
  ferd: [
    { ...munnur('Tafla eða sprauta', 'Pýridoxín er vatnsleysanlegt vítamín. Það er í kjöti, lifur, heilkorni og grænmeti.'), b: 'Go 663' },
    hjarta(),
    { id: 'heili', n: 'Heilinn', h: 'Verður að virku formi', x: 'Í frumunum verður það að pýridoxalfosfati. Það er hjálparefni í meira en hundrað efnahvörfum.', b: 'Go 862', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], d: 8, m: 'Heilinn býr til GABA', an: { h: 'Krampar', x: 'Heilinn þarf B6 til að búa til GABA, boðefnið sem róar taugarnar. Án þess geta komið krampar.', b: 'Go 862' }, med: { h: 'GABA myndast aftur', x: 'Með B6 getur ensímið aftur búið til GABA.', b: 'Go 862' } },
    { id: 'isoniazid', n: 'Með berklalyfi', p: [0.35, 5.3, 0.6], hl: 90, lif: ['lungu'], m: 'Vinnur á móti ísóníasíði', an: { h: 'Ísóníasíð eyðir B6', x: 'Berklalyfið ísóníasíð hamlar ensíminu sem virkjar B6 og bindur B6 svo það fer út með þvagi. Í eitrun valda þessi áhrif krömpum.', b: 'Go 862' }, med: { h: 'Bætir upp skortinn', x: 'B6 er gefið til að vinna á móti þessu.', b: 'Go 862' } },
    { id: 'prot', n: 'Prótein', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Amínósýrur breytast', med: { h: 'Færir amínóhópa á milli', x: 'B6 hjálpar til við að smíða amínósýrur og breyta þeim, til dæmis trýptófani í serótónín.', b: 'Gu 854; Go 862' } },
  ],
  auka: [
    { id: 'taug', n: 'Dofi í fótum og höndum', p: [0.5, -2.3, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Eftir mikið magn lengi', x: 'Taugaskaði getur komið eftir mikið magn í margar vikur. Einkennin geta versnað í 2 til 3 vikur eftir að hætt er.', b: 'Go 863' },
  ],
  spurn: [
    { q: 'Hvers vegna veldur B6-skortur krömpum?', o: ['Heilinn býr til of lítið GABA', 'Of mikið kalk í heilanum', 'Blóðsykur fellur', 'Of lítið súrefni'], x: 'GABA róar taugarnar.', b: 'Go 862' },
    { q: 'Með hvaða lyfi er B6 oft gefið?', o: ['Ísóníasíði', 'Parasetamóli', 'Insúlíni', 'Warfaríni'], x: 'Ísóníasíð eyðir B6.', b: 'Go 862' },
  ],
}
