import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA } from '../gogn'

const LYF = '#8fd0ff', LIFUR: [number, number, number] = [-0.6, 2.7, 0.75]

export const folinsyra: Lyfjagogn = {
  id: 'folinsyra', n: 'Fólínsýra', efni: 'Fólínsýra (B9-vítamín)', flokkur: 'hjarta', lina: 'Fólatskortur og meðganga', litur: LYF,
  systur: [['Kalsíumfólínat'], 'RD 337'],
  ferd: [
    { ...munnur('Tafla með fólínsýru', 'Fólínsýra er tilbúið form af B-vítamíninu fólati.'), b: 'RD 337' },
    { id: 'tharmar', n: 'Smáþarmar', h: 'Tekin upp í smáþörmunum', x: 'Sjúkdómar í smáþörmum trufla upptökuna og eru algeng orsök fólatskorts.', b: 'RD 337; GG 1093', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Í blóðinu er fólat með metýlhóp. Það er óvirkt þangað til B12-vítamín tekur hópinn af inni í frumunum.'), b: 'RD 337' },
    { id: 'mergur', n: 'Beinmergur', h: 'Dælt inn í frumurnar', x: 'Frumur í beinmerg og lifur flytja fólat virkt inn. Þar fær það hala úr glútamínsýrum og verður eftir.', b: 'RD 337', vegur: 'vefir', merki: 'Beinmergur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'Hringrás um gallið', x: 'Lifrin sendir fólat út í gallið og þarmarnir taka það upp aftur. Áfengi truflar þessa hringrás.', b: 'GG 1093', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'DHFR virkjar fólínsýruna', x: 'Fólínsýra gerir ekkert eins og hún kemur. Ensímið DHFR breytir henni í tveimur skrefum í virkt fólat. Frumur nota það til að smíða týmidín, einn af byggingarsteinum DNA.', b: 'RD 337; GG 1088; Gu 417', r: ['folbygg'], an: ['Fólat kemur úr fæðunni', 'Lifur og grænt grænmeti eru rík af fólati. Þörfin eykst mikið á meðgöngu.', 'RD 337'], smatt: [['Raunveruleg bygging DHFR úr mönnum með fólínsýru í virka setinu. Metótrexat sest í sama sæti og stíflar ensímið.', ['folbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'folinsyra', teg: 'kyrr', skali: 1, y: 0.1, litir: ['#c08a5c', '#6a3e22', '#f0d4b4'], n: ['DHFR', [0.75, 1.35, 0.4], 60], inn: [LYF, 'Fólínsýra'], lyf: ['Fólínsýra', -110] },
  ahrif: [
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], d: 9, m: 'Eðlileg blóðkorn', an: { h: 'Stór og veikbyggð blóðkorn', x: 'Án fólats tefst DNA-smíðin og kjarninn nær ekki að skipta sér. Rauðu blóðkornin verða stór og brothætt og lifa aðeins þriðjung til helming af eðlilegum tíma.', b: 'Gu 417; RD 337' }, med: { h: 'Mergurinn smíðar DNA aftur', x: 'Frumurnar ná að skipta sér eðlilega. Fólínsýra lagar líka blóðið við B12-skort, en ekki taugarnar.', b: 'RD 337' } },
    { id: 'medganga', n: 'Á meðgöngu', p: [0, -0.3, 0.9], hl: 90, d: 8, m: 'Færri taugapípugallar', an: { h: 'Taugapípan lokast snemma', x: 'Heilinn og mænan myndast úr taugapípu snemma á meðgöngu. Ef fólat skortir getur hún lokast illa.', b: 'RD 337; 570' }, med: { h: 'Um 70% færri gallar', x: 'Daglega fólínsýru fyrir getnað og snemma á meðgöngu. Fimm rannsóknir með 6.708 fæðingum.', r: ['folntd'] } },
    { id: 'lifur', n: 'Lifur', p: LIFUR, hl: -90, lif: ['lifur'], d: 8, m: 'Forðinn fyllist', an: { h: 'Áfengi tæmir forðann', x: 'Áfengi skaðar lifrarfrumur og truflar hringrás fólats um gallið. Þetta er algengasta orsök fólatskorts með stórum blóðkornum.', b: 'GG 1093, 1094' }, med: { h: 'Skorturinn lagast fljótt', x: 'Fólatskortur af þessu tagi er sá sem auðveldast er að laga. Oft dugar líka að borða eðlilega aftur.', b: 'GG 1094' } },
  ],
  auka: [
    { id: 'b12', n: 'Felur B12-skort', p: [0, 6.6, 0.2], alv: true, tala: 'Á við þá sem skortir B12', h: 'Blóðið lagast en taugarnar ekki', x: 'Fólínsýra getur lagað blóðleysi af B12-skorti. Þá getur taugaskemmd af skortinum versnað án þess að eftir sé tekið. Því þarf að vita hvort vítamínið vantar.', b: 'RD 337; GG 1091' },
    { id: 'annad', n: 'Aðrar aukaverkanir', p: [0, -0.3, 0.9], tala: 'Ekki þekktar', h: 'Líkaminn þolir mikið', x: 'Jafnvel mikið magn veldur yfirleitt engum aukaverkunum. Í yfirliti frá 2023 tengdist fólínsýra á meðgöngu hvorki einhverfu, fjölburum né krabbameini hjá móður.', b: 'RD 337', r: ['folusp'] },
  ],
  spurn: [
    { q: 'Hvaða ensím breytir fólínsýru í virkt fólat?', o: ['DHFR', 'COX-2', 'Týmidýlatsyntasi', 'Transferrín'], x: 'Það gerir það í tveimur skrefum.', b: 'RD 337' },
    { q: 'Af hverju verða rauðu blóðkornin stór við fólatskort?', o: ['Kjarninn nær ekki að skipta sér', 'Of mikið járn safnast í þau', 'Þau draga í sig vatn', 'Þau fá of mikinn blóðrauða'], x: 'Án fólats tefst DNA-smíðin, en fruman heldur áfram að vaxa.', b: 'Gu 417' },
    { q: 'Hvað getur gerst ef aðeins fólínsýra er gefin við B12-skorti?', o: ['Taugaskemmd versnar', 'Blóðleysið versnar', 'Járnið hverfur', 'Ekkert breytist'], x: 'Blóðið lagast, svo skorturinn getur farið fram hjá fólki.', b: 'RD 337; GG 1091' },
    { q: 'Hvaða lyf sest í sama sæti og fólínsýra í ensíminu?', o: ['Metótrexat', 'Parasetamól', 'Íbúprófen', 'Járn'], x: 'Það stíflar ensímið svo frumur fá ekki virkt fólat.', b: 'RD 337; GG 1088' },
  ],
}
