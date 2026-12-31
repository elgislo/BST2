import type { Lyfjagogn } from '../gerd'

const LYF = '#f4e6a8', ANDLIT: [number, number, number] = [0.3, 6.35, 0.95], KINN: [number, number, number] = [-0.3, 6.35, 0.95]

export const hydrokortison: Lyfjagogn = {
  id: 'hydrokortison', n: 'Hýdrókortisónkrem', efni: 'Hýdrókortisón', flokkur: 'hud', lina: 'Exem og kláði', litur: LYF, stadbundid: 'Kremið verkar þar sem það er borið á', ekkiBlod: true,
  systur: [['Betametasón', 'Klóbetasól'], 'RD 363'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borið á húðina', x: 'Kremið er borið þunnt á bólgnu húðina. Húðin er misþykk eftir líkamshlutum og hleypir sterunum misvel í gegn.', b: 'RD 366, 367', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'inni', n: 'Í húðinni', h: 'Inn í frumurnar', x: 'Hýdrókortisón er sama efni og kortisól úr nýrnahettunum. Það smýgur gegnum frumuhimnur í húðinni. Lítið fer út í blóðið og það skiptir sjaldan máli.', b: 'RD 367; 308', vegur: 'hud', merki: 'Í húðinni', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Kortisól í vasa viðtakans', x: 'Viðtakinn með hormóninu fer inn í kjarnann og dregur úr lestri bólgugena. Mastfrumur losa minna af bólguboðum og færri hvít blóðkorn koma á staðinn.', b: 'RD 367; 308', r: ['hcbygg'], an: ['Húðin bólgnar', 'Mastfrumur losa bólguboð og hvít blóðkorn streyma að. Húðin verður rauð og klæjar.', 'RD 367; 170'], smatt: [['Raunveruleg bygging hormónabindihluta sykursteraviðtakans úr mönnum með kortisóli. Hýdrókortisón er sama efni.', ['hcbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'hydrokortison', teg: 'stera', skali: 0.66, y: 0.95, litir: ['#7f9bd6', '#36477f', '#cbd8f4'], n: ['Sykursteraviðtaki', [-1.3, 1.5, 0.6], -60], inn: ['#ff8f7a', 'RNA fer út'], lyf: ['Hýdrókortisón', 60] },
  ahrif: [
    { id: 'exem', n: 'Exem', p: ANDLIT, hl: 90, sv: 'blettur', d: 6, m: 'Minni bólga', an: { h: 'Rauð húð með kláða', x: 'Í exemi losa ónæmisfrumur í húðinni bólguboð, svo húðin roðnar og klæjar.', b: 'RD 367' }, med: { h: 'Vægur steri', x: 'Hýdrókortisón er í vægasta flokki sterakrema. Í samantekt urðu 34 af 100 góð eða betri á vægum stera, en 52 af 100 á meðalsterkum.', r: ['hcexem'] } },
    { id: 'aedar', n: 'Æðar í húð', p: KINN, hl: -90, sv: 'blettur', d: 6, m: 'Húðin fölnar', an: { h: 'Æðar víkka í bólgu', x: 'Meira blóð streymir um bólgna húð og hún roðnar.', b: '170' }, med: { h: 'Æðarnar þrengjast', x: 'Sterar þrengja æðar í húðinni svo hún fölnar. Ekki er vitað hvernig.', b: 'RD 367' } },
  ],
  auka: [
    { id: 'thynning', n: 'Þynnri húð', p: ANDLIT, kort: 'exem', tala: '26 af 2266', hopur: 'Í 22 rannsóknum á exemi. Flest tilfellin voru af sterkari sterum, 2 af vægum.', rh: ['hcexem'], h: 'Sterar brjóta niður vef', x: 'Við langa notkun getur húðin þynnst, slit komið fram og litlar æðar sést. Það gengur aðeins að hluta til baka.', b: 'RD 367' },
    { id: 'bakslag', n: 'Bakslag ef hætt er snöggt', p: KINN, kort: 'aedar', tala: 'Tíðni ekki gefin upp', h: 'Viðtökum hefur fækkað', x: 'Ef hætt er skyndilega getur exemið komið aftur verra en áður. Talið er að viðtökum í húðinni fækki á meðan kremið er notað.', b: 'RD 367' },
    { id: 'syking', n: 'Sýking breiðist út', p: ANDLIT, kort: 'exem', alv: true, tala: 'Tíðni ekki gefin upp', h: 'Ónæmisvörnin dvínar', x: 'Sterar bæla ónæmiskerfið í húðinni, svo sýking á staðnum getur breiðst út.', b: 'RD 367' },
  ],
  spurn: [
    { q: 'Hvaða efni úr líkamanum er hýdrókortisón?', o: ['Kortisól', 'Adrenalín', 'Insúlín', 'Histamín'], x: 'Nýrnahetturnar mynda það.', b: 'RD 367' },
    { q: 'Hvar er viðtakinn sem hýdrókortisón sest á?', o: ['Inni í frumunni', 'Utan á frumuhimnunni', 'Í blóðinu', 'Í hársekknum'], x: 'Hann fer síðan inn í kjarnann.', b: '308' },
    { q: 'Hvað getur gerst við langa notkun sterakrems?', o: ['Húðin þynnist', 'Húðin þykknar', 'Hár vex hraðar', 'Húðin dökknar'], x: 'Slit og litlar æðar geta líka komið fram.', b: 'RD 367' },
    { q: 'Af hverju getur exemið versnað ef kreminu er hætt snögglega?', o: ['Viðtökum í húðinni hefur fækkað', 'Kremið skilur eftir ofnæmisvaka', 'Húðin framleiðir meira kortisól', 'Bakteríur fjölga sér í kreminu'], x: 'Þá svarar húðin illa kortisóli líkamans um tíma.', b: 'RD 367' },
  ],
}
