import { Suspense, useEffect, useRef, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn, type V3 } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { EITILL, Eitilsena, FL, Hudvefur, Klonsena, LOGUN, MI, Minnissena, Motefnasena, nullaMinni, Ondunarvefur, type KlonStig, type Skrefid } from './Senur'

type Ham = 'syking' | 'klon' | 'minni' | 'motefni' | 'prof'
type Leid = 'hud' | 'veira' | 'aftur'
interface Skref { id: Skrefid; t: string; x: string; b: string }
const VEFUR: Horn = { fra: [0.8, 0.6, 16.5], a: [0, -0.2, 0] }, NODE: Horn = { fra: [EITILL + 0.8, 0.8, 14.5], a: [EITILL, 0.1, 0] as V3 }
const MIDJA: Horn = { fra: [1.4, 0.5, 15.5], a: [0.6, 0, 0] }, LEITA: Horn = { fra: [0.4, 0.4, 16], a: [0, 0.1, 0] }, MIN: Horn = { fra: [0.4, -0.2, 21], a: [0, -0.9, 0] }
const LEIDIR: Record<Leid, { n: string; s: Skref[] }> = {
  hud: { n: 'Skurður í húð', s: [
    { id: 'rof', t: 'Húðin rofnar', x: 'Húð og slímhimnur eru fyrsta varnarlínan. Skurður opnar bakteríum leið inn í vefinn.', b: '411' },
    { id: 'bolga', t: 'Bólga', x: 'Mastfrumur losa histamín. Æðar víkka og verða lekari. Svæðið roðnar, hitnar, bólgnar og verkjar.', b: '412' },
    { id: 'dauf', t: 'Daufkyrningar koma fyrstir', x: 'Þeir smjúga út úr æðinni, elta bakteríurnar og éta þær. Þeir deyja fljótt sjálfir.', b: '412' },
    { id: 'stor', t: 'Stórætur og þáttakerfi', x: 'Einkjörnungar verða að stórætum í vefnum. Þáttaprótein bora göt á bakteríur svo þær springa.', b: '411, 412' },
    { id: 'hiti', t: 'Sótthiti', x: 'Interleukin-1 frá stórætum stillir hitastilli undirstúkunnar hærra. Hitinn hemur vöxt sumra sýkla og flýtir viðgerð.', b: '413' },
    { id: 'syna', t: 'Sýnifruma kemur í eitilinn', x: 'Hún hefur étið bakteríu og sýnir bút af henni á MHC-próteini. T-frumur þekkja mótefnavaka aðeins þannig.', b: '417' },
    { id: 'hjalp', t: 'T-hjálparfruma virkjast', x: 'Aðeins sú sem hefur réttan viðtaka binst. Hún fær annað boð, fjölgar sér og losar interleukin-2.', b: '418' },
    { id: 'plasma', t: 'B-fruma verður að plasmafrumum', x: 'B-fruma með réttan viðtaka fær hjálp og fjölgar sér. Plasmafruma losar hundruð milljóna mótefna á dag í 4 til 5 daga.', b: '420' },
    { id: 'motefni', t: 'Mótefnin að verki', x: 'Þau kekkja bakteríur saman, lama þær og merkja þær fyrir átfrumur. Þau ræsa líka þáttakerfið.', b: '420' },
    { id: 'minni', t: 'Minnið verður eftir', x: 'Flestar virkar frumur deyja. Minnisfrumur geta lifað í áratugi.', b: '415' },
  ] },
  veira: { n: 'Veira í öndunarvegi', s: [
    { id: 'slim', t: 'Slím og bifhár', x: 'Slímið fangar veirur. Bifhárin færa það upp að koki.', b: '411' },
    { id: 'veira', t: 'Veira inni í frumu', x: 'Veira fjölgar sér aðeins inni í frumum. Þar ná mótefni ekki til hennar.', b: '411, 415' },
    { id: 'ifn', t: 'Interferón', x: 'Sýkt fruma losar interferón. Nágrannarnir mynda þá prótein sem trufla fjölgun veira.', b: '411' },
    { id: 'nk', t: 'NK-fruma drepur', x: 'Náttúrulegar drápsfrumur eru 5–10% eitilfrumna í blóði. Þær þurfa ekki að þekkja tiltekna veiru.', b: '412, 419' },
    { id: 'syna', t: 'Sýnifruma kemur í eitilinn', x: 'Hún sýnir T-frumum bút af veirunni á MHC-próteini.', b: '417' },
    { id: 'hjalp', t: 'T-hjálparfruma virkjast', x: 'Hún fjölgar sér og losar interleukin-2, sem örvar aðrar T-frumur og NK-frumur.', b: '418' },
    { id: 'tdrap', t: 'T-drápsfrumur leggja af stað', x: 'T-drápsfruma með réttan viðtaka fjölgar sér. Afkomendurnir fara úr eitlinum að sýkingunni.', b: '418, 419' },
    { id: 'drap', t: 'Sýktri frumu eytt', x: 'T-drápsfruman þekkir einmitt þessa veiru. Hún losar perforín sem gerir göt og gransým sem koma af stað stýrðum frumudauða.', b: '419' },
    { id: 'minni', t: 'Minnið verður eftir', x: 'Minnis-T-frumur geta fjölgað sér hratt ef sama veira kemur aftur.', b: '418, 421' },
  ] },
  aftur: { n: 'Sami sýkill aftur', s: [
    { id: 'aftur', t: 'Sami sýkillinn kemur aftur', x: 'Sömu bakteríur komast inn. Nú er ónæmiskerfið undirbúið.', b: '421' },
    { id: 'muna', t: 'Minnisfrumur þekkja hann', x: 'Þúsundir minnisfrumna bíða. Þær skipta sér og verða virkar á nokkrum klukkustundum.', b: '421' },
    { id: 'hratt', t: 'Hratt og sterkt svar', x: 'Mótefnin verða miklu fleiri og virka betur. Sýklinum er oft eytt áður en einkenni koma fram.', b: '422' },
  ] },
}
const FLOKKAR: [string, string, string, string][] = [
  ['IgG', 'um 80%', 'Eini flokkurinn sem fer yfir fylgju og ver nýbura. Eykur agnaát og gerir eiturefni óvirk.', 'blóð, vessi, þarmar'], ['IgA', '10–15%', 'Ver slímhimnur. Er í svita, tárum, munnvatni, slími og brjóstamjólk.', 'seyti'],
  ['IgM', '5–10%', 'Kemur fyrst í fyrsta svari. Kekkir sýkla og ræsir þáttakerfið.', 'blóð, vessi'], ['IgD', 'um 0,2%', 'Situr á B-frumum sem viðtaki og tekur þátt í virkjun þeirra.', 'yfirborð B-frumna'], ['IgE', 'innan við 0,1%', 'Situr á mastfrumum. Kemur við sögu í ofnæmi og vörn gegn sníkjuormum.', 'mastfrumur'],
]
const SPURN: Spurn[] = [
  { q: 'Hvaða frumur mynda mótefni?', o: ['Plasmafrumur', 'T-hjálparfrumur', 'Stórætur', 'NK-frumur'], x: 'Virkjuð B-fruma fjölgar sér og verður að plasmafrumum sem losa mótefni.', b: '420' },
  { q: 'Hvar þroskast T-frumur?', o: ['Í hóstarkirtli', 'Í milta', 'Í eitlum', 'Í lifur'], x: 'Þær verða til í rauðum beinmerg en þroskast í hóstarkirtli. B-frumur ljúka þroska í beinmerg.', b: '414' },
  { q: 'Hvaða frumur ráða ríkjum fyrst á bólgustað?', o: ['Daufkyrningar', 'Plasmafrumur', 'T-drápsfrumur', 'Minnisfrumur'], x: 'Daufkyrningar eru flestir á fyrstu stigum. Einkjörnungar koma nokkrum klukkustundum síðar og verða stórætur.', b: '412' },
  { q: 'Hvað gera sýnifrumur?', o: ['Sýna T-frumum bút af mótefnavaka á MHC', 'Mynda mótefni', 'Losa histamín', 'Drepa veirusýktar frumur'], x: 'Angafrumur, stórætur og B-frumur geta verið sýnifrumur.', b: '417' },
  { q: 'Hvað gerir interferón?', o: ['Fær nágrannafrumur til að verjast fjölgun veira', 'Borar göt á bakteríur', 'Myndar minnisfrumur', 'Víkkar æðar'], x: 'Veirusýktar frumur losa interferón til ósýktra nágranna.', b: '411' },
  { q: 'Hver er helsti munur á NK-frumu og T-drápsfrumu?', o: ['T-drápsfruma er sértæk fyrir einn sýkil', 'NK-fruma myndar mótefni', 'NK-fruma þroskast í hóstarkirtli', 'T-drápsfruma étur bakteríur'], x: 'NK-frumur geta eytt margs konar sýktum frumum. T-drápsfruma eyðir aðeins frumum með sínum mótefnavaka.', b: '419' },
  { q: 'Hvaða mótefni fer yfir fylgju?', o: ['IgG', 'IgA', 'IgM', 'IgE'], x: 'IgG frá móður ver fóstur og nýbura. IgA berst í brjóstamjólk.', b: '416, 417' },
  { q: 'Hvaða mótefni losnar fyrst í fyrsta svari?', o: ['IgM', 'IgG', 'IgD', 'IgA'], x: 'Hátt IgM bendir til nýlegrar sýkingar.', b: '416, 417' },
  { q: 'Hvers konar ónæmi gefur bólusetning?', o: ['Virkt, áunnið með íhlutun', 'Óvirkt, áunnið með íhlutun', 'Virkt, náttúrulega áunnið', 'Óvirkt, náttúrulega áunnið'], x: 'Líkaminn myndar sjálfur mótefni og minnisfrumur.', b: '422' },
  { q: 'Hvaða frumum eyðir HIV einkum?', o: ['T-hjálparfrumum', 'Rauðum blóðkornum', 'Plasmafrumum', 'Daufkyrningum'], x: 'Þegar þeim fækkar bregst bæði frumubundna og mótefnabundna svarið.', b: '424' },
  { q: 'Gegn hverju virka mótefni best?', o: ['Sýklum utan frumna', 'Veirum inni í frumum', 'Krabbameinsfrumum', 'Ígræddum líffærum'], x: 'Frumubundið ónæmi beinist að sýklum inni í frumum, sumum krabbameinsfrumum og ígræddum vef.', b: '415' },
  { q: 'Hvert er annað boðið sem T-fruma þarf oft til að virkjast?', o: ['Interleukin-2', 'Histamín', 'Lýsósím', 'Insúlín'], x: 'Tvö boð þarf, líkt og lykil og gír í bíl. Það dregur líklega úr hættu á svari fyrir slysni.', b: '418' },
]
const stokka = (a: number[]) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1])

function Minnisrit() {
  const c = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f)
      const e = c.current, x = e?.getContext('2d'); if (!e || !x) return
      const d = Math.min(2, devicePixelRatio), b = e.clientWidth, h = e.clientHeight
      if (e.width !== Math.round(b * d) || e.height !== Math.round(h * d)) { e.width = Math.round(b * d); e.height = Math.round(h * d) }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h); x.font = '14px "Schibsted Grotesk Variable", sans-serif'
      const W = b - 96, s = MI.saga, LI: [string, string, number][] = [['Sýklar', FL.bakt, 2], ['IgM', '#ff9ac8', 0], ['IgG', FL.mot, 1]], K = [2.6, 2.6, 1.5]
      x.strokeStyle = 'rgba(255,225,215,.25)'; x.beginPath(); x.moveTo(0, h - 4); x.lineTo(W, h - 4); x.stroke()
      const y = (v: number, k: number) => h - 4 - Math.min(1, v / K[k]) * (h - 12), en = LI.map((l, i) => ({ i, y: y(s.at(-1)?.[l[2]] ?? 0, l[2]) })).sort((p, q) => q.y - p.y)
      en.forEach((p, i) => { if (i) p.y = Math.min(p.y, en[i - 1].y - 16) })
      LI.forEach(([n, l, k], i) => { x.strokeStyle = l; x.lineWidth = k === 2 ? 2 : 3; x.beginPath(); s.forEach((p, j) => x.lineTo((j / 300) * W, y(p[k], k))); x.stroke(); x.fillStyle = l; x.fillText(n, (Math.max(0, s.length - 1) / 300) * W + 8, en.find((p) => p.i === i)!.y + 2) })
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={c} className="rit ha" role="img" aria-label="Styrkur IgM og IgG mótefna og fjöldi sýkla yfir tíma" />
}
function MinniBlad() {
  const [s, setS] = useState({ p: 0, man: false, veik: false, v: 0, hratt: false }), [sidast, setSidast] = useState<'' | 'sykill' | 'sprauta' | 'motefni'>('')
  useEffect(() => { nullaMinni(); const id = setInterval(() => setS({ p: MI.p, man: MI.minni > 0.3, veik: MI.veik > 0, v: MI.v, hratt: MI.hratt && MI.r >= 0 }), 200); return () => clearInterval(id) }, [])
  const g = (x: typeof sidast) => { setSidast(x); if (x === 'sykill') MI.p = Math.max(MI.p, 0.05); if (x === 'sprauta') MI.v = 1; if (x === 'motefni') MI.g += 0.7 }
  const ord = s.veik ? ['Veikindi', 'Sýklarnir fjölga sér hraðar en mótefnin myndast. Fyrsta svarið þarf nokkra daga til að komast af stað.', '421'] : s.p > 0 ? (s.hratt ? ['Engin einkenni', 'Minnisfrumurnar svara strax með miklu af IgG. Þetta er seinna svarið.', '421, 422'] : ['Sýkillinn er kominn inn', 'Fáar frumur hafa rétta viðtakann. Þær þurfa fyrst að fjölga sér.', '421'])
    : s.v > 0 ? ['Bólusetning', 'Veiklaður sýkill eða hlutar hans vekja svar og minni án þess að valda veikindum.', '422'] : sidast === 'motefni' && !s.man ? ['Lánuð mótefni', 'Þau vernda strax en eyðast og ekkert minni verður eftir. Þetta er óvirkt ónæmi, eins og nýburi fær frá móður.', '422'] : s.man ? ['Ónæmi', 'Hleyptu sama sýklinum aftur inn og berðu ferlana saman.', '421'] : ['Hvernig man líkaminn?', 'Hleyptu sýkli inn. Endurtaktu svo og sjáðu muninn. Prófaðu líka að bólusetja fyrst.', '421']
  return <><h2>{ord[0]}</h2><p className="meginmal">{ord[1]} <H b={ord[2]} /></p>
    <div className="takkar"><button type="button" className="adal" onClick={() => g('sykill')}>Hleypa sýkli inn</button><button type="button" onClick={() => g('sprauta')}>Bólusetja</button><button type="button" onClick={() => g('motefni')}>Gefa mótefni</button><button type="button" onClick={() => { nullaMinni(); setSidast('') }}>Byrja upp á nýtt</button></div>
    <p className="smatt">Einfaldað líkan. Lögun ferlanna fylgir mynd bókarinnar.</p></>
}

export default function Varnir({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('syking'), [leid, setLeid] = useState<Leid>('hud'), [k, setK] = useState(0)
  const [kl, setKl] = useState(() => ({ vaki: 3, rod: stokka([0, 1, 2, 3, 4, 5, 6, 7, 8]), stig: 'leita' as KlonStig, rangt: null as number | null, fundin: 0 })), [hiv, setHiv] = useState(false)
  const [fl, setFl] = useState(0), [hl, setHl] = useState<'heild' | 'endar' | 'stofn' | 'bundid'>('endar')
  const L = LEIDIR[leid], s = L.s[k], node = ['syna', 'hjalp', 'plasma', 'tdrap', 'minni', 'muna'].includes(s.id)
  useEffect(() => { if (kl.stig !== 'fjolgun') return; const id = setTimeout(() => setKl((x) => ({ ...x, stig: 'motefni' })), 4200); return () => clearTimeout(id) }, [kl.stig])
  const nyrVaki = () => setKl({ vaki: (kl.vaki + 1 + Math.floor(Math.random() * 8)) % 9, rod: stokka([0, 1, 2, 3, 4, 5, 6, 7, 8]), stig: 'leita', rangt: null, fundin: kl.fundin })
  const KT: Record<KlonStig, [string, string, string]> = {
    leita: [kl.rangt === null ? 'Finndu réttu B-frumuna' : 'Þessi passar ekki', kl.rangt === null ? 'Sýkillinn ber gulan mótefnavaka. Milljónir ólíkra B-frumna eru til og aðeins fáar hafa viðtaka sem passar. Smelltu á eina.' : `Viðtaki hennar er ${LOGUN[kl.rod[kl.rangt]][0]}. Leitaðu að sömu lögun og er á sýklinum.`, '415, 420'],
    bundin: ['Rétt fruma fundin', 'Mótefnavakinn er bundinn. B-fruman þarf líka boð frá T-hjálparfrumu til að fara almennilega af stað.', '420'],
    fjolgun: ['Klónval', 'Fruman skiptir sér aftur og aftur. Allir afkomendurnir þekkja sama mótefnavakann. Þeir verða plasmafrumur eða minnisfrumur.', '415, 420'],
    motefni: ['Mótefnin eru komin', 'Plasmafrumurnar losa mótefni með sömu lögun og viðtakinn hafði. Minnisfrumurnar bíða eftir næstu heimsókn.', '420'],
    bilud: ['Ekkert gerist', 'Án T-hjálparfrumna vantar boðið sem B-fruman þarf. HIV eyðir T-hjálparfrumum og þannig brestur líka mótefnasvarið.', '420, 424'],
  }
  const f = FLOKKAR[fl]
  const blad = ham === 'syking' ? (
    <><div className="valkostir i-rod" role="group" aria-label="Leið sýkilsins">{(Object.keys(LEIDIR) as Leid[]).map((x) => <button key={x} type="button" aria-pressed={x === leid} onClick={() => { setLeid(x); setK(0) }}>{LEIDIR[x].n}</button>)}</div>
      <p className="talning">{k + 1} / {L.s.length}, {node ? 'í eitli' : 'í vefnum'}</p><h2>{s.t}</h2><p className="meginmal">{s.x} <H b={s.b} /></p>
      <div className="takkar"><button type="button" disabled={!k} onClick={() => setK(k - 1)}>Til baka</button><button type="button" className="adal" onClick={() => { if (k < L.s.length - 1) setK(k + 1); else { setLeid(leid === 'hud' ? 'aftur' : leid === 'aftur' ? 'veira' : 'hud'); setK(0) } }}>{k < L.s.length - 1 ? 'Áfram' : leid === 'hud' ? 'Sami sýkill aftur' : leid === 'aftur' ? 'Prófa veiru' : 'Byrja aftur'}</button></div></>
  ) : ham === 'klon' ? (
    <><p className="talning">{kl.fundin} {kl.fundin === 1 ? 'sýkli' : 'sýklum'} eytt</p><h2>{KT[kl.stig][0]}</h2><p className="meginmal">{KT[kl.stig][1]} <H b={KT[kl.stig][2]} /></p>
      <div className="takkar">{kl.stig === 'bundin' && <button type="button" className="adal" onClick={() => setKl({ ...kl, stig: hiv ? 'bilud' : 'fjolgun', fundin: kl.fundin + (hiv ? 0 : 1) })}>Kalla á T-hjálparfrumu</button>}{(kl.stig === 'motefni' || kl.stig === 'bilud') && <button type="button" className="adal" onClick={nyrVaki}>Næsti sýkill</button>}
        <button type="button" aria-pressed={hiv} onClick={() => { setHiv(!hiv); if (kl.stig === 'bilud') setKl({ ...kl, stig: 'bundin' }) }}>Engar T-hjálparfrumur</button></div></>
  ) : ham === 'minni' ? <MinniBlad /> : ham === 'motefni' ? (
    <><h2>Mótefni</h2><p className="meginmal">{hl === 'stofn' ? 'Stofninn ræður hvað mótefnið gerir, til dæmis hvort átfruma tekur við því.' : hl === 'bundid' ? 'Armarnir hreyfast, svo eitt mótefni getur bundist tveimur sýklum í einu. Þannig kekkjast þeir saman.' : 'Flest mótefni eru úr fjórum fjölpeptíðkeðjum. Endar armanna eru breytilegir og þar binst mótefnavakinn, eins og lykill í skrá.'} {hl === 'stofn' ? null : <H b={hl === 'bundid' ? '416, 420' : '416'} />}</p>
      <div className="valkostir i-rod"><button type="button" aria-pressed={hl === 'endar'} onClick={() => setHl('endar')}>Bindistaðir</button><button type="button" aria-pressed={hl === 'bundid'} onClick={() => setHl('bundid')}>Tveir sýklar í einu</button></div>
      <h3 className="lidan">Flokkarnir fimm</h3><div className="valkostir i-rod">{FLOKKAR.map((x, i) => <button key={x[0]} type="button" aria-pressed={i === fl} onClick={() => setFl(i)}>{x[0]}</button>)}</div>
      <p className="meginmal"><strong>{f[0]}, {f[1]} mótefna í blóði.</strong> {f[2]} <H b="416" /></p></>
  ) : <Prof spurningar={SPURN} />
  return (
    <Leiksvid titill="B- og T-frumur" heim={heim} ham={ham} hamir={[['syking', 'Sýking kemur'], ['klon', 'Finndu frumuna'], ['minni', 'Minnið'], ['motefni', 'Mótefnið'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); setK(0) }} lykill={ham === 'minni' || ham === 'prof' ? ham : `${ham}${leid}${k}${kl.stig}${kl.rangt}${fl}${hl}`} blad={blad} nidri={ham === 'minni' && <Minnisrit />}>
      {ham === 'klon' ? <Strigi key="k" horn={LEITA} hlidrun={0.12} ljomi={0.25} min={5} lysing="B-frumur með ólíka viðtaka og sýkill með mótefnavaka"><Suspense fallback={null}><Klonsena vaki={kl.vaki} rod={kl.rod} stig={kl.stig} rangt={kl.rangt} onVelja={(i) => setKl(kl.rod[i] === kl.vaki ? { ...kl, stig: 'bundin', rangt: null } : { ...kl, rangt: i })} /></Suspense></Strigi>
        : ham === 'minni' ? <Strigi key="m" horn={MIN} hlidrun={0.12} ljomi={0.3} min={5} lysing="Æð með sýklum og mótefnum"><Suspense fallback={null}><Minnissena /></Suspense></Strigi>
          : ham === 'motefni' || ham === 'prof' ? <Strigi key="a" horn={MIDJA} hlidrun={0.12} ljomi={0.3} min={5} lysing="Mótefni í þrívídd"><Suspense fallback={null}><Motefnasena hluti={ham === 'prof' ? 'heild' : hl} /></Suspense></Strigi>
            : <Strigi key="s" horn={node ? NODE : VEFUR} hlidrun={0.12} ljomi={0.3} min={5} max={60} lysing={`${s.t}. ${s.x}`}><Suspense fallback={null}>{leid === 'veira' ? <Ondunarvefur id={s.id} /> : <Hudvefur id={s.id} />}<Eitilsena id={s.id} veira={leid === 'veira'} /></Suspense></Strigi>}
      {(ham === 'motefni') && <p className="heimildarlina">Mæld lögun mótefnis úr mús, Protein Data Bank <H r={['pdb']} /></p>}
    </Leiksvid>
  )
}
