/** Flipinn Þroskinn. Undirsíður: pipan (frá taugarennu að heila), borkurinn (frumurnar klifra
 * eftir geislagliunni og börkurinn byggist innan frá og út) og motin (taugamótin fjölga og grisjast).
 * Gögnin eru í throski.ts. */
import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Barkarsena, Gaddasena, Pipusena } from './Throskasenur'
import { ALDUR, LOG, STIG, STIGIN, STIGTEXTI, SVAEDIN, taugamot, type Stig, type Svaedi } from './throski'
import { Kafa } from './Kafa'

type Undir = 'pipan' | 'borkurinn' | 'motin'
const UNDIR: [Undir, string][] = [['pipan', 'Pípan'], ['borkurinn', 'Börkurinn'], ['motin', 'Taugamótin']]
const tala = (x: number, n = 0) => x.toFixed(n).replace('.', ',')

/* ---------- Pípan ---------- */
const PIPUKAFA: [string, ReactNode][] = [
  ['Hvenær gerist þetta?', <>Pípan lokast á 21. til 28. degi eftir getnað, oftast áður en konan veit af þunguninni. Þess vegna gagnast fólínsýra aðeins ef hún er tekin fyrir getnað og í byrjun meðgöngu. <H r={['ntd25', 'mrc91']} /></>],
  ['Hvað ef hún lokast ekki?', <>Þá verður taugapípugalli. Lokist halaendinn ekki verður mænuklofi, og lokist höfuðendinn ekki nær heilinn ekki að myndast. Fólínsýra fyrir getnað fækkar þessum göllum verulega. <H r={['mrc91', 'ntd25']} /></>],
  ['Hvað verður úr holinu?', <>Holið inni í pípunni helst alla ævi: það verður heilahólfin fjögur og mænugöngin. Vökvinn í þeim er sá sami og skoðaður er í flipanum um vökvann. <H b="Gu 746" /></>],
  ['Hvaðan koma taugar líkamans?', <>Úr taugakambinum, frumum sem losna af brúnum rennunnar þegar hún lokast. Úr þeim verða taugahnoðin, úttaugarnar og fleira utan heilans. <H b="Gr 33, 34" /></>],
  ['Af hverju blöðrur?', <>Veggurinn vex hraðar en holið tæmist, svo fremsti endinn bólgnar út. Blöðrurnar þrjár verða fimm og úr hverri þeirra verður sinn hluti heilans. <H b="Gr 31" /></>],
]
function usePipan() {
  const [i, setI] = useState(0)
  const [lokast, setLokast] = useState(true)
  const stig = STIGIN[i] as Stig
  const [, n, hvenaer] = STIG[i]
  const blad = <>
    <h2>{!lokast && stig !== 'renna' ? 'Pípan lokast ekki' : n}</h2>
    <Mal>{!lokast && stig !== 'renna'
      ? <>Brúnirnar ná ekki saman og rennan stendur opin. Opnist halaendinn ekki verður mænuklofi; nái höfuðendinn ekki að lokast myndast heilinn ekki. Fólínsýra fyrir getnað fækkar þessum göllum verulega. <H r={['mrc91', 'ntd25']} /></>
      : <>{STIGTEXTI[stig]} <H b="Gr 31, 33" r={['ntd25']} /></>}</Mal>
    <p className="domur" role="status">{n} · {hvenaer}</p>
    <Sledi n="Stig" v={i} set={setI} min={0} max={STIG.length - 1} step={1} gildi={n} />
    <Takkar merki="Stig" kostir={STIG.map(([s, h], k) => [String(k), h] as [string, string])} gildi={String(i)} velja={(k) => setI(Number(k))} />
    <Takkar merki="Pípan" kostir={[['lokast', 'Lokast'], ['opin', 'Lokast ekki']]} gildi={lokast ? 'lokast' : 'opin'} velja={(k) => setLokast(k === 'lokast')} />
    <Mal className="smatt">Formin eru teiknuð eftir lýsingum á stigunum og eru skýringarmynd, ekki mæling. Hlutföllin milli stiga eru ekki rétt.</Mal>
    <Kafa sp={PIPUKAFA} />
  </>
  return { blad, stig, lokast }
}

/* ---------- Börkurinn ---------- */
const BARKARKAFA: [string, ReactNode][] = [
  ['Hvað er geislaglía?', <>Langar stoðfrumur sem ná frá hólfveggnum alla leið út að yfirborðinu. Nýjar taugafrumur klifra eftir þeim eins og reipi og sleppa takinu þegar þær eru komnar á sinn stað. <H r={['rakic72']} /></>],
  ['Af hverju innan frá og út?', <>Hver ný kynslóð fer fram hjá þeim sem komu á undan og sest utar. Þess vegna er dýpsta lagið elst og ysta lagið yngst. <H r={['angevine61', 'rakic72']} /></>],
  ['Hvað ef frumurnar villast?', <>Þá raðast lögin rangt. Slíkar truflanir á ferðalaginu eru þekktar orsakir flogaveiki og þroskafrávika. <H r={['rakic72']} /></>],
  ['Hvenær er þessu lokið?', <>Langflestar taugafrumur barkarins eru komnar á sinn stað fyrir fæðingu. Það sem eftir er þroskans snýst um tengsl, ekki um nýjar frumur. <H r={['rakic72', 'huttenlocher97']} /></>],
  ['Hvað er í lögunum sex?', <>Sömu lög og skoðuð eru í flipanum um líffærið: lag IV tekur við boðum úr stúkunni, lag V sendir niður í mænu og lög II og III tala milli svæða. <H b="Gu 576, 697" /></>],
]
function useBorkurinn() {
  const [k, setK] = useState(0)
  const ferd = useRef(1)
  const [, tikk] = useState(0)
  useEffect(() => {
    ferd.current = 0
    let a = 0, sid = performance.now()
    const f = (n: number) => { ferd.current = Math.min(1, ferd.current + (n - sid) / 2200); sid = n; tikk((x) => x + 1); if (ferd.current < 1) a = requestAnimationFrame(f) }
    a = requestAnimationFrame(f)
    return () => cancelAnimationFrame(a)
  }, [k])
  const naest = () => setK((x) => (x + 1) % LOG.length)
  const blad = <>
    <h2>{LOG[k][1]} er á leiðinni</h2>
    <Mal>Nýjar taugafrumur fæðast við hólfvegginn innst og klifra út eftir geislagliunni. Hver kynslóð fer fram hjá þeim sem fyrir eru og sest utar, svo börkurinn byggist innan frá og út: dýpsta lagið er elst og það ysta yngst. <H r={['rakic72', 'angevine61']} /></Mal>
    <p className="domur" role="status">{k + 1} af {LOG.length} kynslóðum komnar · ysta lagið kemur síðast</p>
    <Takkar merki="Kynslóð" kostir={[['naest', k === LOG.length - 1 ? 'Byrja upp á nýtt' : 'Næsta kynslóð']]} gildi={null} velja={naest} />
    <Takkar merki="Lag" kostir={LOG.map(([l, n], i) => [String(i), n] as [string, string])} gildi={String(k)} velja={(s) => setK(Number(s))} />
    <Mal className="smatt">Fjöldi þráða og frumna er valinn til skýringar; í berkinum eru þeir margfalt fleiri.</Mal>
    <Kafa sp={BARKARKAFA} />
  </>
  return { blad, kynslod: k, ferd: () => ferd.current }
}

/* ---------- Taugamótin ---------- */
const MOTAKAFA: [string, ReactNode][] = [
  ['Af hverju fjölga þau fyrst og fækka svo?', <>Heilinn byrjar á að tengja miklu meira en hann þarf og velur svo úr. Tengsl sem eru notuð styrkjast, hin hverfa. Þannig mótar reynslan kerfið. <H r={['huttenlocher97']} /></>],
  ['Er sami tími alls staðar?', <>Nei. Í sjónberkinum nær þéttleiki taugamóta hámarki á fyrsta ári og grisjunin er snemma á ferð. Í framheilaberkinum kemur hámarkið síðar og grisjunin heldur áfram miklu lengur. <H r={['huttenlocher97', 'petanjek11']} /></>],
  ['Hvað með unglingsárin?', <>Á þeim árum þroskast börkurinn aftan frá og fram, svo svæðin fyrir skyn og hreyfingu eru fullþroska löngu á undan framheilanum. Í framheilanum halda gaddarnir á greinunum áfram að grisjast fram á þrítugsaldur. <H r={['gogtay04', 'petanjek11']} /></>],
  ['Hvað gerir mýlingin?', <>Hún einangrar símana og margfaldar hraðann. Því þykkari sem slíðrið er, því hraðar fer boðið, og mýlingin heldur áfram löngu eftir fæðingu. <H b="Me 50" /></>],
  ['Hvað sýnir myndin ekki?', <>Hún sýnir eina frumu og hlutfallslegan fjölda tengsla, ekki raunverulegan þéttleika. Ferillinn er dreginn eftir lýsingum á mælingum en er ekki mæling. <H r={['huttenlocher97']} /></>],
]
function Motarit({ ar }: { ar: number }) {
  const B = 320, H = 104
  const x = (a: number) => 16 + (Math.log1p(a) / Math.log1p(30)) * (B - 34)
  const y = (v: number) => H - 16 - v * (H - 32)
  const slod = (s: Svaedi) => {
    let d = ''
    for (let i = 0; i <= 120; i++) { const a = (Math.expm1((i / 120) * Math.log1p(30))); d += `${i ? 'L' : 'M'}${x(a).toFixed(1)} ${y(taugamot(a, s)).toFixed(1)}` }
    return d
  }
  const leidir = useMemo(() => ({ sjon: slod('sjon'), framheili: slod('framheili') }), [])
  return <svg className="flaedirit" viewBox={`0 0 ${B} ${H}`} role="img" aria-label="Þéttleiki taugamóta eftir aldri">
    <line x1={14} y1={H - 16} x2={B - 12} y2={H - 16} stroke="currentColor" strokeWidth={1} opacity={0.45} />
    {ALDUR.map(([a, n]) => <text key={n} x={x(a)} y={H - 4} textAnchor="middle">{n}</text>)}
    <path d={leidir.sjon} fill="none" stroke="#7fc4ff" strokeWidth={2.2} />
    <path d={leidir.framheili} fill="none" stroke="#ff9a6b" strokeWidth={2.2} />
    <line x1={x(ar)} y1={10} x2={x(ar)} y2={H - 16} stroke="#fff0e6" strokeWidth={1.4} opacity={0.8} />
  </svg>
}
function useMotin() {
  const [u, setU] = useState(0.55)
  const [svaedi, setSvaedi] = useState<Svaedi>('framheili')
  const ar = Math.expm1(u * Math.log1p(30)) / 1
  const v = taugamot(ar, svaedi)
  const blad = <>
    <h2>{ar < 2.6 ? 'Tengslunum fjölgar' : 'Grisjunin stendur yfir'}</h2>
    <Mal>Heilinn tengir fyrst miklu meira en hann þarf og velur svo úr: það sem er notað styrkist og hitt hverfur. Í sjónberkinum er þessu að mestu lokið í bernsku, en í framheilaberkinum heldur grisjunin áfram fram á þrítugsaldur. <H r={['huttenlocher97', 'petanjek11']} /></Mal>
    <Motarit ar={ar} />
    <p className="domur" role="status">{ar < 1 ? `${tala(ar * 12)} mánaða` : `${tala(ar, ar < 10 ? 1 : 0)} ára`} · {Math.round(v * 100)}% af hámarksfjölda tengsla</p>
    <Sledi n="Aldur" v={u} set={setU} min={0} max={1} step={0.01} gildi={ar < 1 ? `${tala(ar * 12)} mán.` : `${tala(ar, ar < 10 ? 1 : 0)} ára`} />
    <Takkar merki="Svæði" kostir={SVAEDIN} gildi={svaedi} velja={(s) => setSvaedi(s)} />
    <Mal className="smatt">Ferlarnir eru dregnir eftir lýsingum á mælingum og eru skýringarmynd, ekki mæling.</Mal>
    <Kafa sp={MOTAKAFA} />
  </>
  return { blad, svaedi, hlutfall: () => v }
}

/* ---------- Flipinn ---------- */
const HORN: Record<Undir, Horn> = {
  pipan: MJO ? { fra: [6.6, 6.4, 0.3], a: [0, 0, -0.25] } : { fra: [5.5, 5.3, 0.3], a: [0, 0, -0.25] },
  borkurinn: MJO ? { fra: [0.3, 0.6, 8.0], a: [0, 1.45, 0] } : { fra: [0.4, 0.7, 7.4], a: [0, 1.1, 0] },
  motin: MJO ? { fra: [0.4, 0.5, 6.6], a: [0, 0.25, 0] } : { fra: [0.5, 0.6, 5.4], a: [0, 0.25, 0] },
}
const LYSING: Record<Undir, string> = {
  pipan: 'Taugapípan og blöðrurnar sem verða að heila',
  borkurinn: 'Frumurnar klifra eftir geislagliunni og börkurinn byggist innan frá og út',
  motin: 'Taugafruma þar sem tengslunum fjölgar og fækkar aftur',
}

export default function Throskinn({ ramma }: { ramma: Rammi }) {
  const [undir, setUndir] = useState<Undir>(() => undirslod(['pipan', 'borkurinn', 'motin'] as const, 'pipan'))
  const P = usePipan(), B = useBorkurinn(), M = useMotin()
  const blad = <><Takkar merki="Sýn" kostir={UNDIR} gildi={undir} velja={(u) => { setUndir(u); location.hash = `/heilinn/throski/${u}` }} />
    {undir === 'pipan' ? P.blad : undir === 'borkurinn' ? B.blad : M.blad}</>
  return <Leiksvid {...ramma} lykill={undir} blad={blad}>
    <Strigi key={undir} horn={HORN[undir]} hlidrun={0.12} ljomi={0.3} min={1.2} max={12} lysing={LYSING[undir]}><Suspense fallback={null}>
      {undir === 'pipan' ? <Pipusena stig={P.stig} lokast={P.lokast} />
        : undir === 'borkurinn' ? <Barkarsena kynslod={B.kynslod} ferd={B.ferd} />
          : <Gaddasena hlutfall={M.hlutfall} svaedi={M.svaedi} />}
    </Suspense></Strigi>
  </Leiksvid>
}
