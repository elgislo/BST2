import { useEffect, useRef } from 'react'
import type { Heimur } from './tharma-heimur'
import { netHradi } from './tharma-likan'

/** Mælarnir efst í leiknum: hve margir bitar eru komnir í gegn, þenslan og leiðbeiningin sem hverfur þegar bitinn hefur hreyfst. */
export function Maelar({ G }: { G: Heimur }) {
  const el = useRef<HTMLDivElement>(null), p = useRef<HTMLSpanElement>(null), b = useRef<HTMLElement>(null), t = useRef<HTMLSpanElement>(null), o = useRef<HTMLParagraphElement>(null), h = useRef<HTMLParagraphElement>(null), hv = useRef<HTMLSpanElement>(null), hb = useRef<HTMLElement>(null)
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f); const s = G.s, e = el.current; if (!e) return
      const leikur = G.fasi === 'leikur' || (G.fasi === 'lok' && s.leikur), tengja = G.fasi === 'tengja'
      e.dataset.fasi = leikur ? 'leikur' : tengja ? 'tengja' : ''
      if (leikur) {
        if (p.current) p.current.textContent = `${s.komid} af ${s.fjoldi} komnir í gegn`
        if (b.current) b.current.style.setProperty('--t', s.thensla.toFixed(3)); if (b.current) b.current.dataset.haett = s.thensla > 0.6 ? '1' : ''
        if (t.current) t.current.textContent = s.thensla > 0.6 ? 'Þenslan er of mikil' : 'Þensla veggjarins'
        if (o.current) o.current.dataset.fela = s.hreyft >= 1 || G.fasi === 'lok' ? '1' : ''
      }
      if (tengja) {
        const r = netHradi(s), stopp = s.drift === 2 || s.net <= 0
        if (hv.current) hv.current.textContent = s.net <= 0 ? 'Næstum enginn' : s.drift === 2 ? 'Stöðvað' : r > 1.2 ? 'Mikill' : r > 0.85 ? 'Venjulegur' : r > 0.4 ? 'Hægur' : 'Mjög hægur'
        if (hb.current) { hb.current.style.setProperty('--t', Math.min(1, s.net <= 0 ? 0.02 : r / 1.8).toFixed(3)); hb.current.dataset.stopp = stopp ? '1' : '' }
      }
      if (h.current) h.current.dataset.sja = G.ha >= 0 && G.ha < 2.4 ? '1' : ''
    }
    f(); return () => cancelAnimationFrame(id)
  }, [G])
  return <div ref={el} className="th-maelar" aria-hidden="true">
    <div className="th-leikur"><span ref={p} className="th-fjoldi" /><div className="th-thensla"><span ref={t} /><i ref={b} /></div></div>
    <div className="th-hradi"><span>Hraði þarmanna: <b ref={hv} /></span><i ref={hb} /></div>
    <p ref={o} className="th-ord"><b>Dragðu eftir þarminum fyrir aftan bitann</b> til að ýta honum áfram.<span className="th-sek"> Kreist fyrir framan ýtir honum til baka.</span><span className="th-lyk"> Örvar færa bendilinn og bilslá kreistir.</span></p>
    <p ref={h} className="th-ha">Ha?</p>
  </div>
}
