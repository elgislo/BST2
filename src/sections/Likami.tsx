import { useState } from 'react'
import Sena, { type Still } from '../components/Sena'
import { H, Kafli, Val } from '../components/Smatt'
import { BRISHLUTAR, LIFFAERI, type Kerfi } from '../data/organs'

const LITIR: Record<string, string> = { undirstuka: '#f0b84d', heiladingull: '#ef7f9c', heilakongull: '#b9a2ff', skjaldkirtill: '#ff9f7a', kalkkirtlar: '#ffe08a', hostarkirtill: '#8fd0c3', nyrnahettur: '#ffc14d', bris: '#f29ab3', nyru: '#c9736b', eistu: '#d8b4e8', milta: '#b0648a', beinmergur: '#e7d9bd', laerleggir: '#e7d9bd' }

export function Hetja() {
  const [kerfi, setKerfi] = useState<Kerfi>('hormon')
  const [valid, setValid] = useState<string | null>(null)
  const synileg = LIFFAERI.filter((l) => l.kerfi.includes(kerfi))
  const l = LIFFAERI.find((x) => x.id === valid)
  const velja = (mesh: string) => setValid(LIFFAERI.find((x) => x.mesh.includes(mesh))?.id ?? null)
  const still = (n: string): Still => {
    if (n === 'hud') return { litur: '#b7a8ec', draugur: true }
    const e = synileg.find((x) => x.mesh.includes(n))
    if (!e) return { litur: '#fff', synilegt: false }
    return { litur: LITIR[n] ?? '#fff', smellt: true, ljomi: valid === e.id, gegn: valid && valid !== e.id ? 0.3 : 1, merki: valid === e.id && e.mesh[0] === n ? e.nafn : undefined }
  }
  return (
    <section id="likami" className="hetja">
      <div className="hetjutexti">
        <h1>Innkirtlar og eitlar</h1>
        <p>Veldu líffæri í líkamanum eða á listanum.</p>
        <Val merki="Kerfi" gildi={kerfi} kostir={[['hormon', 'Innkirtlar'], ['varnir', 'Ónæmiskerfi']]} onVelja={(k) => { setKerfi(k); setValid(null) }} />
        <ul className="listi">
          {synileg.map((x) => (
            <li key={x.id}>
              <button type="button" aria-pressed={x.id === valid} onClick={() => setValid(x.id === valid ? null : x.id)}>
                <i style={{ background: LITIR[x.id] }} />{x.nafn}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Sena url="./models/likami.glb" teiknad still={still} onVelja={velja} mid={l?.fokus ?? [0, -0.6, 0]} fjar={l?.fjar ?? 27} lysing="Þrívíður líkami með innkirtlum og eitillíffærum">
        {l && <button type="button" className="heim" onClick={() => setValid(null)}>Sýna allan líkamann</button>}
      </Sena>
      <div className="spjald" aria-live="polite">
        {l ? (
          <>
            <h2>{l.nafn}</h2>
            <p className="latina">{l.latina}</p>
            <p>{l.stadur}</p>
            {kerfi === 'hormon' && l.hormon && <dl>{l.hormon.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
            {kerfi === 'varnir' && l.varnir && <p>{l.varnir}</p>}
            {l.aths && <p className="aths">{l.aths}</p>}
            <H b={l.bls} />
          </>
        ) : (
          <>
            <h2>{kerfi === 'hormon' ? 'Innkirtlar' : 'Eitillíffæri'}</h2>
            {kerfi === 'hormon' ? (
              <p>Afurðir innkirtla fara í millifrumuvökva og þaðan í blóð. Útkirtlar seyta hins vegar í ganga sem opnast á yfirborði eða í holrými. Brisið gerir hvort tveggja. <H b="77, 317" /></p>
            ) : (
              <p>B- og T-frumur þroskast í frumlægum eitillíffærum (rauðum beinmerg og hóstarkirtli) en virkjast í síðlægum, svo sem eitlum, milta og eitilbúum. <H b="414" /></p>
            )}
            <p className="aths">Dragðu til að snúa líkamanum. Vinstri hlið hans er hægra megin á skjánum þegar horft er framan á hann.</p>
          </>
        )}
      </div>
    </section>
  )
}

const FLOKKAR = [...new Set(BRISHLUTAR.map((h) => h.flokkur))]
type Sjonarhorn = 'allt' | 'gangar' | 'slagaedar' | 'blaaedar'

export function BrisLiffaeri() {
  const [syn, setSyn] = useState(() => new Set(BRISHLUTAR.filter((h) => h.synilegt).map((h) => h.id)))
  const [gegnsaett, setGegnsaett] = useState(false)
  const [valid, setValid] = useState('bris')
  const [sjonarhorn, setSjonarhorn] = useState<Sjonarhorn>('allt')
  const v = BRISHLUTAR.find((h) => h.id === valid)!
  const still = (n: string): Still => {
    const h = BRISHLUTAR.find((x) => x.id === n)
    if (!h) return { litur: '#fff', synilegt: false }
    return { litur: h.litur, synilegt: syn.has(n), smellt: !h.ghost, draugur: h.ghost, ljomi: n === valid, gegn: n === 'bris' && gegnsaett ? 0.35 : 1, merki: n === valid ? h.nafn : undefined }
  }
  const velja = (s: Sjonarhorn) => {
    setSjonarhorn(s)
    const f = (flokkur: string) => BRISHLUTAR.filter((h) => h.flokkur === flokkur).map((h) => h.id)
    if (s === 'allt') { setSyn(new Set(BRISHLUTAR.filter((h) => h.synilegt).map((h) => h.id))); setGegnsaett(false); setValid('bris') }
    if (s === 'gangar') { setSyn(new Set([...f('Bris og gangar'), 'skeifugorn', 'gallbladra'])); setGegnsaett(true); setValid('brisras') }
    if (s === 'slagaedar') { setSyn(new Set(['bris', 'milta', 'skeifugorn', ...f('Slagæðar')])); setGegnsaett(true); setValid('miltisslagaed') }
    if (s === 'blaaedar') { setSyn(new Set(['bris', 'milta', 'skeifugorn', ...f('Bláæðar')])); setGegnsaett(true); setValid('portaed') }
  }
  const skipta = (id: string) => setSyn((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else { n.add(id); setValid(id) } return n })
  return (
    <Kafli id="bris" titill="Brisið og nágrannar þess" inngangur={<>Brisið liggur aftan skinu og aftan við magann. Það hefur höfuð í boga skeifugarnar, háls framan við upphaf portæðar, bol og hala sem nær að miltishliði. <H b="467" r={['ojo', 'walk']} /></>}>
      <Val merki="Sjónarhorn" gildi={sjonarhorn} kostir={[['allt', 'Yfirlit'], ['gangar', 'Gangar'], ['slagaedar', 'Slagæðar'], ['blaaedar', 'Bláæðar']]} onVelja={velja} />
      <div className="svid">
        <Sena url="./models/bris.glb" still={still} onVelja={setValid} mid={[0.05, 0.1, 0]} fjar={4.3} lysing="Þrívítt líkan af brisi, æðum og nágrannalíffærum" />
        <div className="hlid">
          <div className="lysing" aria-live="polite">
            <h3>{v.nafn}</h3>
            <p className="latina">{v.latina}</p>
            <p>{v.texti} <H b={v.bls} r={v.refs} /></p>
          </div>
          <div className="log">
            {FLOKKAR.map((f) => (
              <fieldset key={f}>
                <legend>{f}</legend>
                {BRISHLUTAR.filter((h) => h.flokkur === f).map((h) => (
                  <label key={h.id}><input id={`syn-${h.id}`} type="checkbox" checked={syn.has(h.id)} onChange={() => skipta(h.id)} /><i style={{ background: h.litur }} />{h.nafn}</label>
                ))}
              </fieldset>
            ))}
            <label className="gler"><input id="gegnsaett" type="checkbox" checked={gegnsaett} onChange={(e) => setGegnsaett(e.target.checked)} />Gegnsætt bris</label>
          </div>
        </div>
      </div>
      <div className="dalkar">
        <div>
          <h3>Krókshyrnan og æðarnar</h3>
          <p>Krókshyrnan (processus uncinatus) er almennt talin hluti af höfðinu. Bolurinn liggur þvert yfir efri hengisæðar, kviðarósæð og neðri holæð. <H r={['walk']} /></p>
        </div>
        <div>
          <h3>Fósturfræði</h3>
          <p>Brisið verður til úr tveimur brumum sem renna saman í 7. viku. Kviðlæga brumið myndar krókshyrnu og hluta höfuðs en það baklæga myndar afganginn af höfðinu, háls, bol og hala. <H r={['ojo']} /></p>
        </div>
        <div>
          <h3>Meðfædd frávik</h3>
          <p>Í klofnu brisi (pancreas divisum) renna gangar brumanna ekki saman eins og venjulega. Það fannst hjá 4,5% í samantekt á 8.260 einstaklingum. Í hringbrisi umlykur brisvefur skeifugörnina, hjá um einu af hverjum 12.000 til 15.000 lifandi fæddum börnum. <H r={['ojo', 'takase']} /></p>
        </div>
      </div>
    </Kafli>
  )
}
