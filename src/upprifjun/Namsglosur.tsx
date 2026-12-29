import { useEffect, useState, useSyncExternalStore } from 'react'
import { H } from '../components/Smatt'
import { klyfa, nr, REFS } from '../data/refs'
import { hlusta, naGogn, skrifa } from '../glosur/geymsla'
import { bitar } from '../glosur/snid'
import { NAMSGLOSUR, type Glosublad, type Punktur } from './glosublod'
import { nafnKafla, PKAFLAR } from './pottur'
import './glosublod.css'
import { Mal } from '../components/Mal'

const fyrirsogn = (k: string) => `# Námsglósur: ${nafnKafla(k)}`
const heimild = ({ b, r = [] }: Punktur) => [b && klyfa(b).map((k) => `${k.nafn}, bls. ${k.bls}`).join('; '), ...r.map((id) => REFS[nr(id) - 1].url?.replace('https://doi.org/', 'doi '))].filter(Boolean).join(', ')
const lina = (p: Punktur) => `${p.x} (${heimild(p)})`
/** Sama snið og glósuritillinn notar. */
const iGlosu = (g: Glosublad) => [fyrirsogn(g.k), `**${g.kj}**`, ...g.p.map((p) => `- ${lina(p)}`), '## Ekki rugla saman', lina(g.ru)].join('\n')

function Texti({ p, fela, nr: n, opin, opna }: { p: Punktur; fela: boolean; nr: number; opin: Set<string>; opna: (l: string) => void }) {
  return <>{bitar(p.x).map((b, i) => {
    const l = `${n}.${i}`
    if (!b.b) return b.x
    if (fela && !opin.has(l)) return <button key={i} type="button" className="hulid" aria-label="Falið orð, sýna" onClick={() => opna(l)}><span aria-hidden="true">{b.x}</span></button>
    return <b key={i}>{b.x}</b>
  })} <H b={p.b} r={p.r} /></>
}

export function Namsglosur({ k, onK, onProf }: { k: string | null; onK: (k: string | null) => void; onProf: (k: string) => void }) {
  const [fela, setFela] = useState(false), [opin, setOpin] = useState<Set<string>>(new Set()), gogn = useSyncExternalStore(hlusta, naGogn)
  useEffect(() => setOpin(new Set()), [k, fela])
  const i = NAMSGLOSUR.findIndex((g) => g.k === k), g = NAMSGLOSUR[i]
  if (!g) return <><h2>Námsglósur</h2><Mal>Það helsta úr hverjum kafla á einu blaði. Þú getur falið lykilorðin og rifjað þau upp.</Mal>
    {[false, true].map((stod) => <div key={+stod}><h3 className="glosuhopur">{stod ? 'Stoðkerfi' : 'Líffæri'}</h3><div className="kaflaval glosuval">{NAMSGLOSUR.filter((x) => x.k.startsWith('stod-') === stod).map((x) => <button key={x.k} type="button" onClick={() => onK(x.k)}>{nafnKafla(x.k)}</button>)}</div></div>)}</>
  const ord = [...g.p, g.ru].flatMap((p, n) => bitar(p.x).flatMap((b, j) => (b.b ? [`${n}.${j}`] : []))), eftir = ord.filter((l) => !opin.has(l)).length
  const mitt = gogn.sidur[g.k]?.x ?? '', komid = mitt.includes(fyrirsogn(g.k)), opna = (l: string) => setOpin((o) => new Set(o).add(l))
  const t = { fela, opin, opna }
  return <><p className="undirtitill">Námsglósur</p><h2>{nafnKafla(g.k)}</h2><p className="kjarni">{g.kj}</p>
    <div className="takkar"><button type="button" aria-pressed={fela} onClick={() => setFela(!fela)}>Fela lykilorð</button>{fela && eftir > 0 && <button type="button" onClick={() => setOpin(new Set(ord))}>Sýna öll {eftir}</button>}</div>
    <ul className="namspunktar">{g.p.map((p, n) => <li key={p.x}><Texti p={p} nr={n} {...t} /></li>)}</ul>
    <div className="ruglast"><h3>Ekki rugla saman</h3><p><Texti p={g.ru} nr={g.p.length} {...t} /></p></div>
    <div className="takkar">{PKAFLAR.includes(g.k) ? <button type="button" className="adal" onClick={() => onProf(g.k)}>Prófa kaflann</button> : <button type="button" className="adal" onClick={() => { location.hash = `/${g.k}` }}>Opna kaflann</button>}<button type="button" disabled={komid} onClick={() => skrifa(g.k, mitt.trim() ? `${mitt.trimEnd()}\n\n${iGlosu(g)}` : iGlosu(g))}>{komid ? 'Komið í glósurnar þínar' : 'Setja í glósurnar mínar'}</button></div>
    <div className="takkar"><button type="button" onClick={() => onK(null)}>Allir kaflar</button>{i < NAMSGLOSUR.length - 1 && <button type="button" onClick={() => onK(NAMSGLOSUR[i + 1].k)}>Næst: {nafnKafla(NAMSGLOSUR[i + 1].k)}</button>}</div></>
}
