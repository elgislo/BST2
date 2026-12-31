import { HOFUD, KVID } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const famotidin: Lyfjagogn = {
  id: 'famotidin', n: 'Famótidín', efni: 'Famótidín', serheiti: ['Pepcid'], flokkur: 'melting', lina: 'Brjóstsviði og magasár', litur: '#8fd6ff',
  systur: [['Ranitidín', 'Símetidín'], 'RD 398; GG 1313'],
  ferd: [
    munnur('Taflan er gleypt', 'Lyfið verkar ekki beint á sýruna í maganum. Það þarf fyrst að komast út í blóðið.', ['famkin', 'fampar']),
    { id: 'tharmar', n: 'Þarmar', h: 'Tæpur helmingur kemst inn', x: 'Um 40 til 50% af lyfinu frásogast. Mest er í blóðinu eftir 2 til 4 tíma.', r: ['famkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', hlut: 0.5, lif: SMA },
    hjarta(),
    { id: 'magi', n: 'Magi', h: 'Aftur í magann með blóðinu', x: 'Lyfið kemur að sýrufrumunum blóðmegin. Þar eru viðtakarnir sem það sest á.', r: ['fampar', 'fampdb'], vegur: 'magaaed', fra: 'virkt', til: 'virkt', lif: ['magi'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila því óbreyttu', x: 'Um 70% af lyfi sem er gefið í æð fara óbreytt út í þvagi. Magnið í blóði helmingast á 2 til 4 tímum. Það tekur lengri tíma ef nýrun starfa illa.', r: ['famkin'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið situr í sæti histamíns', x: 'Famótidín sest djúpt í H2-viðtakann og heldur honum í óvirkri stöðu. Histamín kemst ekki að og ekkert boð fer inn í frumuna.', r: ['fampdb'], an: ['Histamín kveikir á sýrunni', 'H2-viðtakinn er á yfirborði sýrufrumunnar. Þegar histamín sest í hann myndast boðefnið cAMP inni í frumunni.', undefined, ['fampar']], smatt: 'Raunveruleg bygging H2-viðtakans úr mönnum með lyfinu, skorin í tvennt.' },
    { t: 'Sýrufruman', g: 'vefur', sena: 'Dvali', horn: { fra: [1.2, 1, 14.5], a: [0.45, -0.2, 0] }, ked: 'dvali', h: 'Dælurnar bíða inni í frumunni', x: 'Án boða frá histamíni haldast flestar dælurnar í blöðrum. Gastrín og asetýlkólín geta þó enn kveikt á frumunni eftir öðrum leiðum.', r: ['fampar', 'shin08'], an: ['Dælurnar eru sendar út', 'Nágrannafruma losar histamín. Boðin senda blöðrur með prótónudælum út að rásinni. Þar renna þær saman við himnuna og dæla sýru.', '464', ['fampar', 'shin08']], lykill: [['#ff7a4d', 'Histamín'], ['#ffe27a', 'cAMP'], ['#e6ff4a', 'Sýra'], ['#8fd6ff', 'Lyfið', { medLyfi: true }]], smatt: 'Fjöldi blaðra og dæla er einfaldaður.' },
    { t: 'Brjóstsviðinn', g: 'vefur', sena: 'Bakflaedi', hluti: 'Tholferill', horn: { fra: [1, 0.6, 14.5], a: [0.4, 0, 0] }, h: 'Það sem kemur upp er ekki eins súrt', x: [['Lyfið lokar ekki hringvöðvanum. Vélindað brennur samt minna því minni sýra er í maganum.', ['famle', 'famnerd']]], meira: [['Áhrifin dofna þegar lyfið er tekið daglega. Línuritið sýnir sýrustig í maga heilbrigðs fólks. Lægri tala þýðir meiri sýru.', ['famthol']]], an: ['Sýran fer upp í vélinda', 'Hringvöðvinn neðst í vélinda á að halda sýrunni niðri. Ef hann lokast illa skvettist hún upp og brennir slímhúðina.', '462'], smatt: 'Maginn er skorinn í tvennt og einfaldaður.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    dvali: [['Nágrannafruma losar histamín.', 'Það sest á H2-viðtaka.', 'cAMP myndast í frumunni.', 'Blöðrur með dælum renna saman við rásina.', 'Sýra streymir út í magann.'], ['Lyfið kemur með blóðinu.', 'Það sest í H2-viðtakana.', 'Lítið cAMP myndast.', 'Flestar dælur bíða í blöðrum.', 'Minni sýra verður til.']],
  },
  mark: { skra: 'famotidin', teg: 'blokki', skali: 0.95, y: 0.6, himna: 1.5, litir: ['#d08a9c', '#6b2f42', '#f2c8d2'], n: ['H2-viðtaki', [1.2, 0.2, 0.4], 60], inn: ['#ff7a4d', 'Histamín'], ut: ['#ffe27a', 'cAMP'], lyf: ['Famótidín', -120], uti: 'Utan frumu', inni: 'Inni í sýrufrumu' },
  ahrif: [
    { id: 'magi', n: 'Magi', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Færri magasár', an: { h: 'Asetýlsalisýlsýra getur sært magann', x: '15% þeirra sem tóku hana daglega í litlum skammti og fengu lyfleysu voru komin með magasár eftir 12 vikur.', r: ['famle'] }, med: { h: '3,4% í stað 15%', x: 'Svona margir fengu magasár þegar famótidín var tekið með. Þátttakendur voru 404.', r: ['famle'] } },
    { id: 'velinda', n: 'Vélinda', p: [0.1, 4.2, 0.1], hl: -100, lif: ['velinda'], m: 'Minni bruni', an: { h: 'Brjóstsviði', x: 'Í sömu rannsókn fengu 19% bólgu með sárum í vélinda án lyfsins.', b: '462', r: ['famle'] }, med: { h: '4,4% í stað 19%', x: 'Munurinn á brjóstsviða er minni. Dagar án hans voru 62% með stærri skammti lyfsins og 55% með lyfleysu.', r: ['famle', 'famnerd'] } },
    { id: 'skeifugorn', n: 'Skeifugörn', p: [-0.15, 1.95, 0.7], hl: -90, lif: ['skeifugorn'], m: 'Færri sár', an: { h: 'Sýran rennur áfram', x: 'Sár geta líka myndast í skeifugörninni, sem tekur við úr maganum. 8,5% fengu slíkt sár án lyfsins.', b: '482', r: ['famle'] }, med: { h: '0,5% í stað 8,5%', x: 'Aðeins einn af 204 fékk sár í skeifugörn á 12 vikum.', r: ['famle'] } },
    { id: 'hradi', n: 'Hve hratt?', p: [0.35, 2.15, 0.6], hl: -90, lif: ['magi'], m: 'Virkar ekki strax', med: { h: 'Fyrstu þrír tímarnir', x: 'Hjá 562 manns dró sýrubindandi lyf hraðar og meira úr brjóstsviða fyrstu þrjá tímana en 10 mg af famótidíni.', r: ['famhradi'] } },
    { id: 'b12', n: 'B12-vítamín', p: [-0.35, 0.35, 0.8], hl: -90, lif: ['dausgorn'], m: 'Stundum minna B12', an: { h: 'B12 þarf hjálp frá maganum', x: 'Sýrufrumurnar mynda líka innri þátt. Án hans frásogast B12-vítamín illa.', b: '465' }, med: { h: 'Skortur aðeins algengari', x: 'Þau sem höfðu fengið svona lyf í tvö ár eða lengur greindust um fjórðungi oftar með B12-skort. Rannsóknin sannar ekki að lyfið sé orsökin.', r: ['famb12'] } },
  ],
  auka: [
    { id: 'thol', n: 'Áhrifin dofna', kort: 'magi', tala: 'Sýrustig úr 3,2 í 1,9 á 28 dögum', hopur: 'Heilbrigt fólk sem tók lyfið á hverju kvöldi. Sýran var mæld allan sólarhringinn.', rh: ['famthol'], h: 'Maginn venst lyfinu', x: 'Sýran eykst aftur þótt lyfið sé tekið áfram. Ekki er ljóst hvers vegna.', r: ['famthol', 'famyfir'] },
    { id: 'annad', n: 'Önnur óþægindi', p: KVID, h: 'Lyfið þolist yfirleitt vel', x: 'Þetta byggir á samantekt rannsókna og tilkynninga. Áætlað var að 18,8 milljónir hefðu þá tekið lyfið. Það truflar lítið niðurbrot annarra lyfja.', r: ['famoryggi'] },
    { id: 'orad', n: 'Óráð', p: HOFUD, alv: true, tala: 'Sjaldgæft, nákvæm tala er ekki til', hopur: '577.431 tilkynning um aukaverkanir í Japan. 2.532 þeirra voru um óráð.', rh: ['famorad'], h: 'Rugl sem kemur skyndilega', x: 'Óráð var oftar nefnt í tilkynningum um H2-blokka en önnur lyf. Það gilti líka þegar tekið var tillit til aldurs og heilabilunar. Tilkynningar sanna ekki orsök.', r: ['famorad'] },
    { id: 'b12', n: 'B12-vítamín', kort: 'b12', alv: true },
  ],
  spurn: [
    { q: 'Hvaða boðefni kemst ekki að vegna famótidíns?', o: ['Histamín', 'Serótónín', 'Adrenalín', 'Dópamín'], x: 'Lyfið situr í H2-viðtakanum á sýrufrumunni.', r: ['fampdb', 'fampar'] },
    { q: 'Hvar eru prótónudælurnar þegar fruman hvílist?', o: ['Í blöðrum inni í frumunni', 'Úti í magaholinu', 'Í kjarnanum', 'Í blóðinu'], x: 'Við örvun renna blöðrurnar saman við rásina og dælurnar fara í gang.', r: ['shin08', 'fampar'] },
    { q: 'Af hverju stöðvar lyfið ekki alla sýru?', o: ['Gastrín og asetýlkólín geta líka örvað frumuna', 'Það drepur aðeins hluta frumnanna', 'Það virkar bara í munni', 'Sýran kemur úr lifrinni'], x: 'Þau hafa sína eigin viðtaka á sýrufrumunni.', r: ['fampar'] },
    { q: 'Hvernig fer famótidín helst úr líkamanum?', o: ['Óbreytt með þvagi', 'Með svita', 'Með galli', 'Með útöndun'], x: 'Þess vegna endist það lengur ef nýrun starfa illa.', r: ['famkin'] },
  ],
}
