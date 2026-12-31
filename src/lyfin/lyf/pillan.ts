import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD, MAGI, KVID, ENNI, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const pillan: Lyfjagogn = {
  id: 'pillan', n: 'Getnaðarvarnarpillan', efni: 'Levónorgestrel og etinýlestradíól', flokkur: 'hormon', lina: 'Samsett pilla', litur: '#6fe0d0', form: { virkt: 'Hormónin', ovirkt: 'Niðurbrotsefni' },
  systur: [['Noretísterón', 'Etónógestrel'], 'GG 1186'],
  ferd: [
    munnur('Tvö hormón í einni töflu', 'Annað er prógestín, hér levónorgestrel, og líkist prógesteróni. Hitt er estrógen, oftast etinýlestradíól.', ['prgpk']),
    { id: 'tharmar', n: 'Þarmar', h: 'Inn í blóðið', x: 'Hormónin eru fituleysanleg og smjúga gegnum þarmavegginn. Portæðin ber þau til lifrarinnar.', b: '64, 396', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Levónorgestrel sleppur í gegn', x: 'Prógesterón sjálft brotnar hratt niður ef það er gleypt. Levónorgestrel þolir ferðina og 87 til 100% af því komast út í blóðið.', r: ['prgpk'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Nær allt levónorgestrelið hangir á próteinum í blóðinu.', ['prgpk']),
    { id: 'heiladingull', n: 'Heiladingull', h: 'Heilinn heldur að nóg sé til', x: 'Undirstúka og heiladingull nema hormónin og losa þá minna af FSH og LH. Þetta er sama neikvæða afturvirknin og stýrir tíðahringnum.', b: '553, 556', vegur: 'heiladingull', fra: 'virkt', til: 'virkt', lif: ['heiladingull', 'undirstuka'] },
    { id: 'leg', n: 'Leg og eggjastokkar', h: 'Tvær varnir til viðbótar', x: 'Prógestínið verkar líka beint á legið. Slímið í leghálsinum þykknar og legslíman verður óhentugri fyrir fósturvísi.', b: '556', vegur: 'leg', fra: 'virkt', til: 'virkt', lif: ['leg', 'eggjastokkar'] },
    { id: 'nyru', n: 'Út aftur', h: 'Endist í um sólarhring', x: 'Lifrin breytir hormónunum og niðurbrotsefnin fara mest út með þvagi. Levónorgestrel helmingast á 12 til 38 tímum. Það er ástæðan fyrir því að taflan er tekin daglega.', r: ['prgpk'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónið stýrir genum', x: 'Levónorgestrel sest í sæti prógesteróns. Fylgipróteinin losna og tveir viðtakar para sig saman og setjast á DNA. Fruman les þá önnur gen en áður.', b: '308', r: ['prgbygg', 'prgkjarni'], an: ['Viðtakinn bíður í kjarnanum', 'Prógesterónviðtakinn er oftast inni í kjarnanum. Án hormóns halda fylgiprótein honum frá DNA.', '308', ['prgkjarni', 'prgstadur']], lykill: [['#ffd24a', 'Levónorgestrel'], ['#7ce0ff', 'RNA, afrit af geni']], smatt: 'Raunveruleg bygging þess hluta prógesterónviðtakans sem heldur í lyfið. Aðeins annar viðtakinn í parinu sést. DNA og hin próteinin eru einfölduð.' },
    { t: 'Hringurinn', g: 'vefur', sena: 'Egglosstopp', horn: { fra: [2.4, 1.6, 15.6], a: [1.45, -0.1, 0] }, ked: 'egglosstopp', h: 'Ekkert egglos', x: 'FSH og LH haldast lág. Ekkert eggbú nær forystu, LH-toppurinn kemur ekki og eggið losnar ekki. Egglos varð samt í um 2 af hverjum 100 hringjum í samantekt rannsókna.', b: '556', r: ['pilegg'], an: ['Tíðahringur í 28 daga', 'FSH kemur eggbúum af stað og eitt þeirra tekur forystu. Um miðjan hringinn rýkur LH upp og eggið losnar. Legslíman þykknar á meðan.', '551, 552'], lykill: [['#c48aff', 'FSH'], ['#5ab0ff', 'LH'], ['#ff9ad0', 'Estrógen'], ['#ffc24a', 'Prógesterón'], ['#6fe0d0', 'Hormón úr töflunni']], smatt: 'Fjöldi hormóna á myndinni sýnir hlutföll. Hringurinn er spilaður hratt.' },
    { t: 'Leghálsinn', g: 'vefur', sena: 'Leghalsslim', horn: { fra: [0.8, 0.8, 12.8], a: [0.4, 0, 0] }, ked: 'leghalsslim', h: 'Slímið lokar leiðinni', x: 'Prógestín gerir slímið þykkt og erfitt fyrir sáðfrumur að komast í gegn. Sykrurnar á slímpróteinunum urðu líkar því sem þær eru eftir egglos.', b: '556', r: ['pilslim'], an: ['Slímið opnast við egglos', 'Rétt fyrir egglos verður slímið þunnt og sleipt undir áhrifum estrógena. Þá komast sáðfrumur upp í legið.', '557'], lykill: [['#8fcfae', 'Slím'], ['#dfe9ff', 'Sáðfrumur']], smatt: 'Þræðirnir í slíminu og sáðfrumurnar eru sýnd miklu stærri en þau eru.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    egglosstopp: [['FSH lætur eggbú vaxa.', 'Ríkjandi eggbú losar mikið estrógen.', 'LH rýkur upp og eggið losnar.', 'Gulbúið losar prógesterón og legslíman þykknar.'], ['Hormónin úr töflunni ná til heilans.', 'FSH og LH haldast lág.', 'Ekkert eggbú tekur forystu.', 'Ekkert egg losnar og legslíman helst þunn.']],
    leghalsslim: [['Estrógen hækkar fyrir egglos.', 'Slímið verður þunnt og teygjanlegt.', 'Sáðfrumur synda upp í legið.'], ['Prógestínið nær til leghálsins.', 'Slímið verður þykkt og þétt.', 'Sáðfrumurnar festast neðst.']],
  },
  mark: { skra: 'pillan', teg: 'kjarni', fylgd: true, skali: 0.86, y: 0.95, litir: ['#c987b0', '#6e3560', '#f4d0e6'], n: ['Prógesterónviðtaki', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['Levónorgestrel', 60], inni: 'Kjarni frumunnar' },
  ahrif: [
    { id: 'heiladingull', n: 'Heiladingull', p: [0.05, 6.55, 0.2], hl: 80, lif: ['heiladingull'], d: 8, m: 'FSH og LH lækka', an: { h: 'Stjórnstöð hringsins', x: 'Undirstúkan losar GnRH og heiladingullinn svarar með FSH og LH.', b: '551' }, med: { h: 'Boðin dofna', x: 'Hormónin í töflunni halda FSH og LH niðri allan hringinn.', b: '556' } },
    { id: 'eggjastokkar', n: 'Eggjastokkar', p: [0.41, -0.14, 0.2], hl: 70, lif: ['eggjastokkar'], m: 'Ekkert egglos', an: { h: 'Eitt egg losnar í hverjum hring', x: 'Oftast kemst aðeins eitt eggbú alla leið.', b: '552' }, med: { h: 'Eggbúin hvílast', x: 'Eggjastokkarnir búa líka til minna af eigin hormónum. Krabbamein í eggjastokkum var fátíðara hjá þeim sem höfðu notað pilluna.', b: '556', r: ['pilkrabbi'] } },
    { id: 'leg', n: 'Leg', p: [-0.1, -0.1, 0.25], hl: -80, lif: ['leg'], m: 'Minni blæðingar', an: { h: 'Legslíman þykknar og losnar', x: 'Hormón eggjastokkanna byggja slímhúðina upp. Þegar þau falla losnar hún og blæðingar byrja.', b: '551, 552' }, med: { h: 'Þynnri slímhúð', x: 'Það blæðir minna og því er minni hætta á blóðleysi. Blæðingin í hléinu kemur af því að hormónin falla en ekki eftir egglos.', b: '556' } },
    { id: 'vorn', n: 'Vörnin', p: [0.1, 1.1, 0.9], hl: 90, m: 'Hve oft bregst hún?', an: { h: 'Án getnaðarvarnar', x: 'Um 85 af hverjum 100 konum verða þungaðar á einu ári án getnaðarvarnar.', b: '555', r: ['piltruss'] }, med: { h: 'Munar mest um gleymdar töflur', x: 'Ef hún er alltaf tekin rétt verða um 0,3 af 100 þungaðar á ári. Við venjulega notkun segir bókin 1 til 2 af 100 en bandarískar kannanir um 9 af 100.', b: '555', r: ['piltruss'] } },
  ],
  auka: [
    { id: 'bletta', n: 'Blettablæðingar', p: [0, -0.5, 0.8], h: 'Slímhúðin er þunn og óstöðug', x: 'Það getur blætt á milli tíða, einkum á töflum með litlu estrógeni. Blæðingar geta líka orðið sjaldnar eða horfið.', r: ['pil20'] },
    { id: 'almennt', n: 'Ógleði og höfuðverkur', p: MAGI, h: 'Jafn algengt á óvirkum töflum', x: 'Margar konur nefna ógleði, höfuðverk eða eymsli í brjóstum. Í rannsóknum með lyfleysu var þetta ekki marktækt algengara á pillunni.', r: ['pilnocebo'] },
    { id: 'lidan', n: 'Líðan', p: ENNI, h: 'Rannsóknum ber ekki saman', x: 'Í tilraun með 340 konum mældist almenn vellíðan aðeins minni á pillunni en á lyfleysu. Þunglyndiseinkenni voru svipuð. Í danskri skrá byrjuðu fleiri notendur á þunglyndislyfjum en það sannar ekki orsök.', r: ['pillidan', 'pilskov'] },
    { id: 'thyngd', n: 'Þyngd', p: KVID, h: 'Engin mikil áhrif fundust', x: 'Samantekt tilrauna fann ekki að pillan breytti þyngd að ráði. Fáar tilraunir voru þó með lyfleysuhóp.', r: ['pilthyngd'] },
    { id: 'blodtappi', n: 'Blóðtappi í bláæð', p: LAERI, alv: true, tala: 'Um 6 fleiri af 10.000 á ári', hopur: 'Konur 15 til 49 ára í breskum heilsugæsluskrám. Talan á við töflur með levónorgestreli.', rh: ['pilbmj'], h: 'Estrógen eykur storknun', x: 'Í samantekt var áhættan um þreföld til fjórföld miðað við konur sem nota ekki pilluna. Hún er meiri með sumum nýrri prógestínum og með meira estrógeni. Tappinn getur borist til lungna.', b: '556', r: ['pilvte', 'pilbmj'] },
    { id: 'slag', n: 'Heilaslag og hjartadrep', p: HOFUD, alv: true, tala: 'Mjög sjaldgæft hjá ungum konum', hopur: 'Danskar konur 15 til 49 ára, fylgt í 15 ár.', rh: ['pilslag'], h: 'Reykingar auka hættuna mikið', x: 'Áhættan var 0,9 til 2,3 sinnum það sem hún er án pillunnar, eftir skammti estrógens. Hún er miklu meiri hjá konum sem reykja líka. Mígreni og háþrýstingur skipta einnig máli.', b: '556', r: ['pilslag'] },
    { id: 'brjost', n: 'Brjóstakrabbamein', p: [0.45, 3.95, 0.95], alv: true, tala: 'Um 1 fleiri af 7.690 á ári', hopur: 'Danskar konur 15 til 49 ára. Talan á við alla hormónagetnaðarvörn.', rh: ['pilbrjost'], h: 'Lítil aukning sem gengur til baka', x: 'Í breskri rannsókn hvarf aukningin um fimm árum eftir að notkun lauk. Á móti kom minna af krabbameini í legslímu og eggjastokkum.', r: ['pilbrjost', 'pilkrabbi'] },
  ],
  spurn: [
    { q: 'Hver er aðalverkun samsettu pillunnar?', o: ['Hún kemur í veg fyrir egglos', 'Hún drepur sáðfrumur', 'Hún lokar eggjaleiðurunum', 'Hún losar legslímuna daglega'], x: 'Hormónin halda FSH og LH niðri svo LH-toppurinn kemur ekki.', b: '556' },
    { q: 'Hvað gerir prógestín við slímið í leghálsinum?', o: ['Það þykknar', 'Það þynnist', 'Það hverfur', 'Það súrnar og leysist upp'], x: 'Sáðfrumur eiga þá erfiðara með að komast upp í legið.', b: '556', r: ['pilslim'] },
    { q: 'Af hverju lækka FSH og LH á pillunni?', o: ['Heilinn nemur hormónin og dregur úr boðunum', 'Lyfið brýtur FSH og LH niður', 'Eggjastokkarnir hætta að taka við blóði', 'Nýrun skilja þau hraðar út'], x: 'Þetta er neikvæð afturvirkni, eins og í venjulegum tíðahring.', b: '553, 556' },
  ],
}
