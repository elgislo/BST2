/** Líffæri sem eiga sína eigin síðu inni í kafla. Smellur á þau og leitin opna síðuna sjálfa en ekki forsíðu kaflans.
 * lif eru nöfnin í Kroppur.tsx eða liffaerin/gogn.ts. leit eru önnur orð yfir sama hlutinn. Líffæri sem kaflinn er allur um, eins og hjartað, þarf ekki að skrá. */
export interface Sida { nafn: string; slod: string; lif: string[]; x: string; leit?: string }
export const SIDUR: Sida[] = [
  { nafn: 'Nýrnahettan', slod: 'innkirtlar/nyrnahettan', lif: ['nyrnahettur'], x: 'Börkurinn, mergurinn og hvað kveikir á þeim', leit: 'nýrnahettur nýrnahetta kortisól aldósterón adrenalín' },
  { nafn: 'Skjaldkirtillinn', slod: 'innkirtlar/liffaerin/hals', lif: ['skjaldkirtill'], x: 'Hvar hann situr framan á hálsinum', leit: 'skjaldkirtill thyroid t3 t4' },
  { nafn: 'Kalkkirtlarnir', slod: 'innkirtlar/liffaerin/aftan/kalkkirtlar', lif: ['kalkkirtlar'], x: 'Aftan á skjaldkirtlinum', leit: 'kalkkirtlar kalkkirtill pth' },
  { nafn: 'Heiladingullinn', slod: 'kirtlar/framhluti', lif: ['heiladingull'], x: 'Hormónin sem hann losar og hvert þau fara', leit: 'heiladingull' },
  { nafn: 'Undirstúkan', slod: 'kirtlar/undirstuka', lif: ['undirstuka'], x: 'Hormónin sem stýra heiladinglinum', leit: 'undirstúka' },
  { nafn: 'Heilaköngullinn', slod: 'kirtlar/heilakongull', lif: ['heilakongull'], x: 'Melatónín og svefninn', leit: 'heilaköngull melatónín' },
  { nafn: 'Munnvatnskirtlarnir', slod: 'utkirtlar/munnvatn', lif: ['munnvatn'], x: 'Hvað kemur munnvatninu af stað', leit: 'munnvatnskirtlar munnvatnskirtill munnvatn' },
  { nafn: 'Tárakirtlarnir', slod: 'utkirtlar/tarin', lif: [], x: 'Tárin og leið þeirra niður í nef', leit: 'tárakirtlar tárakirtill tár' },
  { nafn: 'Svitakirtlarnir', slod: 'utkirtlar/svitinn', lif: [], x: 'Hvað kemur svitanum af stað og hvernig hann kælir', leit: 'svitakirtlar svitakirtill sviti svitna svitalykt eccrine apocrine' },
  { nafn: 'Tennurnar', slod: 'munnur/tennur', lif: ['tennur'], x: 'Tennurnar, glerungurinn og tannáta', leit: 'tönn tennur' },
  { nafn: 'Tungan', slod: 'munnur/bragd', lif: ['tunga'], x: 'Bragðlaukarnir og brögðin fimm', leit: 'tunga bragð' },
  { nafn: 'Lyktin', slod: 'nef/lyktin', lif: [], x: 'Lyktarslímhúðin og hvernig lykt verður að boði', leit: 'lykt lyktarskyn lyktarfruma ilmur' },
  { nafn: 'Vélindað', slod: 'munnur/kyngin', lif: ['velinda'], x: 'Bitinn fer úr koki niður í vélinda', leit: 'vélinda kynging' },
  { nafn: 'Barkakýlið', slod: 'rodd/barkakyli', lif: ['barkakyli'], x: 'Brjóskin, vöðvarnir og lokið', leit: 'barkakýli' },
  { nafn: 'Raddböndin', slod: 'rodd/roddin', lif: [], x: 'Láttu þau titra og heyrðu tóninn', leit: 'raddbönd' },
  { nafn: 'Barkinn og berkjurnar', slod: 'ondun/vegir', lif: ['berkjur', 'barki'], x: 'Loftvegirnir frá barka niður í lungnablöðrur', leit: 'barki berkjur berkja berklingar lungnablöðrur' },
  { nafn: 'Þindin', slod: 'ondun/anda', lif: ['thind'], x: 'Hvernig hún dregur loftið inn', leit: 'þind' },
  { nafn: 'Gallblaðran', slod: 'lifur/gall', lif: ['gallbladra'], x: 'Gallið, gallsteinar og gula', leit: 'gallblaðra gall' },
  { nafn: 'Ristillinn', slod: 'tharmar/endastod', lif: ['ristill'], x: 'Endastöðin í meltingunni', leit: 'ristill endaþarmur' },
  { nafn: 'Þvagblaðran', slod: 'nyrun/bladra', lif: ['thvagbladra', 'thvagleidarar'], x: 'Fylltu blöðruna og tæmdu hana', leit: 'þvagblaðra þvagleiðari þvagleiðarar' },
  { nafn: 'Beinmergurinn', slod: 'sogaedar/liffaeri/0', lif: ['beinmergur'], x: 'Þar verða blóðfrumurnar til', leit: 'beinmergur' },
  { nafn: 'Hóstarkirtillinn', slod: 'sogaedar/liffaeri/1', lif: ['hostarkirtill'], x: 'Þar þroskast T-frumurnar', leit: 'hóstarkirtill týmus thymus' },
  { nafn: 'Eitlarnir', slod: 'sogaedar/liffaeri/2', lif: ['eitlar'], x: 'Síurnar í sogæðakerfinu', leit: 'eitlar eitill' },
  { nafn: 'Miltað', slod: 'sogaedar/liffaeri/3', lif: ['milta'], x: 'Síar blóðið og eyðir gömlum rauðkornum', leit: 'milta' },
  { nafn: 'Legið og eggjastokkarnir', slod: 'aexlun/kven', lif: ['leg', 'leggong', 'eggjastokkar', 'eggjaleidarar'], x: 'Kvenlíffærin', leit: 'leg leggöng eggjastokkar eggjastokkur eggjaleiðarar' },
  { nafn: 'Eistun', slod: 'aexlun/sad', lif: ['eistu', 'lyppur', 'sadras', 'sadblodrur', 'blodruhals', 'thvagras'], x: 'Þar verða sáðfrumurnar til', leit: 'eistu eista sáðrás blöðruhálskirtill sáðblöðrur' },
]
const EFTIR = new Map(SIDUR.flatMap((s) => s.lif.map((l) => [l, s.slod] as const)))
/** Slóðin á síðu líffærisins, ef það á sína eigin. */
export const sidaFyrir = (lif: string) => EFTIR.get(lif)
