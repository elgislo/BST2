import { ENNI } from '../aukaverkanir'
import { hjarta } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#e07a9a', CD20 = '#e8d060', B = '#5a9fd0'

export const rituximab: Lyfjagogn = {
  id: 'rituximab', n: 'Rítúxímab', efni: 'Rítúxímab', serheiti: ['MabThera', 'Rituxan'], flokkur: 'gigt', lina: 'Liðagigt, æðabólga og eitilkrabbamein', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið hægt í æð', x: 'Lyfið er mótefni, stórt prótein sem maginn myndi melta. Við liðagigt eru oft gefnir tveir skammtar með tveggja vikna millibili.', b: 'RD 73, 727', r: ['rtxra'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið finnur flestar B-frumurnar í blóði, milta og eitlum.', ['rtxverk']),
    { id: 'bfrumur', n: 'B-frumur', h: 'Sest á CD20', x: 'CD20 er prótein sem aðeins B-frumur bera. Lyfið merkir þær og ónæmiskerfið sér um að drepa þær.', b: 'RD 73; Ja 710', r: ['rtxbygg'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'nidur', n: 'Niðurbrot', h: 'Endist lengur við hverja gjöf', x: 'Í eitilkrabbameini helmingast lyfið á um 3 dögum eftir fyrstu gjöf en 8 dögum eftir þá fjórðu.', b: 'RD 727', vegur: 'frumur', merki: 'Blóðrás', fra: 'virkt', til: 'ovirkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'CD20', g: 'vefur', sena: 'Merkid', horn: { fra: [1.4, 1.4, 13.5], a: [0.45, 0, 0] }, h: 'Tveir armar á hverju pari', x: 'Lyfið grípur um CD20 og armarnir styðja hvor annan. Þannig raðast mörg mótefni þétt saman á frumunni.', r: ['rtxbygg'], an: ['Merki sem aðeins B-frumur bera', 'CD20 situr í himnunni tvö og tvö saman. Hlutverk þess er ekki að fullu þekkt.', undefined, ['rtxbygg']], lykill: [[CD20, 'CD20'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunveruleg bygging. Aðeins armar mótefnisins eru sýndir.', ['rtxbygg']]] },
    { t: 'Drápið', g: 'vefur', sena: 'Drapid', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, h: 'Þrjár leiðir til að drepa', x: 'Magnakerfið stingur göt á himnuna. NK-frumur grípa í halann á mótefnunum og losa drápskorn. Bindingin sjálf getur líka sett sjálfsmorð frumunnar af stað.', b: 'Ja 66, 435, 710', r: ['rtxverk'], an: ['B-fruman kyndir undir bólgunni', 'Hún sýnir T-frumum búta úr líkamanum sjálfum og ræsir þær. Aðrar B-frumur þroskast og mynda mótefni gegn eigin vefjum.', 'Ja 710; RD 351'], lykill: [[B, 'B-fruma'], [CD20, 'CD20'], ['#9a8af0', 'T-fruma'], [LYF, 'Lyfið', { medLyfi: true }], ['#d08a4a', 'NK-fruma', { medLyfi: true }], ['#d86a6a', 'Gat', { medLyfi: true }]], smatt: [['Mótefni og göt eru raunverulegar byggingar, stækkaðar margfalt. Óvíst er hver leiðin vegur þyngst.', ['rtxc9', 'rtxverk']]] },
    { t: 'Ættin', g: 'vefur', sena: 'Aettartre', horn: { fra: [1.2, 0.8, 12.5], a: [0.4, 0, 0] }, h: 'Endarnir lifa af', x: 'Stofnfrumur og plasmafrumur hafa ekki CD20. Mótefnin sem líkaminn á fyrir haldast því að mestu og nýjar B-frumur geta myndast síðar.', b: 'Ja 314, 710', an: ['CD20 er bara á miðjum ferlinum', 'B-frumur verða til í mergnum. Sumar enda sem plasmafrumur sem dæla út mótefnum.', 'Ja 314'], lykill: [[CD20, 'CD20'], ['#f0c8a0', 'Mótefni líkamans'], [LYF, 'Lyfið', { medLyfi: true }]] },
    { t: 'Hnúinn', g: 'vefur', sena: 'Hnui', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, h: 'Bólgan minnkar', x: 'Eftir 24 vikur höfðu einkennin minnkað um helming hjá 43 af 100 með metótrexati. Af metótrexati einu voru það 13 af 100.', r: ['rtxra'], an: ['B-frumur eru hluti af bólgunni', 'Þær safnast í liðhimnuna með T-frumum og stórfrumum.', 'RD 351'], lykill: [['#5fb8d8', 'B-frumur'], ['#8f7ae8', 'T-frumur'], ['#e8a04a', 'Stórfrumur'], ['#c65aa8', 'Beinætur']] },
    { t: 'Mánuðirnir', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Ein lota endist í marga mánuði', hluti: 'Vikur', timi: { eining: 'vika', max: 60, bil: [
      { fra: 0, x: 'Lyfið er gefið í æð. B-frumur hverfa úr blóðinu.', r: ['rtxverk'], lysa: [{ id: 'milta', texti: 'B-frumur eyðast', hlid: 90 }] },
      { fra: 6, x: 'Lyfið er að mestu horfið en B-frumurnar vantar áfram. Bóluefni virka illa á þessum tíma.', r: ['rtxflu', 'rtxaftur'], lysa: [{ id: 'milta', texti: 'Fáar B-frumur', hlid: 90 }] },
      { fra: 36, x: 'Hjá fólki með liðagigt fara B-frumur að koma aftur eftir um 9 mánuði. Við æðabólgu tekur það oft meira en 2 ár.', r: ['rtxaftur'], lysa: [{ id: 'milta', texti: 'Nýjar B-frumur', hlid: 90 }] },
    ] }, smatt: 'Kúrfurnar eru einfaldaðar og sýna dæmigerðan feril í liðagigt.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hendur', n: 'Liðir', p: [2.3, -0.75, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Liðagigt', x: 'Bólgin liðhimna nagar brjósk og bein.', b: 'RD 351' }, med: { h: 'Notað þegar annað dugar ekki', x: 'Ein lota með metótrexati helmingaði einkennin hjá 43 af 100. Á metótrexati einu voru það 13.', b: 'RD 356', r: ['rtxra'] } },
    { id: 'aedar', n: 'Æðabólga', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], d: 9, m: 'Bólgan hjaðnar', an: { h: 'ANCA-æðabólga', x: 'Mótefni gegn eigin hvítum blóðkornum valda bólgu í smáum æðum, oft í nýrum og lungum.', r: ['rtxaav'] }, med: { h: 'Jafngott og eldri meðferð', x: 'Eftir 6 mánuði voru 64 af 100 í sjúkdómshléi án stera. Á sýklófosfamíði voru það 53.', r: ['rtxaav'] } },
    { id: 'eitlar', n: 'Eitilkrabbamein', p: [0.4, 5.3, 0.55], hl: 90, sv: 'blettur', d: 8, m: 'Æxlisfrumur drepast', an: { h: 'B-frumur sem skipta sér stjórnlaust', x: 'Mörg eitilkrabbamein eru úr B-frumum sem bera CD20. Með krabbameinslyfjum einum hurfu merki um sjúkdóminn hjá 63 af 100.', b: 'RD 727', r: ['rtxchop'] }, med: { h: 'Fleiri losna við krabbameinið', x: 'Þegar rítúxímabi var bætt við voru það 76 af 100.', r: ['rtxchop'] } },
  ],
  auka: [
    { id: 'innrennsli', n: 'Viðbragð við innrennsli', p: ENNI, tala: '23 af 100', hopur: 'Af 3194 með liðagigt, við fyrstu gjöf. Alvarlegt hjá 0,5%.', rh: ['rtxlong'], h: 'Hiti, hrollur og blóðþrýstingsfall', x: 'Frumurnar sem drepast losa boðefni út í blóðið. Þess vegna er lyfið gefið hægt og önnur lyf á undan.', b: 'RD 727', r: ['rtxlong'] },
    { id: 'kvef', n: 'Kvef og aðrar sýkingar', p: [0, 5.3, 0.6], tala: 'Meira en 5 af 100', hopur: 'Fólk með liðagigt á lyfinu í rannsóknum.', rh: ['rtxlong'], h: 'Efri öndunarvegur og þvagfæri', x: 'Þetta voru algengustu sýkingarnar.', r: ['rtxlong'] },
    { id: 'igm', n: 'Lítið af eigin mótefnum', p: [-0.95, 0.6, 0.1], tala: '22 af 100', hopur: 'Lágt IgM í 4 mánuði eða lengur. Lágt IgG var hjá 3,5 af 100.', rh: ['rtxlong'], h: 'Færri frumur taka við', x: 'Alvarlegar sýkingar voru algengari hjá þeim sem fengu lágt IgG.', b: 'Ja 710', r: ['rtxlong'] },
    { id: 'boluefni', n: 'Bóluefni virka illa', p: [1.45, 4.0, 0.4], tala: 'Ekkert svar', hopur: 'Hjá 23 manna hópi eftir inflúensubólusetningu. Smá svar sást 6 til 10 mánuðum eftir lyfjagjöf.', rh: ['rtxflu'], h: 'B-frumur þarf til að mynda ný mótefni', x: 'Þess vegna er oft bólusett áður en meðferð hefst.', r: ['rtxflu'] },
    { id: 'syking', n: 'Alvarleg sýking', p: [-0.75, 3.9, 0.5], alv: true, tala: '3,9 á móti 3,8', hopur: 'Tilfelli á hver 100 ár, á lyfinu og á lyfleysu. Allir tóku metótrexat.', rh: ['rtxlong'], h: 'Lungnabólga var algengust', x: 'Tíðnin var svipuð í báðum hópum og hélst stöðug við endurteknar lotur.', r: ['rtxlong'] },
    { id: 'lifrarbolga', n: 'Lifrarbólga B vaknar', p: [-0.55, 2.7, 0.8], alv: true, tala: 'Meira en fimmföld hætta', hopur: 'Fólk með eitilkrabbamein og merki um gamla sýkingu.', rh: ['rtxhbv'], h: 'Veiran liggur í dvala í lifrinni', x: 'Hún getur vaknað mörgum mánuðum eftir síðustu gjöf. Leitað er að henni áður en meðferð hefst.', r: ['rtxhbv'] },
    { id: 'pml', n: 'Heilasýking (PML)', p: [0.3, 7.25, 0.6], alv: true, tala: '6 af 188.228', hopur: 'Staðfest tilfelli hjá fólki með liðagigt sem fékk lyfið.', rh: ['rtxlong'], h: 'Örsjaldgæft en oftast banvænt', x: 'JC-veiran skemmir hvíta efnið í heilanum. Máttleysi, sjóntruflanir eða breytt hegðun eru hættumerki.', r: ['rtxpml', 'rtxlong'] },
    { id: 'daufkyrningar', n: 'Síðbúin fækkun daufkyrninga', kort: 'igm', alv: true, tala: 'Tíðni misjöfn', hopur: 'Sjúkratilfelli og litlar rannsóknir.', rh: ['rtxlon'], h: 'Kemur vikum eða mánuðum síðar', x: 'Hjá sex sjúklingum leið um 77 dagar að miðgildi. Fækkunin stóð oftast stutt en flestir fengu sýkingu.', r: ['rtxlon'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], alv: true, tala: '11 af 90 börnum', hopur: 'Fæddust með breytt blóðgildi. Engu þeirra fylgdi sýking. Mæðurnar tóku margar önnur lyf.', rh: ['rtxmed'], h: 'Fer um fylgju', x: 'B-frumur barnsins geta líka fækkað. Tvö börn af 90 höfðu fæðingargalla.', r: ['rtxmed'] },
  ],
  spurn: [
    { q: 'Hvaða frumur bera CD20?', o: ['B-frumur', 'Plasmafrumur', 'Stofnfrumur í merg', 'T-frumur'], x: 'CD20 kemur fram snemma á þroskaferlinum en hverfur þegar fruman verður að plasmafrumu.', b: 'Ja 314, 710' },
    { q: 'Hvernig drepur NK-fruma merkta B-frumu?', o: ['Hún grípur í hala mótefnisins og losar drápskorn', 'Hún gleypir hana', 'Hún losar histamín', 'Hún lokar CD20'], x: 'NK-frumur hafa viðtaka fyrir halann á IgG.', b: 'Ja 435' },
    { q: 'Af hverju haldast mótefni í blóðinu þótt B-frumur hverfi?', o: ['Plasmafrumur hafa ekki CD20', 'Lyfið er sjálft mótefni gegn sýklum', 'T-frumur taka við', 'Mótefni eyðast aldrei'], x: 'Langlífar plasmafrumur halda áfram að losa mótefni.', b: 'Ja 710' },
    { q: 'Hvenær er best að bólusetja miðað við meðferðina?', o: ['Áður en hún hefst', 'Mánuði eftir gjöf', 'Sama dag', 'Það skiptir ekki máli'], x: 'Stuttu eftir lyfjagjöf vantar B-frumurnar sem eiga að mynda ný mótefni.', r: ['rtxflu'] },
  ],
}
