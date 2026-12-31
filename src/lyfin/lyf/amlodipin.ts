import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'
import { MUNN, HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const amlodipin: Lyfjagogn = {
  id: 'amlodipin', n: 'Amlódipín', efni: 'Amlódipín', serheiti: ['Norvasc'], flokkur: 'hjarta', lina: 'Háþrýstingur', litur: '#ffb14a',
  systur: [['Felódípín', 'Nífedípín'], 'RD 287; GG 755'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Hæg upptaka', x: 'Amlódipín skilar sér hægt í blóðið. Mest er af því 6 til 8 tímum eftir inntöku.', r: ['meredith'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Meirihlutinn kemst í gegn', x: 'Portæðin ber lyfið til lifrar. Hún brýtur það hægt niður, svo um 60 til 65% af skammtinum komast út í blóðrásina.', b: '396', r: ['meredith'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.36, lif: ['lifur'] },
    hjarta(' Um 98% af amlódipíni hanga á próteinum í blóðinu.', ['meredith']),
    { id: 'nyru', n: 'Út aftur', h: 'Mjög hægt út úr líkamanum', x: 'Lifrin umbrotnar nær öllu lyfinu í óvirk efni. Helmingunartíminn er 40 til 50 tímar. Styrkurinn í blóði er því jafn allan sólarhringinn.', r: ['meredith'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Göngin', g: 'mark', h: 'Lyfið situr í veggnum á göngunum', x: 'Amlódipín sest inn í próteinið við hliðina á opinu. Þá hægir á innflæði kalsíums í vöðvafrumuna.', b: '400', an: ['Kalsíumgöng í sléttum vöðva', 'Göngin sitja í himnu vöðvafrumunnar. Þegar þau opnast streymir kalsíum inn og kemur samdrætti af stað.', '188, 400'], lykill: [['#7fd4ff', 'Kalsíum']], smatt: 'Raunveruleg bygging kalsíumganganna Cav1.2 úr mönnum, skorin í tvennt.' },
    { t: 'Æðin', g: 'vefur', sena: 'Kalsiumaed', horn: { fra: [1.6, 1.4, 13.5], a: [0.5, -0.2, 0] }, ked: 'kals', h: 'Víðari æð, minna viðnám', x: 'Blóðið rennur auðveldar um víðari æð. Blóðþrýstingurinn lækkar því smám saman.', b: '400', r: ['abernethy'], an: ['Slétti vöðvinn ræður víddinni', 'Vöðvafrumur liggja í hringi utan um slagæðina. Þegar þær dragast saman þrengist æðin og viðnámið eykst.', '371, 399'], smatt: 'Vídd æðarinnar er ýkt svo munurinn sjáist.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { kals: [['Kalsíum streymir inn í vöðvafrumuna.', 'Vöðvinn dregst saman og æðin þrengist.', 'Viðnámið gegn blóðinu eykst.', 'Blóðþrýstingurinn hækkar.'], ['Lyfið sest í kalsíumgöngin.', 'Minna kalsíum fer inn í vöðvafrumuna.', 'Vöðvinn slakar á og æðin víkkar.', 'Viðnámið minnkar og blóðþrýstingurinn lækkar.']] },
  mark: { skra: 'amlodipin', teg: 'gong', skali: 0.92, himna: 3.1, litir: ['#5f8fd0', '#2c4a86', '#aecbf0'], n: ['Kalsíumgöng', [2.4, 0.9, 0.3], 60], inn: ['#7fd4ff', 'Kalsíum'], lyf: ['Amlódipín', 130], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu' },
  ahrif: [
    { id: 'aedar', n: 'Slagæðar', p: [-0.35, 4.75, 0.1], hl: -90, sv: 'aedar', d: 11, m: 'Æðar víkka', an: { h: 'Háþrýstingur reynir á æðarnar', x: 'Langvarandi háþrýstingur þykkir æðaveggina og flýtir fyrir fituskellum.', b: '399' }, med: { h: 'Blóðþrýstingurinn lækkar', x: 'Slagæðarnar víkka og viðnámið minnkar. Blóðþrýstingurinn lækkar smám saman en púlsinn breytist lítið sem ekkert.', b: '400', r: ['abernethy'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Minna álag', an: { h: 'Hjartað dælir á móti þrýstingi', x: 'Hár blóðþrýstingur gerir sleglunum erfiðara að dæla blóðinu út.', b: '399' }, med: { h: 'Hjartað þarf minna að hafa fyrir þessu', x: 'Þegar viðnámið í æðunum minnkar er auðveldara að dæla blóðinu út.', b: '399, 400' } },
    { id: 'okklar', n: 'Ökklar', p: [0.75, -7.7, 0.25], hl: 80, sv: 'blettur', d: 9, m: 'Bjúgur á ökklum', an: { h: 'Fæturnir standa á móti þyngdaraflinu', x: 'Þegar þú stendur þrengjast smáæðar í fótunum. Það ver háræðarnar fyrir þrýstingnum að ofan.', r: ['pedrinelli'] }, med: { h: 'Af hverju bólgna ökklarnir?', x: 'Lyfið getur deyft þessi viðbrögð, einkum í stærri skömmtum. Þrýstingurinn nær þá niður í háræðarnar og vökvi síast út í vefinn. Þetta er vökvi sem færist til, ekki merki um að líkaminn safni vatni.', r: ['pedrinelli', 'fogari'] } },
    { id: 'hofud', n: 'Höfuð', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Sjaldnar höfuðverkur', med: { h: 'Færri fá höfuðverk en á lyfleysu', x: 'Höfuðverkur var algengasta aukaverkunin í lítilli rannsókn á heilbrigðum körlum. Í samantekt 22 rannsókna fengu 8 af 100 höfuðverk á lyfinu en 11 af 100 á lyfleysu.', r: ['williams88', 'vukadin'] } },
  ],
  auka: [
    { id: 'okklar', n: 'Bjúgur á ökklum', p: [0.75, -7.6, 0.3], ley: 6, lyf: 17, hopur: '7.226 manns í 22 rannsóknum, oftast í um 8 vikur.', rh: ['vukadin'], h: 'Vökvi síast út úr háræðunum', x: 'Lyfið víkkar slagæðlingana svo hærri þrýstingur nær niður í háræðar fótanna. Þá síast vökvi út í vefinn. Þetta er algengara á 10 mg en á 2,5 til 5 mg.', b: '406', r: ['pedrinelli', 'vukadin'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 11, lyf: 8, hopur: '7.226 manns í 22 rannsóknum, oftast í um 8 vikur.', rh: ['vukadin'], h: 'Færri fá höfuðverk á lyfinu', x: 'Í lítilli rannsókn var höfuðverkur algengasta aukaverkunin. Stór samantekt sýnir annað: færri fengu höfuðverk en á lyfleysu. Mögulega er það vegna lægri blóðþrýstings.', r: ['williams88', 'vukadin'] },
    { id: 'tann', n: 'Bólgið tannhold', p: MUNN, lyf: 3, hopur: '115 tannlæknasjúklingar sem höfðu tekið lyfið í meira en 3 mánuði. Þetta sást ekki hjá þeim sem tóku það ekki.', rh: ['tejnani'], h: 'Tannholdið vex', x: 'Tannholdið þykknar á milli framtannanna. Bólga vegna tannsýklu og stærri skammtar tengdust þessu.', r: ['tejnani'], yfir: 'Já, ofvöxturinn minnkaði eða hvarf þegar lyfinu var hætt.', ry: ['tejnani'] },
  ],
  spurn: [
    { q: 'Hvaða jón kemst síður inn í vöðvafrumuna vegna amlódipíns?', o: ['Kalsíum', 'Natríum', 'Klóríð', 'Vetni'], x: 'Án kalsíums dregst slétti vöðvinn síður saman.', b: '400' },
    { q: 'Hvernig lækkar amlódipín blóðþrýsting?', o: ['Það víkkar slagæðar og minnkar viðnám', 'Það eykur þvagmyndun', 'Það þynnir blóðið', 'Það stöðvar hjartsláttinn um stund'], x: 'Slétti vöðvinn í æðaveggnum slakar á.', b: '400' },
    { q: 'Af hverju geta ökklar bólgnað af amlódipíni?', o: ['Meiri þrýstingur nær niður í háræðar fótanna', 'Nýrun hætta að mynda þvag', 'Lyfið safnast fyrir í ökklunum', 'Hjartað slær of hratt'], x: 'Lyfið deyfir viðbrögð sem annars þrengja smáæðarnar þegar staðið er.', r: ['pedrinelli'] },
  ],
}
