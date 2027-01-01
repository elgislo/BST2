import type { Lyfjagogn } from '../gerd'

export const smokkur: Lyfjagogn = {
  id: 'smokkur', n: 'Smokkur', efni: 'Latex eða annað þunnt efni', flokkur: 'hormon', lina: 'Getnaðarvörn og vörn gegn kynsjúkdómum', litur: '#f0c0d0', stadbundid: 'Smokkurinn ver á staðnum', ekkiBlod: true,
  systur: [['Hetta'], '', ['hettamira']],
  ferd: [
    { id: 'hud', n: 'Kynfærin', h: 'Hindrun', x: 'Smokkur er settur á liminn fyrir samfarir. Hann kemur í veg fyrir að sæði og sýklar berist á milli.', r: ['smokkhiv'], vegur: 'hud', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hiv', n: 'Kynfærin', p: [0.0, 1.05, 0.75], hl: 90, sv: 'blettur', d: 9, m: 'Um 80% færri HIV-smit', an: { h: 'HIV-smit', x: 'Í pörum þar sem annar aðilinn er með HIV smitast hinn oft við samfarir.', r: ['smokkhiv'] }, med: { h: 'Alltaf notaður', x: 'Hjá pörum sem notuðu alltaf smokk smituðust um 1 af 100 á ári, en um 6 af 100 hjá þeim sem notuðu hann aldrei. HIV-smitum fækkaði um 80%.', r: ['smokkhiv'] }, lif: [] },
    { id: 'hetta', n: 'Hetta', p: [0.35, 2.2, 0.9], hl: -70, m: 'Bætti ekki við vörn', med: { h: 'Hetta með smokkum', x: 'Í rannsókn á nær 5000 konum í sunnanverðri Afríku bætti hetta og sleipiefni engu við vörnina sem smokkar veittu gegn HIV.', r: ['hettamira'] }, lif: [] },
  ],
  auka: [
    { id: 'latex', n: 'Aukaverkanir', p: [0.0, 1.05, 0.75], tala: 'Ekki lýst', h: 'Lítið lýst í heimildunum', x: 'Rannsóknirnar sem hér er vísað í segja lítið um aukaverkanir.', r: ['smokkhiv'] },
  ],
  spurn: [
    { q: 'Hve mikið fækkaði HIV-smitum með smokk?', o: ['Um 80%', 'Um 10%', '100%', 'Ekkert'], x: 'Þegar hann var alltaf notaður.', r: ['smokkhiv'] },
    { q: 'Bætti hetta við vörnina gegn HIV?', o: ['Nei', 'Já, tvöfaldaði hana', 'Hún kom í stað smokka', 'Það var ekki rannsakað'], x: 'Konurnar notuðu þó smokka sjaldnar.', r: ['hettamira'] },
  ],
}
