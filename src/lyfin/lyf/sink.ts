import type { Lyfjagogn } from '../gerd'
import { munnur, hjarta, HJ } from '../gogn'

const LYF = '#a0a8b8'

export const sink: Lyfjagogn = {
  id: 'sink', n: 'Sink', efni: 'Sinksúlfat', flokkur: 'melting', lina: 'Niðurgangur hjá börnum', litur: LYF,
  ferd: [
    { ...munnur('Tafla sem leysist í vatni', 'Sink er steinefni sem líkaminn þarf í litlu magni. Börnum með niðurgang er gefið það með vökva.'), b: 'Gu 856', r: ['sinkcoch'] },
    hjarta(),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'tharmar', n: 'Þarmarnir', p: [0.2, 1.9, 0.9], hl: 90, lif: ['dausgorn'], d: 8, m: 'Niðurgangurinn styttist', an: { h: 'Niðurgangur', x: 'Niðurgangur er ein helsta dánarorsök barna í fátækum löndum. Þar skortir mörg börn sink.', r: ['sinkcoch'] }, med: { h: 'Um hálfum degi styttra', x: 'Hjá börnum eldri en sex mánaða styttist niðurgangurinn um hálfan dag að meðaltali, og um dag ef barnið er vannært. Hjá yngri börnum og vel nærðum börnum sást ekki gagn.', r: ['sinkcoch'] } },
    { id: 'ensim', n: 'Ensímin', p: HJ, hl: 90, lif: ['hjarta'], m: 'Ensímin virka', med: { h: 'Hluti af mörgum ensímum', x: 'Sink er í kolsýruanhýdrasa, sem flytur koltvísýring í rauðkornum, í mjólkursýruensími og í ensímum sem melta prótein.', b: 'Gu 856' } },
  ],
  auka: [
    { id: 'uppkost', n: 'Uppköst', p: [0.35, 2.75, 0.85], tala: 'Kemur fyrir', h: 'Um helmingi oftar', x: 'Börn sem fengu sink köstuðu oftar upp en börn sem fengu lyfleysu. Engar alvarlegar aukaverkanir sáust.', r: ['sinkcoch'] },
  ],
  spurn: [
    { q: 'Hvaða börn hafa mest gagn af sinki við niðurgangi?', o: ['Vannærð börn eldri en sex mánaða', 'Vel nærð börn', 'Börn yngri en sex mánaða', 'Öll börn jafnt'], x: 'Gagnið er mest þar sem sinkskortur er algengur.', r: ['sinkcoch'] },
    { q: 'Í hvaða ensími er sink sem flytur koltvísýring?', o: ['Kolsýruanhýdrasa', 'Laktasa', 'Amýlasa', 'Lípasa'], x: 'Það er mest í rauðkornunum.', b: 'Gu 856' },
  ],
}
