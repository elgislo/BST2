import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const LYF = '#b0d8d0'

export const hlaupabola: Lyfjagogn = {
  id: 'hlaupabola', n: 'Bóluefni gegn hlaupabólu', efni: 'Lifandi veikluð hlaupabóluveira', serheiti: ['Varivax', 'ProQuad (með MMR)'], flokkur: 'syking', lina: 'Hlaupabóla', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Lifandi en veikluð veira', x: 'Í sprautunni er hlaupabóluveira sem hefur verið veikluð svo hún veldur ekki sjúkdómi hjá heilbrigðum. Bóluefnið er yfirleitt gefið eins til tveggja ára börnum, stundum saman við MMR.', b: 'Ja 730, 733', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni gegn glýkópróteinum', x: 'Veiklaða veiran fjölgar sér lítillega. B-frumur læra að búa til mótefni gegn próteinum á hjúpi hennar, meðal annars glýkópróteini B.', b: 'Ja 733', r: ['hlaupbygg'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'taug', n: 'Taugahnoðin', h: 'Veiran sem felur sig', x: 'Eftir hlaupabólu leynist veiran í taugahnoðum við mænuna alla ævi. Vakni hún síðar fer hún eftir tauginni út í húðina og veldur ristli.', b: 'Ja 572; Ro 828', vegur: 'frumur', merki: 'Taugahnoð', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefni stöðvar samrunann', x: 'Glýkóprótein B lætur hjúp veirunnar renna saman við himnu frumunnar svo veiran kemst inn. Mótefnið á myndinni sest á hluta þess sem er nauðsynlegur fyrir samrunann og hlutleysir veiruna.', r: ['hlaupbygg'], an: ['Ekkert mótefni', 'Glýkóprótein B bræðir veiruna saman við frumuna. Sýktar frumur í húðinni renna líka saman í stórar frumur með marga kjarna.', 'Ro 311'], smatt: [['Raunveruleg bygging glýkópróteins B úr hlaupabóluveirunni (þrjú eintök) með breytilegum hluta mótefnisins 93k úr manni.', ['hlaupbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'hlaupabola', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#d8a0a0', '#5a2a2a', '#f2dcdc'], n: ['Glýkóprótein B', [1.1, -0.9, 0.4], 60], inn: ['#d8a0a0', 'Veira'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'hlaupabola', n: 'Hlaupabóla', p: [0.35, 4.3, 0.75], hl: -90, d: 9, m: '95% vörn', an: { h: 'Blöðrur um allan líkamann', x: 'Veiran drepur frumur beint og veldur útbrotum með blöðrum á húðinni.', b: 'Ja 41; Ro 311' }, med: { h: '95% vörn í 10 ár', x: 'Í rannsókn á 2.279 börnum kom bóluefni með hlaupabóluveiru í veg fyrir 95% hlaupabólutilfella á 10 árum eftir tvær sprautur.', r: ['mmrcoch'] } },
    { id: 'ristill', n: 'Ristill', p: [-0.4, 2.6, 0.75], hl: 90, d: 6, m: '78% færri hjá börnum', an: { h: 'Veiran vaknar', x: 'Veiran leynist í taugahnoðum og getur vaknað við streitu eða bælt ónæmiskerfi. Þá koma sársaukafull útbrot á því húðsvæði sem taugin nær til.', b: 'Ja 572; Ro 828' }, med: { h: 'Færri börn fá ristil', x: 'Í rannsókn á yfir 6 milljónum barna fengu bólusett börn ristil 78% sjaldnar en óbólusett, 38 á móti 170 á hver 100.000 ár.', r: ['hlaupristill'] } },
  ],
  auka: [
    { id: 'krampi', n: 'Hitakrampi', p: HOFUD, tala: '1 af 1150 til 1700', h: 'Hitakrampi um tveimur vikum eftir', x: 'MMR-bóluefni, líka þau sem innihalda hlaupabóluveiru, geta valdið hitakrampa hjá ungum börnum. Áætlað er að einn komi á hverjar 1150 til 1700 sprautur.', r: ['mmrcoch'] },
    { id: 'onaemi', n: 'Bælt ónæmiskerfi', p: [0, 3.5, 0.6], alv: true, tala: 'Hjá fáum', h: 'Lifandi veira getur sýkt', x: 'Lifandi bóluefni geta valdið alvarlegri sýkingu hjá fólki með bælt ónæmiskerfi.', b: 'Ja 730, 733' },
  ],
  spurn: [
    { q: 'Hvað er í bóluefninu gegn hlaupabólu?', o: ['Lifandi veikluð veira', 'Dauðar bakteríur', 'Óvirkt eitur', 'mRNA'], x: 'Hún fjölgar sér lítillega en veldur ekki sjúkdómi hjá heilbrigðum.', b: 'Ja 733' },
    { q: 'Hvar leynist hlaupabóluveiran eftir sýkingu?', o: ['Í taugahnoðum við mænuna', 'Í lifrinni', 'Í beinmergnum', 'Í nýrunum'], x: 'Þaðan getur hún vaknað og valdið ristli.', b: 'Ja 572; Ro 828' },
    { q: 'Hvað gerir glýkóprótein B?', o: ['Bræðir hjúp veirunnar saman við frumuna', 'Afritar erfðaefni veirunnar', 'Drepur T-frumur', 'Brýtur niður mótefni'], x: 'Mótefnið á myndinni stöðvar það.', r: ['hlaupbygg'] },
  ],
}
