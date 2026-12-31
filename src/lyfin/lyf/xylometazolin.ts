import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const xylometazolin: Lyfjagogn = {
  id: 'xylometazolin', n: 'Otrivin', efni: 'Xýlómetazólín', flokkur: 'ondun', lina: 'Stíflað nef', litur: '#ffe15a', stadbundid: 'Lyfið virkar í nefinu',
  systur: [['Oxýmetazólín'], 'RD 209'],
  ferd: [
    { id: 'nef', n: 'Nef', h: 'Úðinn lendir á slímhúðinni', x: 'Lyfið er komið á áfangastað um leið og því er úðað. Það þarf ekki að fara í gegnum maga og lifur til að virka.', b: '431', vegur: 'nef', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'kok', n: 'Kok', h: 'Hluti rennur aftur í kok', x: 'Bifhár í nefinu ýta slíminu aftur í kok. Lyf sem lendir í slíminu fer sömu leið og er svo kyngt.', b: '431, 435', vegur: 'kok', fra: 'virkt', til: 'virkt', lif: ['velinda'] },
    { id: 'hjarta', n: 'Blóðrás', h: 'Of mikið nær til alls líkamans', x: 'Lyfið getur komist í blóðið. Þrjú börn fengu fyrir mistök 40 sinnum of sterka dropa. Þau misstu meðvitund og hjá einu þeirra sló hjartað hægt.', r: ['xyleitrun'], vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið kveikir á viðtakanum', x: 'Xýlómetazólín líkir eftir noradrenalíni. Það sest í alfa-viðtaka á vöðvafrumum í æðaveggnum og kveikir á G-próteini. Vöðvinn dregst saman og æðin þrengist.', r: ['a2abygg', 'xylalfa'], an: ['Viðtakinn bíður eftir noradrenalíni', 'Semjuhluti taugakerfisins losar noradrenalín við æðarnar. Í slímhúð nefsins eru nokkrar gerðir af alfa-viðtökum og mest er af alfa-2A.', '272', ['xylalfa']], lykill: [['#6fe3c4', 'Boð um samdrátt'], ['#f0a94e', 'G-prótein'], ['#ffd24a', 'Xýlómetazólín, breytt úr oxýmetazólíni']], smatt: 'Engin mæld bygging er til með xýlómetazólíni. Hér er raunveruleg bygging alfa-2A-viðtaka úr mönnum með systurlyfinu oxýmetazólíni, skorin í tvennt. Oxýmetazólín hefur einn OH-hóp umfram xýlómetazólín og hann var tekinn burt hér.' },
    { t: 'Nefholið', g: 'vefur', sena: 'Nefskeljar', horn: { fra: [2.6, 1.5, 12.8], a: [0.45, 0, 0] }, ked: 'nefskeljar', h: 'Slímhúðin hjaðnar', x: 'Æðarnar þrengjast og minna blóð er í slímhúðinni. Hún þynnist og loftið kemst fram hjá nefskeljunum.', b: '431', r: ['xylkvef'], an: ['Æðarnar fylla nefið', 'Slímhúðin á nefskeljunum er full af æðum sem hita loftið. Í kvefi bólgnar slímhúðin og þá þrengist um loftið.', '431, 452', ['xylkvef']], lykill: [['#8d1524', 'Blóð í æðum'], ['#ffb0a0', 'Vöðvi í æðavegg'], ['#a9dcff', 'Loft'], ['#ffe15a', 'Lyfið']], smatt: 'Þversnið af nefholinu séð að framan. Æðarnar eru teiknaðar miklu stærri en þær eru.' },
    { t: 'Löng notkun', g: 'vefur', sena: 'Endurkast', horn: { fra: [2.6, 1.5, 12.8], a: [0.45, 0, 0] }, ked: 'endurkast', rofi: ['Stutt notkun', 'Löng notkun'], h: 'Nefið stíflast af lyfinu sjálfu', x: 'Þegar kveikt er á viðtökunum dag eftir dag svara þeir verr. Áhrifin dofna og slímhúðin bólgnar aftur á milli skammta. Þetta sást hjá heilbrigðu fólki eftir 14 daga á systurlyfinu oxýmetazólíni.', r: ['oxyendur'], an: ['Viðtakarnir svara vel', 'Fyrstu dagana þrengjast æðarnar við hvern skammt. Í rannsóknum á stuttri notkun við kvefi sást ekki aukin stífla á eftir.', undefined, ['xylyfir']], lykill: [['#8d1524', 'Blóð í æðum'], ['#a9dcff', 'Loft'], ['#ffe15a', 'Lyfið']], smatt: 'Lyfið er á slímhúðinni í báðum myndum. Munurinn er hve vel æðarnar svara.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    nefskeljar: [['Kvef veldur bólgu í slímhúðinni.', 'Æðarnar víkka og fyllast af blóði.', 'Slímhúðin þykknar á nefskeljunum.', 'Lítið pláss er eftir fyrir loftið.'], ['Lyfið sest í alfa-viðtaka á æðunum.', 'Vöðvinn í æðaveggnum dregst saman.', 'Minna blóð er í slímhúðinni og hún þynnist.', 'Loftið kemst í gegn.']],
    endurkast: [['Lyfið kveikir á alfa-viðtökunum.', 'Æðarnar þrengjast vel.', 'Nefið opnast.'], ['Lyfið kveikir á viðtökunum aftur og aftur.', 'Viðtakarnir svara verr.', 'Æðarnar víkka og slímhúðin bólgnar.', 'Nefið er stíflað þótt kvefið sé búið.']],
  },
  mark: { skra: 'xylometazolin', teg: 'orvi', skali: 0.78, y: 0.95, himna: 1.6, litir: ['#d58a9a', '#743445', '#f6cbd4'], n: ['Alfa-2A-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#6fe3c4', 'Boð um samdrátt'], lyf: ['Xýlómetazólín, breytt úr oxýmetazólíni', 130], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu í æð' },
  ahrif: [
    { id: 'nef', n: 'Nef', p: [0, 6.45, 0.95], hl: 70, sv: 'blettur', d: 6, m: 'Loftið kemst í gegn', an: { h: 'Bólgin slímhúð stíflar nefið', x: 'Í kvefi fyllast æðarnar í slímhúðinni af blóði. Þá þrengist um loftið milli nefskeljanna.', b: '431, 452' }, med: { h: 'Meira loft á hverri sekúndu', x: 'Klukkutíma eftir úðann fóru um 384 rúmsentimetrar af lofti um nefið á sekúndu. Á saltvatni voru þeir 226. Áhrifin geta varað í allt að 10 tíma.', r: ['xylkvef', 'xylyfir'] } },
    { id: 'kvef', n: 'Kvefið sjálft', p: [0.05, 5.5, 0.55], hl: -90, m: 'Kvefið gengur sinn gang', an: { h: 'Veirur valda kvefi', x: 'Hundruð veira geta valdið kvefi. Rínóveirur eiga sök á um 40% af kvefi hjá fullorðnum.', b: '452' }, med: { h: 'Lyfið snertir ekki veiruna', x: 'Það þrengir æðar og gerir ekkert annað við kvefið. Í samantekt á rannsóknum á lyfjum við nefstíflu fannst fólki nefið aðeins lítið eitt opnara en á lyfleysu.', r: ['cochnef'] } },
  ],
  auka: [
    { id: 'slim', n: 'Blóð í slími', p: [0, 6.45, 0.95], tala: '10 til 26 af 100', hopur: 'Samantekt á fjórum rannsóknum á fólki með kvef.', rh: ['xylyfir'], h: 'Slímhúðin er þunn og æðarík', x: 'Rétt undir yfirborðinu liggur þétt net af háræðum. Þess vegna þarf lítið til að það blæði aðeins.', b: '431', r: ['xylyfir'] },
    { id: 'blodnasir', n: 'Blóðnasir', p: [0, 6.45, 0.95], lyf: 3, hopur: 'Samantekt á fjórum rannsóknum á fólki með kvef.', rh: ['xylyfir'], h: 'Oftast vægar', x: 'Í samantektinni voru aukaverkanir í nefi oftast vægar og gengu fljótt yfir.', r: ['xylyfir'] },
    { id: 'thurr', n: 'Þurrkur og sviði', p: [0, 6.45, 0.95], h: 'Slímhúðin ertist', x: 'Þurrkur, stingir og sviði í nefi eru þekkt óþægindi af lyfinu.', r: ['xylthurr'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, lyf: 3, hopur: 'Samantekt á fjórum rannsóknum á fólki með kvef.', rh: ['xylyfir'], h: 'Kvef veldur líka höfuðverk', x: 'Ekki er hægt að sjá hvort lyfið eða kvefið olli verknum þegar tölur fyrir lyfleysu vantar.', r: ['xylyfir'] },
    { id: 'endurkast', n: 'Stífla af lyfinu', p: [0, 6.45, 0.95], tala: 'Eftir langa notkun', h: 'Viðtakarnir hætta að svara vel', x: 'Hjá 19 heilbrigðum minnkaði loftflæðið um nefið eftir 14 daga á oxýmetazólíni, sem er náskylt lyf. Í stuttum rannsóknum á xýlómetazólíni sást þetta ekki.', r: ['oxyendur', 'xylyfir'] },
    { id: 'eitrun', n: 'Eitrun hjá börnum', p: HOFUD, alv: true, tala: 'Einstök tilfelli', h: 'Lyfið nær þá til heilans', x: 'Þrjú þriggja ára börn fengu 40 sinnum of sterka dropa. Þau misstu meðvitund og það síðasta vaknaði eftir 20 tíma.', r: ['xyleitrun'] },
  ],
  spurn: [
    { q: 'Hvernig opnar xýlómetazólín stíflað nef?', o: ['Það þrengir æðar í slímhúðinni', 'Það leysir upp slímið', 'Það drepur kvefveiruna', 'Það hindrar losun histamíns'], x: 'Minna blóð er þá í slímhúðinni og hún þynnist.', b: '431', r: ['xylkvef'] },
    { q: 'Eftir hvaða boðefni líkir lyfið?', o: ['Noradrenalíni', 'Asetýlkólíni', 'Histamíni', 'Dópamíni'], x: 'Noradrenalín úr semjuhlutanum kveikir á alfa-viðtökum á æðum.', b: '272', r: ['xylalfa'] },
    { q: 'Hvað gerist oft í nefinu eftir langa notkun?', o: ['Það stíflast aftur þótt lyfið sé notað', 'Það verður ónæmt fyrir kvefi', 'Nefskeljarnar hverfa', 'Lyktarskynið batnar'], x: 'Alfa-viðtakarnir svara verr og slímhúðin bólgnar á milli skammta.', r: ['oxyendur'] },
    { q: 'Hvert er hlutverk nefskeljanna?', o: ['Þær þyrla loftinu svo það hitni við slímhúðina', 'Þær búa til súrefni', 'Þær loka nefinu þegar við kyngjum', 'Þær framleiða rauð blóðkorn'], x: 'Loftið hringsnýst um skeljarnar og blóðið í slímhúðinni hitar það.', b: '431' },
  ],
}
