import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { ELIT, hradi, HR, Hradasena, Lassena, PASSAR, SK, sviptN, virkni, Virkjun, type Efni, type EnsimId } from './EnsimSenur'

type Ham = 'las' | 'hradi' | 'virkjun' | 'prof'
const HORN: Horn = { fra: [1, 1.2, 12.5], a: [0.4, 0, 0] }, VITT: Horn = { fra: [1.5, 1.4, 18.5], a: [0, -0.1, 0] }
const ENSIM: Record<EnsimId, { n: string; x: string; b: string; ph: number }> = {
  pepsin: { n: 'Pepsín', x: 'Pepsín klýfur prótein í styttri peptíð. Það virkar best í magasýrunni við pH 2.', b: '467, 474', ph: 2 },
  amylasi: { n: 'Brisamýlasi', x: 'Brisamýlasi klýfur sterkju í maltósa, maltótríósa og dextrín.', b: '473, 474', ph: 7.5 },
  trypsin: { n: 'Trypsín', x: 'Trypsín heldur áfram með próteinin sem pepsín byrjaði á og klýfur þau í peptíð.', b: '473, 474', ph: 7.5 },
  lipasi: { n: 'Brislípasi', x: 'Brislípasi tekur tvær fitusýrur af þríglýseríði. Eftir verður einglýseríð.', b: '474', ph: 7.5 },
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
const SPURN: (Spurn & { e: EnsimId; f: Efni })[] = [
  { q: 'Hvaða ensím byrjar að melta prótein í maganum?', e: 'pepsin', f: 'protein', o: ['Pepsín', 'Trypsín', 'Amýlasi', 'Lípasi'], x: 'Pepsín rýfur peptíðtengi í súrum maga.', b: '467' },
  { q: 'Hvað hjálpar til við að breyta pepsínógeni í pepsín?', e: 'pepsin', f: 'protein', o: ['Saltsýra', 'Gall', 'Bíkarbónat', 'Trypsín'], x: 'Höfuðfrumur losa óvirkt pepsínógen. Saltsýra úr veggfrumum hjálpar til við að virkja það.', b: '464, 467' },
  { q: 'Hvaða ensím tekur fitusýrur af þríglýseríði í smáþörmum?', e: 'lipasi', f: 'fita', o: ['Brislípasi', 'Laktasi', 'Pepsín', 'Maltasi'], x: 'Gallsölt sundra fitunni fyrst í smáa dropa svo lípasinn komist að.', b: '469, 473, 474' },
  { q: 'Hvað vantar í laktósaóþoli?', e: 'trypsin', f: 'mjolk', o: ['Laktasa', 'Lípasa', 'Súkrasa', 'Gall'], x: 'Laktasi klýfur laktósa í glúkósa og galaktósa. Án hans gerja bakteríur ristilsins sykurinn.', b: '473' },
  { q: 'Af hverju stöðvast pepsín í smáþörmum?', e: 'pepsin', f: 'protein', o: ['Brissafinn er basískur', 'Það klárast', 'Gall klýfur það', 'Hitinn er of hár'], x: 'Bíkarbónat gefur brissafa pH 7,1 til 8,2. Það stöðvar pepsín.', b: '467' },
  { q: 'Hvað gerist þegar ensím eðlissviptist?', e: 'amylasi', f: 'sterkja', o: ['Það missir lögun sína og virkni', 'Það virkar hraðar', 'Það breytist í hvarfefni', 'Það skiptir um hvarfefni'], x: 'Mikil breyting á hita, pH eða jónastyrk getur rakið próteinið upp.', b: '34' },
  { q: 'Hvaða ensím breytir maltósa í glúkósa?', e: 'amylasi', f: 'sterkja', o: ['Maltasi', 'Súkrasi', 'Amýlasi', 'Pepsín'], x: 'Maltasi er á yfirborði frásogsfrumna í smáþörmum og klýfur maltósa í tvo glúkósa.', b: '473' },
  { q: 'Hvað gerir gall við fitu?', e: 'lipasi', f: 'fita', o: ['Sundrar henni í smáa dropa', 'Klýfur hana í fitusýrur', 'Flytur hana í blóðið', 'Breytir henni í sykur'], x: 'Droparnir hafa stórt yfirborð svo brislípasi vinnur hratt. Gall er ekki ensím.', b: '469' },
]

export default function Ensim({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('las'), [e, setE] = useState<EnsimId>('pepsin'), [f, setF] = useState<Efni>('protein'), [u, setU] = useState(0), [kl, setKl] = useState(0)
  const [hiti, setHiti] = useState(0.5), [ph, setPh] = useState(2), [s, setS] = useState(4), [n, setN] = useState(8), [v, setV] = useState(0), [qi, setQi] = useState(0)
  const tal = useRef(0)
  const stilla = useCallback((h: number, p: number) => { SK.hiti = h; SK.ph = p; setHiti(h); setPh(p) }, [])
  const nyr = () => { setU((a) => a + 1); tal.current = 0; setKl(0) }
  const velja = (x: EnsimId) => { setE(x); nyr(); stilla(0.5, ENSIM[x].ph) }
  useEffect(() => { stilla(0.5, 2); HR.s = 4; HR.n = 8 }, [stilla])
  const onKl = useCallback(() => { tal.current++; setKl(tal.current) }, [])
  const spurning = useCallback((i: number, svarad: boolean) => { setQi(i); setU((a) => a + 1); stilla(svarad && i === 5 ? 1 : 0.5, ENSIM[SPURN[i].e].ph) }, [stilla])
  const sv = sviptN(e, hiti, ph), pass = PASSAR[e] === f, gott = pass && sv < 0.5, en = ENSIM[e], sp = SPURN[qi]
  const stada: [string, string, string] = sv > 0.5 ? ['Ensímið er eðlissvipt', 'Próteinið hefur raknað upp og hvarfstöðin er horfin. Ekkert hvarfefni passar lengur.', '34']
    : !pass ? ['Passar ekki', f === 'mjolk' ? 'Ekkert þessara ensíma klýfur mjólkursykur (laktósa). Til þess þarf laktasa af yfirborði frásogsfrumna í smáþörmum. Þegar hann vantar er það laktósaóþol.' : 'Hvert ensím vinnur aðeins á sínu hvarfefni. Prófaðu annan mat eða annað ensím.', f === 'mjolk' ? '473' : '34']
      : virkni(e, hiti, ph) < 0.35 ? ['Hægir á', 'Skilyrðin eru langt frá því besta, svo hvarfið gengur hægt.', '34, 467'] : [`Passar, ${kl} klofnar`, en.x + ' Ensímið sjálft er óbreytt á eftir.', '34, ' + en.b]
  const val = (x: Ham) => { setHam(x); setV(0); if (x === 'las') velja(e); else if (x === 'prof') spurning(0, false); else stilla(0.5, 7.5) }
  const blad = ham === 'las' ? (
    <><h3 className="lidan">Veldu ensím</h3>
      <div className="valkostir i-rod">{(Object.keys(ENSIM) as EnsimId[]).map((x) => <button key={x} type="button" aria-pressed={x === e} onClick={() => velja(x)}><i className="doppa" style={{ background: ELIT[x] }} />{ENSIM[x].n}</button>)}</div>
      <h3 className="lidan">Gefðu því mat</h3>
      <div className="valkostir i-rod">{(Object.keys(EFNI) as Efni[]).map((x) => <button key={x} type="button" aria-pressed={x === f} onClick={() => { setF(x); nyr() }}>{EFNI[x]}</button>)}</div>
      <div><p className={`domur ${gott ? 'rett' : 'rangt'}`}>{stada[0]}</p><p className="meginmal">{stada[1]} <H b={stada[2]} /></p></div>
      <div className="styrkur"><label><span>Hiti: {hiti < 0.3 ? 'kalt' : hiti < 0.6 ? 'líkamshiti' : 'of heitt'}</span><input type="range" min="0" max="1" step="0.01" value={hiti} onChange={(x) => stilla(+x.target.value, ph)} /></label>
        <label><span>pH {ph.toFixed(1).replace('.', ',')}{ph < 3 ? ', eins og í maga' : ph > 7 && ph < 8.3 ? ', eins og í brissafa' : ''}</span><input type="range" min="1" max="10" step="0.1" value={ph} onChange={(x) => stilla(hiti, +x.target.value)} /></label></div></>
  ) : ham === 'hradi' ? (
    <><h2>Af hverju er hámarkshraði?</h2><p className="meginmal">{s > 14 ? 'Flest ensímin eru upptekin. Meira hvarfefni breytir litlu, því hvert ensím þarf að klára áður en það tekur næsta.' : s < 2 ? 'Flest ensímin bíða. Hér ræður styrkur hvarfefnisins hraðanum.' : 'Við styrkinn Km er helmingur ensímanna upptekinn og hraðinn er hálfur Vmax.'} <H r={['johnson']} /></p>
      <Ferill s={s} n={n} />
      <div className="styrkur"><label><span>Hvarfefni</span><input type="range" min="0" max="20" step="0.5" value={s} onChange={(x) => { HR.s = +x.target.value; setS(HR.s) }} /></label><label><span>Fjöldi ensíma: {n}</span><input type="range" min="2" max="16" step="1" value={n} onChange={(x) => { HR.n = +x.target.value; setN(HR.n) }} /></label></div></>
  ) : ham === 'virkjun' ? (
    <><p className="talning">{v + 1} / 3</p><h2>{VIRK[v][0]}</h2><p className="meginmal">{VIRK[v][1]} <H b="467" r={VIRK[v][2]} /></p>
      <div className="takkar"><button type="button" disabled={!v} onClick={() => setV(v - 1)}>Til baka</button><button type="button" className="adal" onClick={() => setV((v + 1) % 3)}>{v === 2 ? 'Byrja aftur' : 'Áfram'}</button></div></>
  ) : <Prof spurningar={SPURN} onStada={spurning} />
  return (
    <Leiksvid titill="Ensím" heim={heim} ham={ham} hamir={[['las', 'Lás og lykill'], ['hradi', 'Hraðinn'], ['virkjun', 'Kveikt á trypsíni'], ['prof', 'Prófa mig']]} onHam={val} lykill={`${ham}${v}`} blad={blad}>
      {ham === 'hradi' ? <Strigi key="h" horn={VITT} hlidrun={0.13} ljomi={0.25} min={5} lysing="Mörg ensím í lausn með hvarfefni"><Suspense fallback={null}><Hradasena /></Suspense></Strigi>
        : ham === 'virkjun' ? <Strigi key="v" horn={HORN} hlidrun={0.13} ljomi={0.3} min={4} lysing="Trypsínógen verður að trypsíni"><Suspense fallback={null}><Virkjun skref={v} /></Suspense></Strigi>
          : <Strigi key="l" horn={HORN} hlidrun={0.13} ljomi={0.3} min={4} lysing="Ensím í þrívídd og hvarfefni á leið í hvarfstöðina"><Suspense fallback={null}>{ham === 'prof' ? <Lassena key={sp.e} ensim={sp.e} efni={sp.f} passar={PASSAR[sp.e] === sp.f} umferd={u} onKlofid={onKl} /> : <Lassena key={e} ensim={e} efni={f} passar={pass} umferd={u} onKlofid={onKl} />}</Suspense></Strigi>}
      <p className="heimildarlina">Mæld lögun úr Protein Data Bank <H r={['pdb']} /></p>
    </Leiksvid>
  )
}
