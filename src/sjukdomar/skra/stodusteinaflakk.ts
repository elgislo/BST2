import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f0b850', 'Kalkkristall'], ['#c58cff', 'Aftari bogagöng'], ['#8ce0d4', 'Skjóða og posi'], ['#ffe6a0', 'Cupula'], ['#a896ff', 'Kuðungur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const stodusteinaflakk: Sjukdomur = {
  id: 'stodusteinaflakk', n: 'Stöðusteinaflakk', flokkur: 'heili', iBlodi: false, lina: 'Kristallar á röngum stað í innra eyra valda stuttum svima', litur: '#e0a840', leit: 'bppv steinaflakk eyrnasteinar kristallar svimi snarsvimi hringsnýst epley dix hallpike góðkynja stöðusvimi innra eyra jafnvægi otoconia',
  hvar: {
    h: 'Í bogagöngum innra eyrans', x: 'Þar eiga engir kristallar að vera. Þeir eiga heima í skjóðunni við hliðina. Smelltu á stað.', b: '298–299', r: ['kimzee14'],
    stadir: [
      { id: 'eyra', n: 'Bogagöngin', p: [0.62, 6.55, 0.05], hl: 90, sv: 'blettur', d: 7, m: 'Oftast öðrum megin', an: { h: 'Þrenn göng með vökva', x: 'Vökvinn hreyfist þegar höfuðið snýst og sveigir hlaupflipa sem heitir cupula.', b: '299; Gu 674–677' }, med: { h: 'Kristallar í vökvanum', x: 'Þeir falla til botns þegar höfuðið hallast og draga vökvann með sér. Aftari göngin eiga í hlut hjá 60–90%.', r: ['kimzee14', 'ssv_yfir'] } },
      { id: 'augu', n: 'Augu', p: [0.2, 6.75, 0.75], hl: -90, lif: ['augu'], m: 'Tifa í kasti', med: { h: 'Augun elta snúning sem er ekki til', x: 'Þau kippast upp og snúast um leið í átt að eyranu sem snýr niður.', b: '302', r: ['ssv_augu'] } },
      { id: 'magi', n: 'Magi', p: [0.35, 2.7, 0.75], hl: 90, lif: ['magi'], m: 'Ógleði', med: { h: 'Eins og sjóveiki', x: 'Mikill svimi getur valdið ógleði og stundum uppköstum.', r: ['kimzee14'] } },
    ],
  },
  bilun: {
    sena: 'Steinaflakk', horn: HORN, lykill: LYKILL,
    heil: { h: 'Kristallarnir sitja í skjóðunni', x: 'Vökvinn í göngunum stöðvast um leið og höfuðið. Það er enginn svimi að leggjast út af.', b: '298–299' },
    sjuk: { h: 'Kristallarnir falla eftir göngunum', x: 'Höfuðið er kyrrt en vökvinn hreyfist enn. Heilinn fær boð um snúning.', r: ['kimzee14'] },
  },
  framvinda: {
    sena: 'Steinaflakk', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Kristallar á sínum stað', x: 'Kalkkristallarnir liggja í hlaupi ofan á hárfrumum. Þar nema þeir halla og hröðun.', b: '298; TG 188' },
      { n: 'Losna', h: 'Kristallar losna úr hlaupinu', x: 'Það gerist oftar með aldri og stundum eftir höfuðhögg. Oft finnst engin skýring.', r: ['ssv_yfir', 'ssv_kornin'] },
      { n: 'Í göngum', h: 'Ekkert finnst í kyrrstöðu', x: 'Kristallarnir liggja neðst í göngunum. Allt er rólegt þar til höfuðið hreyfist.', r: ['kimzee14'] },
      { n: 'Svimakast', h: 'Allt hringsnýst', x: 'Kastið kemur við að leggjast, velta sér eða líta upp og er oftast búið innan mínútu.', r: ['kimzee14'] },
      { n: 'Líður hjá', h: 'Oft lagast þetta sjálft', x: 'Kristallarnir geta leyst upp í vökvanum. Helmingur kastatímabila er búinn á tveimur vikum.', r: ['ssv_kornin', 'ssv_tidni'] },
    ],
    smatt: 'Svimi á sér margar skýringar. Skyndilegur svimi með máttleysi, tvísýni eða þvoglumælgi getur verið slag og þá þarf að hringja strax í 112.',
  },
  einkenni: [
    { id: 'svimi', n: 'Stuttur snarsvimi', p: [0.62, 6.55, 0.05], x: 'Hann stendur í sekúndur, ekki klukkustundir.', kedja: ['Cupula svignar og sendir boð um snúning.', 'Vökvinn dregst með kristöllunum.', 'Kristallar falla eftir göngunum.'], r: ['kimzee14'] },
    { id: 'rum', n: 'Kemur í rúminu', p: [0.05, 7.6, -0.2], x: 'Oft þegar fólk leggst, sest upp eða veltir sér.', kedja: ['Göngin snúa öðruvísi við þyngdinni.', 'Kristallarnir eru lausir í göngunum.'], r: ['kimzee14'] },
    { id: 'augntin', n: 'Augun tifa', p: [0.2, 6.75, 0.75], x: 'Þau reka hægt undan og kippast til baka.', kedja: ['Heilinn reynir að halda myndinni kyrri.', 'Eyrað segir að höfuðið snúist.', 'Kristallar hreyfa vökvann.'], b: '302; Gu 677', r: ['ssv_augu'] },
    { id: 'ogledi', n: 'Ógleði', p: [0.35, 2.7, 0.75], x: 'Hún getur setið eftir þegar sviminn er liðinn hjá.', kedja: ['Eyru og augu segja ekki það sama.', 'Annað eyrað sendir röng boð.'], r: ['kimzee14'] },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Höfuðið er hreyft á ákveðinn hátt og fylgst með augunum. Oftast þarf ekki myndatöku.', r: ['ssv_leid'],
    lidir: [
      { id: 'dix', n: 'Dix-Hallpike-próf', heil: 'Enginn svimi og augun kyrr.', x: 'Höfðinu er snúið 45° til hliðar og viðkomandi lagður hratt aftur. Svimi og augntin sýna að kristallar eru í aftari göngunum.', r: ['kimzee14', 'ssv_yfir'], s: 0.75 },
      { id: 'augun', n: 'Stefna augntinsins', heil: 'Ekkert augntin.', x: 'Hver göng hreyfa augun á sinn hátt. Þannig sést í hvaða göngum kristallarnir eru.', r: ['ssv_augu'], s: 0.75 },
      { id: 'kyrrd', n: 'Skoðun í kyrrstöðu', heil: 'Ekkert að sjá.', x: 'Hún getur verið alveg eðlileg á milli kasta. Það eitt útilokar ekki steinaflakk.', r: ['kimzee14'], s: 0.5 },
    ],
  },
  kedja: ['Kristallar losna í skjóðunni', 'Þeir lenda í bogagöngum', 'Þeir falla þegar höfuðið hallast', 'Heilinn fær boð um snúning'],
  lyf: [],
  inngrip: [
    { id: 'epley', n: 'Epley-æfing', hlekkur: 1, an: 3, med: 5, h: 'Þyngdin tæmir göngin', x: 'Höfðinu er snúið í ákveðinni röð svo kristallarnir renna eftir boganum og detta aftur í skjóðuna. Í rannsóknum varð rúmlega fjórum sinnum líklegra að sviminn hyrfi en með sýndaræfingu. Um þriðjungur fær hann þó aftur síðar.', r: ['hilton14', 'kimzee14'] },
    { id: 'bid', n: 'Tíminn', hlekkur: 1, an: 3, med: 4, h: 'Kristallarnir eyðast', x: 'Mörg köst lagast án meðferðar. Svimalyf færa kristallana ekki til og leiðbeiningar ráða frá því að nota þau að jafnaði við steinaflakki.', r: ['ssv_leid', 'ssv_kornin'] },
  ],
  spurn: [
    { q: 'Hvar eiga kristallarnir heima?', o: ['Í skjóðu og posa', 'Í bogagöngunum', 'Í kuðungnum', 'Á hljóðhimnunni'], x: 'Þar liggja þeir í hlaupi ofan á hárfrumum.', b: '298' },
    { q: 'Hvers vegna stoppar sviminn þótt höfuðið sé enn í sömu stöðu?', o: ['Kristallarnir eru komnir á botninn', 'Kristallarnir detta út úr eyranu', 'Heilinn sofnar', 'Vökvinn frýs'], x: 'Þegar þeir stöðvast hættir vökvinn að hreyfast og cupula réttir úr sér.', r: ['kimzee14'] },
    { q: 'Í hvaða göngum eru kristallarnir oftast?', o: ['Aftari', 'Fremri', 'Hliðlægu', 'Hlustinni'], x: 'Þau eiga í hlut hjá 60–90% þeirra sem fá steinaflakk.', r: ['kimzee14', 'ssv_yfir'] },
    { q: 'Hvað færir kristallana heim?', o: ['Röð af höfuðhreyfingum', 'Sýklalyf', 'Eyrnapinni', 'Hávaði'], x: 'Epley-æfingin notar aðeins þyngdarkraftinn.', r: ['hilton14'] },
  ],
  visb: ['Það er allt í lagi þegar ég sit kyrr.', 'Þetta er búið á innan við mínútu.', 'Rúmið hringsnýst þegar ég velti mér.', 'Kristallar eru á röngum stað í eyranu.'],
}
