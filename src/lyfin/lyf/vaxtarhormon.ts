import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#8fd8ff'

export const vaxtarhormon: Lyfjagogn = {
  id: 'vaxtarhormon', n: 'Vaxtarhormón', efni: 'Sómatrópín (vaxtarhormón)', serheiti: ['Genotropin', 'Norditropin'], flokkur: 'hormon', lina: 'Vaxtarhormón', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er sama prótein og heiladingullinn myndar, búið til með erfðatækni. Meltingin myndi brjóta það niður, svo því er sprautað undir húðina. Um 70% skila sér í blóðið.', b: 'GG 1116; RD 435', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Hormónið helmingast á 20 mínútum í blóði, en áhrifin vara mun lengur.'),
    { id: 'lifur', n: 'Lifur', h: 'Lifrin myndar IGF-1', x: 'Hormónið fær lifrina til að mynda IGF-1. IGF-1 ber flest vaxtaráhrifin áfram til vöðva og brjósks í vaxtarlínum beina.', b: 'RD 434, 435', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Ein sameind grípur tvo viðtaka', x: 'Viðtakinn situr sem par í himnunni. Hormónið festist fyrst fast á annan og svo lausar á hinn. Parið breytir um lögun og ensímið JAK2 inni í frumunni fer af stað. Það kveikir á genum sem stýra vexti.', b: 'GG 1109, 1110', r: ['ghbygg'], an: ['Heiladingullinn stýrir vexti', 'Heiladingullinn losar vaxtarhormón. Undirstúkan eykur losunina og sómatóstatín dregur úr henni.', 'RD 434'], smatt: [['Raunveruleg bygging vaxtarhormóns úr mönnum á utanfrumuhluta tveggja viðtaka.', ['ghbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'vaxtarhormon', teg: 'kyrr', mot: LYF, skali: 0.6, y: -0.3, litir: ['#c8b0a0', '#5a3e2e', '#ecdcd0'], n: ['Vaxtarhormónsviðtakar', [1.1, -0.9, 0.4], 60], inn: ['#ffd24a', 'JAK2'], lyf: ['Vaxtarhormón', -120] },
  ahrif: [
    { id: 'voxtur', n: 'Bein', p: [0.35, -2.2, 0.3], hl: 90, lif: [], d: 9, m: 'Barnið stækkar', an: { h: 'Of lítið vaxtarhormón', x: 'Barn sem myndar of lítið vaxtarhormón verður lágvaxið, en hlutföll líkamans haldast eðlileg.', b: 'RD 435' }, med: { h: 'Brjóskið í vaxtarlínunum vex', x: 'IGF-1 örvar brjósk í endum langra beina. Lyfið er notað við vaxtarhormónsskorti og við lágum vexti af öðrum orsökum, til dæmis Turner-heilkenni og langvinnri nýrnabilun. Það gagnast best ef byrjað er snemma.', b: 'GG 1116; RD 435' } },
    { id: 'voovar', n: 'Vöðvar', p: [-0.55, 2.0, 0.4], hl: -90, lif: [], d: 7, m: 'Meiri próteinsmíð', med: { h: 'Vöðvarnir taka upp amínósýrur', x: 'IGF-1 eykur upptöku amínósýra og próteinsmíð í vöðvum. Íþróttamenn hafa misnotað lyfið til að stækka vöðva. Stórir skammtar valda óeðlilegum beinvexti og stækkuðu hjarta.', b: 'RD 434, 435' } },
  ],
  auka: [
    { id: 'bjugur', n: 'Fætur', p: [0.3, -3.6, 0.4], tala: 'Algengast hjá fullorðnum', h: 'Bjúgur og liðverkir', x: 'Hjá fullorðnum safnast vökvi í vefi. Bjúgur, liðverkir, vöðvaverkir og þrýstingur á taug í úlnlið koma helst í byrjun, oftast hjá eldra fólki eða of þungu.', b: 'GG 1117' },
    { id: 'sykur', n: 'Brisið', p: [0.2, 2.5, 0.7], tala: 'Fylgst með', h: 'Hærri blóðsykur', x: 'Vaxtarhormón vinnur gegn insúlíni. Sykursýki 2 hefur greinst oftar, svo blóðsykri er fylgt eftir.', b: 'GG 1117' },
  ],
  spurn: [
    { q: 'Hvaða efni ber flest vaxtaráhrif vaxtarhormóns áfram?', o: ['IGF-1 úr lifrinni', 'Insúlín', 'Kortisól', 'Týroxín'], x: 'Lifrin myndar IGF-1.', b: 'RD 434' },
    { q: 'Hvers vegna er vaxtarhormóni sprautað?', o: ['Það er prótein sem meltingin brýtur niður', 'Það fer of hratt í heilann', 'Það skemmir magann', 'Það er of stórt fyrir blóðið'], x: 'Um 70% skila sér í blóðið úr húðinni.', b: 'GG 1116' },
    { q: 'Hvernig festist vaxtarhormón á viðtakann?', o: ['Ein sameind grípur tvo viðtaka', 'Tvær sameindir á einn viðtaka', 'Það fer inn í kjarnann', 'Það opnar jónagöng'], x: 'Parið breytir um lögun og JAK2 fer af stað.', b: 'GG 1109' },
  ],
}
