import type { Heilkenni } from '../gerd'

export const cockayne: Heilkenni = {
  id: 'cockayne', n: 'Cockayne', lina: 'Lestur gena stöðvast við skemmdir', litur: '#d89a4a', leit: 'cockayne csa csb ercc6 ercc8 ótímabær öldrun progeria dna viðgerð sólarbruni smávöxtur heyrnarskerðing drer metrónídasól',
  skref: [
    {
      t: 'Lesturinn', h: 'Ensímið festist við skemmdina', x: 'RNA-pólýmerasi les gen og skrifar RNA. Útfjólublátt ljós getur skemmt DNA og þá stoppar hann. CSA og CSB kalla á viðgerð.', b: 'Al 212, 228', r: ['coc_yfirlit', 'coc_ormur'], vissa: 'stadfest', sena: 'Lesturinn',
      lykill: [['#7a8ad0', 'RNA-pólýmerasi'], ['#7ad8b0', 'RNA'], ['#e0503c', 'Skemmd'], ['#c87ab0', 'CSA og CSB']],
      kostir: [
        { n: 'Aðrir', x: 'Skemmdin er klippt burt og lesturinn heldur áfram.', r: ['coc_yfirlit'] },
        { n: 'Cockayne', x: 'CSA eða CSB vantar. Lesturinn kemst illa af stað aftur.', r: ['coc_yfirlit'] },
      ],
    },
    {
      t: 'Vöxturinn', h: 'Barnið fæðist oftast í venjulegri stærð', x: 'Á fyrstu árunum hægir mikið á vextinum. Höfuðið vex líka hægar.', r: ['coc_yfirlit', 'coc_barn'], vissa: 'stadfest', sena: 'Voxturinn',
      lykill: [['#a8a0c8', 'Aðrir'], ['#d89a4a', 'Cockayne']],
      kostir: [
        { n: 'Önnur börn', x: 'Þau stækka fram á fullorðinsár.' },
        { n: 'Með Cockayne', x: 'Vöxturinn hægir á sér, oft á fyrsta eða öðru ári.', r: ['coc_barn', 'coc_seint'] },
      ],
      smatt: 'Línurnar sýna lögunina en eru ekki mælingar.',
    },
    {
      t: 'Taugarnar', h: 'Mýlið þynnist', x: 'Mýli einangrar taugasíma. Í Cockayne rýrnar hvíta efnið í heilanum og taugaboðin verða hægari.', b: '228, 235', r: ['coc_yfirlit', 'coc_seint'], vissa: 'stadfest', sena: 'Taugin',
      lykill: [['#d8c49a', 'Mýli'], ['#8a7ab8', 'Taugasími'], ['#ffe08a', 'Boð']],
      kostir: [
        { n: 'Heilt mýli', x: 'Boðin stökkva hratt á milli bila í mýlinu.', b: '235' },
        { n: 'Þynnra mýli', x: 'Hreyfing, jafnvægi og hugsun verða smám saman erfiðari.', r: ['coc_seint'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Áhrifin eru víða', x: 'Smelltu á staðina.', r: ['coc_yfirlit', 'coc_skor'], vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Andlit', p: [-0.3, 6.25, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Fitan hverfur', med: { h: 'Andlit', x: 'Fita undir húðinni minnkar með árunum. Augun virðast þá liggja djúpt.', r: ['coc_yfirlit'] } },
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Drer', med: { h: 'Augu', x: 'Drer kemur oft snemma og sjónhimnan getur skaddast.', r: ['coc_yfirlit', 'coc_skor'] } },
        { id: 'eyru', n: 'Eyru', p: [-0.55, 6.75, 0], hl: -90, sv: 'blettur', d: 7, m: 'Heyrnin dofnar', med: { h: 'Eyru', x: 'Milli 60 og 90 af hverjum 100 missa heyrn. Hárfrumur í kuðungnum tapast.', r: ['coc_yfirlit'] } },
        { id: 'tennur', n: 'Tennur', p: [0.12, 6.3, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Tannáta', med: { h: 'Tennur', x: 'Glerungurinn er oft þunnur og tannáta algeng.', r: ['coc_skor'] } },
        { id: 'heili', n: 'Heili', p: [0.2, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Rýrnar', med: { h: 'Heili', x: 'Heilinn rýrnar smám saman og kalk sest í djúpa kjarna hans.', r: ['coc_seint', 'coc_yfirlit'] } },
        { id: 'nyru', n: 'Nýru', p: [-0.5, 1.95, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Geta bilað', med: { h: 'Nýru', x: 'Sumir fá nýrnabilun.', r: ['coc_yfirlit'] } },
      ],
    },
    {
      t: 'Sólin', h: 'Húðin brennur auðveldlega', x: 'Í xeroderma pigmentosum er DNA-viðgerð líka gölluð. Þar er hættan á húðkrabbameini gífurleg. Í Cockayne sést hún ekki.', b: 'Ro 197', r: ['coc_yfirlit'], vissa: 'stadfest', sena: 'Solin',
      kostir: [
        { n: 'Xeroderma pigmentosum', x: 'Skemmdir safnast upp í DNA. Hætta á húðkrabbameini er um tíuþúsundfalt meiri en hjá öðrum.', r: ['coc_yfirlit'] },
        { n: 'Cockayne', x: 'Lítil sól getur valdið bruna en húðkrabbamein fylgir ekki.', r: ['coc_yfirlit'] },
      ],
      smatt: 'Ekki eru allir með Cockayne viðkvæmir fyrir sól.',
      hlekkir: [['#/heilkenni/bloom', 'Bloom']],
    },
    {
      t: 'Metrónídasól', h: 'Algengt sýklalyf getur skaðað lifrina', x: 'Í rannsókn fengu 8 manns með Cockayne lifrarbilun eftir metrónídasól. Þrír þeirra létust. Rannsakendur segja að fólk með heilkennið eigi ekki að fá lyfið.', r: ['coc_metro', 'coc_lifur'], vissa: 'stadfest', sena: 'Lyfid',
      lykill: [['#8ad0e0', 'Metrónídasól'], ['#a8604a', 'Lifrarfruma']],
      kostir: [
        { n: 'Án heilkennis', x: 'Lifrarskaði af lyfinu er mjög sjaldgæfur.', r: ['coc_metro'] },
        { n: 'Með heilkennið', x: 'Lifrin getur bilað á fáum dögum.', r: ['coc_metro', 'coc_lifur'] },
      ],
      smatt: 'Hópurinn var um 100 manns. Fjöldi frumna á myndinni er til skýringar.',
    },
    {
      t: 'Gerðirnar', h: 'Heilkennið er misþungt', x: 'Gerðirnar eru þrjár en skilin á milli þeirra eru óljós. Að meðaltali lifir fólk í um 12 ár.', r: ['coc_yfirlit', 'coc_seint'], vissa: 'stadfest', sena: 'Gerdirnar',
      kostir: [
        { n: 'Gerð 2', x: 'Þyngsta gerðin. Einkennin sjást oft við fæðingu og börnin deyja oftast ung.', r: ['coc_seint', 'coc_yfirlit'] },
        { n: 'Gerð 1', x: 'Dæmigerða gerðin. Margir lifa fram á unglingsár og sumir lengur.', r: ['coc_seint'] },
        { n: 'Gerð 3', x: 'Vægasta gerðin. Flestir ná fullorðinsaldri.', r: ['coc_seint'] },
      ],
      smatt: 'Lengd línanna er til skýringar. Í einni rannsókn voru 18 af 234 eldri en 18 ára og sá elsti 51 árs.',
    },
    {
      t: 'Erfðir', h: 'Bæði genin þurfa að vera breytt', x: 'Oftast er það genið ERCC6 á litningi 10. Það geymir uppskriftina að CSB. Hjá hinum er það ERCC8 sem geymir CSA.', r: ['coc_yfirlit'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Tvö heil', x: 'Barnið er ekki með heilkennið og ber það ekki áfram.' },
        { n: 'Arfberi', x: 'Eitt gen er heilt og það dugar.' },
        { n: 'Tvö breytt', x: 'Barnið er með Cockayne.', r: ['coc_yfirlit'] },
      ],
      smatt: 'ERCC8 er á litningi 5. Um 70 til 75 af hverjum 100 eru með breytingu í ERCC6.',
    },
    {
      t: 'Fjöldinn', h: 'Mjög sjaldgæft', x: 'Í Vestur-Evrópu fæðist um eitt barn af hverjum 360.000 með Cockayne.', r: ['coc_skor'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      hlekkir: [['#/heilkenni/werner', 'Werner']],
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'Heilkennið var talið stafa af gallaðri DNA-viðgerð eingöngu.', nu: 'Bilunin virðist líka ná til hvatbera. Viðgerðin ein skýrir ekki öll einkennin.', vissa: 'liklegt', r: ['coc_yfirlit'] },
    { n: 'Gerðirnar', adur: 'Heilkenninu var skipt í þrjár aðskildar gerðir.', nu: 'Nú er frekar litið á það sem samfellu frá mjög þungu til vægs.', vissa: 'liklegt', r: ['coc_yfirlit', 'coc_skor'] },
  ],
  spurn: [
    { q: 'Hvað gerist þegar RNA-pólýmerasi kemur að skemmd í DNA?', o: ['Hann stoppar', 'Hann les hraðar', 'Hann skiptir frumunni', 'Hann breytist í mótefni'], x: 'CSA og CSB kalla þá á viðgerð.', r: ['coc_yfirlit'] },
    { q: 'Hvernig er stærðin oftast við fæðingu?', o: ['Venjuleg', 'Helmingi minni', 'Tvöföld', 'Hún mælist ekki'], x: 'Vöxturinn hægir á sér síðar.', r: ['coc_barn', 'coc_yfirlit'] },
    { q: 'Hvað á við um húðkrabbamein í Cockayne?', o: ['Hættan er ekki aukin', 'Allir fá það', 'Það er algengara en í xeroderma pigmentosum', 'Það kemur við fæðingu'], x: 'Húðin brennur þó auðveldlega hjá mörgum.', r: ['coc_yfirlit'] },
    { q: 'Hvaða lyf getur valdið lifrarbilun í Cockayne?', o: ['Metrónídasól', 'Sólarvörn', 'D-vítamín', 'Insúlín'], x: 'Átta fengu lifrarbilun í einni rannsókn og þrír létust.', r: ['coc_metro'] },
    { q: 'Hvað einangrar taugasíma?', o: ['Mýli', 'Glerungur', 'Brjósk', 'Blóðflögur'], x: 'Það þynnist í heila fólks með Cockayne.', b: '228, 235', r: ['coc_yfirlit'] },
    { q: 'Hvernig erfist Cockayne?', o: ['Víkjandi', 'Ríkjandi', 'Aðeins frá föður', 'Það erfist ekki'], x: 'Bæði genin þurfa að vera breytt.', r: ['coc_yfirlit'] },
  ],
}
