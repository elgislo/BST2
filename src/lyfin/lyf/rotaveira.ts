import { KVID } from '../aukaverkanir'
import { SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#f0b8a0'

export const rotaveira: Lyfjagogn = {
  id: 'rotaveira', n: 'Rótaveirubóluefni', efni: 'Lifandi veiklaðar rótaveirur, gefnar um munn', serheiti: ['Rotarix', 'RotaTeq'], flokkur: 'syking', lina: 'Rótaveirusýking', litur: LYF,
  ferd: [
    { id: 'munnur', n: 'Munnurinn', h: 'Dropar, ekki sprauta', x: 'Bóluefnið er lifandi veikluð rótaveira sem ungbörn fá í munninn, ekki með sprautu.', r: ['rotalif'], vegur: 'munnur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'tharmar', n: 'Þarmarnir', h: 'Sama leið og veiran', x: 'Rótaveira sýkir þekjufrumur þarmanna. Bóluefnið fer sömu leið, svo ónæmiskerfið kynnist veirunni þar sem hún ræðst á.', b: 'Ja 506; Ro 586', r: ['rotalif'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni gegn VP7', x: 'VP7 er prótein í ytra lagi veirunnar og helsta skotmark verndandi mótefna. B-frumur læra að búa til mótefni gegn því.', r: ['rotabygg'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefnið heldur hylkinu saman', x: 'Þrjú VP7 mynda þrennu sem kalsíum heldur saman. Mótefnið sest yfir samskeytin og festir þrennuna. Þá getur veiran ekki losað sig við ytra lagið og kemst ekki inn í frumuna.', r: ['rotabygg'], an: ['Ekkert mótefni', 'Þegar veiran fer inn í frumu missir hún kalsíumið. Þá dettur VP7-þrennan í sundur, næsta prótein breytir lögun og veiran kemst inn.', undefined, ['rotabygg']], smatt: [['Raunveruleg bygging eins VP7 af þremur, úr rótaveiru úr apa, með Fab-hluta hlutleysandi mótefnis úr mús.', ['rotabygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'rotaveira', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#90c0a8', '#1e4a38', '#d6ece2'], n: ['VP7', [1.1, -0.9, 0.4], 60], inn: ['#90c0a8', 'Veira'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'nidurgangur', n: 'Rótaveirusýking', p: KVID, hl: 90, lif: SMA, d: 9, m: '90 til 96% vörn', an: { h: 'Algengasta orsök alvarlegs niðurgangs hjá börnum', x: 'Rótaveira sýkir um 140 milljónir á ári og veldur um milljón dauðsföllum. Hún drepur þroskaðar þekjufrumur í þörmunum, svo næringin frásogast verr og vökvi tapast.', b: 'Ro 585, 586' }, med: { h: '90 til 96% færri alvarleg tilfelli', x: 'Í löndum þar sem fá börn deyja komu bóluefnin í veg fyrir 90 til 96% alvarlegra rótaveirusýkinga á tveimur árum. Þar sem mörg börn deyja var vörnin 35 til 44%.', r: ['rotacoch'] } },
    { id: 'allur', n: 'Allur alvarlegur niðurgangur', p: [0.3, 1.6, 0.9], hl: -90, d: 7, m: '51% færri', med: { h: 'Helmingi færri', x: 'Alvarlegum niðurgangi af öllum orsökum fækkaði um 51% hjá börnum sem fengu Rotarix í löndum þar sem fá börn deyja.', r: ['rotacoch'] } },
  ],
  auka: [
    { id: 'garnasmokun', n: 'Garnasmokun', p: KVID, tala: 'Mjög sjaldgæf', h: 'Ekki meiri hætta fannst', x: 'Garnasmokun var sjaldgæf og hætta á henni jókst ekki marktækt. Alvarleg atvik voru ekki fleiri en eftir lyfleysu.', r: ['rotacoch'] },
  ],
  spurn: [
    { q: 'Hvernig er rótaveirubóluefni gefið?', o: ['Í munninn', 'Í vöðva', 'Í nefið', 'Í æð'], x: 'Það fer sömu leið og veiran sjálf.', r: ['rotalif'] },
    { q: 'Hvernig stöðvar mótefnið gegn VP7 veiruna?', o: ['Það heldur ytra laginu saman', 'Það drepur þarmafrumur', 'Það leysir upp veiruna', 'Það bindur kalsíum úr blóðinu'], x: 'Veiran getur þá ekki losað sig við ytra lagið.', r: ['rotabygg'] },
    { q: 'Af hverju veldur rótaveira niðurgangi?', o: ['Hún drepur þroskaðar þekjufrumur í þörmunum', 'Hún losar eitur í blóðið', 'Hún stíflar gallganga', 'Hún eyðir rauðum blóðkornum'], x: 'Næringin frásogast verr og vökvi tapast.', b: 'Ro 586' },
  ],
}
