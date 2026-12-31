import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { munnur, SMA } from '../gogn'

const LYF = '#c9e06a', LIFUR: [number, number, number] = [-0.6, 2.7, 0.75], GALL: [number, number, number] = [-0.45, 2.45, 0.85]

export const ursodeoxykolsyra: Lyfjagogn = {
  id: 'ursodeoxykolsyra', n: 'Ursódeoxýkólsýra', efni: 'Ursódeoxýkólsýra (UDCA)', serheiti: ['Ursochol', 'Ursofalk'], flokkur: 'melting', lina: 'Gallsteinar og gallsjúkdómar í lifur', litur: LYF, stadbundid: 'Lyfið verkar í lifur og galli',
  ferd: [
    { ...munnur('Taflan er gleypt', 'Ursódeoxýkólsýra er gallsýra. Lítið eitt af henni er alltaf í galli manna. Bakteríur í þörmunum búa hana til úr annarri gallsýru, en í birni er hún miklu meiri.'), b: 'GG 1347; RD 406' },
    { id: 'tharmar', n: 'Smágirni', h: 'Sama leið og gallsýrurnar', x: 'Gallsýrur sem fara út í þarminn eru að mestu teknar upp aftur í neðsta hluta smágirnis. Þaðan fara þær með blóði beint til lifrarinnar. Lyfið blandast þessum forða.', b: 'GG 1347', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifrin', h: 'Hringferð um lifur og þarma', x: 'Lifrin sendir gallsýrurnar aftur út í gallið, og um 95% þeirra fara þennan hring aftur og aftur. Lyfið breytir því hvaða gallsýrur eru í gallinu. Það gæti líka verndað lifrarfrumur og haft áhrif á ónæmiskerfið, en það er ekki að fullu þekkt.', b: 'GG 1347', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'gall', n: 'Gallblaðran', h: 'Minna kólesteról í gallinu', x: 'Lifrin setur minni fitu út í gallið og gallið ber minna kólesteról. Steinar úr kólesteróli geta þá leyst hægt upp. Til þess þarf gallið að komast inn í gallblöðruna, svo hún verður að starfa.', b: 'GG 1347', vegur: 'gall', fra: 'virkt', til: 'virkt', lif: ['lifur', 'gallbladra', ...SMA] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'steinar', n: 'Gallsteinar', p: GALL, hl: 90, lif: ['gallbladra'], d: 9, m: 'Leysir suma steina hægt upp', an: { h: 'Of mikið kólesteról í gallinu', x: 'Ef gallið ber meira kólesteról en gallsýrurnar halda uppleystu falla kristallar út og verða að steinum. Steinn sem festist í gallgangi veldur sárum verkjum.', b: 'GG 1347; RD 406' }, med: { h: 'Árangurinn er oft lítill', x: 'Steinarnir þurfa að vera úr kólesteróli og litlir, undir 15 mm. Af þeim sem ljúka meðferð leysast steinarnir að hluta hjá 40 til 60%, og alveg aðeins hjá þriðjungi til helmingi þeirra. Því er aðgerð oftast frekar valin.', b: 'GG 1347; RD 406' } },
    { id: 'pbc', n: 'Frumkomin gallskorpulifur', p: LIFUR, hl: -90, lif: ['lifur'], d: 9, m: 'Fleiri lifa án lifrarígræðslu', an: { h: 'Gallgangarnir í lifrinni eyðast', x: 'Smáir gallgangar inni í lifrinni skemmast smám saman, svo gall situr eftir og skaðar lifrina. Orsökin er óþekkt. Oftast fá miðaldra og eldri konur sjúkdóminn.', b: 'GG 1347' }, med: { h: '80% á móti 61% eftir 10 ár', x: 'Í hópi 3902 sjúklinga voru 80% þeirra sem fengu lyfið á lífi án lifrarígræðslu eftir 10 ár, en 61% þeirra sem fengu það ekki. Munurinn sást á öllum stigum sjúkdómsins. Þetta var ekki slembirannsókn heldur samanburður á eldri gögnum.', r: ['udcpbc'] } },
    { id: 'medganga', n: 'Gallstasi á meðgöngu', p: [0, 0.35, 0.7], hl: 90, d: 8, m: 'Bætti ekki útkomu barnanna', an: { h: 'Kláði og gallsýrur í blóði', x: 'Gall flæðir illa úr lifrinni á meðgöngu. Konan fær kláða og gallsýrur hækka í blóði. Þessu fylgir meiri hætta á andvana fæðingu, fyrirburafæðingu og innlögn barnsins á vökudeild.', r: ['udcpitch'] }, med: { h: '23% á móti 27%', x: '605 konur fengu lyfið eða lyfleysu. Andlát, fyrirburafæðing eða innlögn á vökudeild varð hjá 23% barnanna á lyfinu og 27% á lyfleysu. Sá munur gat verið tilviljun.', r: ['udcpitch'] } },
    { id: 'adrir', n: 'Aðrir gallsjúkdómar', p: [-0.2, 3.1, 0.75], hl: -90, lif: ['lifur'], d: 7, m: 'Minni árangur', an: { h: 'Gall situr eftir í lifrinni', x: 'Í frumkominni trefjunargallgangabólgu og slímseigjusjúkdómi getur gallið líka stíflast.', b: 'GG 1347' }, med: { h: 'Verkar verr en í gallskorpulifur', x: 'Lyfið hefur verið reynt við þessa sjúkdóma, en árangurinn er yfirleitt minni.', b: 'GG 1347' } },
  ],
  auka: [
    { id: 'nidurgangur', n: 'Niðurgangur', p: KVID, tala: 'Tíðni ekki gefin upp', h: 'Helsta aukaverkunin', x: 'Niðurgangur er sú aukaverkun sem helst er nefnd.', b: 'RD 406' },
    { id: 'alvarlegt', n: 'Alvarleg atvik', p: [0, 0.35, 0.7], tala: '2 á lyfi, 6 á lyfleysu', h: 'Ekki fleiri en á lyfleysu', x: 'Í rannsókn á 605 þunguðum konum urðu alvarleg atvik ekki fleiri á lyfinu. Ekkert þeirra var rakið til lyfsins.', r: ['udcpitch'] },
  ],
  spurn: [
    { q: 'Af hverju getur ursódeoxýkólsýra leyst upp gallsteina?', o: ['Gallið ber minna kólesteról', 'Hún brýtur kalk niður', 'Hún víkkar gallganginn', 'Hún drepur bakteríur í gallinu'], x: 'Lifrin setur minni fitu út í gallið.', b: 'GG 1347' },
    { q: 'Af hverju þarf gallblaðran að starfa til að steinarnir leysist upp?', o: ['Breytta gallið þarf að komast inn í hana', 'Hún býr lyfið til', 'Hún tekur lyfið upp í blóðið', 'Hún brýtur lyfið niður'], x: 'Lyfið verkar á steinana gegnum gallið.', b: 'GG 1347' },
    { q: 'Hvaða leið fer lyfið eftir að það fer út í gallið?', o: ['Aftur upp úr smágirni til lifrarinnar', 'Beint út með þvagi', 'Í lungun', 'Það brotnar strax niður'], x: 'Um 95% gallsýra fara þennan hring aftur og aftur.', b: 'GG 1347' },
  ],
}
