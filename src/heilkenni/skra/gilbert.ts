import type { Heilkenni } from '../gerd'

export const gilbert: Heilkenni = {
  id: 'gilbert', n: 'Gilbert og Crigler-Najjar', lina: 'Sama ensímið í lifrinni, allt frá svolítið hægu að alveg horfnu', litur: '#d8b84a', leit: 'gilbert crigler najjar bilirúbín gula ugt1a1 gul augu ljósameðferð lifur nýburi',
  skref: [
    {
      t: 'Litarefnið', h: 'Gult efni úr gömlu blóði', x: 'Þegar rauð blóðkorn eldast eru þau tekin í sundur. Úr hem verður gula litarefnið bilirúbín sem lifrin þarf að losna við.', b: 'Ro 605; Gu 840', r: ['gil_cn'], vissa: 'stadfest', sena: 'Leidin',
      lykill: [['#d04850', 'Rauð blóðkorn'], ['#e8b030', 'Bilirúbín'], ['#e0d8c0', 'Albúmín']],
      kostir: [
        { n: 'Í blóðinu', x: 'Bilirúbín leysist illa í vatni. Próteinið albúmín ber það til lifrarinnar.', b: 'Ro 605' },
        { n: 'Í galli', x: 'Lifrin festir glúkúrónsýru á það. Þá leysist það í vatni og fer með galli út í þarm.', b: 'Ro 605' },
      ],
      smatt: 'Um 80 til 90 af hverjum 100 hlutum bilirúbíns koma úr gömlum rauðum blóðkornum.',
    },
    {
      t: 'Ensímið', h: 'UGT1A1 ræður hraðanum', x: 'Ensímið UGT1A1 festir glúkúrónsýruna á. Breytingar í sama geni valda báðum heilkennunum. Dragðu sleðann.', b: 'GG 133; Ro 605–606', r: ['gil_cn'], vissa: 'stadfest', sena: 'Ensimid', sledi: 'Hve mikið vantar',
      lykill: [['#4a9ab0', 'UGT1A1'], ['#e8b030', 'Bilirúbín'], ['#8ac05a', 'Tilbúið til að fara út']],
      kostir: [
        { n: 'Fullt ensím', x: 'Lifrin hefur við og lítið bilirúbín er í blóðinu.', b: 'Ro 605' },
        { n: 'Gilbert', x: 'Minna er framleitt af ensíminu. Bilirúbín í blóði er 60 til 70 af hundraði hærra en hjá öðrum.', b: 'GG 133' },
        { n: 'Crigler-Najjar 2', x: 'Innan við tíundi hluti virkninnar er eftir. Gulan er meiri og varir ævilangt.', r: ['gil_cn'] },
        { n: 'Crigler-Najjar 1', x: 'Ekkert virkt ensím. Bilirúbínið hleðst upp strax eftir fæðingu.', b: 'GG 133', r: ['gil_cn'] },
      ],
      smatt: 'Fjöldi ensíma á myndinni er til skýringar.',
    },
    {
      t: 'Gul augu', h: 'Hvenær sést það?', x: 'Í Gilbert er gulan væg og kemur og fer. Margir vita ekki af henni fyrr en í blóðprufu.', b: 'Ro 606', r: ['gil_fasta'], vissa: 'stadfest', sena: 'Augad',
      kostir: [
        { n: 'Oftast', x: 'Ekkert sést. Lifrin er heil að öðru leyti.', b: 'Ro 606' },
        { n: 'Fasta, veikindi, átök', x: 'Þá getur bilirúbín hækkað um tíma og hvítan í auganu gulnað. Það gengur til baka.', r: ['gil_fasta'] },
        { n: 'Crigler-Najjar 1', x: 'Mikil gula frá fyrstu dögum ævinnar sem hverfur ekki af sjálfu sér.', r: ['gil_cn', 'gil_burdi'] },
      ],
      smatt: 'Gilbert kemur oftast í ljós á unglingsárum. Gula getur líka átt aðrar orsakir og þá þarf að finna þær.',
    },
    {
      t: 'Lyf', h: 'Fleira þarf á ensíminu að halda', x: 'Sum lyf fara sömu leið út og bilirúbín. Önnur trufla ensímið.', b: 'GG 133', vissa: 'stadfest', sena: 'Lyfin',
      lykill: [['#b070d0', 'Virkt efni úr írínótekan'], ['#d04a3c', 'Atasanavír'], ['#4a9ab0', 'UGT1A1']],
      kostir: [
        { n: 'Írínótekan', x: 'Virka efnið úr þessu krabbameinslyfi er óvirkjað af UGT1A1. Í Gilbert verður það lengur eftir og getur skaðað beinmerg og þarma.', b: 'GG 133' },
        { n: 'Atasanavír', x: 'Þetta HIV-lyf hamlar ensíminu. Þá hækkar bilirúbín og gula getur komið fram.', b: 'GG 133' },
      ],
    },
    {
      t: 'Gilbert og heilsa', h: 'Bilirúbín er ekki bara úrgangur', x: 'Gilbert er góðkynja. Bilirúbín er líka andoxunarefni og rannsóknir hafa fundið óvænt tengsl.', b: 'Ro 606', r: ['gil_ithrott', 'gil_lif'], vissa: 'ovist', sena: 'Heilsan',
      kostir: [
        { n: 'Dánartíðni', x: 'Í breskri rannsókn létust 24 af hverjum 10.000 á ári með Gilbert en 50 án þess. Enginn veit hvort bilirúbín er ástæðan.', r: ['gil_lif'], vissa: 'ovist' },
        { n: 'Afreksíþróttafólk', x: 'Í Tékklandi voru 22 af hverjum 100 með hækkað bilirúbín, en tæplega 10 af hverjum 100 öðrum.', r: ['gil_ithrott'], vissa: 'liklegt' },
        { n: 'Gallsteinar', x: 'Fólk með tvö eintök af Gilbert-geninu fékk gallsteina með einkennum um 22 af hundraði oftar.', r: ['gil_gallsteinar'], vissa: 'liklegt' },
      ],
      smatt: 'Þetta eru tengsl í stórum hópum. Þau sanna ekki að eitt valdi öðru.',
    },
    {
      t: 'Heilinn', h: 'Hættan í Crigler-Najjar', x: 'Þegar bilirúbín verður mjög hátt kemst það inn í heilann. Hjá nýburum er þröskuldurinn þangað veikari.', b: 'Ro 256; Gu 448', r: ['gil_cn'], vissa: 'stadfest', sena: 'Heilinn',
      lykill: [['#e8b030', 'Bilirúbín']],
      kostir: [
        { n: 'Lágt', x: 'Bilirúbínið er bundið við albúmín og verður eftir í blóðinu.', b: 'Ro 605', r: ['gil_cn'] },
        { n: 'Mjög hátt', x: 'Það sest í djúpkjarna og heilastofn og skemmir taugafrumur. Það heitir kjarnagula.', b: 'Ro 256; Gu 448' },
      ],
      smatt: 'Án meðferðar getur hættan skapast 5 til 14 dögum eftir fæðingu.',
    },
    {
      t: 'Ljósið', h: 'Ljós gerir verk ensímsins', x: 'Blátt ljós fer í gegnum húðina og breytir lögun bilirúbínsins. Þá kemst það út með galli án ensímsins.', b: 'Ro 256', r: ['gil_cn'], vissa: 'stadfest', sena: 'Ljosid',
      lykill: [['#e8b030', 'Bilirúbín'], ['#8ac05a', 'Breytt af ljósinu']],
      kostir: [
        { n: 'Án ljóss', x: 'Bilirúbínið safnast fyrir í húð og blóði.', b: 'Ro 605' },
        { n: 'Undir ljósi', x: 'Í gerð 1 þarf að liggja undir ljósi í 10 til 12 tíma á dag. Það dugar verr þegar barnið stækkar og húðin þykknar.', r: ['gil_cn'] },
      ],
      smatt: 'Í gerð 2 getur lyfið fenóbarbital lækkað bilirúbín um fjórðung. Í gerð 1 virkar það ekki því ekkert ensím er til að örva.',
    },
    {
      t: 'Lækning', h: 'Ný lifur eða nýtt gen', x: 'Hvort tveggja gefur líkamanum ensímið sem vantar.', r: ['gil_cn', 'gil_burdi'], vissa: 'liklegt', sena: 'Laekning',
      lykill: [['#4a9ab0', 'UGT1A1'], ['#e0e0f0', 'Veiruskel með geni']],
      kostir: [
        { n: 'Lifrarígræðsla', x: 'Ný lifur hefur heilt ensím. Þetta er eina staðfesta lækningin við gerð 1.', r: ['gil_cn', 'gil_burdi'], vissa: 'stadfest' },
        { n: 'Genameðferð', x: 'Tóm veiruskel ber heilt gen í lifrarfrumur. Þrír sem fengu stærri skammt þurftu ekki ljós í að minnsta kosti 78 vikur.', r: ['gil_cn'], vissa: 'ovist' },
      ],
      smatt: 'Aðeins fimm manns fengu genameðferðina í þessari rannsókn.',
    },
    {
      t: 'Hve margir', h: 'Annað mjög algengt, hitt afar sjaldgæft', x: 'Gilbert er með algengustu arfgengu breytingum í efnaskiptum. Crigler-Najjar er það ekki.', b: 'GG 133, 1711; Ro 606', r: ['gil_ithrott', 'gil_cn'], vissa: 'liklegt', sena: 'Fjoldinn',
      kostir: [
        { n: 'Gilbert', x: 'Tölurnar eru frá 2 til 12 af hverjum 100 eftir löndum og mæliaðferð. Myndin sýnir 10.', b: 'GG 133', r: ['gil_ithrott'] },
        { n: 'Crigler-Najjar', x: 'Um eitt barn af hverri milljón. Barnið þarf að fá breytt gen frá báðum foreldrum.', b: 'GG 1711', r: ['gil_cn'] },
      ],
      smatt: 'Punktarnir fyrir Crigler-Najjar eru aðeins þúsund. Í raun þyrfti þúsund slíkar myndir til að finna eitt barn.',
    },
  ],
  breytt: [
    { n: 'Úrgangur eða vörn', adur: 'Bilirúbín var talið úrgangur sem líkaminn þyrfti aðeins að losna við.', nu: 'Það er líka andoxunarefni. Lægri dánartíðni hefur sést hjá fólki með Gilbert en ástæðan er óviss.', vissa: 'ovist', r: ['gil_ithrott', 'gil_lif'] },
    { n: 'Eitt róf', adur: 'Gilbert og gerðir 1 og 2 af Crigler-Najjar voru taldar aðskildar.', nu: 'Þær stafa allar af breytingum í sama geni. Betra er að sjá þær sem róf eftir því hve mikið er eftir af ensíminu.', vissa: 'stadfest', r: ['gil_cn'] },
    { n: 'Genameðferð', adur: 'Ljós á hverjum degi og svo lifrarígræðsla voru einu leiðirnar í gerð 1.', nu: 'Genameðferð hefur lækkað bilirúbín hjá fáum einstaklingum. Lengri og stærri rannsóknir vantar.', vissa: 'ovist', r: ['gil_cn'] },
  ],
  spurn: [
    { q: 'Úr hverju verður bilirúbín til?', o: ['Hemi úr gömlum rauðum blóðkornum', 'Fitu í fæðu', 'Glúkósa', 'Vöðvapróteinum'], x: 'Hem er sá hluti blóðrauða sem bindur járn.', b: 'Ro 605' },
    { q: 'Hvað gerir UGT1A1 við bilirúbín?', o: ['Festir glúkúrónsýru á það', 'Brýtur það í járn', 'Breytir því í hem', 'Flytur það til heilans'], x: 'Þá leysist það í vatni og fer með galli.', b: 'Ro 605; GG 133' },
    { q: 'Hvað getur hækkað bilirúbín tímabundið í Gilbert?', o: ['Langvarandi fasta', 'Sólarljós', 'Að borða gulrætur', 'Góður svefn'], x: 'Veikindi og mikil áreynsla geta það líka.', r: ['gil_fasta'] },
    { q: 'Hvers vegna skiptir Gilbert máli þegar írínótekan er gefið?', o: ['Virka efnið hverfur hægar úr líkamanum', 'Lyfið virkar ekki', 'Lyfið verður gult', 'Lyfið eykur ensímið'], x: 'Sama ensím óvirkjar lyfið og bilirúbín.', b: 'GG 133' },
    { q: 'Hvers vegna dugar ljós gegn gulu?', o: ['Það breytir lögun bilirúbíns svo það komist út', 'Það drepur bakteríur', 'Það hitar lifrina', 'Það myndar nýtt ensím'], x: 'Þá þarf ekki að festa glúkúrónsýru á það.', b: 'Ro 256', r: ['gil_cn'] },
    { q: 'Hvað er kjarnagula?', o: ['Bilirúbín sest í heilann og skemmir hann', 'Gul húð eftir gulrætur', 'Steinar í gallblöðru', 'Annað heiti á Gilbert'], x: 'Hún er helsta hættan í Crigler-Najjar gerð 1.', b: 'Ro 256; Gu 448' },
  ],
}
