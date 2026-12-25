import type { Heilkenni } from '../gerd'

export const malloryweiss: Heilkenni = {
  id: 'malloryweiss', n: 'Mallory-Weiss-heilkenni', lina: 'Slímhúð rifnar við kröftug uppköst', litur: '#c84a58', leit: 'mallory weiss syndrome uppköst rifa vélinda blóð boerhaave áfengi',
  skref: [
    {
      t: 'Uppköstin', h: 'Þrýstingurinn fer upp', x: 'Þegar fólk kastar upp þrýsta þindin og kviðvöðvarnir á magann. Um leið slaknar á hringvöðvanum neðst í vélinda svo innihaldið komist upp.', b: 'Gu 803', vissa: 'stadfest', sena: 'Uppkostin',
      lykill: [['#c8b070', 'Magainnihald'], ['#c02838', 'Blóð']],
      kostir: [
        { n: 'Oftast', x: 'Vöðvinn slaknar í tæka tíð og opið víkkar.', b: 'Gu 803; Ro 559' },
        { n: 'Löng uppköst', x: 'Talið er að vöðvinn hætti að slakna. Þá tognar á veggnum þar til slímhúðin rifnar.', b: 'Ro 559', vissa: 'liklegt' },
      ],
    },
    {
      t: 'Rifan', h: 'Grunn rifa við magaopið', x: 'Rifan er löng og mjó, frá millimetrum upp í nokkra sentimetra. Hún liggur oftast yfir mótin þar sem vélinda verður að maga.', b: 'Ro 559', vissa: 'stadfest', sena: 'Rifan',
      lykill: [['#d8857e', 'Slímhúð'], ['#e0b898', 'Slímhúðarbeður'], ['#a8464e', 'Vöðvi'], ['#c8a8a0', 'Ysta lag']],
      kostir: [
        { n: 'Heill veggur', x: 'Veggurinn er í nokkrum lögum. Innst er slímhúðin, hér efst.', b: 'Gu 753' },
        { n: 'Mallory-Weiss', x: 'Aðeins innstu lögin rifna. Þar eru æðar og því blæðir.', b: 'Ro 559', r: ['mw_sneid'] },
        { n: 'Boerhaave', x: 'Hér rifnar allur veggurinn. Það er annað heilkenni, mjög sjaldgæft og lífshættulegt.', b: 'Ro 559, 560' },
      ],
    },
    {
      t: 'Blæðingin', h: 'Blóð sem kemur upp', x: 'Fyrsta merkið er oftast blóð í uppköstum. Það þarf alltaf að skoða strax á bráðamóttöku. Smelltu á staðina.', b: 'Ro 559', r: ['mw_sneid'], vissa: 'stadfest',
      stadir: [
        { id: 'velinda', n: 'Vélinda', p: [0.1, 3.1, 0.6], hl: 90, lif: ['velinda'], d: 7, m: 'Rifan', med: { h: 'Neðst í vélinda', x: 'Hér er rifan, við mótin að maganum.', b: 'Ro 559' } },
        { id: 'magi', n: 'Magi', p: [0.35, 2.55, 0.6], hl: 90, lif: ['magi'], d: 7, m: 'Blóð safnast', med: { h: 'Magi', x: 'Blóð getur safnast í maganum og komið upp með næstu uppköstum.', b: 'Ro 559', r: ['mw_sneid'] } },
        { id: 'ristill', n: 'Ristill', p: [-0.6, 1.35, 0.6], hl: -90, lif: ['risristill', 'thverristill', 'fallristill'], d: 7, m: 'Svartar hægðir', med: { h: 'Ristill', x: 'Blóð sem fer niður meltingarveginn litar hægðirnar svartar.', r: ['mw_sneid'] } },
      ],
    },
    {
      t: 'Orsakir', h: 'Áfengi er algeng ástæða', x: 'Endurtekin og kröftug uppköst geta leitt til rifu, oft eftir mikla drykkju. Súlurnar sýna rannsókn á 128 manns.', b: 'Ro 559', r: ['mw_orsakir'], vissa: 'liklegt', sena: 'Orsakir',
      kostir: [
        { n: 'Drykkja', x: 'Um 44 af hverjum 100 höfðu drukkið of mikið áfengi.', r: ['mw_orsakir'] },
        { n: 'Magakvillar', x: 'Um 34 af hverjum 100 voru með kvilla í maga.', r: ['mw_orsakir'] },
        { n: 'Annað', x: 'Hjá hinum, um 23 af hverjum 100, var ástæðan önnur eða óþekkt.', r: ['mw_orsakir'] },
      ],
      smatt: 'Miðgildi aldurs var 51 ár og karlar voru um 3,6 sinnum fleiri en konur.',
    },
    {
      t: 'Gróandinn', h: 'Slímhúðin grær hratt', x: 'Rifan er grunn og grær oftast hratt og að fullu. Sjaldan þarf skurðaðgerð.', b: 'Ro 559', vissa: 'stadfest', sena: 'Gromin',
      kostir: [
        { n: 'Blæðir', x: 'Slímhúðin er opin og blóð lekur úr æðum undir henni.', b: 'Ro 559' },
        { n: 'Storknar', x: 'Blóðflögur og fíbrín loka æðunum.', b: 'Gu 451, 453' },
        { n: 'Gróin', x: 'Slímhúðin er heil á ný.', b: 'Ro 559' },
      ],
    },
    {
      t: 'Speglun', h: 'Æðinni lokað innan frá', x: 'Rifan sést í magaspeglun. Blæði enn er hægt að loka æðinni um leið.', r: ['mw_speglun', 'mw_blaeding', 'mw_mynd'], vissa: 'stadfest', sena: 'Klemman',
      kostir: [
        { n: 'Blæðir enn', x: 'Þá er gripið inn í, til dæmis með klemmu eða sprautu.', r: ['mw_speglun', 'mw_blaeding'] },
        { n: 'Með klemmu', x: 'Klemman heldur börmunum saman og blæðingin stöðvast.', r: ['mw_speglun', 'mw_blaeding'] },
      ],
      smatt: 'Í einni rannsókn voru 28 með rifu. Hjá 64% þeirra var blæðingin hætt þegar speglað var.',
    },
    {
      t: 'Fjöldinn', h: 'Lítill hluti af blæðingum', x: 'Í einni rannsókn voru um 6 af hverjum 100 blæðingum ofarlega í meltingarvegi vegna Mallory-Weiss. Æðahnútar voru ekki taldir með.', r: ['mw_orsakir'], vissa: 'liklegt', sena: 'Fjoldinn',
      hlekkir: [['#/sjukdomar/magasar', 'Magasár']],
      smatt: 'Aðrar rannsóknir hafa fengið um 5 og 13 af hverjum 100.',
    },
  ],
  breytt: [
    { n: 'Hve algengt', adur: 'Rifan fannst sjaldan áður en farið var að spegla fólk strax við blæðingu.', nu: 'Rannsókn frá 1974 sýndi að hún er nokkuð algeng orsök blæðinga.', vissa: 'stadfest', r: ['mw_1974'] },
    { n: 'Inngrip', adur: 'Óljóst var hverjir þyrftu meðferð í speglun.', nu: 'Rannsókn benti til að aðeins þeir sem blæðir hjá, eða bera merki um nýlega blæðingu, þurfi hana.', vissa: 'liklegt', r: ['mw_blaeding'] },
  ],
  spurn: [
    { q: 'Hvað rifnar í Mallory-Weiss?', o: ['Slímhúðin við magaopið', 'Allur veggur magans', 'Þindin', 'Raddböndin'], x: 'Rifan er grunn.', b: 'Ro 559' },
    { q: 'Hvað kemur oftast á undan?', o: ['Kröftug uppköst', 'Langt hlaup', 'Stakur hósti', 'Löng fasta'], x: 'Oft í tengslum við mikla áfengisdrykkju.', b: 'Ro 559' },
    { q: 'Hvernig er Boerhaave öðruvísi?', o: ['Allur veggurinn rifnar', 'Rifan er í ristli', 'Það blæðir aldrei', 'Það er arfgengt'], x: 'Það er sjaldgæft og lífshættulegt.', b: 'Ro 559, 560' },
    { q: 'Hvað skapar þrýstinginn við uppköst?', o: ['Þind og kviðvöðvar', 'Hjartað', 'Barkakýlið', 'Smágirnið'], x: 'Maginn klemmist á milli þeirra.', b: 'Gu 803' },
    { q: 'Hvernig fer oftast?', o: ['Rifan grær hratt og að fullu', 'Rifan grær aldrei', 'Maginn er fjarlægður', 'Rifan verður að æxli'], x: 'Sjaldan þarf skurðaðgerð.', b: 'Ro 559' },
    { q: 'Hvers vegna geta hægðir orðið svartar?', o: ['Blóð hefur farið niður meltingarveginn', 'Of mikið gall', 'Of lítið vatn', 'Sýking í ristli'], x: 'Blóðið breytir um lit á leiðinni.', r: ['mw_sneid'] },
  ],
}
