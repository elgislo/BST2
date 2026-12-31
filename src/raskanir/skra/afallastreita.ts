import type { Lykill, Roskun } from '../gerd'

const LYKILL: Lykill = [['#ff5a4a', 'Áfallið'], ['#ffd24a', 'Kveikja'], ['#ff7a4a', 'Viðvörun'], ['#6fc4f0', 'Bremsa úr framheila'], ['#7fe0a0', 'Boð um öruggan stað']]
const HORN: Roskun['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const afallastreita: Roskun = {
  id: 'afallastreita', n: 'Áfallastreituröskun', flokkur: 'afall', lina: 'Minningin gerist aftur í stað þess að vera liðin', litur: '#ff8a6a', leit: 'áfall ptsd endurupplifun martraðir ofbeldi slys stríð áfallastreita emdr',
  hvar: {
    h: 'Minnið og viðvörunin', x: 'Heilinn bregst við minningu eins og hættan sé enn til staðar. Smelltu á stað.', b: 'Me 584, 585',
    stadir: [
      { id: 'mandla', n: 'Mandla', p: [0.35, 6.86, 0.3], hl: 90, lif: ['mandla'], d: 7, m: 'Of næm', an: { h: 'Varar við hættu', x: 'Hún kveikir viðbragð á augabragði.', b: 'Me 561, 584' }, med: { h: 'Kveikir á minningu', x: 'Hljóð eða lykt sem minnir á áfallið dugar til að setja allt í gang.', b: 'Me 584, 585' } },
      { id: 'dreki', n: 'Dreki', p: [-0.35, 6.85, 0], hl: -90, lif: ['dreki'], d: 7, m: 'Þekkir samhengið illa', an: { h: 'Segir hvar og hvenær', x: 'Hann hjálpar til við að meta hvort staðurinn sé öruggur.', b: 'Me 584' }, med: { h: 'Minni að meðaltali', x: 'Tvíburarannsókn bendir til að hann geti hafa verið minni fyrir áfallið.', b: 'Me 584, 585' } },
      { id: 'ennis', n: 'Framheili', p: [0.2, 7.35, 0.75], hl: 90, lif: ['heili'], d: 7, m: 'Bremsan er veik', an: { h: 'Róar viðvörunina', x: 'Hann hjálpar óttanum að dvína þegar hættan er liðin hjá.', b: 'Me 585' }, med: { h: 'Minni virkni', x: 'Miðlægi hluti framheilans nær ekki að hemja möndluna.', b: 'Me 585' } },
      { id: 'nyrnahettur', n: 'Nýrnahettur', p: [0.55, 2.35, -0.1], hl: 90, lif: ['nyrnahettur'], d: 9, m: 'Oft minna kortisól', an: { h: 'Losa kortisól', x: 'Kortisól hjálpar heilanum að róast eftir streitu.', b: 'Me 584' }, med: { h: 'Slökkt of snemma', x: 'Margar rannsóknir finna lægra kortisól en meira noradrenalín. Ekki þó allar.', b: 'Me 583, 584' } },
    ],
  },
  bilun: {
    sena: 'Minningar', horn: HORN, lykill: LYKILL,
    heil: { h: 'Minningin er liðin', x: 'Erfið minning fær sinn stað í fortíðinni. Þú manst hana en veist að hún er búin.', b: 'Me 584' },
    sjuk: { h: 'Minningin gerist núna', x: 'Kveikja kallar minninguna fram og mandlan bregst við eins og hættan sé komin aftur.', b: 'Me 584, 585' },
  },
  framvinda: {
    sena: 'Minningar', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Fyrir áfallið', h: 'Minningar í röð', x: 'Ekki fá allir áfallastreituröskun sem lenda í áfalli. Erfðir, fyrri áföll og stuðningur skipta máli.', b: 'Me 583, 586' },
      { n: 'Fyrst á eftir', h: 'Allt á verði', x: 'Fólk sefur illa og er stöðugt á verði. Hjá mörgum dvínar þetta á næstu mánuðum en síður eftir ofbeldi.', b: 'Me 583', r: ['ge_nattura'] },
      { n: 'Röskunin', h: 'Aftur og aftur', x: 'Endurupplifun, martraðir og forðun halda áfram. Tilfinningar geta líka dofnað.', b: 'Me 583; RD 569' },
      { n: 'Úrvinnsla', h: 'Farið í gegnum minninguna', x: 'Með þjálfuðum meðferðaraðila nálgast fólk minninguna smám saman á öruggum stað.', b: 'Me 584', r: ['ge_afall'] },
      { n: 'Bati', h: 'Liðin tíð', x: 'Minningin hverfur ekki en hún ræður ekki lengur. Meirihluti þeirra sem ljúka meðferð uppfyllir ekki lengur skilmerkin.', r: ['ge_afall'] },
    ],
    smatt: 'Spjöldin sýna minningar til skýringar. Hjálparsíminn 1717 er opinn allan sólarhringinn og 112 í neyð. Bjarkarhlíð og Stígamót taka á móti fólki eftir ofbeldi.',
  },
  einkenni: [
    { id: 'endurupplifun', n: 'Endurupplifun', p: [0.35, 6.86, 0.3], x: 'Áfallið birtist aftur eins og það sé að gerast.', kedja: ['Mandlan bregst við eins og hætta sé á ferð.', 'Drekinn nær ekki að segja að staðurinn sé öruggur.', 'Minningin fékk ekki sinn stað í fortíðinni.'], b: 'Me 583, 584' },
    { id: 'martradir', n: 'Martraðir', p: [0.4, 7.2, 0.4], x: 'Fólk vaknar aftur og aftur og óttast að sofna.', kedja: ['Líkaminn er á verði líka á nóttunni.', 'Mikið er af noradrenalíni.', 'Kortisól nær ekki að róa kerfið.'], b: 'Me 583, 584' },
    { id: 'brugdid', n: 'Bregður mikið', p: [0.2, 3.95, 0.8], x: 'Hurðaskellur dugar til að hjartað hamist.', kedja: ['Semjukerfið fer í gang.', 'Mandlan er of næm.', 'Framheilinn hemur hana ekki.'], b: 'Me 584, 585' },
    { id: 'fordun', n: 'Forðun', p: [0.2, 7.35, 0.75], x: 'Fólk sneiðir hjá stöðum og samtölum sem minna á áfallið.', kedja: ['Forðunin léttir á í smástund.', 'Heilinn fær ekki að læra að staðurinn sé öruggur.', 'Kveikjan heldur krafti sínum.'], b: 'Me 583, 585' },
  ],
  maeling: {
    h: 'Hvernig er þetta greint?', x: 'Greiningin byggist á viðtali. Kortisól og heilamyndir sýna mun á hópum en duga ekki til að greina einstakling.', b: 'Me 583–585',
    lidir: [
      { id: 'endur', n: 'Upplifun', heil: 'Minningin er sár en liðin.', x: 'Minningar og draumar ryðjast fram án þess að fólk vilji það.', b: 'Me 583; RD 569', s: 0.5 },
      { id: 'fordun', n: 'Forðun', heil: 'Getur talað um atburðinn.', x: 'Fólk forðast allt sem minnir á áfallið.', b: 'Me 583', s: 0.5 },
      { id: 'lidan', n: 'Líðan', heil: 'Getur glaðst og slakað á.', x: 'Dofi, pirringur, sektarkennd eða fjarlægð frá öðrum.', b: 'Me 583', s: 0.5 },
      { id: 'fjoldi', n: 'Hve algengt?', heil: 'Flestir fá ekki röskunina eftir áfall.', x: 'Um 6% fólks í Bandaríkjunum fá röskunina á ævinni. Í könnunum á 71.083 manns víða um heim voru það um 4%. Eftir nauðgun eða pyntingar er hlutfallið miklu hærra.', b: 'Me 583', r: ['goldstein16', 'koenen17'], s: 0.25 },
    ],
  },
  kedja: ['Áfall', 'Minningin fær ekki sinn stað', 'Kveikja vekur möndluna', 'Endurupplifun og forðun'],
  lyf: [{ id: 'zoloft', skref: 'Ferjan', hlekkur: 2 }, { id: 'venlafaxin', skref: 'Ferjan', hlekkur: 2 }],
  spurn: [
    { q: 'Hvaða hluti heilans á að segja möndlunni að staðurinn sé öruggur?', o: ['Drekinn', 'Litli heili', 'Mænukylfan', 'Hnakkablaðið'], x: 'Drekinn þekkir samhengið og getur dregið úr viðbragði möndlunnar.', b: 'Me 584' },
    { q: 'Hvaða hormón mælist oft lægra í áfallastreituröskun?', o: ['Kortisól', 'Insúlín', 'Noradrenalín', 'Þýroxín'], x: 'Kerfið sem slekkur á kortisóli er of næmt. Noradrenalín er hins vegar oft hátt.', b: 'Me 583, 584' },
    { q: 'Hvað einkennir áfallastreituröskun?', o: ['Endurupplifun, forðun og stöðug spenna', 'Ofskynjanir og ruglað tal', 'Endurtekinn handþvottur', 'Aukin matarlyst'], x: 'Tilfinningar geta líka dofnað og svefninn raskast.', b: 'Me 583; RD 569' },
    { q: 'Fá allir áfallastreituröskun eftir alvarlegt áfall?', o: ['Nei, og það fer bæði eftir áfallinu og einstaklingnum', 'Já, alltaf', 'Aðeins hermenn', 'Aðeins börn'], x: 'Erfðir, fyrri áföll og lítill stuðningur auka líkurnar.', b: 'Me 583, 586' },
  ],
  visb: ['Kona lenti í alvarlegu bílslysi fyrir einu ári.', 'Hún sefur illa og dreymir slysið.', 'Hún tekur á sig langan krók til að sleppa við gatnamótin.', 'Þegar bíll flautar finnst henni hún vera aftur í slysinu.'],
}
