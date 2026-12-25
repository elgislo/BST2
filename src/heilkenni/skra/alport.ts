import type { Heilkenni } from '../gerd'

export const alport: Heilkenni = {
  id: 'alport', n: 'Alport-heilkenni', lina: 'Sían í nýranu er ofin úr gölluðum þræði', litur: '#e0a050', leit: 'alport kollagen iv nýru blóð í þvagi heyrnartap arfgengt col4a5',
  skref: [
    {
      t: 'Þráðurinn', h: 'Þrír þræðir í einni fléttu', x: 'Grunnhimnan í nýranu er ofin úr kollageni IV. Hver flétta er úr þremur þráðum: α3, α4 og α5.', b: 'Ro 531', r: ['alp_erfd'], vissa: 'stadfest', sena: 'Thraedir',
      lykill: [['#e0a050', 'α3'], ['#6ab0a0', 'α4'], ['#9a80d8', 'α5']],
      kostir: [
        { n: 'Heil flétta', x: 'Þræðirnir styrkja hver annan. Þessi gerð tekur við af annarri veikari um tveggja ára aldur.', r: ['alp_erfd'] },
        { n: 'Einn vantar', x: 'Ef einn þráður er gallaður nær fléttan ekki að myndast. Hinir tveir duga ekki.', b: 'Ro 531' },
      ],
      smatt: 'Lögun og stærð þráðanna er einfölduð.',
    },
    {
      t: 'Hvar', h: 'Nýru, eyru og augu', x: 'Sama fléttan er á þremur stöðum í líkamanum. Þess vegna fara einkennin saman.', b: 'Ro 531', r: ['alp_leid'], vissa: 'stadfest',
      stadir: [
        { id: 'nyru', n: 'Nýru', p: [0.5, 1.95, 0.1], hl: 90, lif: ['nyru'], d: 7, m: 'Blóð í þvagi', med: { h: 'Nýrun', x: 'Blóð í þvagi er oft fyrsta merkið. Stundum sést það aðeins í smásjá. Seinna getur prótein lekið líka.', b: 'Ro 531' } },
        { id: 'eyru', n: 'Eyru', p: [-0.68, 6.75, 0.05], hl: -90, sv: 'blettur', d: 5, m: 'Heyrn dofnar', med: { h: 'Heyrnin', x: 'Fléttan er í kuðungnum í innra eyranu. Heyrnin getur dofnað smám saman.', b: 'Ro 531', r: ['alp_konur'] } },
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, sv: 'blettur', d: 5, m: 'Augasteinn breytir lögun', med: { h: 'Augun', x: 'Fléttan skiptir líka máli fyrir augasteininn. Hann getur bungað út og sjónin breyst.', b: 'Ro 531', r: ['alp_leid'] } },
      ],
    },
    {
      t: 'Himnan', h: 'Sían slitnar með árunum', x: 'Himnan vinnur í mörg ár þótt fléttuna vanti. Hún þolir álagið samt verr og breytist.', b: 'Ro 531', r: ['alp_erfd'], vissa: 'stadfest', sena: 'Himnan',
      lykill: [['#b08a48', 'Grunnhimna'], ['#d04850', 'Rauð blóðkorn'], ['#5aa0d8', 'Vatn']],
      kostir: [
        { n: 'Heil', x: 'Vatn og lítil efni síast í gegn. Blóðkornin verða eftir.', b: 'Gu 312' },
        { n: 'Snemma', x: 'Himnan er þunn. Blóðkorn sleppa í gegn og sjást í þvagi, oft fyrst á aldrinum 5 til 20 ára.', b: 'Ro 531' },
        { n: 'Seinna', x: 'Himnan þykknar og klofnar í lög. Nýrað fer smám saman að bila.', b: 'Ro 531', r: ['alp_erfd'] },
      ],
      smatt: 'Myndin er einfölduð. Blóðkornin eru teiknuð minni en þau eru miðað við himnuna.',
    },
    {
      t: 'Erfðir', h: 'X-litningurinn skiptir máli', x: 'Genið fyrir α5 er á X-litningi. Þeir sem hafa einn X hafa ekkert varaeintak. Myndin sýnir hve mörg af 100 höfðu fengið nýrnabilun fyrir fertugt.', r: ['alp_konur'], vissa: 'liklegt', sena: 'Fertug', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Einn X-litningur', x: 'Um 90 af hverjum 100 körlum höfðu fengið nýrnabilun fyrir fertugt.', r: ['alp_konur'] },
        { n: 'Tveir X-litningar', x: 'Um 12 af hverjum 100 konum. Hættan eykst þó eftir sextugt, svo eftirlit skiptir líka máli hjá þeim.', r: ['alp_konur'] },
      ],
      smatt: 'Tölurnar eiga við gerðina sem erfist með X-litningi. Til eru líka ríkjandi og víkjandi gerðir, með galla í α3 eða α4.',
    },
    {
      t: 'Meðferð', h: 'Að létta álagið á síunni', x: 'ACE-hemlar lækka þrýstinginn í æðahnoðrunum. Þá endist himnan lengur.', b: 'Gu 318, 320', r: ['alp_ace', 'alp_leid'], vissa: 'liklegt', sena: 'Lyfid',
      kostir: [
        { n: 'ACE-hemill', x: 'Súlurnar sýna miðgildi aldurs þegar skilun byrjaði: án lyfs, byrjað seint og byrjað fyrr. Þau sem byrjuðu á lyfi þegar prótein fór að leka biðu mun lengur.', r: ['alp_ace'] },
        { n: 'Nýtt nýra', x: 'Nýja nýrað hefur heilt kollagen. Hjá sumum myndast mótefni gegn því, líkt og í Goodpasture-heilkenni.', r: ['alp_graedsla'] },
      ],
      smatt: 'Rannsóknin fylgdist með fólki eftir því hvenær það byrjaði á lyfi. Ekki var dregið í hópa.',
    },
    {
      t: 'Hve margir', h: 'Algengara en talið var', x: 'Þegar gen fjölda fólks voru skoðuð fundust breytingarnar oftar en búist var við.', r: ['alp_algengi', 'alp_leid'], vissa: 'liklegt', sena: 'Fjoldinn',
      kostir: [
        { n: 'X-tengd gerð', x: 'Um 1 af hverjum 2000 hefur breytingu í geninu á X-litningi.', r: ['alp_algengi', 'alp_leid'] },
        { n: 'Eitt eintak af α3 eða α4', x: 'Um 1 af hverjum 100 hefur breytingu í öðru þessara gena.', r: ['alp_algengi', 'alp_leid'] },
      ],
      smatt: 'Þetta er fjöldi þeirra sem bera breytinguna. Margir þeirra fá aldrei nýrnabilun.',
    },
  ],
  breytt: [
    { n: 'Bara karlar', adur: 'Konur bera genið en veikjast ekki.', nu: 'Um 95 af hverjum 100 konum með X-tengdu gerðina voru með blóð í þvagi og sumar fengu nýrnabilun.', vissa: 'stadfest', r: ['alp_konur'] },
    { n: 'Mjög sjaldgæft', adur: 'Talið var að 1 af 5000 eða færri hefðu heilkennið.', nu: 'Genaskoðun bendir til þess að breytingar í þessum genum séu miklu algengari.', vissa: 'liklegt', r: ['alp_algengi'] },
    { n: 'Tíminn skiptir máli', adur: 'Án lyfja byrjaði helmingur í skilun um 22 ára aldur.', nu: 'Lyf sem lækka þrýsting í nýranu seinka nýrnabilun, mest ef snemma er byrjað.', vissa: 'liklegt', r: ['alp_ace', 'alp_leid'] },
  ],
  spurn: [
    { q: 'Hvaða efni er gallað í Alport-heilkenni?', o: ['Kollagen IV', 'Elastín', 'Keratín', 'Insúlín'], x: 'Það myndar netið í grunnhimnunni.', b: 'Ro 531' },
    { q: 'Hvaða líffæri verða helst fyrir áhrifum?', o: ['Nýru, eyru og augu', 'Lifur, milta og bris', 'Hjarta og lungu', 'Húð og liðir'], x: 'Sama fléttan er á öllum þremur stöðunum.', b: 'Ro 531' },
    { q: 'Hvert er oft fyrsta merkið?', o: ['Blóð í þvagi', 'Hiti', 'Liðverkir', 'Gula'], x: 'Það sést oft fyrst á aldrinum 5 til 20 ára.', b: 'Ro 531' },
    { q: 'Hvers vegna fá karlar oft alvarlegri einkenni af X-tengdu gerðinni?', o: ['Þeir hafa aðeins einn X-litning', 'Þeir hafa stærri nýru', 'Þeir hafa meira kollagen', 'Þeir drekka minna vatn'], x: 'Konur hafa annað eintak af geninu.', r: ['alp_konur'] },
    { q: 'Hvernig hlífa ACE-hemlar nýrunum?', o: ['Þeir lækka þrýsting í æðahnoðrunum', 'Þeir laga genið', 'Þeir búa til kollagen', 'Þeir drepa bakteríur'], x: 'Álagið á himnuna minnkar.', b: 'Gu 318, 320', r: ['alp_ace'] },
    { q: 'Hvernig breytist himnan með tímanum?', o: ['Hún er þunn fyrst en þykknar svo og klofnar', 'Hún verður að beini', 'Hún hverfur strax', 'Hún breytist ekki'], x: 'Lögin sjást í rafeindasmásjá.', b: 'Ro 531', r: ['alp_erfd'] },
  ],
}
