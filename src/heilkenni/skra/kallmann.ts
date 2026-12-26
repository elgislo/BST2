import type { Heilkenni } from '../gerd'

export const kallmann: Heilkenni = {
  id: 'kallmann', n: 'Kallmann', lina: 'Lyktarskyn vantar og kynþroski fer ekki af stað', litur: '#6ad8b0', leit: 'kallmann syndrome lyktarleysi anosmia GnRH kynþroski hypogonadotropic hypogonadism ANOS1 KAL1 lyktarklumba',
  skref: [
    {
      t: 'Ferðalagið', h: 'Frumur sem byrja í nefinu', x: 'Frumurnar sem setja kynþroskann af stað verða til við nefið á fósturskeiði. Þær þurfa að ferðast upp í undirstúku. Í Kallmann komast þær ekki alla leið.', r: ['kal_yfirlit', 'kal_chh'], vissa: 'stadfest', sena: 'Ferdalagid',
      lykill: [['#6ad8b0', 'Frumur sem losa GnRH'], ['#ffc050', 'Lyktarklumba'], ['#70b8f0', 'Undirstúka']],
      kostir: [
        { n: 'Komast alla leið', x: 'Þær fylgja taugaþráðum frá nefinu á 9. til 12. viku meðgöngu.', r: ['kal_yfirlit'] },
        { n: 'Stöðvast', x: 'Leiðsögnin bregst og frumurnar ná ekki í undirstúkuna.', r: ['kal_chh'] },
      ],
      smatt: 'Ferðin fer fram í fóstri en er sýnd hér á fullvöxnu höfði.',
    },
    {
      t: 'Lyktin', h: 'Lyktarklumbuna vantar', x: 'Lyktarskynið notar sömu leið. Þess vegna fer þetta tvennt saman.', b: '281; Gu 651', r: ['kal_chh'], vissa: 'stadfest', sena: 'Lyktin',
      lykill: [['#e87ab0', 'Lyktarefni'], ['#ffc050', 'Boð til heilans']],
      kostir: [
        { n: 'Með klumbu', x: 'Taugaþræðir ná upp um göt í beininu og skila boðum í klumbuna.', b: '281' },
        { n: 'Kallmann', x: 'Klumban er lítil eða engin. Fólk finnur þá litla eða enga lykt.', r: ['kal_chh'], b: 'Go 364' },
      ],
    },
    {
      t: 'Hormónin', h: 'Fyrsta boðið vantar', x: 'Undirstúkan sendir GnRH til heiladinguls. Hann losar þá LH og FSH sem vekja eggjastokka eða eistu.', b: '311; Gu 983', r: ['kal_chh'], vissa: 'stadfest', sena: 'Hormonin',
      kostir: [
        { n: 'Flestir', x: 'Boðin berast og kynkirtlarnir mynda hormón.', b: '311' },
        { n: 'Kallmann', x: 'Heiladingullinn fær engin boð. Kynkirtlarnir bíða þótt ekkert sé að þeim.', r: ['kal_chh'], b: 'GG 1120' },
      ],
      hlekkir: [['#/heilkenni/klinefelter', 'Klinefelter: hér er það kirtillinn sjálfur']],
    },
    {
      t: 'Aldurinn', h: 'Tvær bylgjur sem vantar', x: 'Kynhormónin fara tvisvar af stað. Fyrst í nokkra mánuði eftir fæðingu og svo aftur á unglingsárum.', r: ['kal_chh', 'kal_yfirlit'], vissa: 'stadfest', sena: 'Aldurinn',
      lykill: [['#6ad8b0', 'Flestir'], ['#e08a60', 'Kallmann']],
      kostir: [
        { n: 'Flestir', x: 'Fyrri bylgjan er hæst 4 til 12 vikum eftir fæðingu. Sú seinni er kynþroskinn.', r: ['kal_chh'] },
        { n: 'Kallmann', x: 'Hjá drengjum getur sést strax við fæðingu að eistun hafi ekki gengið niður. Hjá stúlkum sést oftast ekkert fyrr en blæðingar koma ekki.', r: ['kal_gen'] },
      ],
      smatt: 'Línurnar eru einfaldaðar. Hluti fólks með Kallmann byrjar á kynþroska sem stöðvast.',
    },
    {
      t: 'Einkennin', h: 'Fleira en lykt og hormón', x: 'Smelltu á staðina. Fæstir eru með allt.', r: ['kal_gen'], vissa: 'stadfest',
      stadir: [
        { id: 'undirstuka', n: 'Undirstúka', p: [0.2, 7.35, 0.5], hl: 90, lif: ['undirstuka'], d: 7, m: 'Vantar GnRH', med: { h: 'Undirstúka', x: 'Frumurnar sem losa GnRH vantar þar.', r: ['kal_chh'] } },
        { id: 'nef', n: 'Nef', p: [-0.2, 6.75, 0.65], hl: -90, sv: 'blettur', d: 7, m: 'Lítil eða engin lykt', med: { h: 'Nef', x: 'Nefið sjálft er oftast eins og hjá öðrum. Það er leiðin upp í heilann sem vantar.', b: 'Go 364', r: ['kal_chh'] } },
        { id: 'eyru', n: 'Heyrn', p: [0.55, 6.75, 0], hl: 90, sv: 'blettur', d: 7, m: 'Stundum skert', med: { h: 'Heyrn', x: 'Sumir heyra illa.', r: ['kal_gen'] } },
        { id: 'munnur', n: 'Munnur', p: [-0.12, 6.25, 0.6], hl: -90, sv: 'blettur', d: 7, m: 'Skarð eða tennur', med: { h: 'Munnur', x: 'Skarð í vör eða gómi kemur fyrir. Sumar tennur geta vantað.', r: ['kal_gen'] } },
        { id: 'nyru', n: 'Nýru', p: [-0.5, 1.85, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Stundum aðeins eitt', med: { h: 'Nýru', x: 'Annað nýrað vantar hjá sumum, einkum þegar genið ANOS1 er breytt.', r: ['kal_yfirlit', 'kal_gen'] } },
        { id: 'bein', n: 'Bein', p: [0.35, 0.6, 0.4], hl: 90, sv: 'blettur', d: 8, m: 'Þynnast án hormóna', med: { h: 'Bein', x: 'Kynhormón halda beinum þéttum. Án þeirra þynnast þau og geta brotnað.', r: ['kal_gen'] } },
        { id: 'hendur', n: 'Hendur', p: [2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Speglast stundum', med: { h: 'Hendur', x: 'Hjá sumum hreyfist hin höndin með.', r: ['kal_tauga'] } },
      ],
    },
    {
      t: 'Genin', h: 'Meira en 25 gen', x: 'Breyting í mörgum ólíkum genum getur valdið Kallmann og stundum fleiri en einu í senn. Fyrst fannst ANOS1, sem er á X-litningnum.', r: ['kal_yfirlit'], vissa: 'stadfest', sena: 'Erfdir',
      kostir: [
        { n: 'Synir', x: 'Þeir eru oftast með einn X. Breytt eintak dugar þá til.', r: ['kal_tauga'] },
        { n: 'Dætur', x: 'Þær eru með annað eintak til vara.' },
      ],
      smatt: 'Hér er aðeins sýnt hvernig ANOS1 erfist. Önnur gen erfast á annan hátt.',
    },
    {
      t: 'Speglunin', h: 'Hin höndin hreyfist með', x: 'Sumir geta ekki hreyft aðra höndina án þess að hin geri það líka. Það fylgir einkum breytingu í ANOS1.', r: ['kal_tauga', 'kal_yfirlit'], vissa: 'stadfest', sena: 'Speglunin',
      kostir: [
        { n: 'Önnur höndin', x: 'Hvor hönd hreyfist fyrir sig.' },
        { n: 'Spegilhreyfing', x: 'Hin höndin fylgir ósjálfrátt með.', r: ['kal_tauga'] },
      ],
    },
    {
      t: 'Meðferðin', h: 'Hormónin sem vantar', x: 'Kirtlarnir virka þegar þeir fá boð. Þess vegna er hægt að fara tvær leiðir.', r: ['kal_yfirlit'], vissa: 'stadfest', sena: 'Lyfin',
      kostir: [
        { n: 'Kynhormón', x: 'Testósterón eða estrógen úr lyfi kemur kynþroskanum af stað og ver beinin. Það vekur ekki frjósemi.', r: ['kal_yfirlit', 'kal_gen'] },
        { n: 'LH og FSH', x: 'Þau vekja kirtlana sjálfa. Margir geta þá eignast börn.', r: ['kal_yfirlit'] },
      ],
      smatt: 'Eista er sýnt sem dæmi. Það sama á við um eggjastokka.',
    },
    {
      t: 'Tölurnar', h: 'Margt er enn óþekkt', x: 'Genin skýra ekki allt og hjá sumum fer kerfið óvænt af stað.', r: ['kal_yfirlit'], vissa: 'liklegt', sena: 'Tolur',
      kostir: [
        { n: 'Gen finnst', x: 'Hjá um 40 af hverjum 100.', r: ['kal_yfirlit'] },
        { n: 'Fer sjálft í gang', x: 'Hjá allt að 20 af hverjum 100 byrjar líkaminn sjálfur að losa GnRH. Það endist ekki alltaf.', r: ['kal_yfirlit', 'kal_gen'] },
      ],
    },
    {
      t: 'Fjöldinn', h: 'Algengara hjá drengjum', x: 'Tölurnar telja alla sem vantar GnRH frá fæðingu. Um 60 af hverjum 100 þeirra finna líka litla eða enga lykt og eru þá með Kallmann.', r: ['kal_gen', 'kal_chh'], vissa: 'ovist', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Drengir', x: 'Um einn af 30.000.', r: ['kal_gen'] },
        { n: 'Stúlkur', x: 'Um ein af 125.000. Líklega fá margar þeirra aldrei greiningu.', r: ['kal_gen', 'kal_yfirlit'] },
      ],
      smatt: 'Aðrar heimildir nefna mun hærri tölur.',
    },
  ],
  breytt: [
    { n: 'Varir það alltaf?', adur: 'Talið var að kerfið færi aldrei af stað.', nu: 'Hjá 10 til 20 af hverjum 100 gerist það samt.', vissa: 'liklegt', r: ['kal_gen', 'kal_chh'] },
    { n: 'Frumurnar', adur: 'Talið var að aðeins fáar frumur losuðu GnRH.', nu: 'Í mannsfóstrum hafa um 10.000 fundist. Aðeins um 2.000 þeirra eru í undirstúkunni.', vissa: 'liklegt', r: ['kal_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvar verða frumurnar til sem losa GnRH?', o: ['Við nefið', 'Í nýrunum', 'Í eggjastokkum eða eistum', 'Í litla heilanum'], x: 'Þær ferðast svo upp í undirstúku.', r: ['kal_chh'] },
    { q: 'Hvaða skyn vantar oft í Kallmann?', o: ['Lyktarskyn', 'Sjón', 'Snertiskyn', 'Jafnvægisskyn'], x: 'Lyktarklumban er lítil eða engin.', r: ['kal_chh'] },
    { q: 'Hvers vegna fer kynþroskinn ekki af stað?', o: ['Boðin frá undirstúkunni vantar', 'Kynkirtlana vantar', 'Of mikið er af LH og FSH', 'Líkaminn þolir ekki hormónin'], x: 'Kirtlarnir geta unnið ef þeir fá boð.', b: 'Gu 983', r: ['kal_chh'] },
    { q: 'Hvað gerist fyrstu mánuðina eftir fæðingu hjá flestum?', o: ['Kynhormónin fara í gang um stund', 'Heiladingullinn hverfur', 'Lyktarskynið slokknar', 'Beinin hætta að vaxa'], x: 'Svo hvílist kerfið fram að unglingsárum.', r: ['kal_chh'] },
    { q: 'Hvaða líffæri vantar stundum öðrum megin?', o: ['Nýra', 'Lunga', 'Auga', 'Lifur'], x: 'Það sést einkum þegar ANOS1 er breytt.', r: ['kal_yfirlit'] },
    { q: 'Hvað geta LH og FSH gert sem lyf?', o: ['Vakið kynkirtlana', 'Búið til lyktarklumbu', 'Lagað genið', 'Lækkað blóðþrýsting'], x: 'Margir geta þá eignast börn.', r: ['kal_yfirlit'] },
  ],
}
