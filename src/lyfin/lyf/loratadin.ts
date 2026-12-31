import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const loratadin: Lyfjagogn = {
  id: 'loratadin', n: 'Lóratadín', efni: 'Lóratadín', serheiti: ['Claritin'], flokkur: 'ondun', lina: 'Frjókornaofnæmi', litur: '#d4f06a', form: { forlyf: 'Lóratadín', virkt: 'Deslóratadín', ovirkt: 'Niðurbrotsefni' },
  systur: [['Deslóratadín'], 'RD 358'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Hratt inn í blóðið', x: 'Lyfið frásogast hratt úr smáþörmunum. Portæðin ber það svo beint til lifrarinnar.', b: '396', r: ['lordisp'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin býr til deslóratadín', x: 'Ensímin CYP3A4 og CYP2D6 klippa bút af lóratadíni. Þá verður deslóratadín til og það binst viðtakanum miklu fastar. Lóratadínið er að mestu horfið á 6 tímum.', b: '396', r: ['lorcyp', 'desbind', 'lordisp'], vegur: 'lifur', fra: 'forlyf', til: 'virkt', hlut: 0.85, lif: ['lifur'] },
    hjarta(' Þannig nær það líka til nefs, augna og húðar.'),
    { id: 'heili', n: 'Heili', h: 'Lítið kemst inn í heilann', x: 'Í heilaskönnun á átta körlum sat lyfið aðeins á um 14% af histamínviðtökum heilans. Þeir urðu ekki syfjaðri en á lyfleysu.', b: '245', r: ['lorpet'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Hálft í þvagi, hálft í hægðum', x: 'Um 41% af skammtinum skila sér í þvagi og 43% í hægðum, nær allt sem niðurbrotsefni. Í rannsókn á börnum helmingaðist deslóratadín í blóði á um 14 tímum.', r: ['lordisp', 'lorbarn'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið læsir viðtakanum', x: 'Deslóratadín stingur sér djúpt í H1-viðtakann og heldur honum í slökktri stöðu. Það losnar mjög hægt. Eftir 6 tíma í tilraunaglasi sat enn um 63% af því á sínum stað.', r: ['h1bygg', 'desbind'], an: ['Histamín kveikir á H1-viðtakanum', 'H1-viðtakar eru meðal annars á frumum í æðaveggjum. Þegar histamín sest á þá fara boð inn í frumuna um að losa takið á nágrönnunum.', '412', ['h1gq', 'histleki']], lykill: [['#ff7a4d', 'Histamín'], ['#ffd24a', 'Deslóratadín']], smatt: 'Raunveruleg bygging H1-viðtaka úr mönnum með deslóratadíni, skorin í tvennt.' },
    { t: 'Nefslímhúðin', g: 'vefur', sena: 'Ofnaemi', horn: { fra: [1.4, 1.4, 14.5], a: [0.4, 0.35, 0] }, ked: 'ofnaemi', h: 'Histamínið losnar en fær ekki svar', x: 'Lyfið stöðvar ekki ofnæmið sjálft. Mastfruman losar histamín eins og áður en viðtakarnir eru uppteknir. Æðin helst þéttari og taugin sendir færri boð.', r: ['histleki', 'h1bygg'], an: ['Ofnæmiskast í nefinu', 'Efni úr frjókornum tengjast IgE-mótefnum á mastfrumunni og hún losar histamín. Háræðar víkka og leka. Slímhúðin bólgnar og nefið klæjar.', '412, 425', ['nefnaem']], lykill: [['#ff7a4d', 'Histamín'], ['#ffe9a8', 'Vökvi úr blóði'], ['#7fd0ff', 'IgE-mótefni'], ['#d4f06a', 'Lyfið']], smatt: 'Stærðir eru einfaldaðar. Mastfruman og æðin eru miklu stærri en viðtakarnir.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { ofnaemi: [['Efni úr frjókornum tengjast IgE á mastfrumunni.', 'Mastfruman losar histamín.', 'Histamín sest á H1-viðtaka á æðum og taugum.', 'Bil opnast í æðinni, vökvi lekur út og nefið klæjar.'], ['Lyfið kemur með blóðinu og sest í H1-viðtakana.', 'Mastfruman losar histamín eins og áður.', 'Histamínið kemst ekki að.', 'Minna lekur úr æðinni og taugin sendir færri boð.']] },
  mark: { skra: 'loratadin', teg: 'blokki', skali: 0.95, y: 0.6, himna: 1.5, litir: ['#6fb3b0', '#275458', '#c2e4e2'], n: ['H1-viðtaki', [1.2, 0.2, 0.4], 60], inn: ['#ff7a4d', 'Histamín'], ut: ['#ffe27a', 'Kalsíumboð'], lyf: ['Deslóratadín', -120], uti: 'Utan frumu', inni: 'Inni í æðaþelsfrumu' },
  ahrif: [
    { id: 'nef', n: 'Nef', p: [0, 6.45, 0.95], hl: 70, sv: 'blettur', d: 6, m: 'Minna nefrennsli og hnerri', an: { h: 'Slímhúðin bólgnar', x: 'Histamín gerir æðarnar lekar. Það ertir líka taugaenda í slímhúðinni og erting þar kallar fram hnerra.', b: '412, 441', r: ['nefnaem'] }, med: { h: 'Einkennin minnka en hverfa ekki', x: 'Í rannsókn á 317 manns minnkuðu ofnæmiseinkenni um 46% á lóratadíni og 35% á lyfleysu. Mest munaði um nefrennsli, hnerra og augnkláða.', r: ['lor89'] } },
    { id: 'augu', n: 'Augu', p: [0.27, 6.78, 0.85], hl: 100, sv: 'blettur', d: 6, m: 'Minni kláði í augum', med: { h: 'Sama histamín, annar staður', x: 'Frjókorn lenda líka á augunum. Lyfið berst þangað með blóðinu og sviði og kláði minnka.', r: ['lor89'] } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.3, 0.6], hl: -90, lif: ['heili'], m: 'Vakan helst að mestu', an: { h: 'Histamín er líka boðefni í heila', x: 'Þar á það þátt í að halda okkur vakandi. Eldri ofnæmislyf komast yfir blóð-heila-þröskuldinn og valda því syfju.', b: '245', r: ['lorrev', 'lorpet'] }, med: { h: 'Fáir finna fyrir syfju', x: 'Lóratadín kemst illa inn í heilann. Í prófum á viðbragði og athygli var það svipað og lyfleysa en eldra lyfið prómetasín hægði á fólki.', r: ['lorpet', 'lorprof'] } },
    { id: 'hud', n: 'Húð', p: [-0.75, 4.35, 0.75], hl: -90, sv: 'blettur', d: 8, m: 'Minni ofsakláði', an: { h: 'Ofsakláði er histamín í húð', x: 'Háræðar í húðinni leka og upp koma rauðir, bólgnir flekkir sem klæjar í.', b: '412' }, med: { h: 'Flekkirnir minnka', x: 'Í rannsókn á 137 manns með langvinnan ofsakláða bætti deslóratadín lífsgæði meira en lyfleysa.', r: ['desurt'] } },
  ],
  auka: [
    { id: 'syfja', n: 'Syfja', p: HOFUD, ley: 8, lyf: 10, hopur: '317 manns með frjókornaofnæmi í 14 daga. Þriðjungur fékk lóratadín.', rh: ['lor89'], h: 'Nær sama tala á lyfleysu', x: 'Munurinn á hópunum var ekki marktækur. Lyfið kemst illa inn í heilann og nær aðeins til fárra histamínviðtaka þar.', b: '245', r: ['lorpet', 'lorsedbmj'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 31, lyf: 36, af: 1000, hopur: 'Börn á aldrinum 6 til 11 ára með frjókornaofnæmi, í 14 daga.', rh: ['lorborn'], h: 'Líka algengur án lyfs', x: 'Munurinn er 5 börn af hverjum 1.000. Höfuðverkur er algengur hvort sem fólk tekur lyf eða ekki.' },
    { id: 'hals', n: 'Hálsbólga', p: [0.05, 5.5, 0.55], ley: 35, lyf: 27, af: 1000, hopur: 'Börn á aldrinum 6 til 11 ára með frjókornaofnæmi, í 14 daga.', rh: ['lorborn'], h: 'Algengari á lyfleysu', x: 'Hér voru tölurnar hærri á lyfleysu. Í rannsóknum er allt skráð sem kemur upp á meðan, líka venjulegt kvef. Þess vegna þarf samanburðarhóp.', r: ['lorborn'] },
    { id: 'sol', n: 'Viðkvæmari fyrir sól', p: [-0.75, 4.35, 0.75], tala: 'Tíðni ekki þekkt', h: 'Bókin nefnir sum ofnæmislyf', x: 'Sum lyf gera húðina næmari fyrir útfjólubláu ljósi og hún brennur þá fyrr. Bókin telur sum andhistamín þar með en tilgreinir ekki hver.', b: '106' },
    { id: 'lifur', n: 'Lifrarskaði', p: [-0.6, 2.5, 0.8], alv: true, tala: 'Einstök tilfelli', h: 'Örsjaldan lýst', x: 'Til er grein frá 1996 um alvarlegan lifrarskaða hjá fólki á lóratadíni. Slík tilfelli segja ekki hversu algengt þetta er.', r: ['lorlifur'] },
  ],
  spurn: [
    { q: 'Hvað gerir lóratadín við ofnæmi?', o: ['Hindrar að histamín komist að H1-viðtökum', 'Stöðvar losun histamíns úr mastfrumum', 'Eyðir IgE-mótefnum', 'Drepur mastfrumur'], x: 'Histamínið losnar áfram en viðtakarnir eru uppteknir.', b: '412', r: ['h1bygg'] },
    { q: 'Hvað gerir histamín við litlar æðar í slímhúðinni?', o: ['Víkkar þær og gerir þær lekar', 'Þrengir þær og lokar þeim', 'Lætur þær framleiða mótefni', 'Hefur engin áhrif á þær'], x: 'Vökvi og prótein komast þá úr blóðinu út í vefinn og hann bólgnar.', b: '412', r: ['histleki'] },
    { q: 'Af hverju valda eldri ofnæmislyf frekar syfju en lóratadín?', o: ['Þau komast auðveldar inn í heilann', 'Þau eru tekin á kvöldin', 'Þau lækka blóðsykur', 'Þau losa meira histamín'], x: 'Í heilanum á histamín þátt í að halda okkur vakandi. Lóratadín kemst illa yfir blóð-heila-þröskuldinn.', b: '245', r: ['lorrev', 'lorpet'] },
  ],
}
