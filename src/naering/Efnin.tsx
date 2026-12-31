import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { type Efni, STEINEFNI, VITAMIN } from './gogn'
import { HORN, Kort } from './Kort'
import { Simaspjald } from './Sima'

type Sida = 'gerir' | 'hvar' | 'vantar'

/** Vítamínin eða steinefnin: hvað efnið gerir, hvar það er tekið upp og hvað bilar ef það vantar. */
function Efnin({ ramma, listi }: { ramma: Rammi; listi: Efni[] }) {
  const [v, setV] = useState(listi[0].id), [sida, setSida] = useState<Sida>('gerir'), e = listi.find((x) => x.id === v)!
  const velja = (id: string) => { setV(id); setSida('gerir') }, vant = sida === 'vantar'
  const [k, m, ein, teg] = e.rds
  const efni = <div className="aukaflokkar"><Takkar merki="Efni" kostir={listi.map((x) => [x.id, x.n] as [string, string])} gildi={v} velja={velja} /></div>
  const skammtur = <Mal className="smatt">{teg === 'RDS' ? 'Ráðlagður dagskammtur' : 'Nægjanleg neysla'} fyrir fullorðna 25 til 50 ára: {k === m ? `${k} ${ein}` : `konur ${k} ${ein}, karlar ${m} ${ein}`}. {teg === 'AI' ? 'Nægjanleg neysla er notuð þegar ekki eru gögn til að reikna ráðlagðan dagskammt. ' : ''}{e.id === 'd' ? 'Embætti landlæknis ráðleggur 15 µg en norrænu ráðleggingarnar 10 µg. ' : ''}<H r={e.id === 'd' ? ['rds24', 'nnr23'] : ['rds24']} /></Mal>
  const gerir = <Mal>{e.x} <H b={e.b} r={e.r} /></Mal>, hvar = <Mal>{e.hvar} <H b={e.hb} /></Mal>, skortur = <Mal>{e.skortur} <H b={e.sb || undefined} r={e.sr} /></Mal>
  const blad = <>
    {efni}
    {vant ? <><h2>{e.h}</h2>{skortur}</> : <><h2>{e.n}</h2>{gerir}{hvar}</>}
    <div className="takkar"><button type="button" className="adal" onClick={() => setSida(vant ? 'gerir' : 'vantar')}>{vant ? 'Eðlilegt' : 'Ef það vantar'}</button></div>
    {skammtur}
  </>
  // Í síma er textinn í þremur stuttum skrefum svo ekkert þurfi að klippa.
  const sima = <Simaspjald>
    {efni}
    <h2>{vant ? e.h : e.n}</h2>{sida === 'gerir' ? gerir : sida === 'hvar' ? hvar : skortur}
    <Takkar merki="Skref" kostir={[['gerir', 'Hvað það gerir'], ['hvar', 'Upptaka'], ['vantar', 'Ef það vantar']]} gildi={sida} velja={setSida} />
    {skammtur}
  </Simaspjald>
  return <Leiksvid {...ramma} lykill={`${v}${sida}`} blad={blad} simablad={sima}>
    <Strigi horn={HORN} hlidrun={0.08} simavidd={1.5} ljomi={0.35} lysing={`Líkaminn með þeim líffærum sem ${e.n} snertir`}><Suspense fallback={null}>
      <Kort lyst={vant ? e.bilar : e.lif} hud={e.id === 'd' && !vant ? 1.6 : 0.9} />
    </Suspense></Strigi>
  </Leiksvid>
}

export const Vitaminin = ({ ramma }: { ramma: Rammi }) => <Efnin ramma={ramma} listi={VITAMIN} />
export const Steinefnin = ({ ramma }: { ramma: Rammi }) => <Efnin ramma={ramma} listi={STEINEFNI} />
