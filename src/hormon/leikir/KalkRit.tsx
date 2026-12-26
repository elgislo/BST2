import type { Stada } from './kalk-likan'
import { DAGUR } from './kalk-likan'

/** Kalkið í blóðinu alla leiðina, með mörkunum úr bókinni og því sem höndin gerði undir línunni. */
export function Rit({ S }: { S: Stada }) {
  const B = 330, Hh = 176, T = Math.max(20, S.t), x = (t: number) => 34 + ((B - 44) * t) / T, y = (c: number) => 112 - (100 * (Math.min(16, Math.max(4, c)) - 4)) / 12
  const lina = S.saga.map((s) => `${x(s.t).toFixed(1)},${y(s.C).toFixed(1)}`).join(' ')
  const nafn = { fasta: 'án matar', ostur: 'ostur', nidurgangur: 'niðurgangur' } as const
  return <figure className="kalkrit"><svg viewBox={`0 0 ${B} ${Hh}`} role="img" aria-label="Kalk í blóði yfir tímann, með því sem þú gerðir með höndunum undir línunni">
    <rect x="34" y={y(16)} width={B - 44} height={y(12) - y(16)} fill="#9a6bd8" opacity=".18" /><rect x="34" y={y(10.4)} width={B - 44} height={y(8.4) - y(10.4)} fill="#4fcf8a" opacity=".2" /><rect x="34" y={y(6.3)} width={B - 44} height={y(4) - y(6.3)} fill="#d63a4a" opacity=".2" />
    {[[6.3, '6'], [9.4, '9,4'], [12, '12'], [15, '15']].map(([c, t]) => <g key={String(c)}><path d={`M34 ${y(+c)}H${B - 10}`} stroke="#fff" strokeOpacity=".16" strokeDasharray="2 3" /><text x="29" y={y(+c) + 3} textAnchor="end">{t}</text></g>)}
    {S.vidb.filter((v) => v.t < S.t).map((v) => <g key={v.tegund}><rect x={x(v.t)} y="14" width={Math.max(2, x(Math.min(S.t, v.t + v.lengd)) - x(v.t))} height="98" fill="#fff" opacity=".07" /><text x={x(v.t) + 3} y="23" className="kalkrt">{nafn[v.tegund]}</text></g>)}
    <polyline points={lina} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
    <text x="34" y="127" className="kalkrt">Beinið</text><text x="34" y="143" className="kalkrt">Nýrað</text><text x="34" y="159" className="kalkrt">D-vítamín</text>
    {S.saga.map((s, i) => <g key={i}>{s.bein > 0.05 && <rect x={x(s.t)} y="120" width={Math.max(1, (B - 44) * 0.25 / T)} height="8" fill="#e8dcc0" opacity={0.3 + 0.7 * s.bein} />}{s.nyra > 0 && <rect x={x(s.t)} y="136" width={Math.max(1, (B - 44) * 0.25 / T)} height="8" fill="#6fd3c9" opacity=".85" />}</g>)}
    {S.orbT.map((t, i) => <g key={i}><circle cx={x(t)} cy="156" r="3.5" fill="#ffd24a" /><path d={`M${x(t)} 156H${x(Math.min(S.t, t + 2 * DAGUR))}`} stroke="#ffd24a" strokeOpacity=".5" strokeDasharray="2 2" /></g>)}
    <text x="34" y={Hh - 3} className="kalkrt">0</text><text x={B - 10} y={Hh - 3} textAnchor="end" className="kalkrt">dagur {Math.floor(S.t / DAGUR) + 1}</text>
  </svg><figcaption>Kalk í blóði (mg/dl). Gullpunktarnir eru D-vítamín sem lagði af stað og strikið er tíminn þar til það kom í þarmana.</figcaption></figure>
}
