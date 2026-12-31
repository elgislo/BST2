import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { samanburdur } from './efni/samanburdur'
import type { Kafli, Lyfjagogn, Skref } from './gerd'
import { forhlada } from './sena'
import { Ferja } from './Senur'
import { Skapur } from './Skapur'
import { LYF, LYFIN } from './skra'
import { ALMENNAR } from './spurn'
import { HORN_FERJA, syn, type Syn } from './Syn'

const SPURNINGAR = [...LYFIN.flatMap((l) => l.spurn), ...ALMENNAR]
const KAFLAR: Record<string, Kafli & Partial<Lyfjagogn>> = { ...LYF, [samanburdur.id]: samanburdur }
/**
 * Slóðin segir hvað er opið: #/lyf er skápurinn, #/lyf/<id> eitt lyf, #/lyf/samanburdur og #/lyf/prof.
 * Til baka í vafranum fer því milli lyfja. null þýðir að slóðin er ekki í þessum kafla.
 */
const SERHEITI: Record<string, string> = Object.fromEntries(LYFIN.flatMap((l) => [...(l.serheiti ?? []), ...(l.systur?.[0] ?? [])].map((n) => [n.toLowerCase().replace(/ /g, '-'), l.id])))
/** Slóð með íslenskum stöfum kemur kóðuð úr vafranum. */
const afkoda = (s: string) => { try { return decodeURIComponent(s) } catch { return s } }
const lesaSlod = () => { const [k, slod = ''] = location.hash.replace(/^#\/?/, '').split('/'), id = SERHEITI[afkoda(slod).toLowerCase()] ?? slod; return k !== 'lyf' ? null : id === 'prof' || Object.hasOwn(KAFLAR, id) ? id : '' }

const Strengur = ({ s, i, fara }: { s: Skref[]; i: number; fara: (n: number) => void }) => <ol className="leidarkort">{s.map((x, n) => <li key={x.t} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} onClick={() => fara(n)}>{x.t}</button></li>)}</ol>

export default function Lyfin({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(() => lesaSlod() || 'concerta'), [opinn, setOpinn] = useState(() => !lesaSlod()), [i, setI] = useState(0), [lyf, setLyf] = useState(false), [k, setK] = useState(1), [gildi, setGildi] = useState(0), [stod, setStod] = useState(0), [val, setVal] = useState<string | null>(null), [teg, setTeg] = useState(0)
  const nuna = useRef(ham), urLyfi = useRef(false)
  const kafli = ham === 'prof' ? undefined : KAFLAR[ham], l = kafli?.afbrigdi?.[teg] ?? kafli, s = l?.skref[i]
  const fara = (n: number, i_ = l) => { setI(n); setLyf(i_?.skref[n].g === 'auka'); setK((x) => x + 1); setStod(0); setVal(null) }
  const byrja = (id: string) => { nuna.current = id; setHam(id); fara(0, KAFLAR[id]); setGildi(0) }
  const opna = (id: string) => { byrja(id); setOpinn(false); location.hash = `/lyf/${id}` }
  const opnaSkap = () => { urLyfi.current = true; location.hash = '/lyf' }
  // Skápnum er lokað án þess að skilja eftir aukaskref í sögu vafrans.
  const lokaSkap = () => { if (urLyfi.current) history.back(); else location.replace(`#/lyf/${ham}`) }
  useEffect(() => {
    const f = () => { const id = lesaSlod(); if (id === null) return; setOpinn(!id); if (!id) return; urLyfi.current = false; if (id !== nuna.current) byrja(id) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => forhlada(ham), [ham])

  const lyfjaval = kafli?.afbrigdi && <div className="kirtlaval"><h3>Veldu lyf</h3><div>{kafli.afbrigdi.map((a, n) => <button key={a.id} type="button" aria-pressed={n === teg} onClick={() => { setTeg(n); setVal(null); if (s?.g === 'vefur') setLyf(true) }}>{a.n}</button>)}</div></div>
  const S: Syn = kafli && l
    ? syn({ kafli, l, i, lyf, k, gildi, stod, val, lyfjaval, fara, setLyf: (a) => { setLyf(a); setK(k + 1) }, senda: () => setK(k + 1), setGildi, setStod, setVal })
    : { blad: <Prof spurningar={SPURNINGAR} />, sena: <Ferja hver="sert" lyf={false} litur="#ffc24a" />, horn: HORN_FERJA }
  let blad: ReactNode = S.blad
  if (l && s && s.g !== 'ferd') {
    const adal = s.leikur ? '' : 'adal'
    blad = <>{blad}<div className="takkar afram">{i > 0 && <button type="button" onClick={() => fara(i - 1)}>Til baka</button>}{i < l.skref.length - 1 ? <button type="button" className={adal} onClick={() => fara(i + 1)}>Áfram: {l.skref[i + 1].t}</button> : <button type="button" className={adal} onClick={opnaSkap}>Velja næsta lyf</button>}</div></>
  }
  const saman = ham === samanburdur.id, hamir: [string, string][] = [['skapur', 'Öll lyf'], ...(saman ? samanburdur.tengt.map((id): [string, string] => [id, LYF[id].n]) : kafli ? [[ham, kafli.n] as [string, string]] : []), ...(saman || samanburdur.tengt.includes(ham) ? [[samanburdur.id, samanburdur.n] as [string, string]] : []), ['prof', 'Prófa mig']]
  return (
    <Leiksvid titill="Lyfin" heim={heim} ham={ham} hamir={hamir} onHam={(h) => { if (h === 'skapur') opnaSkap(); else opna(h) }} lykill={`${ham}${i}${lyf}${teg}${stod}${val}`} blad={blad} nidri={l && <Strengur s={l.skref} i={i} fara={fara} />}>
      <Strigi horn={S.horn} hlidrun={0.1} ljomi={0.35} lysing="Þrívíddarmynd af því hvernig lyfið verkar"><Suspense fallback={null}>{S.sena}</Suspense></Strigi>
      <p className="heimildarlina">Fræðsla, ekki læknisráð.</p>
      {opinn && <Skapur nu={urLyfi.current ? ham : ''} velja={opna} loka={lokaSkap} />}
    </Leiksvid>
  )
}
