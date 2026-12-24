import { Kafli } from '../components/Smatt'
import { REFS } from '../data/refs'

export function Heimildir() {
  const hopar = [['bok', 'Bækur'], ['grein', 'Greinar, staðfestar í Scite'], ['gogn', 'Líkön og gögn']] as const
  return (
    <Kafli id="heimildir" titill="Heimildir og leyfi" inngangur="Efnið er úr kennslubókum og endursagt með eigin orðum. Blaðsíðutal fylgir hverri tilvísun. Það sem ekki er í bókunum er úr greinum sem voru staðfestar í Scite. Engin þeirra var merkt afturkölluð þegar þær voru athugaðar.">
      {hopar.map(([t, h]) => (
        <div key={t} className="heimildir">
          <h3>{h}</h3>
          <ul>{REFS.map((r, i) => r.tegund === t && <li key={r.id} id={`heimild-${r.id}`}><b>{i + 1}</b><span>{r.texti} {r.url && <a href={r.url} target="_blank" rel="noreferrer">{r.url.replace('https://', '')}</a>}</span></li>)}</ul>
        </div>
      ))}
      <p>© 2026 höfundur BST2. Síðuna má nota, breyta og deila ókeypis ef höfundar er getið, en bannað er að selja hana. Kóðinn er undir <a href="https://polyformproject.org/licenses/noncommercial/1.0.0" target="_blank" rel="noreferrer">PolyForm Noncommercial 1.0.0</a> og texti og eigin líkön undir <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.is" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a>. BodyParts3D-líkönin eru undir <a href="https://creativecommons.org/licenses/by/4.0/deed.is" target="_blank" rel="noreferrer">CC BY 4.0</a>.</p>
      <p>Síðan er fræðsluefni og kemur ekki í stað ráðgjafar hjá lækni eða lyfjafræðingi. <a href="./leyfi.txt" target="_blank" rel="noreferrer">Leyfi kóðasafnanna</a>, <a href="./personuvernd.html">persónuverndarstefna</a> og <a href="./skilmalar.html">notkunarskilmálar</a>.</p>
    </Kafli>
  )
}
