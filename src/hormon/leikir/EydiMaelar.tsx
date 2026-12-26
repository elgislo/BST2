import { useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { atburdurNuna, utlit, type Leikstada, type Utlit } from './eydi-heimur'
import { ATBURDIR, daelur, dokkt, gong, GRAENT, hluti, klemma, LENGD, lokid, N_GONG, rad, type Eydi, type Hvad } from './eydi-likan'

/** Tákn atvikanna, 24 × 24. */
const TAKN: Record<Hvad, ReactNode> = {
  vin: <><path d="M12 21V9.5" stroke="#8a5a2a" strokeWidth="2.4" /><path d="M12 9.5C9 5.5 5 6 3 9c3-1 6-.6 9 .5zM12 9.5c3-4 7-3.5 9-.5-3-1-6-.6-9 .5zM12 9.500C11 6 12 3 15 2c-.4 3-1 5-3 7.500z" fill="#52b36a" /><path d="M4 21.500h16" stroke="#4fb4ff" strokeWidth="3" /></>,
  bill: <><path d="M12 2.500c3.500 5 6.500 8 6.500 12a6.500 6.500 0 0 1-13 0c0-4 3-7 6.500-12z" fill="#e8343c" /><path d="M8.600 14.500a3.400 3.400 0 0 0 2.600 3.300" stroke="#ffb0a8" strokeWidth="1.700" fill="none" /></>,
  supa: <><path d="M3 12h18c0 5-3.500 8.500-9 8.500S3 17 3 12z" fill="#ff9a3c" /><path d="M8 9c-1-1.700 1-2.600 0-4.500M12.500 9c-1-1.700 1-2.600 0-4.500M17 9c-1-1.700 1-2.600 0-4.500" stroke="#ffe6cf" strokeWidth="1.700" fill="none" /></>,
  hnetur: <><path d="M8 9h8l1.500 12h-11z" fill="#f4f1ea" /><path d="M8 9a4 4 0 0 1 8 0z" fill="#9aa4b4" /><path d="M10.500 6.900h.1M13.400 6.900h.1" stroke="#33303a" strokeWidth="1.600" /><path d="M10 13h4M10 16.500h4" stroke="#c3b9ae" strokeWidth="1.500" /></>,
  brekka: <><path d="M1.500 20.500C7 19 9 7 13 7c2 4 4.500 11 9.500 13.500z" fill="#f0a94e" /><path d="M13 7c-1 5 1 10 3 13.500h6.500C17.500 18 15 11 13 7z" fill="#b46a2c" /></>,
  stormur: <path d="M3 8h11a3 3 0 1 0-3-3M3 12.500h16a3 3 0 1 1-3 3M3 17h7.500a2.500 2.500 0 1 1-2.500 2.500" stroke="#ffd9a0" strokeWidth="2" fill="none" />,
}
export const Takn = ({ h, x, y, s }: { h: Hvad; x: number; y: number; s: number }) => <g transform={`translate(${x - s / 2} ${y - s / 2}) scale(${s / 24})`} strokeLinecap="round" strokeLinejoin="round">{TAKN[h]}</g>

/** Áttavitinn. Upp og niður er hve þétt blóðið er, til hliðanna hve mikið er af því. Örvarnar sýna hvert hormónin og umhverfið toga. */
export function Attaviti({ r }: { r: RefObject<SVGSVGElement | null> }) {
  const G = GRAENT * 86, or = (n: string, l: string) => <g data-h={n} style={{ opacity: 0 }}><path d="M0 0V-20" stroke="#1a0a12" strokeWidth="9" strokeLinecap="round" opacity=".55" /><path d="M0 0V-20" stroke={l} strokeWidth="5" strokeLinecap="round" /><path d="M-8 -18L0 -31L8 -18z" fill={l} stroke="#1a0a12" strokeWidth="1.500" strokeLinejoin="round" /></g>
  return <svg ref={r} className="eydatta" viewBox="-104 -104 208 208" role="img" aria-label="Blóðið: þétt eða þunnt, mikið eða lítið">
    <defs><radialGradient id="eydgr" r=".72"><stop offset=".4" stopColor="#3a1a2a" /><stop offset=".74" stopColor="#7a2028" /><stop offset="1" stopColor="#e8343c" /></radialGradient><clipPath id="eydkl"><rect x="-100" y="-100" width="200" height="200" rx="30" /></clipPath></defs>
    <rect x="-100" y="-100" width="200" height="200" rx="30" fill="url(#eydgr)" opacity=".94" /><g clipPath="url(#eydkl)"><path d="M0-100V100M-100 0H100" stroke="#ffe1d7" strokeOpacity=".16" strokeWidth="1.500" /><rect x={-G} y={-G} width={2 * G} height={2 * G} rx="12" fill="#3fbf74" fillOpacity=".34" stroke="#7af0a4" strokeWidth="2.500" /></g>
    <rect className="eydkant" x="-100" y="-100" width="200" height="200" rx="30" fill="none" stroke="#c98a3c" strokeWidth="5" />
    <rect x="-46" y="-117" width="92" height="28" rx="14" fill="#c98a3c" /><text y="-98" className="eydheiti">Blóðið</text><text y="-70">Þétt</text><text y="92">Þunnt</text><text x="-92" y="6" textAnchor="start">Lítið</text><text x="92" y="6" textAnchor="end">Mikið</text>
    <polyline data-h="slod" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <g data-h="hopur">{or('adh', '#4fb4ff')}{or('ald', '#ffb52e')}{or('anp', '#ff7fb0')}{or('um', '#fff4e6')}<circle data-h="puls" r="11" fill="none" stroke="#fff" strokeWidth="2.500" /><circle r="11" fill="#e8242e" stroke="#fff" strokeWidth="4" /></g>
  </svg>
}
/** Leiðin yfir eyðimörkina og það sem bíður. */
export function Leidarbord({ r, F }: { r: RefObject<HTMLDivElement | null>; F: Eydi }) {
  return <div ref={r} className="eydleid" role="img" aria-label="Hve langt er eftir"><i /><b data-h="buid" />{F.rod.map((e) => <span key={e.hvad} data-hvad={e.hvad} style={{ left: `${(100 * e.t) / LENGD}%` }}><svg viewBox="0 0 24 24"><Takn h={e.hvad} x={12} y={12} s={24} /></svg></span>)}<span className="mark" style={{ left: '100%' }}><svg viewBox="0 0 24 24"><path d="M6 22V3" stroke="#fff4e6" strokeWidth="2.400" strokeLinecap="round" /><path d="M7 3h13l-3.500 4.500L20 12H7z" fill="#52b36a" /></svg></span><em data-h="her" /></div>
}

const TAL: Record<string, string[]> = {
  bid: ['Þetta er styttri leiðin, sögðu þau.'], gott: ['Lífið er yndislegt.', 'Sandur. Meiri sandur.', 'Er þetta sama aldan og áðan?', 'Bara nokkrar öldur í viðbót.'], thett: ['Tungan er föst við góminn.', 'Vatn … vatn …'], thunnt: ['Af hverju er mér svona flökurt?', 'Hausinn á mér …'], litid: ['Það hringsnýst allt.', 'Má ég setjast aðeins?'], mikid: ['Mér líður eins og blöðru.', 'Ég er alveg að springa.'],
  vin: ['Glúgg, glúgg, glúgg!'], bill: ['Einn poki? Sjálfsagt.'], supa: ['Meiri súpu, takk!'], hnetur: ['Bara ein hneta í viðbót.'], brekka: ['Púff … púff …'], stormur: ['Pfff! Sandur í nefinu.'], sigur: ['Ís! Þarna er ís!'], tap: ['Ég … legg mig aðeins.'],
}
const NIDURSTADA = { pontun: ['Dæla í smíðum', 'ald'], daela: ['Dælan er komin í gang', 'ald'], tomt: ['Gáttirnar eru slakar, ekkert ANP kemur', 'anp'], fullt: ['Ekki er pláss fyrir fleiri dælur', 'ald'] } as const

export interface Skjar { linsa: RefObject<HTMLDivElement | null>; atta: RefObject<SVGSVGElement | null>; leid: RefObject<HTMLDivElement | null>; skeyti: RefObject<HTMLDivElement | null>; svar: RefObject<HTMLSpanElement | null>; tal: RefObject<HTMLSpanElement | null>; thvag: RefObject<HTMLElement | null> }
/** Allt sem er skrifað beint í DOM í hverjum ramma: áttavitinn, leiðin, skeytin, hendurnar sem vísa og talbólan. */
export function Maelar({ L, S }: { L: Leikstada; S: Skjar }) {
  const { camera, size } = useThree(), v = useMemo(() => new THREE.Vector3(), []), q = useRef({ t: 0, x: 0, y: 0, slod: [] as string[], ns: 0, or: { adh: 0, ald: 0, anp: 0 } as Record<string, number>, um: 0, sk: 0, sv: 0, tal: '', fl: '', fr: -9, n: -1, inn: 0, rad: '' })
  useFrame((_, dt) => {
    const F = L.F, s = q.current, k = 1 - Math.exp(-dt * 9), lok = lokid(F), u: Utlit = utlit(size.width, size.height); s.t += dt
    const a = S.atta.current; if (a) {
      s.x += (klemma(F.magn, -1, 1) * 86 - s.x) * k; s.y += (-klemma(F.thett, -1, 1) * 84 - s.y) * k
      const e = (n: string) => a.querySelector<SVGElement>(`[data-h="${n}"]`)!
      e('hopur').setAttribute('transform', `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`)
      if (dt > 0 && s.t - s.ns > 0.12 && !lok) { s.ns = s.t; s.slod.push(`${s.x.toFixed(1)},${s.y.toFixed(1)}`); if (s.slod.length > 38) s.slod.shift(); e('slod').setAttribute('points', s.slod.join(' ')) }
      // Örvarnar eru jafn langar og hormónin toga fast. ADH togar niður, aldósterón til hægri og ANP til vinstri.
      const tog: Record<string, [number, number]> = { adh: [gong(F) / N_GONG, 180], ald: [daelur(F) / 3, 90], anp: [Math.min(1, F.anp), -90] }
      for (const n in tog) { const o = (s.or[n] += ((lok ? 0 : tog[n][0]) - s.or[n]) * k); e(n).setAttribute('transform', `rotate(${tog[n][1]}) translate(0 -9) scale(${(0.45 + 0.75 * o).toFixed(2)})`); e(n).style.opacity = `${Math.min(1, o * 6)}` }
      const at = atburdurNuna(F), A = at && !lok ? ATBURDIR[at] : null; s.um += ((A ? 1 : 0) - s.um) * k; if (A) e('um').setAttribute('transform', `rotate(${((Math.atan2(A.x, A.y) * 180) / Math.PI).toFixed(0)}) translate(0 -9) scale(${(1 + 0.12 * Math.sin(s.t * 9)).toFixed(2)})`); e('um').style.opacity = `${s.um}`
      const h = Math.max(Math.abs(F.magn), Math.abs(F.thett)); a.classList.toggle('haetta', h > 0.72 && !lok); const p = (s.t * 0.8) % 1; e('puls').setAttribute('r', `${11 + 17 * p}`); e('puls').style.opacity = `${h > GRAENT ? 1 - p : 0}`
    }
    const l = S.leid.current; if (l) { const f = `${(100 * hluti(F)).toFixed(2)}%`; l.querySelector<HTMLElement>('[data-h="her"]')!.style.left = f; l.querySelector<HTMLElement>('[data-h="buid"]')!.style.width = f; l.querySelectorAll<HTMLElement>('[data-hvad]').forEach((e, i) => { const r = F.rod[i], n = r.gert >= 1 ? 'buid' : r.gert > 0 ? 'nuna' : r.t - F.t < 5 ? 'naest' : ''; if (e.className !== n) e.className = n }) }
    // Skeytin: það sem gerist í kringum göngumanninn og svarið við því sem þú gerðir.
    for (const e of L.atvik) {
      if (e.t === 'byrjar' && e.hvad && S.skeyti.current) { const d = S.skeyti.current, A = ATBURDIR[e.hvad]; d.querySelectorAll<SVGElement>('[data-takn]').forEach((n) => { n.style.display = n.dataset.takn === e.hvad ? '' : 'none' }); const [n, x] = A.skeyti.split(': '); d.querySelector('b')!.textContent = n; d.querySelector('span')!.textContent = x; d.classList.add('synt'); s.sk = 3.8 }
      const m = NIDURSTADA[e.t as keyof typeof NIDURSTADA]; if (m && S.svar.current) { S.svar.current.textContent = m[0]; S.svar.current.className = `eydsvar synt ${m[1]}`; s.sv = 1.9 }
      if (e.t === 'inn' && L.H.hvad === 'veggur') s.inn++
    }
    if (s.sk > 0 && (s.sk -= dt) <= 0) S.skeyti.current?.classList.remove('synt'); if (s.sv > 0 && (s.sv -= dt) <= 0) S.svar.current?.classList.remove('synt')
    // Höndin vísar á það sem hægt er að gera, þar til þú hefur gert það nokkrum sinnum.
    const d = S.linsa.current; if (d) { const r = F.fasi === 'bid' ? 'upp' : lok ? null : rad(F, 0.3), kann = F.dagur > 1 || (r === 'upp' ? F.notad.gong > 5 : r === 'nidur' ? s.inn > 3 : r === 'kjarni' ? F.notad.daelur > 1 : F.notad.anp > 3), n = r ?? ''; if (d.dataset.rad !== n) d.dataset.rad = n; const h = r && !kann && !L.H.hvad ? '1' : ''; if (d.dataset.hond !== h) d.dataset.hond = h }
    const th = S.thvag.current; if (th) { const x = dokkt(F), t = x > 0.62 ? 'Dökkt þvag' : x > 0.3 ? 'Þvag' : 'Ljóst þvag'; if (th.textContent !== t) th.textContent = t }
    // Talbólan fylgir höfðinu.
    const at = atburdurNuna(F), fl = F.fasi === 'bid' ? 'bid' : lok ? F.fasi : at ?? (F.thett > 0.55 ? 'thett' : F.thett < -0.55 ? 'thunnt' : F.magn < -0.55 ? 'litid' : F.magn > 0.55 ? 'mikid' : 'gott')
    if ((fl !== s.fl && s.t - s.fr > 1) || s.t - s.fr > 7.5) if (fl !== s.fl || !lok) { s.n++; const x = TAL[fl]; s.tal = x[s.n % x.length]; s.fr = s.t; s.fl = fl }
    const e = S.tal.current; if (e) {
      const synt = s.t > 1.6 && (s.t - s.fr < 2.7 || lok); if (e.textContent !== s.tal) e.textContent = s.tal
      v.copy(L.hofud); v.y += 0.16; v.project(camera); const x = ((v.x + 1) / 2) * size.width, y = ((1 - v.y) / 2) * size.height, b = e.offsetWidth / 2
      e.style.opacity = synt && v.z < 1 ? '1' : '0'; e.style.transform = `translate(${klemma(x, b + (u.simi ? 8 : 380), size.width - b - 8)}px,${Math.max(lok ? 66 : u.ry + 62, y - 6)}px) translate(-50%,-100%)`
    }
  })
  return null
}
export const Skeytatakn = () => <svg viewBox="0 0 24 24" aria-hidden="true">{(Object.keys(ATBURDIR) as Hvad[]).map((h) => <g key={h} data-takn={h} style={{ display: 'none' }}><Takn h={h} x={12} y={12} s={24} /></g>)}</svg>

/** Umferðin öll: báðar tölurnar sem línur og hvenær hvert hormón var að verki undir þeim. */
export function Umferd({ F }: { F: Eydi }) {
  const B = 320, x0 = 74, T = Math.max(20, F.t), x = (t: number) => x0 + ((B - x0 - 8) * t) / T, y = (p: number) => 62 - 50 * klemma(p, -1, 1), s = F.saga, lina = (f: (q: (typeof s)[number]) => number) => s.map((q) => `${x(q.t).toFixed(1)},${y(f(q)).toFixed(1)}`).join(' ')
  const rond = (yy: number, h: number, f: (q: (typeof s)[number]) => number, l: string) => <path d={`M${x(s[0]?.t ?? 0)} ${yy}${s.map((q) => `L${x(q.t).toFixed(1)} ${(yy - h * klemma(f(q))).toFixed(1)}`).join('')}L${x(s[s.length - 1]?.t ?? 0)} ${yy}z`} fill={l} />
  return <figure className="eydrit"><svg viewBox={`0 0 ${B} 208`} role="img" aria-label="Þéttni og rúmmál blóðsins á leiðinni og hvenær hormónin voru að verki">
    <rect x={x0} y="12" width={B - x0 - 8} height="100" rx="6" fill="#e8343c" fillOpacity=".15" /><rect x={x0} y={y(GRAENT)} width={B - x0 - 8} height={y(-GRAENT) - y(GRAENT)} fill="#3fbf74" fillOpacity=".26" />
    <text x={x0 - 6} y="21" textAnchor="end">of hátt</text><text x={x0 - 6} y="66" textAnchor="end">í lagi</text><text x={x0 - 6} y="111" textAnchor="end">of lágt</text>
    <polyline points={lina((q) => q.m)} fill="none" stroke="#ff5a55" strokeWidth="2.800" strokeLinejoin="round" /><polyline points={lina((q) => q.th)} fill="none" stroke="#fff1d6" strokeWidth="2.800" strokeLinejoin="round" />
    {F.rod.filter((e) => e.gert > 0).map((e) => <Takn key={e.hvad} h={e.hvad} x={x(e.t)} y={126} s={17} />)}
    {([['ADH', '#4fb4ff', (q) => q.g / N_GONG], ['Aldósterón', '#ffb52e', (q) => q.d / 4], ['ANP', '#ff7fb0', (q) => q.a]] as [string, string, (q: (typeof s)[number]) => number][]).map(([n, l, f], i) => <g key={n}><path d={`M${x0} ${157 + i * 22}H${B - 8}`} stroke="#ffe1d7" strokeOpacity=".22" /><text x={x0 - 6} y={156 + i * 22} textAnchor="end">{n}</text>{s.length > 1 && rond(157 + i * 22, 16, f, l)}</g>)}
  </svg><figcaption><span className="th">Þéttni</span><span className="ru">Rúmmál</span></figcaption></figure>
}
