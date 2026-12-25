import { useEffect, useState } from 'react'
/** Teiknar spjaldið aftur á ms fresti svo textinn fylgi senunni. 0 slekkur. */
export function useTif(ms: number) { const [, f] = useState(0); useEffect(() => { if (!ms) return; const id = setInterval(() => f((n) => n + 1), ms); return () => clearInterval(id) }, [ms]) }
