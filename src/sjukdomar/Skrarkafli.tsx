import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Ahrifakort, hornAhrifa } from '../lyfin/Ferdin'
import { Likami } from '../lyfin/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import Fyrstu from './Fyrstu'
import type { Sjukdomur } from './gerd'
import { Leikur } from './Leikur'
import { forhlada } from './sena'
import { Skapur } from './Skapur'
import type { FYRSTU } from './skra'
import { skrefin, syn, type Stada } from './Syn'

/** Lýsing á kafla sem er skrá yfir mörg efni með sömu sex skrefunum. Sjúkdómar og Raskanir nota hann. */
export interface Kaflagerd {
  /** Fyrri hluti slóðarinnar, #/<slod>/<id>. */
  slod: string; titill: string; listi: Sjukdomur[]
  /** Efni með eigin framsetningu í Fyrstu.tsx. */
  fyrstu: typeof FYRSTU
  flokkar: readonly (readonly [string, string])[]; byrjun: string
  /** Heiti leiksins. */
  leikur: string; spurn: Spurn[]
  /** Texti efst og neðst í skránni. */
  efst?: ReactNode; nedst: ReactNode
}
const HORN_LIKAMI: Horn = { fra: [1.2, 4.7, 16.5], a: [0, 3.5, 0] }
const UPPHAF = { sjuk: true, val: null, stig: 0, maeling: NaN, lyf: false, k: 1 } satisfies Partial<Stada>

/** #/<slod> er skráin, #/<slod>/<id> eitt efni, #/<slod>/hvad leikurinn og #/<slod>/prof. */
export function Skrarkafli({ K, heim }: { K: Kaflagerd; heim: () => void }) {
  const erFyrstu = (id: string) => K.fyrstu.find((x) => x.id === id), finna = (id: string) => K.listi.find((x) => x.id === id), spurningar = useMemo(() => [...K.listi.flatMap((s) => s.spurn), ...K.spurn], [K])
  /** null: ekki í þessum kafla. */
  const lesaSlod = () => { const [k, id = ''] = location.hash.replace(/^#\/?/, '').split('/'); return k !== K.slod ? null : id === 'prof' || id === 'hvad' || finna(id) || erFyrstu(id) ? id : '' }
  const [ham, setHam] = useState(() => lesaSlod() || K.byrjun), [opinn, setOpinn] = useState(() => !lesaSlod()), [i, setI] = useState(0), [st, setSt] = useState<Pick<Stada, keyof typeof UPPHAF>>(UPPHAF), [svar, setSvar] = useState<Sjukdomur | null>(null)
  const nuna = useRef(ham), urSkra = useRef(false), s = finna(ham)
  const fara = (n: number) => { setI(n); setSt({ ...UPPHAF, sjuk: n !== 1 }) }
  const byrja = (id: string) => { nuna.current = id; setHam(id); fara(0); setSvar(null) }
  const opna = (id: string) => { byrja(id); setOpinn(false); location.hash = `/${K.slod}/${id}` }
  const opnaSkap = () => { urSkra.current = true; location.hash = `/${K.slod}` }
  const lokaSkap = () => { if (urSkra.current) history.back(); else location.replace(`#/${K.slod}/${ham}`) }
  useEffect(() => {
    const f = () => { const id = lesaSlod(); if (id === null) return; setOpinn(!id); if (!id) return; urSkra.current = false; if (id !== nuna.current) byrja(id) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => forhlada(ham), [ham])
  const fyrst = erFyrstu(ham), skapur = opinn && <Skapur K={K} nu={ham} velja={opna} loka={lokaSkap} />
  const hamir: [string, string][] = [['skapur', 'Skráin'], ...(s || fyrst ? [[ham, (s ?? fyrst)!.n] as [string, string]] : []), ['hvad', K.leikur], ['prof', 'Prófa mig']]
  const onHam = (h: string) => { if (h === 'skapur') opnaSkap(); else opna(h) }
  if (fyrst) return <Fyrstu key={ham} ham={fyrst.id} hamir={hamir} onHam={onHam} heim={heim} skapur={skapur} />
  const S = s && syn({ s, i, ...st, breyta: (n) => setSt((g) => ({ ...g, ...n })) })
  let blad: ReactNode = S?.blad, sena: ReactNode = S?.sena, horn = S?.horn ?? HORN_LIKAMI
  if (S) blad = <>{blad}<div className="takkar afram">{i > 0 && <button type="button" onClick={() => fara(i - 1)}>Til baka</button>}{i < 5 ? <button type="button" className="adal" onClick={() => fara(i + 1)}>Áfram: {skrefin(s!)[i + 1]}</button> : <button type="button" className="adal" onClick={opnaSkap}>Velja næsta</button>}</div></>
  else {
    if (svar) { horn = hornAhrifa(svar.id, null); sena = <Ahrifakort key={svar.id} lyf={svar.id} medLyfi kyrrt={!svar.iBlodi} valid={null} onVelja={() => {}} /> } else sena = <Likami lysa={[]} />
    blad = ham === 'hvad' ? <Leikur listi={K.listi} heiti={K.leikur} onSvar={setSvar} opna={opna} /> : <Prof spurningar={spurningar} />
  }
  return (
    <Leiksvid titill={K.titill} heim={heim} ham={ham} hamir={hamir} onHam={onHam} lykill={`${ham}${i}${st.sjuk}${st.val}${s && i === 2 ? st.stig : ''}`} blad={blad}
      nidri={s && <ol className="leidarkort">{skrefin(s).map((t, n) => <li key={t} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} onClick={() => fara(n)}>{t}</button></li>)}</ol>}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} lysing={s ? `Þrívíddarmynd: ${s.n}, ${skrefin(s)[i].toLowerCase()}` : 'Þrívíddarmynd af líkamanum'}><Suspense fallback={null}>{sena}</Suspense></Strigi>
      <p className="heimildarlina">Fræðsla, ekki læknisráð.</p>
      {skapur}
    </Leiksvid>
  )
}
