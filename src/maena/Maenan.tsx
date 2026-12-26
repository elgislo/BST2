import { Suspense, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokkva } from '../svid/leid'
import { gogn } from './gogn'
import { deildY, ENDI, gangz, SVLIT, SVNAFN, TAUGAR, utX, utY } from './likan'
import { Hryggur, Maena } from './Likon'

const SYNIR = [['heild', 'Öll mænan'], ['taug', 'Ein taug'], ['tagl', 'Neðri endinn']] as const
type Syn = (typeof SYNIR)[number][0]
/** Setning um hvar taugin fer út úr hryggnum. */
const leid = (i: number): ReactNode => i === 0 ? <>Hún fer út á milli höfuðkúpunnar og efsta hálsliðarins. <H b="Gr 109" /></> : i < 7 ? <>Hún fer út fyrir ofan liðinn sem hún heitir eftir. <H b="Gr 109" /></> : i === 7 ? <>Hálsliðirnir eru aðeins sjö en hálstaugarnar átta. C8 fer því út undir neðsta hálsliðnum. <H b="Gr 109" /></> : i < 25 ? <>Hún fer út fyrir neðan liðinn sem hún heitir eftir, eins og allar taugar frá T1 og niður úr. <H b="Gr 109" /></> : <>Hún fer út um spjaldbeinið eða neðan við það. <H b="Gr 108, 109" /></>
export default function Maenan({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'heild')), [v, setV] = useState(5), [bein, setBein] = useState(0.28), t = TAUGAR[v], G = gogn(v), munur = Math.max(0, deildY(v) - utY(v)) * 10
  const y = (deildY(v) + utY(v)) / 2, L = Math.max(1.5, (deildY(v) - utY(v)) * 1.7 + 0.9)
  const horn: Horn = syn === 'heild' ? { fra: [3.4, 3.1, -9.4], a: [0, 3, -0.35] } : syn === 'taug' ? { fra: [L * 0.6, y + 0.35, gangz(y) - L * 1.25], a: [0, y, gangz(y)] } : { fra: [1.2, 1.35, -4], a: [0, 1.05, -0.35] }
  const velja = (i: number) => { setV(i); if (syn !== 'tagl') setSyn('taug') }
  const T: Record<Syn, ReactNode> = {
    heild: <><h2>Hún nær aðeins niður að mjóbaki</h2><Mal>Mænan byrjar neðan við höfuðkúpuna og endar á milli fyrsta og annars lendaliðar. Þaðan ganga 31 par af taugum. <H b="Gr 99, 109" /></Mal>
      {(['hals', 'brjost', 'lend', 'spjald', 'rofa'] as const).map((s) => <p key={s} className="maenulykill"><i style={{ background: SVLIT[s] }} /><span><b>{TAUGAR.filter((x) => x.sv === s).length}</b> {SVNAFN[s].toLowerCase()}{TAUGAR.filter((x) => x.sv === s).length > 1 ? 'ar' : ''}</span></p>)}
      <Sledi n="Bein" v={bein} set={setBein} /><Mal className="smatt">Mænan er breiðari á tveimur stöðum. Þaðan koma taugarnar í handleggi og fætur. Smelltu á taug til að skoða hana. <H b="Gr 99" /></Mal></>,
    taug: <><p className="talning">{SVNAFN[t.sv]}, {v + 1} af 31</p><h2>{t.n}</h2><Mal>{leid(v)}</Mal><Mal><b>Húð:</b> {G.hud}</Mal><Mal><b>Hreyfing:</b> {G.hreyf} <H b={G.b} /></Mal><Sledi n="Taug" v={v} set={setV} min={0} max={30} step={1} gildi={t.n} /><Sledi n="Bein" v={bein} set={setBein} />
      {munur > 1.2 && <Mal className="smatt">Rótin fer um {Math.round(munur)} cm niður mænuganginn í líkaninu áður en hún kemst út. Ræturnar lengjast eftir því sem neðar dregur því mænan er styttri en hryggurinn. <H b="Gr 107" /></Mal>}</>,
    tagl: <><h2>Mænutaglið</h2><Mal>Mænan endar í keilu. Neðan við hana hanga rætur lenda- og spjaldtauganna eins og tagl á hesti. <H b="Gr 107; 241" /></Mal><Sledi n="Bein" v={bein} set={setBein} /><Mal className="smatt">Hjá nýburum nær mænan niður að þriðja lendalið. Bilið á milli mænuenda og hryggenda skiptir máli þegar mænuvökvi er tekinn. <H b="Gr 99, 106" /></Mal></>,
  }
  return <Leiksvid {...ramma} lykill={`${syn}${syn === 'taug' ? v : ''}`} blad={<><Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{T[syn]}<div className="takkar"><button type="button" onClick={() => stokkva('/stod-vodvar/taug')}>Taugarnar í vöðvunum</button></div></>}>
    <Strigi horn={horn} hlidrun={0.12} min={0.8} max={20} ljomi={0.25} lysing="Mænan og mænutaugarnar í hryggnum"><Suspense fallback={null}>
      <Hryggur birta={bein} /><Maena valid={syn === 'taug' ? v : null} litud={syn === 'heild' ? 0.8 : 0.55} onVelja={velja} />
      {syn === 'taug' && <><Merki position={[utX(v) + 0.12, utY(v) - 0.03, gangz(utY(v)) + 0.03]} hlid={70} texti={t.n} flokkur="lina fremst" />{!MJO && v > 9 && <Merki position={[-0.05, deildY(v), gangz(deildY(v)) - 0.03]} hlid={-110} texti={`Mænudeild ${t.n}`} flokkur="lina" />}</>}
      {syn === 'tagl' && <><Merki position={[0, ENDI + 0.12, gangz(ENDI) - 0.02]} hlid={-120} texti="Mænukeila" flokkur="lina" /><Merki position={[0.03, 1.2, gangz(1.2)]} hlid={120} texti="Mænutagl" flokkur="lina fremst" /></>}
      {syn === 'heild' && !MJO && <><Merki position={[-0.06, 5.5, gangz(5.5)]} hlid={-130} texti="Hálsþykkildi" flokkur="lina" /><Merki position={[-0.05, 2.5, gangz(2.5)]} hlid={-130} texti="Lendaþykkildi" flokkur="lina" /></>}
    </Suspense></Strigi>
  </Leiksvid>
}
