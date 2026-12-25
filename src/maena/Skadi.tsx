import { Suspense, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Maelar } from '../utkirtlar/Maelar'
import { TAUGAR } from './likan'
import { Hudin } from './Likon'

type Teg = 'alveg' | 'halfur'
type Hvad = 'hreyfing' | 'snerting' | 'sarsauki'
const eftir = (L: number, a: number, b: number) => Math.min(1, Math.max(0, (L - a) / (b - a + 1)))
export default function Skadi({ ramma }: { ramma: Rammi }) {
  const [L, setL] = useState(11), [teg, setTeg] = useState<Teg>(() => undirslod(['alveg', 'halfur'] as const, 'alveg')), [hvad, setHvad] = useState<Hvad>('hreyfing'), [seint, setSeint] = useState<'nu' | 'seinna'>('nu'), [bak, setBak] = useState<'fram' | 'bak'>('fram'), t = TAUGAR[L]
  // Húðgeiri n svarar til deildar n - 1. Sársauki tapast hinum megin og byrjar um tveimur deildum neðar.
  const farinn = (n: number, h: 'H' | 'V') => n >= 32 ? false : teg === 'alveg' ? n - 1 >= L : hvad === 'sarsauki' ? h === 'V' && n - 1 >= L + 2 : h === 'H' && n - 1 >= L
  const ferl = L <= 8, ondun = L <= 3 ? 0 : L === 4 ? 0.67 : 1
  const alv: ReactNode = <><h2>{L <= 3 ? 'Öndunin stöðvast líklega' : ferl ? 'Ferlömun' : L <= 26 ? 'Þverlömun' : 'Blaðra og ristill missa stjórn'}</h2>
    <Mal>{L <= 3 ? <>Þindin fær boð frá C3, C4 og C5. Áverki fyrir ofan C5 stöðvar því oftast öndunina. <H b="Gr 118" /></> : ferl ? <>Bæði handleggir og fætur missa samband við heilann. Hversu mikið er eftir í höndunum fer eftir því hvaða deild skaddast. <H b="Gr 118; 261" /></> : L <= 26 ? <>Fæturnir missa samband við heilann en hendurnar virka. <H b="261" /></> : <>Fæturnir halda mestum krafti. Hringvöðvarnir sem þú stjórnar með vilja fá boð frá S2 til S4. <H b="Gr 502, 547" /></>}</Mal></>
  const half: ReactNode = <><h2>Hvor hlið missir sitt</h2><Mal>{hvad === 'sarsauki' ? <>Sársauki og hiti hverfa vinstra megin þótt skaðinn sé hægra megin. Dofinn byrjar tveimur til sex deildum neðar. <H b="Gu 590" /></> : hvad === 'snerting' ? <>Fín snerting, titringur og stöðuskyn hverfa sömu megin og skaðinn. <H b="Gu 590" /></> : <>Hreyfing hverfur sömu megin og skaðinn, í öllum deildum fyrir neðan. <H b="Gu 590" /></>}</Mal><Takkar merki="Hvað tapast" kostir={[['hreyfing', 'Hreyfing'], ['snerting', 'Fín snerting'], ['sarsauki', 'Sársauki']]} gildi={hvad} velja={setHvad} /></>
  return <Leiksvid {...ramma} lykill={`${teg}${teg === 'halfur' ? hvad : seint}`} blad={<><Takkar merki="Skaði" kostir={[['alveg', 'Mænan fer alveg í sundur'], ['halfur', 'Aðeins hægri helmingur']]} gildi={teg} velja={setTeg} />{teg === 'alveg' ? alv : half}
    <Sledi n="Efsta deildin sem skaddast" v={L} set={setL} min={0} max={29} step={1} gildi={t.n} />
    {teg === 'alveg' && <Maelar merki={[['Þind', '#7fd0ff'], ['Handleggir', '#ffb648'], ['Fætur', '#6fdc9a'], ['Hringvöðvar', '#c98aff']]} f={() => [[ondun], [eftir(L, 4, 8)], [eftir(L, 20, 26)], [eftir(L, 26, 28)]]} />}
    <Takkar merki="Hlið" kostir={[['fram', 'Að framan'], ['bak', 'Að aftan']]} gildi={bak} velja={setBak} />
    {teg === 'alveg' && <Takkar merki="Tími" kostir={[['nu', 'Fyrst á eftir'], ['seinna', 'Vikum síðar']]} gildi={seint} velja={setSeint} />}
    <Mal className="smatt">{teg === 'halfur' ? <>Gróf snerting finnst áfram því hluti hennar fer upp heilu megin. <H b="Gu 590" /></> : seint === 'nu' ? <>Fyrst kemur mænusjokk. Öll viðbrögð hverfa fyrir neðan skaðann. Ef hann er ofarlega getur blóðþrýstingurinn fallið niður í 40 mmHg. <H b="Gu 665" /></> : <>Mænan fyrir neðan skaðann er heil og vaknar smám saman. Viðbrögðin koma þá aftur og verða stundum of sterk. <H b="Gu 665; Gr 118" /></>}</Mal></>}>
    <Strigi key={bak} horn={{ fra: bak === 'fram' ? [2, 0.2, 35] : [-2, 0.2, -35], a: [0, -1.3, 0] }} hlidrun={0.12} min={4} max={46} ljomi={0.2} lysing="Líkami þar sem dofin svæði eru dökk"><Suspense fallback={null}><Hudin stada={(n, h) => (farinn(n, h) ? -1 : 1)} daufur={MJO ? 0.4 : 0.36} /></Suspense></Strigi>
  </Leiksvid>
}
