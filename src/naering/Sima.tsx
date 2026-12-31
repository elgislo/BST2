import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { LAUST } from '../svid/Simi'

/** Opið spjald í síma, í stað línunnar sem þarf að draga upp. Það segir myndavélinni hve hátt það er svo líkaminn sjáist allur fyrir ofan. */
export function Simaspjald({ children }: { children: ReactNode }) {
  const el = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const e = el.current!, b = e.closest('.leiksvid')?.querySelector<HTMLElement>('.botn'), f = () => { LAUST.blad = e.offsetHeight; if (b) LAUST.nedst = b.offsetHeight }, o = new ResizeObserver(f)
    f(); o.observe(e); if (b) o.observe(b)
    return () => { o.disconnect(); LAUST.blad = 72 }
  }, [])
  return <section ref={el} className="blad s-blad" aria-live="polite">{children}</section>
}
