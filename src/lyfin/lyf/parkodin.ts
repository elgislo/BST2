import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { NyttLyf } from '../skra'

export const parkodin: NyttLyf = {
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
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Morfín róar taugafrumuna', x: 'Morfínið sest í viðtakann og G-prótein losnar. Þá myndast minna cAMP, kalsíumgöng lokast og kalíumgöng opnast. Fruman sendir síður boð áfram.', r: ['opmor'], an: ['Líkaminn á sín eigin verkjalyf', 'Endorfín eru taugapeptíð sem líkaminn býr til sjálfur. Þau draga úr verkjum og setjast á sama viðtaka og morfín.', '235', ['opmor']], lykill: [['#ff7d5c', 'Morfín'], ['#ffe27a', 'cAMP']], smatt: 'Raunveruleg bygging μ-ópíóíðviðtakans úr mönnum með morfíni og G-próteini.' },
    { t: 'Taugamótin', g: 'vefur', sena: 'verkjamot', ked: 'verkjamot', h: 'Boðið deyr út í mænunni', x: 'Verkjaboðið kemur enn frá meiðslinu. En taugaendinn losar minna boðefni og næsta fruma svarar síður. Færri boð komast upp til heilans.', r: ['opmor', 'subp'], an: ['Verkurinn skiptir um taugafrumu', 'Boðið kemur eftir fyrstu taugafrumunni inn í mænuna. Þar losar hún boðefni sem kveikir á næstu frumu og hún ber boðið upp til heilans.', '257', ['subp']], lykill: [['#ffd24a', 'Boðefni'], ['#7fe0b0', 'Kalsíum'], ['#b98cff', 'Kalíum'], ['#ff7d5c', 'Morfín']], smatt: 'Boðin eru sýnd miklu hægar en þau eru í raun.' },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  kedjur: { verkjamot: [['Verkjaboð kemur niður í taugaendann.', 'Kalsíumgöng opnast og kalsíum flæðir inn.', 'Blöðrur losa boðefni í taugamótin.', 'Næsta fruma sendir boðið upp til heilans.'], ['Morfín sest á viðtaka beggja vegna taugamótanna.', 'Kalsíumgöng lokast og minna boðefni losnar.', 'Kalíum fer út úr næstu frumu og hún verður treg til að senda boð.', 'Færri verkjaboð ná til heilans.']] },
  mark: { skra: 'morfin', teg: 'orvi', deyfir: true, skali: 0.72, y: 0.8, himna: 1.6, litir: ['#5f8fd0', '#27406f', '#c4dcf6'], n: ['μ-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Morfín', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'verkir', n: 'Verkir', p: [0.1, 7.25, 0.7], hl: 90, lif: ['heili'], m: 'Verkurinn dofnar', an: { h: 'Verkurinn verður til í heilanum', x: 'Boðin berast um mænu og stúku til heilabarkar. Þá finnur þú hvar er sárt.', b: '280' }, med: { h: 'Verkurinn truflar minna', x: 'Morfín breytir því hvernig heilinn upplifir verk. Hann finnst enn en er ekki jafn óþægilegur. Eftir aðgerðir náðu 10 til 15 fleiri af hverjum 100 góðri verkjastillingu þegar kódeíni var bætt við parasetamól.', b: '280', r: ['kodcoch'] } },
    { id: 'ondun', n: 'Öndun', p: [0.05, 6.6, 0.3], hl: -90, sv: 'heilastofn', d: 6, m: 'Öndun getur hægst', an: { h: 'Heilastofninn heldur taktinum', x: 'Taugafrumur í mænukylfu stýra grunntakti öndunar.', b: '446' }, med: { h: 'Takturinn getur orðið of hægur', x: 'Ópíóíðviðtakar eru líka í öndunarstöðvum heilans. Of mikið morfín getur hægt svo á önduninni að það verði lífshættulegt.', r: ['ondop', 'girk'] } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.9, 0.6], hl: -90, lif: ['lifur'], d: 9, m: 'Genin ráða miklu', an: { h: 'Ensímið er misjafnt milli manna', x: 'Genið fyrir CYP2D6 er til í mörgum útgáfum. Sumir hafa ekkert virkt ensím en aðrir óvenju mikið.', r: ['cypreal'] }, med: { h: 'Sama tafla, ólík áhrif', x: 'Um 6 til 7% fólks af evrópskum uppruna mynda nær ekkert morfín og finna þá lítil áhrif af kódeíninu. Um 3% mynda meira morfín en aðrir og eru í meiri hættu á eitrun.', r: ['cypreal', 'cpic'] } },
    { id: 'tharmar', n: 'Þarmar', p: [0.1, 1, 0.9], hl: 90, lif: ['asgorn', 'dausgorn'], d: 9, m: 'Þarmar hægja á sér', an: { h: 'Þarmarnir hafa eigið taugakerfi', x: 'Það stýrir hreyfingum þarmanna og hve mikill vökvi seytist út í þá.', b: '224, 457' }, med: { h: 'Minni hreyfing og harðari hægðir', x: 'Viðtakar fyrir morfín eru um allan meltingarveginn. Þegar kveikt er á þeim minnkar hreyfingin, minna seytist út og meira vatn sogast úr hægðunum.', r: ['oic'] } },
  ],
  spurn: [
    { q: 'Hvað gerir lifrin við hluta af kódeíninu?', o: ['Breytir því í morfín', 'Breytir því í parasetamól', 'Breytir því í endorfín', 'Geymir það í glýkógeni'], x: 'Ensímið CYP2D6 sér um það. Morfínið slær svo á verkinn.', r: ['cpic'] },
    { q: 'Hvað gerist í taugamótunum þegar morfín sest á viðtakana?', o: ['Minna boðefni losnar', 'Meira kalsíum flæðir inn', 'Taugin slitnar', 'Boðefnið brotnar hraðar niður'], x: 'Kalsíumgöngin lokast, svo færri blöðrur losa boðefni sitt.', r: ['opmor'] },
    { q: 'Hvers vegna verkar kódeín misvel á fólk?', o: ['Virkni CYP2D6 er misjöfn milli manna', 'Maginn er misstór', 'Sumir hafa enga verkjanema', 'Blóðflokkar skipta máli'], x: 'Þeir sem hafa ekkert virkt ensím mynda nær ekkert morfín.', r: ['cypreal', 'cpic'] },
  ],
}
