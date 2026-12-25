import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e2b84e', 'Andlitstaug'], ['#d8c49c', 'Bein'], ['#8af0ff', 'Taugaboð'], ['#b8a8f0', 'Bólgufruma'], ['#c83038', 'Æð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const andlitslomun: Sjukdomur = {
  id: 'andlitslomun', n: 'Andlitslömun (Bell)', flokkur: 'heili', iBlodi: false, lina: 'Bólgin andlitstaug lamar annan helming andlitsins', litur: '#e0b050', leit: 'bells palsy bell lömun andlitslömun andlitstaug sjöunda heilataug skakkt bros augnlok facial nerve',
  hvar: {
    h: 'Í andlitstauginni', x: 'Hún liggur um þröng beingöng á leið sinni út í andlitið. Smelltu á stað.', b: 'Gr 920–921', r: ['bel_orsok'],
    stadir: [
      { id: 'taug', n: 'Andlitstaugin', p: [-0.55, 6.5, 0.05], hl: -90, sv: 'blettur', d: 7, m: 'Bólgin í beininu', an: { h: 'Sjöunda heilataugin', x: 'Hún stjórnar vöðvunum sem sýna svipbrigði.', b: '194; Gr 920' }, med: { h: 'Ekkert pláss til að bólgna', x: 'Beinið gefur ekki eftir og því þrýstir bólgan á taugina sjálfa.', r: ['bel_orsok'] } },
      { id: 'auga', n: 'Auga', p: [-0.22, 6.75, 0.75], hl: -90, lif: ['augu'], m: 'Lokast ekki', med: { h: 'Augað getur þornað', x: 'Hornhimnan er óvarin þegar augnlokið nær ekki niður. Tárin geta líka minnkað.', b: 'Gr 921', r: ['bel_leid'] } },
      { id: 'munnur', n: 'Munnur', p: [0.05, 6.05, 0.8], hl: 90, sv: 'blettur', d: 6, m: 'Munnvikið sígur', med: { h: 'Slef og skakkt bros', x: 'Bragð getur líka breyst fremst á tungunni sömu megin.', b: '194; Gr 921' } },
    ],
  },
  bilun: {
    sena: 'Andlitstaug', horn: HORN, lykill: LYKILL,
    heil: { h: 'Boðin ná til vöðvanna', x: 'Taugaþræðirnir liggja saman í göngum í gagnaugabeininu.', b: 'Gr 920' },
    sjuk: { h: 'Taugin klemmist', x: 'Boðin stöðvast og allur andlitshelmingurinn lamast, ennið líka.', b: '194; Gr 921', r: ['bel_orsok'] },
  },
  framvinda: {
    sena: 'Andlitstaug', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Bros, augabrúnir og augnlok', x: 'Ein taug hvorum megin sér um þetta allt.', b: '194; Gr 920' },
      { n: 'Bólga', h: 'Taugin þrútnar', x: 'Orsökin er ekki staðfest. Margt bendir til þess að herpes simplex-veira vakni í tauginni.', b: '194', r: ['bel_orsok'] },
      { n: 'Klemma', h: 'Blóðflæðið versnar', x: 'Beingöngin þrengja að og taugin fær minna súrefni. Máttleysið kemur hratt.', r: ['bel_orsok', 'bel_leid'] },
      { n: 'Lömun', h: 'Annar helmingurinn hreyfist ekki', x: 'Ekki er hægt að hrukka ennið, loka auganu eða setja stút á munninn þeim megin.', b: '194' },
      { n: 'Bati', h: 'Oftast gengur þetta til baka', x: 'Um 7 af 10 ná sér að fullu án meðferðar. Hjá flestum byrjar batinn innan þriggja vikna.', r: ['bel_saga'] },
    ],
    smatt: 'Skyndileg andlitslömun getur verið slag. Þá þarf að hringja strax í 112. Það er ekki hægt að greina á milli heima. Stundum vaxa taugaþræðir á rangan stað í batanum og þá hreyfist til dæmis augað þegar fólk brosir.',
  },
  einkenni: [
    { id: 'enni', n: 'Ennið er slétt', p: [-0.3, 7.2, 0.65], x: 'Við slag heldur ennið oft hreyfingunni því það fær boð frá báðum heilahvelum.', kedja: ['Ennisvöðvinn fær engin boð.', 'Öll taugin er klemmd neðan við heilann.'], b: '194; Gr 921' },
    { id: 'auga', n: 'Augað lokast ekki', p: [-0.22, 6.75, 0.75], x: 'Það þornar og verður aumt.', kedja: ['Hringvöðvi augans er lamaður.', 'Boðin stöðvast í beingöngunum.'], b: '194; Gr 921', r: ['bel_leid'] },
    { id: 'munnvik', n: 'Munnvikið hangir', p: [-0.2, 6.0, 0.78], x: 'Brosið verður skakkt og munnvatn lekur.', kedja: ['Vöðvarnir við munninn eru slakir.', 'Taugin er bólgin.'], b: '194' },
    { id: 'hljod', n: 'Hljóð verða hávær', p: [-0.6, 6.6, 0.05], x: 'Bragð getur líka dofnað.', kedja: ['Lítill vöðvi í miðeyranu slaknar.', 'Grein til hans kemur frá sömu taug.'], b: 'Gr 921, 963' },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Skoðun og saga segja mest. Fyrst þarf að útiloka slag og aðrar orsakir.', r: ['bel_leid'],
    lidir: [
      { id: 'enni', n: 'Hrukka ennið', heil: 'Báðar hliðar hrukkast.', x: 'Ef ennið er líka lamað er skaðinn í tauginni sjálfri. Ef það sleppur getur skaðinn verið í heilanum.', b: 'Gr 921', s: 0.75 },
      { id: 'lok', n: 'Loka augunum fast', heil: 'Bæði lokast.', x: 'Augað sem nær ekki að lokast þarf vernd. Það er metið strax.', b: '194', r: ['bel_leid'], s: 0.75 },
      { id: 'tidi', n: 'Endurmat', heil: 'Á ekki við.', x: 'Batinn á að vera hafinn innan nokkurra vikna. Ef hann er ófullkominn eftir þrjá mánuði er málið skoðað betur. Rannsóknir á borð við mynd eru ekki gerðar sjálfkrafa hjá öllum.', r: ['bel_leid', 'bel_saga'], s: 1 },
    ],
  },
  kedja: ['Andlitstaugin bólgnar', 'Beingöngin þrengja að henni', 'Boðin stöðvast', 'Augað er óvarið'],
  lyf: [{ id: 'prednisolon', skref: 'Viðtakinn', hlekkur: 0 }],
  inngrip: [
    { id: 'steri', n: 'Barksteri snemma', hlekkur: 1, an: 3, med: 5, h: 'Minni bólga í þröngum göngum', x: 'Þegar prednisólon var gefið innan 72 klukkustunda höfðu 83 af 100 náð sér eftir þrjá mánuði, en 64 án þess. Veirulyfið aciclovir eitt og sér breytti engu.', r: ['bel_nejm', 'bel_coch'] },
    { id: 'augnvorn', n: 'Vernd fyrir augað', hlekkur: 3, an: 3, med: 6, h: 'Hornhimnan þornar ekki', x: 'Augndropar halda auganu röku og því er lokað með límbandi á nóttunni. Þetta læknar ekki taugina en ver sjónina á meðan.', r: ['bel_auga', 'bel_leid'] },
  ],
  spurn: [
    { q: 'Hvers vegna er bólgan svona skaðleg hér?', o: ['Taugin er í þröngum beingöngum', 'Taugin er sú lengsta í líkamanum', 'Hún er í lausum fituvef', 'Hún er inni í auganu'], x: 'Beinið gefur ekki eftir og þrýstingurinn lendir á tauginni.', r: ['bel_orsok'] },
    { q: 'Hvað bendir frekar til skaða í heilanum en í tauginni?', o: ['Ennið hreyfist enn', 'Ennið er líka lamað', 'Bragðið breytist', 'Hljóð verða hávær'], x: 'Ennið fær boð frá báðum heilahvelum. Hvort tveggja þarf samt að skoða strax.', b: 'Gr 921' },
    { q: 'Hve margir ná sér að fullu án meðferðar?', o: ['Um 7 af 10', 'Um 1 af 10', 'Enginn', 'Allir'], x: 'Í stórri danskri rannsókn voru það 71%.', r: ['bel_saga'] },
    { q: 'Hvers vegna þarf að vernda augað?', o: ['Það lokast ekki og þornar', 'Taugin er í sjáaldrinu', 'Það getur dottið út', 'Birtan lamar taugina'], x: 'Hornhimnan getur særst.', r: ['bel_leid'] },
  ],
  visb: ['Ég vaknaði svona.', 'Heyrnin er viðkvæm öðrum megin.', 'Augað vill ekki lokast.', 'Brosið er skakkt og ennið slétt öðrum megin.'],
}
