import type { Spurn } from '../svid/Prof'
import type { Leid } from './HimnaSena'

/** s er leiðin sem sést á myndinni þegar búið er að svara. */
export const SPURN: (Spurn & { s: Leid })[] = [
  { s: 'einfalt', q: 'Hvaða efni kemst beint í gegnum fitulagið án hjálpar?', o: ['Súrefni', 'Glúkósi', 'Natríumjónir', 'Amínósýrur'], x: 'Súrefni er lítið og leysist í fitu. Hin efnin sækja í vatn og þurfa prótein til að komast yfir.', b: 'Al 383, 387; Gu 46, 50' },
  { s: 'einfalt', q: 'Hvert leita óhlaðnar sameindir í óvirkum flutningi?', o: ['Þangað sem minna er af þeim', 'Þangað sem meira er af þeim', 'Alltaf inn í frumuna', 'Alltaf út úr frumunni'], x: 'Efnið fer undan styrkfallandanum og það kostar frumuna enga orku.', b: 'Al 387' },
  { s: 'gong', q: 'Af hverju komast jónir ekki í gegnum fitulagið?', o: ['Þær eru hlaðnar og sækja í vatn', 'Þær eru stærri en prótein', 'Þær eru fituleysanlegar', 'Þær eru alltaf bundnar ATP'], x: 'Þess vegna þurfa þær göng, ferju eða dælu.', b: 'Al 386, 387; Gu 13' },
  { s: 'gong', q: 'Hvað gerist þegar K⁺-göng opnast í frumu í hvíld?', o: ['K⁺ lekur út úr frumunni', 'K⁺ streymir inn í frumuna', 'Na⁺ er dælt út', 'Ekkert, göngin þurfa ATP'], x: 'K⁺ er mun styrkara inni í frumunni en úti og leitar því út.', b: 'Al 392, 398' },
  { s: 'gong', q: 'Hvaðan kemur mest af neikvæðu spennunni í frumu í hvíld?', o: ['Af því að K⁺ lekur út um lekagöng', 'Af því að Na⁺ lekur inn', 'Af því að glúkósi fer inn', 'Af því að vatn fer út'], x: 'Dælan heldur við styrkmuninum sem knýr lekann. Hennar eigin beini þáttur er lítill.', b: 'Al 398, 399, 416' },
  { s: 'ferja', q: 'Hvernig kemst glúkósi inn í vöðvafrumu?', o: ['Með ferjupróteini, án þess að nota ATP', 'Beint í gegnum fituna', 'Um jónagöng', 'Með Na⁺-K⁺ dælunni'], x: 'Próteinið bindur hann, skiptir um lögun og sleppir honum hinum megin. Insúlín eykur flutninginn um GLUT4.', b: 'Gu 49, 50' },
  { s: 'osmosa', q: 'Hvað verður um rautt blóðkorn í undirseltinni lausn?', o: ['Vatn streymir inn og það þenst út', 'Vatn streymir út og það skreppur saman', 'Ekkert breytist', 'Salt streymir inn og það minnkar'], x: 'Vatnið leitar þangað sem meira er uppleyst. Kornið getur sprungið og það heitir blóðrof.', b: 'Gu 290, 292' },
  { s: 'daela', q: 'Hvað flytur Na⁺-K⁺ dælan í hverri umferð?', o: ['Þrjár Na⁺ út og tvær K⁺ inn', 'Tvær Na⁺ út og þrjár K⁺ inn', 'Þrjár Na⁺ inn og tvær K⁺ út', 'Eina af hvorri í hvora átt'], x: 'Báðar jónirnar fara á móti styrkfallandanum og það kostar eitt ATP.', b: 'Gu 53; Al 391' },
  { s: 'daela', q: 'Hvað gerist ef ATP klárast og dælan stöðvast?', o: ['Fruman bólgnar', 'Fruman skreppur saman', 'Fruman skiptir sér', 'Himnan þykknar'], x: 'Natríum safnast fyrir inni og vatnið eltir það.', b: 'Gu 54; Ro 12' },
  { s: 'inn', q: 'Hvernig kemst baktería inn í átfrumu?', o: ['Með agnaáti', 'Með flæði', 'Um jónagöng', 'Með ferjupróteini'], x: 'Himnan teygir sig utan um bakteríuna og lokar hana inni í blöðru sem rennur saman við leysikorn.', b: 'Al 515, 516' },
  { s: 'ut', q: 'Hvað verður um himnu seytibólunnar við útfrymun?', o: ['Hún verður hluti af frumuhimnunni', 'Hún leysist upp í blóðinu', 'Hún fer inn í kjarnann', 'Hún verður að ATP'], x: 'Innihaldið losnar út um leið og himnurnar renna saman.', b: 'Al 515' },
]
