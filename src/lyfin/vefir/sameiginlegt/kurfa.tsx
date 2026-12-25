/** Kúrfa yfir tíma í skrefinu Dagurinn eða Vikurnar. Gildin f liggja á bilinu 0 til 1. */
export type Lina = { f: (t: number) => number; litur: string; nafn: string; strik?: boolean }
export function Kurfa({ v, max, linur, lysing, vinstri, haegri, mork = [] }: { v: number; max: number; linur: Lina[]; lysing: string; vinstri: string; haegri: string; mork?: [number, string][] }) {
  const X = (t: number) => 12 + (t / max) * 316, Y = (y: number) => 104 - y * 82, n = 160
  return <svg viewBox="0 0 340 126" className="ferilgraf" role="img" aria-label={lysing}>
    {linur.map((l, i) => <text key={l.nafn} x={i ? 328 : 12} y="12" textAnchor={i ? 'end' : 'start'} style={{ fill: l.litur }}>{l.nafn}</text>)}<path className="as" d="M12 104H328" />
    {mork.map(([t, s]) => <g key={t}><path d={`M${X(t)} 18V104`} stroke="#fff" strokeOpacity=".2" strokeDasharray="4 4" /><text x={X(t)} y="122" textAnchor="middle">{s}</text></g>)}
    {linur.map((l) => <path key={l.nafn} d={Array.from({ length: n + 1 }, (_, i) => `${i ? 'L' : 'M'}${X((i / n) * max).toFixed(1)},${Y(l.f((i / n) * max)).toFixed(1)}`).join('')} fill="none" stroke={l.litur} strokeWidth="3" strokeDasharray={l.strik ? '6 5' : undefined} />)}
    {linur.map((l) => <circle key={l.nafn} cx={X(v)} cy={Y(l.f(v))} r="6" fill={l.litur} stroke="#120a14" strokeWidth="2" />)}
    <text x="12" y="122">{vinstri}</text><text x="328" y="122" textAnchor="end">{haegri}</text>
  </svg>
}
