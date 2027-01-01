/**
 * Hillurnar í lyfjaskápnum: hverjum flokki er skipt eftir því við hverju lyfin eru.
 * Lyf má standa á fleiri en einum stað. Nýtt lyf sem vantar hér kemur sjálfkrafa í „Annað“ í sínum flokki.
 */
import { FLOKKAR, type Flokkur, type Lyfjagogn } from './gerd'
import { LYF, LYFIN } from './skra'

const HILLUR: Record<Flokkur, [string, string[]][]> = {
  heili: [
    ['Þunglyndi', ['zoloft', 'escitalopram', 'fluoxetin', 'venlafaxin', 'duloxetin', 'mirtazapin', 'bupropion', 'aripiprasol', 'amitriptylin', 'ketamin']],
    ['Kvíði', ['zoloft', 'escitalopram', 'venlafaxin', 'duloxetin', 'diazepam', 'pregabalin']],
    ['ADHD', ['concerta', 'elvanse', 'atomoxetin']],
    ['Geðklofi', ['quetiapin', 'risperidon', 'olanzapin', 'aripiprasol', 'haloperidol', 'klozapin']],
    ['Geðhvörf', ['litium', 'lamotrigin', 'quetiapin', 'risperidon', 'olanzapin', 'aripiprasol', 'valproat']],
    ['Flog', ['lamotrigin', 'karbamazepin', 'gabapentin', 'pregabalin', 'diazepam', 'valproat', 'levetirasetam', 'fenobarbital', 'etosuximid']],
    ['Að hætta að reykja', ['nikotin', 'vareniklin', 'bupropion']],
    ['Svefn', ['zolpidem', 'melatonin', 'suvorexant']],
    ['Örvandi efni', ['kaffin']],
    ['Svæfing', ['propofol', 'sevofluran', 'ketamin', 'rokuronium', 'neostigmin', 'suxametonium', 'gladloft', 'efedrin', 'surefni']],
    ['Sterkir verkir', ['morfin', 'fentanyl', 'metadon', 'buprenorfin', 'tramadol', 'ketamin']], ['Ópíóíðafíkn', ['metadon', 'buprenorfin', 'naltrexon', 'klonidin']], ['Áfengisfíkn', ['naltrexon', 'akamprosat']],
    ['Mígreni', ['sumatriptan', 'propranolol', 'amitriptylin', 'erenumab', 'botulin']],
    ['Vöðvaspennutruflun', ['botulin']],
    ['Síspenna', ['baklofen']],
    ['Parkinsonsveiki', ['levodopa', 'pramipexol', 'biperiden']],
    ['Alzheimer', ['donepezil', 'memantin']],
    ['MS', ['dimetylfumarat', 'fingolimod', 'interferonbeta', 'okrelizumab', 'natalizumab', 'glatiramer', 'kladribin']],
  ],
  verkir: [['Verkjalyf', ['parasetamol', 'ibufen', 'diklofenak', 'parkodin']], ['Taugaverkir', ['gabapentin', 'pregabalin', 'amitriptylin', 'duloxetin', 'karbamazepin']], ['Staðdeyfing', ['lidokain']], ['Særindi í hálsi', ['bensydamin']], ['Móteitur', ['naloxon', 'atropin', 'flumazenil', 'neostigmin', 'asetylsystein', 'lyfjakol', 'fomepisol', 'metylenblatt', 'thiosulfat']], ['Málmeitrun', ['dimerkaprol', 'succimer', 'edetat', 'penisillamin', 'prussbla']], ['Súrt blóð og eitranir', ['bikarbonat']]],
  gigt: [
    ['Liðagigt: hefðbundin lyf', ['metotrexat', 'sulfasalasin', 'leflunomid', 'hydroxyklorokin', 'azatioprin']],
    ['Liðagigt: mótefni', ['adalimumab', 'infliximab', 'tosilizumab', 'rituximab']],
    ['Liðagigt: JAK-hemill', ['tofasitinib']],
    ['Verkir og bólga í liðum', ['selekoxib', 'ibufen', 'diklofenak']],
    ['Þvagsýrugigt', ['allopurinol', 'kolkisin']],
    ['Beinþynning', ['alendronat', 'denosumab', 'teriparatid', 'kalk']],
    ['D-vítamínskortur', ['dvitamin']],
    ['Kalkskortur', ['kalk']],
    ['Magnesíumskortur', ['magnesium']],
    ['Kláðamaur og lús', ['permetrin', 'ivermektin']],
    ['Líffæraígræðsla', ['ciklosporin', 'takrolimus', 'mykofenolat', 'azatioprin']],
  ],
  hjarta: [
    ['Háþrýstingur', ['lisinopril', 'losartan', 'amlodipin', 'metoprolol', 'propranolol', 'hydroklortiazid', 'spironolakton', 'verapamil', 'klonidin', 'hydralasin', 'minoxidil', 'metyldopa', 'amilorid']],
    ['Hjartaöng', ['nitroglyserin', 'metoprolol', 'propranolol', 'amlodipin', 'verapamil', 'ivabradin']],
    ['Hjartsláttartruflanir', ['propranolol', 'verapamil', 'digoxin', 'amiodaron', 'atropin', 'flekainid']],
    ['Hjartabilun', ['furosemid', 'digoxin', 'lisinopril', 'sakubitril', 'metoprolol', 'empagliflozin', 'spironolakton', 'ivabradin', 'dobutamin', 'hydralasin', 'amilorid']],
    ['Blóðtappar', ['magnyl', 'klopidogrel', 'tikagrelor', 'warfarin', 'apixaban', 'rivaroxaban', 'heparin', 'enoxaparin', 'alteplasi', 'dabigatran']],
    ['Blæðingar', ['tranexamsyra', 'kvitamin', 'protamin', 'storkuthattur8', 'emicizumab']],
    ['Kólesteról', ['atorvastatin', 'ezetimib', 'evolokumab']],
    ['Lungnaháþrýstingur', ['sildenafil']],
    ['Ristruflun', ['sildenafil', 'alprostadil']],
    ['Hjartagallar nýbura', ['alprostadil']],
    ['Blóðleysi', ['jarn', 'folinsyra', 'b12', 'erytropoietin', 'deferoxamin']],
    ['Kalíumskortur', ['kalium']],
    ['Vökvi í æð', ['saltvatn', 'glukosi', 'dextran']], ['Blóðhlutar', ['raudkorn', 'blodflogur', 'blodvokvi']],
    ['Skuggaefni', ['johexol']],
  ],
  melting: [
    ['Magasýra og magasár', ['omeprazol', 'famotidin', 'misoprostol']],
    ['Brjóstsviði', ['gaviscon', 'famotidin', 'omeprazol', 'magnesium']],
    ['Niðurgangur', ['ors', 'sink', 'loperamid', 'pepto']],
    ['Hægðatregða', ['makrogol', 'bisakodyl', 'magnesium', 'dokusat']],
    ['Ógleði', ['ondansetron', 'metoklopramid', 'aprepitant', 'syklisin']],
    ['Bólga í þörmum', ['sulfasalasin', 'mesalasin', 'azatioprin', 'adalimumab', 'infliximab', 'tofasitinib', 'natalizumab', 'ustekinumab']],
    ['Laktósaóþol', ['laktasi']],
    ['Krampar í þörmum', ['skopolamin']],
    ['Gall og lifur', ['ursodeoxykolsyra']],
    ['Skortur á brisensímum', ['brisensim']],
    ['Vítamínskortur', ['tiamin', 'riboflavin', 'nikotinamid', 'pyridoxin', 'b12', 'askorbinsyra', 'retinol', 'dvitamin', 'kvitamin']],
    ['Steinefni', ['sink', 'fluor', 'jod', 'jarn', 'kalk', 'magnesium']],
    ['Skuggaefni', ['barium']],
    ['Vannæring', ['rutf', 'naeringarduft']],
    ['Tennur', ['fluor', 'silfurflur']],
  ],
  hormon: [
    ['Offita', ['orlistat', 'semaglutid', 'tirzepatid']],
    ['Blóðsykursfall', ['glukagon', 'diazoxid']],
    ['Sykursýki', ['insulin', 'metformin', 'semaglutid', 'tirzepatid', 'sitagliptin', 'empagliflozin', 'glimepirid', 'pioglitazon']],
    ['Skjaldkirtill', ['levotyroxin', 'karbimazol', 'jod']],
    ['Getnaðarvörn', ['pillan', 'levonorgestrel', 'smokkur', 'koparlykkja']],
    ['Tíðahvörf', ['estradiol', 'progesteron']],
    ['Fæðing', ['oxytosin', 'ergometrin', 'dinoproston', 'misoprostol']],
    ['Ófrjósemi', ['klomifen']],
    ['Þungunarrof', ['mifepriston', 'misoprostol']],
    ['Flóðmiga', ['desmopressin']],
    ['Barksterar', ['prednisolon', 'fludrokortison']],
    ['Karlhormón', ['finasterid', 'testosteron']],
    ['Vöxtur', ['vaxtarhormon']],
    ['Legslímuflakk', ['leuprorelin']],
    ['Blöðruhálskirtilskrabbamein', ['leuprorelin', 'ensalutamid']],
    ['Of fáir daufkyrningar', ['filgrastim']],
    ['Mótefnaskortur', ['immunoglobulin']],
    ['Æxli sem mynda hormón', ['oktreotid']],
  ],
  thvag: [['Stækkaður blöðruhálskirtill', ['tamsulosin', 'finasterid']], ['Ofvirk þvagblaðra', ['solifenacin', 'mirabegron']], ['Næturvæta', ['desmopressin']], ['Nýrnabilun', ['kvidskilun']]],
  ondun: [['Astmi', ['salbutamol', 'formoterol', 'budesonid', 'montelukast', 'tiotropium', 'omalizumab', 'dupilumab', 'teofyllin']], ['Langvinn lungnateppa', ['tiotropium', 'formoterol', 'budesonid', 'salbutamol', 'teofyllin', 'asetylsystein']], ['Ofnæmi', ['loratadin', 'cetirizin', 'adrenalin', 'prednisolon', 'montelukast', 'omalizumab']], ['Kvef', ['guaifenesin', 'xylometazolin', 'nyquil']], ['Slímseigjusjúkdómur', ['elexakaftor']], ['Öndunarhlé fyrirbura', ['kaffin']], ['Öndunarnauð fyrirbura', ['yfirbordsefni']], ['Súrefnisskortur', ['surefni']]],
  syking: [['Bakteríur', ['amoxicillin', 'penisillin', 'cefalexin', 'doxycyklin', 'azitromycin', 'ciprofloxacin', 'trimetoprim', 'nitrofurantoin', 'fosfomycin', 'gentamicin', 'spektinomycin', 'vankomycin', 'metronidazol', 'linezolid', 'meropenem', 'piperasillin', 'ceftazidim', 'kolistin', 'klindamycin', 'fusidin', 'berklalyf', 'bedakvilin', 'dapson']], ['Berklar og holdsveiki', ['berklalyf', 'bedakvilin', 'dapson', 'tuberkulin']], ['Veirur', ['aciclovir', 'oseltamivir', 'dolutegravir', 'efavirens', 'darunavir', 'ribavirin', 'tenofovir', 'sofosbuvir', 'nirmatrelvir', 'ebolamotefni']], ['Sveppir og sníkjudýr', ['flukonazol', 'amfoterisin', 'kaspofungin', 'flusytosin', 'grisofulvin', 'terbinafin', 'ivermektin', 'permetrin', 'mebendazol', 'pyrantel', 'prasikvantel', 'dietylkarbamasin', 'artemeter', 'kinin', 'primakin', 'pyrimetamin', 'pentamidin', 'miltefosin', 'stiboglukonat', 'paromomycin', 'diloxanid', 'eflornitin', 'fexinidazol', 'melarsoprol', 'suramin', 'benznidazol']], ['Sótthreinsun', ['klorhexidin', 'povidonjod', 'handspritt', 'klor']], ['Bóluefni', ['mmr', 'influbolu', 'covid', 'dtap', 'hpv', 'hepb', 'pneumo', 'hlaupabola', 'rotaveira', 'polio', 'meningo', 'bcg', 'hib', 'hepa', 'hepe', 'hundaaedi', 'gulusott', 'taugaveiki', 'kolerubolu', 'japheila', 'mitlaheila', 'beinbruna', 'malariubolu', 'apabolubolu', 'rsvbolu', 'ebolabolu']]],
  hud: [['Húðsýkingar', ['fusidin', 'mupirosin', 'silfursulfa']], ['Exem', ['hydrokortison', 'dupilumab', 'koltjara']], ['Sóri', ['kalsipotriol', 'sekukinumab', 'ustekinumab', 'koltjara', 'salisylsyra']], ['Vörtur', ['salisylsyra', 'podofyllotoxin']], ['Flasa og sveppir í húð', ['selensulfid']], ['Kláðamaur', ['brennisteinn', 'permetrin', 'ivermektin']], ['Kláði og þurr húð', ['kalamin', 'glyserol', 'permanganat']], ['Sólarvörn', ['solarvorn']], ['Þrymlabólur', ['isotretinoin', 'tretinoin', 'bensoylperoxid', 'doxycyklin', 'klindamycin']], ['Skalli', ['finasterid', 'minoxidil']], ['Gláka í auga', ['latanoprost', 'timolol', 'asetazolamid', 'mannitol', 'pilokarpin']], ['Sýking í auga', ['kloramfenikol']], ['Augnskoðun', ['fluorescein']], ['Eyru', ['ediksyra']]],
  krabbi: [['Hormónalyf', ['tamoxifen', 'letrozol', 'leuprorelin', 'ensalutamid', 'abirateron']], ['Markviss lyf', ['imatinib', 'osimertinib', 'palbociklib', 'olaparib', 'ibrutinib', 'everolimus']], ['Frumudrepandi lyf', ['krabbalyf', 'fluorouracil', 'syklofosfamid', 'vinkristin', 'etoposid', 'bleomycin', 'cytarabin', 'merkaptopurin', 'hydroxykarbamid', 'dakarbazin', 'asparaginasi', 'arsentrioxid', 'rasburikasi']], ['Mótefni', ['rituximab', 'trastuzumab', 'pembrolizumab', 'bevacizumab', 'blinatumomab']], ['Mergæxli', ['bortesomib', 'lenalidomid']]],
}

export interface Hilla { n: string; lyf: Lyfjagogn[] }
export interface Flokkahillur { id: Flokkur; n: string; hillur: Hilla[]; fjoldi: number }
export const SKAPURINN: Flokkahillur[] = FLOKKAR.map(([id, n]) => {
  const hillur = HILLUR[id].map(([h, ids]): Hilla => ({ n: h, lyf: ids.flatMap((x) => LYF[x] ?? []) }))
  const annad = LYFIN.filter((l) => l.flokkur === id && !HILLUR[id].some(([, ids]) => ids.includes(l.id)))
  if (annad.length) hillur.push({ n: 'Annað', lyf: annad })
  return { id, n, hillur: hillur.filter((h) => h.lyf.length), fjoldi: new Set(hillur.flatMap((h) => h.lyf)).size }
}).filter((f) => f.fjoldi)

/** A og Á, I og Í og svo framvegis eru saman, því vafrar raða þeim ekki allir eins. */
const stafur = (n: string) => n[0].toLocaleUpperCase('is').normalize('NFD').replace('\u0301', '').normalize('NFC')
/** Öll lyfin í stafrófsröð, ein hilla á hvern staf. Sérheiti eru með og vísa á sama lyf. */
const MEDHEITUM: Lyfjagogn[] = [...LYFIN, ...LYFIN.flatMap((l) => (l.serheiti ?? []).map((n) => ({ ...l, n, efni: l.n, serheiti: undefined })))].sort((a, b) => a.n.localeCompare(b.n, 'is'))
export const STAFROF: Hilla[] = [...new Set(MEDHEITUM.map((l) => stafur(l.n)))].map((s) => ({ n: s, lyf: MEDHEITUM.filter((l) => stafur(l.n) === s) }))

/** Allt sem leitin finnur lyf eftir: nafn, efni, notkun og hilla. Heiti flokksins er ekki með, annars fyndist astmalyf undir „ofnæmi“. */
export const LEITARORD: Record<string, string> = Object.fromEntries(LYFIN.map((l) => [l.id, [l.n, l.efni, ...(l.serheiti ?? []), ...(l.systur?.[0] ?? []), l.lina, ...SKAPURINN.flatMap((f) => f.hillur.filter((h) => h.lyf.includes(l)).map((h) => h.n))].join(' ')]))
