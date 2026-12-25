import type { Heilkenni } from '../gerd'

export const waterhouse: Heilkenni = {
  id: 'waterhouse', n: 'Waterhouse-Friderichsen-heilkenni', lina: 'Blæðing í nýrnahettum í alvarlegri sýkingu', litur: '#a83848', leit: 'waterhouse friderichsen syndrome wfs nýrnahettur blæðing meningókokkar sýklasótt adrenal hemorrhage kortisól',
  skref: [
    {
      t: 'Nýrnahetturnar', h: 'Kirtlarnir fyllast af blóði', x: 'Nýrnahetturnar sitja ofan á nýrunum og mynda kortisól og aldósterón. Í þessu heilkenni blæðir inn í þær báðar.', b: 'Ro 757', r: ['wf_tvo'], vissa: 'stadfest', sena: 'Hetturnar',
      lykill: [['#f0c860', 'Kortisól'], ['#b02838', 'Blóð']],
      kostir: [
        { n: 'Fyrir', x: 'Kortisól losnar allan sólarhringinn og meira í álagi.', b: 'Gu 929, 930, 931' },
        { n: 'Eftir blæðingu', x: 'Börkurinn skemmist. Kortisól og aldósterón hverfa einmitt þegar álagið er mest.', b: 'Ro 757, 759' },
      ],
      smatt: 'Stærð blæðingarinnar er skýringarmynd.',
    },
    {
      t: 'Sýkingin', h: 'Bakteríur í blóðinu', x: 'Oftast byrjar þetta á sýklasótt. Þekktasta ástæðan er meningókokkur.', b: 'Ro 757', r: ['wf_tvo'], vissa: 'stadfest', sena: 'Sykingin',
      lykill: [['#7a9ae0', 'Bakteríur'], ['#a8d850', 'Endotoxin'], ['#b02838', 'Rauð blóðkorn']],
      kostir: [
        { n: 'Í byrjun', x: 'Fáar bakteríur komast í blóðið.', b: 'Ro 757' },
        { n: 'Stuttu síðar', x: 'Þeim fjölgar hratt. Endotoxin úr ytri himnu þeirra ertir æðaveggina og ónæmiskerfið.', b: 'Ro 90, 757; Ja 41', vissa: 'liklegt' },
      ],
      hlekkir: [['#/sjukdomar/blodsyking', 'Blóðsýking'], ['#/sjukdomar/heilahimnubolga', 'Heilahimnubólga']],
    },
    {
      t: 'Tapparnir', h: 'Fyrst stíflur, svo blæðing', x: 'Storknun fer af stað um allan líkamann. Hún eyðir efnunum sem þarf til að stöðva blæðingu.', b: 'Ro 90, 451, 452', vissa: 'stadfest', sena: 'Storknunin',
      lykill: [['#d8c0a0', 'Blóðflögur'], ['#b02838', 'Rauð blóðkorn']],
      kostir: [
        { n: 'Fyrst', x: 'Litlir blóðtappar myndast í fínustu æðunum.', b: 'Ro 451, 452' },
        { n: 'Svo', x: 'Blóðflögur og storkuþættir klárast. Þá lekur blóð út í húðina og sést sem dökkir blettir.', b: 'Ro 451, 452, 757' },
      ],
      smatt: 'Þetta er kallað DIC á ensku.',
    },
    {
      t: 'Æðarnar', h: 'Þrjár inn en ein út', x: 'Hvor nýrnahetta fær blóð úr þremur slagæðum en losar það út um eina bláæð. Hún er því viðkvæm fyrir stíflu.', r: ['wf_aedar', 'wf_endotox'], vissa: 'liklegt', sena: 'Flaedid',
      lykill: [['#d03a44', 'Blóð inn'], ['#6a80c8', 'Blóð út'], ['#6a1826', 'Tappi']],
      kostir: [
        { n: 'Opin bláæð', x: 'Blóðið rennur í gegnum kirtilinn.', r: ['wf_aedar'] },
        { n: 'Stífluð bláæð', x: 'Álagið eykur blóðflæðið inn. Komist blóðið ekki út hækkar þrýstingurinn og fíngerðar æðar bresta.', r: ['wf_aedar'] },
      ],
      smatt: 'Ekki er vitað með vissu hvers vegna blæðir einmitt þarna. Í dýratilraun frá 1965 blæddi í nýrnahettur þegar endotoxin var gefið og kirtlarnir voru örvaðir.',
    },
    {
      t: 'Þrýstingurinn', h: 'Æðarnar hætta að svara', x: 'Kortisól hjálpar æðum að svara boðum um að dragast saman. Aldósterón heldur salti og vökva í líkamanum.', b: 'GG 1220, 1221; Gu 929', vissa: 'stadfest', sena: 'Thrystingur',
      lykill: [['#f0c860', 'Kortisól']],
      kostir: [
        { n: 'Með kortisóli', x: 'Vöðvinn í æðinni svarar noradrenalíni og þrýstingurinn helst uppi.', b: 'GG 1220, 1221' },
        { n: 'Án þess', x: 'Æðin slaknar, blóðþrýstingurinn fellur og líffærin fá of lítið blóð. Það er lost.', b: 'Ro 759; GG 1221' },
        { n: 'Kortisól gefið', x: 'Lyf sem kemur í stað kortisóls er gefið strax á sjúkrahúsi, ásamt sýklalyfjum og vökva. Þá geta æðarnar svarað aftur.', b: 'Ro 759', r: ['wf_tvo'] },
      ],
      smatt: 'Línan er skýringarmynd, ekki mæling.',
    },
    {
      t: 'Einkennin', h: 'Þetta gerist á fáum klukkustundum', x: 'Einkennin koma bæði frá sýkingunni og frá nýrnahettunum. Smelltu á staðina.', b: 'Ro 757, 759', r: ['wf_tvo'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Skert meðvitund', med: { h: 'Heili', x: 'Fólk verður sljótt og getur misst meðvitund.', b: 'Ro 759' } },
        { id: 'hjarta', n: 'Blóðrás', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Lágur þrýstingur', med: { h: 'Blóðrás', x: 'Blóðþrýstingur fellur og svarar illa vökva og lyfjum.', b: 'Ro 757, 759' } },
        { id: 'magi', n: 'Kviður', p: [0.35, 2.55, 0.6], hl: 90, lif: ['magi'], d: 7, m: 'Uppköst og verkur', med: { h: 'Kviður', x: 'Uppköst og kviðverkir fylgja skorti á hormónum nýrnahettubarkar.', b: 'Ro 759' } },
        { id: 'nyrnahetta', n: 'Nýrnahettur', p: [-0.5, 1.95, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Blæðing', med: { h: 'Nýrnahettur', x: 'Báðar bólgna af blóði og hætta að mynda hormón.', b: 'Ro 757' } },
        { id: 'hud', n: 'Húð', p: [-2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Dökkir blettir', med: { h: 'Húð', x: 'Rauðir eða fjólubláir blettir sem hverfa ekki undan þrýstingi. Þeir eru blóð sem hefur lekið út í húðina.', b: 'Ro 757', r: ['wf_tvo'] } },
      ],
      smatt: 'Þetta er bráðatilfelli og meðferð fer fram á sjúkrahúsi. Neyðarnúmerið er 112.',
    },
    {
      t: 'Sýklarnir', h: 'Ekki bara meningókokkar', x: 'Sýking er ástæðan í meira en 90 af hverjum 100 tilfellum.', b: 'Ja 737', r: ['wf_tvo'], vissa: 'liklegt', sena: 'Orsakir',
      kostir: [
        { n: 'Meningókokkar', x: 'Þeir valda 75 til 80 af hverjum 100 tilfellum sem koma í kjölfar sýkingar.', r: ['wf_tvo'] },
        { n: 'Aðrir sýklar', x: 'Streptókokkar, stafýlókokkar og fleiri bakteríur geta líka valdið heilkenninu.', r: ['wf_tvo', 'wf_strept'] },
      ],
      smatt: 'Hættan er meiri hjá fólki sem vantar milta eða er með bælt ónæmiskerfi. Bólusetning ver gegn meningókokkum.',
    },
    {
      t: 'Fjöldinn', h: 'Fannst hjá fáum', x: 'Í rannsókn á 800 réttarkrufningum í röð fannst heilkennið hjá fimm. Enginn þeirra var með meningókokka.', r: ['wf_krufning'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Talan segir ekki hve algengt heilkennið er meðal allra.',
    },
  ],
  breytt: [
    { n: 'Sýkillinn', adur: 'Blæðing í nýrnahettum var talin merki um meningókokka.', nu: 'Margar aðrar bakteríur geta verið ástæðan, til dæmis streptókokkar.', vissa: 'stadfest', r: ['wf_strept', 'wf_krufning'] },
    { n: 'Batinn', adur: 'Í eldri lýsingum fannst blæðingin oft ekki fyrr en við krufningu.', nu: 'Nú sést hún með myndatöku. Hjá tveggja ára barni fóru nýrnahetturnar aftur að starfa að fullu á nokkrum mánuðum.', vissa: 'liklegt', r: ['wf_tvo', 'wf_barn'] },
  ],
  spurn: [
    { q: 'Hvað gerist í Waterhouse-Friderichsen-heilkenni?', o: ['Það blæðir í báðar nýrnahettur', 'Skjaldkirtillinn stækkar', 'Nýrun fyllast af steinum', 'Lifrin breytist í trefjavef'], x: 'Oftast í alvarlegri sýkingu.', b: 'Ro 757' },
    { q: 'Hvaða baktería er þekktasta ástæðan?', o: ['Meningókokkur', 'Helicobacter pylori', 'Berklabaktería', 'Klamydía'], x: 'Aðrar bakteríur geta líka valdið heilkenninu.', b: 'Ro 757', r: ['wf_tvo'] },
    { q: 'Hvers vegna fellur blóðþrýstingurinn þegar kortisól vantar?', o: ['Æðar svara illa boðum um að dragast saman', 'Blóðið verður of þykkt', 'Hjartað stækkar', 'Nýrun halda í of mikið salt'], x: 'Skortur á aldósteróni veldur líka tapi á salti og vökva.', b: 'GG 1220, 1221' },
    { q: 'Hvers vegna blæðir þótt litlir blóðtappar hafi myndast?', o: ['Blóðflögur og storkuþættir klárast', 'Tapparnir breytast í blóð', 'Rauð blóðkorn hætta að myndast', 'Bakteríurnar mynda blóð'], x: 'Storknunin eyðir efnunum sem stöðva blæðingu.', b: 'Ro 451, 452' },
    { q: 'Hvað gerir nýrnahettuna viðkvæma fyrir stíflu?', o: ['Blóðið fer út um eina bláæð', 'Hún fær ekkert blóð', 'Hún er inni í nýranu', 'Hún hefur enga slagæð'], x: 'Þrjár slagæðar flytja blóð að henni.', r: ['wf_aedar'] },
    { q: 'Hvaðan kemur endotoxin?', o: ['Úr ytri himnu sumra baktería', 'Úr nýrnahettunum', 'Úr rauðum blóðkornum', 'Úr miltanu'], x: 'Það losnar þegar bakteríurnar deyja.', b: 'Ja 41, 427' },
  ],
}
