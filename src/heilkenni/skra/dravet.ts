import type { Heilkenni } from '../gerd'

export const dravet: Heilkenni = {
  id: 'dravet', n: 'Dravet syndrome', lina: 'Bremsa heilans virkar ekki sem skyldi', litur: '#f0a040', leit: 'dravet flogaveiki flog scn1a nav1.1 severe myoclonic epilepsy of infancy smei kannabídíól stiripentol fenfluramine natríumgöng',
  skref: [
    {
      t: 'Bremsan', h: 'Hamlandi taugafrumur bregðast', x: 'Sumar taugafrumur örva aðrar en sumar halda aftur af þeim. Hér senda hamlandi frumurnar of fá boð.', b: 'GG 590', r: ['dra_mus'], vissa: 'liklegt', sena: 'Bremsan',
      lykill: [['#5aa0e0', 'Hamlandi fruma'], ['#f0a040', 'Fruma sem sendir boð']],
      kostir: [
        { n: 'Sterk bremsa', x: 'Hamlandi frumurnar losa GABA og boðin halda sig á litlu svæði.', b: 'GG 590' },
        { n: 'Veik bremsa', x: 'Fleiri frumur senda boð í einu og flog getur farið af stað.', b: 'GG 590' },
      ],
      smatt: 'Þetta sást fyrst í músum með sömu genabreytingu. Netið er skýringarmynd.',
    },
    {
      t: 'Göngin', h: 'Of fá natríumgöng', x: 'Genið SCN1A er uppskrift að natríumgöngum sem heita Nav1.1. Hamlandi frumurnar þurfa þau til að senda boð.', b: 'RD 60; GG 590', r: ['dra_nuna'], vissa: 'stadfest', sena: 'Gongin',
      lykill: [['#8a78d0', 'Nav1.1'], ['#f0c050', 'Natríum']],
      kostir: [
        { n: 'Tvö heil gen', x: 'Nóg af göngum. Natríum streymir inn og fruman sendir boð.', b: 'GG 590' },
        { n: 'Eitt breytt gen', x: 'Aðeins annað genið skilar göngum sem virka. Um 80 af hverjum 100 með heilkennið eru með breytingu í SCN1A.', b: 'GG 590', r: ['dra_nuna'] },
      ],
      smatt: 'Breytingin er oftast ný hjá barninu. Þá er hún ekki í foreldrunum.',
    },
    {
      t: 'Hitinn', h: 'Fyrsta flogið kemur oft með hita', x: 'Barnið þroskast eins og önnur börn þar til fyrsta flogið kemur, oftast á fyrsta árinu.', r: ['dra_polska', 'dra_nuna'], vissa: 'stadfest', sena: 'Hitinn',
      kostir: [
        { n: 'Venjulegur hiti', x: 'Flog geta líka komið án þess að neitt sérstakt sé að.', r: ['dra_polska'] },
        { n: 'Hækkaður hiti', x: 'Sótthiti eða heitt bað getur komið flogi af stað. Sum flog eru löng og þá þarf bráðahjálp.', r: ['dra_polska'] },
      ],
      smatt: 'Fyrsta flogið kemur stundum þegar barn fær hita eftir bólusetningu. Orsökin er samt genabreytingin.',
      hlekkir: [['#/sjukdomar/flogaveiki', 'Flogaveiki']],
    },
    {
      t: 'Einkennin', h: 'Meira en flog', x: 'Þroskinn hægist oft á öðru ári eða síðar. Smelltu á staðina.', r: ['dra_polska', 'dra_nuna'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Flog og svefn', med: { h: 'Heili', x: 'Flogin verða fjölbreyttari fyrstu árin. Vandi með svefn, nám og hegðun er algengur.', r: ['dra_polska'] } },
        { id: 'vodvar', n: 'Vöðvar', p: [-1.65, 3, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Kippir', med: { h: 'Vöðvar', x: 'Snöggir vöðvakippir eru ein gerð floganna.', r: ['dra_polska'] } },
        { id: 'faetur', n: 'Fætur', p: [0.75, -4.2, 0.35], hl: 90, sv: 'blettur', d: 7, m: 'Óstöðugur gangur', med: { h: 'Fætur', x: 'Jafnvægið er oft lélegt og gangurinn óstöðugur.', r: ['dra_polska'] } },
      ],
    },
    {
      t: 'Ævin', h: 'Einkennin breytast með aldri', x: 'Flogum fækkar oft á fullorðinsárum en þau hverfa sjaldan. Þá verður oft erfiðara að ganga og hreyfa sig.', r: ['dra_fullordin'], vissa: 'liklegt', sena: 'Aevin',
      lykill: [['#f0a040', 'Flog'], ['#5aa0e0', 'Erfið ganga']],
      kostir: [
        { n: 'Æskan', x: 'Flogin eru tíð og oft löng.', r: ['dra_polska'] },
        { n: 'Fullorðinsár', x: 'Löng flog verða sjaldgæfari. Stirðleiki og hægar hreyfingar geta bæst við.', r: ['dra_fullordin'] },
      ],
      smatt: 'Línurnar eru skýringarmynd en ekki mælingar. Hætta á skyndilegum dauða í flogaveiki, SUDEP, er meiri en við flestar aðrar gerðir flogaveiki.',
    },
    {
      t: 'Lyf sem geta spillt', h: 'Ekki öll flogalyf henta', x: 'Mörg flogalyf loka natríumgöngum. Hér eru göngin þegar of fá og slík lyf geta fjölgað flogum.', b: 'GG 590', r: ['dra_nuna', 'dra_polska'], vissa: 'stadfest', sena: 'Lokunin',
      lykill: [['#8a78d0', 'Nav1.1'], ['#d04a3c', 'Lyf sem lokar göngum']],
      kostir: [
        { n: 'Án lyfs', x: 'Göngin eru fá en þau sem eftir eru virka.', b: 'GG 590' },
        { n: 'Með lyfi', x: 'Karbamazepín og lamótrígín loka göngum. Þá veikist bremsan enn meira.', r: ['dra_polska', 'dra_nuna'] },
      ],
    },
    {
      t: 'Lyfin', h: 'Meira GABA, sterkari bremsa', x: 'Stiripentol eykur losun GABA og lengir áhrif þess. Það er gefið með öðrum flogalyfjum.', b: 'RD 590; GG 344', r: ['dra_lyf'], vissa: 'stadfest', sena: 'Lyfin',
      kostir: [
        { n: 'Án lyfs', x: 'Lítið GABA er í taugamótunum.', b: 'GG 590' },
        { n: 'Með lyfi', x: 'GABA er meira og virkar lengur. Erfiðara verður fyrir flog að breiðast út.', b: 'RD 590' },
      ],
      hlekkir: [['#/heilkenni/lennoxgastaut', 'Lennox-Gastaut']],
      smatt: 'Kannabídíól og fenfluramine fækka líka krampaflogum. Fenfluramine var áður megrunarlyf en var tekið af markaði vegna skaða á hjartalokum og háþrýstings í lungum.',
    },
    {
      t: 'Í rannsókn', h: 'Lyf sem fjölgar göngunum', x: 'Zorevunersen er í rannsókn. Það hjálpar heila SCN1A-geninu að skila meira af Nav1.1.', r: ['dra_zore'], vissa: 'ovist', sena: 'Genalyf',
      lykill: [['#8a78d0', 'Nav1.1'], ['#60c890', 'Zorevunersen']],
      kostir: [
        { n: 'Án lyfs', x: 'Heila genið nær ekki að bæta upp það breytta.', b: 'GG 590' },
        { n: 'Með lyfi', x: 'Flogum fækkaði hjá þátttakendum. Enginn samanburðarhópur var í þessum fyrstu rannsóknum.', r: ['dra_zore'] },
      ],
      smatt: 'Þátttakendur voru 81. Stærri rannsóknir þurfa að staðfesta áhrifin. Fjöldi ganga á myndinni er ekki mældur.',
    },
    {
      t: 'Fjöldinn', h: 'Um eitt af hverjum 16.000 börnum', x: 'Talan er frá Bandaríkjunum. Hver punktur er eitt barn.', r: ['dra_fjoldi'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Annars staðar er tíðnin um eitt af hverjum 16.000 til 46.000.',
    },
  ],
  breytt: [
    { n: 'Tíðnin', adur: 'Heilkennið var talið um helmingi sjaldgæfara.', nu: 'Í bandarískri rannsókn frá 2015 var það um tvöfalt algengara en áður var talið.', vissa: 'liklegt', r: ['dra_fjoldi'] },
    { n: 'Hamlandi frumurnar', adur: 'Veikar hamlandi frumur þóttu skýra flogin alla ævi.', nu: 'Í músum ná þessar frumur sér að miklu leyti með aldri. Flogin halda samt áfram, svo fleira hlýtur að koma til.', vissa: 'ovist', r: ['dra_mus'] },
  ],
  spurn: [
    { q: 'Hvaða taugafrumur bregðast helst?', o: ['Hamlandi frumur', 'Hreyfitaugar í fótum', 'Skynfrumur í auga', 'Lyktarfrumur'], x: 'Þær losa GABA og halda aftur af öðrum frumum.', b: 'GG 590' },
    { q: 'Fyrir hverju er SCN1A uppskrift?', o: ['Natríumgöngum', 'Insúlíni', 'Kollageni', 'Blóðrauða'], x: 'Göngin heita Nav1.1.', b: 'RD 60; GG 590' },
    { q: 'Hvað kemur fyrsta floginu oft af stað?', o: ['Hiti', 'Kuldi', 'Hávaði', 'Hungur'], x: 'Sótthiti og heitt bað geta komið flogi af stað.', r: ['dra_polska'] },
    { q: 'Hvers vegna getur karbamazepín fjölgað flogum?', o: ['Það lokar natríumgöngum', 'Það hækkar blóðsykur', 'Það eyðir GABA', 'Það stíflar æðar'], x: 'Göngin eru þegar of fá.', r: ['dra_polska', 'dra_nuna'] },
    { q: 'Hvað gerir stiripentol?', o: ['Eykur áhrif GABA', 'Lækkar hita', 'Breytir geninu', 'Lokar kalsíumgöngum'], x: 'Losunin eykst og áhrifin vara lengur.', b: 'RD 590' },
    { q: 'Hvaðan kemur genabreytingin oftast?', o: ['Hún er ný hjá barninu', 'Alltaf frá móður', 'Alltaf frá föður', 'Úr bóluefni'], x: 'Oftast finnst hún hjá hvorugu foreldri.', r: ['dra_fjoldi'] },
  ],
}
