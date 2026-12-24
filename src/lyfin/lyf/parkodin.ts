import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD, MAGI, KVID, ENNI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const OPI = 'Fólk með langvinna verki sem tók ópíóíðalyf í töflum. Tölurnar eiga við slík lyf í heild, ekki kódeín eitt.'

export const parkodin: Lyfjagogn = {
  id: 'parkodin', n: 'Parkódín', efni: 'Kódeín og parasetamól', flokkur: 'verkir', lina: 'Verkir', litur: '#ff7d5c', form: { forlyf: 'Kódeín', virkt: 'Morfín', ovirkt: 'Óvirkt efni' },
  ferd: [
    munnur('Tvö lyf í einni töflu', 'Taflan inniheldur kódeín og parasetamól. Hér fylgjum við kódeíninu. Parasetamól á sinn eigin kafla.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Kódeínið fer í blóðið', x: 'Það frásogast úr smáþörmunum og fer með portæð beint til lifrarinnar.', b: '396', vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Hér verður morfín til', x: 'Kódeín er forlyf. Ensímið CYP2D6 í lifrinni breytir allt að 10% af því í morfín, og það er morfínið sem slær á verkinn.', r: ['kodumb', 'cpic'], vegur: 'lifur', fra: 'forlyf', til: 'virkt', hlut: 0.1, lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili og mæna', h: 'Morfínið finnur viðtakana', x: 'Viðtakar fyrir morfín eru í taugafrumum sem bera verkjaboð, bæði í mænu og heila.', r: ['opmor'], vegur: 'heili', merki: 'Heili og mæna', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Lifrin festir glúkúrónsýru við mest af kódeíninu, um 60 til 80%. Þannig bundið fer það út með þvagi.', r: ['kodumb'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Morfín róar taugafrumuna', x: 'Morfínið sest í viðtakann og G-prótein losnar. Þá myndast minna cAMP, kalsíumgöng lokast og kalíumgöng opnast. Fruman sendir síður boð áfram.', r: ['opmor'], an: ['Líkaminn á sín eigin verkjalyf', 'Endorfín eru taugapeptíð sem líkaminn býr til sjálfur. Þau draga úr verkjum og setjast á sama viðtaka og morfín.', '235', ['opmor']], lykill: [['#ff7d5c', 'Morfín'], ['#ffe27a', 'cAMP']], smatt: 'Raunveruleg bygging μ-ópíóíðviðtakans úr mönnum með morfíni og G-próteini.' },
    { t: 'Taugamótin', g: 'vefur', sena: 'Verkjamot', horn: { fra: [2.4, 1.6, 15], a: [0.45, -0.1, 0] }, ked: 'verkjamot', h: 'Boðið deyr út í mænunni', x: 'Verkjaboðið kemur enn frá meiðslinu. En taugaendinn losar minna boðefni og næsta fruma svarar síður. Færri boð komast upp til heilans.', r: ['opmor', 'subp'], an: ['Verkurinn skiptir um taugafrumu', 'Boðið kemur eftir fyrstu taugafrumunni inn í mænuna. Þar losar hún boðefni sem kveikir á næstu frumu og hún ber boðið upp til heilans.', '257', ['subp']], lykill: [['#ffd24a', 'Boðefni'], ['#7fe0b0', 'Kalsíum'], ['#b98cff', 'Kalíum'], ['#ff7d5c', 'Morfín']], smatt: 'Boðin eru sýnd miklu hægar en þau eru í raun.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { verkjamot: [['Verkjaboð kemur niður í taugaendann.', 'Kalsíumgöng opnast og kalsíum flæðir inn.', 'Blöðrur losa boðefni í taugamótin.', 'Næsta fruma sendir boðið upp til heilans.'], ['Morfín sest á viðtaka beggja vegna taugamótanna.', 'Kalsíumgöng lokast og minna boðefni losnar.', 'Kalíum fer út úr næstu frumu og hún verður treg til að senda boð.', 'Færri verkjaboð ná til heilans.']] },
  mark: { skra: 'morfin', teg: 'orvi', deyfir: true, skali: 0.72, y: 0.8, himna: 1.6, litir: ['#5f8fd0', '#27406f', '#c4dcf6'], n: ['μ-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Morfín', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'verkir', n: 'Verkir', p: [0.1, 7.25, 0.7], hl: 90, lif: ['heili'], m: 'Verkurinn dofnar', an: { h: 'Verkurinn verður til í heilanum', x: 'Boðin berast um mænu og stúku til heilabarkar. Þá finnur þú hvar er sárt.', b: '280' }, med: { h: 'Verkurinn truflar minna', x: 'Morfín breytir því hvernig heilinn upplifir verk. Hann finnst enn en er ekki jafn óþægilegur. Eftir aðgerðir náðu 10 til 15 fleiri af hverjum 100 góðri verkjastillingu þegar kódeíni var bætt við parasetamól.', b: '280', r: ['kodcoch'] } },
    { id: 'ondun', n: 'Öndun', p: [0.05, 6.6, 0.3], hl: -90, sv: 'heilastofn', d: 6, m: 'Öndun getur hægst', an: { h: 'Heilastofninn heldur taktinum', x: 'Taugafrumur í mænukylfu stýra grunntakti öndunar.', b: '446' }, med: { h: 'Takturinn getur orðið of hægur', x: 'Ópíóíðviðtakar eru líka í öndunarstöðvum heilans. Of mikið morfín getur hægt svo á önduninni að það verði lífshættulegt.', r: ['ondop', 'girk'] } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.9, 0.6], hl: -90, lif: ['lifur'], d: 9, m: 'Genin ráða miklu', an: { h: 'Ensímið er misjafnt milli manna', x: 'Genið fyrir CYP2D6 er til í mörgum útgáfum. Sumir hafa ekkert virkt ensím en aðrir óvenju mikið.', r: ['cypreal'] }, med: { h: 'Sama tafla, ólík áhrif', x: 'Um 6 til 7% fólks af evrópskum uppruna mynda nær ekkert morfín og finna þá lítil áhrif af kódeíninu. Um 3% mynda meira morfín en aðrir og eru í meiri hættu á eitrun.', r: ['cypreal', 'cpic'] } },
    { id: 'tharmar', n: 'Þarmar', p: [0.1, 1, 0.9], hl: 90, lif: ['asgorn', 'dausgorn'], d: 9, m: 'Þarmar hægja á sér', an: { h: 'Þarmarnir hafa eigið taugakerfi', x: 'Það stýrir hreyfingum þarmanna og hve mikill vökvi seytist út í þá.', b: '224, 457' }, med: { h: 'Minni hreyfing og harðari hægðir', x: 'Viðtakar fyrir morfín eru um allan meltingarveginn. Þegar kveikt er á þeim minnkar hreyfingin, minna seytist út og meira vatn sogast úr hægðunum.', r: ['oic'] } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði', p: MAGI, ley: 6, lyf: 21, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Morfín getur kveikt á uppköstum', x: 'Stöð í mænukylfunni stýrir uppköstum og morfín er eitt þeirra lyfja sem geta örvað hana. Í rannsókn á fólki með slitgigt í mjöðm fengu 87% aukaverkun fyrstu vikuna á kódeíni með parasetamóli en 38% á parasetamóli einu.', b: '467', r: ['kodslit'] },
    { id: 'haegd', n: 'Hægðatregða', p: KVID, ley: 5, lyf: 15, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Þarmarnir hreyfast minna', x: 'Hægðirnar eru lengur í ristlinum og meira vatn sogast úr þeim. Þá verða þær þurrar og harðar.', b: '479', r: ['oic'] },
    { id: 'syfja', n: 'Syfja', p: ENNI, ley: 4, lyf: 14, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Róar fleira en verkina', x: 'Viðtakar fyrir morfín eru víða í heilanum og áhrifin ná því ekki bara til verkja.', r: ['opmor'] },
    { id: 'svimi', n: 'Svimi', p: HOFUD, ley: 5, lyf: 14, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Þrefalt algengari en á lyfleysu', x: 'Svimi var meðal þeirra einkenna sem fólk nefndi oftast þegar kódeíni var bætt við parasetamól.', r: ['kodslit'] },
    { id: 'kladi', n: 'Kláði', p: [-0.4, 3.6, 0.9], ley: 2, lyf: 13, heiti: 'Ópíóíðalyf', hopur: OPI, rh: ['moore05'], h: 'Þekkt við ópíóíðalyf', x: 'Um 13 af hverjum 100 fundu fyrir kláða í rannsóknunum þar sem spurt var um hann.', r: ['moore05'] },
    { id: 'avani', n: 'Þol og ávani', p: HOFUD, kort: 'verkir', h: 'Líkaminn venst lyfinu', x: 'Við reglulega notkun aðlagast taugafrumurnar og lyfið verkar minna en áður. Það kallast þol. Líkaminn verður líka háður lyfinu og þá koma fráhvarfseinkenni ef því er hætt snögglega.', r: ['frahvarf', 'opmor'] },
    { id: 'ondun', n: 'Hæg öndun', p: [0.05, 6.5, 0.5], alv: true, kort: 'ondun', h: 'Sjaldgæft en getur verið lífshættulegt', x: 'Hættan er meiri hjá þeim sem mynda óvenju mikið morfín úr kódeíni. Vegna þessa á ekki að nota kódeín handa börnum yngri en 12 ára í löndum Evrópusambandsins.', r: ['cpic', 'kodbarn'] },
    { id: 'lifur', n: 'Lifrarskemmd', p: [-0.6, 2.9, 0.7], alv: true, kort: 'lifur', h: 'Hættan kemur frá parasetamólinu', x: 'Parasetamól er líka í töflunni. Of stór skammtur af því skemmir lifrina, þótt engin einkenni sjáist í byrjun.', r: ['ramach', 'mazal'] },
  ],
  spurn: [
    { q: 'Hvað gerir lifrin við hluta af kódeíninu?', o: ['Breytir því í morfín', 'Breytir því í parasetamól', 'Breytir því í endorfín', 'Geymir það í glýkógeni'], x: 'Ensímið CYP2D6 sér um það. Morfínið slær svo á verkinn.', r: ['cpic'] },
    { q: 'Hvað gerist í taugamótunum þegar morfín sest á viðtakana?', o: ['Minna boðefni losnar', 'Meira kalsíum flæðir inn', 'Taugin slitnar', 'Boðefnið brotnar hraðar niður'], x: 'Kalsíumgöngin lokast, svo færri blöðrur losa boðefni sitt.', r: ['opmor'] },
    { q: 'Hvers vegna verkar kódeín misvel á fólk?', o: ['Virkni CYP2D6 er misjöfn milli manna', 'Maginn er misstór', 'Sumir hafa enga verkjanema', 'Blóðflokkar skipta máli'], x: 'Þeir sem hafa ekkert virkt ensím mynda nær ekkert morfín.', r: ['cypreal', 'cpic'] },
  ],
}
