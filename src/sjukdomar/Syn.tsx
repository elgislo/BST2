import type { ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Vissumerki } from '../components/Vissumerki'
import { Ahrifakort, hornAhrifa, stadur } from '../lyfin/Ferdin'
import { LYF } from '../lyfin/skra'
import { syn as lyfjasyn } from '../lyfin/Syn'
import type { Horn } from '../svid/Leiksvid'
import { erRoskun, type Lykill, type Rannsoknir, type Sjukdomur, type Texti } from './gerd'
import { sena } from './sena'

const SKREF = ['Hvar', 'Hvað bilar', 'Hvernig það versnar', 'Einkennin', 'Mælingin', 'Lyfin'], RSKREF = ['Hvar', 'Hvað breytist', 'Hvernig það þróast', 'Einkennin', 'Matið', 'Lyfin']
/** Heiti skrefanna. Síðasta skrefið heitir Meðferðin þegar sjúkdómurinn á ekkert lyf í safninu. */
export const skrefin = (s: Sjukdomur) => { const S = [...(erRoskun(s) ? RSKREF : SKREF)]; if (s.framvinda.heiti) S[2] = s.framvinda.heiti; return [...(s.lyf.length && !s.inngrip ? S : [...S.slice(0, 5), 'Meðferðin']), ...(s.breytt ? ['Hvað breyttist?'] : [])] }
/** Staða skrefanna. sjuk er rofinn, val er valinn staður, einkenni eða lyf, stig er stig framvindu eða fjöldi hlekkja sem sjást. */
export interface Stada { s: Sjukdomur; i: number; sjuk: boolean; val: string | null; stig: number; maeling: number; lyf: boolean; k: number; breyta: (n: Partial<Pick<Stada, 'sjuk' | 'val' | 'stig' | 'maeling' | 'lyf' | 'k'>>) => void }
export interface Syn { blad: ReactNode; sena: ReactNode; horn: Horn }

const T = ({ t }: { t: Texti }) => <>{t.vissa && <Vissumerki v={t.vissa} />}<h2>{t.h}</h2><Mal>{t.x} <H b={t.b} r={t.r} /></Mal></>
/** Raskanir eru ekki kallaðar sjúkdómar og því heitir rofinn annað þar. */
const Rofi = ({ st, n = erRoskun(st.s) ? ['Án einkenna', 'Með einkennum'] : ['Heilbrigt', 'Sjúkt'] }: { st: Stada; n?: [string, string] }) => <div className="takkar" role="group" aria-label="Ástand">{n.map((x, i) => <button key={x} type="button" aria-pressed={st.sjuk === !!i} onClick={() => st.breyta({ sjuk: !!i })}>{x}</button>)}</div>
const Litir = ({ l }: { l?: Lykill }) => l ? <ul className="lykill i-rod">{l.map(([c, n]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul> : null
const Val = ({ v, nu, velja }: { v: { id: string; n: string }[]; nu?: string | null; velja: (id: string) => void }) => <div className="valkostir i-rod">{v.map((y) => <button key={y.id} type="button" aria-pressed={y.id === nu} onClick={() => velja(y.id)}>{y.n}</button>)}</div>

function hvar(st: Stada): Syn {
  const { s, sjuk } = st, A = s.hvar.stadir, a = A.find((x) => x.id === st.val), t: Texti = a ? (sjuk ? a.med : a.an ?? a.med) : s.hvar
  return { horn: hornAhrifa(s.id, a?.id ?? null), sena: <Ahrifakort key={s.id} lyf={s.id} medLyfi={sjuk} kyrrt={!s.iBlodi} valid={a?.id ?? null} onVelja={(id) => st.breyta({ val: id })} />,
    blad: <><T t={t} /><Rofi st={st} /><Val v={A} nu={a?.id} velja={(id) => st.breyta({ val: id === a?.id ? null : id })} /></> }
}
function bilun(st: Stada): Syn {
  const { s, sjuk } = st, B = s.bilun, S = sena(s.id, B.sena)
  return { horn: B.horn, sena: <S key={s.id + B.sena} s={sjuk ? 1 : 0} stig={sjuk ? 1 : 0} />, blad: <><Rofi st={st} /><T t={sjuk ? B.sjuk : B.heil} /><Litir l={B.lykill} /></> }
}
function framvinda(st: Stada): Syn {
  const { s } = st, F = s.framvinda, n = F.stig.length - 1, g = Math.min(n, st.stig), S = sena(s.id, F.sena)
  return { horn: F.horn, sena: <S key={s.id + F.sena} s={g / n} stig={g} />, blad: <>
    <p className="stodvanumer">{F.stig[g].n} · {g + 1} af {n + 1}</p><T t={F.stig[g]} />
    <label className="styrkur"><span>{F.stig[g].n}</span><input type="range" min={0} max={n} step={1} value={g} onChange={(e) => st.breyta({ stig: +e.target.value })} aria-label="Stig" aria-valuetext={F.stig[g].n} /></label>
    <div className="takkar"><button type="button" disabled={g === 0} onClick={() => st.breyta({ stig: g - 1 })}>Fyrra stig</button><button type="button" disabled={g === n} onClick={() => st.breyta({ stig: g + 1 })}>Næsta stig</button></div>
    <Litir l={F.lykill} />{F.smatt && <Mal className="smatt">{F.smatt}</Mal>}</> }
}
function einkenni(st: Stada): Syn {
  const { s } = st, e = s.einkenni.find((x) => x.id === st.val) ?? s.einkenni[0], n = Math.min(st.stig, e.kedja.length), buid = n === e.kedja.length, S = stadur(s.id, e)!
  return { horn: hornAhrifa(s.id, S.id), sena: <Ahrifakort key={s.id + 'e'} lyf={s.id} medLyfi kyrrt={!s.iBlodi} valid={S.id} auka={S} merki={e.n} onVelja={() => {}} />, blad: <>
    <h2>{e.n}</h2><Mal>{e.x} <H b={e.b} r={e.r} /></Mal>
    {n > 0 && <ol className="kedja aftur" aria-live="polite">{e.kedja.slice(0, n).map((x, i) => <li key={x} className={i === e.kedja.length - 1 ? 'rot' : ''}>{x}</li>)}</ol>}
    <div className="takkar">{buid ? <button type="button" onClick={() => st.breyta({ stig: 0 })}>Fela keðjuna</button> : <button type="button" className="adal" onClick={() => st.breyta({ stig: n + 1 })}>{n ? 'Og af hverju það?' : 'Af hverju?'}</button>}</div>
    <Val v={s.einkenni} nu={e.id} velja={(id) => st.breyta({ val: id, stig: 0 })} /></> }
}
function rannsoknir(st: Stada, M: Rannsoknir): Syn {
  const { s } = st, l = M.lidir.find((x) => x.id === st.val) ?? M.lidir[0], F = s.framvinda, S = sena(s.id, F.sena), g = st.sjuk ? l.s : 0
  return { horn: F.horn, sena: <S key={s.id + F.sena} s={g} stig={Math.round(g * (F.stig.length - 1))} />, blad: <>
    <h2>{M.h}</h2><Mal>{M.x} <H b={M.b} r={M.r} /></Mal><Val v={M.lidir} nu={l.id} velja={(id) => st.breyta({ val: id })} /><Rofi st={st} />
    <div aria-live="polite"><Mal><b>{l.n}.</b> {st.sjuk ? l.x : l.heil} {st.sjuk && <H b={l.b} r={l.r} />}</Mal></div></> }
}
const kommu = (v: number, skref: number) => v.toFixed(skref < 1 ? 1 : 0).replace('.', ',')
function maeling(st: Stada): Syn {
  const { s } = st, M = s.maeling; if ('lidir' in M) return rannsoknir(st, M)
  const v = Number.isNaN(st.maeling) ? M.byrjun : st.maeling, b = M.bil.find((x) => v < x.til) ?? M.bil[M.bil.length - 1], F = s.framvinda, S = sena(s.id, F.sena), b0 = (i: number) => (i ? M.bil[i - 1].til : M.min), hl = (x: number) => ((x - M.min) / (M.max - M.min)) * 100
  return { horn: F.horn, sena: <S key={s.id + F.sena} s={b.s} stig={Math.round(b.s * (F.stig.length - 1))} />, blad: <>
    <h2>{M.h}</h2><Mal>{M.x} <H b={M.b} r={M.r} /></Mal>
    <div className="kvardi"><p><b style={{ color: b.litur }}>{kommu(v, M.skref)}</b> {M.eining}{M.auka && <small> {M.auka(v)}</small>}</p>
      <div aria-hidden="true">{M.bil.map((x, i) => <i key={x.n} className={x === b ? 'nu' : ''} style={{ width: `${hl(Math.min(x.til, M.max)) - hl(b0(i))}%`, background: x.litur }} />)}</div>
      <input type="range" min={M.min} max={M.max} step={M.skref} value={v} onChange={(e) => st.breyta({ maeling: +e.target.value })} aria-label={M.heiti} aria-valuetext={`${kommu(v, M.skref)} ${M.eining}, ${b.n}`} /></div>
    <div aria-live="polite"><Mal><b>{b.n}.</b> {b.x}</Mal></div></> }
}
/** Inngrip og lyf í einum lista þegar sjúkdómur er með hvort tveggja. */
const leidir = (s: Sjukdomur) => [...(s.inngrip ?? []), ...s.lyf.map((x) => ({ id: x.id, n: LYF[x.id].n }))]
function medferd(st: Stada): Syn {
  const { s } = st, v = s.inngrip!.find((x) => x.id === st.val) ?? s.inngrip![0], F = s.framvinda, S = sena(s.id, F.sena), g = st.lyf ? v.med : v.an
  return { horn: F.horn, sena: <S key={s.id + F.sena} s={Math.min(1, g / (F.stig.length - 1))} stig={g} />, blad: <>
    <h2>Hvar er hægt að grípa inn í?</h2><ol className="kedja medlyfi">{s.kedja.map((x, n) => <li key={x} className={n === v.hlekkur ? 'nu' : ''}>{x}</li>)}</ol>
    <Val v={leidir(s)} nu={v.id} velja={(id) => st.breyta({ val: id, lyf: false, k: st.k + 1 })} />
    <div className="lyfjahluti"><T t={v} /><div className="takkar" role="group" aria-label="Meðferð">{['Án meðferðar', 'Með meðferð'].map((x, i) => <button key={x} type="button" aria-pressed={st.lyf === !!i} onClick={() => st.breyta({ lyf: !!i })}>{x}</button>)}</div></div><Mal className="smatt">Röðin segir ekkert um hvað á við. Það metur læknir.</Mal></> }
}
function lyfin(st: Stada): Syn {
  if (!st.s.lyf.length || (st.s.inngrip && !st.s.lyf.some((x) => x.id === st.val))) return medferd(st)
  const { s } = st, v = s.lyf.find((x) => x.id === st.val) ?? s.lyf[0], L = LYF[v.id], i = L.skref.findIndex((x) => x.t === v.skref)
  if (i < 0) throw new Error(`${v.id} er ekki með skrefið ${v.skref}`)
  const S = lyfjasyn({ kafli: L, l: L, i, lyf: st.lyf, k: st.k, gildi: 0, stod: 0, val: null, lyfjaval: null, fara: () => {}, setLyf: (lyf) => st.breyta({ lyf, k: st.k + 1 }), senda: () => st.breyta({ k: st.k + 1 }), setGildi: () => {}, setStod: () => {}, setVal: () => {} })
  return { ...S, blad: <>
    <h2>{st.s.inngrip ? 'Hvar er hægt að grípa inn í?' : 'Hvar grípa lyfin inn í?'}</h2><ol className="kedja medlyfi">{s.kedja.map((x, n) => <li key={x} className={n === v.hlekkur ? 'nu' : ''}>{x}</li>)}</ol>
    <Val v={leidir(s)} nu={v.id} velja={(id) => st.breyta({ val: id, lyf: false, k: st.k + 1 })} />
    <div className="lyfjahluti">{S.blad}</div><Mal className="smatt">Röðin segir ekkert um hvaða lyf á við. <a href={`#/lyf/${v.id}`}>Opna {L.n} í Lyfjunum</a></Mal></> }
}
/** Eldri hugmynd og það sem rannsóknir segja nú. */
function breytt(st: Stada): Syn {
  const { s } = st, L = s.breytt!, n = Math.max(0, L.findIndex((x) => x.n === st.val)), b = L[n], F = s.framvinda, S = sena(s.id, F.sena), g = Math.floor((F.stig.length - 1) / 2)
  return { horn: F.horn, sena: <S key={s.id + F.sena} s={g / (F.stig.length - 1)} stig={g} />, blad: <>
    <h2>Hvað breyttist?</h2><Val v={L.map((x) => ({ id: x.n, n: x.n }))} nu={b.n} velja={(id) => st.breyta({ val: id, lyf: false })} />
    <Mal key={n} sem="div"><dl className="breytt"><dt>Áður haldið</dt><dd>{b.adur}</dd>{st.lyf && <><dt>Nú</dt><dd aria-live="polite">{b.nu} <H b={b.b} r={b.r} /></dd></>}</dl></Mal>
    {st.lyf ? <Vissumerki v={b.vissa} /> : <div className="takkar"><button type="button" className="adal" onClick={() => st.breyta({ lyf: true })}>Hvað segja rannsóknir nú?</button></div>}</> }
}
const SNID = [hvar, bilun, framvinda, einkenni, maeling, lyfin, breytt]
export const syn = (st: Stada): Syn => SNID[st.i](st)
