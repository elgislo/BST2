import type { Lyfjagogn } from '../gerd'
import { munnur, THVAG } from '../gogn'

const LYF = '#a0b060'

export const succimer: Lyfjagogn = {
  id: 'succimer', n: 'Succimer', efni: 'Succimer (DMSA)', flokkur: 'verkir', lina: 'Blý-, arsen- og kvikasilfurseitrun', litur: LYF,
  systur: [['DMPS'], 'Go 1309; GG 1875'],
  ferd: [
    { ...munnur('Hylki', 'Succimer er tekið inn. Það er skylt dímerkaprólí en má gefa um munn.'), b: 'Go 1309' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer í blóðið', x: 'Lyfið frásogast úr þörmunum og fer í blóðið.', b: 'Go 1309', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: ['dausgorn'] },
    { id: 'nyru', n: 'Nýrun', h: 'Málmurinn fer með þvagi', x: 'Lyfið og málmurinn mynda flókið sem leysist í vatni og fer út með þvaginu.', b: 'Go 1309', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóðið', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], d: 8, m: 'Grípur málminn', med: { h: 'Brennisteinn og súrefni halda málminum', x: 'Blý festist milli brennisteins- og súrefnisatóma í lyfinu, arsen og kvikasilfur milli tveggja brennisteinsatóma.', b: 'Go 1309' } },
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Færir ekki blý í heilann', med: { h: 'Öruggara en eldri lyfin', x: 'Í dýrum flytur succimer hvorki blý né arsen í heilann. Bilið milli virkni og eitrunar er líka breiðara en hjá dímerkaprólí og EDTA.', b: 'Go 1309' } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði og málmbragð', p: [0.35, 2.75, 0.85], tala: 'Algengt', h: 'Í maga og þörmum', x: 'Ógleði, uppköst, vindgangur, niðurgangur og málmbragð í munni koma fyrir hjá 10 til 20 af hverjum 100.', b: 'Go 1311' },
    { id: 'utbrot', n: 'Útbrot', p: [0.6, 1.1, 0.9], tala: 'Kemur fyrir', h: 'Um 4 af hverjum 100', x: 'Útbrot koma stundum. Sjaldan fylgja sár í munni og hiti.', b: 'Go 1311', kort: 'hud' },
    { id: 'hvit', n: 'Færri hvít blóðkorn', p: [0.25, 3.8, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Gengur til baka', x: 'Daufkyrningum getur fækkað. Þess vegna er blóðið mælt meðan lyfið er tekið.', b: 'Go 1311' },
  ],
  spurn: [
    { q: 'Hver er helsti kostur succimers fram yfir dímerkapról?', o: ['Það er tekið inn og er öruggara', 'Það virkar á fleiri málma', 'Það er gefið í vöðva', 'Það fer ekki um nýrun'], x: 'Bilið milli virkni og eitrunar er breiðara.', b: 'Go 1309' },
    { q: 'Hvernig skilar málmurinn sér út?', o: ['Með þvagi, bundinn lyfinu', 'Með hægðum', 'Með svita', 'Með útöndun'], x: 'Flókið leysist í vatni.', b: 'Go 1309' },
  ],
}
