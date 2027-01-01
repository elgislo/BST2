import { useEffect, useMemo } from 'react'
import Aedagerdir, { AED, type Gerd } from '../blodras/Aedagerdir'
import { AEDASYN, BYRJUN, GERDIR, HARAED, HEILL, HH, KYN, lesaMerkt } from '../blodras/Blodras'
import { AFANGAR, Ferdalag } from '../blodras/Ferdalag'
import Haraed from '../blodras/Haraed'
import Thrystirit from '../blodras/Thrystirit'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import LEIDIR from '../data/leidir.json'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import type { Straumur } from '../svid/Agnahjupur'
import type { Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokka, stutt } from './hjalp'
import type { Grunnur, Spjald as Sp, Syn } from './Kaflasimi'

/** Spjöldin í Blóðrásinni fyrir síma. */
export interface Stada extends Grunnur { /** Áfangastaður blóðkornsins, -1 þegar enginn er valinn. */ af: number; /** Leggur ferðarinnar. */ i: number; ferd: boolean; komid: boolean; /** Blóðið er statt í háræðunum. */ har: boolean; rangt: number[]; villur: number; kostir: number[]; v: number }
export const TOMT: Stada = { a: '', n: 0, l: [], snert: false, af: -1, i: 0, ferd: false, komid: false, har: false, rangt: [], villur: 0, kostir: [], v: 0.5 }
type Spjald = Sp<Stada>
type Set = (b: Partial<Stada>) => void
export const HLUTAR = ['Hringrásin', 'Vertu blóðkorn', 'Æðarnar', 'Inni í háræð']
const RAUTT = '#ff4b4b', BLATT = '#4f8dff'
const opna = (id: string) => { location.hash = `/blodras/${id}` }

/* Æðakerfið */
const L = LEIDIR as unknown as Record<'slag' | 'blaa' | 'lungut' | 'lunginn', Record<string, number[][]>>
const ut = (k: string): Straumur => ({ p: L.slag[k], litur: RAUTT, d: 0.05, hradi: 0.16, gegn: 0.5 }), inn = (k: string): Straumur => ({ p: L.blaa[k], litur: BLATT, d: 0.05, hradi: 0.12, gegn: 0.5 })
const UT = ['fotv', 'foth', 'handh', 'handv', 'heili'].map(ut), INN = ['fotv', 'foth', 'handh', 'handv', 'heili'].map(inn)
const STRAUMAR: Record<string, Straumur[]> = { '': [UT[0], UT[2], UT[4], INN[1], INN[3], INN[4]], hjarta: [], slag: UT, har: [], blaa: INN, lungna: [...['h', 'v'].map((k): Straumur => ({ p: L.lungut[k], litur: BLATT, d: 0.04, hradi: 0.3, gegn: 0.5 })), { p: L.lunginn.v, litur: RAUTT, d: 0.04, hradi: 0.3, gegn: 0.5 }] }
function Heild({ valid, velja }: { valid: string; velja: (id: string) => void }) {
  const s: KroppStada = useMemo(() => ({ birta: (n) => (n === 'hjarta' ? (valid && valid !== 'hjarta' ? 0.25 : 1) : 0), valid: [], merki: false, vagga: false, aed: (n) => (!valid || valid === 'har' ? [0.95, 1] : AEDASYN[valid]?.includes(n) ? [1, 1] : [0.12, 0]) }), [valid])
  return <><Kroppur s={s} onVelja={velja} />{KYN.filter((x) => !valid || valid === x.id).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * 0.5} texti={x.n} flokkur={valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => velja(x.id)} />)}</>
}
const KYNX: Record<string, string> = { hjarta: 'Dælan. Blóðið fer allan hringinn á um mínútu í hvíld, en allt að sex sinnum á mínútu í mikilli áreynslu.', har: 'Örþunnar æðar sem sjást ekki hér. Aðeins í þeim komast súrefni og næring út til frumnanna og úrgangur inn í blóðið.' }

/* Ferðin */
const nyir = (af: number, i: number) => stokka((AFANGAR[af].leggir[i]?.o ?? []).map((_, k) => k))
const leggur = (af: number, i: number): Partial<Stada> => ({ af, i, ferd: false, komid: false, har: false, rangt: [], kostir: nyir(af, i) })
const merkja = (id: string) => { const m = lesaMerkt(); if (!m.includes(id)) try { localStorage.setItem('ferdir', JSON.stringify([...m, id])) } catch { /* vistun ekki leyfð */ } }
const velja = (set: Set): [string, boolean, () => void][] => { const m = lesaMerkt(); return AFANGAR.map((x, k) => [`${m.includes(x.id) ? '✓ ' : ''}${x.n}`, false, () => set({ ...leggur(k, 0), villur: 0 })]) }
function ferdin(s: Stada, set: Set): Syn {
  const a = AFANGAR[s.af], g = a?.leggir[s.i], lok = !!a && !g
  const mynd: Pick<Syn, 'sena' | 'horn' | 'mynd' | 'maela' | 'ljomi' | 'straumar' | 'hreint'> = a ? { sena: 'ferd', horn: BYRJUN, maela: false, ljomi: 0.35, hreint: true, mynd: <Ferdalag a={a} i={s.i} ferd={s.ferd} onKomid={() => set({ komid: true })} /> } : { sena: 'kroppur', horn: HEILL, ljomi: 0.5, straumar: STRAUMAR[''], mynd: <Heild valid="" velja={() => {}} /> }
  const naest = () => { if (s.i + 1 >= a.leggir.length) merkja(a.id); set(leggur(s.af, s.i + 1)) }, haetta: [string, boolean, () => void] = ['Hætta', false, () => set({ ...TOMT })]
  if (!a) return { t: 'Rataðu alla leið heim', x: 'Blóðkorn þarf að komast frá hjartanu, skila súrefninu á réttum stað og rata heim aftur. Hvert viltu fara?', ...mynd, rofar: velja(set), meira: <><Mal>Eitt blóðkorn þarf að komast frá hjartanu, skila súrefninu á réttum stað og rata heim aftur. Veldu áfangastað og finndu leiðina.</Mal><Mal>Meginhringrás sér öllum vefjum líkamans nema lungunum fyrir blóði, en lungnahringrás fer um lungun. <H b="Gu 157" /></Mal></> }
  const leidin = <>{a.leggir.slice(0, s.i + (s.ferd ? 1 : 0)).map((x) => <Mal key={x.n}><b>{x.n}.</b> {x.x} {x.haraed} <H b={x.b} /></Mal>)}</>
  if (lok) return { t: 'Hringnum er lokað', x: `${s.villur ? `Þú villtist ${s.villur} sinnum.` : 'Þú rataðir alla leið án þess að villast.'} Öll leiðin er í Meira. Hvert viltu fara næst?`, ...mynd, rofar: velja(set), meira: <><Mal>{a.leggir.map((x) => x.n).join(' → ')}</Mal>{leidin}</> }
  if (s.har) return { t: 'Í háræðunum', x: g!.haraed!, ...mynd, rofar: [['Halda áfram', false, naest], haetta], meira: leidin }
  if (s.ferd) return { t: g!.n, x: stutt(g!.x), ...mynd, ...(s.komid ? { rofar: [[g!.haraed ? 'Inn í háræðarnar' : 'Halda áfram', false, g!.haraed ? () => set({ har: true }) : naest], haetta] } : { visa: 'Á leiðinni' }), meira: leidin }
  return { t: g!.q, x: s.rangt.length ? 'Þar er lokað. Reyndu aðra leið.' : `${a.n}, ${s.i + 1} af ${a.leggir.length}.`, ...mynd, rofar: s.kostir.map((k): [string, boolean, () => void, 'rangt'?] => [g!.o[k], false, () => { if (!k) set({ ferd: true, komid: false }); else if (!s.rangt.includes(k)) set({ rangt: [...s.rangt, k], villur: s.villur + 1 }) }, s.rangt.includes(k) ? 'rangt' : undefined]), takki: ['Hætta', () => set({ ...TOMT })],
    meira: s.i ? leidin : <Mal>Meginhringrás sér öllum vefjum líkamans nema lungunum fyrir blóði, en lungnahringrás fer um lungun. <H b="Gu 157" /></Mal> }
}

/* Æðarnar */
function Vidd({ v }: { v: number }) { useEffect(() => { AED.vidd = v; return () => { AED.vidd = 0.5 } }, [v]); return null }
const SPJALD: Record<Gerd, string> = { slag: 'slagaed', lingur: 'slagaedlingur', har: 'haraed', blingur: 'blaaedlingur', blaa: 'blaaed' }
const rit = (g: Gerd, f: (g: Gerd) => void) => <div className="n-rit"><Thrystirit gerd={g} onVelja={f} /></div>
/** Háræðanetið og bláæðin þurfa meira pláss í uppréttum síma. */
const fjaer = (h: Horn, k: number): Horn => ({ fra: h.fra.map((x, i) => h.a[i] + (x - h.a[i]) * k) as Horn['fra'], a: h.a })
const SJON = Object.fromEntries(GERDIR.map((g) => [g.id, fjaer(g.horn, g.id === 'har' ? 1.25 : g.id === 'blaa' ? 1.2 : 1)])) as Record<Gerd, Horn>
const aed = (g: (typeof GERDIR)[number], v = 0.5) => ({ sena: 'aedar', horn: SJON[g.id], maela: false, ljomi: 0.3, mynd: <><Aedagerdir gerd={g.id} /><Vidd v={v} /></> })
const VX = (v: number) => (v < 0.35 ? 'Slagæðlingurinn er þröngur. Viðnámið vex í fjórða veldi þegar æðin þrengist, þrýstingurinn safnast upp í slagæðunum og minna blóð kemst í háræðarnar.' : v > 0.65 ? 'Slagæðlingurinn er víður. Viðnámið fellur skarpt, blóðþrýstingurinn í slagæðunum lækkar og háræðarnar fyllast.' : '')
const AEDX: Record<Gerd, string> = { slag: 'Veggurinn er sterkur og teygjanlegur. Hann þenst út við hvert slag og jafnar flæðið á milli slaga.', lingur: 'Þetta er kraninn í kerfinu. Sléttir vöðvar í veggnum þrengja æðina eða víkka.', har: 'Veggurinn er aðeins eitt lag af frumum. Hér hægir blóðið á sér og gefur tíma fyrir efnaskiptin.', blingur: 'Hér sameinast háræðarnar. Þrýstingurinn er orðinn lágur og vöðvinn í veggnum er veikari en í slagæðlingum.', blaa: 'Yfir sextíu prósent alls blóðs eru í bláæðum. Lokur hindra að það renni til baka. Spenntu vöðvann.' }
const MM = <Mal>Blóðið þarf að komast hratt út í vefina en fara svo hægt um örþunnar háræðar. Æðarnar breytast því á leiðinni. <H b="Gu 157, 158" /></Mal>
const aedaspjald = (g: (typeof GERDIR)[number]): Spjald => ({ id: SPJALD[g.id], h: 2, n: g.n, f: (s, set) => { const sledi = g.id === 'slag' || g.id === 'lingur' || g.id === 'har', vx = sledi ? VX(s.v) : ''
  return { t: g.t, x: vx || AEDX[g.id], ...aed(g, s.v), ...(sledi ? { inn: rit(g.id, (x) => opna(SPJALD[x])), snua: true, draga: { ord: 'Þrengdu slagæðlinginn', v: s.v, set: (v: number) => set({ v }), gildi: s.v < 0.35 ? 'Þröngur' : s.v > 0.65 ? 'Víður' : 'Eðlilegur', endar: ['Þrengja', 'Víkka'] as [string, string] } } : {}),
    ...(g.id === 'blaa' ? { takki: ['Spenna vöðvann', () => { AED.dael = 1 }] as [string, () => void] } : g.id === 'har' ? { takki: ['Fara inn í háræð', () => opna('loft')] as [string, () => void] } : g.id === 'blingur' ? { visa: `Þrýstingur: ${g.mm}` } : {}),
    meira: <><Mal>{g.x} <H b={g.b} /></Mal><Mal><b>Þrýstingur:</b> {g.mm}.</Mal>{sledi && <Mal>{VX(0)} {VX(1)} <H b="Gu 157, 163, 164" /></Mal>}</> } } })

/* Háræðin */
/** Aðeins lengra frá en í tölvunni svo nöfnin komist fyrir. */
const HAR: Horn = { fra: HH.fra.map((x) => x * 1.2) as Horn['fra'], a: HH.a }
const LIT: [string, string][] = [['#ff4038', 'Súrefni'], ['#8ea2c9', 'Koltvísýringur'], ['#49c6ff', 'Vökvi'], ['#7fe0b0', 'Vessi']]
const HARX = ['Blóðkornin treðast í einfaldri röð. Súrefni smýgur út um örþunnan vegginn og koltvísýringur inn.', 'Blóðþrýstingurinn ýtir vökva út um glufur á milli frumna. Sogæðarnar skila honum í blóðið, annars bólgnar vefurinn.', 'Blóðið er aðeins eina til þrjár sekúndur í háræðinni. Á þeim tíma skiptir það um lofttegundir og missir dálítinn vökva.']
const haraed = (i: number, id: string, n: string): Spjald => ({ id, h: 3, n, f: () => { const [syn, t, x, b, r] = HARAED[i], lit = syn === 'loft' ? LIT.slice(0, 2) : syn === 'vokvi' ? LIT.slice(2) : LIT
  return { t, x: HARX[i], sena: 'haraed', horn: HAR, maela: false, ljomi: 0.3, hreint: true, mynd: <Haraed syn={syn} />, inn: <ul className="n-lykill">{lit.map(([c, m]) => <li key={m}><i style={{ background: c }} />{m}</li>)}</ul>, visa: 'Snúðu æðinni með fingrinum',
    meira: <>{i === 0 && <Mal>Allt hitt í blóðrásinni er til þess gert að koma blóðinu hingað. Aðeins í háræðum skilar það súrefni og næringu og tekur við úrgangi. <H b="Gu 157, 177" /></Mal>}<Mal>{x} <H b={b} r={r} /></Mal>{syn === 'vokvi' && <Mal className="smatt">Eldri skýring er að blóðið dragi mest af vökvanum aftur inn aftast í háræðinni. Tortora segir að það séu um 85%. <H b="372" /></Mal>}<Mal className="smatt">Sameindir eru ekki í réttum stærðarhlutföllum.</Mal></> } } })

export const SPJOLD: Spjald[] = [
  { id: 'hringurinn', h: 0, n: 'Æðakerfið', f: (s, set) => { const h = KYN.find((x) => x.id === s.a); return { t: h ? h.n : 'Blóðið fer í lokaðan hring', x: h ? KYNX[h.id] ?? stutt(h.x) : 'Hjartað dælir blóðinu út um slagæðar og það kemur aftur um bláæðar. Á leiðinni færir það frumunum súrefni og næringu.', sena: 'kroppur', horn: HEILL, ljomi: 0.5, straumar: STRAUMAR[s.a] ?? [], mynd: <Heild valid={s.a} velja={(id) => set({ a: s.a === id ? '' : id })} />, val: KYN.map((x) => [x.id, x.s ?? x.n]),
    meira: <>{h ? <><Mal><b>{h.n}</b> <i>{h.la}</i>. {h.x} <H b={h.b} /></Mal></> : <><Mal>Hjartað dælir blóðinu út um slagæðar og það kemur aftur um bláæðar. Á leiðinni færir það frumunum súrefni, næringu og hormón og tekur við úrgangi. <H b="Gu 157" /></Mal><Mal>Þetta má ekki stöðvast, því frumurnar eiga nær engan forða af súrefni. Fái heilinn ekkert blóð missir fólk meðvitund á fáeinum sekúndum. <H b="Gu 149, 557" /></Mal>{KYN.map((x) => <Mal key={x.id}><b>{x.n}</b> <i>{x.la}</i>. {x.x} <H b={x.b} /></Mal>)}</>}</> } } },
  { id: 'blodkorn', h: 1, n: 'Vertu blóðkorn', f: ferdin },
  { id: 'thrystingur', h: 2, n: 'Æðarnar', fra: { a: 'slag' }, f: (s, set) => { const g = GERDIR.find((x) => x.id === s.a) ?? GERDIR[0]; return { t: `${g.n}: ${g.mm}`, x: 'Blóðið þarf að komast hratt út í vefina en fara svo hægt um örþunnar háræðar. Æðarnar breytast því á leiðinni.', ...aed(g), inn: rit(g.id, (a) => set({ a })), visa: 'Veldu æð undir línuritinu', meira: <>{MM}{GERDIR.map((x) => <Mal key={x.id}><b>{x.n}:</b> {x.mm}. <H b={x.b} /></Mal>)}</> } } },
  ...GERDIR.map(aedaspjald),
  haraed(0, 'loft', 'Lofttegundirnar'), haraed(1, 'vokvi', 'Vökvinn'), haraed(2, 'allt', 'Allt í einu'),
]
