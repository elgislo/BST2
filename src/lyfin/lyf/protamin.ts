import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#a0e8ff'

export const protamin: Lyfjagogn = {
  id: 'protamin', n: 'Prótamín', efni: 'Prótamínsúlfat', flokkur: 'hjarta', lina: 'Mótefni gegn heparíni', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Hægt í æð', x: 'Prótamín er blanda af basískum prótínum úr fiski. Það er gefið hægt í æð.', b: 'GG 858; RD 325', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Í blóðinu hittir það heparínið.'), b: '367; GG 858' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Heparínið bundið', an: { h: 'Heparín er neikvætt hlaðið', x: 'Heparín þynnir blóðið. Ef lífshættuleg blæðing verður þarf að stöðva það hratt.', b: 'GG 858' }, med: { h: 'Jákvætt og neikvætt bindast', x: 'Basíska prótínið binst heparíninu fast og myndar óvirka fléttu. Storkan verður eðlileg á skömmum tíma, til dæmis eftir hjartaaðgerð.', b: 'GG 858; RD 324' } },
    { id: 'lmwh', n: 'Léttheparín', p: [0.25, 3.8, 0.6], hl: -90, lif: [], m: 'Verkar aðeins að hluta', an: { h: 'Stuttar og langar sameindir', x: 'Heparín er blanda af löngum og stuttum keðjum. Léttheparín eru mest stuttar keðjur og fondaparínux enn styttra.', b: 'GG 859' }, med: { h: 'Binst aðeins löngum keðjum', x: 'Prótamín stöðvar léttheparín aðeins að hluta og fondaparínux alls ekki.', b: 'GG 859' } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Ofnæmi', p: [2.1, 0.2, 0.5], kort: 'hud', alv: true, tala: 'Um 1 af 100 sem hafa fengið NPH-insúlín', h: 'Bráðaofnæmi', x: 'NPH-insúlín inniheldur prótamín. Þeir sem hafa fengið það hafa oft myndað mótefni. Fiskofnæmi getur líka aukið hættuna.', b: 'GG 858, 859; RD 325' },
    { id: 'lungu', n: 'Lungnaæðar', p: [0.75, 3.9, 0.4], alv: true, tala: 'Sjaldgæft', h: 'Lungnaæðar dragast saman', x: 'Æðar lungnanna geta dregist saman, hægri slegill gefið eftir og blóðþrýstingur fallið.', b: 'GG 859' },
    { id: 'blaeding', n: 'Of mikið', p: [0.1, 4.05, 0.85], alv: true, tala: 'Ef of mikið er gefið', h: 'Veldur sjálft blæðingu', x: 'Prótamín binst líka blóðflögum og fíbrínógeni. Of mikið getur því þynnt blóðið sjálft.', b: 'GG 858; RD 324' },
  ],
  spurn: [
    { q: 'Hvernig stöðvar prótamín heparín?', o: ['Það binst því og myndar óvirka fléttu', 'Það brýtur það niður', 'Það virkjar antitrombín', 'Það eykur K-vítamín'], x: 'Jákvætt hlaðið prótín binst neikvætt hlöðnu heparíni.', b: 'GG 858' },
    { q: 'Hvers vegna stöðvar prótamín ekki fondaparínux?', o: ['Sameindirnar eru of stuttar', 'Fondaparínux er jákvætt hlaðið', 'Fondaparínux er í töflum', 'Það brotnar of hratt niður'], x: 'Prótamín binst aðeins löngum keðjum.', b: 'GG 859' },
  ],
}
