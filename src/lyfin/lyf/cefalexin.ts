import { MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const cefalexin: Lyfjagogn = {
  id: 'cefalexin', n: 'Cefalexín', efni: 'Cefalexín', flokkur: 'syking', lina: 'Bakteríusýkingar', litur: '#9fe07a',
  systur: [['Cefúroxím', 'Cefadroxíl', 'Cefasólín', 'Cefótaxím', 'Ceftríaxón', 'Cefixím', 'Ceftazidím'], 'RD 665, 669; GG 1493'],
  ferd: [
    { ...munnur('Lyfið er gleypt', 'Cefalexín er cefalósporín af fyrstu kynslóð. Það er skylt penisillíni og þolir magasýruna.', undefined), b: '462; GG 1497' },
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt kemst inn', x: 'Um 90% af lyfinu frásogast úr þörmunum.', b: 'GG 1496, 1912', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Það dreifist í vefi og nær til sýkla víða um líkamann.'), b: '367; GG 1497' },
    { id: 'hud', n: 'Sýkingin', h: 'Mest gagn gegn gram-jákvæðum', x: 'Lyfið hittir flesta keðjukokka og klasakokka. Það hittir síður bakteríur sem eru gram-neikvæðar og ekkert cefalósporín ræður við MÓSA.', b: 'GG 1493, 1497', vegur: 'vefir', merki: 'Sýkingin', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Óbreytt út með þvagi', x: 'Lyfið brotnar ekki niður. 70 til 100% koma óbreytt út í þvagi og það helmingast á innan við klukkutíma.', b: 'GG 1494, 1497', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið festist í ensíminu', x: 'Cefalexín er með sama beta-laktam hring og penisillín. Ensímið sem krosstengir frumuvegginn grípur lyfið og það festist á seríni í virka setinu. Veggurinn hangir ekki saman og bakterían springur.', b: 'GG 1496', r: ['cefbygg', 'tipper'], an: ['Ensímið saumar vegginn saman', 'PBP-ensím tengja sykurþræði frumuveggjarins saman með stuttum krosstengjum.', undefined, ['murein', 'pbpbygg']], lykill: [['#ff9f5a', 'Lausir þræðir'], ['#4fd0e0', 'Krosstengi'], ['#ffd24a', 'Cefalexín']], smatt: [['Raunveruleg bygging PBP1 úr Staphylococcus aureus með cefalexíni föstu í virka setinu.', ['cefbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'cefalexin', teg: 'ensim', skali: 0.95, litir: ['#7fae6a', '#34582c', '#c8e0b0'], n: ['PBP1', [0.8, 1.55, 0.4], 50], inn: ['#ff9f5a', 'Lausir þræðir'], ut: ['#4fd0e0', 'Krosstengi'], lyf: ['Cefalexín', -120], fra: [-2.9, 1.9, 0.8], til: [3.2, 0.2, 0.9] },
  ahrif: [
    { id: 'hud', n: 'Húð', p: [-0.75, 4.35, 0.75], hl: -90, m: 'Kokkum fækkar', an: { h: 'Kokkar í húð', x: 'Klasakokkar og keðjukokkar valda flestum bakteríusýkingum í húð.', b: 'GG 1496' }, med: { h: 'Veggurinn brestur', x: 'Lyfið hittir flesta gram-jákvæða kokka, nema MÓSA og iðrakokka.', b: 'GG 1493' } },
    { id: 'thvag', n: 'Þvagfæri', p: [0, -0.35, 0.85], hl: 70, lif: THVAG, m: 'Mikið af lyfinu í þvagi', med: { h: 'Lyfið safnast í þvagið', x: 'Það kemur óbreytt út með þvagi. Fyrsta kynslóðin hittir oft E. coli og Klebsiellu.', b: 'GG 1496, 1497' } },
  ],
  auka: [
    { id: 'utbrot', n: 'Útbrot og ofnæmi', p: [-0.75, 4.35, 0.75], h: 'Algengasta aukaverkunin', x: 'Oftast kemur flekkótt útbrot eftir nokkra daga. Ofnæmislost, berkjukrampi og ofsakláði koma fyrir en eru sjaldgæf. Bráðatilfelli: hringt í 112.', b: 'GG 1498' },
    { id: 'penofn', n: 'Penisillínofnæmi', p: [0.05, 5.5, 0.55], tala: 'Um 1 af 100', hopur: 'Fólk með penisillínofnæmi sem fékk cefalósporín í klínískum rannsóknum.', h: 'Sami hringur í báðum', x: 'Í blóðprófum svöruðu allt að 20 af 100 báðum lyfjaflokkunum. Í raun fengu mun færri ofnæmi.', b: 'GG 1498, 1499' },
    { id: 'nidur', n: 'Niðurgangur', p: MAGI, h: 'Þarmaflóran breytist', x: 'Lyfið drepur líka gagnlegar bakteríur. Þá getur Clostridioides difficile fjölgað sér og valdið ristilbólgu.', b: 'GG 1493' },
  ],
  spurn: [
    { q: 'Hvað eiga cefalexín og penisillín sameiginlegt?', o: ['Beta-laktam hringinn', 'Sama mark á netkorninu', 'Sama sveppinn', 'Þau virka bæði á veirur'], x: 'Hringurinn festist í ensímunum sem krosstengja vegginn.', b: 'GG 1496, 1498' },
    { q: 'Hvernig fer cefalexín úr líkamanum?', o: ['Óbreytt með þvagi', 'Lifrin brýtur það niður', 'Með galli', 'Með andardrætti'], x: '70 til 100% koma óbreytt út í þvagi.', b: 'GG 1497' },
  ],
}
