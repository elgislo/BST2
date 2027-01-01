import { useEffect, useRef, useState, type ReactNode } from 'react'
import { stilla } from '../svid/hradi'
import { Agnasky } from '../svid/Agnasky'
import { Kastljos } from '../svid/kastljos'
import { Kortlisti, Or, useLaust, useSpjald, Yfirspjald } from './Skel'

/** Spilari fyrir teiknimyndir í síma. Myndin gengur sjálf og textinn kemur setningu fyrir setningu neðst, eins og í bíó.
 *  Hún stoppar aðeins þar sem áhorfandinn á að gera eitthvað. Sagan segir hvað sést, spilarinn sér um tímann og takkana. */
export interface Atridi {
  heiti: string
  /** Textinn í bútum. lengd er í stöfum og ræður hve lengi búturinn stendur. */ textar: { x: ReactNode; lengd: number }[]
  /** Hvenær atburðirnir í myndinni eru búnir. Síðasti búturinn bíður eftir því. */ buid: () => boolean
  /** Takki sem setur atburð af stað. */ gera?: [string, () => void]
  /** Áhorfandinn á að snerta eitthvað í myndinni sjálfri. */ snerta?: string
  /** Allur textinn með heimildum. */ meira: ReactNode
}
interface Val { t: string; x?: string; f: () => void; adal?: boolean }
const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)')

export function Bio({ titill, atridi, i, heiti, b, setB, fara, aftur, lykill, forsida, lok, ut, children }: {
  titill: string; atridi: Atridi | null; i: number; /** Heiti allra atriða á leiðinni. */ heiti: string[]; b: number; setB: (b: number) => void; fara: (i: number) => void; /** Spila atriðið aftur. */ aftur: () => void; lykill: string
  forsida: { t: string; x: ReactNode; val: Val[]; aukaheiti: string; auka: Val[] }; /** Val þegar myndin er búin. */ lok: Val[]; ut: [string, () => void][]; children: ReactNode
}) {
  const [spilar, setSpilar] = useState(!ROLEGT.matches), [buin, setBuin] = useState(false), efri = useRef<HTMLDivElement>(null), nedri = useRef<HTMLDivElement>(null), lina = useRef<HTMLElement>(null), S = useSpjald(), t = useRef(0)
  const a = atridi, n = a?.textar.length ?? 0, enn = b < n - 1, bid = !!a && !enn && !!(a.gera || a.snerta), gengur = spilar && !S.opid && !buin
  useLaust(efri, nedri, `${!a}${buin}`)
  useEffect(() => { setBuin(false); setSpilar((s) => s || !ROLEGT.matches) }, [lykill])
  // Pásan stöðvar líka hreyfinguna í myndinni.
  useEffect(() => { stilla({ stopp: !!a && (!spilar || !!S.opid) && !ROLEGT.matches }); return () => stilla({ stopp: false }) }, [spilar, S.opid, !a])
  const naest = () => { if (enn) setB(b + 1); else if (i < heiti.length - 1) fara(i + 1); else setBuin(true) }
  const nu = useRef(naest); nu.current = naest
  const tila = useRef(a); tila.current = a
  useEffect(() => { t.current = 0 }, [lykill, b])
  useEffect(() => {
    const A = tila.current, x = A?.textar[b]; if (!A || !x) return
    let id = 0, s = performance.now(); const L = Math.max(2.8, 1.6 + x.lengd / 14)
    const f = (q: number) => {
      const dt = Math.min(0.1, (q - s) / 1000); s = q
      if (gengur) t.current += dt
      const u = Math.min(1, t.current / L); lina.current?.style.setProperty('--u', `${((b + u) / n) * 100}%`)
      if (u >= 1 && gengur && !bid && (enn || A.buid())) { nu.current(); return }
      id = requestAnimationFrame(f)
    }
    id = requestAnimationFrame(f); return () => cancelAnimationFrame(id)
  }, [lykill, b, gengur, bid, n])
  const til = () => { if (buin) setBuin(false); else if (b) setB(b - 1); else if (i) fara(i - 1); else aftur() }
  const Takki = ({ v, k }: { v: Val; k?: string }) => <button type="button" className={`${v.adal ? 'adal' : ''} ${k ?? ''}`} onClick={v.f}><b>{v.t}</b>{v.x && <small>{v.x}</small>}</button>
  return <div className="leiksvid nyr bio">
    <div className="svidsmynd inn">{children}{(!a || buin) && <Agnasky />}</div>
    <div className="n-efri" ref={efri}>
      <button type="button" className="n-haus" aria-haspopup="dialog" onClick={() => S.opna('kort')}><span><b>{a ? a.heiti : titill}</b><small>{a ? `${titill} · ${i + 1} af ${heiti.length}` : 'Teiknimynd'}</small></span><svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
      {a && <div className="n-strik" role="img" aria-label={`Atriði ${i + 1} af ${heiti.length}`}>{heiti.map((h, j) => <i key={h} ref={j === i ? lina : undefined} className={j < i || (buin && j === i) ? 'b' : j === i ? 'nu' : ''} />)}</div>}
    </div>
    {!a ? <div className="n-nedri bio-for" ref={nedri}><h2>{forsida.t}</h2><div className="bio-x">{forsida.x}</div><div className="bio-val">{forsida.val.map((v) => <Takki key={v.t} v={v} />)}</div><h3>{forsida.aukaheiti}</h3><div className="bio-val">{forsida.auka.map((v) => <Takki key={v.t} v={v} />)}</div></div>
      : buin ? <div className="n-nedri bio-for" ref={nedri}><h2>Hvað næst?</h2><div className="bio-val bio-lok">{lok.map((v) => <Takki key={v.t} v={v} />)}</div></div>
        : <div className="n-nedri bio-ned" ref={nedri}>
          <div className="bio-texti" aria-live="polite" key={`${lykill}${b}`}>{a.textar[b]?.x}</div>
          <div className="bio-adgerd">{bid && (a.gera ? <button type="button" className="adal" onClick={a.gera[1]}>{a.gera[0]}</button> : <p>{a.snerta}</p>)}</div>
          <nav className="n-rod" aria-label="Stjórna myndinni">
            <button type="button" aria-label="Til baka" onClick={til}><Or v /></button>
            <button type="button" aria-label={spilar ? 'Gera hlé' : 'Spila'} onClick={() => setSpilar(!spilar)}><svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d={spilar ? 'M3.5 2h3v12h-3zM9.5 2h3v12h-3z' : 'M4 2v12l10-6z'} fill="currentColor" /></svg></button>
            <button type="button" aria-label="Spila atriðið aftur" onClick={aftur}><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.500M6 2v4h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
            <button type="button" onClick={() => S.opna('meira')}>Meira</button>
            <button type="button" className={bid ? '' : 'adal'} aria-label={bid ? 'Sleppa' : 'Áfram'} onClick={naest}>{bid ? 'Sleppa' : <Or />}</button>
          </nav>
        </div>}
    {S.opid === 'kort' && <Yfirspjald heiti={titill} loka={() => S.loka()}>{a && <Kortlisti hopar={[{ n: '', l: heiti }]} nu={i} velja={(k) => S.loka(() => fara(k))} ut={[]} />}<div className="n-ut">{ut.map(([x, f]) => <button key={x} type="button" onClick={() => S.loka(f)}>{x}</button>)}</div></Yfirspjald>}
    {S.opid === 'meira' && a && <Yfirspjald heiti={a.heiti} loka={() => S.loka()}>{a.meira}</Yfirspjald>}
    <Kastljos lykill={lykill} />
  </div>
}
