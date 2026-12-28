import { Suspense, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Hals, HORN, Kvidur, LISTAR, MJO, Nafnasyn, type Syn } from './Likon'

/** Heildarmynd hverrar sýnar: fyrirsögn, texti, takkinn til baka og smátt letur. */
const HEILD: Record<Syn, { h: string; allt: string; texti: ReactNode; smatt?: ReactNode }> = {
  hals: { h: 'Skjaldkirtillinn stillir hraðann á efnaskiptum líkamans', allt: 'Allur hálsinn', texti: <>
    <Mal>Innkirtill er kirtill sem losar hormón beint í blóðið og þaðan berast þau til frumna annars staðar í líkamanum. Skjaldkirtillinn býr til T3 og T4 sem auka hraða efnaskipta í næstum öllum frumum. <H b="Gu 881, 907" /></Mal>
    <Mal>Skjaldkirtillinn liggur framan á hálsinum, rétt neðan við barkakýlið. Hlutarnir tveir eru sitt hvorum megin við barkann og brú tengir þá. <H b="Gu 907; Gr 1017, 1018" /></Mal></>,
  smatt: <>Á hverri mínútu streymir um fimm sinnum þyngd kirtilsins af blóði í gegnum hann. <H b="Gu 907" /></> },
  aftan: { h: 'Kalkkirtlarnir halda kalsíum í blóði stöðugu', allt: 'Allur hálsinn', texti: <>
    <Mal>Þegar kalsíum í blóði lækkar losa kalkkirtlarnir hormónið PTH. Það losar kalsíum úr beinunum og lætur nýrun halda í það. <H b="Gu 962, 965" /></Mal>
    <Mal>Kalkkirtlarnir eru oftast fjórir, litlir og gulleitir, og sitja aftan á skjaldkirtlinum. <H b="Gu 962; Gr 1020" /></Mal></> },
  kvidur: { h: 'Nýrnahetturnar búa til kortisól, aldósterón og adrenalín', allt: 'Báðar nýrnahetturnar', texti: <>
    <Mal>Börkurinn, ytra lagið, býr til kortisól, sem hækkar blóðsykur, og aldósterón, sem stýrir söltum eins og natríum og kalíum. Mergurinn í miðjunni losar adrenalín og noradrenalín þegar driftaugar örva hann. <H b="Gu 921" /></Mal>
    <Mal>Nýrnahetturnar eru tvær og sitja ofan á efri enda nýrnanna. Hvor um sig vegur um 4 g. <H b="Gu 921; Gr 386" /></Mal></>,
  smatt: 'Lifur, magi og bris liggja framan við nýrnahetturnar og eru tekin burt hér.' },
}
const SYNIR = ['hals', 'aftan', 'kvidur'] as const
/** Slóðin er #/innkirtlar/liffaerin/<sýn>/<hluti>. Hálsinn án hluta opnast á skjaldkirtlinum, aðrar sýnir í heild. */
const fyrstiHluti = (s: Syn) => { const [, , , sl, h] = location.hash.split('/'); return LISTAR[s].some((x) => x.id === h) ? h : sl === 'hals' && !h ? 'skjaldkirtill' : 'allt' }

/** Kynningin: hvað innkirtlarnir í hálsinum og við nýrun gera og hvar þeir eru. Smellur á hluta segir hvað hann gerir. */
export default function Liffaerin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR, 'hals')), [v, setV] = useState(() => fyrstiHluti(undirslod(SYNIR, 'hals')))
  const L = LISTAR[syn], h = L.find((x) => x.id === v), Y = HEILD[syn], smella = (id: string) => setV(id === v ? 'allt' : id)
  const blad = <><Takkar merki="Sýn" kostir={[['hals', 'Hálsinn'], ['aftan', 'Aftan frá'], ['kvidur', 'Nýrnahetturnar']]} gildi={syn} velja={(s) => { setSyn(s); setV('allt') }} />
    {h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} r={h.r} /></Mal></> : <><h2>{Y.h}</h2>{Y.texti}</>}
    {MJO ? <Takkar merki="Hlutar" kostir={[['allt', Y.allt], ...L.map((x) => [x.id, x.n] as [string, string])]} gildi={v} velja={setV} />
      : h && <div className="takkar"><button type="button" onClick={() => setV('allt')}>{Y.allt}</button></div>}
    {!h && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir.{Y.smatt && <> {Y.smatt}</>}</Mal>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${v}`} blad={blad}>
    <Strigi key={syn === 'kvidur' ? 'k' : 'h'} horn={HORN[syn]} hlidrun={0.12} min={6} max={90} ljomi={0.2} lysing={syn === 'kvidur' ? 'Nýrnahettur ofan á nýrum ásamt ósæð og holæð' : 'Skjaldkirtill framan á barkanum'}><Suspense fallback={null}>
      {syn === 'kvidur' ? <Kvidur valid={v} onVelja={smella} /> : <Hals valid={v} onVelja={smella} />}
      <Nafnasyn syn={syn} valid={v} onSmell={smella} />
    </Suspense></Strigi>
  </Leiksvid>
}
