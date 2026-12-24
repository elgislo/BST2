/** Concerta og Elvanse hlið við hlið. Er ekki lyf í skápnum heldur opnast frá lyfjunum tveimur. */
import type { Kafli } from '../gerd'
import { AMF, DOP } from './adhd'

const BAEDI = (texti: string) => [{ id: 'heili', texti, hlid: 120 }, { id: 'hjarta', texti: 'Púls hækkar lítillega', hlid: 120 }, { id: 'magi', texti: 'Minni matarlyst', hlid: 120 }], HVORUGT = (texti: string) => [{ id: 'heili', texti, hlid: 120 }]
export const samanburdur: Kafli & { tengt: string[] } = {
  id: 'samanburdur', n: 'Samanburður', tengt: ['concerta', 'elvanse'],
  skref: [
    { t: 'Ferjurnar', g: 'vefur', sena: 'Ferjur', horn: { fra: [0.8, 0.5, 17], a: [0.6, 0, 0] }, h: 'Tappi eða öfug ferja', x: 'Metýlfenídat lokar dópamínferjunni. Dexamfetamín fer inn um hana og fær hana til að flytja dópamín út. Í báðum tilvikum verður meira dópamín í taugamótabilinu.', r: ['volkow', 'delapena', 'sitte'], lykill: [[DOP, 'Dópamín'], [AMF, 'Lyfið']] },
    { t: 'Leiðin inn', g: 'vefur', sena: 'Leidir', horn: { fra: [0.8, 0.5, 17], a: [0.6, 0, 0] }, h: 'Hvað dreifir lyfinu yfir daginn?', x: 'Concerta: 22% losna strax úr húð töflunnar. Vatn dregst svo inn í hana og þrýstir hinu smám saman út.', r: ['schapperer', 'keraliya'], meira: [['Elvanse: Klippingin í rauðu blóðkornunum ræður hve hratt virka efnið myndast.', ['pennick13']]] },
    { t: 'Dagurinn', g: 'timi', h: 'Sami dagur, tvö lyf', x: [['Concerta byrjar að virka eftir 1 til 2 tíma og endist í 10 til 12.', ['swanson']], ['Elvanse mældist virkt frá 2 til 14 tímum hjá fullorðnum.', ['wigal']]], hluti: 'TveirDagar', timi: { eining: 'klukka', bil: [
      { fra: 0, lysa: HVORUGT('Hvorugt virkar enn') },
      { fra: 1, lysa: BAEDI('Concerta byrjar að virka') },
      { fra: 2, lysa: BAEDI('Bæði lyfin virka') },
      { fra: 12.5, lysa: BAEDI('Elvanse virkar enn') },
      { fra: 14.5, lysa: HVORUGT('Áhrifin dvína') },
    ] }, smatt: [['Tölurnar koma úr tveimur ólíkum rannsóknum, svo þær eru ekki beinn samanburður. Bæði lyfin hækka púls og blóðþrýsting lítillega að meðaltali.', ['mick', 'coghill']]] },
    { t: 'Taflan', g: 'vefur', sena: 'Ferjur', horn: { fra: [0.8, 0.5, 17], a: [0.6, 0, 0] }, h: 'Hlið við hlið', hluti: 'Tafla', smatt: [['Samheitalyf er með sama virka efni og frumlyfið.', ['christians']], ['Eitt slíkt við Concerta gaf sambærilegan styrk í blóði.', ['schapperer']]] },
  ],
}
