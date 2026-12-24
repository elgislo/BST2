import { useState } from 'react'
import Sena, { type Still } from '../components/Sena'
import { H, Kafli, Val } from '../components/Smatt'

type Lina = 'T' | 'B'
interface Stig { t: string; stadur: string; mesh: string[]; mid: [number, number, number]; fjar: number; x: string; b?: string; r?: string[] }
const MERGUR = { stadur: 'Rauður beinmergur', mesh: ['beinmergur', 'laerleggir'], mid: [0, 1.4, 0] as [number, number, number], fjar: 14 }
const HOST = { stadur: 'Hóstarkirtill', mesh: ['hostarkirtill'], mid: [0, 4.44, 0.5] as [number, number, number], fjar: 5 }
const MILTA = { stadur: 'Milta (og eitlar)', mesh: ['milta'], mid: [0.7, 2.37, 0] as [number, number, number], fjar: 5 }
const FERLI: Record<Lina, Stig[]> = {
  T: [
    { t: 'Uppruni', ...MERGUR, x: 'Forverar T-frumna verða til úr stofnfrumum í rauðum beinmerg og ferðast þaðan í hóstarkirtil.', b: '414' },
    { t: 'Jákvætt val', ...HOST, x: 'Í berki kirtilsins bera frumurnar bæði CD4 og CD8. Þær sem fá veikt boð um T-frumuviðtakann frá eigin MHC-sameindum lifa af og þroskast áfram.', r: ['hu'] },
    { t: 'Neikvætt val', ...HOST, x: 'Frumurnar færast inn í merg kirtilsins. Þar er sjálfsofnæmum frumum, sem fá sterkt boð, eytt eða beint í hlutverk T-stýrifrumna. Slíkt val getur líka orðið í berkinum.', r: ['hu'] },
    { t: 'Útskrift', ...HOST, x: 'Aðeins um 2% óþroskaðra T-frumna sem koma í kirtilinn ná fullum þroska. Hinar deyja stýrðum frumudauða. T-hjálparfrumur og T-drápsfrumur fara út í blóðið.', b: '409, 414' },
    { t: 'Virkjun', ...MILTA, x: 'T-frumur leita frá rauðkviku til hvítkviku miltans, þar sem angafrumur geta sýnt þeim mótefnavaka úr blóði. T-fruma þarf að þekkja mótefnavakann og fá um leið annað örvandi boð til að virkjast.', b: '418', r: ['kim'] },
    { t: 'Klónval', ...MILTA, x: 'Virkjuð T-fruma fjölgar sér. Sumar dótturfrumur verða virkar T-frumur en aðrar langlífar minnisfrumur.', b: '418–419' },
  ],
  B: [
    { t: 'Uppruni og þroskun', ...MERGUR, x: 'B-frumur verða til úr stofnfrumum í rauðum beinmerg og ljúka þroskun sinni þar, ólíkt T-frumum.', b: '414' },
    { t: 'Viðtaki', ...MERGUR, x: 'Áður en B-fruma yfirgefur merginn myndar hún viðtaka í frumuhimnu sinni sem þekkir tiltekinn mótefnavaka.', b: '414' },
    { t: 'Virkjun', ...MILTA, x: 'B-fruma í eitli, milta eða slímhúðartengdum eitilvef bindur mótefnavaka. Hún getur brugðist við óunnum mótefnavaka, en svarið verður mun öflugra ef hún vinnur hann og T-hjálparfruma örvar hana.', b: '420' },
    { t: 'Klónval', ...MILTA, x: 'Virkjuð B-fruma fjölgar sér og verður að klóni plasmafrumna og B-minnisfrumna.', b: '420' },
    { t: 'Mótefni', ...MILTA, x: 'Nokkrum dögum eftir snertingu við mótefnavaka seytir plasmafruma hundruðum milljóna mótefna á dag í 4 til 5 daga, þar til hún deyr.', b: '420' },
  ],
}

const SAMAN: [string, string, string, string][] = [
  ['Uppruni', 'Stofnfrumur í rauðum beinmerg', 'Stofnfrumur í rauðum beinmerg', '414'],
  ['Þroskun', 'Rauður beinmergur', 'Hóstarkirtill', '414'],
  ['Hvað þær þekkja', 'Mótefnavaka í eitilvökva, millifrumuvökva eða blóðvökva', 'Aðeins búta af mótefnavökum sem eru sýndir með MHC', '417'],
  ['Tegund varna', 'Mótefnabundnar (vessabundnar)', 'Frumubundnar. T-hjálparfrumur styðja báðar gerðir', '415'],
  ['Helsta skotmark', 'Sýklar utan frumna', 'Sýklar inni í frumum, sumar krabbameinsfrumur og ígræddur vefur', '415'],
  ['Virkar frumur', 'Plasmafrumur', 'Virkar T-hjálparfrumur og T-drápsfrumur', '415'],
  ['Minni', 'B-minnisfrumur', 'T-minnisfrumur', '415'],
]
const IG: [string, string, string][] = [
  ['IgG', 'um 80%', 'Eini flokkurinn sem fer yfir fylgju'],
  ['IgA', '10–15%', 'Í svita, tárum, munnvatni, slími og brjóstamjólk'],
  ['IgM', '5–10%', 'Seytt fyrst eftir fyrstu snertingu við mótefnavaka'],
  ['IgD', 'um 0,2%', 'Viðtaki á B-frumum, á þátt í virkjun þeirra'],
  ['IgE', '< 0,1%', 'Ofnæmisviðbrögð og vörn gegn sníkjuormum'],
]
const LITUR: Record<string, string> = { beinmergur: '#e7d9bd', laerleggir: '#e7d9bd', hostarkirtill: '#8fd0c3', milta: '#c9759c' }

export function Varnir() {
  const [lina, setLina] = useState<Lina>('T')
  const [i, setI] = useState(0)
  const ferli = FERLI[lina]
  const s = ferli[i]
  const still = (n: string): Still => {
    if (n === 'hud') return { litur: '#b7a8ec', draugur: true }
    if (!LITUR[n]) return { litur: '#fff', synilegt: false }
    const virkt = s.mesh.includes(n)
    return { litur: LITUR[n], ljomi: virkt, gegn: virkt ? 1 : 0.22, merki: s.mesh[0] === n ? s.stadur : undefined }
  }
  return (
    <Kafli id="varnir" titill="B-frumur og T-frumur" inngangur={<>B- og T-frumur eru eitilfrumur sem bera sérhæfðar varnir líkamans. Báðar eiga uppruna í beinmerg en þroskast hvor á sínum stað. <H b="414" /></>}>
      <div className="abending">
        <h3>B-fruma er ekki β-fruma</h3>
        <p>B-frumur (B-eitilfrumur) eru hluti ónæmiskerfisins og verða að plasmafrumum sem mynda mótefni. β-frumur eru í briseyjum og mynda insúlín. <H b="317, 415" /></p>
      </div>
      <Val merki="Frumulína" gildi={lina} kostir={[['T', 'T-frumur'], ['B', 'B-frumur']]} onVelja={(l) => { setLina(l); setI(0) }} />
      <div className="svid">
        <Sena url="./models/likami.glb" still={still} mid={s.mid} fjar={s.fjar} lysing={`Ferð ${lina}-frumu: ${s.stadur}`} />
        <div className="hlid">
          <ol className="skref">{ferli.map((x, k) => <li key={x.t}><button type="button" aria-current={k === i ? 'step' : undefined} className={k <= i ? 'buid' : ''} onClick={() => setI(k)}>{x.t}</button></li>)}</ol>
          <div className="lysing" aria-live="polite"><h3>{s.stadur}</h3><p>{s.x} <H b={s.b} r={s.r} /></p></div>
          <div className="takkar">
            <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>Til baka</button>
            <button type="button" className="adal" onClick={() => setI(i === ferli.length - 1 ? 0 : i + 1)}>{i === ferli.length - 1 ? 'Byrja aftur' : 'Næsta skref'}</button>
          </div>
          {s.stadur === MILTA.stadur && <p className="aths">Eitlar eru ekki í líkaninu og miltað er sýnt sem dæmi um síðlægt eitillíffæri.</p>}
        </div>
      </div>
      <h3>Samanburður</h3>
      <div className="toflurammi"><table><thead><tr><th></th><th>B-frumur</th><th>T-frumur</th><th>Heimild</th></tr></thead><tbody>{SAMAN.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td><H b={r[3]} /></td></tr>)}</tbody></table></div>
      <div className="dalkar tveir">
        <div>
          <h3>Hvernig T-drápsfruma drepur</h3>
          <p>Hún þekkir sýkta frumu, festist við hana og losar efni úr kornum sínum. Granzým koma af stað stýrðum frumudauða. Perforín myndar göng í himnuna svo að fruman springur og granúlýsín eyðir örverunum. <H b="419" /></p>
          <h3>Fyrsta og annað svar</h3>
          <p>Við fyrstu snertingu hækka mótefni hægt, fyrst IgM og síðan IgG. Við næstu snertingu bregðast minnisfrumur við og svarið verður hraðara, öflugra og að mestu IgG. Á þessu byggist bólusetning. <H b="421–422" /></p>
        </div>
        <div>
          <h3>Flokkar mótefna</h3>
          <div className="toflurammi"><table><thead><tr><th>Flokkur</th><th>Hlutfall í blóði</th><th>Einkenni</th></tr></thead><tbody>{IG.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div>
          <p><H b="416" /></p>
        </div>
      </div>
    </Kafli>
  )
}

export function Klinik() {
  return (
    <Kafli id="klinik" titill="Þegar kerfin bregðast" inngangur="Dæmi sem tengja saman líffærafræði brissins, hormón, ensím og eitilfrumur.">
      <div className="tilfelli">
        <article>
          <h3>Sykursýki 1</h3>
          <p>Sjálfsofnæmissjúkdómur þar sem ónæmiskerfið eyðir β-frumum. Þegar einkenni koma fram hafa 80–90% þeirra þegar eyðst. <H b="321" /></p>
          <p>CD8⁺ T-frumur sem þekkja mótefnavaka úr briseyjum hafa fundist í eyjum látinna sjúklinga. <H r={['copp']} /></p>
          <p className="tengsl">Hér mætast kaflarnir um T-frumur og β-frumur.</p>
        </article>
        <article>
          <h3>Sykursýki 2</h3>
          <p>Algengari gerðin. Líkamsfrumur verða ónæmar fyrir áhrifum insúlíns og brisið þarf að framleiða meira. <H b="321" /></p>
          <p>Bæði minni β-frumumassi og skert starfsemi β-frumna virðast nauðsynleg til að blóðsykur nái greiningarmörkum. <H r={['kahn']} /></p>
        </article>
        <article>
          <h3>Bráð brisbólga</h3>
          <p>Greining krefst að minnsta kosti tveggja af þremur atriðum: dæmigerðra kviðverkja, lípasa eða amýlasa í sermi sem nemur minnst þreföldum efri mörkum, eða einkennandi myndgreiningar. <H r={['wang19']} /></p>
        </article>
        <article>
          <h3>Arfgeng brisbólga</h3>
          <p>Stökkbreytingin Arg117His (tölusetning greinarinnar) í katjóníska trypsínógeninu fannst hjá öllum veikum í fimm ættum. Hún fjarlægir líklega klofstað sem annars gerir kleift að óvirkja trypsín sem virkjast innan brissins. <H r={['whit']} /></p>
          <p className="tengsl">Hér sést hvers vegna virkjun trypsíns skiptir svona miklu máli.</p>
        </article>
      </div>
      <p className="aths">Síðan er námsefni og kemur ekki í stað læknisráðgjafar.</p>
    </Kafli>
  )
}
