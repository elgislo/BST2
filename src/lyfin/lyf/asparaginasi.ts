import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#b0e0ff'

export const asparaginasi: Lyfjagogn = {
  id: 'asparaginasi', n: 'Asparagínasi', efni: 'Asparagínasi', flokkur: 'krabbi', lina: 'Bráðahvítblæði í eitilfrumum', litur: LYF,
  systur: [['Pegaspargasi'], 'GG 1720'],
  ferd: [
    { id: 'handleggur', n: 'Vöðvi eða æð', h: 'Sprauta', x: 'Lyfið er ensím, oft úr bakteríunni E. coli. Það er stórt prótín og er gefið í vöðva eða æð.', b: 'GG 1720', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það helst í blóðvökvanum og vinnur þar.'), b: '367; GG 1720' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.6], hl: -90, lif: ['hjarta'], m: 'Asparagín hverfur úr blóðinu', an: { h: 'Amínósýran asparagín', x: 'Flestar frumur smíða sjálfar amínósýruna asparagín. Hvítblæðisfrumur í eitilfrumuhvítblæði geta það illa og taka hana úr blóðinu.', b: 'GG 1720' }, med: { h: 'Ensímið brýtur hana niður', x: 'Lyfið klýfur asparagín í blóðinu. Hvítblæðisfrumurnar fá ekki það sem þær þurfa til að búa til prótín og deyja. Heilbrigðar frumur smíða sitt eigið.', b: 'GG 1720' } },
    { id: 'mergur', n: 'Beinmergur', p: [0.85, -2.6, 0.5], hl: -90, lif: ['beinmergur'], m: 'Hluti af meðferð við hvítblæði', an: { h: 'Bráðahvítblæði í eitilfrumum', x: 'Í þessu hvítblæði fylla óþroskaðar eitilfrumur beinmerginn.', b: 'GG 1720' }, med: { h: 'Með öðrum lyfjum', x: 'Lyfið er gefið með metótrexati, doxórúbisíni, vínkristíni og prednisóni.', b: 'GG 1720' } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Ofnæmi', p: [2.1, 0.2, 0.5], kort: 'hud', alv: true, tala: '5 til 20 af 100', h: 'Líkaminn ræðst á framandi prótín', x: 'Ónæmiskerfið myndar mótefni gegn ensíminu. Það getur valdið ofsakláða eða bráðaofnæmi. Mótefnin geta líka gert lyfið óvirkt án einkenna. Pegaspargasi vekur síður mótefni.', b: 'GG 1720' },
    { id: 'bris', n: 'Bris', p: [0.2, 2.2, 0.8], alv: true, tala: 'Kemur fyrir', h: 'Brisbólga og hár blóðsykur', x: 'Lyfið dregur líka úr prótínsmíði í heilbrigðum vef. Of lítið insúlín myndast og blóðsykur hækkar. Mikil blóðfita getur valdið brisbólgu.', b: 'GG 1720' },
    { id: 'lifur', n: 'Storkuþættir', p: [-0.6, 2.7, 0.75], alv: true, tala: 'Kemur fyrir', h: 'Blóðtappi eða blæðing', x: 'Lifrin myndar minna af storkuþáttum. Það getur valdið blóðtöppum, til dæmis í bláæðum heilans, eða sjaldnar blæðingum.', b: 'GG 1720' },
  ],
  spurn: [
    { q: 'Hvers vegna drepur asparagínasi hvítblæðisfrumur en ekki flestar heilbrigðar frumur?', o: ['Hvítblæðisfrumurnar geta illa smíðað asparagín', 'Hann fer aðeins inn í krabbameinsfrumur', 'Hann skemmir DNA', 'Heilbrigðar frumur nota ekki asparagín'], x: 'Heilbrigðar frumur smíða sitt eigið.', b: 'GG 1720' },
    { q: 'Hvers vegna veldur asparagínasi oft ofnæmi?', o: ['Hann er framandi prótín úr bakteríu', 'Hann losar histamín', 'Hann skemmir húðina', 'Hann inniheldur penisillín'], x: 'Ónæmiskerfið myndar mótefni.', b: 'GG 1720' },
  ],
}
