import type { Heilkenni } from '../gerd'

export const joubert: Heilkenni = {
  id: 'joubert', n: 'Joubert', lina: 'Loftnet frumunnar virka ekki', litur: '#6ab0a0', leit: 'joubert molar tooth sign hnykilormur vermis litli heili primary cilium ciliopathy öndun augnhreyfingar slök vöðvaspenna ataxia nýru',
  skref: [
    {
      t: 'Myndin', h: 'Jaxl á segulómun', x: 'Miðhluti litla heilans heitir hnykilormur. Í Joubert er hann lítill eða vantar. Þykkir taugastrengir sitt hvorum megin líkjast rótum á jaxli.', b: 'Gu 682; Ro 823', r: ['jou_throski', 'jou_augu'], vissa: 'stadfest', sena: 'Myndin',
      lykill: [['#e8b04a', 'Heilastofn og strengir'], ['#6aa0b8', 'Hnykilormur'], ['#8a8898', 'Litli heili']],
      kostir: [
        { n: 'Aðrir', x: 'Hnykilormurinn tengir helminga litla heilans. Litli heilinn samhæfir hreyfingar og jafnvægi.', b: '249, 251; Gu 682' },
        { n: 'Joubert', x: 'Þetta kallast molar tooth sign og er lykill að greiningu.', r: ['jou_throski', 'jou_erfdir'] },
      ],
      smatt: 'Myndin er einfölduð sneið í gegnum höfuðið. Ennið snýr upp.',
    },
    {
      t: 'Loftnetið', h: 'Örsmátt hár á frumunni', x: 'Á mörgum frumum er eitt hár sem hreyfist ekki. Það heitir primary cilium og nemur boð að utan. Genin sem breytast í Joubert tengjast flest þessu hári.', b: 'Al 583', r: ['jou_shh', 'jou_kynging'], vissa: 'stadfest', sena: 'Harid',
      lykill: [['#d8a8b8', 'Primary cilium'], ['#f0d060', 'Sonic hedgehog']],
      kostir: [
        { n: 'Heilt', x: 'Hárið nemur boðefnið sonic hedgehog og kjarninn fær boð.', b: 'Al 583', r: ['jou_mus'] },
        { n: 'Gallað', x: 'Boðin berast illa inn í frumuna.', r: ['jou_shh', 'jou_mus'] },
      ],
      smatt: 'Gallinn er ekki alltaf sá sami. Hárið getur vantað, verið stutt eða litið venjulega út.',
    },
    {
      t: 'Fjölgunin', h: 'Færri taugafrumur verða til', x: 'Í fóstri fær sonic hedgehog frumur í litla heilanum til að skipta sér. Í Joubert skipta þær sér mun minna.', r: ['jou_shh'], vissa: 'stadfest', sena: 'Fjolgun',
      kostir: [
        { n: 'Með boðum', x: 'Forverafrumurnar skipta sér ört og litli heilinn stækkar.', r: ['jou_shh'] },
        { n: 'Án boða', x: 'Frumurnar verða færri.', r: ['jou_shh'] },
      ],
      smatt: 'Þetta skýrir ekki hvers vegna hnykilormurinn verður verst úti. Þar kemur líklega fleira til.',
    },
    {
      t: 'Öndunin', h: 'Hröð öndun og hlé til skiptis', x: 'Hjá mörgum nýburum er öndunin óregluleg. Hún lagast oftast með aldrinum.', b: '446; Gu 505', r: ['jou_augu', 'jou_mynd'], vissa: 'stadfest', sena: 'Ondunin',
      kostir: [
        { n: 'Jöfn', x: 'Öndunarstöð í heilastofninum heldur jöfnum takti.', b: '446; Gu 505' },
        { n: 'Ójöfn', x: 'Barnið andar mjög hratt og hættir svo að anda um stund.', r: ['jou_kynging'] },
      ],
      smatt: 'Línan sýnir mynstrið en er ekki mæling. Í rannsóknum var þetta hjá 44 til 71 af hverjum 100.',
    },
    {
      t: 'Augun', h: 'Höfuðið fer á undan augunum', x: 'Mörgum gengur illa að færa augun viljandi til hliðar. Þá er höfðinu sveiflað í áttina í staðinn. Þetta heitir ocular motor apraxia.', r: ['jou_augu'], vissa: 'stadfest', sena: 'Augun',
      kostir: [
        { n: 'Flestir', x: 'Augun stökkva að boltanum og höfuðið fylgir.' },
        { n: 'Með apraxia', x: 'Höfuðið sveiflast og augun koma á eftir.', r: ['jou_augu'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Hárið er á frumum víða um líkamann', x: 'Smelltu á staðina.', r: ['jou_nyru', 'jou_throski'], vissa: 'stadfest',
      stadir: [
        { id: 'augu', n: 'Sjónhimna', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Sjónin versnar', med: { h: 'Sjónhimna', x: 'Hjá sumum hrörnar sjónhimnan og sjónin dvínar.', r: ['jou_augu'] } },
        { id: 'vodvar', n: 'Vöðvar', p: [-1.65, 3, 0.1], hl: -90, sv: 'blettur', d: 8, m: 'Slakir', med: { h: 'Vöðvar', x: 'Ungbörn eru með slaka vöðvaspennu. Síðar er erfitt að samhæfa hreyfingar og halda jafnvægi.', r: ['jou_augu', 'jou_nyru'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Örvefur', med: { h: 'Lifur', x: 'Örvefur getur myndast í lifrinni.', r: ['jou_nyru'] } },
        { id: 'nyru', n: 'Nýru', p: [0.5, 1.95, 0.1], hl: 90, lif: ['nyru'], d: 7, m: 'Blöðrur', med: { h: 'Nýru', x: 'Blöðrur og örvefur geta myndast í nýrunum. Þeir sem fá það geta misst nýrnastarfsemi.', r: ['jou_nyru', 'jou_danir'] } },
        { id: 'hendur', n: 'Hendur og fætur', p: [-2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Aukafingur', med: { h: 'Hendur og fætur', x: 'Sum börn fæðast með aukafingur eða aukatær.', r: ['jou_nyru', 'jou_throski'] } },
      ],
    },
    {
      t: 'Tölurnar', h: 'Fólk er mjög ólíkt', x: 'Þroski er líka misjafn. Sumir eru með dæmigerða greind en aðrir þurfa mikla aðstoð.', r: ['jou_augu', 'jou_nyru'], vissa: 'stadfest', sena: 'Tolur',
      kostir: [
        { n: 'Augnhreyfingar', x: 'Um 80 af hverjum 100 eiga erfitt með að stýra augunum viljandi.', r: ['jou_augu'] },
        { n: 'Sjónhimna', x: 'Sjónhimnan hrörnar hjá um 38 af hverjum 100.', r: ['jou_augu'] },
        { n: 'Nýrun', x: 'Nýrun voru með breytingar hjá 30 af hverjum 100.', r: ['jou_nyru'] },
      ],
    },
    {
      t: 'Eftirlitið', h: 'Fylgst er með fleiru en heilanum', x: 'Öndun ungra barna, nýru, lifur og augu eru skoðuð reglulega. Öndunarbilun og nýrnabilun voru algengustu dánarorsakirnar.', r: ['jou_radlegg', 'jou_danir'], vissa: 'stadfest', sena: 'Orsakir',
      smatt: 'Tölurnar eru um 40 sem höfðu látist. Í sömu rannsókn voru 525 á lífi. Öndunarbilun var algengust hjá börnum yngri en 6 ára.',
    },
    {
      t: 'Erfðir', h: 'Mörg gen geta átt í hlut', x: 'Breytingar í yfir 35 genum geta valdið Joubert. Erfðirnar eru oftast víkjandi.', r: ['jou_erfdir', 'jou_tidni'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Tvö heil', x: 'Barnið er ekki með heilkennið og ber það ekki áfram.' },
        { n: 'Arfberi', x: 'Eitt gen er heilt og það dugar.' },
        { n: 'Tvö breytt', x: 'Barnið er með Joubert.', r: ['jou_erfdir'] },
      ],
      smatt: 'Genin eru á mörgum litningum og hér er einn þeirra sýndur. Eitt þeirra er á X-litningi og erfist öðruvísi.',
    },
    {
      t: 'Fjöldinn', h: 'Sjaldgæft', x: 'Talið er að 1 af hverjum 80.000 til 100.000 sé með Joubert.', r: ['jou_tidni'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      hlekkir: [['#/sjukdomar/blodrunyru', 'Blöðrunýru: annar galli í sama hári']],
    },
  ],
  breytt: [
    { n: 'Greiningin', adur: 'Marie Joubert lýsti fjórum systkinum árið 1969. Þá var greint eftir einkennum.', nu: 'Molar tooth sign var lýst á tíunda áratugnum. Nú er greint með segulómun og genaprófi.', vissa: 'stadfest', r: ['jou_throski', 'jou_mynd'] },
    { n: 'Orsökin', adur: 'Lengi var ekki vitað hvað tengdi einkenni í heila, augum og nýrum.', nu: 'Þau tengjast öll sama hárinu á frumunum. Joubert telst til ciliopathies.', vissa: 'stadfest', r: ['jou_throski', 'jou_shh'] },
  ],
  spurn: [
    { q: 'Hverju líkist heilastofninn á segulómun í Joubert?', o: ['Jaxli', 'Fiðrildi', 'Skeifu', 'Stjörnu'], x: 'Það heitir molar tooth sign.', r: ['jou_throski'] },
    { q: 'Hvaða hluti litla heilans er lítill?', o: ['Hnykilormurinn', 'Ennisblað', 'Stúka', 'Dreki'], x: 'Hann er í miðjunni.', b: 'Gu 682; Ro 823' },
    { q: 'Hvað gerir primary cilium?', o: ['Nemur boð að utan', 'Slær til að flytja slím', 'Geymir erfðaefni', 'Framleiðir orku'], x: 'Það er eins og loftnet og hreyfist ekki.', b: 'Al 583' },
    { q: 'Hvernig er öndunin oft hjá nýburum með Joubert?', o: ['Hröð með hléum', 'Alltaf mjög hæg', 'Aðeins gegnum munninn', 'Óbreytt'], x: 'Hún lagast oftast með aldrinum.', r: ['jou_kynging', 'jou_augu'] },
    { q: 'Hvers vegna er höfðinu sveiflað til hliðar?', o: ['Erfitt er að færa augun viljandi', 'Heyrnin er skert', 'Hálsinn er stuttur', 'Nefið er stíflað'], x: 'Augun koma á eftir höfðinu.', r: ['jou_augu'] },
    { q: 'Hvers vegna er fylgst með nýrunum?', o: ['Um þriðjungur fær breytingar í þau', 'Þau vantar alltaf', 'Þau eru of stór hjá öllum', 'Þau stýra augunum'], x: 'Í rannsókn voru það 30 af hverjum 100.', r: ['jou_nyru'] },
  ],
}
