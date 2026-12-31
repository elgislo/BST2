/** Þarmarnir: Kynning, Taugaflækjurnar tvær og Tengslin við heilann. */
import { Suspense, useRef, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import { useNytt } from '../svid/Simi'
import { Maelar } from '../utkirtlar/Maelar'
import { merkt, useVal, type Kaflagerd, type Stadur } from './Dulkaflar'
import { nyrHeimur, type Heimur } from './tharma-heimur'
import { netHradi } from './tharma-likan'
import { Tharmasena } from './Tharmasena'
import { Thraedir, Veggur, VEGGSTADIR, type Flaekja } from './Tharmavefur'

type Kafli = 'kynning' | 'flaekjur' | 'tengslin'
const KAFLAR: [Kafli, string][] = [['kynning', 'Kynning'], ['flaekjur', 'Taugaflækjurnar tvær'], ['tengslin', 'Tengslin við heilann']], NAFN = 'Þarmarnir'

/* ---------- Kynning ---------- */
const KH: Horn = { fra: MJO ? [2, 3, 19] : [2.6, 2.6, 13], a: [0, MJO ? 1.9 : 2.2, 0] }
const STADIR: Stadur[] = [
  { id: 'vel', n: 'Vélinda', l: 'oesophagus', p: [0.02, 4.4, -0.05], hl: 1, x: <>Hér byrjar tauganetið. Það liggur í veggnum alla leiðina niður að endaþarmsopi. <H b="Gu 755" /></> },
  { id: 'sef', n: 'Flökkutaug', l: 'nervus vagus', p: [-0.22, 5.3, 0.04], hl: -1, x: <>Hún herðir á netinu og nær niður að miðjum ristli. Þar fyrir neðan taka sefþræðir úr spjaldhluta mænunnar við. <H b="Gu 757" /></> },
  { id: 'drif', n: 'Driftaugar', l: 'nervi splanchnici', p: [-0.27, 3.1, -0.27], hl: -1, x: <>Þær koma úr mænunni og hægja á þörmunum. Þær hemja mest taugafrumurnar í netinu og aðeins að litlu leyti vöðvann sjálfan. <H b="Gu 757" /></> },
  { id: 'net', n: 'Enteric nervous system', l: 'systema nervosum entericum', p: [0.3, 1.1, 0.75], hl: 1, x: <>Gula netið. Það finnur þegar veggurinn teygist, lætur vöðvann kreista og stýrir hve mikill vökvi kemur út. Það gerir þetta þótt allar taugar utan frá séu klipptar. <H b="Gu 755, 756, 759" /></> },
  { id: 'enda', n: 'Endaþarmur', l: 'rectum', p: [0.05, -0.35, -0.3], hl: -1, x: <>Hér endar netið. Þetta svæði fær líka marga sefþræði úr mænunni, því þeir sjá um að losa hægðirnar. <H b="Gu 755, 757" /></> },
]
function Kynning({ ramma, rod }: Kaflagerd) {
  const [v, velja] = useVal(), h = STADIR.find((x) => x.id === v)
  const blad = <>{rod}{h ? <><h2>{h.n}</h2>{h.l && <p className="latina">{h.l}</p>}<Mal>{h.x}</Mal></> : <>
    <h2>Þarmarnir hafa eigið taugakerfi</h2><p className="latina">systema nervosum entericum</p>
    <Mal>Í veggnum eru um 170 milljónir taugafrumna, litlu færri en í mænunni. Þær liggja í neti frá vélinda að endaþarmsopi. <H b="Gu 755" r={['michel22', 'pavlov25', 'bahney17']} /></Mal>
    <Mal>Þess vegna geta þarmarnir hreyft sig og seytt án þess að heilinn segi þeim til. Hann getur þó hert á þeim eða hægt á. <H b="Gu 755" /></Mal>
    <Mal className="smatt">Smelltu á nafn til að sjá hvað það gerir.</Mal></>}</>
  return <Leiksvid {...ramma} stadur={NAFN} lykill={`tharm-${v}`} blad={blad}>
    <Strigi horn={KH} hlidrun={0.12} min={4} max={50} ljomi={0.26} lysing="Meltingarvegurinn með glóandi tauganeti í veggnum, flökkutaug og driftaugum"><Suspense fallback={null}>
      <Thraedir net={v === 'sef' || v === 'drif' ? 0.45 : 1} sef={v === 'drif' || v === 'net' ? 0.1 : 1} drif={v === 'sef' || v === 'net' ? 0.1 : 1} /><Nofn listi={merkt(STADIR, v)} onSmell={velja} jadar={60} />
    </Suspense></Strigi>
  </Leiksvid>
}

/* ---------- Taugaflækjurnar tvær ---------- */
const FH: Horn = { fra: [1, 1.6, MJO ? 27 : 20.5], a: [0.5, 0.1, 0] }
const LOG: Stadur[] = [
  { id: 'hala', n: 'Hála', l: 'serosa', p: VEGGSTADIR.hala, hl: 1, x: <>Þunn og sleip himna yst. Hún lætur þarmana renna mjúklega í kviðarholinu. <H b="Gu 753; Gr 260" /></> },
  { id: 'lang', n: 'Langvöðvi', l: 'stratum longitudinale', p: VEGGSTADIR.lang, hl: 1, x: <>Þræðirnir liggja eftir endilöngu og stytta þarminn þegar þeir dragast saman. <H b="Gu 753" /></> },
  { id: 'my', n: 'Myenteric plexus', l: 'plexus myentericus', p: VEGGSTADIR.my, hl: 1, x: <>Hún liggur á milli vöðvalaganna tveggja og ræður því mestu um hreyfingarnar. Vanti hana á kafla verða þarmahreyfingar þar veikar eða engar, og innihaldið kemst ekki áfram. <H b="Gu 755, 756, 759" /></> },
  { id: 'hring', n: 'Hringvöðvi', l: 'stratum circulare', p: VEGGSTADIR.hring, hl: -1, x: <>Þræðirnir liggja utan um þarminn. Þeir mynda kreistið sem ýtir innihaldinu á undan sér. <H b="Gu 753, 759" /></> },
  { id: 'sub', n: 'Submucosal plexus', l: 'plexus submucosus', p: VEGGSTADIR.sub, hl: 1, x: <>Hún liggur rétt undir slímhúðinni og stýrir hverjum smábletti fyrir sig: hve mikið kemur út af vökva, hve mikið er sogið upp og hve mikið blóð kemur að. Boðin fær hún frá slímhúðinni sjálfri. <H b="Gu 755, 756" /></> },
  { id: 'slim', n: 'Slímhúð', l: 'tunica mucosa', p: VEGGSTADIR.slim, hl: 1, x: <>Innsta lagið, sem snertir fæðuna. Hér fer upptakan fram og héðan berast boð til flækjunnar fyrir neðan. <H b="Gu 753, 756" /></> },
]
const HEITI: Record<Flaekja, string> = { my: 'Þessi hreyfir', sub: 'Þessi stýrir vökvanum' }
function Flaekjur({ ramma, rod }: Kaflagerd) {
  const [v, velja, setV] = useVal(), h = LOG.find((x) => x.id === v), f = v === 'my' || v === 'sub' ? v : null
  const blad = <>{rod}{h ? <><h2>{f ? HEITI[f] : h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x}</Mal></> : <><h2>Tvær flækjur, tvö verk</h2>
    <Mal>Netið er í tveimur lögum í veggnum. Það ytra er á milli vöðvanna og hreyfir þarminn. Það innra er við slímhúðina og stýrir seyti og blóðflæði. <H b="Gu 755" /></Mal></>}
    <Takkar merki="Taugaflækja" kostir={[['my', 'Myenteric plexus'], ['sub', 'Submucosal plexus']]} gildi={f} velja={(k) => setV(k === v ? null : k)} />
    <Mal className="smatt">Lögunum er flett hverju af öðru svo sjáist í þau öll. Í þarminum liggja þau þétt saman alla leiðina.</Mal></>
  return <Leiksvid {...ramma} stadur={NAFN} lykill={`tharm-fl-${v}`} blad={blad}>
    <Strigi horn={FH} hlidrun={0.12} min={4} max={44} ljomi={0.24} lysing="Þarmaveggurinn með lögunum flettum hverju af öðru og taugaflækjunum tveimur"><Suspense fallback={null}>
      <Veggur v={f} /><Nofn listi={merkt(LOG, v)} onSmell={velja} jadar={50} />
    </Suspense></Strigi>
  </Leiksvid>
}

/* ---------- Tengslin við heilann ---------- */
type St = 'tengt' | 'ro' | 'drif' | 'klippt'
const ST: Record<St, { t: string; sef: 0 | 1; dr: 0 | 1; flokku: 0 | 1 | 2; drift: 0 | 1 | 2; h: string; x: ReactNode }> = {
  tengt: { t: 'Tengt', sef: 0, dr: 0, flokku: 2, drift: 1, h: 'Heilinn stillir hraðann', x: <>Flökkutaugin herðir á þörmunum og driftaugarnar hægja á þeim. Báðar vinna mest í gegnum tauganetið í veggnum, sem sér um hreyfinguna sjálfa. <H b="Gu 755, 757" /></> },
  ro: { t: 'Ró', sef: 0, dr: 0, flokku: 2, drift: 0, h: 'Flökkutaugin herðir á', x: <>Eftir máltíð er rólegt og sefið ræður. Netið verður virkara í heild og maturinn fer hraðar í gegn. <H b="Gu 735, 757" /></> },
  drif: { t: 'Sterkt drif', sef: 0, dr: 0, flokku: 1, drift: 2, h: 'Driftaugarnar geta stöðvað allt', x: <>Drifið hemur frumurnar í netinu. Sé það mjög sterkt kemst maturinn ekkert áfram á meðan. <H b="Gu 757" /></> },
  klippt: { t: 'Báðar klipptar', sef: 1, dr: 1, flokku: 0, drift: 0, h: 'Bitinn heldur samt áfram', x: <>Netið finnur sjálft að veggurinn teygist og kreistir fyrir aftan bitann. En án flökkutaugarinnar vantar tóninn. Þá hægir á öllu og hægðatregða getur fylgt. <H b="Gu 737, 755, 759" /></> },
}
const TH: Horn = { fra: [0, 2.6, 31], a: [0, 2.2, 0] }
function Tengslin({ ramma, rod }: Kaflagerd) {
  const G = useRef<Heimur>(null as unknown as Heimur), [v, setV] = useState<St>('tengt'), ny = useNytt(), T = ST[v]
  const setja = (k: St) => { const g = G.current, s = ST[k]; g.sef.mark = s.sef; g.drift.mark = s.dr; g.s.flokku = s.flokku; g.s.drift = s.drift; setV(k) }
  if (!G.current) { const g = nyrHeimur(); g.fasi = 'tengja'; g.s.flokku = 2; g.s.drift = 1; G.current = g }
  const blad = <>{rod}<h2>{T.h}</h2><Mal>{T.x}</Mal>
    <Takkar merki="Taugarnar" kostir={(Object.keys(ST) as St[]).map((k) => [k, ST[k].t])} gildi={v} velja={setja} />
    <Maelar merki={[['Hraði í þörmum', '#7fe0b0']]} f={() => [[Math.min(1, netHradi(G.current.s) / 1.8)]]} />
    </>
  return <Leiksvid {...ramma} stadur={NAFN} lykill={`tharm-teng-${v}`} blad={blad}>
    <Strigi horn={TH} hlidrun={0.12} ljomi={0.3} min={12} max={60} lysing="Opinn þarmur með taugaflækjum í veggnum og tveimur taugum að heilanum"><Suspense fallback={null}>
      <Tharmasena G={G.current} lodrett={ny} leikur={false} fela={false} onLok={() => {}} onKlippa={() => {}} />
    </Suspense></Strigi>
  </Leiksvid>
}

export default function Tharmakerfi({ ramma }: { ramma: Rammi }) {
  const [k, setK] = useState<Kafli>(() => undirslod(['kynning', 'flaekjur', 'tengslin'] as const, 'kynning')), rod = <Takkar merki="Sýn á kaflana" kostir={KAFLAR} gildi={k} velja={setK} />
  if (k === 'flaekjur') return <Flaekjur ramma={ramma} rod={rod} />
  if (k === 'tengslin') return <Tengslin ramma={ramma} rod={rod} />
  return <Kynning ramma={ramma} rod={rod} />
}
