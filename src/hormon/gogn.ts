import type { Horn } from '../svid/Leiksvid'

export type Sena = 'kirtill' | 'pipla' | 'bein' | 'voxtur' | 'aed' | 'mjolk' | 'leg' | 'litfruma' | 'bruni' | 'glukosi' | 'klukka' | 'hjarta' | 'eggbu' | 'saedi' | 'mergur' | 'bolga' | 'melting' | 'tfruma' | 'slimhud'
export type Mark = 'heiladingull' | 'heili' | 'skjaldkirtill' | 'nyrnahettur' | 'eggjastokkar' | 'eistu' | 'lifur' | 'vodvar' | 'bein' | 'mergur' | 'brjost' | 'leg' | 'hud' | 'nyru' | 'hjarta' | 'aedar' | 'tharmar' | 'magi' | 'bris' | 'gallbladra' | 'hostarkirtill' | 'allt'
/** [heiti mælis, stefna]: 1 fylgir hormóninu, -1 fer á móti, 2 er hámark í miðjunni */
export type Maelir = [string, 1 | -1 | 2]
export interface Ahrif { s: Sena; flipi: string; p?: string; stika?: string; lag: [string, string]; mid: [string, string]; ha: [string, string]; m: Maelir[]; b: string }
export interface Hormon { id: string; n: string; langt?: string; vatn: boolean | null; kveikja: string; gerir: string; b: string; mark: Mark[]; ahrif: Ahrif[]; naest?: string[]; stadbundid?: boolean }
export interface Kirtill { id: string; n: string; hvar: string; b: string; stad: [number, number, number]; horn: Horn; leid: string; litur: string; hopur: 'stjorn' | 'kirtlar' | 'onnur'; h: Hormon[] }

export const MARK: Record<Mark, { n: string; leid: string[]; stad: [number, number, number][]; lif?: string[]; horn: Horn }> = {
  heiladingull: { n: 'Heiladingull', leid: ['heiladingull'], stad: [[0, 6.78, 0.17]], lif: ['heiladingull'], horn: { fra: [1.4, 7, 2.6], a: [0, 6.8, 0.15] } },
  heili: { n: 'Heilinn', leid: ['heili'], stad: [[0, 7.2, 0]], lif: ['heili'], horn: { fra: [2.6, 7.2, 6], a: [0, 7, 0] } },
  skjaldkirtill: { n: 'Skjaldkirtill', leid: ['hals', 'halsh'], stad: [[0.18, 5.26, 0.1], [-0.18, 5.26, 0.1]], horn: { fra: [0.9, 5.5, 3.4], a: [0, 5.25, 0.1] } },
  nyrnahettur: { n: 'Nýrnahettur', leid: ['nyrahettav', 'nyrahettah'], stad: [[0.55, 2.3, -0.07], [-0.45, 2.25, -0.07]], lif: ['nyrnahettur', 'nyru'], horn: { fra: [0.9, 2.9, 5.5], a: [0, 2.1, 0] } },
  eggjastokkar: { n: 'Eggjastokkar', leid: ['eggjav', 'eggjah'], stad: [[0.5, 0.05, 0.1], [-0.5, 0.05, 0.1]], horn: { fra: [0.7, 0.5, 5], a: [0, 0, 0.1] } },
  eistu: { n: 'Eistu', leid: ['eistu'], stad: [[-0.02, -1.46, 0.62]], lif: ['eistu'], horn: { fra: [0.7, -1, 5], a: [0, -1.3, 0.5] } },
  lifur: { n: 'Lifrin', leid: ['lifur'], stad: [[-0.3, 2.6, 0.4]], lif: ['lifur'], horn: { fra: [0.4, 3.2, 7], a: [-0.1, 2.5, 0.3] } },
  vodvar: { n: 'Beinagrindarvöðvar', leid: ['laeriv', 'laerih', 'handv', 'handh', 'kalfiv', 'kalfih'], stad: [[0.95, -2.6, 0.2], [-0.95, -2.6, 0.2]], horn: { fra: [3, -1.5, 13], a: [0, -2.4, 0] } },
  bein: { n: 'Beinin', leid: ['laeriv', 'laerih', 'kalfiv', 'kalfih'], stad: [[0.95, -3, 0], [-0.95, -3, 0]], horn: { fra: [3, -2, 13], a: [0, -2.6, 0] } },
  mergur: { n: 'Rauður beinmergur', leid: ['eggjav', 'eggjah', 'hostarkirtill'], stad: [[0.7, 0.3, -0.2], [-0.7, 0.3, -0.2]], lif: ['beinmergur'], horn: { fra: [2, 2, 12], a: [0, 1.6, 0] } },
  brjost: { n: 'Brjóstkirtlar', leid: ['brjostv', 'brjosth'], stad: [[0.75, 3.75, 1.05], [-0.75, 3.75, 1.05]], horn: { fra: [1, 4.2, 7], a: [0, 3.7, 0.9] } },
  leg: { n: 'Legið', leid: ['leg'], stad: [[0, -0.1, 0.12]], horn: { fra: [0.7, 0.4, 5], a: [0, -0.05, 0.1] } },
  hud: { n: 'Húðin', leid: ['handv', 'handh', 'brjostv', 'brjosth', 'fotv', 'foth'], stad: [[2.3, 2.5, 0.3]], horn: { fra: [4, 1, 22], a: [0, 0, 0] } },
  nyru: { n: 'Nýrun', leid: ['nyrav', 'nyrah'], stad: [[0.65, 1.8, -0.04], [-0.65, 1.7, -0.04]], lif: ['nyru'], horn: { fra: [0.9, 2.4, 6], a: [0, 1.75, 0] } },
  hjarta: { n: 'Hjartað', leid: ['hjarta'], stad: [[0.21, 3.77, 0.4]], lif: ['hjarta'], horn: { fra: [1, 4.2, 6], a: [0.1, 3.8, 0.3] } },
  aedar: { n: 'Slagæðlingar', leid: ['handv', 'handh', 'laeriv', 'laerih', 'tharmar', 'nyrav', 'nyrah'], stad: [[0.4, 1, 0.2]], horn: { fra: [3, 1, 17], a: [0, 0, 0] } },
  tharmar: { n: 'Smáþarmar', leid: ['tharmar'], stad: [[0.09, 0.9, 0.7]], lif: ['smatharmar'], horn: { fra: [1, 1.4, 7.5], a: [0, 0.9, 0.4] } },
  magi: { n: 'Maginn', leid: ['magi'], stad: [[0.4, 2.4, 0.6]], lif: ['magi'], horn: { fra: [1, 2.9, 6], a: [0.2, 2.3, 0.4] } },
  bris: { n: 'Brisið', leid: ['bris'], stad: [[0.12, 1.95, 0.35]], lif: ['bris'], horn: { fra: [0.8, 2.4, 5], a: [0.05, 1.95, 0.3] } },
  gallbladra: { n: 'Gallblaðra', leid: ['lifur'], stad: [[-0.45, 2.21, 0.64]], lif: ['bris'], horn: { fra: [0.8, 2.4, 5], a: [-0.1, 2.05, 0.4] } },
  hostarkirtill: { n: 'Hóstarkirtill', leid: ['hostarkirtill'], stad: [[0, 4.44, 0.6]], lif: ['hostarkirtill'], horn: { fra: [0.8, 4.8, 4.5], a: [0, 4.4, 0.4] } },
  allt: { n: 'Flestar frumur líkamans', leid: ['heili', 'hjarta', 'lifur', 'nyrav', 'nyrah', 'tharmar', 'laeriv', 'laerih', 'kalfiv', 'kalfih', 'handv', 'handh', 'fotv', 'foth'], stad: [[0, 1.5, 0.6]], horn: { fra: [3, 0.6, 27], a: [0, -0.7, 0] } },
}

const DINGULL: Horn = { fra: [1.5, 6.97, 0.42], a: [0, 6.84, 0.14] }
export const KIRTLAR: Kirtill[] = [
  {
    id: 'undirstuka', n: 'Undirstúka', hopur: 'stjorn', litur: '#ffc45a', hvar: 'Lítið svæði í heilanum sem tengir saman taugakerfið og innkirtlakerfið. Hormón hennar fara stutta leið um portbláæðar beint í framhluta heiladinguls.', b: '309', stad: [0, 6.95, 0.1], horn: DINGULL, leid: '',
    h: [
      ...([
        ['trh', 'TRH', 'Lítið er af skjaldkirtilshormónum í blóði eða bruninn er hægur.', 'Örvar losun TSH.', '311, 314', 'TSH', 'tsh'],
        ['crh', 'CRH', 'Lítið er af kortisóli í blóði, eða líkaminn er undir álagi.', 'Örvar losun ACTH.', '311, 323', 'ACTH', 'acth'],
        ['gnrh', 'GnRH', 'Losnar frá og með kynþroska. Kynhormónin hemja losunina með neikvæðri afturvirkni.', 'Örvar losun FSH og LH.', '311', 'FSH og LH', 'lh'],
        ['ghrh', 'GHRH', 'Lágur blóðsykur.', 'Örvar losun vaxtarhormóns.', '309', 'vaxtarhormón', 'gh'],
        ['ghih', 'GHIH', 'Hár blóðsykur.', 'Hemur losun vaxtarhormóns.', '309', 'vaxtarhormón', 'gh'],
        ['prh', 'PRH', 'Mjög mikið estrógen á meðgöngu.', 'Örvar losun prólaktíns.', '311', 'prólaktín', 'prl'],
        ['pih', 'PIH', 'Losnar að jafnaði, en minna rétt fyrir blæðingar.', 'Hemur losun prólaktíns.', '311', 'prólaktín', 'prl'],
      ] as [string, string, string, string, string, string, string][]).map(([id, n, kveikja, gerir, b, ut, naest]): Hormon => {
        const hemur = id === 'ghih' || id === 'pih'
        return { id, n, vatn: null, kveikja, gerir, b, mark: ['heiladingull'], stadbundid: true, naest: [naest], ahrif: [{ s: 'kirtill', flipi: `Losun: ${ut}`, p: hemur ? 'hemur' : 'orvar', lag: hemur ? ['Engin hömlun', `Framhlutinn losar ${ut} óhindrað.`] : ['Engin örvun', `Framhlutinn fær ekkert boð og losar lítið af ${ut}.`], mid: ['Eðlilegt boð', hemur ? `Losun á ${ut} minnkar.` : `Framhlutinn losar ${ut} út í blóðið.`], ha: ['Sterkt boð', hemur ? `Losun á ${ut} stöðvast að mestu.` : `Losun á ${ut} eykst.`], m: [[ut, hemur ? -1 : 1]], b }] }
      }),
    ],
  },
  {
    id: 'framhluti', n: 'Framhluti heiladinguls', hopur: 'stjorn', litur: '#ff7fb0', hvar: 'Kirtilvefur neðan við undirstúkuna. Hann myndar sjö hormón og undirstúkan stýrir losun þeirra.', b: '309, 311', stad: [0, 6.77, 0.21], horn: DINGULL, leid: 'heiladingull',
    h: [
      { id: 'gh', n: 'Vaxtarhormón', langt: 'hGH', vatn: true, kveikja: 'GHRH frá undirstúku, til dæmis þegar blóðsykur er lágur. Losnar í hviðum, mest í svefni.', gerir: 'Lætur lifur, vöðva, brjósk og bein losa IGF. Það örvar vöxt og próteinmyndun.', b: '309, 314', mark: ['lifur', 'bein', 'vodvar'], ahrif: [
        { s: 'voxtur', flipi: 'Vöxtur beina', p: 'barn', lag: ['Dvergvöxtur', 'Of lítið vaxtarhormón í æsku. Beinið lengist lítið.'], mid: ['Eðlilegur vöxtur', 'Brjósk í vaxtarlínunni skiptir sér og breytist í bein. Beinið lengist.'], ha: ['Risavöxtur', 'Of mikið vaxtarhormón í æsku. Beinið lengist óeðlilega mikið.'], m: [['Lengd beins', 1], ['IGF í vef', 1]], b: '120, 329' },
        { s: 'voxtur', flipi: 'Eftir lokun vaxtarlína', p: 'fullordinn', lag: ['Lítið hormón', 'Beinið lengist ekki því vaxtarlínan er lokuð.'], mid: ['Eðlilegt', 'IGF viðheldur beinmassa og vöðvum og hjálpar við viðgerð vefja.'], ha: ['Æsivöxtur', 'Beinið lengist ekki en þykknar. Bein í höndum, fótum, kinnum og kjálka stækka.'], m: [['Lengd beins', 2], ['Þykkt beins', 1]], b: '309, 329' },
      ] },
      { id: 'tsh', n: 'TSH', langt: 'Stýrihormón skjaldkirtils', vatn: true, kveikja: 'TRH frá undirstúku.', gerir: 'Kemur skjaldkirtlinum af stað svo hann framleiði og losi T3 og T4.', b: '311, 314', mark: ['skjaldkirtill'], naest: ['t3'], ahrif: [{ s: 'kirtill', flipi: 'Losun T3 og T4', p: 'orvar', lag: ['Lítið TSH', 'Skjaldkirtilsfrumurnar eru lítið örvaðar og losa lítið.'], mid: ['Eðlilegt TSH', 'Frumurnar mynda T3 og T4 og losa út í blóðið.'], ha: ['Mikil örvun', 'Frumurnar vaxa og losa mikið. Í Graves-sjúkdómi líkja mótefni eftir TSH og kirtillinn stækkar.'], m: [['T3 og T4', 1], ['Stærð kirtils', 1]], b: '314, 330' }] },
      { id: 'acth', n: 'ACTH', langt: 'Stýrihormón nýrnahettubarkar', vatn: true, kveikja: 'CRH frá undirstúku. Álag, lágur blóðsykur og áverkar ýta undir losun.', gerir: 'Örvar nýrnahettubörk til að losa kortisól.', b: '311, 323', mark: ['nyrnahettur'], naest: ['kortisol'], ahrif: [{ s: 'kirtill', flipi: 'Losun kortisóls', p: 'orvar', lag: ['Lítið ACTH', 'Börkurinn losar lítið kortisól.'], mid: ['Eðlilegt ACTH', 'Börkurinn losar kortisól. Það hemur svo bæði CRH og ACTH.'], ha: ['Mikið ACTH', 'Losun kortisóls eykst.'], m: [['Kortisól', 1]], b: '311, 323' }] },
      { id: 'fsh', n: 'FSH', langt: 'Eggbússtýrihormón', vatn: true, kveikja: 'GnRH frá undirstúku. Inhibín frá kynkirtlum hemur losun.', gerir: 'Kemur eggbúum í þroska og örvar losun estrógena. Í eistum örvar það myndun sáðfrumna.', b: '311, 314', mark: ['eggjastokkar', 'eistu'], naest: ['estrogen'], ahrif: [
        { s: 'eggbu', flipi: 'Eggjastokkur', p: 'fsh', lag: ['Lítið FSH', 'Eggbúin þroskast ekki.'], mid: ['Eðlilegt FSH', 'Hópur eggbúa fer að stækka. Frumur þeirra losa estrógen.'], ha: ['Mikið FSH', 'Eggbúin vaxa hraðar og losa meira estrógen.'], m: [['Stærð eggbús', 1], ['Estrógen', 1]], b: '311, 314' },
        { s: 'saedi', flipi: 'Eista', lag: ['Lítið FSH', 'Lítil myndun sáðfrumna.'], mid: ['Eðlilegt FSH', 'FSH og testósterón örva myndun sáðfrumna saman.'], ha: ['Nóg myndað', 'Stoðfrumur losa inhibín, sem hemur losun FSH.'], m: [['Sáðfrumur', 1], ['Inhibín', 1]], b: '541' },
      ] },
      { id: 'lh', n: 'LH', langt: 'Gulbússtýrihormón', vatn: true, kveikja: 'GnRH frá undirstúku. Mikið estrógen rétt fyrir egglos eykur losunina, sem er jákvæð afturvirkni.', gerir: 'Kemur egglosi af stað og myndar gulbúið. Í eistum örvar það losun testósteróns.', b: '311, 553', mark: ['eggjastokkar', 'eistu'], naest: ['progesteron', 'testosteron'], ahrif: [
        { s: 'eggbu', flipi: 'Eggjastokkur', p: 'lh', stika: 'Styrkur LH', lag: ['Lítið LH', 'Fullþroska eggbú bíður. Ekkert egglos.'], mid: ['LH hækkar', 'Eggbúið þenst út við yfirborð eggjastokksins.'], ha: ['LH-toppur', 'Þroskað eggbú opnast og eggfruman fer út. Það sem eftir er verður gulbú sem losar prógesterón.'], m: [['LH', 1], ['Prógesterón', 1]], b: '311, 553' },
        { s: 'kirtill', flipi: 'Eista', p: 'orvar', lag: ['Lítið LH', 'Lítil losun testósteróns.'], mid: ['Eðlilegt LH', 'Eistun losa testósterón út í blóðið.'], ha: ['Mikið LH', 'Meira testósterón, sem hemur losun GnRH.'], m: [['Testósterón', 1]], b: '311, 541' },
      ] },
      { id: 'prl', n: 'Prólaktín', langt: 'PRL', vatn: true, kveikja: 'PRH frá undirstúku. Oftast heldur PIH losuninni niðri.', gerir: 'Kemur mjólkurmyndun af stað og viðheldur henni með öðrum hormónum.', b: '311, 314', mark: ['brjost'], ahrif: [{ s: 'mjolk', flipi: 'Mjólkurmyndun', p: 'prl', lag: ['PIH hemur losun', 'Engin mjólk myndast.'], mid: ['Prólaktín hækkar', 'Kirtilfrumurnar byrja að mynda mjólk.'], ha: ['Eftir fæðingu', 'Mjólkin safnast upp. Oxýtósín þarf til að losa hana út.'], m: [['Mjólk í blöðru', 1]], b: '311' }] },
      { id: 'msh', n: 'MSH', langt: 'Sortufrumuhormón', vatn: true, kveikja: 'Mikið CRH getur örvað losun en dópamín hemur hana.', gerir: 'Of mikið MSH dekkir húð. Hlutverk eðlilegs styrks er ekki þekkt.', b: '311, 314', mark: ['hud'], ahrif: [{ s: 'litfruma', flipi: 'Húðin', lag: ['Lítið MSH', 'Lítið er af MSH í blóði manna að jafnaði.'], mid: ['Eðlilegt MSH', 'Hlutverk eðlilegs styrks er óþekkt.'], ha: ['Of mikið MSH', 'Húðin dökknar þegar meira melanín berst í húðfrumurnar.'], m: [['Melanín í húð', 1]], b: '95, 311' }] },
    ],
  },
  {
    id: 'afturhluti', n: 'Afturhluti heiladinguls', hopur: 'stjorn', litur: '#8ed0ff', hvar: 'Taugavefur. Hann myndar ekki hormón sjálfur. Undirstúkan myndar ADH og oxýtósín og sendir þau niður eftir taugasímum, þar sem þau bíða losunar.', b: '311, 312', stad: [0, 6.775, 0.115], horn: DINGULL, leid: 'heiladingull',
    h: [
      { id: 'adh', n: 'ADH', langt: 'Vasópressín', vatn: true, kveikja: 'Osmónemar í undirstúku skynja að blóðið er of samþjappað, til dæmis við vökvaskort. Áfengi hindrar losun.', gerir: 'Nýrun halda í vatn, svitakirtlar losa minna og slagæðlingar þrengjast.', b: '311, 312', mark: ['nyru', 'aedar', 'hud'], ahrif: [
        { s: 'pipla', flipi: 'Nýrun', p: 'vatn', lag: ['Ekkert ADH', 'Vatnið kemst ekki út úr pípunni. Sólarhringsþvagið getur farið í um 20 lítra. Það sést í flóðmigu.'], mid: ['Eðlilegt ADH', 'Vatnsgöng opnast og vatn fer aftur í blóðið. Þvag er 1–2 lítrar á dag.'], ha: ['Hámarks-ADH', 'Næstum allt vatnið fer til baka. Þvagið er lítið og sterkt, 400–500 ml á dag.'], m: [['Vatn aftur í blóð', 1], ['Þvagmagn', -1]], b: '311, 513, 526, 329' },
        { s: 'aed', flipi: 'Slagæðlingar', p: 'threngir', lag: ['Lítið ADH', 'Æðin víkkar og blóðþrýstingur lækkar.'], mid: ['Eðlilegt ADH', 'Æðin er hæfilega spennt.'], ha: ['Mikið ADH', 'Slétti vöðvinn dregst saman. Æðin þrengist og blóðþrýstingur hækkar.'], m: [['Þvermál æðar', -1], ['Blóðþrýstingur', 1]], b: '312' },
      ] },
      { id: 'oxytosin', n: 'Oxýtósín', langt: 'Hríðarhormón', vatn: true, kveikja: 'Teygja á leginu í fæðingu og sog barns á geirvörtu.', gerir: 'Herðir á samdrætti legsins í fæðingu og kemur mjólkinni út þegar barn sýgur.', b: '309, 311', mark: ['leg', 'brjost'], ahrif: [
        { s: 'leg', flipi: 'Legið', lag: ['Lítið oxýtósín', 'Legvöðvinn er slakur.'], mid: ['Hríðir hefjast', 'Slétti vöðvinn í legveggnum dregst saman. Samdrátturinn kallar á meira oxýtósín.'], ha: ['Jákvæð afturvirkni', 'Hver samdráttur losar meira oxýtósín og hríðirnar þéttast.'], m: [['Styrkur samdráttar', 1], ['Boð til heilans', 1]], b: '309, 311' },
        { s: 'mjolk', flipi: 'Mjólkurlosun', p: 'oxy', lag: ['Ekkert sog', 'Mjólkin situr í kirtilblöðrunni.'], mid: ['Barnið sýgur', 'Frumurnar utan um blöðruna dragast saman og mjólkin fer af stað.'], ha: ['Mikil losun', 'Mjólkin þrýstist út um gangana.'], m: [['Mjólk út', 1], ['Mjólk í blöðru', -1]], b: '311' },
      ] },
    ],
  },
  {
    id: 'heilakongull', n: 'Heilaköngull', hopur: 'kirtlar', litur: '#b9a2ff', hvar: 'Örsmár kirtill djúpt í miðjum heila, við þriðja heilahólfið.', b: '325', stad: [0, 6.94, -0.25], horn: { fra: [2.6, 7.4, 1.6], a: [0, 6.92, -0.2] }, leid: 'heilakongull',
    h: [{ id: 'melatonin', n: 'Melatónín', vatn: null, kveikja: 'Myrkur og svefn. Sterkt sólarljós dregur úr losun.', gerir: 'Á þátt í að stilla líkamsklukkuna.', b: '325', mark: ['heili'], ahrif: [{ s: 'klukka', flipi: 'Líkamsklukkan', stika: 'Færðu sólina', lag: ['Sterkt sólarljós', 'Lítið melatónín losnar.'], mid: ['Rökkur', 'Losun eykst þegar dimmir.'], ha: ['Nótt', 'Mest losnar í myrkri og svefni. Börn hafa meira melatónín en fullorðnir.'], m: [['Melatónín', 1], ['Birta', -1]], b: '325' }] }],
  },
  {
    id: 'skjaldkirtill', n: 'Skjaldkirtill', hopur: 'kirtlar', litur: '#ff9a5a', hvar: 'Fiðrildislaga kirtill rétt neðan við barkakýlið, með blað hvorum megin við barkann.', b: '314', stad: [0.18, 5.26, 0.15], horn: { fra: [0.9, 5.45, 2.5], a: [0, 5.25, 0.1] }, leid: 'hals',
    h: [
      { id: 't3', n: 'T3 og T4', langt: 'Skjaldkirtilshormón', vatn: false, kveikja: 'TSH frá heiladingli. Kuldi, lágur blóðsykur og meðganga auka líka losun.', gerir: 'Auka grunnefnaskipti í flestum frumum. Meiri bruni gefur meiri hita.', b: '314, 316', mark: ['allt'], ahrif: [{ s: 'bruni', flipi: 'Bruninn', lag: ['Of lítið', 'Hægur bruni: þreyta, kuldaóþol, hægur hjartsláttur og þyngdaraukning. Hashimoto er sjálfsofnæmi í skjaldkirtli.'], mid: ['Eðlilegt', 'Frumurnar nota súrefni og glúkósa til að mynda ATP. Líkamshitinn helst stöðugur.'], ha: ['Of mikið', 'Hraður hjartsláttur, hærri blóðþrýstingur og taugaspenna. Graves er algengasta formið.'], m: [['Grunnefnaskipti', 1], ['Hiti', 1], ['Súrefnisnotkun', 1]], b: '314, 329, 425' }] },
      { id: 'kalsitonin', n: 'Kalsítónín', vatn: true, kveikja: 'Kalk í blóði er of hátt.', gerir: 'Hemur beinátfrumur, svo minna kalk losnar úr beinum.', b: '316, 317', mark: ['bein'], ahrif: [{ s: 'bein', flipi: 'Beinið', p: 'kalsitonin', lag: ['Lítið kalsítónín', 'Beinátfrumurnar vinna óhindrað og losa kalk í blóðið.'], mid: ['Meira kalsítónín', 'Hægir á beinátfrumunum.'], ha: ['Mikið kalsítónín', 'Beinátfrumurnar stöðvast nær alveg. Kalk í blóði lækkar.'], m: [['Beinniðurbrot', -1], ['Kalk í blóði', -1]], b: '316, 317' }] },
    ],
  },
  {
    id: 'kalkkirtlar', n: 'Kalkkirtlar', hopur: 'kirtlar', litur: '#ffe27a', hvar: 'Liggja aftan á skjaldkirtlinum, oftast fjórir talsins og smáir.', b: '316, 317', stad: [0.17, 5.38, 0], horn: { fra: [-0.9, 5.5, -2.4], a: [0, 5.25, 0.05] }, leid: 'hals',
    h: [{ id: 'pth', n: 'PTH', langt: 'Kalkhormón', vatn: true, kveikja: 'Kalk í blóði er of lágt.', gerir: 'Losar kalk úr beinum, heldur kalki í nýrum og lætur nýrun mynda kalsítríól.', b: '316, 317', mark: ['bein', 'nyru'], naest: ['kalsitriol'], ahrif: [
      { s: 'bein', flipi: 'Beinið', p: 'pth', lag: ['Of lítið PTH', 'Kalkskortur. Taugar og vöðvar senda boð af sjálfsdáðum og vöðvar krampa.'], mid: ['Eðlilegt PTH', 'Beinátfrumur losa hæfilega mikið kalk í blóðið.'], ha: ['Of mikið PTH', 'Beinátfrumum fjölgar og þær brjóta niður meira bein. Kalk í blóði hækkar.'], m: [['Beinniðurbrot', 1], ['Kalk í blóði', 1]], b: '316, 330' },
      { s: 'pipla', flipi: 'Nýrun', p: 'kalk', lag: ['Lítið PTH', 'Kalk tapast með þvagi.'], mid: ['Eðlilegt PTH', 'Nýrun halda í kalk en losa fosfat.'], ha: ['Mikið PTH', 'Lítið kalk tapast og fosfat í blóði lækkar.'], m: [['Kalk aftur í blóð', 1], ['Fosfat í blóði', -1]], b: '316, 317' },
    ] }],
  },
  {
    id: 'hostarkirtill', n: 'Hóstarkirtill', hopur: 'kirtlar', litur: '#8fd0c3', hvar: 'Liggur aftan við bringubeinið. Hann er stærstur í æsku og minnkar eftir kynþroska.', b: '326, 327', stad: [0, 4.44, 0.5], horn: { fra: [0.9, 4.8, 3.6], a: [0, 4.42, 0.45] }, leid: 'hostarkirtill',
    h: [{ id: 'tymosin', n: 'Týmósín', vatn: true, kveikja: 'Losnar mest framan af ævi.', gerir: 'Ýtir undir þroskun T-frumna.', b: '326', mark: ['hostarkirtill'], stadbundid: true, ahrif: [{ s: 'tfruma', flipi: 'T-frumur þroskast', lag: ['Lítið týmósín', 'Fáar T-frumur þroskast. Það gerist með aldrinum.'], mid: ['Eðlilegt', 'Óþroskaðar frumur frá beinmerg verða að T-frumum.'], ha: ['Mikið', 'Fleiri T-frumur þroskast.'], m: [['Þroskaðar T-frumur', 1]], b: '326, 422' }] }],
  },
  {
    id: 'bris', n: 'Bris', hopur: 'kirtlar', litur: '#7fe0b0', hvar: 'Innkirtilhluti brissins er frumuhópar sem heita briseyjar. Beta-frumur mynda insúlín og alfa-frumur glúkagon. Blóðið frá brisinu fer fyrst til lifrar.', b: '317, 396', stad: [0.12, 1.95, 0.35], horn: { fra: [0.6, 2.4, 3.4], a: [0.1, 1.95, 0.3] }, leid: 'bris',
    h: [
      { id: 'insulin', n: 'Insúlín', vatn: true, kveikja: 'Hár blóðsykur, til dæmis eftir máltíð.', gerir: 'Hleypir glúkósa inn í frumur og lætur lifur og vöðva geyma hann sem glýkógen. Blóðsykur lækkar.', b: '320, 321', mark: ['lifur', 'vodvar'], ahrif: [{ s: 'glukosi', flipi: 'Vöðvafruman', p: 'insulin', lag: ['Ekkert insúlín', 'Glúkósinn kemst illa inn og blóðsykur helst hár. Þannig er sykursýki 1.'], mid: ['Eðlilegt insúlín', 'Glúkósi flæðir inn um ferjuprótein og blóðsykur lækkar.'], ha: ['Mikið insúlín', 'Mikill glúkósi fer inn og geymist sem glýkógen.'], m: [['Blóðsykur', -1], ['Glýkógen', 1]], b: '320, 321' }] },
      { id: 'glukagon', n: 'Glúkagon', vatn: true, kveikja: 'Lágur blóðsykur, til dæmis milli máltíða eða við áreynslu.', gerir: 'Lætur lifrina brjóta glýkógen niður í glúkósa og búa til nýjan. Blóðsykur hækkar.', b: '320, 321', mark: ['lifur'], ahrif: [{ s: 'glukosi', flipi: 'Lifrarfruman', p: 'losa', lag: ['Lítið glúkagon', 'Lifrin geymir glýkógenið.'], mid: ['Eðlilegt glúkagon', 'Glýkógen brotnar og glúkósi fer út í blóðið.'], ha: ['Mikið glúkagon', 'Birgðirnar tæmast hratt og blóðsykur hækkar.'], m: [['Blóðsykur', 1], ['Glýkógen', -1]], b: '320, 321' }] },
    ],
  },
  {
    id: 'borkur', n: 'Nýrnahettubörkur', hopur: 'kirtlar', litur: '#ffb13d', hvar: 'Ysti hluti nýrnahettnanna, sem sitja ofan á nýrunum. Þar myndast sterahormón í þremur lögum.', b: '322', stad: [0.55, 2.3, -0.07], horn: { fra: [0.9, 2.9, 3.6], a: [0.15, 2.1, 0] }, leid: 'nyrahettav',
    h: [
      { id: 'aldosteron', n: 'Aldósterón', vatn: false, kveikja: 'Lágur blóðþrýstingur: nýrun losa renín og angíótensín II örvar börkinn. Hátt kalíum í blóði örvar líka.', gerir: 'Nýrun halda í natríum og vatn en losa kalíum. Blóðmagn og blóðþrýstingur hækka.', b: '322, 528', mark: ['nyru'], ahrif: [{ s: 'pipla', flipi: 'Nýrun', p: 'natrium', lag: ['Of lítið aldósterón', 'Natríum og vatn tapast, kalíum safnast upp og blóðþrýstingur lækkar. Það sést í Addison-sjúkdómi.'], mid: ['Eðlilegt aldósterón', 'Natríum fer í blóðið og vatnið á eftir. Kalíum fer í þvagið.'], ha: ['Mikið aldósterón', 'Meira natríum og vatn í blóði. Blóðþrýstingur hækkar.'], m: [['Natríum í blóði', 1], ['Kalíum í blóði', -1], ['Blóðþrýstingur', 1]], b: '322, 330, 513' }] },
      { id: 'kortisol', n: 'Kortisól', vatn: false, kveikja: 'ACTH frá heiladingli, til dæmis við langvarandi álag.', gerir: 'Hækkar blóðsykur með því að brjóta niður prótein og fitu. Dregur úr bólgu og ónæmissvari.', b: '323', mark: ['lifur', 'vodvar', 'allt'], ahrif: [
        { s: 'glukosi', flipi: 'Lifrin', p: 'nysmida', lag: ['Of lítið kortisól', 'Blóðsykur lækkar og þróttur minnkar. Það sést í Addison-sjúkdómi.'], mid: ['Eðlilegt kortisól', 'Lifrin breytir amínósýrum og mjólkursýru í glúkósa.'], ha: ['Of mikið kortisól', 'Cushing-heilkenni: hár blóðsykur, vöðvarýrnun, kringluleitt andlit og háþrýstingur.'], m: [['Blóðsykur', 1], ['Vöðvaprótein', -1]], b: '323, 330' },
        { s: 'bolga', flipi: 'Bólgan', lag: ['Lítið kortisól', 'Hvít blóðkorn streyma að og bólgan er mikil.'], mid: ['Eðlilegt kortisól', 'Heldur bólgunni í skefjum.'], ha: ['Mikið kortisól', 'Fá hvít blóðkorn koma. Bólgan minnkar en sár gróa hægar og sýkingarhætta eykst.'], m: [['Bólga', -1], ['Viðgerð vefja', -1]], b: '323, 330' },
      ] },
      { id: 'androgen', n: 'Andrógen', vatn: false, kveikja: 'ACTH er helsta örvunin.', gerir: 'Örva hárvöxt í handarkrikum og á kynfærum og vaxtarkipp fyrir kynþroska. Hjá konum hafa þau áhrif á kynhvöt.', b: '323', mark: ['hud', 'bein'], ahrif: [{ s: 'voxtur', flipi: 'Vaxtarkippurinn', p: 'barn', lag: ['Lítið', 'Minni vaxtarkippur.'], mid: ['Eðlilegt', 'Eiga þátt í vaxtarkippnum fyrir kynþroska.'], ha: ['Mikið', 'Hjá konum getur of mikið andrógen valdið skeggvexti og dýpri rödd.'], m: [['Vaxtarhraði', 1]], b: '323, 324' }] },
    ],
  },
  {
    id: 'mergur', n: 'Nýrnahettumergur', hopur: 'kirtlar', litur: '#ff5a55', hvar: 'Innsti hluti nýrnahettnanna. Frumurnar eru sérhæfðar taugafrumur úr driftaugakerfinu sem losa hormón beint í blóðið.', b: '324', stad: [0.55, 2.3, -0.07], horn: { fra: [0.9, 2.9, 3.6], a: [0.15, 2.1, 0] }, leid: 'nyrahettav',
    h: [{ id: 'adrenalin', n: 'Adrenalín og noradrenalín', vatn: true, kveikja: 'Taugaboð frá undirstúku um driftaugar við álag og áreynslu.', gerir: 'Hjartað slær hraðar og fastar, öndunarvegir víkka og meira blóð fer til hjarta, lifrar og vöðva.', b: '324', mark: ['hjarta', 'lifur', 'vodvar'], ahrif: [
      { s: 'hjarta', flipi: 'Hjarta og berkjur', lag: ['Hvíld', 'Lítil losun. Hjartað slær rólega.'], mid: ['Áreynsla', 'Púlsinn hækkar og berkjurnar víkka.'], ha: ['Berjast eða flýja', 'Hjartað slær hratt og fast. Blóðþrýstingur hækkar.'], m: [['Púls', 1], ['Vídd öndunarvega', 1], ['Blóðþrýstingur', 1]], b: '324, 326' },
      { s: 'glukosi', flipi: 'Lifrin', p: 'losa', lag: ['Hvíld', 'Lifrin geymir glýkógenið.'], mid: ['Áreynsla', 'Glúkósi losnar út í blóðið.'], ha: ['Berjast eða flýja', 'Blóðsykur hækkar hratt og vöðvarnir fá orku.'], m: [['Blóðsykur', 1], ['Glýkógen', -1]], b: '324' },
    ] }],
  },
  {
    id: 'eggjastokkar', n: 'Eggjastokkar', hopur: 'kirtlar', litur: '#ff8fc8', hvar: 'Tveir egglaga kirtlar í mjaðmagrind.', b: '325', stad: [0.5, 0.05, 0.1], horn: { fra: [0.7, 0.6, 4], a: [0, 0, 0.1] }, leid: 'eggjav',
    h: [
      { id: 'estrogen', n: 'Estrógen', vatn: false, kveikja: 'FSH og LH frá heiladingli.', gerir: 'Þykkja legslímhúð, móta kyneinkenni kvenna og viðhalda beinmassa.', b: '325, 551', mark: ['leg', 'brjost', 'bein'], ahrif: [{ s: 'slimhud', flipi: 'Legslímhúðin', p: 'estrogen', lag: ['Lítið estrógen', 'Slímhúðin er þunn. Eftir tíðahvörf eykst hætta á beinþynningu.'], mid: ['Estrógen hækkar', 'Slímhúðin grær og þykknar fyrir egglos.'], ha: ['Hátt estrógen', 'Örvar GnRH og LH með jákvæðri afturvirkni. Þá verður egglos.'], m: [['Þykkt slímhúðar', 1]], b: '325, 327, 553' }] },
      { id: 'progesteron', n: 'Prógesterón', vatn: false, kveikja: 'LH örvar gulbúið eftir egglos.', gerir: 'Undirbýr legslímhúðina fyrir frjóvgað egg og brjóstin fyrir mjólkurmyndun.', b: '311, 557, 563', mark: ['leg', 'brjost'], ahrif: [{ s: 'slimhud', flipi: 'Legslímhúðin', p: 'progesteron', lag: ['Prógesterón fellur', 'Slímhúðin losnar og blæðingar hefjast.'], mid: ['Eftir egglos', 'Slímhúðin er tilbúin fyrir frjóvgað egg.'], ha: ['Á meðgöngu', 'Heldur slímhúðinni við svo fóstrið geti þroskast.'], m: [['Slímhúð viðhaldið', 1]], b: '553, 557, 563' }] },
      { id: 'relaxin', n: 'Relaxín', vatn: true, kveikja: 'Myndast á meðgöngu í eggjastokkum og fylgju.', gerir: 'Eykur teygjanleika í klyftasambryskju og hjálpar leghálsinum að víkka.', b: '325', mark: ['leg'], ahrif: [{ s: 'leg', flipi: 'Fæðingarvegurinn', p: 'relaxin', lag: ['Lítið relaxín', 'Leghálsinn er lokaður.'], mid: ['Á meðgöngu', 'Tengingin í mjaðmagrindinni verður sveigjanlegri.'], ha: ['Við fæðingu', 'Leghálsinn víkkar.'], m: [['Vídd leghálsins', 1]], b: '325' }] },
      { id: 'inhibin', n: 'Inhibín', vatn: true, kveikja: 'Losnar bæði frá eggjastokkum og eistum.', gerir: 'Hemur losun FSH frá heiladingli.', b: '325, 541', mark: ['heiladingull'], ahrif: [{ s: 'kirtill', flipi: 'Losun FSH', p: 'hemur', lag: ['Lítið inhibín', 'Heiladingullinn losar FSH.'], mid: ['Meira inhibín', 'Losun FSH minnkar.'], ha: ['Mikið inhibín', 'Lítið FSH losnar. Þetta er neikvæð afturvirkni.'], m: [['FSH', -1]], b: '325, 541' }] },
    ],
  },
  {
    id: 'eistu', n: 'Eistu', hopur: 'kirtlar', litur: '#a7b4ff', hvar: 'Tveir egglaga kirtlar í pungnum.', b: '325', stad: [-0.02, -1.46, 0.62], horn: { fra: [0.7, -1, 4.4], a: [0, -1.35, 0.5] }, leid: 'eistu',
    h: [{ id: 'testosteron', n: 'Testósterón', vatn: false, kveikja: 'LH frá heiladingli.', gerir: 'Stýrir myndun sáðfrumna, mótar kyneinkenni karla og örvar próteinmyndun.', b: '325, 541', mark: ['eistu', 'vodvar', 'heiladingull'], ahrif: [{ s: 'saedi', flipi: 'Myndun sáðfrumna', lag: ['Lítið testósterón', 'Lítil myndun sáðfrumna.'], mid: ['Eðlilegt', 'Um 300 milljón sáðfrumur þroskast á dag.'], ha: ['Hátt', 'Hemur losun GnRH og LH með neikvæðri afturvirkni.'], m: [['Sáðfrumur', 1], ['LH', -1]], b: '541' }] }],
  },
  {
    id: 'nyru', n: 'Nýrun', hopur: 'onnur', litur: '#ff8a66', hvar: 'Nýrun hreinsa blóðið en losa líka hormón.', b: '326', stad: [0.65, 1.8, -0.04], horn: { fra: [0.9, 2.3, 4.6], a: [0, 1.75, 0] }, leid: 'nyrav',
    h: [
      { id: 'epo', n: 'EPO', langt: 'Erýtrópóetín', vatn: true, kveikja: 'Súrefnisskortur í vef.', gerir: 'Lætur rauðan beinmerg mynda fleiri rauð blóðkorn.', b: '338', mark: ['mergur'], ahrif: [{ s: 'mergur', flipi: 'Beinmergurinn', lag: ['Lítið EPO', 'Fá rauð blóðkorn myndast og blóðið ber minna súrefni.'], mid: ['Eðlilegt EPO', 'Myndun heldur í við niðurbrot rauðra blóðkorna.'], ha: ['Mikið EPO', 'Fleiri rauð blóðkorn. Blóðið ber meira súrefni.'], m: [['Rauð blóðkorn', 1], ['Súrefnisburður', 1]], b: '338' }] },
      { id: 'kalsitriol', n: 'Kalsítríól', langt: 'Virkt D-vítamín', vatn: null, kveikja: 'PTH örvar myndun þess í nýrum.', gerir: 'Eykur upptöku kalks úr fæðu í þörmum.', b: '316, 317', mark: ['tharmar'], ahrif: [{ s: 'pipla', flipi: 'Þarmaveggurinn', p: 'tharmur', lag: ['Lítið kalsítríól', 'Kalkið fer að mestu ónotað um þarmana.'], mid: ['Eðlilegt', 'Kalk fer úr fæðunni inn í blóðið.'], ha: ['Mikið', 'Meira kalk frásogast og kalk í blóði hækkar.'], m: [['Kalk í blóð', 1]], b: '316, 317' }] },
    ],
  },
  {
    id: 'hjarta', n: 'Hjartað', hopur: 'onnur', litur: '#ff6a6a', hvar: 'Frumur í gáttunum losa hormón.', b: '377', stad: [-0.1, 3.9, 0.4], horn: { fra: [1, 4.3, 4], a: [0.1, 3.8, 0.35] }, leid: '',
    h: [{ id: 'anp', n: 'ANP', langt: 'Gáttahormón', vatn: true, kveikja: 'Gáttirnar teygjast þegar blóðmagn eykst.', gerir: 'Víkkar æðar og eykur tap á salti og vatni í þvagi. Blóðþrýstingur lækkar.', b: '377, 513', mark: ['nyru', 'aedar'], ahrif: [
      { s: 'aed', flipi: 'Æðarnar', p: 'vikkar', lag: ['Lítið ANP', 'Æðin er þrengri.'], mid: ['Meira ANP', 'Æðin víkkar.'], ha: ['Mikið ANP', 'Æðin er víð og blóðþrýstingur lækkar.'], m: [['Þvermál æðar', 1], ['Blóðþrýstingur', -1]], b: '377' },
      { s: 'pipla', flipi: 'Nýrun', p: 'anp', lag: ['Lítið ANP', 'Salt og vatn fara aftur í blóðið.'], mid: ['Meira ANP', 'Meira salt og vatn fer í þvagið.'], ha: ['Mikið ANP', 'Þvag eykst og blóðmagn minnkar.'], m: [['Þvagmagn', 1], ['Blóðmagn', -1]], b: '377' },
    ] }],
  },
  {
    id: 'melting', n: 'Magi og skeifugörn', hopur: 'onnur', litur: '#ffd27a', hvar: 'Frumur í slímhúðinni losa hormón sem stýra meltingunni.', b: '480', stad: [0.2, 2.1, 0.55], horn: { fra: [0.8, 2.6, 4.4], a: [0.1, 2.1, 0.4] }, leid: 'magi',
    h: [
      { id: 'gastrin', n: 'Gastrín', vatn: true, kveikja: 'Maginn þenst út, prótein eða koffín er í honum eða sýrustigið er hátt.', gerir: 'Eykur magasafa og hreyfingar magans.', b: '480', mark: ['magi'], ahrif: [{ s: 'melting', flipi: 'Maginn', p: 'gastrin', lag: ['Tómur magi', 'Lítill magasafi.'], mid: ['Matur í maga', 'Magasafi streymir og maginn hnoðar matinn.'], ha: ['Mikið gastrín', 'Kröftugar hreyfingar og mikill magasafi.'], m: [['Magasafi', 1], ['Hreyfingar', 1]], b: '479, 480' }] },
      { id: 'sekretin', n: 'Sekretín', vatn: true, kveikja: 'Súr fæðuvellingur kemur í skeifugörn.', gerir: 'Lætur brisið losa safa með miklu bíkarbónati.', b: '480', mark: ['bris'], ahrif: [{ s: 'melting', flipi: 'Brisið', p: 'sekretin', lag: ['Lítið sekretín', 'Sýran í skeifugörn er ekki jöfnuð út.'], mid: ['Eðlilegt', 'Basískur brissafi rennur í skeifugörn.'], ha: ['Mikið sekretín', 'Mikið bíkarbónat jafnar sýruna út.'], m: [['Bíkarbónat', 1], ['Sýra í skeifugörn', -1]], b: '480' }] },
      { id: 'cck', n: 'CCK', langt: 'Kólesystókínín', vatn: true, kveikja: 'Amínósýrur og fitusýrur í skeifugörn.', gerir: 'Tæmir gallblöðruna, losar ensímríkan brissafa, hægir á magatæmingu og veldur seddu.', b: '480', mark: ['gallbladra', 'bris', 'magi'], ahrif: [{ s: 'melting', flipi: 'Gallblaðran', p: 'cck', lag: ['Lítið CCK', 'Gallblaðran geymir gallið.'], mid: ['Fita í skeifugörn', 'Gall og ensím renna í skeifugörn.'], ha: ['Mikið CCK', 'Gallblaðran tæmist og þú finnur fyrir seddu.'], m: [['Gall í skeifugörn', 1], ['Magatæming', -1]], b: '480' }] },
    ],
  },
]
export const HORMON = KIRTLAR.flatMap((k) => k.h.map((h) => ({ k, h })))
export const finna = (id: string) => HORMON.find((x) => x.h.id === id)!
