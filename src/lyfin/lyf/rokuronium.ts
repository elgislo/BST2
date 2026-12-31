import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#5fdcb0', ACH = '#ffd24a', JON = '#7fb8ff'

export const rokuronium: Lyfjagogn = {
  id: 'rokuronium', n: 'Rókúróníum', efni: 'Rókúróníum', serheiti: ['Esmeron', 'Zemuron'], flokkur: 'heili', lina: 'Vöðvalömun í svæfingu', litur: LYF,
  systur: [['Vekúróníum', 'Atrakúríum'], 'RD 188'],
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Sprautað í æð', x: 'Lyfið er gefið í svæfingu. Það svæfir ekki og deyfir ekki sársauka, svo það er alltaf gefið með svæfingarlyfi.', b: 'GG 265', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið berst að mótum tauga og vöðva um allan líkamann.'),
    { id: 'vodvar', n: 'Vöðvarnir', h: 'Litlir vöðvar fyrst', x: 'Augn-, kjálka- og barkakýlisvöðvar slakna fyrst, síðan útlimir og bolur. Þindin lamast síðast og nær sér fyrst.', b: 'GG 261; RD 188', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Út aftur', h: 'Lifrin hreinsar það', x: 'Ef lifrin starfar illa skilst lyfið hægar út og lömunin varir lengur.', b: 'GG 267', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Tekur sæti asetýlkólíns', x: 'Rókúróníum sest í sætið þar sem asetýlkólín á að setjast en opnar ekki göngin. Jónir komast ekki inn og vöðvinn fær engin boð. Lyfið hittir vöðvaviðtakann en síður nikótínviðtaka í taugahnoðum.', b: 'GG 60, 262; RD 188', r: ['rokbygg'], an: ['Taugin kveikir á vöðvanum', 'Taugaendinn losar asetýlkólín. Það sest á nikótínviðtaka á vöðvafrumunni, göngin opnast, jónir streyma inn og vöðvinn dregst saman.', 'GG 188; RD 188'], smatt: [['Raunveruleg bygging nikótínviðtaka úr rafskötu með rókúróníum. Hann er af sömu gerð og viðtakinn á vöðvum manna, en ekki úr manni.', ['rokbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'rokuronium', teg: 'bodgong', halft: 0, skali: 0.8, y: -1.1, himna: 1.35, gangur: 0.08, litir: ['#d89a6f', '#804a2f', '#f2d6c2'], n: ['Nikótínviðtaki', [1.5, 2.2, 0.3], 60], inn: [JON, 'Jónir'], ut: [ACH, 'Asetýlkólín'], lyf: ['Rókúróníum', -25], kol: LYF, uti: 'Utan við vöðvafrumuna', inni: 'Inni í vöðvafrumunni' },
  ahrif: [
    { id: 'barki', n: 'Barkinn', p: [0.05, 5.55, 0.7], hl: 80, lif: [], d: 7, m: 'Barkakýlið slaknar', an: { h: 'Slanga í barkann', x: 'Í svæfingu þarf oft að setja slöngu niður í barkann. Til þess þurfa vöðvar í kjálka og barkakýli að vera slakir.', b: 'GG 263, 265' }, med: { h: 'Hratt og auðveldara', x: 'Lyfið verkar hratt. Því má nota það í stað súxametóníums þegar svæfa þarf í flýti.', b: 'GG 263' } },
    { id: 'lungu', n: 'Öndunin', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Þindin lamast', med: { h: 'Vél andar', x: 'Þegar þindin lamast hættir fólk að anda. Í lok aðgerðar er lömunin rofin, með neostigmíni eða sugammadexi.', b: 'GG 261; RD 189' } },
    { id: 'heili', n: 'Meðvitund', p: [0.1, 7.25, 0.7], hl: 80, lif: ['heili'], m: 'Svæfir ekki', med: { h: 'Lamaður en getur verið vakandi', x: 'Lyfið kemur ekki í stað svæfingar. Ef svæfingin er of grunn getur fólk fundið sársauka og munað eftir aðgerðinni.', b: 'GG 265' } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Bráðaofnæmi', p: [0.3, 4.35, 0.95], alv: true, tala: 'Sjaldgæft', h: 'Oftast vöðvalamandi lyf', x: 'Vöðvalamandi lyf eru þau lyf sem oftast valda IgE-bráðaofnæmi í svæfingu. Af þeim sem fá slíkt kast deyja 3 til 6 af hverjum 100.', r: ['rokofn'] },
    { id: 'lifur', n: 'Lömunin varir', p: [-0.55, 2.7, 0.8], tala: 'Áhætta', h: 'Ef lifrin starfar illa', x: 'Lyfið skilst hægar út og vöðvarnir ná sér seinna.', b: 'GG 267' },
    { id: 'hjarta', n: 'Hjartað', p: [0.15, 3.75, 0.7], tala: 'Sjaldgæft', h: 'Lítil áhrif á hjartað', x: 'Eldri skyld lyf hröðuðu hjartslætti og losuðu histamín. Það gerir rókúróníum lítið.', b: 'GG 263, 264' },
  ],
  spurn: [
    { q: 'Hvar sest rókúróníum?', o: ['Í sæti asetýlkólíns á nikótínviðtaka vöðvans', 'Á asetýlkólínesterasa', 'Á natríumgöng taugarinnar', 'Í heilanum'], x: 'Það opnar ekki göngin.', b: 'GG 60' },
    { q: 'Hvaða vöðvi lamast síðast?', o: ['Þindin', 'Augnvöðvar', 'Kjálkavöðvar', 'Handarvöðvar'], x: 'Hún nær sér líka fyrst.', b: 'GG 261; RD 188' },
    { q: 'Hvernig rýfur sugammadex lömunina?', o: ['Grípur lyfið í blóðinu og fer með það út í þvagi', 'Örvar viðtakann', 'Brýtur niður asetýlkólín', 'Eykur losun asetýlkólíns'], x: 'Það er hringlaga sykursameind.', b: 'RD 189; GG 268' },
  ],
}
