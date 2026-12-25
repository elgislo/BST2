import { ENNI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#e07a9a', CD20 = '#e8d060', B = '#5a9fd0', MUS = '#e07a3a', MADUR = '#4f9ab8'
const ORAT = 'Um 730 manns með síversnandi MS. Allir fengu líka stera fyrir hverja gjöf.'

export const okrelizumab: Lyfjagogn = {
  id: 'okrelizumab', n: 'Ókrelízúmab', efni: 'Ókrelízúmab', serheiti: ['Ocrevus'], flokkur: 'heili', lina: 'MS', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Tvisvar á ári', x: 'Lyfið er mótefni og myndi meltast í maga. Það er gefið hægt í æð á 24 vikna fresti. Það er líka til sem sprauta undir húð.', b: 'RD 528', r: ['ocropera', 'ocrsc'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið mætir B-frumunum í blóði, milta og eitlum.', ['ocrcd20']),
    { id: 'bfrumur', n: 'B-frumur', h: 'Sest á CD20', x: 'Lyfið merkir frumur sem bera CD20. Ónæmiskerfið sér svo um að drepa þær.', r: ['ocrcd20'], vegur: 'vefir', merki: 'B-frumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'nidur', n: 'Niðurbrot', h: 'Helmingast á 26 dögum', x: 'Frumur brjóta lyfið niður í amínósýrur eins og önnur mótefni. Lifur og nýru koma lítið við sögu.', r: ['ocrkin', 'ocrrev'], vegur: 'hjarta', merki: 'Blóðrás', fra: 'virkt', til: 'ovirkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'vefur', sena: 'Manngert', horn: { fra: [0.9, 0.8, 14], a: [0.4, 0, 0] }, rofi: ['Rítúxímab', 'Ókrelízúmab'], h: 'Næstum allt úr mönnum', x: 'Aðeins lykkjurnar sem snerta CD20 eru ættaðar úr mús. Ónæmiskerfið þekkir slíkt mótefni síður sem framandi.', b: 'RD 71', r: ['ocrcd20'], an: ['Blanda af mús og manni', 'Rítúxímab er eldra lyf gegn CD20. Allur endinn sem grípur er úr mús en afgangurinn úr mönnum.', 'RD 71', ['ocrcd20']], lykill: [[MUS, 'Úr mús'], [MADUR, 'Úr mönnum']], smatt: [['Raunveruleg bygging. Hún er af öðru mótefni af sömu gerð, IgG1, og litirnir sýna hvaða hlutar eru úr mús.', ['igg1']]] },
    { t: 'CD20', g: 'vefur', sena: 'Merkid', horn: { fra: [1.4, 1.4, 13.5], a: [0.45, 0, 0] }, h: 'Lyfið grípur um CD20', x: 'Það sest á stóru lykkjuna á CD20, á nær sama stað og rítúxímab.', r: ['ocrcd20'], an: ['Merki á B-frumum', 'CD20 er prótein í himnu B-frumna. Lítill hópur T-frumna hefur það líka.', undefined, ['ocrcd20']], lykill: [[CD20, 'CD20'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Byggingin er af CD20 með rítúxímabi. Ókrelízúmab sest á sömu lykkju en hallinn getur verið annar.', ['rtxbygg', 'ocrcd20']]] },
    { t: 'Drápið', g: 'vefur', sena: 'Drapid', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, ked: 'drap', h: 'NK-frumur gera mest', x: 'NK-fruma grípur í hala mótefnanna og drepur B-frumuna. Magnakerfið hjálpar til en minna en hjá rítúxímabi.', b: 'Ja 435', r: ['ocrcd20'], an: ['B-fruman æsir T-frumur', 'Í MS sýnir hún T-frumum búta úr mýli og losar bólguboðefni. T-frumurnar ráðast svo á mýlið.', 'Ja 666', ['ocrb']], lykill: [[B, 'B-fruma'], [CD20, 'CD20'], ['#9a8af0', 'T-fruma'], [LYF, 'Lyfið', { medLyfi: true }], ['#d08a4a', 'NK-fruma', { medLyfi: true }]], smatt: [['Hlutverk B-frumna í MS er ekki þekkt til fulls.', ['ocrb']]] },
    { t: 'Taugin', g: 'vefur', sena: 'Myli', horn: { fra: [1.2, 0.9, 14.5], a: [0.45, -0.25, 0] }, ked: 'myli', h: 'Færri árásir á mýlið', x: 'Köstin voru um 0,16 á ári á lyfinu en 0,29 á interferóni beta. Nýir bólgublettir á segulómun voru um 95% færri.', r: ['ocropera'], an: ['Árás á mýlið', 'Mýli einangrar taugasíma svo boðin berist hratt. Þar sem það skemmist hægir á boðunum eða þau stöðvast.', '235; Ja 666'], lykill: [['#c89a4a', 'Mýli'], ['#ffe27a', 'Taugaboð'], ['#6fc4f0', 'Eitilfruma']], smatt: 'Einfölduð mynd af einum taugasíma í miðtaugakerfinu.' },
    { t: 'Mánuðirnir', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Áhrifin endast lengur en lyfið', hluti: 'Vikur', timi: { eining: 'vika', max: 168, bil: [
      { fra: 0, x: 'Innan tveggja vikna eru nær engar B-frumur eftir í blóðinu.', r: ['ocrkin'], lysa: [{ id: 'milta', texti: 'B-frumur eyðast', hlid: 90 }] },
      { fra: 12, x: 'Næsta gjöf kemur áður en B-frumurnar ná sér. Hjá 96 af 100 hélst fjöldinn niðri allan tímann.', r: ['ocrkin'], lysa: [{ id: 'milta', texti: 'Fáar B-frumur', hlid: 90 }] },
      { fra: 72, x: 'Lyfinu er hætt hér. Það hverfur á nokkrum mánuðum en B-frumurnar vantar áfram.', r: ['ocrkin'], lysa: [{ id: 'milta', texti: 'Fáar B-frumur', hlid: 90 }] },
      { fra: 144, x: 'Hjá helmingi fólks voru B-frumurnar komnar aftur 72 vikum eftir síðustu gjöf. Það tók frá 27 upp í 175 vikur.', r: ['ocrrev'], lysa: [{ id: 'milta', texti: 'Nýjar B-frumur', hlid: 90 }] },
    ] }, smatt: 'Kúrfurnar eru einfaldaðar. Hér er miðað við fjórar gjafir á 24 vikna fresti.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    drap: [['B-fruma tekur upp bút úr mýli.', 'Hún sýnir T-frumu bútinn.', 'T-fruman ræsist.', 'Bólga hefst í heila og mænu.'], ['Lyfið sest á CD20.', 'NK-fruma grípur í halann á því.', 'B-fruman deyr.', 'Færri T-frumur ræsast.']],
    myli: [['Eitilfrumur komast úr blóði að taugasímanum.', 'Þær ráðast á mýlið.', 'Taugaboðin hægja á sér.', 'Einkenni kastsins koma fram.'], ['B-frumur vantar.', 'Færri T-frumur ræsast.', 'Mýlið helst oftar heilt.', 'Köstin verða færri.']],
  },
  ahrif: [
    { id: 'heili', n: 'MS með köstum', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], d: 8, m: 'Færri köst', an: { h: 'Köst og hlé', x: 'Algengasta gerðin. Einkenni koma í köstum og ganga til baka að hluta eða öllu leyti.', b: 'Ja 666' }, med: { h: 'Nærri helmingi færri köst', x: 'Þannig var það í tveimur rannsóknum á 1.656 manns í tæp tvö ár, borið saman við interferón beta.', r: ['ocropera', 'ocrcoch'] } },
    { id: 'maena', n: 'Síversnandi MS', p: [0, 4.6, -0.2], hl: 100, sv: 'taugar', m: 'Hægir aðeins á', an: { h: 'Færnin minnkar jafnt og þétt', x: 'Sumir fá engin köst en versna hægt frá byrjun. Fá lyf hafa sýnt gagn við þeirri gerð.', b: 'RD 529', r: ['ocrorat'] }, med: { h: 'Lítill en mælanlegur munur', x: 'Fötlun jókst hjá 33 af 100 á lyfinu og 39 af 100 á lyfleysu á rúmum tveimur árum.', r: ['ocrorat'] } },
    { id: 'plasma', n: 'Eigin mótefni', p: [-0.95, 0.6, 0.1], hl: -80, sv: 'blettur', d: 9, m: 'Endast lengi', an: { h: 'Plasmafrumur dæla út mótefnum', x: 'Þær sitja í beinmerg og bera ekki CD20.', b: 'Ja 710', r: ['ocrcd20'] }, med: { h: 'Þau lækka hægt', x: 'Lyfið drepur ekki plasmafrumur. IgG-mótefni lækkuðu þó um 3% á ári því færri nýjar plasmafrumur verða til.', r: ['ocrory'] } },
    { id: 'boluefni', n: 'Bólusetning', p: [1.45, 4.0, 0.4], hl: 90, sv: 'blettur', d: 9, m: 'Svarið er veikara', an: { h: 'B-frumur læra af bóluefni', x: 'Þær breytast í plasmafrumur sem búa til ný mótefni.', b: 'Ja 710' }, med: { h: 'Helmingi færri svöruðu', x: 'Eftir stífkrampabóluefni jukust mótefni nægilega hjá 24 af 100 á lyfinu en 55 af 100 án þess.', r: ['ocrvel'] } },
  ],
  auka: [
    { id: 'innrennsli', n: 'Viðbrögð við innrennsli', p: ENNI, ley: 26, lyf: 40, hopur: ORAT, rh: ['ocrorat', 'ocryf'], h: 'Roði, kláði og særindi í hálsi', x: 'B-frumur sem drepast losa boðefni. Þetta er algengast við fyrstu gjöf og oftast vægt.', b: 'RD 727', r: ['ocrrev'], yfir: 'Já. Viðbrögðin koma oftast á fyrsta sólarhringnum og minnka með hverri gjöf.', ry: ['ocryf'] },
    { id: 'kvef', n: 'Kvef og hálsbólga', p: [0, 5.3, 0.6], ley: 6, lyf: 11, hopur: ORAT, rh: ['ocrorat', 'ocryf'], h: 'Sýking í efri öndunarvegi', x: 'Með færri B-frumur er erfiðara að mynda ný mótefni. Sýkingar í heild voru þó jafn algengar í báðum hópum.', b: 'Ja 710', r: ['ocryf'] },
    { id: 'igg', n: 'Lítið af IgG', kort: 'plasma', tala: '5 til 8 af 100', hopur: 'Hlutfall fólks með IgG undir eðlilegum mörkum eftir um 6 ár á lyfinu. Eftir tvö ár var það 1 til 2 af 100.', rh: ['ocrory'] },
    { id: 'syking', n: 'Alvarleg sýking', p: [-0.75, 3.9, 0.5], alv: true, tala: '2 á hver 100 ár', hopur: '5.680 manns með MS á lyfinu í allt að 7 ár.', rh: ['ocrory'], h: 'Þvagfæri, lungu og húð', x: 'Tíðnin var stöðug yfir tíma en hærri hjá þeim sem höfðu lítið af IgG.', r: ['ocrory'] },
    { id: 'pml', n: 'Heilasýking (PML)', p: [0.3, 7.25, 0.6], alv: true, tala: 'Örfá tilfelli', hopur: 'Níu staðfest tilfelli til ársins 2020. Átta þeirra höfðu áður verið á öðru MS-lyfi sem getur valdið henni.', rh: ['ocrory'], h: 'Veira sem flestir bera í dvala', x: 'Hún getur skemmt hvíta efnið ef ónæmiskerfið er bælt. Máttleysi, sjóntruflanir eða breytt hegðun eru hættumerki.', r: ['rtxpml', 'ocryf'] },
    { id: 'lifrarbolga', n: 'Lifrarbólga B vaknar', p: [-0.55, 2.7, 0.8], alv: true, tala: 'Þekkt hætta', hopur: 'Á við öll lyf gegn CD20.', rh: ['ocrcd20'], h: 'Veiran getur legið í dvala', x: 'Blóðprufa er tekin áður en meðferð hefst. Virk lifrarbólga B útilokar lyfið.', r: ['ocrcd20', 'rtxhbv'] },
    { id: 'krabbamein', n: 'Krabbamein', p: [0.6, 4.1, 0.8], alv: true, tala: 'Óvíst', hopur: 'Í einni rannsókn fengu 11 af 486 krabbamein á lyfinu og 2 af 239 á lyfleysu. Brjóstakrabbamein voru fjögur á móti engu.', rh: ['ocrorat', 'ocrcd20'], h: 'Munurinn hefur ekki aukist', x: 'Eftir allt að 7 ár var tíðnin svipuð og búast má við hjá fólki almennt. Áfram er fylgst með.', r: ['ocrory'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], alv: true, tala: 'Fer um fylgju', h: 'B-frumur barnsins geta fækkað', x: 'Mótefni berast til fóstursins frá öðrum þriðjungi meðgöngu.', r: ['ocryf', 'ocrrev'] },
  ],
  spurn: [
    { q: 'Hvaða frumur drepur ókrelízúmab helst?', o: ['B-frumur', 'Plasmafrumur', 'Rauð blóðkorn', 'Taugafrumur'], x: 'Þær bera CD20 á yfirborðinu. Plasmafrumur gera það ekki.', b: 'Ja 710', r: ['ocrcd20'] },
    { q: 'Hvernig á B-fruma þátt í MS?', o: ['Hún sýnir T-frumum búta úr mýli', 'Hún étur mýlið sjálf', 'Hún stíflar æðar í heila', 'Hún býr til mýli'], x: 'Hún losar líka bólguboðefni.', r: ['ocrb'] },
    { q: 'Hvað þýðir að mótefni sé manngert?', o: ['Aðeins lykkjurnar sem grípa eru úr mús', 'Það er tekið úr blóði manna', 'Allur endinn er úr mús', 'Það er smíðað án próteina'], x: 'Þá þekkir ónæmiskerfið það síður sem framandi.', b: 'RD 71' },
    { q: 'Hvers vegna dugar að gefa lyfið tvisvar á ári?', o: ['B-frumur eru lengi að koma aftur', 'Lyfið brotnar aldrei niður', 'MS-köst koma aðeins tvisvar á ári', 'Lyfið safnast í fitu'], x: 'Lyfið helmingast á 26 dögum en áhrifin endast miklu lengur.', r: ['ocrkin', 'ocrrev'] },
  ],
}
