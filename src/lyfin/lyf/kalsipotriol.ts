import type { Lyfjagogn } from '../gerd'

const LYF = '#f6d36b', HUD: [number, number, number] = [2.1, 0.2, 0.5], NYRU: [number, number, number] = [-0.82, 1.75, 0]

export const kalsipotriol: Lyfjagogn = {
  id: 'kalsipotriol', n: 'Kalsípótríól', efni: 'Kalsípótríól', heiti: 'Kalsípótríól', flokkur: 'hud', lina: 'Sóri', litur: LYF, stadbundid: 'Lyfið verkar í húðinni', ekkiBlod: true,
  systur: [['Kalsítríól', 'Takalsítól'], 'RD 363'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borið á skellurnar', x: 'Kalsípótríól er krem eða smyrsl sem er borið á skellurnar. Oft er það notað með sterakremi.', b: 'GG 1813', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Húðfrumurnar', h: 'Viðtaki í kjarnanum', x: 'Lyfið er smíðað eftir virku D-vítamíni. Það sest í D-vítamínviðtakann inni í húðfrumunum og breytir því hvaða gen eru virk. Frumurnar þroskast eðlilegar og bólgan minnkar.', b: 'GG 1813', r: ['kpbygg'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'vefir', n: 'Það sem fer inn', h: 'Lítil áhrif á kalkið', x: 'Lyfið grípur viðtakann jafn fast og virkt D-vítamín, en hefur innan við 1% af áhrifum þess á kalk í blóði. Munurinn liggur í því hvernig líkaminn fer með lyfið.', b: 'GG 1292', vegur: 'vefir', fra: 'virkt', til: 'ovirkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið sest í vasa viðtakans', x: 'Kalsípótríól sest í sama vasa og virkt D-vítamín. Viðtakinn parast þá við annan viðtaka, binst DNA og kveikir á genum sem stjórna þroska húðfrumna og bólgu.', b: 'GG 1813', r: ['kpbygg'], an: ['Húðfrumurnar skipta sér of hratt', 'Í sóra fjölga frumur í húðinni sér of mikið og bólga heldur ferlinu gangandi.', 'RD 89'], smatt: [['Raunveruleg bygging þess hluta viðtakans sem grípur hormónið, úr mönnum, með kalsípótríóli í vasanum.', ['kpbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'kalsipotriol', teg: 'kyrr', skali: 1, y: 0.1, litir: ['#9a8ac8', '#3e3268', '#e0d8f4'], n: ['D-vítamínviðtaki', [0.75, 1.35, 0.4], 60], inn: [LYF, 'Kalsípótríól'], lyf: ['Kalsípótríól', -110] },
  ahrif: [
    { id: 'hud', n: 'Húð', p: HUD, hl: -70, sv: 'blettur', d: 9, m: 'Skellurnar minnka', an: { h: 'Skellur í húðinni', x: 'Í sóra fjölga húðfrumurnar sér of hratt og bólga er í húðinni.', b: 'RD 89, 363' }, med: { h: 'Svipað og sterakrem á líkamanum', x: 'Í samantekt 177 rannsókna með 34.808 manns gerðu kalsípótríól og sambærileg lyf svipað gagn og sterk sterakrem á líkamanum, en minna í hársverðinum. Lyfið og sterakrem saman gerðu meira gagn en hvort eitt og sér.', r: ['kpcoch'] } },
  ],
  auka: [
    { id: 'erting', n: 'Erting og sviði', p: HUD, kort: 'hud', tala: 'Algengara en með sterum', hopur: 'Samanburður við sterk sterakrem', rh: ['kpcoch'], h: 'Húðin í kringum skellurnar ertist', x: 'Sviði og erting voru algengari en með sterakremi. Með sterakremi saman þoldist lyfið jafn vel og sterakremið eitt.', b: 'GG 1813', r: ['kpcoch'] },
    { id: 'ljos', n: 'Aukið ljósnæmi', p: HUD, kort: 'hud', tala: 'Vægt', h: 'Húðin þolir sól verr', x: 'Lyfið getur gert húðina aðeins viðkvæmari fyrir sólarljósi.', b: 'GG 1813' },
    { id: 'kalk', n: 'Of mikið kalk', p: NYRU, kort: 'hud', alv: true, tala: 'Aðeins ef of mikið er borið á', h: 'Nóg fer inn til að hækka kalk', x: 'Ef mjög mikið er notað á viku getur kalk hækkað í blóði og þvagi. Það lagast á nokkrum dögum þegar hætt er.', b: 'GG 1813' },
  ],
  spurn: [
    { q: 'Á hvaða viðtaka verkar kalsípótríól?', o: ['D-vítamínviðtakann', 'Sykursteraviðtakann', 'Histamínviðtakann', 'Insúlínviðtakann'], x: 'Viðtakinn kveikir á genum í húðfrumunum.', b: 'GG 1813' },
    { q: 'Af hverju hækkar kalk í blóði sjaldan af kalsípótríóli?', o: ['Það hefur innan við 1% af áhrifum D-vítamíns á kalkið', 'Það kemst ekki inn í húðina', 'Það binst ekki viðtakanum', 'Nýrun skila því strax'], x: 'Munurinn liggur í því hvernig líkaminn fer með lyfið.', b: 'GG 1292' },
    { q: 'Hvað gerði mest gagn í rannsóknunum?', o: ['Kalsípótríól og sterakrem saman', 'Kalsípótríól eitt', 'Sterakrem eitt', 'Lyfleysa'], x: 'Saman voru þau betri en hvort eitt og sér.', r: ['kpcoch'] },
  ],
}
