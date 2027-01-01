import type { Lyfjagogn } from '../gerd'

export const blodvokvi: Lyfjagogn = {
  id: 'blodvokvi', n: 'Blóðvökvi úr blóðgjöf', efni: 'Ferskfrosinn blóðvökvi (plasma)', flokkur: 'hjarta', lina: 'Mikil blæðing og storkuvandi', litur: '#f0d070',
  systur: [['Cryoprecipitate', 'Pathogen-reduced cryoprecipitate'], '', ['cryostat', 'cryopr']],
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Blóðgjöf í æð', x: 'Blóðvökvi úr blóðgjöfum er gefinn í æð, við mikla blæðingu oft með rauðkornum og blóðflögum.', r: ['proppr'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'hjarta', n: 'Hjartað', h: 'Dreifist um líkamann', x: 'Storkuþættirnir berast með blóðinu.', b: 'Gu 454', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'vefir', n: 'Vefirnir', h: 'Storknun', x: 'Í blóðvökva eru fíbrínógen og aðrir storkuþættir. Trombín breytir fíbrínógeni í fíbrínþræði sem halda blóðflögum og blóðkornum saman í kekki.', b: 'Gu 453, 454', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blaeding', n: 'Mikil blæðing', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 9, m: 'Færri blæddu út', an: { h: 'Fólk blæðir út', x: 'Hjá mikið slösuðum var útblæðing algengasta dánarorsökin fyrsta sólarhringinn.', r: ['proppr'] }, med: { h: 'Jafnt af hverju', x: 'Í rannsókn á mikið slösuðum var blóðvökvi, blóðflögur og rauðkorn gefin í hlutföllunum 1:1:1 eða 1:1:2. Með 1:1:1 dóu færri úr blóðmissi fyrsta sólarhringinn, 9% á móti 15%, en heildardauði var ekki marktækt minni.', r: ['proppr'] } },
    { id: 'fibrin', n: 'Cryoprecipitate', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Bætti ekki lifun', med: { h: 'Gefið snemma', x: 'Þegar slösuðum með mikla blæðingu var gefið mikið af cryoprecipitate snemma dóu 25% á móti 26%. Munurinn var ekki marktækur.', r: ['cryostat'] } },
  ],
  auka: [
    { id: 'blodtappar', n: 'Blóðtappar', p: [0.35, 5.3, 0.6], alv: true, tala: 'Jafn oft', h: 'Enginn munur', x: 'Blóðtappar voru jafn algengir með og án cryoprecipitate, um 13%.', r: ['cryostat'] },
  ],
  spurn: [
    { q: 'Hvað er í blóðvökva en ekki í sermi?', o: ['Fíbrínógen og aðrir storkuþættir', 'Rauðkorn', 'Blóðflögur', 'Ekkert'], x: 'Sermi er vökvinn sem verður eftir þegar blóð storknar.', b: 'Gu 454' },
    { q: 'Hverju fækkaði með hlutföllunum 1:1:1?', o: ['Dauða úr blóðmissi fyrsta sólarhringinn', 'Sýkingum', 'Heilablóðföllum', 'Engu'], x: '9% á móti 15%.', r: ['proppr'] },
  ],
}
