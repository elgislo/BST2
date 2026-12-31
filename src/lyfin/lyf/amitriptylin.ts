import { HOFUD, KVID, LAERI, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'

export const amitriptylin: Lyfjagogn = {
  id: 'amitriptylin', n: 'Amitriptýlín', efni: 'Amitriptýlín', serheiti: ['Elavil'], flokkur: 'heili', lina: 'Þunglyndi og taugaverkir', litur: '#8ee06a',
  systur: [['Nortriptýlín', 'Klómipramín', 'Ímipramín'], 'RD 559, 606'],
  ferd: [
    { ...munnur('Tafla sem er kyngt', 'Amitriptýlín er þríhringlaga þunglyndislyf. Þessi lyf voru upphaflega smíðuð sem andhistamín, róandi lyf og verkjalyf.'), b: 'GG 404, 408' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyfið kemst vel inn í blóðið úr þörmunum.', b: 'RD 206', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Um 95% eru bundin próteinum í blóðinu.'),
    { id: 'heili', n: 'Heili', h: 'Hindrar tvær ferjur', x: 'Í heilanum hindrar lyfið ferjurnar sem sækja serótónín og noradrenalín aftur inn í taugaendana. Það hefur mun minni áhrif á dópamín.', b: 'GG 408; RD 615', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Verður að nortriptýlíni', x: 'Lifrin klippir metýlhóp af lyfinu. Úr verður nortriptýlín, sem er líka virkt og verkar meira á noradrenalín. Um 7 af 100 eru með hæga gerð af CYP2D6 og fá þá margfalt meira af lyfinu í blóðið.', b: 'GG 408–409; RD 608, 615', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Hverfur hægt', x: 'Magnið helmingast á um 16 tímum og nortriptýlín á um 30 tímum. Lifrin brýtur bæði niður áður en þau fara út.', b: 'GG 408–409', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ferjan', g: 'mark', h: 'Lyfið stíflar ferjuna', x: 'Amitriptýlín sest í vasann í miðri noradrenalínferjunni þar sem noradrenalín ætti að sitja. Boðefnið situr þá lengur í taugamótunum. Lyfið hindrar serótónínferjuna enn betur.', b: 'GG 406, 408; RD 615', r: ['amibygg'], an: ['Ferjan sækir boðefnið aftur', 'Eftir hvert boð sogar ferjan noradrenalín aftur inn í taugaendann. Þá dofnar boðið.', 'GG 398'], smatt: [['Raunveruleg bygging noradrenalínferju úr mönnum með amitriptýlíni, skorin í tvennt.', ['amibygg']]] },
    { t: 'Skotmörkin', g: 'vefur', sena: 'Skotmork', horn: { fra: [1.2, 1.2, 14.5], a: [0.45, -0.1, 0] }, ked: 'mork', h: 'Sex prótein, ekki tvö', x: 'Lyfið hindrar líka H1-viðtaka, múskarínviðtaka og α1-viðtaka. Það skýrir syfju, munnþurrk og svima. Í stórum skammti stíflar það líka natríumgöng í hjartanu.', b: 'GG 411; RD 614–616', smatt: 'Hvert prótein er raunveruleg bygging, en sum eru sýnd með öðru lyfi í sama vasa. Natríumgöngin eru úr taugum. Göngin í hjartanu eru náskyld.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { mork: [['Ferjurnar sækja boðefnin aftur.', 'H1-, múskarín- og α1-viðtakar taka við sínum boðum.', 'Fólk vakir, munnurinn er rakur og blóðþrýstingurinn heldur.'], ['Lyfið hindrar báðar ferjurnar.', 'Það lokar líka H1-, múskarín- og α1-viðtökum.', 'Syfja, munnþurrkur og svimi fylgja.']] },
  mark: { skra: 'amitriptylin', teg: 'sog', skali: 0.96, y: -0.2, himna: 1.7, litir: ['#5f8fb4', '#294a6c', '#bcd6ee'], n: ['Noradrenalínferja', [1.4, -0.9, 0.3], 60], inn: ['#7fd4ff', 'Noradrenalín'], lyf: ['Amitriptýlín', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  ahrif: [
    { id: 'skap', n: 'Þunglyndi', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Lyftir skapinu á nokkrum vikum', an: { h: 'Of lítið af boðefnum?', x: 'Lyfin auka serótónín og noradrenalín strax, en skapið batnar ekki fyrr en eftir nokkrar vikur.', b: 'RD 604, 607' }, med: { h: 'Virkt, en ekki fyrsta val', x: 'Í samantekt 522 rannsókna á 116.477 fullorðnum var munurinn á lyfi og lyfleysu mestur með amitriptýlíni af 21 lyfi. Fleiri hættu þó á því vegna aukaverkana. Þess vegna er það sjaldan fyrsta lyfið.', b: 'GG 407', r: ['cipriani'] } },
    { id: 'verkir', n: 'Taugaverkir', p: LAERI, hl: -90, lif: ['heili'], m: 'Dregur úr taugaverkjum', an: { h: 'Verkur frá skemmdri taug', x: 'Skemmd taug sendir sjálf verkjaboð, til dæmis í sykursýki. Venjuleg verkjalyf duga oft illa.', b: 'RD 558–560' }, med: { h: 'Um einn af hverjum fjórum', x: 'Í 15 rannsóknum, mest á amitriptýlíni, þurfti að meðhöndla um fjóra til að einn í viðbót fengi helmingi minni verk. Áhrifin eru óháð áhrifunum á skapið.', b: 'RD 559', r: ['amiverk'] } },
    { id: 'migreni', n: 'Mígreni', p: [-0.35, 7.3, 0.6], hl: -90, lif: ['heili'], m: 'Fækkar köstum', med: { h: 'Til að fyrirbyggja köst', x: 'Lyfið er eitt þeirra sem eru notuð til að fækka mígreniköstum. Áhrifin eru takmörkuð.', b: 'RD 224, 226' } },
  ],
  auka: [
    { id: 'ofskammtur', n: 'Ofskammtur', p: HJ, alv: true, tala: 'Lífshættulegt', h: 'Hjartað og heilinn', x: 'Lyfið verkar á leiðslukerfi hjartans eins og kínidín. Í ofskammti verða hjartsláttartruflanir, krampar og dá. Þess vegna komu öruggari lyf í staðinn.', b: 'GG 411; RD 614' },
    { id: 'munnur', n: 'Munnþurrkur og hægðatregða', p: MUNN, tala: 'Algengt', h: 'Múskarínviðtakarnir lokast', x: 'Líka þokusýn, hraður hjartsláttur og erfiðleikar við þvaglát. Af þríhringlaga lyfjunum hindrar amitriptýlín þessa viðtaka hvað mest.', b: 'GG 234, 411; RD 614' },
    { id: 'syfja', n: 'Syfja', p: [0.1, 7.6, 0.4], tala: 'Algengt', h: 'H1-viðtakarnir lokast', x: 'Lyfið situr lengi í líkamanum, svo syfja og einbeitingarleysi geta haldist yfir daginn.', b: 'GG 411; RD 614' },
    { id: 'svimi', n: 'Svimi við að standa upp', p: [0.6, 2.2, 0.5], tala: 'Algengt', h: 'Blóðþrýstingurinn fellur', x: 'α1-viðtakar sem herpa æðarnar lokast. Þegar fólk stendur upp fellur þá blóðþrýstingurinn.', b: 'GG 411; RD 614' },
    { id: 'thyngd', n: 'Þyngdaraukning', p: KVID, tala: 'Algengt', h: 'Matarlystin eykst', x: 'Þyngdaraukning fylgir þessum flokki lyfja.', b: 'GG 400, 411' },
    { id: 'krampar', n: 'Flog', p: HOFUD, tala: 'Sjaldgæft', h: 'Þröskuldurinn lækkar', x: 'Eins og önnur þunglyndislyf gerir amitriptýlín flog líklegri.', b: 'GG 411' },
  ],
  spurn: [
    { q: 'Hvers vegna veldur amitriptýlín munnþurrki?', o: ['Það hindrar múskarínviðtaka', 'Það hindrar serótónínferjuna', 'Það þurrkar slímhúðina beint', 'Það eykur þvaglát'], x: 'Múskarínviðtakar stýra meðal annars munnvatni.', b: 'GG 411' },
    { q: 'Hvað verður til úr amitriptýlíni í lifrinni?', o: ['Nortriptýlín, sem er líka virkt', 'Óvirkt efni sem fer strax út', 'Serótónín', 'Ekkert, það fer óbreytt út'], x: 'Nortriptýlín verkar meira á noradrenalín en amitriptýlín.', b: 'RD 608, 615' },
    { q: 'Hvers vegna er ofskammtur af amitriptýlíni hættulegur?', o: ['Það truflar leiðslukerfi hjartans', 'Það veldur lágum blóðsykri', 'Það lokar lifrinni', 'Það veldur blæðingum'], x: 'Hjartsláttartruflanir, krampar og dá geta fylgt.', b: 'GG 411; RD 614' },
  ],
}
