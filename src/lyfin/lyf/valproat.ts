import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

export const valproat: Lyfjagogn = {
  id: 'valproat', n: 'Valpróat', efni: 'Valpróat', serheiti: ['Depakote', 'Depakine', 'Epilim', 'Orfiril'], flokkur: 'heili', lina: 'Flogaveiki og geðhvörf', litur: '#c99aff',
  ferd: [
    { ...munnur('Tafla eða mixtúra', 'Valpróat er einföld fitusýra með greinóttri keðju. Það uppgötvaðist fyrir tilviljun árið 1963 að það stöðvaði krampa.'), b: 'RD 587; 462' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast hratt og að fullu', x: 'Mest er af lyfinu í blóðinu eftir 1 til 4 tíma. Með mat eða í sýruþolinni töflu getur það tekið lengri tíma.', b: 'GG 597', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Um 90% hanga á albúmíni, en hlutfallið lækkar þegar styrkurinn hækkar.'),
    { id: 'heili', n: 'Heili', h: 'Ferja flytur það inn', x: 'Prótein í æðaveggjum heilans flytja lyfið bæði inn og út.', b: 'GG 597; RD 483', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin brýtur nær allt niður', x: 'Um 95% fara um lifrina. Þar er sykursýra fest á lyfið eða það brennt eins og fitusýra. Magnið helmingast á um 15 tímum.', b: 'GG 597', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Fer út með þvagi', x: 'Innan við 5% fara óbreytt út með þvagi.', b: 'GG 597', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Flogið', g: 'vefur', sena: 'Stormur', horn: { fra: [1.2, 0.8, 14.5], a: [0.45, -0.1, 0] }, ked: 'flog', h: 'Lyfið róar netið á þrjá vegu', x: 'Valpróat hægir á natríumgöngum sem eru í stöðugri notkun, dregur úr T-gerð kalsíumganga og eykur GABA í heilanum. Ekki er vitað hver af þessum leiðum skiptir mestu.', b: 'GG 587–589, 597; RD 584, 588', an: ['Stormur í heilanum', 'Í flogi skjóta milljónir taugafruma í takt. Hrinan getur byrjað á einum stað og breiðst út til beggja heilahvela.', '236; GG 587'], smatt: 'Einfölduð mynd af neti taugafruma, sú sama og hjá lamótrigíni.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { flog: [['Nokkrar taugafrumur skjóta hratt.', 'Boðin flæða til næstu fruma.', 'Þær fara að skjóta í takt.', 'Flogið breiðist út.'], ['Natríumgöngin ná sér hægar eftir hvert boð.', 'T-göngin sem kveikja störuflog dofna.', 'Meira GABA róar nágrannana.', 'Hrinan deyr út.']] },
  ahrif: [
    { id: 'flog', n: 'Flog', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Virkar á flestar gerðir floga', an: { h: 'Margar gerðir floga', x: 'Sum flog ná yfir allan heilann, önnur byrja á einum stað. Störuflog eru stutt meðvitundarleysi, oft hjá börnum.', b: 'GG 584' }, med: { h: 'Betra en levetírasetam við útbreiddum flogum', x: 'Hjá 520 manns með nýgreinda flogaveiki sem nær yfir allan heilann var valpróat betra en levetírasetam að halda fólki flogalausu í heilt ár.', b: 'GG 598', r: ['valsanad'] } },
    { id: 'skap', n: 'Geðhvörf', p: HOFUD, hl: -90, lif: ['heili'], m: 'Notað við oflæti', an: { h: 'Sveiflur í skapi', x: 'Í geðhvörfum skiptast á tímabil oflætis og þunglyndis.', b: 'RD 588' }, med: { h: 'Eins og karbamazepín', x: 'Valpróat er líka notað við geðhvörfum, eins og sum önnur flogalyf.', b: 'RD 588' } },
    { id: 'onnur', n: 'Önnur lyf', p: [-0.55, 2.7, 0.8], hl: -90, lif: ['lifur'], m: 'Hægir á niðurbroti annarra lyfja', med: { h: 'Lamótrigín og fenýtóín safnast fyrir', x: 'Valpróat hindrar ensímin sem festa sykursýru á lamótrigín og brjóta niður fenýtóín. Það ýtir fenýtóíni líka af albúmíni.', b: 'GG 597, 600' } },
  ],
  auka: [
    { id: 'fostur', n: 'Fósturgallar', p: KVID, alv: true, tala: '10 af 100 meðgöngum', hopur: '1.381 meðganga þar sem móðirin tók valpróat. Með lamótrigíni voru það 3 af 100 og með levetírasetami 3 af 100, sem er nálægt því sem er án lyfja.', rh: ['valeurap'], h: 'Klofinn hryggur og aðrir gallar', x: 'Hættan eykst með skammtinum. Valpróat veldur fósturgöllum oftar en önnur flogalyf.', b: 'GG 597, 606; RD 588', r: ['valeurap'] },
    { id: 'greind', n: 'Lægri greind barna', p: HOFUD, alv: true, tala: 'Um 10 stigum lægri', hopur: '224 börn mæðra með flogaveiki, prófuð 6 ára. Meðalgreindarvísitala var 97 eftir valpróat en 108 eftir lamótrigín.', rh: ['valiq'], h: 'Fóstrið fær lyfið', x: 'Því stærri skammtur, því lægri greind. Mest bitnaði það á máli og minni.', r: ['valiq'] },
    { id: 'magi', n: 'Ógleði og lystarleysi', p: KVID, tala: 'Um 16 af 100', h: 'Gengur yfirleitt yfir', x: 'Þetta er algengasta aukaverkunin og stendur oftast stutt.', b: 'GG 597' },
    { id: 'lifur', n: 'Lifrargildi hækka', p: [-0.6, 2.6, 0.6], tala: 'Allt að 40 af 100', h: 'Oftast án einkenna', x: 'Sjaldan verður lifrarbilun sem getur verið banvæn. Hættan er mest hjá börnum yngri en tveggja ára á mörgum flogalyfjum.', b: 'GG 597' },
    { id: 'skjalfti', n: 'Skjálfti og þreyta', p: [0.85, 1.3, 0.4], tala: 'Stundum', h: 'Lagast oft með minni skammti', x: 'Syfja, óstöðugleiki og skjálfti í höndum.', b: 'GG 597' },
    { id: 'har', n: 'Hárið þynnist', p: [0.1, 7.6, 0.4], tala: 'Um 10 af 100', h: 'Hárið þynnist og krullast', x: 'Matarlystin getur líka aukist og sumir þyngjast á lyfinu til lengri tíma.', b: 'GG 597; RD 588' },
    { id: 'bris', n: 'Brisbólga', p: [0.25, 2.45, 0.5], alv: true, tala: 'Sjaldgæft', h: 'Mikill kviðverkur', x: 'Bráð brisbólga og of mikið ammoníak í blóði tengjast lyfinu.', b: 'GG 597' },
  ],
  spurn: [
    { q: 'Hvers vegna er valpróat varasamt á meðgöngu?', o: ['Það veldur oftar fósturgöllum og lægri greind barna en önnur flogalyf', 'Það virkar ekki hjá konum', 'Það stöðvar egglos', 'Það er of dýrt'], x: 'Um 10 af 100 meðgöngum á lyfinu enduðu með meiri háttar galla.', r: ['valeurap', 'valiq'] },
    { q: 'Hvernig losnar líkaminn við valpróat?', o: ['Lifrin brýtur nær allt niður', 'Nýrun skila því óbreyttu', 'Það fer út með andardrætti', 'Magasýra brýtur það'], x: 'Um 95% fara um lifrina.', b: 'GG 597' },
    { q: 'Hvaða lyf safnast fyrir ef það er tekið með valpróati?', o: ['Lamótrigín', 'Parasetamól', 'Insúlín', 'Amoxicillín'], x: 'Valpróat hindrar ensímið sem festir sykursýru á lamótrigín.', b: 'GG 597, 600' },
  ],
}
