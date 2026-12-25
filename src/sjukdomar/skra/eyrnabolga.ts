import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffd070', 'Hljóð'], ['#8fd8ff', 'Loft'], ['#4cb088', 'Bakteríur'], ['#b8a8e0', 'Hvítkorn'], ['#d0aa50', 'Vökvi og gröftur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const eyrnabolga: Sjukdomur = {
  id: 'eyrnabolga', n: 'Miðeyrnabólga', flokkur: 'syking', lina: 'Kvef lokar loftrásinni úr eyranu', litur: '#ffb070', leit: 'otitis media eyrnabólga eyra eyrnaverkur börn hljóðhimna kokhlust rör gröftur',
  hvar: {
    h: 'Á bak við hljóðhimnuna', x: 'Miðeyrað er lítið loftfyllt hólf. Það tengist koki með mjórri rás. Smelltu á stað.', b: '294; Gr 958',
    stadir: [
      { id: 'eyra', n: 'Eyra', p: [0.62, 6.55, 0.05], hl: 90, sv: 'blettur', m: 'Vökvi í miðeyra', an: { h: 'Loft báðum megin', x: 'Hljóðhimnan sveiflast frjáls og heyrnarbeinin bera hljóðið áfram.', b: '294' }, med: { h: 'Hólfið fyllist', x: 'Vökvinn þrýstir á hljóðhimnuna. Það er sárt og heyrnin dofnar.', b: '301' } },
      { id: 'kok', n: 'Nefkok', p: [0.05, 6.15, 0.35], hl: -90, sv: 'blettur', m: 'Kvefið byrjar hér', med: { h: 'Opið á kokhlustinni bólgnar', x: 'Kvefveirur valda bólgu í slímhúðinni. Þá lokast rásin sem loftar miðeyrað.', r: ['eyra_hei'] } },
    ],
  },
  bilun: {
    sena: 'Midevra', horn: HORN, lykill: LYKILL,
    heil: { h: 'Kokhlustin jafnar þrýstinginn', x: 'Hún opnast þegar kyngt er eða geispað. Hljóðið berst af himnunni um beinin inn í kuðunginn.', b: '294' },
    sjuk: { h: 'Gröftur lokast inni', x: 'Bakteríur og hvítkorn fylla hólfið. Rauð himnan bungar út og sveiflast varla.', b: '301', r: ['eyra_hei'] },
  },
  framvinda: {
    sena: 'Midevra', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þurrt og loftað', x: 'Slím úr miðeyranu rennur niður í kok og ferskt loft kemst upp.', b: '294', r: ['eyra_hei'] },
      { n: 'Kvef', h: 'Kokhlustin lokast', x: 'Slímhúðin bólgnar. Loftið í hólfinu eyðist, undirþrýstingur myndast og himnan sogast inn.', r: ['eyra_hei'] },
      { n: 'Vökvi', h: 'Hólfið fyllist', x: 'Vökvi safnast fyrir og kemst ekki út. Bakteríur úr nefkoki berast upp rásina.', b: '301', r: ['eyra_hei'] },
      { n: 'Gröftur', h: 'Þrýstingurinn verður sár', x: 'Bakteríurnar fjölga sér og hvítkorn streyma að. Himnan roðnar og bungar út.', b: '301' },
      { n: 'Himnan rofnar', h: 'Gröfturinn lekur út', x: 'Þrýstingurinn fellur og verkurinn minnkar oft snögglega. Flest göt gróa af sjálfu sér.', b: '301; Gr 958' },
    ],
    smatt: 'Kokhlustin liggur næstum lárétt í ungum börnum og tæmist því verr. Um 70% barna hafa fengið miðeyrnabólgu fyrir tveggja ára aldur.',
  },
  einkenni: [
    { id: 'verkur', n: 'Eyrnaverkur', p: [0.62, 6.55, 0.05], x: 'Ung börn verða óróleg, toga stundum í eyrað og sofa illa.', kedja: ['Hljóðhimnan strekkist.', 'Vökvi og gröftur þrýsta á hana.', 'Kokhlustin er lokuð.'], b: '301' },
    { id: 'heyrn', n: 'Dauf heyrn', p: [0.62, 6.55, 0.05], x: 'Oftast tímabundin.', kedja: ['Minna hljóð nær inn í kuðung.', 'Himnan og beinin sveiflast illa.', 'Miðeyrað er fullt af vökva.'], b: '301' },
    { id: 'hiti', n: 'Hiti og slappleiki', p: [0.1, 7.5, 0.75], x: 'Kemur oft ofan í kvef.', kedja: ['Ónæmiskerfið losar boðefni.', 'Bakteríur eða veirur eru í miðeyranu.'], b: '301', r: ['eyra_hei'] },
    { id: 'utferd', n: 'Útferð úr eyra', p: [0.62, 6.55, 0.05], x: 'Verkurinn getur hætt um leið.', kedja: ['Gat kom á hljóðhimnuna.', 'Þrýstingurinn varð of mikill.'], b: '301; Gr 958' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Læknir lýsir inn hlustina og skoðar himnuna.', b: 'Gr 957',
    lidir: [
      { id: 'skodun', n: 'Hljóðhimnan', heil: 'Grá, hálfgegnsæ og með glansandi ljóskeilu.', x: 'Rauð, bungar út og ljóskeilan hverfur.', b: 'Gr 957; 301', s: 1 },
      { id: 'thrystingur', n: 'Hreyfanleiki himnunnar', heil: 'Hún hreyfist þegar þrýstingur breytist.', x: 'Hún hreyfist lítið þegar vökvi eða undirþrýstingur er á bak við.', r: ['eyra_hei'], s: 0.5 },
      { id: 'orsok', n: 'Orsökin', heil: 'Engar bakteríur í miðeyra.', x: 'Oftast eru bakteríur í vökvanum en þær finnast ekki í um 30% tilfella. Þar eru veirur oft einar að verki.', r: ['eyra_hei'], s: 1 },
    ],
  },
  kedja: ['Kvef bólgar slímhúðina', 'Kokhlustin lokast', 'Vökvi safnast í miðeyra', 'Bakteríur fjölga sér'],
  lyf: [{ id: 'amoxicillin', skref: 'Veggurinn', hlekkur: 3 }, { id: 'parasetamol', skref: 'Áhrifin', hlekkur: 3 }],
  spurn: [
    { q: 'Hvaða rás lokast oftast fyrst?', o: ['Kokhlustin', 'Hlustin', 'Bogagöngin', 'Táragangurinn'], x: 'Hún tengir miðeyrað við nefkokið.', b: '294', r: ['eyra_hei'] },
    { q: 'Af hverju fá ung börn oftar miðeyrnabólgu en fullorðnir?', o: ['Kokhlustin er næstum lárétt og tæmist illa', 'Þau hafa enga hljóðhimnu', 'Heyrnarbeinin vantar', 'Þau framleiða meiri eyrnamerg'], x: 'Þau fá líka oftar kvef.', b: '301', r: ['eyra_hei'] },
    { q: 'Af hverju dofnar heyrnin?', o: ['Vökvi dempar himnuna og beinin', 'Heyrnartaugin deyr', 'Kuðungurinn skreppur saman', 'Heilinn slekkur á hljóðinu'], x: 'Hljóðið berst illa í gegnum miðeyrað.', b: '301' },
    { q: 'Hvað gerist oftast ef hljóðhimnan rofnar?', o: ['Gatið grær af sjálfu sér', 'Heyrnin hverfur alveg', 'Ný himna er alltaf grædd í', 'Kokhlustin eyðist'], x: 'Stór göt þurfa þó stundum aðgerð.', b: 'Gr 958' },
  ],
  visb: ['Barn á öðru ári hefur verið með kvef í nokkra daga.', 'Í nótt vaknaði það grátandi með hita.', 'Það heyrir illa.', 'Hljóðhimnan er rauð og bungar út.'],
}
