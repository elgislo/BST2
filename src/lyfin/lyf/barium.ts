import type { Lyfjagogn } from '../gerd'

export const barium: Lyfjagogn = {
  id: 'barium', n: 'Baríumsúlfat', efni: 'Baríumsúlfat', flokkur: 'melting', lina: 'Skuggaefni fyrir röntgenmynd af meltingarvegi', litur: '#f4f4f4', stadbundid: 'Lyfið verkar í meltingarveginum', ekkiBlod: true,
  ferd: [
    { id: 'munnur', n: 'Munnur', h: 'Drukkið', x: 'Baríumsúlfat er drukkið, eða gefið um endaþarm, áður en röntgenmynd er tekin af meltingarveginum.', b: 'Go 1454', vegur: 'munnur', fra: 'tafla', til: 'tafla', lif: ['tunga', 'velinda'] },
    { id: 'tharmar', n: 'Meltingarvegurinn', h: 'Fer ekki í blóðið', x: 'Baríumsúlfat leysist ekki upp og frásogast því ekki. Önnur baríumsölt sem leysast upp eru eitruð.', b: 'Go 879, 1454', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['asgorn', 'dausgorn'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'velinda', n: 'Vélindað', p: [0.0, 5.6, 0.5], hl: 90, d: 9, m: 'Vélindað sést á mynd', med: { h: 'Kyngingarmynd', x: 'Mynd með baríum sýnir til dæmis krabbamein, sarpa og þrengsli í vélinda og aðskotahluti.', r: ['bariumasp'] }, lif: ['velinda'] },
  ],
  auka: [
    { id: 'lungu', n: 'Lungun', p: [0.35, 5.3, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Ef það fer ofan í lungun', x: 'Stundum fer baríum ofan í lungun, einkum hjá öldruðum sem eiga erfitt með að kyngja. Það getur valdið öndunarbilun og losti.', r: ['bariumasp'] },
    { id: 'aed', n: 'Í æð fyrir mistök', p: [2.1, 0.2, 0.5], tala: 'Sjaldgæft', h: 'Mistök', x: 'Barn fékk baríumsúlfat í æð fyrir mistök. Það kastaði upp og fékk hita og hroll en náði sér.', b: 'Go 453' },
  ],
  spurn: [
    { q: 'Af hverju eitrar baríumsúlfat ekki eins og önnur baríumsölt?', o: ['Það leysist ekki upp og frásogast ekki', 'Lifrin brýtur það niður', 'Það fer strax út með þvagi', 'Það er ekki baríum'], x: 'Uppleysanleg baríumsölt eru eitruð.', b: 'Go 1454' },
    { q: 'Hverjum er hættast við að fá baríum ofan í lungun?', o: ['Öldruðum sem eiga erfitt með að kyngja', 'Börnum með kvef', 'Íþróttafólki', 'Engum'], x: 'Það getur valdið öndunarbilun.', r: ['bariumasp'] },
  ],
}
