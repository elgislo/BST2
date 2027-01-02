import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import type * as THREE from 'three'

/** Hve mikið er af ögnum. Sjálfvirkt fækkar þeim í þrepum ef hreyfingin hikstar. Val notandans ræður alltaf. */
export type Agnaval = 'sjalf' | 'fullar' | 'faerri' | 'slokkt'
const HEITI: [Agnaval, string][] = [['sjalf', 'Sjálfvirkt'], ['fullar', 'Fullar'], ['faerri', 'Færri'], ['slokkt', 'Slökkt']], THREP = [1, 0.55, 0.25]
export const AG = { val: 'sjalf' as Agnaval, threp: 0, /** Rammar á sekúndu. */ rammar: 0 }
try { const v = localStorage.getItem('agnir') as Agnaval; if (HEITI.some(([k]) => k === v)) AG.val = v } catch { /* geymsla lokuð */ }
const hlust = new Set<() => void>(), segja = () => hlust.forEach((f) => f())
/** Hlutfall agna sem á að teikna, 0 til 1. */
export const agnamagn = () => (AG.val === 'slokkt' ? 0 : AG.val === 'faerri' ? 0.4 : AG.val === 'fullar' ? 1 : THREP[AG.threp])
export const useAgnir = () => useSyncExternalStore((f) => { hlust.add(f); return () => { hlust.delete(f) } }, () => `${AG.val}|${AG.threp}|${AG.rammar}`)
const KYRRT = matchMedia('(prefers-reduced-motion: reduce)')
/** Satt þegar síminn biður um minni hreyfingu. Sá sem velur „Fullar“ vill sjá hana samt. */
export const rolegt = () => KYRRT.matches && AG.val !== 'fullar'
export function veljaAgnir(val: Agnaval) { AG.val = val; AG.threp = 0; M.fyrir = 0; M.laest = false; try { localStorage.setItem('agnir', val) } catch { /* geymsla lokuð */ } segja() }

/** Flettingin. Hratt er satt þegar ýtt er aftur á áfram eða til baka áður en síðasta mynd náði að koma. Þá sleppa agnirnar úr þangað til staldrað er við. */
export const FLETT = { t: -1e9, hratt: false }
export function fletta() { const n = performance.now(); if (n - FLETT.t > 30) FLETT.hratt = n - FLETT.t < 1200; FLETT.t = n }
/** Gildir aðeins rétt á eftir smellinum, svo næsti kafli sem er opnaður fái sínar agnir. */
export const erHratt = () => FLETT.hratt && performance.now() - FLETT.t < 1500
addEventListener('click', (e) => { if (e.target instanceof Element && e.target.closest('.e-or, .n-rod button')) fletta() }, true)

/** Agnirnar fá að springa út áður en næsta líkan kemur. Þar sem líkanið er það sama fer aðeins bylgja yfir þær. */
export function useSprengja(): [boolean, (f: () => void, /** Takkinn sem flettir. Sé ýtt á hann aftur í miðri sprengingu er farið um eina síðu enn. */ takki?: string) => () => void] {
  const [springa, setSpringa] = useState(false), timi = useRef(0), bidur = useRef<{ f: () => void; takki?: string } | null>(null)
  useEffect(() => () => clearTimeout(timi.current), [])
  return [springa, (f, takki) => () => {
    clearTimeout(timi.current); const b = bidur.current; bidur.current = null
    // Sá sem flettir hratt bíður ekki. Síðan sem beið er opnuð strax og svo er ýtt aftur, því næsta síða er önnur þaðan.
    if (b && takki && b.takki === takki) { flushSync(() => { b.f(); setSpringa(false) }); setTimeout(() => document.querySelector<HTMLButtonElement>(takki)?.click(), 60); return }
    if (b || erHratt() || !agnamagn() || rolegt()) { f(); setSpringa(false); return }
    bidur.current = { f, takki }; setSpringa(true); timi.current = window.setTimeout(() => { bidur.current = null; f(); setSpringa(false) }, 430)
  }]
}

const M = { n: 0, t: 0, /** Rammar áður en fækkað var. */ fyrir: 0, laest: false, /** Fyrsta mælingin eftir nýja mynd er ekki marktæk. */ sleppa: true }
/** Kallað í hverjum ramma með rauntímanum sem leið. */
export function maelaRamma(dt: number) {
  if (dt > 0.25 || dt <= 0) { M.n = M.t = 0; return }
  M.n++; M.t += dt
  if (M.t < 1.2) return
  const r = Math.round(M.n / M.t); M.n = M.t = 0
  if (M.sleppa) { M.sleppa = false; return }
  const fyrr = AG.threp
  if (AG.val === 'sjalf') {
    // Hjálpi fækkunin ekki eru agnirnar ekki sökin, til dæmis í orkusparnaði þar sem síminn sýnir aldrei fleiri en 30 ramma. Þá koma þær aftur.
    if (M.fyrir && r < M.fyrir * 1.15 && r >= 20) { AG.threp--; M.laest = true; M.fyrir = 0 }
    else if (r < (M.laest ? 20 : 38) && AG.threp < THREP.length - 1) { M.fyrir = r; AG.threp++ } else M.fyrir = 0
  }
  if (fyrr !== AG.threp || r !== AG.rammar) { AG.rammar = r; segja() }
}
/** Mælingin byrjar upp á nýtt, til dæmis á meðan ný mynd er að hlaðast. */
export const nullaRamma = () => { M.n = 0; M.t = 0; M.sleppa = true }
/** Það sem á ekki að telja með þegar stærð líkansins er mæld. */
/** Hve mikið er hulið af nýju líkani, 0 til 1. Á meðan má stilla myndavélina án þess að það sjáist. */
export const HULA = { k: 0 }
export const HULUR = new Set<THREE.Object3D>()

/** Einn takki sem skiptir á milli stillinganna, við hliðina á hraðanum í tölvu. */
export function Agnatakki() {
  useAgnir(); const k = HEITI.findIndex(([v]) => v === AG.val)
  return <button type="button" title="Breyta fjölda agna" onClick={() => veljaAgnir(HEITI[(k + 1) % HEITI.length][0])}>Agnir: {HEITI[k][1].toLowerCase()}</button>
}

export function Agnastilling() {
  useAgnir()
  return <section className="n-agnir"><h3>Agnir</h3><div role="group" aria-label="Agnir">{HEITI.map(([k, n]) => <button key={k} type="button" aria-pressed={AG.val === k} onClick={() => veljaAgnir(k)}>{n}</button>)}</div>
    <p>{AG.val === 'sjalf' && AG.threp ? 'Hreyfingin hikstaði, svo ögnunum var fækkað. ' : ''}{rolegt() ? 'Síminn er stilltur á minni hreyfingu, svo agnirnar eru rólegar. Veldu Fullar til að sjá þær allar. ' : ''}{AG.rammar ? `${AG.rammar} rammar á sekúndu` : ''}</p></section>
}
