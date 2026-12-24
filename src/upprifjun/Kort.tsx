import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { finna, HORMON, KIRTLAR, MARK, type Mark } from '../hormon/gogn'

export const THEMU: { id: string; n: string; h: string[] }[] = [
  { id: 'undir', n: 'Undirstúka', h: ['trh', 'crh', 'gnrh', 'ghrh', 'ghih', 'prh', 'pih'] },
  { id: 'dingull', n: 'Heiladingull', h: ['gh', 'tsh', 'acth', 'fsh', 'lh', 'prl', 'msh', 'adh', 'oxytosin'] },
  { id: 'efni', n: 'Efnaskipti og álag', h: ['t3', 'insulin', 'glukagon', 'kortisol', 'adrenalin', 'gh', 'melatonin'] },
  { id: 'vokvi', n: 'Vökvi og þrýstingur', h: ['adh', 'aldosteron', 'anp', 'adrenalin'] },
  { id: 'kalk', n: 'Kalk og blóð', h: ['kalsitonin', 'pth', 'kalsitriol', 'epo', 'tymosin'] },
  { id: 'melting', n: 'Melting', h: ['gastrin', 'sekretin', 'cck'] },
  { id: 'aexlun', n: 'Æxlun', h: ['fsh', 'lh', 'prl', 'oxytosin', 'estrogen', 'progesteron', 'relaxin', 'inhibin', 'testosteron', 'androgen'] },
]
/** Valið er kirtill (k), hormón (h) eða marklíffæri (m). */
export type Val = { t: 'k' | 'h' | 'm'; id: string } | null
const litur = (h: string) => finna(h).k.litur

/** Þrír dálkar með lifandi þráðum: kirtill, hormón og marklíffæri. */
export function Kort({ thema, val, onVal }: { thema: string; val: Val; onVal: (v: Val) => void }) {
  const T = THEMU.find((x) => x.id === thema)!, H = T.h.map(finna), K = KIRTLAR.filter((k) => H.some((x) => x.k.id === k.id)), M = useMemo(() => { const v: Mark[] = []; for (const x of H) for (const m of x.h.mark) if (!v.includes(m)) v.push(m); return v }, [thema])
  const rot = useRef<HTMLDivElement>(null), [L, setL] = useState<{ d: string; h: string; m?: string; c: string }[]>([])
  useLayoutEffect(() => {
    const maela = () => {
      const r = rot.current; if (!r) return; const R = r.getBoundingClientRect(), b = (id: string) => r.querySelector(`[data-id="${id}"]`)!.getBoundingClientRect(), u: typeof L = []
      const lina = (a: DOMRect, c: DOMRect) => { const x1 = a.right - R.left, y1 = a.top + a.height / 2 - R.top, x2 = c.left - R.left, y2 = c.top + c.height / 2 - R.top, q = (x2 - x1) * 0.5; return `M${x1},${y1}C${x1 + q},${y1} ${x2 - q},${y2} ${x2},${y2}` }
      for (const x of H) { u.push({ d: lina(b('k' + x.k.id), b('h' + x.h.id)), h: x.h.id, c: x.k.litur }); for (const m of x.h.mark) u.push({ d: lina(b('h' + x.h.id), b('m' + m)), h: x.h.id, m, c: x.k.litur }) }
      setL(u)
    }
    maela(); const o = new ResizeObserver(maela); if (rot.current) o.observe(rot.current); void document.fonts?.ready.then(maela); return () => o.disconnect()
  }, [thema])
  const tengt = (h: string, m?: string) => !val || (val.t === 'h' ? val.id === h : val.t === 'k' ? finna(h).k.id === val.id : m ? m === val.id : finna(h).h.mark.includes(val.id as Mark))
  const lif = (t: 'k' | 'h' | 'm', id: string) => { if (!val) return true; if (t === 'h') return tengt(id); return H.some((x) => (t === 'k' ? x.k.id === id : x.h.mark.includes(id as Mark)) && tengt(x.h.id, t === 'm' ? id : undefined)) }
  const Hn = (t: 'k' | 'h' | 'm', id: string, n: string, c?: string) => <button key={id} type="button" data-id={t + id} className={lif(t, id) ? '' : 'dauft'} aria-pressed={val?.t === t && val.id === id} style={c ? { borderColor: c } : undefined} onClick={() => onVal(val?.t === t && val.id === id ? null : { t, id })}>{n}</button>
  return (
    <div className="hormonakort" ref={rot}>
      <svg aria-hidden="true">{L.map((l, i) => { const v = tengt(l.h, l.m); return <g key={i} opacity={v ? 1 : 0.08}><path d={l.d} stroke={l.c} strokeWidth="2" opacity="0.4" /><path d={l.d} stroke={l.c} strokeWidth="3.4" strokeDasharray="1 15" strokeLinecap="round" className="flaedir" /></g> })}</svg>
      <div><h3>Kirtill</h3>{K.map((k) => Hn('k', k.id, k.n, k.litur))}</div>
      <div><h3>Hormón</h3>{H.map((x) => Hn('h', x.h.id, x.h.n === 'Adrenalín og noradrenalín' ? 'Adrenalín' : x.h.n, litur(x.h.id)))}</div>
      <div><h3>Marklíffæri</h3>{M.map((m) => Hn('m', m, MARK[m].n))}</div>
    </div>
  )
}
export const OLL = HORMON
