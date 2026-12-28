/** Dul: Kynning, Jafnvægið, Viðtakarnir og Þegar þú stendur upp. */
import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { LIFF, Taugalikami } from '../heili/Senur'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Nofn, type Nafn } from '../svid/Nofn'
import { Maelar } from '../utkirtlar/Maelar'
import { LIKAMI, Likamskafli, type Kaflagerd, type Stadur } from './Dulkaflar'
import { DRIFL, NEMASTADIR, nyttUppris, reisa, SEFL, Tonaed, Tonhjarta, Upprisan, upprisSkref, type Uppris } from './Dulsenur'

type Kafli = 'kynning' | 'jafnvaegi' | 'vidtakar' | 'upp'
const KAFLAR: [Kafli, string][] = [['kynning', 'Kynning'], ['jafnvaegi', 'Jafnvægið'], ['vidtakar', 'Viðtakarnir'], ['upp', 'Þegar þú stendur upp']], NAFN = 'Dul'

/* ---------- Kynning ---------- */
const STADIR: Stadur[] = [
  { id: 'undir', n: 'Undirstúka', l: 'hypothalamus', p: [0, 6.85, 0.02], hl: -1, x: <>Hún stýrir stöðvunum í heilastofninum og tengir líðan við líkamann. Þess vegna slær hjartað hraðar þegar þér bregður, þótt þú sitjir kyrr. <H b="Gu 738, 739" /></> },
  { id: 'stofn', n: 'Heilastofn', l: 'truncus encephali', p: [0, 6.5, -0.14], hl: 1, x: <>Hér eru stöðvarnar sem halda blóðþrýstingi, hjartslætti og öndun í lagi. Rofni sambandið neðan við mænukylfuna fellur blóðþrýstingurinn niður fyrir helming af því sem eðlilegt er. <H b="Gu 739" /></> },
  { id: 'drif', n: 'Drif', l: 'pars sympathica', p: [0.27, 4.7, -0.3], hl: 1, x: <>Kemur úr miðhluta mænunnar og ræður mestu í átökum. Hnoðin eru við hrygginn. <H b="Gu 729, 739" /></> },
  { id: 'sef', n: 'Sef', l: 'pars parasympathica', p: [-0.24, 5.2, 0.09], hl: -1, x: <>Kemur úr heilastofni og spjaldhluta mænunnar og ræður mestu í ró. Hnoðin eru í líffærunum eða við þau. <H b="Gu 730, 731" /></> },
  { id: 'liff', n: 'Líffærin', p: [-0.55, 2.8, 0.55], hl: -1, x: <>Dultaugar stýra hjartavöðva, sléttum vöðvum og kirtlum. Flest líffærin fá þræði úr báðum kerfunum, en yfirleitt ræður annað þeirra meiru. <H b="Gr 38; Gu 735" /></> },
]
const heild = <><h2>Það sem gengur af sjálfu sér</h2><p className="latina">systema nervosum autonomicum</p>
  <Mal>Dultaugakerfið stýrir því sem þú þarft ekki að hugsa um: blóðþrýstingi, hjartslætti, meltingu, svita og líkamshita. Það bregst við á fáeinum sekúndum. <H b="Gu 729" /></Mal>
  <Mal>Það skiptist í drif og sef. Drifið býr þig undir átök og sefið sér um hvíld og meltingu. <H b="Gu 729, 735, 739" /></Mal>
  <ul className="lykill i-rod"><li><i style={{ background: '#ff6a4a' }} />Drif</li><li><i style={{ background: SEFL }} />Sef</li></ul>
  <Mal className="smatt">Smelltu á nafn til að sjá hvað það gerir.</Mal></>

/* ---------- Jafnvægið ---------- */
type Hj = 'hvild' | 'atok' | 'ro' | 'an'
const HJ: Record<Hj, { t: string; drif: number; sef: number; takt: number; klippt?: boolean; h: string; x: ReactNode }> = {
  hvild: { t: 'Hvíld', drif: 0.3, sef: 0.5, takt: 70, h: 'Bæði kerfin eru alltaf í gangi', x: <>Líka í hvíld fara boð eftir báðum taugunum. Þessi stöðuga virkni heitir tónn. Vegna hans getur hvor taug bæði aukið áhrif sín og dregið úr þeim. <H b="Gu 111, 737" /></> },
  atok: { t: 'Átök', drif: 1, sef: 0.12, takt: 150, h: 'Drifið eykst og sefið dregur sig í hlé', x: <>Drifið getur hækkað hjartsláttinn úr 70 í 180 til 200 slög á mínútu hjá ungu fólki. Um leið fækkar boðunum í flökkutauginni, svo ekkert haldi aftur af hjartanu. <H b="Gu 111, 204" /></> },
  ro: { t: 'Ró', drif: 0.12, sef: 1, takt: 50, h: 'Flökkutaugin heldur aftur af hjartanu', x: <>Hún hægir á slættinum svo hjartað hvílist á milli átaka. Verði boðin mjög sterk getur hjartað stöðvast í nokkrar sekúndur. <H b="Gu 111, 735" /></> },
  an: { t: 'Án flökkutaugar', drif: 0.3, sef: 0, takt: 115, klippt: true, h: 'Hjartað hraðar á sér þótt drifið breytist ekki', x: <>Bremsan er farin og slátturinn hækkar strax. Í hundum fór hann upp í 160 og var enn of hár eftir hálft ár. Þetta sýnir að sefið er að verki allan daginn. <H b="Gu 737" /></> },
}
type Ae = 'hvild' | 'meira' | 'minna'
const AE: Record<Ae, { t: string; drif: number; vidd: number; h: string; x: ReactNode }> = {
  hvild: { t: 'Venjulegt', drif: 0.42, vidd: 0.5, h: 'Æðin er alltaf hálfþrengd', x: <>Fæstar æðar fá sefþræði, svo hér er ekkert tog á milli. Drifið sér um þetta eitt og heldur slagæðlingum í um helmingi af mestu vídd. <H b="Gu 735, 737" /></> },
  meira: { t: 'Meira drif', drif: 1, vidd: 0.12, h: 'Æðin þrengist', x: <>Vöðvinn í veggnum herpist og blóðið kemst verr í gegn. Þegar þetta gerist víða í einu hækkar blóðþrýstingurinn. <H b="Gu 205, 735, 737" /></> },
  minna: { t: 'Minna drif', drif: 0.06, vidd: 1, h: 'Æðin víkkar', x: <>Það þarf enga aðra taug til að víkka æðina. Það dugar að slaka á drifinu. Væri enginn tónn fyrir gæti drifið aðeins þrengt æðar, aldrei víkkað þær. <H b="Gu 737" /></> },
}
const HJH = { fra: [1.5, 2.6, MJO ? 24 : 17] as P3, a: [0.4, 1, 0] as P3 }, AEH = { fra: [3, 4.2, MJO ? 27 : 18] as P3, a: [0.2, 0.6, 0] as P3 }
const HJN: Nafn[] = [{ id: 'sef', p: [-2.3, 3.8, 0.75], texti: 'Flökkutaug (sef)', hlid: -1 }, { id: 'drif', p: [2.7, 1.5, 0.85], texti: 'Driftaug', hlid: 1 }, { id: 'hj', p: [1.2, -1.4, 1.2], texti: 'Hjarta', hlid: 1 }]
const AEN: Nafn[] = [{ id: 'drif', p: [3.6, 3.3, 1], texti: 'Driftaug', hlid: 1 }, { id: 'vo', p: [2.8, -1.4, 1.7], texti: 'Hringvöðvi', hlid: 1 }, { id: 'bl', p: [-3.6, 0, 0.6], texti: 'Blóðið', hlid: -1 }]
function Jafnvaegi({ ramma, rod }: Kaflagerd) {
  const [hv, setHv] = useState<'hjarta' | 'aed'>('hjarta'), [hj, setHj] = useState<Hj>('hvild'), [ae, setAe] = useState<Ae>('hvild'), h = HJ[hj], a = AE[ae], erH = hv === 'hjarta', T = erH ? h : a
  const blad = <>{rod}<Takkar merki="Líffæri" kostir={[['hjarta', 'Hjartað'], ['aed', 'Æðarnar']]} gildi={hv} velja={setHv} />
    <h2>{T.h}</h2><Mal>{T.x}</Mal>
    {erH ? <Takkar merki="Ástand" kostir={(Object.keys(HJ) as Hj[]).map((k) => [k, HJ[k].t])} gildi={hj} velja={setHj} /> : <Takkar merki="Drif" kostir={(Object.keys(AE) as Ae[]).map((k) => [k, AE[k].t])} gildi={ae} velja={setAe} />}
    <Maelar key={hv} merki={erH ? [['Drif', DRIFL], ['Sef', SEFL]] : [['Drif', DRIFL], ['Vídd æðar', '#ff7a8a']]} f={() => (erH ? [[h.drif], [h.sef]] : [[a.drif], [a.vidd]])} /></>
  return <Leiksvid {...ramma} stadur={NAFN} lykill={`dul-jafn-${hv}-${hj}-${ae}`} blad={blad}>
    <Strigi key={hv} horn={erH ? HJH : AEH} hlidrun={0.12} min={5} max={44} ljomi={0.24} lysing={erH ? 'Hjarta með flökkutaug og driftaug' : 'Slagæðlingur með hringvöðva og driftaug'}><Suspense fallback={null}>
      {erH ? <Tonhjarta drif={h.drif} sef={h.sef} takt={h.takt} klippt={!!h.klippt} /> : <Tonaed drif={a.drif} vidd={a.vidd} />}
      <Nofn listi={erH ? HJN : AEN} jadar={40} />
    </Suspense></Strigi>
  </Leiksvid>
}

/* ---------- Viðtakarnir ---------- */
type Vid = 'a1' | 'b1' | 'b2' | 'm' | 'n'
const VID: Record<Vid, { n: string; h: string; l: string; x: ReactNode; o: [string, string][]; auka?: Nafn[] }> = {
  a1: { n: 'α1', h: 'α1 herpir', l: 'Noradrenalín og adrenalín', x: <>Hann dregur sléttan vöðva saman. Æðar þrengjast svo blóðþrýstingurinn haldist, og hringvöðvar loka fyrir magann og blöðruna. <H b="Gu 733; GG 178, 179" /></>, o: [['auga', 'Sjáaldur víkkar'], ['magi', 'Hringvöðvar herpast'], ['bladra', 'Hringvöðvi lokast']], auka: [{ id: 'aedar', p: [0.1, 1.35, 0.5], texti: 'Æðar þrengjast', hlid: -1 }] },
  b1: { n: 'β1', h: 'β1 er í hjartanu', l: 'Noradrenalín og adrenalín', x: <>Hann hraðar slættinum og eykur kraftinn. Þess vegna hægja lyf sem loka honum á hjartanu og lækka blóðþrýsting. <H b="Gu 733; GG 178, 179" /></>, o: [['hjarta', 'Hjarta herðir á sér']] },
  b2: { n: 'β2', h: 'β2 slakar á', l: 'Aðallega adrenalín', x: <>Sléttur vöðvi slaknar og loftið kemst betur í lungun. Astmalyf nota einmitt þennan viðtaka til að opna berkjurnar. Í lifrinni losar hann sykur. <H b="Gu 733; RD 198; GG 178, 179" /></>, o: [['berkjur', 'Berkjur víkka'], ['lifur', 'Lifur losar sykur'], ['magi', 'Þarmar slakna'], ['bladra', 'Blöðruveggur slaknar']] },
  m: { n: 'Múskarín', h: 'Múskarínviðtakinn svarar sefinu', l: 'Asetýlkólín', x: <>Hann er á öllum líffærum sem sefið nær til. Hann hemur hjartað en örvar meltinguna. Svitakirtlarnir hafa hann líka þótt þeir heyri undir drifið. <H b="Gu 731, 733, 734" /></>, o: [['auga', 'Sjáaldur þrengist'], ['munnvatn', 'Munnvatn rennur'], ['hjarta', 'Hjarta hægir á sér'], ['berkjur', 'Berkjur þrengjast'], ['magi', 'Melting herðir á sér'], ['bladra', 'Blaðra tæmist'], ['sviti', 'Sviti sprettur fram']] },
  n: { n: 'Nikótín', h: 'Nikótínviðtakinn ber boðið áfram', l: 'Asetýlkólín', x: <>Hann er í öllum taugahnoðum, bæði í drifi og sefi, og færir boðið yfir á seinni frumuna. Lokist hann stöðvast bæði kerfin í einu. Hann er líka í vöðvunum sem þú stýrir með viljanum. <H b="Gu 731, 733" /></>, o: [['merg', 'Mergur losar adrenalín']], auka: [{ id: 'hnod', p: [0.27, 5, -0.24], texti: 'Taugahnoð', hlid: 1 }, { id: 'vodvi', p: [1.98, 3.14, 0.15], texti: 'Beinagrindarvöðvi', hlid: 1 }] },
}
function Vidtakar({ ramma, rod }: Kaflagerd) {
  const [v, setV] = useState<Vid | null>(null), V = v && VID[v]
  const hopur = useMemo(() => (v ? VID[v].o.map(([k]) => k) : Object.keys(LIFF)), [v]), synd = useMemo(() => (v === 'n' ? { drift: 0.5, sef: 0.5 } : {}), [v])
  const listi = useMemo<Nafn[]>(() => (V ? [...V.o.map(([k, texti]): Nafn => ({ id: k, p: LIFF[k].o, texti, hlid: LIFF[k].hl })), ...(V.auka ?? [])] : []), [V])
  const blad = <>{rod}<h2>{V ? V.h : 'Viðtakinn ræður svarinu'}</h2>{V && <p className="latina">{V.l}</p>}
    <Mal>{V ? V.x : <>Sama adrenalínið víkkar berkjurnar og þrengir æðar í kviðnum. Boðefnið er eitt en viðtakarnir ólíkir, og það er viðtakinn sem segir frumunni hvað hún á að gera. Þess vegna er hægt að búa til lyf sem hafa mest áhrif á sum líffæri. <H b="Gu 733; GG 178" /></>}</Mal>
    <Takkar merki="Viðtaki" kostir={(Object.keys(VID) as Vid[]).map((k) => [k, VID[k].n])} gildi={v} velja={(k) => setV(k === v ? null : k)} />
    <Mal className="smatt">{V ? <>Tveir eru ekki á myndinni. α2 er meðal annars á taugaendanum sjálfum og dregur úr losuninni. β3 er á fituvef og losar fitu. <H b="Gu 733; RD 197, 199" /></> : 'Veldu viðtaka til að sjá hvar hann er og hvað hann gerir þar.'}</Mal></>
  return <Leiksvid {...ramma} stadur={NAFN} lykill={`dul-vid-${v}`} blad={blad}>
    <Strigi horn={LIKAMI} hlidrun={0.12} min={5} max={60} ljomi={0.26} lysing="Líkami þar sem líffærin með valda viðtakanum lýsast upp"><Suspense fallback={null}>
      <Taugalikami synd={synd} valid={null} stada={null} svar={false} merki={false} hopur={hopur} />{listi.length > 0 && <Nofn key={v} listi={listi} jadar={60} />}
    </Suspense></Strigi>
  </Leiksvid>
}

/* ---------- Þegar þú stendur upp ---------- */
const UPP: [string, ReactNode][] = [
  ['Þú liggur', <>Hjartað er í sömu hæð og heilinn og blóðið berst auðveldlega upp í höfuð. Þrýstingsnemar í hálsslagæðunum og ósæðarboganum senda stöðugt boð til mænukylfunnar um þrýstinginn. <H b="Gu 205, 206" /></>],
  ['Blóðið sígur niður í fætur', <>Þyngdaraflið heldur blóðinu eftir neðan við hjartað. Minna berst til baka og þrýstingurinn í höfðinu fellur. <H b="Gu 173, 207" /></>],
  ['Heilinn svarar strax', <>Nemarnir teygjast minna og senda færri boð. Mænukylfan dregur þá úr sefinu og eykur drifið. Hjartað slær hraðar og æðarnar þrengjast. <H b="Gu 206, 207" /></>],
  ['Þrýstingurinn helst', <>Þetta tekur bara andartak og þú tekur sjaldnast eftir því. Heilinn fær sitt blóð og þú stendur. <H b="Gu 205, 207" /></>],
  ['Heilinn fær of lítið blóð', <>Nemarnir þegja og enginn segir hjartanu að herða á sér. Þrýstingurinn í höfðinu helst lágur og þú getur misst meðvitund. <H b="Gu 207" /></>],
]
const uppn = (l: boolean): Nafn[] => [{ id: 'k', p: [0, 6.4, -0.2], texti: 'Mænukylfa', hlid: l ? -1 : 1 }, { id: 'h', p: NEMASTADIR[0], texti: 'Nemar í hálsslagæð', hlid: -1 }, { id: 'o', p: NEMASTADIR[2], texti: 'Nemar í ósæðarboga', hlid: l ? -1 : 1 }, { id: 'b', p: [-0.85, -5.6, 0], texti: 'Bláæðar í fótum', hlid: l ? 1 : -1 }], UPPNL = uppn(true), UPPNS = uppn(false)
/** Nöfnin fylgja líkamanum þegar hann rís, og textinn fylgir skrefunum. */
function Uppnofn({ s, liggur, set }: { s: React.RefObject<Uppris>; liggur: boolean; set: (n: number) => void }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => { reisa(g.current, s.current.hall); set(upprisSkref(s.current)) })
  return <group ref={g}>{!(liggur && MJO) && <Nofn key={String(liggur)} listi={liggur ? UPPNL : UPPNS} jadar={60} />}</group>
}
function Upp({ ramma, rod }: Kaflagerd) {
  const s = useRef<Uppris>(nyttUppris()), [k, setK] = useState(0), [nemar, setN] = useState(true), [h, x] = UPP[k]
  const nema = (v: boolean) => { setN(v); Object.assign(s.current, { nemar: v, upp: false, t: 0 }) }
  const blad = <>{rod}<h2>{h}</h2><Mal>{x}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => { const q = s.current; q.upp = !q.upp; q.t = 0 }}>{k ? 'Leggjast aftur' : 'Standa upp'}</button></div>
    <Takkar merki="Nemarnir" kostir={[['med', 'Með nemum'], ['an', 'Án nema']]} gildi={nemar ? 'med' : 'an'} velja={(v) => nema(v === 'med')} />
    <Maelar merki={[['Þrýstingur í höfði', '#ff7a8a'], ['Boð frá nemum', '#7fe0b0'], ['Drif', DRIFL]]} f={() => { const q = s.current; return [[0.8 * q.thryst], [q.nemar ? 0.75 * q.thryst ** 2 : 0], [q.drif]] }} />
    <Mal className="smatt">Viðbragðið er sýnt hægar en í líkamanum og mælarnir sýna aðeins stefnuna, ekki tölur.</Mal></>
  return <Leiksvid {...ramma} stadur={NAFN} lykill={`dul-upp-${k}-${nemar}`} blad={blad}>
    <Strigi horn={UPPH} hlidrun={0.12} min={8} max={70} ljomi={0.24} lysing="Líkami sem rís upp úr liggjandi stöðu, með þrýstingsnemum, taugum og bláæðum"><Suspense fallback={null}>
      <Upprisan s={s} /><Uppnofn s={s} liggur={!k} set={setK} />
    </Suspense></Strigi>
  </Leiksvid>
}
const UPPH = { fra: (MJO ? [2, 0, 56] : [4, 1, 38]) as P3, a: [0, -1, 0] as P3 }

export default function Dulkerfi({ ramma }: { ramma: Rammi }) {
  const [k, setK] = useState<Kafli>(() => undirslod(['kynning', 'jafnvaegi', 'vidtakar', 'upp'] as const, 'kynning')), rod = <Takkar merki="Sýn á kaflana" kostir={KAFLAR} gildi={k} velja={setK} />
  if (k === 'jafnvaegi') return <Jafnvaegi ramma={ramma} rod={rod} />
  if (k === 'vidtakar') return <Vidtakar ramma={ramma} rod={rod} />
  if (k === 'upp') return <Upp ramma={ramma} rod={rod} />
  return <Likamskafli ramma={ramma} rod={rod} stadur={NAFN} lykill="dul" stadir={STADIR} heild={heild} lysing="Líkami með drifi og sefi lýstu upp" synd={(v) => ({ drift: v === 'sef' ? 0.15 : 0.95, sef: v === 'drif' ? 0.15 : 0.95, maena: 0.3, heili: v === 'undir' || v === 'stofn' ? 0.7 : 0.32 })} />
}
