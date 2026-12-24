import { HOFUD, KVID } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const litium: Lyfjagogn = {
  id: 'litium', n: 'Litíum', efni: 'Litíumkarbónat', flokkur: 'heili', lina: 'Geðhvörf', litur: '#ff7ab8',
  ferd: [
    munnur('Salt af frumefni', 'Virka efnið er jónin litíum. Hún er náskyld natríum, sem er í venjulegu matarsalti.', ['rdlitium']),
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast næstum alveg', x: 'Mest er í blóðinu eftir 2 til 4 klukkustundir.', r: ['gglitium'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Litíum binst ekki próteinum í blóðinu.', ['gglitium']),
    { id: 'heili', n: 'Heili', h: 'Síast hægt inn', x: 'Styrkurinn í heilanum verður um helmingur af styrknum í blóði. Áhrifin koma á 3 til 4 vikum.', r: ['gglitium', 'rdlitium'], vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun sjá um allt', x: 'Lifrin getur ekki brotið niður frumefni. Um 95% fara út með þvagi og magnið helmingast á 20 til 24 klukkustundum.', r: ['gglitium'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Litíum tekur sæti magnesíums', x: 'Ensímið þarf magnesíum til að vinna. Litíum sest í eitt af sætum þess og þá hægir á ensíminu.', r: ['litstadur', 'rdlitium'], an: ['Ensímið endurnýtir inósítól', 'Taugafrumur nota inósítól til að búa til innri boð. Ensímið klippir fosfat af notuðu inósítóli svo hægt sé að nota það aftur.', undefined, ['litbygg', 'rdlitium']], smatt: 'Raunveruleg bygging ensímsins úr mönnum. Litíum er sett þar sem mæling á skyldu ensími úr bakteríu sýndi að það sest.' },
    { t: 'Innri boðin', g: 'vefur', sena: 'Bodhringur', horn: { fra: [1.4, 1, 14.5], a: [0.45, -0.1, 0] }, ked: 'hringur', h: 'Hringrásin hægir á sér', x: 'Líklegt er að þetta dempi taugar sem eru ofvirkar. Litíum hægir líka á ensíminu GSK-3, sem stýrir mörgu í frumunni. Enginn veit með vissu hvað ræður mestu.', r: ['rdlitium', 'litmek', 'litgsk'], an: ['Boðin ganga í hring', 'Viðtakinn lætur kljúfa fituefni í himnunni. Við það losnar IP3, sem hleypir kalsíum út í frumuna. Svo er inósítólið endurunnið.', undefined, ['rdlitium']], lykill: [['#ffc24a', 'Inósítól með fosfötum'], ['#8fe08a', 'Inósítól'], ['#6fb7ff', 'Kalsíum'], ['#ff7ab8', 'Litíum', { medLyfi: true }]], smatt: 'Einfölduð mynd. Ensímið er raunveruleg bygging.' },
    { t: 'Þorstinn', g: 'vefur', sena: 'Safnras', horn: { fra: [1.4, 1.2, 14.5], a: [0.45, -0.1, 0] }, ked: 'vatn', h: 'Vatnið kemst ekki til baka', x: 'Litíum smýgur inn um natríumgöng í safnrás nýrans. Þar fækkar þá vatnsgöngum, þvagið verður þunnt og mikið og fólk þyrstir.', r: ['litenac', 'litaqp', 'rdlitium'], an: ['Nýrun spara vatn', 'Hormónið ADH lætur frumurnar setja vatnsgöng í himnuna. Vatn fer þá úr þvaginu aftur í blóðið.', '514'], lykill: [['#6fc8ff', 'Vatn'], ['#4fd0b0', 'Vatnsgöng'], ['#ff7ab8', 'Litíum', { medLyfi: true }]], smatt: 'Fækkun vatnsganga var mæld í rottum.' },
    { t: 'Saltið', g: 'vefur', sena: 'Saltskortur', hluti: 'Bilid', horn: { fra: [1.4, 1.2, 14.5], a: [0.45, -0.1, 0] }, rofi: ['Nóg salt', 'Lítið salt'], h: 'Nýrun halda í litíum', x: 'Við saltskort draga nýrun meira natríum til baka og litíum fylgir með. Þá hækkar styrkurinn í blóði. Það getur gerst við uppköst, niðurgang, mikinn svita og af sumum þvagræsilyfjum.', r: ['gglitium', 'rdlitium'], an: ['Nýrun rugla efnunum saman', 'Litíum líkist natríum svo mikið að sömu ferjur taka við báðum. Um 80% af litíum sem síast út fara aftur í blóðið.', undefined, ['gglitium']], lykill: [['#6fb7ff', 'Natríum'], ['#ff7ab8', 'Litíum']], smatt: 'Kvarðinn sýnir styrk litíums í blóði í mmól/l.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    hringur: [['Boðefni sest á viðtakann.', 'IP3 losnar úr himnunni.', 'Kalsíum flæðir inn í frymið.', 'Inósítólið er endurunnið.'], ['Litíum hægir á ensíminu.', 'Minna inósítól verður til.', 'Himnan fær minna efni í ný boð.', 'Sterkustu boðin dofna.']],
    vatn: [['ADH berst til nýrans.', 'Vatnsgöng fara í himnuna.', 'Vatn fer aftur í blóðið.', 'Þvagið verður lítið og sterkt.'], ['Litíum safnast í frumurnar.', 'Vatnsgöngum fækkar.', 'Vatnið verður eftir í þvaginu.', 'Fólk pissar meira og þyrstir.']],
  },
  mark: { skra: 'litium', teg: 'ensim', skali: 1.15, litir: ['#b0885a', '#5e4222', '#ecd8b8'], n: ['Inósítólmónófosfatasi', [1.5, 1.5, 0.4], 50], inn: ['#ffc24a', 'Inósítólfosfat'], ut: ['#8fe08a', 'Inósítól og fosfat'], lyf: ['Litíum', -120], fra: [-2.9, 1.9, 1], til: [3.2, 0.2, 1] },
  ahrif: [
    { id: 'oflaeti', n: 'Oflæti', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Sjaldnar', med: { h: 'Um helmingi sjaldnar', x: 'Hættan á oflæti minnkaði um 48% miðað við lyfleysu. Þetta er samantekt sjö rannsókna með 1580 þátttakendum.', r: ['litvorn'] } },
    { id: 'thunglyndi', n: 'Þunglyndi', p: HOFUD, hl: -90, lif: ['heili'], m: 'Minni vörn', med: { h: 'Áhrifin eru óvissari', x: 'Þunglyndislotum fækkaði líka, en munurinn var minni og ekki alltaf marktækur. Það fór eftir reikniaðferð.', r: ['litvorn'] } },
    { id: 'lif', n: 'Sjálfsvíg', p: [0.25, 3.8, 0.6], hl: 90, m: 'Rannsóknum ber ekki saman', med: { h: 'Enn deilt um svarið', x: 'Samantekt frá 2013 sýndi færri sjálfsvíg með litíum en lyfleysu. Samantekt frá 2022 fann 0,2% á móti 0,4%, sem gat verið tilviljun.', r: ['litsjalf13', 'litsjalf22'] } },
  ],
  auka: [
    { id: 'skjalfti', n: 'Handskjálfti', p: [2.3, -0.75, 0.3], tala: '15 af 100 kvörtuðu', hopur: 'Fólk með geðhvörf í allt að 7 ár á litíum. Áður en meðferðin byrjaði voru það 5 af 100.', rh: ['litskjalfti'], h: 'Fínn titringur í höndum', x: 'Hann sést best þegar höndunum er haldið út. Hann er algengari þegar meira er af litíum í blóði.', r: ['litskjalfti', 'gglitium'] },
    { id: 'thvag', n: 'Mikið þvag', p: [-0.75, 1.8, 0.5], tala: '38 af 100', hopur: '122 á litíum sem söfnuðu þvagi í einn sólarhring.', rh: ['litthvag'], h: 'Nýrun hætta að hlusta á ADH', x: 'Vatnsgöngum í safnrásinni fækkar. Líkaminn missir vatn og þorstinn eykst.', r: ['litaqp', 'rdlitium'] },
    { id: 'skjaldkirtill', n: 'Latur skjaldkirtill', p: [0.05, 5.25, 0.6], tala: 'Algengari en með lyfleysu', hopur: 'Samantekt 385 rannsókna.', rh: ['litaukav'], h: 'Kirtillinn svarar boðum verr', x: 'Litíum truflar svar skjaldkirtilsins við stýrihormóninu TSH. Kirtillinn getur þá stækkað og framleitt minna.', r: ['rdlitium', 'litaukav'] },
    { id: 'thyngd', n: 'Þyngdaraukning', p: KVID, tala: 'Um 4 kg að meðaltali', hopur: 'Fólk sem var fylgt eftir í allt að 7 ár. Þyngdin jókst fyrstu eitt til tvö árin og stóð svo í stað.', rh: ['litskjalfti'], h: 'Mest í byrjun', x: 'Þeir sem voru þyngri fyrir bættu meira á sig.', r: ['litskjalfti', 'litaukav'] },
    { id: 'eitrun', n: 'Litíumeitrun', p: HOFUD, alv: true, h: 'Stutt bil í of mikið', x: 'Yfir 1,5 mmól/l koma eitrunareinkenni. Fyrst uppköst, grófur skjálfti og rugl. Við 3 til 5 mmól/l geta komið krampar og meðvitundarleysi. Þess vegna er styrkurinn mældur reglulega.', r: ['rdlitium', 'gglitium'] },
    { id: 'medganga', n: 'Hjartagalli á meðgöngu', p: [0, 0.35, 0.7], alv: true, tala: '2,4 á móti 1,2 af 100', hopur: 'Börn mæðra sem tóku litíum á fyrsta þriðjungi meðgöngu og börn annarra mæðra.', rh: ['lithjarta'], h: 'Litíum fer yfir fylgjuna', x: 'Hættan jókst með stærri skammti. Flest börnin fæddust með heilbrigt hjarta.', r: ['lithjarta', 'gglitium'] },
  ],
  spurn: [
    { q: 'Af hverju hækkar litíum í blóði við saltskort?', o: ['Nýrun draga það til baka eins og natríum', 'Lifrin hættir að brjóta það niður', 'Maginn tekur upp meira', 'Beinin losa það'], x: 'Ferjurnar gera varla greinarmun á efnunum tveimur.', r: ['gglitium'] },
    { q: 'Hvaða ensím hægir litíum á?', o: ['Inósítólmónófosfatasa', 'Laktasa', 'Pepsíni', 'Asetýlkólínesterasa'], x: 'Þá endurnýtist minna af inósítóli í ný boð.', r: ['rdlitium', 'litstadur'] },
    { q: 'Af hverju þyrstir fólk á litíum?', o: ['Vatnsgöngum í safnrás fækkar', 'Munnvatnskirtlar stækka', 'Blóðsykur hækkar', 'Hjartað slær hraðar'], x: 'Vatnið verður eftir í þvaginu.', b: '514', r: ['litaqp', 'litenac'] },
    { q: 'Hvernig losnar líkaminn við litíum?', o: ['Með þvagi, óbreytt', 'Lifrin brýtur það niður', 'Með útöndun', 'Með galli'], x: 'Frumefni er ekki hægt að brjóta niður með ensímum.', r: ['gglitium'] },
  ],
}
