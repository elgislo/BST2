import type { Lyfjagogn } from '../gerd'

export const koparlykkja: Lyfjagogn = {
  id: 'koparlykkja', n: 'Koparlykkja', efni: 'Plast-T vafið koparvír', flokkur: 'hormon', lina: 'Getnaðarvörn án hormóna', litur: '#d08a50', stadbundid: 'Lykkjan verkar í leginu', ekkiBlod: true,
  ferd: [
    { id: 'legid', n: 'Legið', h: 'Kopar í leginu', x: 'Lykkjunni er komið fyrir í leginu. Koparinn losar jónir sem valda vægri bólgu í slímhúðinni. Bólgan gerir sáðfrumum erfitt að hreyfa sig og lifa, svo egg frjóvgast ekki.', r: ['lykkjanh'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'vorn', n: 'Legið', p: [0.0, 1.6, 0.8], hl: 95, sv: 'blettur', d: 9, m: 'Yfir 99% vörn', an: { h: 'Án hormóna', x: 'Hormónalyf henta ekki öllum. Koparlykkjan er eina langvirka getnaðarvörnin sem er án hormóna.', r: ['lykkjanh'] }, med: { h: 'Virkar strax', x: 'Vörnin byrjar um leið og lykkjan er komin á sinn stað og endist í mörg ár. Hún hverfur þegar lykkjan er tekin.', r: ['lykkjanh'] }, lif: [] },
    { id: 'neyd', n: 'Neyðargetnaðarvörn', p: [0.35, 2.2, 0.9], hl: 90, m: 'Um 1 af 1000 varð þunguð', med: { h: 'Eftir óvarðar samfarir', x: 'Í yfirliti yfir 42 rannsóknir á yfir 7000 konum varð innan við 1 af hverjum 1000 þunguð þegar lykkja var sett upp eftir óvarðar samfarir. Flestar fengu hana innan 5 daga.', r: ['lykkjaec'] }, lif: [] },
  ],
  auka: [
    { id: 'blaed', n: 'Miklar blæðingar', p: [0.0, 1.6, 0.8], tala: 'Um 40%', h: 'Meiri tíðablæðingar', x: 'Bólgan í leginu getur aukið blæðingar. Í tveimur af þremur rannsóknum fengu um 4 af hverjum 10 konum miklar blæðingar. Blæðingar eru algeng ástæða þess að lykkjan er tekin.', r: ['lykkjablaed'] },
  ],
  spurn: [
    { q: 'Hvernig hindrar koparlykkjan þungun?', o: ['Koparjónir valda bólgu sem skaðar sáðfrumur', 'Hún losar hormón sem stöðva egglos', 'Hún lokar eggjaleiðurunum', 'Hún drepur eggið í eggjastokknum'], x: 'Bólgan gerir sáðfrumum erfitt að hreyfa sig og lifa.', r: ['lykkjanh'] },
    { q: 'Hvaða aukaverkun veldur því oftast að lykkjan er tekin?', o: ['Miklar blæðingar', 'Þyngdaraukning', 'Bólur', 'Höfuðverkur'], x: 'Koparlykkjan eykur oft tíðablæðingar.', r: ['lykkjablaed'] },
  ],
}
