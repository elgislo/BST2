import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#a8e0ff'

export const asetazolamid: Lyfjagogn = {
  id: 'asetazolamid', n: 'Asetazólamíð', efni: 'Asetazólamíð', flokkur: 'hud', lina: 'Gláka og háfjallaveiki', litur: LYF,
  systur: [['Dorzólamíð', 'Brinzólamíð'], 'GG 680'],
  ferd: [
    { ...munnur('Töflur', 'Lyfið er tekið inn.'), b: '462; GG 679' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Lyfið frásogast úr þörmunum.', b: 'GG 679', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það safnast þar sem mikið er af ensíminu kolsýruanhýdrasa, til dæmis í nýrum, augum og rauðkornum.'), b: '367; GG 679' },
    { id: 'nyru', n: 'Nýru', h: 'Nærpíplan', x: 'Lyfið verkar einkum í nærpíplunni, fremst í nýrunginum.', b: 'GG 677', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'augu', n: 'Augu', p: [0.33, 6.75, 0.65], hl: 90, lif: [], m: 'Augnþrýstingur lækkar', an: { h: 'Augnvökvi myndast', x: 'Í brárklökkum augans myndar kolsýruanhýdrasi bíkarbónat. Vatn fylgir og augnvökvinn verður til. Ef hann rennur illa burt hækkar þrýstingurinn og sjóntaugin skaðast.', b: 'GG 679' }, med: { h: 'Minni augnvökvi', x: 'Þegar ensímið stöðvast myndast minni augnvökvi og þrýstingurinn lækkar. Dorzólamíð og brinzólamíð gera það sama sem augndropar.', b: 'GG 679, 680' } },
    { id: 'nyru', n: 'Nýru', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], m: 'Bíkarbónat fer út', an: { h: 'Nærpíplan endurheimtir bíkarbónat', x: 'Kolsýruanhýdrasi hjálpar nærpíplunni að taka natríum og bíkarbónat aftur upp í blóðið.', b: 'GG 678, 679' }, med: { h: 'Basískt þvag, súrt blóð', x: 'Bíkarbónat og natríum fara út með þvaginu. Þvagið verður basískt og blóðið súrara. Áhrifin dvína með tímanum, því minna bíkarbónat berst þá í píplurnar.', b: 'GG 679, 680' } },
    { id: 'fjall', n: 'Öndun', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Ver gegn háfjallaveiki', an: { h: 'Háfjallaveiki', x: 'Hátt uppi er lítið súrefni í loftinu.', b: 'GG 681' }, med: { h: 'Gefið fyrirbyggjandi', x: 'Lyfið dregur úr einkennum háfjallaveiki og gerir mest gagn ef það er tekið áður. Líklega skiptir súra blóðið máli, en það er ekki fullljóst. Í 16 rannsóknum á 2.301 manni helmingaði lyfið hættuna á háfjallaveiki. Náladofi var um fimm sinnum algengari en með lyfleysu.', b: 'GG 681', r: ['fjallcoch'] } },
  ],
  auka: [
    { id: 'dofi', n: 'Náladofi og syfja', p: HOFUD, tala: 'Algengt við stóra skammta', h: 'Ensímið er líka í heilanum', x: 'Margir finna fyrir náladofa og syfju.', b: 'GG 679, 680' },
    { id: 'steinar', n: 'Nýrnasteinar', p: [0.55, 2.35, 0.1], alv: true, tala: 'Kemur fyrir', h: 'Kalsíumfosfat fellur út', x: 'Í basísku þvagi getur kalsíumfosfat fallið út og myndað steina.', b: 'GG 680' },
    { id: 'sulfa', n: 'Súlfaofnæmi', p: [2.1, 0.2, 0.5], kort: 'hud', alv: true, tala: 'Sjaldgæft', h: 'Súlfónamíð', x: 'Lyfið er af sama stofni og súlfalyf. Það getur valdið ofnæmi, húðviðbrögðum og mergbælingu.', b: 'GG 680' },
  ],
  spurn: [
    { q: 'Hvaða ensím hemur asetazólamíð?', o: ['Kolsýruanhýdrasa', 'Na-K-ATPasa', 'ACE', 'Xanþínoxíðasa'], x: 'Ensímið myndar bíkarbónat.', b: 'GG 679' },
    { q: 'Hvers vegna lækkar augnþrýstingur?', o: ['Minni augnvökvi myndast', 'Augnvökvinn rennur hraðar burt', 'Augasteinninn minnkar', 'Æðar augans víkka'], x: 'Ensímið þarf til að mynda augnvökva.', b: 'GG 679' },
  ],
}
