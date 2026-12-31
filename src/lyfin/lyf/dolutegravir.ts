import { hjarta, munnur, SMA } from '../gogn'
import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const SPRING = '411 manns sem byrjuðu á HIV-meðferð, í 48 vikur. Enginn hópur fékk lyfleysu. Hlutfallið var svipað hjá þeim sem fengu annað HIV-lyf, raltegravír.'

export const dolutegravir: Lyfjagogn = {
  id: 'dolutegravir', n: 'Dólútegravír', efni: 'Dólútegravír', serheiti: ['Tivicay'], flokkur: 'syking', lina: 'HIV', litur: '#c8f04a',
  systur: [['Raltegravír'], 'RD 684'],
  ferd: [
    munnur('Taflan er gleypt', 'Lyfið er tekið með öðrum HIV-lyfjum svo veiran verði síður ónæm.', ['dolonaemi']),
    { id: 'tharmar', n: 'Þarmar', h: 'Kalk og járn geta bundið lyfið', x: 'Lyfið grípur málmjónir. Ef kalk er tekið um leið á fastandi maga nær um 39% minna af lyfinu í blóðið og með járni 54% minna. Með mat hverfur munurinn.', r: ['dolsteinefni'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Þannig kemst það til hjálpar-T-frumnanna, sem veiran sýkir.'),
    { id: 'lifur', n: 'Lifur', h: 'Lifrin gerir lyfið óvirkt', x: 'Ensímið UGT1A1 festir sykru á lyfið og þá hættir það að virka. Lyfið helmingast á um 15 klukkustundum.', r: ['dolnidur', 'dollyfhvarf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] },
    { id: 'gall', n: 'Út aftur', h: 'Mest með hægðum', x: 'Um 64% fara út með hægðum og 32% með þvagi, að mestu sem óvirk efni.', r: ['dolnidur'], vegur: 'gall', fra: 'ovirkt', til: 'ovirkt', lif: ['gallbladra', ...SMA] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Límið kemst ekki að', x: 'Lyfið sest við enda veiru-DNA og grípur um tvær magnesíumjónir sem ensímið þarf. Þá kemst DNA frumunnar ekki að.', r: ['dolpdb', 'dolsteinefni'], an: ['Ensímið sem límir', 'Integrasi er ensím veirunnar. Það heldur um báða enda veiru-DNA og festir þá inn í DNA frumunnar.', '424', ['dolpdb']], lykill: [['#ff8a3c', 'DNA veirunnar'], ['#5aa8ff', 'DNA frumunnar'], ['#c8f04a', 'Dólútegravír', { medLyfi: true }]], smatt: 'Raunveruleg bygging ensímsins úr HIV-1 með veiru-DNA og lyfinu, skorin í tvennt. DNA frumunnar er teiknað.' },
    { t: 'Fruman', g: 'vefur', sena: 'Hringras', horn: { fra: [1.2, 1, 14.5], a: [0.45, -0.25, 0] }, ked: 'hring', h: 'Veiran nær ekki fótfestu', x: 'Veiran kemst enn inn í frumuna og býr til DNA. En hún festist ekki í litningunum og þessi fruma fer ekki að búa til nýjar veirur.', r: ['dolpdb'], an: ['Veiran sest að í frumunni', 'HIV sýkir hjálpar-T-frumur. RNA veirunnar er afritað í DNA sem festist í DNA frumunnar. Eftir það býr fruman til nýjar veirur.', '424'], lykill: [['#ff5a6a', 'RNA veirunnar'], ['#ff8a3c', 'DNA veirunnar'], ['#5aa8ff', 'DNA frumunnar'], ['#c8f04a', 'Lyfið', { medLyfi: true }]], smatt: 'Stærðir og fjöldi eru einfaldaðir. Veiran er í raun margfalt minni en fruman.' },
    { t: 'Blóðið', g: 'vefur', sena: 'Blodid', horn: { fra: [1.2, 0.9, 14], a: [0.45, -0.3, 0] }, ked: 'blod', h: 'Veiran hverfur úr blóðinu', x: 'Hjá helmingi fólks var veiran orðin ómælanleg eftir 28 daga á dólútegravíri og tveimur öðrum lyfjum. Eftir 48 vikur var hún það hjá 88 af hverjum 100.', r: ['dolsingle'], an: ['T-frumum fækkar', 'Án meðferðar fækkar hjálpar-T-frumum smám saman í 2 til 10 ár. Þá ræður líkaminn ekki lengur við sýkingar sem annars gera lítið. Það er alnæmi.', '424'], lykill: [['#a58cff', 'HIV'], ['#7fd4ff', 'Hjálpar-T-fruma'], ['#ff8a3c', 'Falið veiru-DNA', { medLyfi: true }]], smatt: 'Fjöldi veira og frumna er aðeins til að sýna muninn.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    hring: [['Veiran festir sig við T-frumu og fer inn.', 'RNA veirunnar er afritað í DNA.', 'Integrasi límir það í DNA frumunnar.', 'Fruman býr til nýjar veirur.'], ['Veiran fer inn og býr til DNA.', 'Lyfið situr í integrasanum.', 'DNA veirunnar festist ekki.', 'Engar nýjar veirur verða til í þessari frumu.']],
    blod: [['Nýjar veirur sýkja fleiri T-frumur.', 'T-frumurnar deyja.', 'Ónæmiskerfið veikist.', 'Sýkingar ná sér á strik.'], ['Fáar nýjar frumur sýkjast.', 'Veiran hverfur úr blóðinu.', 'T-frumum fjölgar aftur.', 'Falið veiru-DNA bíður samt í sumum frumum.']],
  },
  mark: { skra: 'dolutegravir', teg: 'innlimun', skali: 0.95, y: 0.35, litir: ['#8a78d8', '#3d2f78', '#d4ccf8'], n: ['Integrasi', [-1.3, 1.9, 0.9], -80], inn: ['#ff8a3c', 'DNA veirunnar'], ut: ['#5aa8ff', 'DNA frumunnar'], lyf: ['Dólútegravír', -120] },
  ahrif: [
    { id: 'eitlar', n: 'Ónæmiskerfið', p: [0.55, 5, 0.5], hl: 90, sv: 'blettur', blettur: 0.4, d: 8, m: 'T-frumum fjölgar', an: { h: 'Veiran eyðir hjálpar-T-frumum', x: 'Þegar færri en 200 eru eftir í hverjum míkrólítra af blóði kallast það alnæmi.', b: '424' }, med: { h: 'Færri veikjast alvarlega', x: 'Í rannsókn á 4.685 manns fengu 1,8% alvarlegan sjúkdóm eða dóu ef HIV-meðferð hófst strax en 4,1% ef beðið var. Þar voru notuð ýmis HIV-lyf.', r: ['dolstart'] } },
    { id: 'smit', n: 'Smit til annarra', p: [0, -0.2, 0.8], hl: 90, sv: 'blettur', blettur: 0.4, d: 9, m: 'Bæld veira smitast ekki', an: { h: 'Veiran er í blóði og líkamsvessum', x: 'HIV smitast við kynlíf, með blóði og frá móður til barns.', b: '424' }, med: { h: 'Ómælanleg veira smitast ekki við kynlíf', x: 'Fylgst var með karlapörum þar sem annar var með HIV en veiran bæld með lyfjum. Ekkert smit varð innan parsins, þótt smokkur væri ekki notaður.', r: ['dolpartner'] } },
    { id: 'felur', n: 'Felustaður veirunnar', p: [-0.35, 0.6, 0.8], hl: -90, sv: 'blettur', blettur: 0.45, d: 9, m: 'Lyfið læknar ekki', med: { h: 'Veiran bíður í sofandi T-frumum', x: 'DNA veirunnar er þegar límt í sumar frumur og þar nær lyfið ekki til þess. Þessum frumum fækkar um helming á um 44 mánuðum. Þess vegna er meðferðin ævilöng.', b: '424', r: ['dolfelur'] } },
    { id: 'nyru', n: 'Nýru', p: [-0.6, 1.95, 0.5], hl: -90, lif: ['nyru'], d: 9, m: 'Kreatínín hækkar aðeins', an: { h: 'Kreatínín segir til um nýrun', x: 'Nýrun losa kreatínín út í þvagið. Þess vegna er það mælt til að sjá hvernig þau starfa.', b: '503' }, med: { h: 'Mælingin breytist, ekki nýrun', x: 'Lyfið tefur ferjuna sem flytur kreatínín út í þvagið. Gildið í blóði hækkar lítillega en síun nýrnanna var óbreytt í rannsókn á 34 heilbrigðum.', r: ['dolkreat'] } },
    { id: 'onaemi', n: 'Ónæmi', p: [0.6, 1.1, 0.9], hl: 100, sv: 'aedar', d: 9, m: 'Eitt lyf dugar ekki', med: { h: 'Af hverju mörg lyf saman?', x: 'Ef veiran verður ónæm fyrir einu lyfi getur annað stöðvað hana. Hættan á ónæmi var margfalt meiri hjá þeim sem tóku dólútegravír eitt og sér.', r: ['dolonaemi'] } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði', p: KVID, lyf: 14, hopur: SPRING, rh: ['dolspring'], h: 'Svipað og á öðru HIV-lyfi', x: 'Rannsóknin svarar ekki hvort lyfið sjálft veldur ógleðinni, því enginn fékk lyfleysu.', r: ['dolspring'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, lyf: 12, hopur: SPRING, rh: ['dolspring'], h: 'Jafn algengur á öðru HIV-lyfi', x: 'Hlutfallið var það sama í báðum hópum.', r: ['dolspring'] },
    { id: 'nidur', n: 'Niðurgangur', p: KVID, lyf: 11, hopur: SPRING, rh: ['dolspring'], h: 'Jafnt í báðum hópum', x: 'Alveg jafn stórt hlutfall fékk niðurgang á hinu lyfinu.', r: ['dolspring'] },
    { id: 'thyngd', n: 'Þyngdaraukning', p: [0, 1.4, 1], tala: '5 kg að miðgildi', hopur: 'Fólk í Kamerún sem byrjaði á HIV-meðferð, eftir 48 vikur. Þeir sem fengu annað HIV-lyf, efavírenz, þyngdust um 3 kg.', rh: ['dolnamsal'], h: 'Ekki er vitað nákvæmlega af hverju', x: 'Fólk á dólútegravíri þyngdist líka meira en á eldri lyfjum í bandarískri rannsókn. Í tilraunum á fituvef ýtti lyfið undir fitusöfnun í frumunum.', r: ['dolthyngd', 'dolfita'] },
    { id: 'svefn', n: 'Svefn og líðan', p: HOFUD, tala: '5,6% hættu vegna þess', hopur: '985 manns á tveimur þýskum göngudeildum, á fyrsta ári. Hlutfallið var 1,9% á raltegravíri.', rh: ['dolged'], h: 'Svefnleysi, svimi eða höfuðverkur', x: 'Einkenni frá taugum og geði voru algengari ástæða þess að fólk hætti á þessu lyfi en á skyldum lyfjum. Í japanskri rannsókn var svefnleysi algengast og þeir sem fundu fyrir einkennum höfðu meira af lyfinu í blóði.', r: ['dolged', 'dolsvefn'] },
  ],
  spurn: [
    { q: 'Hvað stöðvar dólútegravír?', o: ['Að veiru-DNA límist í DNA frumunnar', 'Að veiran komist inn í frumuna', 'Að RNA sé afritað í DNA', 'Að mótefni myndist'], x: 'Ensímið heitir integrasi.', b: '424', r: ['dolpdb'] },
    { q: 'Hvaða frumur sýkir HIV helst?', o: ['Hjálpar-T-frumur', 'Rauð blóðkorn', 'Lifrarfrumur', 'Beinfrumur'], x: 'Þegar þeim fækkar mikið kallast það alnæmi.', b: '424' },
    { q: 'Af hverju læknar lyfið ekki HIV?', o: ['Veiru-DNA er falið í sofandi T-frumum', 'Lyfið kemst ekki í blóðið', 'Veiran lifir í þörmunum', 'Lyfið virkar aðeins á bakteríur'], x: 'Þar er DNA veirunnar þegar komið í litningana.', r: ['dolfelur'] },
    { q: 'Af hverju er lyfið tekið með öðrum HIV-lyfjum?', o: ['Þá verður veiran síður ónæm', 'Þá þarf ekki að gleypa það', 'Hin lyfin bæta bragðið', 'Annars leysist það ekki upp'], x: 'Ef veiran stökkbreytist framhjá einu lyfi stöðvar annað hana.', r: ['dolonaemi'] },
  ],
}
