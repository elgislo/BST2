import { hjarta, munnur, SMA } from '../gogn'
import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const omeprazol: Lyfjagogn = {
  id: 'omeprazol', n: 'Ómeprazól', efni: 'Ómeprazól', serheiti: ['Losec', 'Prilosec'], flokkur: 'melting', lina: 'Magasár og bakflæði', litur: '#c48aff',
  systur: [['Esómeprazól', 'Pantóprazól', 'Lansóprazól', 'Rabeprazól'], 'RD 398, 399'],
  ferd: [
    munnur('Hylkið er gleypt', 'Magasýra eyðileggur ómeprazól. Þess vegna er hjúpur um kornin svo þau leysist ekki upp í maganum.', ['adamiak']),
    { id: 'tharmar', n: 'Þarmar', h: 'Hjúpurinn leysist upp', x: 'Í þörmunum er sýran minni. Þar opnast hjúpurinn og lyfið frásogast út í blóðið. Það er enn óvirkt.', b: '467, 471', r: ['adamiak', 'shin08'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    { ...hjarta(), fra: 'forlyf', til: 'forlyf' },
    { id: 'magi', n: 'Magi', h: 'Aftur í magann, nú bakdyramegin', x: 'Lyfið kemur með blóðinu að sýrufrumum magans. Það safnast fyrir þar sem sýran er mest og verður fyrst virkt þar.', r: ['shin08', 'sachs06'], vegur: 'magaaed', fra: 'forlyf', til: 'virkt', hlut: 0.9, lif: ['magi'] },
    { id: 'lifur', n: 'Lifur', h: 'Fljótt úr blóðinu, lengi að verkum', x: 'Ensímið CYP2C19 í lifur brýtur mest af lyfinu niður. Lyfið helmingast í blóði á um 90 mínútum. Áhrifin endast miklu lengur því lyfið er fast við dælurnar.', r: ['ward13', 'shin08'], vegur: 'lifurslag', fra: 'forlyf', til: 'ovirkt', hlut: 0.9, lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Dælan', g: 'mark', h: 'Lyfið festist við dæluna', x: 'Sýran breytir lyfinu í virkt efni. Það binst dælunni með sterku efnatengi og hún stöðvast. Þá kemst engin sýra út um hana.', r: ['shin08', 'sachs06'], an: ['Prótónudælan býr til magasýru', 'Dælan flytur vetnisjónir út í magaholið og tekur kalíum inn í staðinn. Hún notar orku úr ATP.', undefined, ['abe18', 'shin08']], lykill: [['#e6ff4a', 'Vetnisjónir'], ['#b98cff', 'Kalíum']], smatt: 'Raunveruleg bygging prótónudælu úr svíni, skorin í tvennt. Lega lyfsins er áætluð út frá skyldu lyfi í sömu dælu.' },
    { t: 'Sýrufruman', g: 'vefur', sena: 'Syra', horn: { fra: [1.4, 1.1, 14.5], a: [0.45, -0.3, 0] }, ked: 'syra', h: 'Minni sýra í maganum', x: 'Fruman framleiðir stöðugt nýjar dælur og ekki eru allar í gangi í einu. Full áhrif nást því á 2 til 3 dögum og um 70% dælanna stöðvast.', r: ['shin08'], an: ['Saltsýrufruman', 'Þessar frumur sitja í kirtlum í magaveggnum. Sýran drepur örverur í mat og virkjar pepsín.', '464, 465'], smatt: 'Fjöldi dæla og jóna á myndinni er einfaldaður.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { syra: [['Dælurnar flytja vetnisjónir út úr frumunni.', 'Saltsýra myndast í rásinni.', 'Sýran rennur út í magann.'], ['Lyfið kemur úr blóðinu og fer út í súru rásina.', 'Sýran virkjar lyfið.', 'Það festist við dælurnar og þær stöðvast.', 'Minni sýra verður til.']] },
  mark: { skra: 'omeprazol', teg: 'daela', skali: 0.7, y: 0.4, himna: 2.2, litir: ['#e0a94a', '#8a5a1e', '#ffdf9a'], n: ['Prótónudæla', [1.3, -4.3, 0.9], 70], inn: ['#e6ff4a', 'Vetnisjónir'], ut: ['#b98cff', 'Kalíum'], lyf: ['Ómeprazól', 100], uti: 'Súra rásin', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'magi', n: 'Magi', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Minni sýra', an: { h: 'Sýran getur brennt magann', x: 'Þegar sýran nær í gegnum slímið myndast sár í magaveggnum eða skeifugörninni.', b: '482' }, med: { h: 'Sár fá frið til að gróa', x: 'Minni sýra myndast og sár í maga og skeifugörn gróa vel.', b: '482', r: ['shin08'] } },
    { id: 'velinda', n: 'Vélinda', p: [0.1, 4.2, 0.1], hl: -100, lif: ['velinda'], m: 'Minni brjóstsviði', an: { h: 'Brjóstsviði', x: 'Ef hringvöðvinn neðst í vélinda lokast illa fer magasýra upp í vélindað og brennir það.', b: '462' }, med: { h: 'Það sem kemur upp er ekki eins súrt', x: 'Lyfið lokar ekki hringvöðvanum. Það minnkar sýruna, svo bólga í vélinda getur gróið.', b: '462', r: ['shin08'] } },
    { id: 'tharmar', n: 'Þarmar', p: [0.6, 1.1, 0.9], hl: 100, lif: SMA, m: 'Aðeins meiri hætta á sýkingu', an: { h: 'Sýran er vörn', x: 'Saltsýran í maganum drepur margar örverur sem berast með mat.', b: '464' }, med: { h: 'Fleiri örverur komast í gegn', x: 'Sýkingar í meltingarvegi eru líklegri þegar sýran er lítil. Margar aðrar aukaverkanir hafa verið nefndar við langtímanotkun en tengslin eru veik.', r: ['haastrup'] } },
    { id: 'b12', n: 'B12-vítamín', p: [-0.35, 0.35, 0.8], hl: -90, lif: ['dausgorn'], m: 'Stundum minna B12', an: { h: 'B12 þarf hjálp frá maganum', x: 'Sýrufrumurnar mynda líka innri þátt. Án hans frásogast B12-vítamín illa.', b: '465' }, med: { h: 'Lítil hætta á B12-skorti', x: 'Við langa notkun getur hætta á vægum B12-skorti aukist lítillega.', r: ['singh18'] } },
    { id: 'haett', n: 'Eftir að hætt er', p: [0.35, 2.15, 0.6], hl: -90, lif: ['magi'], m: 'Sýran getur aukist', an: { h: 'Gastrín örvar sýruna', x: 'Hormónið gastrín hvetur magann til að mynda sýru.', r: ['haastrup'] }, med: { h: 'Sýran getur orðið meiri um tíma', x: 'Þegar sýran er lítil svarar líkaminn með meira gastríni. Ef lyfinu er hætt eftir langa notkun getur sýran því farið yfir það sem var áður.', r: ['haastrup'] } },
  ],
  auka: [
    { id: 'syking', n: 'Þarmasýking', p: KVID, ley: 10, lyf: 14, af: 1000, hopur: '17.598 manns í 3 ár. Lyfið var pantóprazól, sem er náskylt ómeprazóli.', rh: ['moayyedi'], h: 'Minni sýra, veikari vörn', x: 'Saltsýran drepur margar örverur sem berast með mat. Með minni sýru komast fleiri áfram niður í þarma.', b: '464', r: ['moayyedi'] },
    { id: 'ogledi', n: 'Ógleði og höfuðverkur', kort: 'magi', h: 'Oftast vægt og stutt', x: 'Ógleði, höfuðverkur, svimi og niðurgangur hafa komið fyrir. Þetta byggir á gögnum um meira en 19.000 manns, en þar er engin tala um hvert einkenni.', r: ['solvell'], yfir: 'Já, einkennin voru oftast tímabundin.', ry: ['solvell'] },
    { id: 'haett', n: 'Þegar hætt er', kort: 'haett' }, { id: 'b12', n: 'B12-vítamín', kort: 'b12', alv: true },
  ],
  spurn: [
    { q: 'Hvað stöðvar ómeprazól?', o: ['Prótónudælur í sýrufrumum magans', 'Pepsín í magasafa', 'Hringvöðvann neðst í vélinda', 'Kalsíumgöng í sléttum vöðva'], x: 'Dælurnar flytja vetnisjónir út í magann.', r: ['shin08'] },
    { q: 'Af hverju er hjúpur um kornin í hylkinu?', o: ['Magasýra myndi eyðileggja lyfið', 'Lyfið er bragðvont', 'Til að lyfið virki í munni', 'Til að lyfið frásogist í maganum'], x: 'Hjúpurinn leysist upp í þörmunum, þar sem sýran er minni.', r: ['adamiak'] },
    { q: 'Hvernig kemst ómeprazól að dælunum?', o: ['Með blóðinu', 'Beint úr maganum', 'Með galli', 'Með taugaboðum'], x: 'Það frásogast í þörmum og kemur svo með blóðinu aftur í magann.', r: ['shin08', 'adamiak'] },
  ],
}
