import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { forsaekja } from '../heim/forsott'
import { Uppsetning } from '../heim/Uppsetning'
import { hlustaGoogle, naGoogle } from '../glosur/google'
import { SIDUR } from './sidur'
import { einfalt, flokkurKafla, YFIRLIT, type FlokkurId } from './skipan'
import { ALLIR_KAFLAR, type Kaflaheiti } from '../heim/kaflar'
import { useNytt } from '../svid/Simi'
import { SVART, THEMU, useThema, veljaThema } from './themu'

function Gluggi({ heiti, flokkur, loka, children }: { heiti: string; flokkur: string; loka: () => void; children: ReactNode }) {
  const d = useRef<HTMLDialogElement>(null)
  useEffect(() => { const e = d.current!; if (!e.open) e.showModal(); e.querySelector('input')?.focus(); return () => e.close() }, [])
  return (
    <dialog ref={d} className={`f-gluggi ${flokkur}`} aria-label={heiti} onCancel={(e) => { e.preventDefault(); loka() }} onClick={(e) => { if (e.target === d.current) loka() }}>
      <div className="f-innihald"><header><h2>{heiti}</h2><button type="button" className="f-loka" aria-label="Loka" onClick={loka}>×</button></header>{children}</div>
    </dialog>
  )
}

/** Skúffan með öllum köflum, heimildum og uppsetningu. */
export function AllirKaflar({ loka, opna }: { loka: () => void; opna: (s: string) => void }) {
  return (
    <Gluggi heiti="Allir kaflar" flokkur="f-allir" loka={loka}>
      {YFIRLIT.map((h) => <section key={h.nafn}><h3>{h.nafn}</h3><ul>{h.k.map((k) => <li key={k.slod}><button type="button" onPointerEnter={() => forsaekja(k.slod)} onClick={() => opna(k.slod)}><b>{k.nafn}</b><span>{k.x}</span></button></li>)}</ul></section>)}
      <section><h3>Um síðuna</h3><ul><li><button type="button" onClick={() => opna('heimildir')}><b>Heimildir og leyfi</b><span>Bækur, greinar og líkön sem efnið byggir á</span></button></li></ul><Uppsetning /></section>
    </Gluggi>
  )
}

/** Síður inni í kafla koma aðeins í leitina þegar eitthvað er skrifað. */
const UNDIR = SIDUR.map((s): { k: Kaflaheiti; h: string; f?: FlokkurId } => ({ k: { ...s, hluti: [] }, h: ALLIR_KAFLAR.find((k) => k.slod === s.slod.split('/')[0])?.nafn ?? '', f: flokkurKafla(s.slod.split('/')[0]) }))
/** Beygingar: „nýrnahettuna“ á að finna „nýrnahettan“. */
const likt = (a: string, q: string) => { let i = 0; while (i < q.length && a[i] === q[i]) i++; return i >= 5 && i >= q.length - 4 }

export function Leit({ loka, opna, flokkur }: { loka: () => void; opna: (s: string) => void; flokkur?: FlokkurId }) {
  const [x, setX] = useState(''), [i, setI] = useState(0), listi = useRef<HTMLUListElement>(null), q = einfalt(x.trim())
  // Heiti kafla vegur þyngst, svo lýsingin og loks leitarorðin. Flokkurinn sem er opinn kemur á undan.
  const svor = useMemo(() => {
    const sed = new Set<string>(), allt = [...YFIRLIT].sort((a, b) => Number(!!flokkur && b.flokkur === flokkur) - Number(!!flokkur && a.flokkur === flokkur)).flatMap((h) => h.k.map((k) => ({ k, h: h.nafn }))).filter(({ k }) => !sed.has(k.slod) && !!sed.add(k.slod))
    if (!q) return allt
    const stig = ({ k, h }: { k: Kaflaheiti; h: string }) => { const n = einfalt(k.nafn), o = einfalt(k.leit ?? '').split(' '); return n.startsWith(q) ? 5 : k.slod.includes('/') && o.includes(q) ? 4.5 : likt(n, q) ? 4 : n.includes(q) ? 3 : o.some((w) => likt(w, q)) ? 1.5 : einfalt(k.x).includes(q) ? 2 : einfalt(`${h} ${k.leit ?? ''}`).includes(q) ? 1 : 0 }
    return [...allt, ...UNDIR].map((a) => ({ ...a, s: stig(a) })).filter((a) => a.s).sort((a, b) => b.s - a.s)
  }, [q, flokkur])
  useEffect(() => { listi.current?.children[i]?.scrollIntoView({ block: 'nearest' }) }, [i])
  return (
    <Gluggi heiti="Leit" flokkur="f-leit" loka={loka}>
      <input type="search" value={x} placeholder="Kafli, líffæri eða efni" aria-label="Leita að kafla eða efni" role="combobox" aria-expanded="true" aria-controls="f-svor" aria-activedescendant={svor[i] ? `f-svar-${svor[i].k.slod}` : undefined}
        onChange={(e) => { setX(e.target.value); setI(0) }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') { e.preventDefault(); loka() }
          else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setI((n) => Math.max(0, Math.min(svor.length - 1, n + (e.key === 'ArrowDown' ? 1 : -1)))) }
          else if (e.key === 'Enter' && svor[i]) { e.preventDefault(); opna(svor[i].k.slod) }
        }} />
      <ul id="f-svor" role="listbox" aria-label="Kaflar" ref={listi}>{svor.map(({ k, h }, j) => <li key={k.slod} id={`f-svar-${k.slod}`} role="option" aria-selected={i === j} onPointerMove={() => { if (i !== j) setI(j); forsaekja(k.slod.split('/')[0]) }} onClick={() => opna(k.slod)}><b>{k.nafn}</b><small>{h}</small><span>{k.x}</span></li>)}</ul>
      {!svor.length && <p role="status">Enginn kafli fannst. Prófaðu styttra leitarorð.</p>}
    </Gluggi>
  )
}

export function Litaval() {
  const [opid, setOpid] = useState(false), thema = useThema(), simi = useNytt(), go = useSyncExternalStore(hlustaGoogle, naGoogle), e = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!opid) return
    const f = (x: PointerEvent) => { if (!e.current?.contains(x.target as Node)) setOpid(false) }
    addEventListener('pointerdown', f)
    return () => removeEventListener('pointerdown', f)
  }, [opid])
  return (
    <div className="f-litir" ref={e} onKeyDown={(x) => { if (x.key === 'Escape' && opid) { x.nativeEvent.stopImmediatePropagation(); x.stopPropagation(); setOpid(false); e.current?.querySelector('button')?.focus() } }}>
      <button type="button" className="f-takki" aria-expanded={opid} aria-label="Litir" onClick={() => setOpid(!opid)}><i style={{ background: `linear-gradient(135deg, ${thema.v.aks} 50%, ${thema.v.flot2} 50%)` }} /><span>Litir</span></button>
      {opid && <div className="f-litaspjald">
        {[false, true].map((l) => <fieldset key={String(l)}><legend>{l ? 'Ljóst' : 'Dökkt'}</legend>{(simi ? [SVART, ...THEMU] : THEMU).filter((t) => t.ljost === l).map((t) => (
          <label key={t.id} style={{ background: t.v.bg, color: t.v.blek, borderColor: t.v.lina }}><input type="radio" name="f-thema" checked={thema.id === t.id} onChange={() => veljaThema(t.id)} /><i style={{ background: t.v.aks }} />{t.nafn}</label>
        ))}</fieldset>)}
        <p>{go.stada === 'tengt' || go.stada === 'tengist' ? 'Valið fylgir þér milli tækja með Google Drive.' : go.stada === 'utrunnid' ? 'Tengdu Google aftur í glósuboxinu svo valið fylgi þér milli tækja.' : 'Valið geymist í þessum vafra.'}</p>
      </div>}
    </div>
  )
}
