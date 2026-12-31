import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#ffcf6a'

export const piperasillin: Lyfjagogn = {
  id: 'piperasillin', n: 'Píperasillín og tasóbaktam', efni: 'Píperasillín og tasóbaktam', flokkur: 'syking', lina: 'Alvarlegar sýkingar á sjúkrahúsi', litur: LYF, heiti: 'Lyfin',
  systur: [['Amoxicillín og klavúlansýra'], 'RD 666'],
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið í æð', x: 'Lyfin tvö eru gefin saman í æð, oft á sjúkrahúsi.', b: 'GG 1501', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'gall', n: 'Gallið', h: 'Mikið í gallinu', x: 'Mikið af píperasillíni safnast í gallið.', b: 'GG 1490', vegur: 'gall', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila þeim', x: 'Penisillín fara að mestu út með þvaginu.', b: 'GG 1483', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Bakteríurnar springa', an: { h: 'Gram-neikvæðar bakteríur', x: 'Lyfið er notað við alvarlegum sýkingum af gram-neikvæðum bakteríum, til dæmis lungnabólgu og sýkingu í blóði. Fólkið er oft veikt fyrir og sýkingin kemur oft upp á sjúkrahúsi.', b: 'GG 1490' }, med: { h: 'Annað lyfið verndar hitt', x: 'Píperasillín er penisillín sem nær líka til Pseudomonas. Margar bakteríur búa þó til beta-laktamasa sem klippir það í sundur. Tasóbaktam heldur mörgum þeirra frá. Saman ná lyfin til flestra baktería af öllum penisillínum.', b: 'GG 1490, 1501' } },
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Dugar ekki alltaf', an: { h: 'Bakteríur með ESBL', x: 'Sumar E. coli og Klebsiella búa til beta-laktamasa sem brýtur jafnvel nýrri cefalósporín.', r: ['merino'] }, med: { h: 'Fleiri dóu en á merópenemi', x: 'Í rannsókn á 379 manns með slíka sýkingu í blóði dóu 12 af 100 innan mánaðar á píperasillíni og tasóbaktami, en 4 af 100 á merópenemi.', r: ['merino'] } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Ofnæmi', p: [0.05, 5.5, 0.55], alv: true, tala: 'Eins og önnur penisillín', h: 'Útbrot eða ofnæmislost', x: 'Ofnæmi er helsta aukaverkun penisillína.', b: 'RD 666' },
    { id: 'alvarlegt', n: 'Alvarleg aukaverkun', p: [0.25, 3.8, 0.6], tala: '3 af 100', hopur: '188 manns með sýkingu í blóði. Á merópenemi voru það 2 af 100.', rh: ['merino'], h: 'Alvarlegar aukaverkanir sem ekki voru banvænar', x: 'Fáir fengu alvarlega aukaverkun.', r: ['merino'] },
  ],
  spurn: [
    { q: 'Til hvers er tasóbaktam?', o: ['Það heldur beta-laktamasa frá píperasillíni', 'Það drepur bakteríur sjálft', 'Það hægir á nýrunum', 'Það dregur úr ofnæmi'], x: 'Ensímið klippir annars píperasillín í sundur.', b: 'GG 1501' },
    { q: 'Hvaða lyf reyndist betur við sýkingu í blóði af ESBL-bakteríum?', o: ['Merópenem', 'Píperasillín og tasóbaktam', 'Enginn munur', 'Hvorugt'], x: '4 af 100 dóu á móti 12 af 100.', r: ['merino'] },
    { q: 'Hvar safnast mikið af píperasillíni?', o: ['Í gallinu', 'Í heilanum', 'Í beinum', 'Í fitu'], x: 'Mikið fer í gallið.', b: 'GG 1490' },
  ],
}
