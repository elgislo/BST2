import { Suspense, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { ANDLIT, gogn } from './gogn'
import { geiranafn, SVNAFN, TAUGAR } from './likan'
import { Hudin } from './Likon'

/** Staðirnir sem læknir snertir til að prófa eina taug. Allir á þessum lista eru auðþekktir. */
const SPURT: [number, string][] = [[6, 'Þumallinn dofnar. Hvaða taug ber boð þaðan?'], [8, 'Litlifingur dofnar. Hvaða taug ber boð þaðan?'], [18, 'Hvaða taug nær yfir naflann?'], [25, 'Hvaða taug ber boð frá miðri ristinni og annarri tá?'], [26, 'Hvaða taug ber boð frá litlutá?'], [21, 'Hvaða taug nær yfir nárann?'], [2, 'Hvaða taug ber boð aftan af höfðinu?'], [33, 'Hvaða grein ber boð frá kinninni?'], [30, 'Hvaða taug ber boð úr húðinni næst endaþarminum?'], [14, 'Hvaða taug er rétt neðan við bringubeinið?']]
const rod = () => SPURT.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])
export default function Hudgeirar({ ramma }: { ramma: Rammi }) {
  const [v, setV] = useState(18), [syn, setSyn] = useState<'kort' | 'leikur'>(() => undirslod(['kort', 'leikur'] as const, 'kort')), [bak, setBak] = useState<'fram' | 'bak'>('fram'), [sp, setSp] = useState(rod), [i, setI] = useState(0), [svar, setSvar] = useState<number | null>(null), [stig, setStig] = useState(0)
  const leikur = syn === 'leikur', q = sp[i], a = ANDLIT[v], g = v >= 32 ? null : gogn(v - 1), buid = i >= sp.length
  const smell = (n: number) => { if (!leikur) return setV(n); if (buid || svar !== null || !n) return; setSvar(n); if (n === q[0] || (q[0] === 30 && n === 29)) setStig((x) => x + 1) }
  const naesta = () => { setSvar(null); setI((x) => x + 1) }, aftur = () => { setSp(rod()); setI(0); setSvar(null); setStig(0) }, rett = svar !== null && !buid && (svar === q[0] || (q[0] === 30 && svar === 29))
  const kort: ReactNode = a ? <><h2>{a.n}</h2><Mal>{a.hud} <H b="Gr 896" /></Mal><Mal>Þetta er ein af þremur greinum þrenndartaugarinnar. Hún kemur frá heilanum en ekki mænunni. <H b="Gr 896" /></Mal></> : <><h2>{geiranafn(v)}, {SVNAFN[TAUGAR[v - 1].sv].toLowerCase()}</h2><Mal><b>Húð:</b> {g!.hud}</Mal><Mal><b>Hreyfing:</b> {g!.hreyf} <H b={g!.b} /></Mal></>
  const spil: ReactNode = buid ? <><h2>{stig} af {sp.length} rétt</h2><div className="takkar"><button type="button" className="adal" onClick={aftur}>Aftur</button></div></> : <><h2>{q[1]}</h2><Mal>{svar === null ? 'Smelltu á svæðið á líkamanum.' : rett ? `Rétt, þetta er ${geiranafn(svar)}.` : `Þú valdir ${geiranafn(svar)}. Rétta svarið er ${geiranafn(q[0])} og það lýsist upp.`}</Mal>{svar !== null && <div className="takkar"><button type="button" className="adal" onClick={naesta}>Áfram</button></div>}<p className="smatt">Spurning {i + 1} af {sp.length}. {stig} rétt.</p></>
  const st = (n: number) => { if (!leikur) return n === v ? 2 : 0.72; if (buid || svar === null) return 1; return n === q[0] ? 2 : 0.55 }
  return <Leiksvid {...ramma} lykill={`${syn}${leikur ? i : v}`} blad={<><Takkar merki="Sýn" kostir={[['kort', 'Kortið'], ['leikur', 'Leikur']]} gildi={syn} velja={setSyn} />{leikur ? spil : kort}<Takkar merki="Hlið" kostir={[['fram', 'Að framan'], ['bak', 'Að aftan']]} gildi={bak} velja={setBak} />
    {!leikur && <Mal className="smatt">Húðgeiri er svæðið sem ein taug ber skyn frá. Nágrannar skarast og mörkin eru aðeins mismunandi á milli fólks. Kortið sýnir því miðju hvers svæðis betur en jaðrana. <H b="Gr 34, 35" /></Mal>}</>}>
    <Strigi key={bak} horn={{ fra: bak === 'fram' ? [3, 0.3, 35] : [-3, 0.3, -35], a: [0, -1.3, 0] }} hlidrun={0.12} min={3} max={46} ljomi={0.2} lysing="Líkami með lituðum húðgeirum"><Suspense fallback={null}><Hudin stada={st} onVelja={smell} daufur={MJO ? 0.7 : 0.66} /></Suspense></Strigi>
  </Leiksvid>
}
