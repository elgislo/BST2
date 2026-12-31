import { MAGI, MUNN } from '../aukaverkanir'
import { hjarta, HJ, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ffb36a'

export const fluorouracil: Lyfjagogn = {
  id: 'fluorouracil', n: 'Flúoróúrasíl', efni: 'Flúoróúrasíl (5-FU)', flokkur: 'krabbi', lina: 'Krabbamein í ristli, maga og brjóstum', litur: LYF, form: { forlyf: '5-FU', virkt: 'FdUMP', ovirkt: 'Óvirkt niðurbrotsefni' },
  systur: [['Kapesítabín'], 'RD 160'],
  ferd: [
    { id: 'aed', n: 'Bláæð', h: 'Gefið í æð', x: 'Úr töflu frásogast lyfið óreglulega og illa. Því er það gefið í æð, oft í stöðugu innrennsli í marga daga.', b: 'GG 1697', vegur: 'handleggur', fra: 'forlyf', til: 'forlyf', lif: [] },
    { ...hjarta(' Það hverfur hratt úr blóðinu og helmingast á 10 til 20 mínútum.'), b: '367; GG 1697' },
    { id: 'frumur', n: 'Frumur sem skipta sér', h: 'Breytt í virka formið', x: 'Inni í frumunum bæta ensím sykri og fosfati á 5-FU. Þá verður til FdUMP sem hemur týmidýlatsyntasa, og önnur form sem fara inn í RNA og DNA.', b: 'GG 1695, 1696', vegur: 'vefir', merki: 'Frumur sem skipta sér', fra: 'forlyf', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'DPD brýtur lyfið niður', x: 'Ensímið DPD í lifur, þarmaslímhúð og fleiri vefjum gerir 5-FU óvirkt. Fólk sem vantar ensímið í erfðum þolir lyfið illa. Aðeins 5 til 10% koma óbreytt út í þvagi.', b: 'GG 1697', vegur: 'lifur', fra: 'forlyf', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Niðurbrotsefnin fara út', x: 'Mest af lyfinu brotnar niður í vefjum áður en það kemst til nýrnanna.', b: 'GG 1697', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Ensímið festist og T vantar í DNA', x: 'FdUMP sest þar sem dUMP á að sitja í týmidýlatsyntasa. Flúoratómið kemur í veg fyrir að ensímið ljúki verkinu, svo það situr fast með lyfinu og fólati. Þá vantar týmín í DNA og fruman getur ekki afritað það.', b: 'GG 1695–1697', r: ['fubygg'], an: ['Ensímið smíðar týmín', 'Týmidýlatsyntasi breytir dUMP í dTMP með hjálp fólats. dTMP er eina leið frumunnar að týmíni í DNA.', 'GG 1695, 1696'], smatt: [['Raunveruleg bygging týmidýlatsyntasa úr mönnum með FdUMP, skorin í tvennt. Fólatið sést ekki í byggingunni.', ['fubygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'fluorouracil', teg: 'ensim', kol: LYF, skali: 0.95, y: 0.1, litir: ['#7fa6d0', '#24405e', '#c4d6ea'], n: ['Týmidýlatsyntasi', [0.75, 1.35, 0.4], 60], inn: ['#8fd0ff', 'dUMP'], ut: ['#6fe0a0', 'dTMP'], lyf: ['FdUMP', -110], fra: [-3, 1.5, 0.9], til: [3.1, -1.3, 0.9] },
  ahrif: [
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], d: 8, m: 'Meinið minnkar', an: { h: 'Krabbameinsfrumur skipta sér hratt', x: 'Þær þurfa mikið af týmíni til að afrita DNA.', b: 'GG 1695' }, med: { h: 'Oftast með öðrum lyfjum', x: 'Eitt sér minnkar 5-FU mein hjá 10 til 20 af 100 með meinvörp. Fólínsýruafleiðan leukovorín styrkir festinguna í ensíminu og oxalíplatín bætist oft við í ristilkrabbameini.', b: 'GG 1697' } },
    { id: 'geislar', n: 'Með geislum', p: [0, 0.0, 0.85], hl: -90, m: 'Geislarnir verka betur', med: { h: 'Ekki vitað hvers vegna', x: 'Með geislameðferð læknar lyfið krabbamein í endaþarmsopi og bætir árangur í höfði, hálsi, endaþarmi og brisi.', b: 'GG 1697' } },
  ],
  auka: [
    { id: 'munnur', n: 'Sár í munni', p: MUNN, h: 'Slímhúðin endurnýjar sig hratt', x: 'Lystarleysi og ógleði koma fyrst, svo sár í munni og niðurgangur. Það eru merki um að frumur sem skipta sér hratt hafi orðið fyrir lyfinu.', b: 'GG 1698' },
    { id: 'nidur', n: 'Niðurgangur', p: MAGI, alv: true, h: 'Sár í öllum meltingarveginum', x: 'Getur orðið mjög alvarlegur, einkum hjá fólki sem vantar DPD.', b: 'GG 1697, 1698' },
    { id: 'mergur', n: 'Blóðkornum fækkar', p: [0.25, 3.8, 0.6], h: 'Beinmergurinn skiptir sér hratt', x: 'Hvítum blóðkornum fækkar mest 9 til 14 dögum eftir fyrsta skammt. Blóðflögum og rauðum blóðkornum getur líka fækkað.', b: 'GG 1698' },
    { id: 'hendur', n: 'Hendur og fætur', p: [2.85, -1.3, 0.5], h: 'Roði og flögnun', x: 'Lófar og iljar verða rauð, flagna og eru aum. Það er algengara við stöðugt innrennsli. Hárlos og breytingar á nöglum koma líka fyrir.', b: 'GG 1698' },
    { id: 'hjarta', n: 'Brjóstverkur', p: HJ, h: 'Kransæðar herpast', x: 'Á meðan eða rétt eftir innrennsli geta kransæðar herpst og valdið blóðþurrð í hjartanu.', b: 'GG 1698' },
  ],
  spurn: [
    { q: 'Hvaða ensím hemur virka formið FdUMP?', o: ['Týmidýlatsyntasa', 'DHFR', 'DNA-pólýmerasa', 'Tópóísómerasa'], x: 'Ensímið festist með lyfinu og fólati.', b: 'GG 1695' },
    { q: 'Af hverju þola sumir lyfið illa?', o: ['Þá vantar ensímið DPD í erfðum', 'Þeir hafa of mikið fólat', 'Nýrun skilja það of hratt út', 'Þeir hafa ekkert týmín'], x: 'DPD brýtur 5-FU niður.', b: 'GG 1697' },
  ],
}
