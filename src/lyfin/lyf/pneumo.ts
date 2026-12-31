import type { Lyfjagogn } from '../gerd'

const LYF = '#e8c878'

export const pneumo: Lyfjagogn = {
  id: 'pneumo', n: 'Pneumókokkabóluefni', efni: 'Sykurkeðjur úr hylki pneumókokka, tengdar próteini', serheiti: ['Prevenar 13', 'Synflorix'], flokkur: 'syking', lina: 'Pneumókokkasýkingar', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Sykur á próteini', x: 'Pneumókokkar eru í hylki úr sykurkeðjum. Í sprautunni eru sykurkeðjur úr hylkjum nokkurra gerða, hver um sig tengd próteini.', b: 'Ja 737, 738', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'B-fruma og T-fruma', h: 'Próteinið kallar á hjálp', x: 'B-fruma grípur sykurinn og tekur allt inn, líka próteinið. Hún sýnir hjálpar-T-frumu búta úr próteininu. T-fruman kveikir þá á B-frumunni, sem fer að búa til mótefni gegn sykrinum.', b: 'Ja 737', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'born', n: 'Ung börn', h: 'Af hverju próteinið skiptir máli', x: 'Börn yngri en tveggja ára mynda lítil mótefni gegn sykri einum saman. Próteinið fær T-frumur til að hjálpa, og þá svara líka ung börn.', b: 'Ja 422, 738', vegur: 'frumur', merki: 'Minnisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefni á sykurkeðju', x: 'Mótefnið hefur vasa sem sykurkeðjan passar í. Þegar mótefni þekja hylkið eiga átfrumur auðvelt með að gleypa bakteríuna. Sykurinn er ólíkur milli gerða, svo bóluefnið ver aðeins gegn gerðunum sem eru í því.', b: 'Ja 737', r: ['pneubygg'], an: ['Bara mótefnið', 'Vasinn er tómur. Án mótefna á hylkinu eiga átfrumur erfitt með að ná bakteríunni.', 'Ja 737'], smatt: [['Raunveruleg bygging Fab-hluta mótefnis úr mús með þremur sykrueiningum úr hylki pneumókokka af gerð 3. Mótefnið er úr mús, ekki úr manni.', ['pneubygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'pneumo', teg: 'kyrr', skali: 1, y: 0, litir: ['#a8c0e0', '#2a3a5a', '#dce6f4'], n: ['Mótefni', [0.9, 1.4, 0.4], 60], inn: [LYF, 'Sykurkeðja'], lyf: ['Sykurkeðja hylkisins', 60] },
  ahrif: [
    { id: 'ifarandi', n: 'Blóðsýking', p: [0, 3.5, 0.6], hl: 90, d: 9, m: '80% færri', an: { h: 'Pneumókokkar í blóði', x: 'Í lungum valda pneumókokkar lungnabólgu en í blóði lífshættulegri blóðsýkingu.', b: 'Ja 41' }, med: { h: '80% færri alvarlegar sýkingar', x: 'Hjá börnum yngri en tveggja ára fækkaði alvarlegum sýkingum af gerðunum í bóluefninu um 80%, og af öllum gerðum um 58%. Gögnin koma úr 6 rannsóknum á yfir 113.000 börnum.', r: ['pneucoch'] } },
    { id: 'lungnabolga', n: 'Lungnabólga', p: [0.3, 4.6, 0.6], hl: -90, lif: ['lungu'], d: 7, m: '27% færri', an: { h: 'Algengasta orsökin', x: 'Pneumókokkar eru algengasta orsök lungnabólgu sem fólk fær utan sjúkrahúss.', b: 'Ro 487' }, med: { h: 'Færri lungnabólgur á röntgenmynd', x: 'Hjá ungum börnum fækkaði lungnabólgum sem sáust á röntgenmynd um 27%.', r: ['pneucoch'] } },
    { id: 'aldradir', n: 'Eldra fólk', p: [-0.3, 4.2, 0.6], hl: -90, d: 7, m: '46% færri', med: { h: 'Aðeins gerðirnar í bóluefninu', x: 'Hjá 84.000 manns 65 ára og eldri fækkaði lungnabólgum af gerðunum í bóluefninu um 46%. Lungnabólgum af öllum orsökum fækkaði ekki marktækt.', r: ['pneucap'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Viðbrögð á stungustað', p: [0.85, -2.6, 0.5], tala: 'Algengari', h: 'Fleiri viðbrögð á stungustað', x: 'Viðbrögð á stungustað voru algengari eftir bóluefnið. Alvarleg atvik og dauðsföll voru jafn mörg og eftir lyfleysu.', r: ['pneucap'] },
  ],
  spurn: [
    { q: 'Af hverju er sykurinn í bóluefninu tengdur próteini?', o: ['Svo T-frumur hjálpi og ung börn svari', 'Svo hann leysist betur upp', 'Svo hann drepi bakteríur beint', 'Svo hann endist lengur í ísskáp'], x: 'Börn yngri en tveggja ára svara illa sykri einum saman.', b: 'Ja 738' },
    { q: 'Hvernig hjálpa mótefnin gegn pneumókokkum?', o: ['Átfrumur gleypa bakteríuna auðveldar', 'Þau leysa upp hylkið', 'Þau stöðva eitur', 'Þau loka fyrir öndunarveginn'], x: 'Mótefnin þekja sykurhylkið.', b: 'Ja 737' },
    { q: 'Af hverju ver bóluefnið ekki gegn öllum pneumókokkum?', o: ['Sykurhylkið er ólíkt milli gerða', 'Bakterían breytist á hverju ári', 'Mótefnin endast aðeins í viku', 'Pneumókokkar eru veirur'], x: 'Í bóluefninu eru aðeins sumar gerðir.', b: 'Ja 737' },
  ],
}
