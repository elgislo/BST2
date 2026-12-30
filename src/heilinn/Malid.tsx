/** Flipinn Málið. Undirsíður: leidin (orð frá eyra eða auga að munni, stöð tekin úr sambandi)
 * og malstol (tegundirnar þrjár bornar saman með talflæði, skilningi og endurtekningu).
 * Gögnin eru í mal.ts. */
import { Suspense, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Malsena } from './Malbraut'
import { domur, LEIDIR, PROF, STOD, UTKOMA, VERK, type Stod, type Verk } from './mal'
import { Kafa } from './Kafa'

type Undir = 'leidin' | 'malstol'
const UNDIR: [Undir, string][] = [['leidin', 'Leiðin'], ['malstol', 'Málstol']]

/* ---------- Leiðin ---------- */
const LEIDKAFA: [string, ReactNode][] = [
  ['Hvað gerist þegar maður endurtekur orð?', <>Hljóðið berst fyrst í heyrnarbörkinn, orðin eru túlkuð í Wernicke-svæði og þar eru líka valin orðin sem á að segja. Boðin fara þaðan fram í Broca-svæði um arcuate fasciculus, Broca-svæðið raðar saman hreyfimynstrunum og hreyfibörkurinn sendir þau til talvöðvanna. <H b="Gu 704" /></>],
  ['Hvað breytist þegar maður les upphátt?', <>Bara byrjunin. Orðin koma inn um sjónbörkinn í stað heyrnarbarkarins og fara gegnum angular gyrus, sem breytir stöfunum í orð. Eftir það er leiðin sú sama. <H b="Gu 704" /></>],
  ['Hvoru megin er þetta?', <>Í vinstra hveli hjá um 9 af hverjum 10 rétthentum og nærri 8 af hverjum 10 örvhentum. Tortora segir 97% fólks. Það hvel er kallað ráðandi hvel. Wernicke-svæðið er stærra vinstra megin þegar við fæðumst, og ef vinstra svæðið skemmist í frumbernsku tekur hægra hvelið við hlutverkinu. <H b="Gu 701, 704; 255" r={['mazoyer14']} /></>],
  ['Hvað gerir arcuate fasciculus?', <>Það er knippi af símum sem tengir Wernicke-svæðið við Broca-svæðið, aftan frá og fram, í boga yfir hliðarskoruna. Það er leiðin sem orðið fer eftir frá merkingu að framburði. <H b="Gu 704" r={['oestreich18']} /></>],
  ['Er talið bara þessar stöðvar?', <>Nei. Litli heilinn, djúpkjarnarnir og skynbörkurinn stilla röðina og styrkinn í hverjum vöðvasamdrætti, svo framburðurinn verði skýr. Skaði á þeim getur skemmt talið þótt málið sjálft sé heilt. <H b="Gu 704" /></>],
]

function useLeidin() {
  const [verk, setVerk] = useState<Verk>('heyra')
  const [bilud, setBilud] = useState<Stod | null>(null)
  const d = domur(verk, bilud)
  const blad = <>
    <h2>{d.fyrirsogn}</h2>
    <Mal>{d.texti} <H b="Gu 641, 701, 704" /></Mal>
    <Takkar merki="Verk" kostir={(['heyra', 'lesa'] as Verk[]).map((v) => [v, VERK[v].n] as [Verk, string])} gildi={verk} velja={(v) => setVerk(v)} />
    <Takkar merki="Rjúfa" kostir={[['heilt', 'Allt heilt'], ...LEIDIR[verk].map((s) => [s, STOD[s].n] as [string, string])]}
      gildi={bilud ?? 'heilt'} velja={(k) => setBilud(k === 'heilt' ? null : (k as Stod))} />
    {bilud && <Mal className="smatt">{STOD[bilud].n}: {STOD[bilud].gerir}</Mal>}
    <Kafa sp={LEIDKAFA} />
  </>
  return { blad, verk, bilud, setBilud }
}

/* ---------- Málstol ---------- */
const TEGUNDIR: [Stod, string][] = [['broca', 'Hreyfimálstol'], ['wernicke', 'Wernicke-málstol'], ['knippi', 'Leiðslumálstol'], ['hyrna', 'Orðblinda']]
const MALSTOLSTEXTI: Partial<Record<Stod, ReactNode>> = {
  broca: <>Skemmd í Broca-svæði. Maður veit hvað hann vill segja og skilur það sem sagt er, en orðin koma stirt og fá út. Hreyfimynstrin sem mynda orðin raðast ekki saman. <H b="Gu 704" /></>,
  wernicke: <>Skemmd í Wernicke-svæði. Talið rennur áfram og hljómar eðlilega en orðin eru á röngum stað og merkingin glatast. Maður heyrir orðin fullkomlega en getur ekki lagt þau saman í hugsun. <H b="Gu 641, 701, 704" /></>,
  knippi: <>Rof á leiðinni milli svæðanna tveggja. Skilningur helst og talið rennur, en að endurtaka orð sem maður heyrir gengur illa. Hvar skemmdin liggur nákvæmlega er enn deilt um; hún tengist arcuate fasciculus og berkinum þar sem það endar. <H r={['fridriksson10', 'aziz20']} /></>,
  hyrna: <>Skemmd í angular gyrus. Maður sér orðin á blaðinu og veit að þau eru orð en nær ekki merkingunni, því sjónboðin komast ekki inn í Wernicke-svæðið. Heyrt mál skilst áfram. <H b="Gu 701" /></>,
}
const MALSTOLKAFA: [string, ReactNode][] = [
  ['Hvers vegna þessi þrjú próf?', <>Af því að þau skipta leiðinni í hluta. Skilningur prófar fyrri hlutann, talflæði þann síðari og endurtekning alla leiðina frá eyra að munni. Útkoman þrenn segir hvar rofið er. <H b="Gu 704" /></>],
  ['Hvað er altækt málstol?', <>Þegar skemmdin nær yfir Wernicke-svæðið og langt út fyrir það, aftur í angular gyrus, niður í gagnaugablaðið og upp fyrir hliðarskoruna. Þá tapast bæði skilningur og tal. <H b="Gu 704" /></>],
  ['Er þetta algengt eftir heilablóðfall?', <>Já, málstol er meðal algengustu afleiðinga heilablóðfalls í vinstra hveli. Miðheilaslagæðin nærir einmitt öll þessi svæði. <H b="Gu 704; Gr 882" /></>],
  ['Hvað með framburðinn sjálfan?', <>Hann er annað mál. Vöðvarnir í vörum, tungu og barkakýli fá boð frá hreyfiberkinum og skaði þar klúðrar framburðinum þótt orðin og merkingin séu í lagi. <H b="Gu 704" /></>],
]
const GILDI: Record<number, string> = { 1: 'Heilt', 0.5: 'Skert', 0: 'Brostið' }

function useMalstol() {
  const [valid, setValid] = useState<Stod>('broca')
  const u = UTKOMA[valid]
  const blad = <>
    <h2>{TEGUNDIR.find(([s]) => s === valid)![1]}</h2>
    <Mal>{MALSTOLSTEXTI[valid]}</Mal>
    <div className="profrod">
      {PROF.map(([p, n]) => <div key={p} className="profrod-lina">
        <span>{n}</span>
        <span className="profrod-stika"><i style={{ width: `${u[p] * 100}%`, background: u[p] === 1 ? '#8fd0e8' : u[p] ? '#ffd84a' : '#ff5a4a' }} /></span>
        <strong>{GILDI[u[p]]}</strong>
      </div>)}
    </div>
    <Takkar merki="Tegund" kostir={TEGUNDIR} gildi={valid} velja={(s) => setValid(s)} />
    <Mal className="smatt">Stikurnar eru einfölduð mynd af því sem prófin þrjú sýna og eru ekki mæling.</Mal>
    <Kafa sp={MALSTOLKAFA} />
  </>
  return { blad, valid }
}

/* ---------- Flipinn ---------- */
const HORN: Horn = MJO ? { fra: [3.95, 0.4, 0.05], a: [0.1, 0.04, -0.2] } : { fra: [4.1, 0.45, 0.05], a: [0.1, 0.04, -0.2] }
const LYSING: Record<Undir, string> = {
  leidin: 'Stöðvarnar á leiðinni frá eyra eða auga að munni og boðið sem fer um þær',
  malstol: 'Hvar leiðin er rofin í hverri tegund málstols',
}

export default function Malid({ ramma }: { ramma: Rammi }) {
  const [undir, setUndir] = useState<Undir>(() => undirslod(['leidin', 'malstol'] as const, 'leidin'))
  const L = useLeidin(), M = useMalstol()
  const blad = <><Takkar merki="Sýn" kostir={UNDIR} gildi={undir} velja={(u) => { setUndir(u); location.hash = `/heilinn/mal/${u}` }} />{undir === 'leidin' ? L.blad : M.blad}</>
  return <Leiksvid {...ramma} lykill={undir} blad={blad}>
    <Strigi key={undir} horn={HORN} hlidrun={0.12} ljomi={0.3} min={1.2} max={9} lysing={LYSING[undir]}><Suspense fallback={null}>
      <group position={[0, -7, 0.08]}>
        {undir === 'leidin'
          ? <Malsena verk={L.verk} bilud={L.bilud} onSmell={(s) => L.setBilud((b) => (b === s ? null : s))} />
          : <Malsena verk={M.valid === 'hyrna' ? 'lesa' : 'heyra'} bilud={M.valid} />}
      </group>
    </Suspense></Strigi>
  </Leiksvid>
}
