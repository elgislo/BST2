/** Kava, róandi drykkur úr rót. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], LI: P3 = [-0.8, 2.75, 0.6]

const ferd: Stod[] = [
  { id: 'munnur', n: 'Munnur', h: 'Drukkið úr rótinni', x: 'Kava er drykkur úr rót plöntunnar Piper methysticum. Hann er drukkinn til að slaka á. Virku efnin heita kavalaktón.', b: '462', r: ['bkavgf'], vegur: 'munnur', fra: 'tafla', til: 'virkt', lif: ['tunga', 'velinda'] },
  { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'Kavalaktónin fara úr meltingarveginum út í blóðið.', b: '470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { ...hjarta(), x: 'Efnin berast með blóðinu í öll líffæri.' },
  { id: 'heili', n: 'Heili', h: 'Róar heilann', x: 'Kavalaktón virðast auka áhrif GABA, helsta hamlandi boðefnis heilans. Þau draga líka úr virkni dópamíns.', b: '234', r: ['bkavgf'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Hægir á lifrarensímum', x: 'Kava hemur mörg CYP-ensím í lifrinni. Lyf sem þessi ensím eiga að brjóta niður geta þá safnast fyrir.', b: '488', r: ['bkavgf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] },
  { id: 'nyru', n: 'Út aftur', h: 'Út með þvagi', x: 'Leifarnar fara að lokum út með þvagi.', b: '470, 505', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const ahrif: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Slökun og væg vellíðan', an: { h: 'GABA heldur aftur af heilanum', x: 'GABA er eitt helsta hamlandi boðefni heilans.', b: '234' }, med: { h: 'Slakar á', x: 'Kava veldur slökun og vægri vellíðan.', r: ['bkavgf'] } },
  { id: 'vodvar', n: 'Vöðvar', p: [-1.5, 2.9, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Vöðvaslappleiki', med: { h: 'Vöðvarnir verða slappir', x: 'Kava getur valdið vöðvaslappleika.', r: ['bkavgf'] } },
  { id: 'afengi', n: 'Með öðru', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Áhrifin leggjast saman', med: { h: 'Meiri sljóleiki með áfengi og róandi töflum', x: 'Kava eykur róandi áhrif áfengis og benzódíazepína.', r: ['bkavgf'] } },
]
const langt: Ahrif[] = [
  { id: 'lifur', n: 'Lifur', p: LI, hl: -90, lif: ['lifur'], m: 'Lifrarbilun', med: { h: 'Lifrin getur bilað', x: 'Kava hefur verið tengt lifrarbilun.', r: ['bkavgf'] } },
  { id: 'hud', n: 'Húð', p: [-1.1, 4.5, 0.4], hl: -90, sv: 'blettur', blettur: 0.3, m: 'Húðin breytir um lit', med: { h: 'Húðin litast', x: 'Kava getur breytt lit húðarinnar.', r: ['bkavgf'] } },
  { id: 'hreyfing', n: 'Hreyfingar', p: [0.05, 6.6, -0.1], hl: 90, lif: ['heili'], m: 'Einkenni líkt Parkinson', med: { h: 'Dópamínið dofnar', x: 'Kava getur valdið einkennum eins og í Parkinsonsveiki, því það dregur úr virkni dópamíns. Þau ganga yfirleitt til baka þegar notkun er hætt. Fólk á Parkinsonslyfjum getur fundið að lyfin virka verr.', r: ['bkavgf'] } },
]
const brad: Ahrif[] = [
  { id: 'gula', n: 'Gula', p: LI, hl: -90, lif: ['lifur'], m: 'Gul húð eða augu, dökkt þvag', med: { h: 'Merki um lifrarskaða', x: 'Leitaðu strax til læknis ef húð eða augnhvíta verður gul eftir kava.', r: ['bkavgf'] } },
  { id: 'syfja', n: 'Mikill sljóleiki', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vaknar illa', med: { h: 'Sérstaklega með öðrum efnum', x: 'Ef kava var tekið með áfengi eða róandi töflum og manneskjan vaknar illa, hringdu í 112.', r: ['bkavgf'] } },
]
const vara: Vara = { id: 'kava', n: 'Kava', ferd, ahrif, langt, brad, tolur: [], skref: [{ t: 'Ferðin', g: 'ferd' }, { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' }] }

export const kava: Efni = {
  id: 'kava', n: 'Kava', virkt: 'Kavalaktón', flokkur: 'roandi', lina: 'Róandi drykkur úr rót', leit: 'kava kava piper methysticum kavalactone kavalaktón awa', litur: '#b8a06a', stadir: [AN, VIMA, LANGT], vorur: [vara],
  spurn: [
    { q: 'Hvaða líffæri getur kava skaðað alvarlega?', o: ['Lifrina', 'Lungun', 'Augun', 'Beinin'], x: 'Kava hefur verið tengt lifrarbilun.', r: ['bkavgf'] },
    { q: 'Hvers vegna getur kava breytt áhrifum annarra lyfja?', o: ['Það hemur lifrarensím sem brjóta lyfin niður', 'Það eyðir lyfjunum í maganum', 'Það eykur útskilnað nýrna', 'Það breytir sýrustigi blóðsins'], x: 'Lyfin geta þá safnast fyrir í blóðinu.', r: ['bkavgf'] },
  ],
}
