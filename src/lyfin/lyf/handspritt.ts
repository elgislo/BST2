import type { Lyfjagogn } from '../gerd'

export const handspritt: Lyfjagogn = {
  id: 'handspritt', n: 'Handspritt', efni: 'Etanól eða ísóprópanól', flokkur: 'syking', lina: 'Handhreinsun', litur: '#d8f0ff', stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  systur: [['Própanól'], '', ['mcdsott']],
  ferd: [
    { id: 'hud', n: 'Hendur', h: 'Nuddað á hendurnar', x: 'Alkóhól er mikið notað til að hreinsa húð og fleti. Oft er öðru efni bætt við, til dæmis klórhexidíni, sem situr eftir á húðinni þegar alkóhólið gufar upp.', r: ['mcdsott'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Sýklarnir', h: 'Skemmir himnur og prótein', x: 'Talið er að alkóhól skemmi himnur og afmyndi prótein hratt. Til þess þarf vatn. Virknin er best í 60–90% styrk en miklu minni undir 50%.', r: ['mcdsott'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hendur', n: 'Hendurnar', p: [2.1, 0.2, 0.5], hl: 90, sv: 'blettur', d: 9, m: 'Drepur flesta sýkla hratt', med: { h: 'Ekki gró', x: 'Alkóhól drepur hratt bakteríur, líka berklabakteríur, og veirur og sveppi. Það drepur ekki gró. 80–90% etanól vinnur líka á nóró- og rótaveirum.', r: ['mcdsott', 'etpvsauer'] } },
    { id: 'spitali', n: 'Sjúkrahúsið', p: [0.35, 2.2, 0.9], hl: -70, sv: 'blettur', m: 'Færri sýkingar á sjúkrahúsi', an: { h: 'Óhreinar hendur', x: 'Handhreinsun kemur í veg fyrir að sýklar berist milli sjúklinga, en starfsfólk gleymir henni oft.', r: ['pittet'] }, med: { h: 'Spritt við rúmin', x: 'Á sjúkrahúsi í Genf jókst handhreinsun úr 48% í 66% þegar spritt var sett við rúmin. Á sama tíma fækkaði sýkingum sem fólk fékk á sjúkrahúsinu úr 16,9% í 9,9% og MÓSA-smitum um meira en helming.', r: ['pittet'] } },
  ],
  auka: [
    { id: 'erting', n: 'Erting í húð', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Lítil', h: 'Minni en af sápu', x: 'Í rannsókn á húð ertu alkóhóllausnir lítið meira en vatn. Sápuefnið sodium lauryl sulfate erti miklu meira og þurrkaði húðina.', r: ['sprerting'] },
  ],
  spurn: [
    { q: 'Drepur alkóhól gró?', o: ['Nei', 'Já, öll', 'Aðeins í 100% styrk', 'Aðeins á nóttunni'], x: 'Alkóhól drepur bakteríur, veirur og sveppi en ekki gró.', r: ['mcdsott'] },
    { q: 'Í hvaða styrk virkar alkóhól best?', o: ['60–90%', '10–30%', '100%', 'Undir 50%'], x: 'Alkóhólið þarf vatn til að virka.', r: ['mcdsott'] },
  ],
}
