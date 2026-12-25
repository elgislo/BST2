import { HOFUD } from '../aukaverkanir'
import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#4aa8ff', HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }
const IBIS = '7.154 konur í aukinni hættu á brjóstakrabbameini. Lyfið var tekið í fimm ár og fylgst með í 16 ár.'

export const tamoxifen: Lyfjagogn = {
  id: 'tamoxifen', n: 'Tamoxífen', efni: 'Tamoxífen', serheiti: ['Nolvadex'], flokkur: 'krabbi', lina: 'Brjóstakrabbamein með estrógenviðtaka', litur: LYF,
  ferd: [
    munnur('Tafla einu sinni á dag', 'Lyfið er tekið í mörg ár, oftast eftir að meinið hefur verið fjarlægt með skurðaðgerð.', ['br_tamox']),
    { id: 'tharmar', n: 'Þarmar', h: 'Fer vel inn í blóðið', x: 'Mest er af lyfinu í blóðinu 3 til 7 klukkustundum eftir töku.', b: 'GG 1757', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Ensím gera lyfið sterkara', x: 'CYP2D6 og fleiri ensím breyta því í efni sem grípa miklu fastar í viðtakann.', b: 'GG 1757, 1758; RD 160', r: ['tamcpic'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Það tekur 4 til 6 vikur að ná jafnvægi, því lyfið helmingast á um viku.'),
    { id: 'brjost', n: 'Brjóst', h: 'Inn í kjarna frumunnar', x: 'Estrógenviðtakinn er inni í frumunni. Aðeins mein sem hafa þennan viðtaka svara lyfinu.', b: 'GG 1757; Ro 713', r: ['br_tamox'], vegur: 'vefir', merki: 'Brjóst', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Rofinn', g: 'vefur', sena: 'Rofinn', ked: 'rofi', horn: HORN, h: 'Lokið lendir á röngum stað', x: 'Lyfið sest á sama stað og estrógen en er lengra. Lokið kemst ekki yfir það og leggst í grópina þar sem hjálparpróteinið á að sitja.', b: 'GG 1757, 1178', r: ['tamrofi'], an: ['Estrógen lokar lokinu', 'Lítill gormur á viðtakanum leggst yfir estrógenið eins og lok. Þá myndast gróp fyrir hjálparprótein sem kveikir á genum.', 'GG 1172', ['tamrofi', 'tamestr']], lykill: [['#c878b8', 'Estrógenviðtaki'], ['#ff9a3c', 'Lokið'], ['#7fd88a', 'Hjálparprótein'], ['#ffd24a', 'Estrógen'], [LYF, 'Virkt form lyfsins', { medLyfi: true }]], smatt: [['Raunverulegar byggingar með estrógeni og með lyfinu. Hreyfingin á milli þeirra er teiknuð.', ['tamestr', 'tamrofi']]] },
    { t: 'Brjóst og leg', g: 'vefur', sena: 'Vefirnir', ked: 'vefir', horn: HORN, h: 'Sama lyf, ólík áhrif', x: 'Í brjósti dregur viðtakinn að sér bremsuprótein og genið lokast. Í legi er meira af hjálparpróteini og þar verkar lyfið eins og estrógen.', b: 'GG 1178, 1757; RD 727', r: ['tamvefir'], an: ['Estrógen kveikir í báðum', 'Frumur í brjósti og legi lesa gen sem láta þær fjölga sér.', 'GG 1172; Gu 991'], lykill: [['#c878b8', 'Estrógenviðtaki'], ['#e0a070', 'DNA'], ['#7fd88a', 'Hjálparprótein'], ['#ff9a5a', 'mRNA'], ['#9a94a8', 'Bremsuprótein', { medLyfi: true }], [LYF, 'Tamoxífen', { medLyfi: true }]], smatt: [['Viðtakinn og DNA eru raunverulegar byggingar. Bilið á milli hluta viðtakans er áætlað.', ['tamestr', 'tamdna']]] },
    { t: 'Meinið', g: 'vefur', sena: 'Meinid', hluti: 'Lifun', horn: { fra: [0.6, 0.6, 14.5], a: [0.05, 0, 0] }, h: 'Vaxtarboðin komast ekki að', x: 'Lyfið situr í viðtökunum og frumurnar hætta að fá boð um að skipta sér. Áhrifin vörðu löngu eftir að töku lauk.', b: 'GG 1757; RD 727', r: ['br_tamox'], an: ['Estrógen ýtir undir vöxt', 'Mörg brjóstakrabbamein eru háð estrógeni. Frumurnar fjölga sér og brjótast út úr ganginum.', 'Ro 709, 713'], lykill: [['#f4b0ba', 'Þekjufruma'], ['#c04a8a', 'Krabbameinsfruma'], ['#ffd24a', 'Estrógen'], [LYF, 'Tamoxífen', { medLyfi: true }]], smatt: [['Súlurnar eru um konur með estrógenviðtaka í meininu. Lyfið var tekið í um fimm ár.', ['br_tamox']]] },
    { t: 'Lifrarensímið', g: 'vefur', sena: 'Lifrin', ked: 'lifur', rofi: ['Ensímið opið', 'Ensímið stíflað'], horn: HORN, h: 'Annað lyf situr í ensíminu', x: 'Paroxetín og flúoxetín setjast í CYP2D6. Þegar konur tóku paroxetín með tamoxífeni minnkaði virkasta efnið, endoxífen, um meira en helming.', b: 'RD 160; GG 408', r: ['tamparox'], an: ['Lifrin bætir við OH-hóp', 'Þá verður til form sem er allt að 100 sinnum sterkara. Sumir erfa hæga gerð af ensíminu og fá minna af því.', 'GG 1758, 1759; RD 160', ['tamcpic']], lykill: [['#b98a5a', 'CYP2D6'], ['#e2483a', 'Hemhópur'], [LYF, 'Tamoxífen'], ['#ff6a5a', 'OH-hópur'], ['#c9b0ff', 'Annað lyf', { medLyfi: true }]], smatt: 'Raunveruleg bygging ensímsins. Lega tamoxífens í því er einfölduð.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    rofi: [['Estrógen sest í viðtakann.', 'Lokið leggst yfir það.', 'Hjálparprótein sest í grópina.', 'Kveikt er á genum.'], ['Lyfið sest í viðtakann.', 'Lokið kemst ekki yfir.', 'Það lendir í grópinni.', 'Hjálparpróteinið kemst ekki að.']],
    vefir: [['Estrógen sest í viðtakann.', 'Hjálparprótein kemur.', 'Genið er lesið.', 'Frumurnar fjölga sér.'], ['Lyfið sest í viðtakann.', 'Í brjósti kemur bremsuprótein.', 'Í legi kemur hjálparprótein.', 'Áhrifin verða ólík eftir vef.']],
    lifur: [['Tamoxífen fer inn í CYP2D6.', 'OH-hópur bætist við.', 'Virka formið fer í blóðið.'], ['Annað lyf situr í ensíminu.', 'Tamoxífen kemst ekki að.', 'Minna verður til af virka forminu.']],
  },
  ahrif: [
    { id: 'brjost', n: 'Brjóst', p: [0.55, 4.05, 0.95], hl: 90, sv: 'blettur', d: 8, m: 'Meinið kemur sjaldnar aftur', an: { h: '33 af 100 dóu úr meininu', x: 'Á 15 árum, hjá konum með estrógenviðtaka í meininu.', r: ['br_tamox'] }, med: { h: '24 af 100', x: 'Hjá konum án viðtakans hafði lyfið lítil sem engin áhrif.', r: ['br_tamox'] } },
    { id: 'hitt', n: 'Hitt brjóstið', p: [-0.55, 4.05, 0.95], hl: -90, sv: 'blettur', d: 8, m: 'Sjaldnar nýtt mein', an: { h: '10 af 100 fengu mein í hitt brjóstið', x: 'Á 15 árum, hjá konum sem höfðu fengið brjóstakrabbamein.', r: ['br_tamox'] }, med: { h: '6 til 7 af 100', x: 'Lyfið fækkaði líka meinum hjá heilbrigðum konum í aukinni hættu, úr 9,8% í 7% á 16 árum. Dauðsföllum fækkaði ekki í þeirri rannsókn.', r: ['br_tamox', 'tamibis'] } },
    { id: 'bein', n: 'Bein', p: [0.02, 1.6, -0.3], hl: 90, sv: 'blettur', d: 9, m: 'Fer eftir aldri', an: { h: 'Beinið þynnist eftir tíðahvörf', x: 'Þá vantar estrógenið sem heldur aftur af niðurbrotinu.', b: 'Ro 769; Gu 991' }, med: { h: 'Eftir tíðahvörf þéttist beinið', x: 'Þar verkar lyfið eins og estrógen. Fyrir tíðahvörf þynntist beinið aðeins, því þar kemur veikt lyf í stað sterkara hormóns.', b: 'GG 1759', r: ['tambein', 'tambein2'] } },
    { id: 'kolesterol', n: 'Kólesteról', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'LDL lækkar', med: { h: 'Lifrin svarar eins og við estrógeni', x: 'Heildarkólesteról og LDL lækka.', b: 'GG 1178, 1759' } },
  ],
  auka: [
    { id: 'hitakof', n: 'Hitakóf', p: HOFUD, tala: 'Allt að 25 af 100', h: 'Eins og við tíðahvörf', x: 'Lyfið hindrar estrógen í heilanum. Hitakóf voru líka algengari en á lyfleysu þar sem skammturinn var lítill.', b: 'GG 1758', r: ['tamlitid'] },
    { id: 'blaeding', n: 'Útferð og blæðingar', p: [0, -0.35, 0.85], tala: 'Meira eftir tíðahvörf', h: 'Slímhúð legsins þykknar', x: 'Oftast er það meinlaust. Blæðing eftir tíðahvörf getur þó verið merki um krabbamein í legi.', b: 'GG 1757, 1758' },
    { id: 'ogledi', n: 'Ógleði', p: [0.5, 2.6, 0.8], tala: 'Allt að 25 af 100', h: 'Sjaldan mikil', x: 'Fáir hætta á lyfinu út af henni. Hárlos kemur líka fyrir.', b: 'GG 1758' },
    { id: 'drer', n: 'Drer á auga', p: [0.33, 6.75, 0.65], tala: 'Örlítið algengara', h: 'Augasteinninn verður skýjaður', x: 'Skemmdir í sjónhimnu hafa sést við mjög stóra skammta.', b: 'GG 1757, 1759', r: ['tamp1'] },
    { id: 'leg', n: 'Krabbamein í legi', p: [-0.1, -0.1, 0.25], alv: true, af: 1000, ley: 11, lyf: 38, hopur: 'Konur 55 til 69 ára í byrjun, á 15 árum. Hjá yngri konum var munurinn lítill eða enginn.', rh: ['br_tamox'], h: 'Lyfið örvar slímhúð legsins', x: 'Þar verkar það eins og estrógen. Meinin finnast oftast snemma.', b: 'GG 1758', r: ['tamvefir'] },
    { id: 'tappi', n: 'Blóðtappi', p: [0.75, -2.6, 0.2], alv: true, af: 1000, ley: 8, lyf: 14, hopur: IBIS + ' Blóðtappar í djúpum bláæðum.', rh: ['tamibis'], h: 'Blóðið storknar auðveldar', x: 'Tappinn getur losnað og farið í lungun. Hættan er mest eftir skurðaðgerð og eykst með aldri.', b: 'GG 1757, 1758', r: ['tamatlas'] },
  ],
  spurn: [
    { q: 'Hvernig hindrar tamoxífen estrógen í brjósti?', o: ['Það sest í estrógenviðtakann', 'Það stöðvar eggjastokkana', 'Það brýtur estrógen niður', 'Það eyðir viðtakanum'], x: 'Lokið á viðtakanum lendir þá á röngum stað og hjálparprótein kemst ekki að.', b: 'GG 1757', r: ['tamrofi'] },
    { q: 'Hvers vegna eykst hætta á krabbameini í legi?', o: ['Þar verkar lyfið eins og estrógen', 'Lyfið safnast þar fyrir', 'Þar eru engir viðtakar', 'Lyfið skemmir DNA beint'], x: 'Í legi er meira af hjálparpróteini sem viðtakinn getur notað.', b: 'GG 1758', r: ['tamvefir'] },
    { q: 'Hvaða ensím gerir tamoxífen virkara?', o: ['CYP2D6', 'COX-2', 'Arómatasi', 'Laktasi'], x: 'Endoxífen verður til í lifrinni.', b: 'GG 1759; RD 160' },
    { q: 'Hverjar hafa gagn af lyfinu?', o: ['Þær sem hafa estrógenviðtaka í meininu', 'Allar með brjóstakrabbamein', 'Aðeins konur undir fertugu', 'Aðeins þær sem hafa HER2'], x: 'Án viðtakans hefur lyfið ekkert að setjast í.', r: ['br_tamox'] },
  ],
}
