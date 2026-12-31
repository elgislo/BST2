import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, THVAG } from '../gogn'

const LYF = '#ffb07a'

export const tranexamsyra: Lyfjagogn = {
  id: 'tranexamsyra', n: 'Tranexamsýra', efni: 'Tranexamsýra', serheiti: ['Cyklokapron'], flokkur: 'hjarta', lina: 'Blæðingar', litur: LYF,
  ferd: [
    { ...munnur('Tafla, eða í æð við mikla blæðingu', 'Tranexamsýra líkist amínósýrunni lýsíni. Hún er tekin sem tafla eða gefin í æð.'), b: 'GG 867, 868; RD 333' },
    hjarta(' Í blóðinu hittir lyfið plasmínógen, sem á að leysa upp blóðkekki.'),
    { id: 'nyru', n: 'Út aftur', h: 'Fer óbreytt í þvagið', x: 'Nýrun skila lyfinu að mestu óbreyttu í þvagið. Ef nýrun starfa illa safnast það fyrir.', b: 'GG 868', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Plasmínógenið', g: 'mark', h: 'Lýsínvasinn er upptekinn', x: 'Plasmínógen festir sig á fíbrínþræði storkunnar með vösum sem grípa lýsín. Tranexamsýra sest í þessa vasa. Plasmínógenið nær þá ekki taki á fíbríninu og storkan leysist hægar upp.', b: 'GG 867; RD 333', r: ['txbygg'], an: ['Líkaminn leysir upp storkuna', 'Þegar sár grær breytist plasmínógen í plasmín, sem klippir fíbrínþræðina sundur. Ef það gerist of snemma byrjar að blæða aftur.', 'RD 331, 332'], smatt: [['Raunveruleg bygging einnar af fimm kringlum plasmínógens úr mönnum með tranexamsýru í lýsínvasanum.', ['txbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'tranexamsyra', teg: 'kyrr', skali: 0.8, y: 0.1, litir: ['#d89a6a', '#6a3a1a', '#f4d8c0'], n: ['Kringla í plasmínógeni', [0.9, 1.3, 0.4], 60], inn: ['#ffe27a', 'Lýsín á fíbríni'], lyf: ['Tranexamsýra', -110] },
  ahrif: [
    { id: 'slys', n: 'Blæðing eftir slys', p: [0, 2.2, 0.9], hl: 90, lif: [], d: 8, m: 'Færri deyja', an: { h: '16 af hverjum 100 dóu', x: 'Í CRASH-2 voru 20.211 slasaðir fullorðnir með mikla blæðingu. Á lyfleysu dóu 16,0% innan fjögurra vikna.', r: ['txcrash'] }, med: { h: '14,5 af hverjum 100 dóu', x: 'Þeir sem fengu tranexamsýru í æð innan 8 tíma dóu sjaldnar. Dauðsföllum vegna blæðingar fækkaði úr 5,7% í 4,9%.', r: ['txcrash'] } },
    { id: 'faeding', n: 'Blæðing eftir fæðingu', p: [0, 0.5, 0.8], hl: -90, lif: [], d: 8, m: 'Færri deyja úr blæðingu', an: { h: '1,9 af hverjum 100', x: 'Í WOMAN-rannsókninni voru 20.060 konur með mikla blæðingu eftir fæðingu. Á lyfleysu dóu 1,9% úr blæðingu.', r: ['txwoman'] }, med: { h: '1,5 af hverjum 100', x: 'Áhrifin voru mest ef lyfið var gefið innan þriggja tíma frá fæðingu.', r: ['txwoman'] } },
    { id: 'tidir', n: 'Miklar tíðablæðingar', p: [0.25, 0.3, 0.8], hl: 90, lif: [], d: 7, m: 'Minna blóð tapast', med: { h: 'Um 53 ml minna í hverjum tíðahring', x: 'Samantekt Cochrane á 13 rannsóknum. Fleiri konur fundu bata en á lyfleysu.', r: ['txtidir'] } },
    { id: 'melting', n: 'Blæðing í meltingarvegi', p: KVID, hl: -90, lif: [], d: 8, m: 'Hjálpar ekki', med: { h: 'Jafn margir dóu', x: 'Í HALT-IT fengu 12.009 manns með blæðingu í meltingarvegi stóran skammt í æð í sólarhring. 4% dóu úr blæðingu í báðum hópum.', r: ['txhalt'] } },
  ],
  auka: [
    { id: 'segi', n: 'Bláæðar', p: [0.35, -2.3, 0.6], alv: true, tala: '8 af 1.000 í stað 4', h: 'Blóðtappi í bláæð', x: 'Lyfið hægir á því að líkaminn leysi upp kekki, líka kekki sem eiga ekki að vera. Í HALT-IT fengu 0,8% blóðtappa í fót eða lungu, en 0,4% á lyfleysu.', r: ['txhalt'] },
    { id: 'nyru', n: 'Nýru', p: [0.35, 2.1, -0.2], tala: 'Ef nýrun starfa illa', h: 'Lyfið safnast fyrir', x: 'Nýrun skila lyfinu út. Þegar þau starfa illa verður meira af því í blóðinu.', b: 'GG 868' },
  ],
  spurn: [
    { q: 'Hvaða efni líkist tranexamsýra?', o: ['Lýsíni', 'Glúkósa', 'K-vítamíni', 'Heparíni'], x: 'Hún sest í lýsínvasa plasmínógens.', b: 'GG 867' },
    { q: 'Hvað gerist þegar plasmínógen nær ekki taki á fíbríni?', o: ['Storkan leysist hægar upp', 'Blóðið þynnist', 'Blóðflögur hverfa', 'Storkan myndast ekki'], x: 'Plasmín klippir fíbrínþræðina sundur.', b: 'RD 331, 333' },
    { q: 'Í hvaða rannsókn hjálpaði lyfið ekki?', o: ['Blæðingu í meltingarvegi (HALT-IT)', 'Slysum (CRASH-2)', 'Blæðingu eftir fæðingu (WOMAN)', 'Miklum tíðablæðingum'], x: 'Jafn margir dóu og blóðtappar í bláæðum voru fleiri.', r: ['txhalt'] },
  ],
}
