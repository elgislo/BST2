import type { Lyfjagogn } from '../gerd'

const LYF = '#e0a8c8', GRIND: [number, number, number] = [0, 0.35, 0.7]

export const hpv: Lyfjagogn = {
  id: 'hpv', n: 'HPV-bóluefni', efni: 'Veirulíkar agnir úr L1-próteini HPV', serheiti: ['Gardasil 9', 'Cervarix'], flokkur: 'syking', lina: 'HPV-sýking og leghálskrabbamein', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Agnir sem líkjast veirunni', x: 'Í sprautunni eru agnir úr L1, aðalpróteininu í hylki veirunnar. Þær líkjast veirunni að utan en í þeim er engin veira.', b: 'Ja 726', r: ['hpvbygg'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mikið af mótefnum, lengi', x: 'B-frumur læra að búa til mótefni gegn L1. Mikið myndast af þeim og þau haldast lengi. Mótefnin hindra að veiran sýki þekjuna í leghálsinum.', b: 'Ja 726', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'minni', n: 'Fyrir smit', h: 'Virkar áður en veiran kemur', x: 'Bóluefnið kemur í veg fyrir smit. Hjá konum sem höfðu þegar smitast var vörnin mun minni. Hún var mest hjá þeim sem voru bólusett ung.', r: ['hpvcoch', 'hpvsvi'], vegur: 'frumur', merki: 'Minnisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefni á hylki veirunnar', x: 'Hylki veirunnar er úr fimmundum af L1. Mótefnin setjast á lykkjur sem standa út úr þeim. Lykkjurnar eru ólíkar milli HPV-gerða, svo hvert mótefni ver aðallega gegn einni gerð.', r: ['hpvbygg'], an: ['Ekkert mótefni', 'Veiran sýkir þekjufrumur. Áhættugerðir búa til prótein sem gera p53 og Rb óvirk, svo fruman getur skipt sér stjórnlaust.', 'Ro 202'], smatt: [['Raunveruleg bygging einnar fimmundar úr hylki HPV16 með Fab-hluta mótefnis úr manni sem hafði verið bólusettur.', ['hpvbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'hpv', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#a0b8d8', '#2a3a5a', '#dce6f2'], n: ['L1', [1.1, -0.9, 0.4], 60], inn: ['#a0b8d8', 'Veiruhylki'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'forstig', n: 'Forstig krabbameins', p: GRIND, hl: -90, d: 9, m: '164 í 2 af 10.000', an: { h: 'HPV 16 og 18', x: 'Gerðir 16 og 18 valda um 70% leghálskrabbameina. Krabbameinið byrjar sem frumubreytingar í þekjunni.', b: 'Ja 726; Ro 202' }, med: { h: 'Nær engar frumubreytingar af völdum 16 og 18', x: 'Hjá konum 15 til 26 ára sem voru ósmitaðar við bólusetningu fækkaði alvarlegum frumubreytingum af völdum HPV 16 og 18 úr 164 í 2 á hverjar 10.000. Gögnin koma úr 26 rannsóknum á yfir 73.000 manns.', r: ['hpvcoch'] } },
    { id: 'krabbamein', n: 'Leghálskrabbamein', p: [0.2, 0.6, 0.7], hl: 90, d: 9, m: '88% færri', med: { h: '88% færri ef bólusett fyrir 17 ára', x: 'Í sænskri rannsókn fengu konur sem voru bólusettar fyrir 17 ára aldur 88% færri leghálskrabbamein en óbólusettar. Hjá þeim sem voru bólusettar 17 til 30 ára var fækkunin um helmingur.', r: ['hpvsvi'] } },
    { id: 'vortur', n: 'Vörtur', p: [0, 5.9, 0.7], hl: -90, d: 6, m: 'Gerðir 6 og 11', an: { h: 'Kynfæravörtur og vörtur í barkakýli', x: 'Gerðir 6 og 11 valda kynfæravörtum. Barn getur smitast í fæðingu og fengið vörtur í barkakýlið sem koma aftur og aftur.', b: 'Ro 202, 513' }, med: { h: 'Sum bóluefni ná líka til 6 og 11', x: 'Bóluefni sem verndar gegn gerðum 6 og 11 getur komið í veg fyrir vörtur í barkakýli barna.', b: 'Ro 514' } },
  ],
  auka: [
    { id: 'alvarlegt', n: 'Alvarleg atvik', p: [0, 3.5, 0.6], tala: 'Jafn algeng', h: 'Ekki fleiri alvarleg atvik', x: 'Alvarleg atvik voru jafn algeng eftir bóluefnið og samanburðarefnið, um 670 á hverja 10.000.', r: ['hpvcoch'] },
    { id: 'fosturlat', n: 'Meðganga', p: GRIND, tala: 'Engin aukning', h: 'Fósturlát ekki algengari', x: 'Hjá konum sem urðu þungaðar í rannsóknunum voru fósturlát ekki algengari eftir bóluefnið.', r: ['hpvcoch'] },
  ],
  spurn: [
    { q: 'Úr hverju er HPV-bóluefnið?', o: ['Ögnum úr hylkispróteininu L1', 'Lifandi veiklaðri veiru', 'Erfðaefni veirunnar', 'Óvirku eitri'], x: 'Agnirnar líkjast veirunni að utan en í þeim er engin veira.', b: 'Ja 726' },
    { q: 'Af hverju er best að bólusetja áður en smit verður?', o: ['Það hindrar smit en vörnin er minni eftir smit', 'Það virkar aðeins á börn', 'Mótefnin hverfa á fullorðinsárum', 'Veiran breytist eftir 17 ára aldur'], x: 'Vörnin var mest hjá þeim sem voru bólusett ung.', r: ['hpvcoch', 'hpvsvi'] },
    { q: 'Hvaða HPV-gerðir valda flestum leghálskrabbameinum?', o: ['16 og 18', '6 og 11', '1 og 2', '4 og 7'], x: 'Þær valda um 70% leghálskrabbameina.', b: 'Ja 726' },
  ],
}
