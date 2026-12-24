import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurn'
import { Taugamot } from '../taugar/Senur'
import { Aras, Cox, Ferja, gefa, KM, Likami, Magaslim, Medferd, nullaKM, Sar, type Krabbalyf } from './Senur'
import { AMF, Blodferill, Ferjur, Forlyf, Leidir, LYS, TveirDagar } from './Elvanse'
import { AHRIF, BRAUTIR, FERDIR, KEDJUR, LYFLITUR, VERKUR, VIRKTEFNI, type Form, type Lyf } from './gogn'
import { NY, SKRA, type T } from './skra'
import { Mark } from './Mark'
import { Skapur } from './Skapur'
import { VEFIR } from './Vefir'
import { AUKA } from './aukaverkanir'
import { Folk, HORN_FOLK, LYFLEYSA } from './Folk'
import { Ahrifakort, Ferd, FORMLITUR, Heilabrautir, hornAhrifa, stadur, hornStodvar, HORN_BRAUT, HORN_VERKUR, Verkjaleid } from './Ferdin'

type Ham = string
const FERD: T = { t: 'Ferðin', h: '', x: '', g: 'ferd' }, AHR: T = { t: 'Áhrifin', h: '', x: '', g: 'ahrif' }, HEILI: T = { t: 'Heilinn', h: '', x: '', g: 'heili' }
const ALLAR = [...SPURN, ...Object.values(NY).flatMap((l) => l.spurn)]
const DOP = '#ff9ad0', SER = '#ffc24a'
const S: Record<string, T[]> = {
  ...Object.fromEntries(Object.values(NY).map((l) => [l.id, l.skref])),
  concerta: [
    FERD,
    { t: 'Taugamótin', o: 0, ked: 'dop', h: 'Dópamínið staldrar lengur við', x: 'Lyfið býr ekki til ný boð. Það magnar þau sem taugafrumurnar senda hvort sem er.', r: ['volkow'], an: ['Venjuleg endurupptaka', 'Dópamín tekur þátt í tilfinningum, ánægju og stjórn vöðva. Endurupptakan ræður hve lengi hvert boð varir.', '234, 235'] },
    { t: 'Ferjan', o: 1, h: 'Tappi í ferjunni', x: 'Metýlfenídat er virka efnið í Concerta. Það sest í miðju dópamínferjunnar. Lyfið lokar líka noradrenalínferjunni.', r: ['volkow', 'hannestad'], an: ['Dópamínferjan', 'Próteinið situr í himnu símahnúðsins. Það flytur dópamín inn með hjálp natríumjóna.', undefined, ['wang13']] },
    HEILI, AHR,
    { t: 'Dagurinn', o: 2, h: 'Einn dagur með Concerta', x: 'Dragðu klukkuna. Taflan losar lyfið smám saman yfir daginn.', r: ['swanson'] },
  ],
  elvanse: [
    FERD,
    { t: 'Forlyfið', o: 0, h: 'Klippt í blóðinu', x: 'Ensím í rauðu blóðkorni klippir lýsínið af með hjálp vatns. Eftir verður dexamfetamín, og það er virka efnið.', r: ['pennick13', 'kammerer'], an: ['Lyfið er gleypt óvirkt', 'Elvanse inniheldur lísdexamfetamín. Það er dexamfetamín sem er fast við amínósýruna lýsín. Í þessu formi er það óvirkt.', undefined, ['wigal', 'kammerer']] },
    { t: 'Taugamótin', o: 1, ked: 'amf', h: 'Dópamín flæðir út um ferjurnar', x: 'Dópamín flæðir út þótt ekkert taugaboð komi. Lyfið hægir líka á endurupptökunni. Þetta er annað en Concerta gerir, sem lokar bara ferjunum.', r: ['delapena', 'sitte', 'childress'], an: ['Venjuleg endurupptaka', 'Dópamín tekur þátt í tilfinningum, ánægju og stjórn vöðva. Endurupptakan ræður hve lengi hvert boð varir.', '234, 235'] },
    { t: 'Ferjan', o: 2, h: 'Lyfið inn, dópamín út', x: 'Dexamfetamín sest á sama stað í ferjunni og dópamín og er flutt inn. Dópamín fer þá öfuga leið út. Lyfið binst líka noradrenalínferjunni.', r: ['wang15', 'sitte', 'delapena'], an: ['Dópamínferjan', 'Próteinið situr í himnu símahnúðsins. Það flytur dópamín inn með hjálp natríumjóna.', undefined, ['wang13']] },
    HEILI, AHR,
    { t: 'Dagurinn', o: 3, h: 'Einn dagur með Elvanse', x: '', r: ['wigal'] },
  ],
  samanburdur: [
    { t: 'Ferjurnar', h: 'Tappi eða öfug ferja', x: 'Metýlfenídat lokar dópamínferjunni. Dexamfetamín fer inn um hana og fær hana til að flytja dópamín út. Í báðum tilvikum verður meira dópamín í taugamótabilinu.', r: ['volkow', 'delapena', 'sitte'] },
    { t: 'Leiðin inn', h: 'Hvað dreifir lyfinu yfir daginn?', x: 'Concerta: 22% losna strax úr húð töflunnar. Vatn dregst svo inn í hana og þrýstir hinu smám saman út.', r: ['schapperer', 'keraliya'] },
    { t: 'Dagurinn', h: 'Sami dagur, tvö lyf', x: '', r: [] },
    { t: 'Taflan', h: 'Hlið við hlið', x: '', r: [] },
  ],
  zoloft: [
    FERD,
    { t: 'Taugamótin', o: 0, ked: 'ser', h: 'Serótónínið staldrar lengur við', x: 'Zoloft er SSRI-lyf. Það hindrar sérstaklega endurupptöku serótóníns.', b: '234', an: ['Venjuleg endurupptaka', 'Serótónín tengist skapi, svefni og matarlyst. Endurupptakan ræður hve lengi hvert boð varir.', '234, 235'] },
    { t: 'Ferjan', o: 1, h: 'Sertralín í vasanum', x: 'Sertralín er virka efnið í Zoloft. Það læsir ferjunni með opið út. Serótónín kemst þá ekki inn.', r: ['wang13'], an: ['Serótónínferjan', 'Ferjan opnast út, tekur serótónín og natríum og opnast svo inn.', undefined, ['wang13']] },
    HEILI,
    { t: 'Vikurnar', o: 2, h: 'Af hverju vikur?', x: '', r: ['blier'] },
    AHR,
  ],
  ibufen: [
    FERD,
    { t: 'Sárið', o: 0, ked: 'cox', h: 'Minna prostaglandín', x: 'Lyfið lagar ekki sárið. Það minnkar efnið sem veldur bólgunni og verknum á meðan líkaminn græðir það.', b: '280, 326', r: ['ouellet'], an: ['Sár kallar á prostaglandín', 'Prostaglandín er boðefni sem virkar á staðnum. Verkurinn og bólgan vernda svæðið.', '280, 326', ['ouellet']] },
    { t: 'Ensímið', o: 1, h: 'Íbúprófen fyllir göngin', x: 'Lyfið sest þar sem arakídonsýran á að vera. Ekkert prostaglandín kemur út.', r: ['orlando'], an: ['COX-2 að störfum', 'Arakídonsýra úr frumuhimnunni fer inn um göng. Ensímið breytir henni og úr verður prostaglandín.', '325', ['orlando', 'ouellet']] },
    { t: 'Verkurinn', h: '', x: '', g: 'verkur' },
    { t: 'Maginn', o: 2, h: 'Aukaverkunin', x: 'Íbúfen gerir ekki greinarmun á COX-1 og COX-2. Slímhúðin missir vörnina og sýran nær til frumnanna. Stórir skammtar til langs tíma fjórfalda um það bil hættu á blæðingu og sári.', r: ['ouellet', 'bhala'], an: ['COX-1 ver magann', 'Í maganum er COX-1 alltaf að. Það myndar prostaglandín sem tekur þátt í að vernda slímhúðina.', undefined, ['ouellet']] },
    { t: 'Hitinn', o: 3, h: 'Hiti lækkar', x: 'Lyfið minnkar prostaglandín við undirstúku. Hitastillirinn fer aftur niður á eðlilegt stig.', b: '500', an: ['Hvernig verður hiti til?', 'Átfrumur losa hitavald. Hann lætur frumur við undirstúku mynda prostaglandín sem stillir líkamshitann hærra.', '500'] },
    AHR,
  ],
  krabbalyf: [
    FERD,
    { t: 'Árásin', o: 0, h: '', x: '' },
    AHR,
    { t: 'Meðferðin', o: 1, h: '', x: '' },
  ],
}
// Aukaverkanir koma sjálfkrafa á eftir Áhrifunum í hverju lyfi.
for (const l in S) S[l] = S[l].flatMap((s) => (s.g === 'ahrif' ? [s, { t: 'Aukaverkanir', h: '', x: '', g: 'auka' } as T] : [s]))
const KL: Record<Krabbalyf, { n: string; an: string; x: string; r: string[] }> = {
  paklitaxel: { n: 'Paklítaxel', an: 'Frumuspólan er með tvö skaut. Hvor dótturfruma fær eitt eintak af hverjum litningi.', x: 'Spólan fær aukaskaut. Litningarnir dreifast ójafnt og dótturfrumurnar deyja.', r: ['zasadil'] },
  cisplatin: { n: 'Cisplatín', an: 'DNA er heilt og fruman getur afritað það fyrir næstu skiptingu.', x: 'Platína tengir saman púrínbasa í DNA. Viðgerð truflast og fruman fer í stýrðan frumudauða.', r: ['dasari'] },
  doxorubisin: { n: 'Doxórúbisín', an: 'DNA er heilt og fruman getur afritað það fyrir næstu skiptingu.', x: 'Lyfið skemmir DNA og ýtir undir hvarfgjarnt súrefni sem skemmir frumuna enn meira.', r: ['kciuk'] },
}
const TAFLA: [string, string, string, string[]][] = [
  ['Virkt efni', 'Metýlfenídat', 'Dexamfetamín', ['schapperer', 'wigal']],
  ['Gleypt sem', 'Virkt efni í töflu', 'Óvirkt forlyf í hylki', ['schapperer', 'ermer']],
  ['Dópamínferja', 'Lokast', 'Snýst við', ['delapena']],
  ['Hraðanum ræður', 'Osmósa í töflunni', 'Ensím í rauðum blóðkornum', ['schapperer', 'pennick13']],
  ['Fyrsta ferð um líkamann', 'Lifrin gerir mest af lyfinu óvirkt', 'Blóðkornin gera lyfið virkt', ['childress', 'arvidsson']],
  ['Virkar eftir', '1 til 2 tíma', 'um 2 tíma', ['swanson', 'wigal']],
  ['Endist í', '10 til 12 tíma', 'allt að 14 tíma', ['swanson', 'wigal']],
  ['Helmingunartími virka efnisins', 'um 3,5 tímar', '9 til 11 tímar', ['childress']],
  ['Fer út með þvagi', 'Mest sem óvirk ritalínsýra', 'Um 30 til 40% óbreytt', ['childress']],
  ['Þekktar aukaverkanir', 'Lystarleysi, kviðverkir, svefnvandi', 'Lystarleysi, munnþurrkur, höfuðverkur, svefnvandi', ['holmskov', 'faraone', 'wigal']],
]
const HORN: Record<string, Horn> = { mot: { fra: [1.5, 2.4, 15], a: [0.2, 0.55, 0] }, ferja: { fra: [1.6, 0.4, 13], a: [0.6, -0.5, 0] }, cox: { fra: [1.2, 0, 13.5], a: [0.6, -0.6, 0] }, vefur: { fra: [1.2, 1.2, 15], a: [0.4, -0.5, 0] }, magi: { fra: [1.2, 1.2, 15], a: [0.3, -0.5, 0] }, lik: { fra: [1, 5.2, 12], a: [0, 4.6, 0] }, forlyf: { fra: [0.6, 0.4, 13.5], a: [0.4, 0, 0] }, tvo: { fra: [0.8, 0.5, 17], a: [0.6, 0, 0] }, hofud: { fra: [1.6, 7, 6.5], a: [0, 6.7, 0] }, aras: { fra: [0.8, 0.6, 14.5], a: [0.7, -0.35, 0] }, med: { fra: [1.4, 0.4, 16], a: [1.6, -0.5, 0] } }
const Strengur = ({ s, i, fara }: { s: T[]; i: number; fara: (n: number) => void }) => <ol className="leidarkort">{s.map((x, n) => <li key={x.t} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} onClick={() => fara(n)}>{x.t}</button></li>)}</ol>

const Kedja = ({ k }: { k: string[] }) => <ol className="kedja">{k.map((x) => <li key={x}>{x}</li>)}</ol>
const FORM: Record<Form, string> = { virkt: 'Virkt lyf', ovirkt: 'Óvirkt eða minna virkt niðurbrotsefni', forlyf: 'Óvirkt forlyf', tafla: 'Virkt lyf' }

function Dagslina({ k }: { k: number }) {
  const X = (h: number) => 12 + h * 19.6
  return <svg viewBox="0 0 340 74" className="ferilgraf" role="img" aria-label="Lyfið virkar frá um 1 til 2 klukkustundum eftir inntöku og í 10 til 12 klukkustundir">
    <rect x={X(0)} y="22" width={X(16) - X(0)} height="18" rx="9" fill="#3a1c28" /><defs><linearGradient id="dl"><stop offset="0" stopColor="#ff9ad0" stopOpacity=".1" /><stop offset=".1" stopColor="#ff9ad0" /><stop offset=".84" stopColor="#ff9ad0" /><stop offset="1" stopColor="#ff9ad0" stopOpacity=".1" /></linearGradient></defs>
    <rect x={X(1)} y="22" width={X(12) - X(1)} height="18" fill="url(#dl)" /><circle cx={X(k)} cy="31" r="8" fill="#fff" />{[0, 4, 8, 12, 16].map((h) => <text key={h} x={X(h)} y="62" textAnchor={h ? (h === 16 ? 'end' : 'middle') : 'start'}>{h + 8 > 23 ? '24' : h + 8}:00</text>)}<text x={X(6.5)} y="14" textAnchor="middle">Lyfið virkar</text>
  </svg>
}
function Vikugraf({ v }: { v: number }) {
  const X = (w: number) => 14 + w * 52, Y = (y: number) => 112 - y * 92, br = (w: number) => 0.12 + 0.78 * Math.exp(-((w / 2.4) ** 2)), bod = (w: number) => 0.2 + 0.7 * (1 - br(w)) , d = (f: (w: number) => number, m: number) => Array.from({ length: 61 }, (_, i) => (i / 60) * m).map((w, i) => `${i ? 'L' : 'M'}${X(w).toFixed(1)},${Y(f(w)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 140" className="ferilgraf" role="img" aria-label="Bremsan dofnar og boðin styrkjast á nokkrum vikum"><path className="as" d="M14 14V112H330" />{[[br, '#8fb8ff'], [bod, '#ffc24a']].map(([f, c]) => <g key={c as string}><path d={d(f as (w: number) => number, 6)} fill="none" stroke={c as string} strokeWidth="2" opacity=".28" /><path d={d(f as (w: number) => number, Math.max(0.05, v))} fill="none" stroke={c as string} strokeWidth="3.5" /><circle cx={X(v)} cy={Y((f as (w: number) => number)(v))} r="5.5" fill={c as string} /></g>)}<text x="252" y="88" style={{ fill: "#8fb8ff" }}>Bremsa</text><text x="200" y="22" style={{ fill: '#ffc24a' }}>Serótónínboð</text><text x="14" y="132">Byrjun</text><text x="326" y="132" textAnchor="end">6 vikur</text></svg>
}
function Medferdargraf() {
  const T = Math.max(126, KM.t), X = (t: number) => 12 + (t / T) * 316, Y = (n: number) => 108 - (Math.max(0, Math.log10(Math.max(n, 3e-4)) + 3.52) / 3.52) * 92, YH = (h: number) => 108 - h * 92, d = (k: 1 | 2) => KM.saga.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${(k === 1 ? Y(p[1]) : YH(p[2])).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 134" className="ferilgraf" role="img" aria-label="Stærð æxlis og fjöldi hvítra blóðkorna yfir tíma"><path className="as" d="M12 12V108H330" /><path d={`M12 ${YH(0.17)}H328`} stroke="#efe2b8" strokeDasharray="4 5" opacity=".5" />{KM.skammtar.map((t) => <path key={t} d={`M${X(t)} 12V108`} stroke="#5ff0e0" strokeWidth="1.5" opacity=".6" />)}<path d={d(1)} fill="none" stroke="#c48aff" strokeWidth="3.5" /><path d={d(2)} fill="none" stroke="#efe2b8" strokeWidth="2.5" /><text x="150" y="20" style={{ fill: '#c48aff' }}>Æxli</text><text x="196" y="20" style={{ fill: '#efe2b8' }}>Hvít blóðkorn</text><text x="12" y="127">Dagur 0</text><text x="328" y="127" textAnchor="end">Dagur {Math.round(T)}</text></svg>
}

export default function Lyfin({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('concerta'), [opinn, setOpinn] = useState(true), [i, setI] = useState(0), [lyf, setLyf] = useState(false), [k, setK] = useState(1), [kl, setKl] = useState(0), [vika, setVika] = useState(0), [teg, setTeg] = useState<Krabbalyf>('paklitaxel'), [st0, setSt0] = useState(0), [val, setVal] = useState<string | null>(null), [, tik] = useState(0)
  const skref = ham === 'prof' ? undefined : S[ham][i], j = skref?.o ?? (skref?.g ? -1 : i), med = ham === 'krabbalyf' && j === 1
  useEffect(() => { if (!med) return; const id = setInterval(() => tik((n) => n + 1), 120); return () => clearInterval(id) }, [med])
  const fara = (n: number) => { setI(n); setLyf(S[ham]?.[n]?.g === 'auka'); setK(k + 1); setSt0(0); setVal(null) }
  const Lyfjaval = ham === 'krabbalyf' && <div className="kirtlaval"><h3>Veldu lyf</h3><div>{(Object.keys(KL) as Krabbalyf[]).map((t) => <button key={t} type="button" aria-pressed={t === teg} onClick={() => { setTeg(t); setVal(null); if (j === 0) setLyf(true) }}>{KL[t].n}</button>)}</div></div>
  const [an, meds] = skref?.rofi ?? ['Án lyfs', 'Með lyfi'], Rofi = <div className="takkar" role="group" aria-label="Lyf"><button type="button" aria-pressed={!lyf} onClick={() => { setLyf(false); setK(k + 1) }}>{an}</button><button type="button" aria-pressed={lyf} onClick={() => { setLyf(true); setK(k + 1) }}>{meds}</button></div>
  const opna = (id: Ham) => { setHam(id); setOpinn(false); fara(0); setKl(0); setVika(0) }
  const Klukka = <label className="styrkur"><span>Klukkan {Math.floor(8 + kl)}:{kl % 1 ? '30' : '00'}</span><input type="range" min={0} max={15.5} step={0.5} value={kl} onChange={(e) => setKl(+e.target.value)} aria-label="Tími dags" /></label>
  let blad: ReactNode, sena: ReactNode, horn = HORN.mot
  if (ham === 'prof') { blad = <Prof spurningar={ALLAR} />; sena = <Ferja hver="sert" lyf={false} litur={SER} />; horn = HORN.ferja }
  else {
    const s = S[ham][i], [h, x, b, r] = !lyf && s.an ? s.an : [s.h, s.x, s.b, s.r]
    blad = <><h2>{h}</h2>{x && <p className="meginmal">{x} <H b={b} r={r} /></p>}{s.an && Rofi}</>
    if (s.ked) blad = <><h2>{h}</h2>{Rofi}<Kedja k={KEDJUR[s.ked][lyf ? 1 : 0]} /><p className="meginmal">{x} <H b={b} r={r} /></p></>
    if (s.g) {
      const l = (ham === 'krabbalyf' ? teg : ham) as Lyf
      if (s.g === 'ferd') {
        const F = FERDIR[l], n = Math.min(st0, F.length - 1), x1 = F[n], form = [...new Set([x1.fra === 'tafla' ? x1.til : x1.fra, x1.til])].filter((f) => f !== 'tafla'), beint = x1.vegur === 'heili' ? S[ham as 'concerta'].findIndex((y) => y.t === 'Taugamótin') : -1
        horn = hornStodvar(x1); sena = <Ferd key={l} lyf={l} stodvar={F} i={n} onStod={setSt0} />
        blad = <><p className="stodvanumer">{x1.n} · {n + 1} af {F.length}</p><h2>{x1.h}</h2><p className="meginmal">{x1.x} <H b={x1.b} r={x1.r} /></p>
          {form.length > 0 && <ul className="lykill i-rod">{form.map((f) => <li key={f}><i style={{ background: FORMLITUR(l, f) }} />{NY[l]?.form?.[f] ?? (f === 'virkt' ? VIRKTEFNI[l] : FORM[f])}</li>)}</ul>}
          <div className="takkar afram"><button type="button" disabled={n === 0} onClick={() => setSt0(n - 1)}>Til baka</button>{n < F.length - 1 ? <button type="button" className="adal" onClick={() => setSt0(n + 1)}>Áfram: {F[n + 1].n}</button> : <button type="button" className="adal" onClick={() => fara(i + 1)}>Næst: {S[ham][i + 1].t}</button>}{beint > 0 && <button type="button" onClick={() => fara(beint)}>Skoða taugamótin</button>}</div>
          <div className="valkostir i-rod stodvar">{F.map((y, m) => <button key={y.id} type="button" aria-pressed={m === n} onClick={() => setSt0(m)}>{y.n}</button>)}</div>{Lyfjaval}</>
      } else if (s.g === 'heili') {
        const B = BRAUTIR[l]!, b1 = B.find((y) => y.id === val) ?? B[0], tx = lyf ? b1.med : b1.an
        horn = HORN_BRAUT; sena = <Heilabrautir brautir={B} valin={b1.id} lyf={lyf} onVelja={setVal} />
        blad = <><h2>{tx.h}</h2><div className="valkostir i-rod">{B.map((y) => <button key={y.id} type="button" aria-pressed={y === b1} onClick={() => setVal(y.id)}>{y.n}</button>)}</div>{Rofi}<p className="meginmal">{tx.x} <H b={tx.b} r={tx.r} /></p><ul className="lykill i-rod"><li><i style={{ background: b1.litur }} />{b1.efni}</li><li><i style={{ background: '#fff6d8' }} />Taugaboð</li></ul><p className="smatt">Lega brautanna er einfölduð. Fjöldi punkta sýnir breytingu en ekki mælt magn.</p></>
      } else if (s.g === 'mark' || s.g === 'vefur') {
        const V = VEFIR[s.sena ?? 'ldl'], Vefur = V.S
        if (s.g === 'mark') { horn = HORN.ferja; sena = <Mark key={ham} m={NY[ham].mark!} lyf={lyf} /> } else { horn = V.horn; sena = <Vefur key={ham} lyf={lyf} /> }
        blad = <>{blad}{s.lykill && <ul className="lykill i-rod">{s.lykill.map(([c, n]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul>}{s.smatt && <p className="smatt">{s.smatt}</p>}</>
      } else if (s.g === 'hiti') {
        horn = HORN.hofud; sena = <Likami lysa={[{ id: 'undirstuka', texti: lyf ? 'Hitastillir á 37 °C' : 'Hitastillir á 39 °C', hlid: 110 }]} />
      } else if (s.g === 'verkur') {
        const tx = lyf ? VERKUR.med : VERKUR.an
        horn = HORN_VERKUR; sena = <Verkjaleid lyf={lyf} />; blad = <><h2>{tx.h}</h2>{Rofi}<p className="meginmal">{tx.x} <H b={tx.b} r={tx.r} /></p><p className="smatt">Fjöldi boða á myndinni er einfaldaður.</p></>
      } else if (s.g === 'auka') {
        const A = AUKA[l], a = A.find((y) => y.id === val) ?? A[0], K = AHRIF[l].find((y) => y.id === a.kort)?.med, tx = { h: a.h ?? K?.h, x: a.x ?? K?.x, b: a.x ? a.b : K?.b, r: a.x ? a.r : K?.r }, af = a.af ?? 100, sLyf = lyf || a.ley === undefined
        const tala = (n: number) => `${n} af ${af === 1000 ? '1.000' : af}`, nafnLyfs = ham === 'krabbalyf' ? 'Krabbalyf' : SKRA.find((y) => y.id === ham)!.n, mest = Math.max(a.lyf ?? 0, a.ley ?? 0), st = af === 1000 ? Math.max(20, mest) : mest <= 25 ? 25 : mest <= 50 ? 50 : 100
        const Stika = ({ n, t, m, onSmell }: { n: number; t: string; m: boolean; onSmell?: () => void }) => { const I = <><b>{t}</b><span>{m && a.tala ? a.tala : tala(n)}</span><i><u style={{ width: `${(n / st) * 100}%`, background: m ? LYFLITUR[l] : LYFLEYSA }} /></i></>; return onSmell ? <button type="button" aria-pressed={lyf === m} onClick={onSmell}>{I}</button> : <div>{I}</div> }
        if (a.lyf !== undefined) { horn = HORN_FOLK; sena = <Folk key={l} a={a} lyf={sLyf} litur={LYFLITUR[l]} merki={sLyf && a.tala ? a.tala : tala(sLyf ? a.lyf : a.ley!)} /> } else { const st = a.kort ? undefined : stadur(l, a), id = a.kort ?? st?.id ?? null; horn = hornAhrifa(l, id); sena = <Ahrifakort key={l + 'k'} lyf={l} medLyfi valid={id} auka={st} merki={a.n} onVelja={() => {}} /> }
        const Flokkur = ({ alv }: { alv: boolean }) => { const F = A.filter((y) => !!y.alv === alv); return F.length > 0 && <div className="aukaval"><h3>{alv ? 'Sjaldgæft en alvarlegt' : 'Algengara'}</h3><div className="valkostir i-rod">{F.map((y) => <button key={y.id} type="button" aria-pressed={y === a} onClick={() => setVal(y.id)}>{y.n}</button>)}</div></div> }
        blad = <><h2>{tx.h}</h2>
          {a.lyf !== undefined ? <><div className="aukastikur" role="group" aria-label="Hve margir">{a.ley !== undefined && <Stika n={a.ley} t="Lyfleysa, gervilyf" m={false} onSmell={() => setLyf(false)} />}<Stika n={a.lyf} t={a.heiti ?? nafnLyfs} m onSmell={a.ley !== undefined ? () => setLyf(true) : undefined} /></div><p className="smatt">{a.hopur} {!a.tala && "Námundað að heilu fólki."} <H r={a.rh} /></p></> : <p className="smatt">{a.tala ?? 'Engin áreiðanleg tala fannst um hve margir fá þetta'}. {a.rh && <>{a.hopur} <H r={a.rh} /></>}</p>}
          <p className="meginmal">{tx.x} <H b={tx.b} r={tx.r} /></p>{a.yfir && <p className="meginmal"><b>Gengur þetta yfir?</b> {a.yfir} <H r={a.ry} /></p>}
          <div className="aukaflokkar"><Flokkur alv={false} /><Flokkur alv /></div>{Lyfjaval}</>
      } else {
        const A = AHRIF[l], a = A.find((y) => y.id === val), tx = a && (lyf ? a.med : a.an ?? { h: a.n, x: 'Hér er allt eins og það á að sér án lyfsins. Kveiktu á lyfinu til að sjá muninn.' })
        horn = hornAhrifa(l, a?.id ?? null); sena = <Ahrifakort key={l} lyf={l} medLyfi={lyf} valid={a?.id ?? null} onVelja={setVal} />
        blad = <><h2>{tx ? tx.h : lyf ? NY[ham]?.stadbundid ?? 'Lyfið fer víða' : 'Líkaminn án lyfsins'}</h2>{Rofi}<p className="meginmal">{tx ? <>{tx.x} <H b={tx.b} r={tx.r} /></> : lyf ? 'Merkin sýna hvað getur breyst. Smelltu á stað til að sjá af hverju.' : 'Smelltu á stað eða kveiktu á lyfinu.'}</p><div className="valkostir i-rod">{A.map((y) => <button key={y.id} type="button" aria-pressed={y === a} onClick={() => setVal(y === a ? null : y.id)}>{y.n}</button>)}</div>{Lyfjaval}<p className="smatt">Aukaverkanir koma ekki fram hjá öllum.</p></>
      }
    } else if (ham === 'concerta' || ham === 'zoloft') {
      const con = ham === 'concerta', c = con ? DOP : SER
      if (j === 0) { sena = <Taugamot litur={c} ahrif={1} brottnam="upptaka" hindrad={lyf} keyrsla={k} />; blad = <>{blad}<div className="takkar"><button type="button" onClick={() => setK(k + 1)}>Senda boð aftur</button></div><ul className="lykill i-rod"><li><i style={{ background: c }} />{con ? 'Dópamín' : 'Serótónín'}</li><li><i style={{ background: '#e8d24a' }} />Ferja</li>{lyf && <li><i style={{ background: '#ff4a5a' }} />Lyfið</li>}</ul></> }
      else if (j === 1) { sena = <Ferja hver={con ? 'dat' : 'sert'} lyf={lyf} litur={c} />; horn = HORN.ferja; blad = <>{blad}<ul className="lykill i-rod"><li><i style={{ background: c }} />{con ? 'Dópamín' : 'Serótónín'}</li><li><i style={{ background: '#b98cff' }} />Jónir</li></ul><p className="smatt">Raunveruleg bygging, skorin í tvennt.</p></> }
      else if (con) {
        const v = kl >= 1 && kl <= 12
        horn = HORN.lik; sena = <Likami lysa={v ? [{ id: 'heili', texti: 'Betri athygli', hlid: 120 }, { id: 'hjarta', texti: 'Púls um 6 slögum hraðari', hlid: 120 }, { id: 'magi', texti: 'Minni matarlyst', hlid: 120 }] : [{ id: 'heili', texti: kl < 1 ? 'Lyfið er að frásogast' : 'Áhrifin dvína', hlid: 120 }]} />
        blad = <><h2>{s.h}</h2><p className="meginmal">{kl < 1 ? 'Taflan er gleypt klukkan 8. Áhrifin byrja eftir 1 til 2 tíma.' : kl <= 12 ? 'Einkenni ADHD minnka að meðaltali meira en með lyfleysu. Púls hækkar um 5,7 slög og efri mörk blóðþrýstings um 2,0 mmHg hjá fullorðnum.' : 'Áhrifin endast í 10 til 12 tíma. Svefnvandi er þekkt aukaverkun, þess vegna er lyfið tekið að morgni.'} <H r={kl < 1 ? ['swanson'] : kl <= 12 ? ['cortese', 'mick'] : ['swanson', 'faraone']} /></p><Dagslina k={kl} />{Klukka}<p className="smatt">Lystarleysi og kviðverkir eru algengari en með lyfleysu hjá börnum. <H r={['holmskov']} /></p></>
      } else {
        horn = HORN.hofud; sena = <Likami lysa={[{ id: 'heili', texti: vika < 1.5 ? 'Bremsan er á' : vika < 3.5 ? 'Bremsan dofnar' : 'Sterkari serótónínboð', hlid: 100 }]} />
        blad = <><h2>{s.h}</h2><p className="meginmal">{vika < 1.5 ? 'Ferjan lokast strax. En aukið serótónín kveikir líka á sjálfviðtökum sem hægja á taugafrumunni. Boðin aukast því lítið.' : vika < 3.5 ? 'Sjálfviðtakarnir verða smám saman ónæmari. Taugafruman fer aftur að senda boð með eðlilegum hraða.' : 'Nú er ferjan lokuð og bremsan farin. Þetta skýrir að hluta af hverju batinn kemur seint.'} <H r={['blier']} /></p><Vikugraf v={vika} /><label className="styrkur"><span>Vika {vika.toFixed(1).replace('.', ',')}</span><input type="range" min={0} max={6} step={0.1} value={vika} onChange={(e) => setVika(+e.target.value)} aria-label="Vikur frá byrjun" /></label><p className="smatt">Einfölduð mynd. SSRI-lyf slá lyfleysu við þunglyndi að meðaltali. Kynlífsvandi, þyngdaraukning og svefntruflun eru þekktar aukaverkanir. <H r={['cipriani', 'ferguson']} /></p></>
      }
    } else if (ham === 'elvanse') {
      if (j === 0) { horn = HORN.forlyf; sena = <Forlyf klippt={lyf} />; blad = <><h2>{h}</h2><p className="meginmal">{x} <H r={r} /></p><div className="takkar" role="group" aria-label="Staða lyfsins"><button type="button" aria-pressed={!lyf} onClick={() => setLyf(false)}>Heilt</button><button type="button" aria-pressed={lyf} onClick={() => setLyf(true)}>Klippa</button></div><ul className="lykill i-rod"><li><i style={{ background: LYS }} />Lýsín</li><li><i style={{ background: AMF }} />Dexamfetamín</li></ul><p className="smatt">Raunveruleg lögun sameindarinnar. Vetni er sleppt og ensímið er einfaldað.</p></> }
      else if (j === 1) { sena = <Taugamot litur={DOP} ahrif={1} brottnam="upptaka" hindrad={lyf} ofug keyrsla={k} />; blad = <>{blad}<div className="takkar"><button type="button" onClick={() => setK(k + 1)}>Senda boð aftur</button></div><ul className="lykill i-rod"><li><i style={{ background: DOP }} />Dópamín</li><li><i style={{ background: '#e8d24a' }} />Ferja</li>{lyf && <li><i style={{ background: AMF, transform: 'rotate(45deg)', borderRadius: 2 }} />Dexamfetamín</li>}</ul></> }
      else if (j === 2) { sena = <Ferja hver="dat" lyf={lyf} ofug litur={DOP} />; horn = HORN.ferja; blad = <>{blad}<ul className="lykill i-rod"><li><i style={{ background: DOP }} />Dópamín</li><li><i style={{ background: AMF }} />Dexamfetamín</li><li><i style={{ background: '#b98cff' }} />Jónir</li></ul><p className="smatt">Raunveruleg bygging ferjunnar, skorin í tvennt. Ferð efnanna er einfölduð.</p></> }
      else {
        const v = kl >= 2 && kl <= 14
        horn = HORN.lik; sena = <Likami lysa={v ? [{ id: 'heili', texti: 'Betri athygli', hlid: 120 }, { id: 'hjarta', texti: 'Púls hækkar lítillega', hlid: 120 }, { id: 'magi', texti: 'Minni matarlyst', hlid: 120 }] : [{ id: 'heili', texti: kl < 2 ? 'Forlyfið er að klippast' : 'Áhrifin dvína', hlid: 120 }]} />
        blad = <><h2>{s.h}</h2><p className="meginmal">{kl < 2 ? 'Hylkið er gleypt klukkan 8. Fyrst er mest af óvirka forlyfinu í blóðinu.' : v ? 'Í rannsókn á fullorðnum mældust áhrif frá 2 til 14 tímum eftir inntöku. Dexamfetamín er mest í blóði eftir 3 til 5 tíma.' : 'Dexamfetamín helmingast á 9 til 10 tímum, svo eitthvað er enn í blóðinu um kvöldið. Svefnvandi er þekkt aukaverkun.'} <H r={kl < 2 ? ['ermer'] : v ? ['wigal', 'pennick13'] : ['pennick13', 'coghill']} /></p><Blodferill k={kl} />{Klukka}<p className="smatt">Lögun ferlanna er einfölduð. Minni matarlyst sást hjá 25 til 39% og svefnvandi hjá 11 til 19% í stuttum rannsóknum. <H r={['coghill']} /> Hægt er að misnota lyfið þótt það sé forlyf. <H r={['kammerer']} /></p></>
      }
    } else if (ham === 'samanburdur') {
      horn = HORN.tvo
      if (j === 0) { sena = <Ferjur litur={DOP} />; blad = <>{blad}<ul className="lykill i-rod"><li><i style={{ background: DOP }} />Dópamín</li><li><i style={{ background: AMF }} />Lyfið</li></ul></> }
      else if (j === 1) { sena = <Leidir />; blad = <>{blad}<p className="meginmal">Elvanse: Klippingin í rauðu blóðkornunum ræður hve hratt virka efnið myndast. <H r={['pennick13']} /></p></> }
      else if (j === 2) {
        const c = kl >= 1 && kl <= 12, e = kl >= 2 && kl <= 14, T = c && e ? 'Bæði lyfin virka' : c ? 'Concerta byrjar að virka' : e ? 'Elvanse virkar enn' : kl < 1 ? 'Hvorugt virkar enn' : 'Áhrifin dvína'
        horn = HORN.lik; sena = <Likami lysa={c || e ? [{ id: 'heili', texti: T, hlid: 120 }, { id: 'hjarta', texti: 'Púls hækkar lítillega', hlid: 120 }, { id: 'magi', texti: 'Minni matarlyst', hlid: 120 }] : [{ id: 'heili', texti: T, hlid: 120 }]} />
        blad = <><h2>{s.h}</h2><p className="meginmal">Concerta byrjar að virka eftir 1 til 2 tíma og endist í 10 til 12. <H r={['swanson']} /> Elvanse mældist virkt frá 2 til 14 tímum hjá fullorðnum. <H r={['wigal']} /></p><TveirDagar k={kl} />{Klukka}<p className="smatt">Tölurnar koma úr tveimur ólíkum rannsóknum, svo þær eru ekki beinn samanburður. Bæði lyfin hækka púls og blóðþrýsting lítillega að meðaltali. <H r={['mick', 'coghill']} /></p></>
      } else {
        sena = <Ferjur litur={DOP} />
        blad = <><h2>{s.h}</h2><table className="samanburdur"><thead><tr><td /><th scope="col">Concerta</th><th scope="col">Elvanse</th></tr></thead><tbody>{TAFLA.map(([n, a, e, r1]) => <tr key={n}><th scope="row">{n} <H r={r1} /></th><td>{a}</td><td>{e}</td></tr>)}</tbody></table><p className="smatt">Samheitalyf er með sama virka efni og frumlyfið. <H r={['christians']} /> Eitt slíkt við Concerta gaf sambærilegan styrk í blóði. <H r={['schapperer']} /></p></>
      }
    } else if (ham === 'ibufen') {
      sena = j === 0 ? <Sar lyf={lyf} /> : j === 1 ? <Cox lyf={lyf} /> : j === 2 ? <Magaslim lyf={lyf} /> : <Likami lysa={[{ id: 'undirstuka', texti: lyf ? 'Hitastillir á 37 °C' : 'Hitastillir á 39 °C', hlid: 110 }, { id: 'heili', texti: 'Heili', hlid: -90 }]} />
      horn = [HORN.vefur, HORN.cox, HORN.magi, HORN.hofud][j]
    } else if (j === 0) {
      const L = KL[teg]; horn = HORN.aras; sena = <Aras hver={teg} lyf={lyf} />
      blad = <><h2>{lyf ? L.n : 'Áður en lyfið kemur'}</h2><p className="meginmal">{lyf ? L.x : L.an} <H b={lyf ? undefined : '58, 59'} r={lyf ? L.r : []} /></p>{Rofi}{Lyfjaval}</>
    } else {
      horn = HORN.med; sena = <Medferd />
      const st = KM.stada, n = KM.skammtar.length, sid = n ? KM.t - KM.skammtar[n - 1] : 99, thol = KM.R / (KM.S + KM.R)
      blad = <><h2>{st === 'laeknad' ? 'Æxlið er horfið' : st === 'syking' ? 'Alvarleg sýking' : st === 'vaxid' ? 'Æxlið vann' : n === 0 ? 'Þú stýrir meðferðinni' : thol > 0.6 ? 'Þolnar frumur taka yfir' : KM.hvit < 0.75 ? 'Mergurinn þarf hvíld' : 'Tími fyrir næsta skammt'}</h2>
        <p className="meginmal">{st === 'laeknad' ? `Það tók ${n} skammta. Hvíldin á milli bjargaði hvítu blóðkornunum.` : st === 'syking' ? 'Skammtarnir komu of þétt. Hvítu blóðkornin kláruðust og líkaminn réð ekki við sýkingu.' : st === 'vaxid' ? (KM.tvo ? 'Of langt leið á milli skammta.' : 'Eitt lyf drap næmu frumurnar en þær þolnu fjölguðu sér. Prófaðu tvö lyf saman.') : n === 0 ? 'Lyfin hitta frumur sem skipta sér hratt. Það eru líka frumur í beinmerg, hársekkjum og meltingarvegi. Eyddu æxlinu án þess að hvítu blóðkornin klárist.' : thol > 0.6 ? 'Appelsínugulu frumurnar þola lyfið. Fleiri skammtar af því sama breyta engu.' : KM.hvit < 0.75 ? `${Math.round(sid)} dagar frá síðasta skammti. Hvítum blóðkornum fjölgar aftur á um þremur vikum hér.` : 'Hvítu blóðkornin hafa náð sér. Ekki bíða of lengi, æxlið vex líka.'} <H b="63" /></p>
        <Medferdargraf />
        <div className="takkar">{st === 'gengur' ? <button type="button" className="adal" onClick={() => gefa()}>Gefa skammt</button> : <button type="button" className="adal" onClick={() => nullaKM()}>Reyna aftur</button>}<button type="button" aria-pressed={KM.tvo} disabled={st !== 'gengur' || n > 0} onClick={() => { KM.tvo = !KM.tvo }}>Tvö lyf saman</button></div><p className="smatt">Leikur með tilbúnum tölum.</p></>
    }
  }
  if (skref && skref.g !== 'ferd') blad = <>{blad}<div className="takkar afram">{i > 0 && <button type="button" onClick={() => fara(i - 1)}>Til baka</button>}{i < S[ham].length - 1 ? <button type="button" className={med ? '' : 'adal'} onClick={() => fara(i + 1)}>Áfram: {S[ham][i + 1].t}</button> : <button type="button" className={med ? '' : 'adal'} onClick={() => setOpinn(true)}>Velja næsta lyf</button>}</div></>
  const nafn = SKRA.find((x) => x.id === ham)?.n, hamir: [Ham, string][] = [['skapur', 'Öll lyf'], ...(nafn ? [[ham, nafn] as [Ham, string]] : []), ...(['concerta', 'elvanse', 'samanburdur'].includes(ham) ? [...(ham === 'samanburdur' ? [['concerta', 'Concerta'], ['elvanse', 'Elvanse']] as [Ham, string][] : []), ['samanburdur', 'Samanburður'] as [Ham, string]] : []), ['prof', 'Prófa mig']]
  return (
    <Leiksvid titill="Lyfin" heim={heim} ham={ham} hamir={hamir} onHam={(h) => { if (h === 'skapur') setOpinn(true); else opna(h) }} lykill={`${ham}${i}${lyf}${teg}${st0}${val}`} blad={blad} nidri={ham !== 'prof' && <Strengur s={S[ham]} i={i} fara={fara} />}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} lysing="Þrívíddarmynd af því hvernig lyfið verkar"><Suspense fallback={null}>{sena}</Suspense></Strigi>
      <p className="heimildarlina">Fræðsla, ekki læknisráð.</p>
      {opinn && <Skapur nu={ham} velja={opna} loka={() => setOpinn(false)} />}
    </Leiksvid>
  )
}
