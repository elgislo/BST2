import { Suspense, useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { Ahrifakort, hornAhrifa } from '../lyfin/Ferdin'
import { Likami } from '../lyfin/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import Fyrstu from './Fyrstu'
import type { Hjalp, Sjukdomur } from './gerd'
import { Leikur } from './Leikur'
import { forhlada } from './sena'
import { Skapur } from './Skapur'
import type { FYRSTU } from './skra'
import { skrefin, syn, type Stada } from './Syn'
import { Mal } from '../components/Mal'

/** Lýsing á kafla sem er skrá yfir mörg efni með sömu sex skrefunum. Sjúkdómar og Raskanir nota hann. */
export interface Kaflagerd {
  /** Fyrri hluti slóðarinnar, #/<slod>/<id>. */
  slod: string; titill: string; listi: Sjukdomur[]
  /** Heiti skrárinnar, síðasta skrefsins í yfirlitinu, t.d. Raskanirnar. */
  skra: string
  /** Efni með eigin framsetningu í Fyrstu.tsx. */
  fyrstu: typeof FYRSTU
  flokkar: readonly (readonly [string, string])[]
  /** Heiti leiksins. */
  leikur: string; spurn: Spurn[]
  /** Flipar fremst í kaflanum, á undan listanum, á #/<slod>/<id>. Sá fyrsti er kynningin og kaflinn opnast á honum. */
  kynning?: { id: string; n: string; Sida: ComponentType<Aukaeigindi> }[]
  /** Síður með eigin ramma, á #/<slod>/<id>. */
  aukasidur?: { id: string; n: string; Sida: ComponentType<Aukaeigindi> }[]
  /** Röðin neðst á síðunni með listanum, ef listinn er ein af sýnum kynningarinnar. Þá er listinn ekki sér í Efni. */
  rodListans?: ReactNode
  /** Texti neðst í skránni. */
  nedst: ReactNode
}
/** Það sem aukasíða fær frá kaflanum. opna fer á síðu efnis. */
export interface Aukaeigindi { titill: string; heim: () => void; hamir: [string, string][]; ham: string; onHam: (h: string) => void; opna: (id: string) => void; skapur: ReactNode }
export const HJALP: Record<Hjalp, string> = {
  lidan: 'Ef þetta snertir þig er gott að tala við heilsugæsluna. Hjálparsíminn 1717 er opinn allan sólarhringinn og 112 í neyð.',
  sjalfsvig: 'Hjálparsíminn 1717 er opinn allan sólarhringinn. Píeta-samtökin svara í 552-2218 og 112 er fyrir neyð.',
  afall: 'Hjálparsíminn 1717 er opinn allan sólarhringinn og 112 í neyð. Bjarkarhlíð og Stígamót styðja fólk eftir ofbeldi.',
  at: 'Ef þú þekkir þetta hjá þér eða öðrum er gott að tala við heilsugæsluna. Hjálparsíminn 1717 er opinn allan sólarhringinn og 112 í neyð.',
  fikn: 'Heilsugæslan og SÁÁ veita ráðgjöf. Hjálparsíminn 1717 er opinn allan sólarhringinn og 112 í neyð.',
  bradagedi: 'Þetta þarf skjóta hjálp. Hringdu í 112 í neyð. Hjálparsíminn 1717 er opinn allan sólarhringinn.',
}
const HORN_LIKAMI: Horn = { fra: [1.2, 4.7, 16.5], a: [0, 3.5, 0] }
const UPPHAF = { sjuk: true, val: null, stig: 0, maeling: NaN, lyf: false, k: 1 } satisfies Partial<Stada>

/** #/<slod> er fyrsti flipi kynningarinnar, eða listinn ef kaflinn hefur enga, #/<slod>/listi listinn, #/<slod>/<id> eitt efni eða flipi, #/<slod>/hvad leikurinn og #/<slod>/prof. */
export function Skrarkafli({ K, heim }: { K: Kaflagerd; heim: () => void }) {
  const sidur = [...(K.kynning ?? []), ...(K.aukasidur ?? [])], erAuka = (id: string) => sidur.find((x) => x.id === id), erFyrstu = (id: string) => K.fyrstu.find((x) => x.id === id), finna = (id: string) => K.listi.find((x) => x.id === id), spurningar = useMemo(() => [...K.listi.flatMap((s) => s.spurn), ...K.spurn], [K])
  const fremst = K.kynning?.[0]?.id ?? 'listi'
  /** null: ekki í þessum kafla. */
  const lesaSlod = () => { const [k, id = ''] = location.hash.replace(/^#\/?/, '').split('/'); return k !== K.slod ? null : id === 'prof' || id === 'hvad' || id === 'listi' || finna(id) || erFyrstu(id) || erAuka(id) ? id : fremst }
  const [ham, setHam] = useState(() => lesaSlod() ?? fremst), [i, setI] = useState(0), [st, setSt] = useState<Pick<Stada, keyof typeof UPPHAF>>(UPPHAF), [svar, setSvar] = useState<Sjukdomur | null>(null)
  const nuna = useRef(ham), s = finna(ham), sidasta = useRef(s ? ham : '')
  if (s) sidasta.current = ham
  const fara = (n: number) => { setI(n); setSt({ ...UPPHAF, sjuk: n !== 1 }) }
  const byrja = (id: string) => { nuna.current = id; setHam(id); fara(0); setSvar(null) }
  const opna = (id: string) => { byrja(id); location.hash = `/${K.slod}/${id}` }
  useEffect(() => {
    const f = () => { const id = lesaSlod(); if (id !== null && id !== nuna.current) byrja(id) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => forhlada(ham), [ham])
  const fyrst = erFyrstu(ham), iSkra = ham === 'listi'
  const hamir: [string, string][] = [...(K.kynning ?? []).map((x): [string, string] => [x.id, x.n]), ...(K.rodListans ? [] : [['listi', K.skra] as [string, string]]), ...(s || fyrst ? [[ham, (s ?? fyrst)!.n] as [string, string]] : []), ...(K.aukasidur ?? []).map((x): [string, string] => [x.id, x.n]), ['hvad', K.leikur], ['prof', 'Prófa mig']]
  const onHam = (h: string) => opna(h)
  if (fyrst) return <Fyrstu key={ham} ham={fyrst.id} hamir={hamir} onHam={onHam} heim={heim} skapur={null} />
  const A = erAuka(ham)?.Sida
  if (A) return <A key={ham} titill={K.titill} heim={heim} ham={ham} hamir={hamir} onHam={onHam} opna={opna} skapur={null} />
  const breyta: Stada['breyta'] = (n) => setSt((g) => ({ ...g, ...n }))
  const S = s ? syn({ s, i, ...st, breyta }) : undefined, R = s ? skrefin(s) : []
  let blad: ReactNode = S?.blad, sena: ReactNode = S?.sena, horn = S?.horn ?? HORN_LIKAMI
  const skapur = iSkra && <Skapur titill={K.skra} listi={[...K.listi.map(({ id, n, flokkur, lina, litur, leit, hvar }) => ({ id, n, flokkur: flokkur as string, lina, litur, leit, lif: hvar.stadir.flatMap((x) => x.lif ?? []) as string[] })), ...K.fyrstu]} flokkar={K.flokkar} liffaeri={K.fyrstu.length > 0} nu={sidasta.current} velja={opna} forhlada={forhlada} nedst={K.nedst}
    efst={<><button type="button" className="adal" onClick={() => opna('hvad')}>Leikur: {K.leikur}</button>{K.aukasidur?.map((x) => <button key={x.id} type="button" onClick={() => opna(x.id)}>{x.n}</button>)}<button type="button" onClick={() => opna('prof')}>Prófa mig</button></>} />
  const takkar = <div className="takkar afram">{i > 0 && <button type="button" onClick={() => fara(i - 1)}>Til baka</button>}{i < R.length - 1 ? <button type="button" className="adal" onClick={() => fara(i + 1)}>Áfram: {R[i + 1]}</button> : <button type="button" className="adal" onClick={() => opna('listi')}>Velja næsta</button>}</div>
  if (S) blad = <>{blad}{s?.tenglar && (i === 0 || i === R.length - 1) && <Mal className="smatt">Tengt efni: {s.tenglar.map(([n, a], k) => <span key={a}>{k > 0 && ', '}<a href={a}>{n}</a></span>)}</Mal>}{s?.hjalp && (i === 0 || i === R.length - 1) && <Mal className="smatt">{HJALP[s.hjalp]}</Mal>}{takkar}</>
  else if (iSkra) { sena = <Likami lysa={[]} />; blad = K.rodListans }
  else {
    if (svar) { horn = hornAhrifa(svar.id, null); sena = <Ahrifakort key={svar.id} lyf={svar.id} medLyfi kyrrt={!svar.iBlodi} valid={null} onVelja={() => {}} /> } else sena = <Likami lysa={[]} />
    blad = ham === 'hvad' ? <Leikur listi={K.listi} heiti={K.leikur} onSvar={setSvar} opna={opna} /> : <Prof spurningar={spurningar} />
  }
  return (
    <Leiksvid titill={K.titill} heim={heim} ham={iSkra && K.rodListans ? fremst : ham} hamir={hamir} onHam={onHam} lykill={`${ham}${i}${st.sjuk}${st.val}${S && i === 2 ? st.stig : ''}`} blad={blad}
      nidri={R.length > 1 && <ol className="leidarkort">{R.map((t, n) => <li key={t} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} onClick={() => fara(n)}>{t}</button></li>)}</ol>}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} lysing={S ? `Þrívíddarmynd: ${s!.n}, ${R[i].toLowerCase()}` : 'Þrívíddarmynd af líkamanum'}><Suspense fallback={null}>{sena}</Suspense></Strigi>
      <p className="heimildarlina">Fræðsla, ekki læknisráð.</p>
      {skapur}
    </Leiksvid>
  )
}
