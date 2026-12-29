import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurnensim'
import { ELIT, hradi, HR, Hradasena, Lassena, PASSAR, SK, sviptN, virkni, Virkjun, type Efni, type EnsimId } from './EnsimSenur'

type Ham = 'las' | 'hradi' | 'virkjun' | 'prof'
const HORN: Horn = { fra: [1, 1.2, 12.5], a: [0.4, 0, 0] }, VITT: Horn = { fra: [1.5, 1.4, 18.5], a: [0, -0.1, 0] }
const ENSIM: Record<EnsimId, { n: string; x: string; b: string; ph: number }> = {
  pepsin: { n: 'Pepsín', x: 'Pepsín vatnsrýfur próteinkeðjur (m.a. kollagen) í styttri peptíð. Það vinnur best við pH 2–3 í maganum og óvirkjast yfir pH 5.', b: 'Gu 778, 791', ph: 2 },
  amylasi: { n: 'Brisamýlasi', x: 'Brisamýlasi klýfur sterkju hratt í maltósa og stuttar glúkósakeðjur (3–9 einingar) í skeifugörn.', b: 'Gu 781, 790', ph: 7.5 },
  trypsin: { n: 'Trypsín', x: 'Algengasta próteinensím brissins; klýfur prótein og peptíð áfram í smærri peptíð í basískum brissafa.', b: 'Gu 781, 783, 791', ph: 7.5 },
  lipasi: { n: 'Brislípasi', x: 'Brislípasi tekur tvær fitusýrur af þríglýseríði svo eftir verða fríar fitusýrur og 2-einglýseríð.', b: 'Gu 781, 792', ph: 7.5 },
}
const EFNI: Record<Efni, string> = { sterkja: 'Sterkja', protein: 'Prótein', fita: 'Fita', mjolk: 'Mjólkursykur' }
const VIRK: [string, string, string[]?][] = [
  ['Trypsínógen kemur frá brisinu', 'Próteinmeltandi ensímin eru mynduð óvirk. Annars myndu þau melta brisið sjálft.'],
  ['Enteropeptíðasi klippir', 'Í smáþörmum klippir enteropeptíðasi stubb af trypsínógeni. Þá verður til virkt trypsín. Bókin notar eldra nafnið enterókínasi.', ['lu']],
  ['Trypsín kveikir á hinum', 'Trypsín virkjar svo önnur próteinmeltandi ensím brissins, svo sem kýmótrypsín og karboxýpeptíðasa.'],
]
function Ferill({ s, n }: { s: number; n: number }) {
  const X = (v: number) => 34 + (v / 20) * 286, Y = (v: number) => 150 - (v / 16) * 134
  const l = Array.from({ length: 81 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 4).toFixed(1)} ${Y(hradi(i / 4, n)).toFixed(1)}`).join('')
  return (
    <svg viewBox="0 0 330 184" className="ferilgraf" role="img" aria-label={`Hraði hvarfsins eftir styrk hvarfefnis. Nú ${Math.round((100 * s) / (HR.km + s))}% af hámarki.`}>
      <path d="M34 10V150H324" className="as" /><path d={`M34 ${Y(n)}H320`} className="brot" /><text x="318" y={Y(n) - 6} textAnchor="end">Vmax</text>
      <path d={`M${X(HR.km)} 150V${Y(n / 2)}H34`} className="brot" /><text x={X(HR.km) + 5} y="144">Km</text><path d={l} className="lina" /><circle cx={X(s)} cy={Y(hradi(s, n))} r="7" /><text x="177" y="174" textAnchor="middle">Styrkur hvarfefnis</text><text transform="translate(18 82) rotate(-90)" textAnchor="middle">Hraði</text>
    </svg>
  )
}

export default function Ensim({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('las'), [e, setE] = useState<EnsimId>('pepsin'), [f, setF] = useState<Efni>('protein'), [u, setU] = useState(0), [kl, setKl] = useState(0)
  const [hiti, setHiti] = useState(0.5), [ph, setPh] = useState(2), [s, setS] = useState(4), [n, setN] = useState(8), [v, setV] = useState(0), [qi, setQi] = useState(0), [bilun, setBilun] = useState(false)
  const tal = useRef(0)
  const stilla = useCallback((h: number, p: number) => { SK.hiti = h; SK.ph = p; setHiti(h); setPh(p) }, [])
  const nyr = () => { setU((a) => a + 1); tal.current = 0; setKl(0) }
  const velja = (x: EnsimId) => { setE(x); nyr(); stilla(0.5, ENSIM[x].ph) }
  useEffect(() => { stilla(0.5, 2); HR.s = 4; HR.n = 8 }, [stilla])
  const onKl = useCallback(() => { tal.current++; setKl(tal.current) }, [])
  const spurning = useCallback((i: number, svarad: boolean) => { setQi(i); setU((a) => a + 1); stilla(svarad && i === 5 ? 1 : 0.5, ENSIM[SPURN[i].e].ph) }, [stilla])
  const sv = sviptN(e, hiti, ph), pass = PASSAR[e] === f, gott = pass && sv < 0.5, en = ENSIM[e], sp = SPURN[qi]
  const stada: [string, string, string] = sv > 0.5 ? ['Ensímið er eðlissvipt', 'Próteinið hefur raknað upp og misst þrívíddarform hvarfstöðvarinnar. Ekkert hvarfefni passar lengur.', 'Al 127']
    : !pass ? ['Passar ekki', f === 'mjolk' ? 'Ekkert þessara ensíma klýfur mjólkursykur (laktósa). Til þess þarf laktasa á örtotum þekjufrumna smáþarmanna.' : 'Hvert ensím er sértækt fyrir sitt hvarfefni og lækkar virkjunarorku eins tiltekins hvarfs. Prófaðu annan mat eða annað ensím.', f === 'mjolk' ? 'Gu 790' : 'Al 92, 93']
      : virkni(e, hiti, ph) < 0.35 ? ['Hægir á', 'Skilyrðin eru langt frá kjörsýrustigi eða líkamshita, svo hvarfið gengur hægt.', 'Gu 778, 783'] : [`Passar, ${kl} klofnar`, en.x + ' Ensímið sjálft er óbreytt á eftir og klýfur næstu sameind.', 'Al 93; ' + en.b]
  const val = (x: Ham) => { setHam(x); setV(0); setBilun(false); if (x === 'las') velja(e); else if (x === 'prof') spurning(0, false); else stilla(0.5, 7.5) }
  const blad = ham === 'las' ? (
    <><h2>Finndu ensímið sem passar</h2><Mal className="smatt">Fæðan er stöðug og klofnar varla af sjálfri sér. Ensím lækkar orkuna sem þarf til að koma hvarfinu af stað, og hvert ensím sér aðeins um sitt hvarf. <H b="Al 91, 92, 93" /></Mal>
      <h3 className="lidan">Veldu ensím</h3>
      <div className="valkostir i-rod">{(Object.keys(ENSIM) as EnsimId[]).map((x) => <button key={x} type="button" aria-pressed={x === e} onClick={() => velja(x)}><i className="doppa" style={{ background: ELIT[x] }} />{ENSIM[x].n}</button>)}</div>
      <h3 className="lidan">Gefðu því mat</h3>
      <div className="valkostir i-rod">{(Object.keys(EFNI) as Efni[]).map((x) => <button key={x} type="button" aria-pressed={x === f} onClick={() => { setF(x); nyr() }}>{EFNI[x]}</button>)}</div>
      <div><p className={`domur ${gott ? 'rett' : 'rangt'}`}>{stada[0]}</p><Mal>{stada[1]} <H b={stada[2]} /></Mal></div>
      <div className="styrkur"><label><span>Hiti: {hiti < 0.3 ? 'kalt' : hiti < 0.6 ? 'líkamshiti' : 'of heitt'}</span><input type="range" min="0" max="1" step="0.01" value={hiti} onChange={(x) => stilla(+x.target.value, ph)} /></label>
        <label><span>pH {ph.toFixed(1).replace('.', ',')}{ph < 3 ? ', eins og í maga' : ph > 7 && ph < 8.3 ? ', eins og í brissafa' : ''}</span><input type="range" min="1" max="10" step="0.1" value={ph} onChange={(x) => stilla(hiti, +x.target.value)} /></label></div></>
  ) : ham === 'hradi' ? (
    <><h2>Af hverju er hámarkshraði?</h2><Mal>{s > 14 ? 'Flest ensímin eru upptekin. Meira hvarfefni breytir litlu, því hvert ensím þarf að klára áður en það tekur næsta.' : s < 2 ? 'Flest ensímin bíða. Hér ræður styrkur hvarfefnisins hraðanum.' : 'Við styrkinn Km er helmingur ensímanna upptekinn og hraðinn er hálfur Vmax.'} <H r={['johnson']} /></Mal>
      <Ferill s={s} n={n} />
      <div className="styrkur"><label><span>Hvarfefni</span><input type="range" min="0" max="20" step="0.5" value={s} onChange={(x) => { HR.s = +x.target.value; setS(HR.s) }} /></label><label><span>Fjöldi ensíma: {n}</span><input type="range" min="2" max="16" step="1" value={n} onChange={(x) => { HR.n = +x.target.value; setN(HR.n) }} /></label></div></>
  ) : ham === 'virkjun' ? bilun ? (
    <><h2>Hvað ef trypsín kviknar inni í brisinu?</h2><Mal>Þá meltir brisið sjálft sig, stundum á fáeinum klukkustundum. Venjulega kemur trypsínhemill úr sömu frumum í veg fyrir það. Stíflist gangurinn, til dæmis vegna gallsteins, safnast safinn upp og hemillinn hefur ekki undan. Þetta er bráð brisbólga. <H b="Gu 781, 801" /></Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => setBilun(false)}>Til baka í skrefin</button></div></>
  ) : (
    <><p className="talning">{v + 1} / 3</p><h2>{VIRK[v][0]}</h2><Mal>{VIRK[v][1]} <H b="Gu 781" r={VIRK[v][2]} /></Mal>
      <div className="takkar"><button type="button" disabled={!v} onClick={() => setV(v - 1)}>Til baka</button><button type="button" className="adal" onClick={() => setV((v + 1) % 3)}>{v === 2 ? 'Byrja aftur' : 'Næsta skref'}</button><button type="button" onClick={() => setBilun(true)}>Hvað ef það kviknar of snemma?</button></div></>
  ) : <Prof spurningar={SPURN} onStada={spurning} />
  return (
    <Leiksvid titill="Ensím" heim={heim} ham={ham} hamir={[['las', 'Lás og lykill'], ['hradi', 'Hraðinn'], ['virkjun', 'Kveikt á trypsíni'], ['prof', 'Prófa mig']]} onHam={val} lykill={`${ham}${v}${bilun}`} blad={blad}>
      {ham === 'hradi' ? <Strigi key="h" horn={VITT} hlidrun={0.13} ljomi={0.25} min={5} lysing="Mörg ensím í lausn með hvarfefni"><Suspense fallback={null}><Hradasena /></Suspense></Strigi>
        : ham === 'virkjun' ? <Strigi key="v" horn={HORN} hlidrun={0.13} ljomi={0.3} min={4} lysing="Trypsínógen verður að trypsíni"><Suspense fallback={null}><Virkjun skref={bilun ? 2 : v} /></Suspense></Strigi>
          : <Strigi key="l" simavidd={1.3} horn={HORN} hlidrun={0.13} ljomi={0.3} min={4} lysing="Ensím í þrívídd og hvarfefni á leið í hvarfstöðina"><Suspense fallback={null}>{ham === 'prof' ? <Lassena key={sp.e} ensim={sp.e} efni={sp.f} passar={PASSAR[sp.e] === sp.f} umferd={u} onKlofid={onKl} /> : <Lassena key={e} ensim={e} efni={f} passar={pass} umferd={u} onKlofid={onKl} />}</Suspense></Strigi>}
      <p className="heimildarlina">Mæld lögun úr Protein Data Bank <H r={['pdb']} /></p>
    </Leiksvid>
  )
}
