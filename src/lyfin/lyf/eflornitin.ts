import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#7fd6e0'
const HEILI: [number, number, number] = [0.05, 7.4, 0.6]

export const eflornitin: Lyfjagogn = {
  id: 'eflornitin', n: 'Eflornitín', efni: 'Eflornitín, oft með nifúrtímoxi', flokkur: 'syking', lina: 'Svefnsýki', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Innrennsli í æð', x: 'Lyfið er gefið í æð. Í töflum frásogast of lítið, og stærri skammtar valda niðurgangi.', b: 'GG 1425', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það binst ekki prótínum í blóði og dreifist vel.'), b: '367; GG 1425' },
    { id: 'heili', n: 'Heili', h: 'Kemst í mænuvökvann', x: 'Lyfið kemst inn í mænuvökvann. Sýkingin skaðar varnarvegg heilans, svo meira kemst inn þegar fólk er veikt.', b: 'GG 1425', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Hratt út óbreytt', x: 'Yfir 80 af hundraði fara óbreytt út með þvagi.', b: 'GG 1425', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heili', p: HEILI, hl: 90, lif: ['heili'], m: '97 af 100 læknuðust', an: { h: 'Svefnsýki í heilanum', x: 'Trypanosoma brucei gambiense berst með tsetse-flugu. Á seinna stigi er það komið í heilann. Svefninn ruglast og fólk deyr án meðferðar.', b: 'GG 1421, 1422', r: ['nectri'] }, med: { h: 'Styttri meðferð með nifúrtímoxi', x: 'Í Kongó fengu 286 manns eflornitín eitt eða styttri meðferð af því með nifúrtímox-töflum. Eftir 18 mánuði voru 92 af 100 læknaðir á eflornitíni einu en 97 af 100 á báðum lyfjunum.', r: ['nectri'] } },
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Sníkjudýrið hættir að skipta sér', an: { h: 'Sníkjudýrið þarf pólýamín', x: 'Sníkjudýrið býr til pólýamín til að skipta sér. Í blóðinu er lítið af þeim að fá.', b: 'GG 1424, 1425' }, med: { h: 'Ensímið óvirkt til frambúðar', x: 'Lyfið festist varanlega í ensími sem býr til pólýamín. Sníkjudýrið smíðar ensímið hægt, en frumur okkar búa það hratt til aftur. Sníkjudýrið hættir að skipta sér og ónæmiskerfið hreinsar það.', b: 'GG 1424, 1425' } },
  ],
  auka: [
    { id: 'hiti', n: 'Hiti og krampar', p: HOFUD, alv: true, tala: 'Alvarleg viðbrögð hjá 29 af 100, 14 af 100 á báðum lyfjum', hopur: '286 manns með svefnsýki á seinna stigi', rh: ['nectri'], h: 'Algengast var hiti', x: 'Hiti, krampar og sýkingar voru algengustu alvarlegu viðbrögðin.', r: ['nectri'] },
    { id: 'magi', n: 'Kviðverkir', p: KVID, tala: 'Algengt', h: 'Kviðverkir og höfuðverkur', x: 'Flestir fá einhverjar aukaverkanir, en þær ganga til baka.', b: 'GG 1426' },
    { id: 'vokvi', n: 'Mikill vökvi', p: [0.25, 3.8, 0.6], tala: 'Fylgir gjöfinni', h: 'Stórir skammtar í miklum vökva', x: 'Mikið vökvamagn fylgir lyfinu. Það getur ofhlaðið hjarta og blóðrás hjá viðkvæmum.', b: 'GG 1426' },
  ],
  spurn: [
    { q: 'Hvaða ensím stöðvar eflornitín?', o: ['Ensím sem býr til pólýamín', 'DHFR', 'Ríbósóm', 'COX-2'], x: 'Sníkjudýrið getur þá ekki skipt sér.', b: 'GG 1424, 1425' },
    { q: 'Hvers vegna skaðar lyfið frumur okkar minna en sníkjudýrið?', o: ['Frumur okkar búa ensímið hratt til aftur', 'Við höfum ekki ensímið', 'Lyfið kemst ekki inn í frumur okkar', 'Lifrin eyðir því'], x: 'Sníkjudýrið endurnýjar ensímið hægt.', b: 'GG 1425' },
  ],
}
