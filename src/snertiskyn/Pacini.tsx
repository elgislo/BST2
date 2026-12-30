import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, MJO, ror, Sledi, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'

interface Astand {
  /** Ytri þrýstingur sem notandi beitir (0–1). */
  thryst: number
  /** Raunveruleg aflögun á miðþræðinum (0–1). */
  aflog: number
  /** Viðtakaspenna (0–1, þar sem 0.28 er þröskuldur). */
  spenna: number
  /** Innri vökvaþrýstingur í hylkinu sem jafnast út á örfáum hundraðshlutum úr sekúndu. */
  vokvi: number
  /** Hæg raf-aðlögun (accommodation) þegar hylkið er fjarlægt. */
  lokun: number
}

const HORN: Horn = {
  fra: MJO ? [1.2, 2.2, 13.8] : [2.2, 1.9, 10.6],
  a: MJO ? [0.1, -0.4, 0] : [0.3, 0, 0],
}

/** Sniðinn Pacini-nemi: lagskipt hylki, ómyelaður endi, fyrsti Ranvier-hnútur og mýelínslíður. */
function PaciniSena({ hylki, stutt, gildi }: { hylki: boolean; stutt: boolean; gildi: number }) {
  const A = useRef<Astand>({ thryst: 0, aflog: 0, spenna: 0, vokvi: 0, lokun: 0 })
  const korn = useRef<THREE.Group>(null)
  const lag = useRef<THREE.Group>(null)
  const oddur = useRef<THREE.Mesh>(null)
  const kjarna = useRef<THREE.Mesh>(null)
  const [puls, setPuls] = useState(0)
  const pRef = useRef(0)

  const efni = useMemo(() => ({
    lag1: vefjaefni({ a: '#f0b878', b: '#b87638', tid: 2.0, hryf: 0.01, gljai: 0.55, gegn: 0.32 }),
    lag2: vefjaefni({ a: '#f6cb8e', b: '#c48644', tid: 2.2, hryf: 0.01, gljai: 0.55, gegn: 0.42 }),
    lag3: vefjaefni({ a: '#fce0a8', b: '#d49a52', tid: 2.4, hryf: 0.01, gljai: 0.55, gegn: 0.54 }),
    taug: vefjaefni({ a: '#ffd87a', b: '#c49238', tid: 3.0, hryf: 0.012, gljai: 0.42 }),
    myelin: vefjaefni({ a: '#88c4e8', b: '#4a80a8', tid: 2.6, hryf: 0.01, gljai: 0.55 }),
    hnappur: vefjaefni({ a: '#ff7060', b: '#c23a2c', tid: 2.0, hryf: 0.01, gljai: 0.4 }),
  }), [])

  useEffect(() => () => { Object.values(efni).forEach((m) => m.dispose()) }, [efni])

  // Taugasími út úr korninu
  const simi = useMemo(() => ror([[0.55, 0, 0], [1.6, 0, 0], [3.2, -0.05, 0], [4.6, -0.1, 0]], 0.14, 48, 12), [])

  // Hálfskorin kúlulög (phiLength = Math.PI * 1.35 svo við sjáum beint inn í miðjuna!)
  const logGeo = useMemo(() => [1.52, 1.24, 0.96, 0.68].map((r) => new THREE.SphereGeometry(r, 32, 22, 0.35, Math.PI * 1.38)), [])

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const S = A.current
    const mark = stutt ? 0.92 : gildi
    S.thryst += (mark - S.thryst) * Math.min(1, dt * 16)

    if (hylki) {
      // Vökvinn í hylkinu jafnar út kyrran þrýsting á örfáum hundraðshlutum úr sekúndu.
      const breyting = S.thryst - S.vokvi
      S.vokvi += breyting * Math.min(1, dt * 5.2)
      S.aflog = Math.min(1, Math.abs(breyting) * 2.2)
      S.lokun += (0 - S.lokun) * Math.min(1, dt * 4)
    } else {
      // Án hylkis þrýstist taugaendinn beint og aðlagast miklu hægar (accommodation).
      S.vokvi = S.thryst
      S.lokun += ((S.thryst > 0.15 ? 0.45 : 0) - S.lokun) * Math.min(1, dt * 0.65)
      S.aflog = Math.max(0, S.thryst * (1 - S.lokun))
    }

    // Viðtakaspenna hækkar hratt í fyrstu en jafnast svo út við háan styrk (Gu 561–562)
    const sp = Math.min(1, Math.pow(S.aflog, 0.62) * 1.08)
    S.spenna += (sp - S.spenna) * Math.min(1, dt * 18)

    // Þrýstist frá toppi niður á hylkið
    if (oddur.current) oddur.current.position.y = 2.05 - S.thryst * 0.62
    if (lag.current) {
      const k = 1 - 0.18 * S.thryst
      lag.current.scale.set(1.38 * (1 + 0.1 * S.thryst), 0.92 * k, 0.92)
    }
    if (kjarna.current) {
      const d = 1 - 0.24 * S.aflog
      kjarna.current.scale.set(1 + 0.08 * S.aflog, d, 1)
    }

    // Litur ómyelaða endans glóir þegar Na+ streymir inn
    efni.taug.emissive.set('#ff9040')
    efni.taug.emissiveIntensity = 0.06 + S.spenna * 0.95

    // Boðtíðni (yfir þröskuldi 0.25)
    const bod = S.spenna > 0.25 ? Math.round(((S.spenna - 0.25) / 0.75) * 2.8 * 4) / 4 : 0
    if (bod !== pRef.current) { pRef.current = bod; setPuls(bod) }

    // Uppfæra mæla í DOM án endurteikningar
    const eSp = document.getElementById('pac-spenna')
    const eBod = document.getElementById('pac-bod')
    const mv = Math.round(-70 + S.spenna * 85)
    if (eSp) {
      eSp.style.left = `calc(${Math.min(96, S.spenna * 94)}% - 5px)`
      eSp.style.background = S.spenna > 0.25 ? '#ff8a50' : '#7fe0b0'
    }
    if (eBod) {
      eBod.style.left = `calc(${Math.min(96, (S.spenna > 0.25 ? (S.spenna - 0.25) / 0.75 : 0) * 94)}% - 5px)`
      eBod.style.background = S.spenna > 0.25 ? '#ffd45a' : '#6c5a66'
    }
    const eMv = document.getElementById('pac-mv')
    if (eMv) eMv.textContent = `${mv} mV`
  })

  return (
    <group ref={korn} position={[-0.75, 0, 0]}>
      {/* Þrýstipinni ofan á kornið */}
      <mesh ref={oddur} position={[-0.55, 2.05, 0]} material={efni.hnappur} raycast={() => null}>
        <capsuleGeometry args={[0.24, 0.7, 10, 20]} />
      </mesh>

      {/* Lagskipta hylkið (hægt að taka af) */}
      {hylki && (
        <group ref={lag} position={[-0.45, 0, 0]} scale={[1.38, 0.92, 0.92]}>
          {logGeo.map((geo, i) => (
            <mesh key={i} geometry={geo} material={i === 0 ? efni.lag1 : i === 1 ? efni.lag2 : efni.lag3} renderOrder={4 - i} raycast={() => null} />
          ))}
        </group>
      )}

      {/* Ómyelaður taugaendi í miðju kornsins */}
      <mesh ref={kjarna} position={[-0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={efni.taug} raycast={() => null}>
        <capsuleGeometry args={[0.17, 1.7, 10, 20]} />
      </mesh>

      {/* Fyrsti Ranvier-hnúturinn (inni í hylkinu, Gu 561) og mýelínslíður */}
      <mesh position={[0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={efni.myelin} raycast={() => null}>
        <capsuleGeometry args={[0.22, 0.62, 10, 18]} />
      </mesh>
      <mesh position={[1.35, 0, 0]} material={efni.taug} raycast={() => null}>
        <sphereGeometry args={[0.16, 16, 14]} />
      </mesh>
      <mesh position={[2.22, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={efni.myelin} raycast={() => null}>
        <capsuleGeometry args={[0.22, 1.1, 10, 18]} />
      </mesh>
      <mesh position={[3.05, 0, 0]} material={efni.taug} raycast={() => null}>
        <sphereGeometry args={[0.16, 16, 14]} />
      </mesh>
      <mesh position={[3.9, -0.05, 0]} rotation={[0, 0, Math.PI / 2]} material={efni.myelin} raycast={() => null}>
        <capsuleGeometry args={[0.22, 1.05, 10, 18]} />
      </mesh>

      {/* Boðspennur sem hlaupa eftir mýelaða símanum */}
      <Aed geo={simi} litur="#ffd87a" dokk="#7a5a24" ljos="#fff7b0" puls={puls} hradi={2.2} />

      {/* Natríumjónir (Na+) sem streyma inn þegar himnan teygist */}
      <Natrium A={A} />

      <Merki position={[-0.55, 2.35, 0]} hlid={-70} texti="Þrýstingur" flokkur="lina" />
      {hylki && <Merki position={[0.7, 1.15, 0.6]} hlid={90} texti="Lagskipt hylki" flokkur="lina" />}
      <Merki position={[-0.75, -0.25, 0.2]} hlid={-85} texti="Ómyelaður endi (Na⁺ inn)" flokkur="lina" />
      <Merki position={[1.35, 0.32, 0]} hlid={60} texti="Fyrsti Ranvier-hnútur" flokkur="lina" />
      <Merki position={[2.45, -0.35, 0]} hlid={85} texti="Mýelínslíður (Aβ)" flokkur="lina" />
    </group>
  )
}

function Natrium({ A }: { A: RefObject<Astand> }) {
  const N = 85
  const u = useMemo(() => Float32Array.from({ length: N }, () => -1), [])
  const w = useMemo(() => new THREE.Vector3(), [])
  return (
    <Agnir
      n={N}
      litur="#6cf0ff"
      r={0.055}
      ljos={0.9}
      f={(i, t, o, dt) => {
        const ang = slembi(i, 1) * Math.PI * 2
        const x0 = -1.25 + slembi(i, 2) * 1.4
        const rad = 0.58 + slembi(i, 3) * 0.45
        const y0 = Math.sin(ang) * rad + 0.08 * Math.sin(t * 1.4 + i)
        const z0 = Math.cos(ang) * rad * 0.65
        if (u[i] < 0) {
          o.position.set(x0, y0, z0)
          o.scale.setScalar(0.65)
          if (Math.random() < dt * A.current!.aflog * 4.5) u[i] = 0
          return
        }
        u[i] += dt * 1.8
        if (u[i] > 1) { u[i] = -1; o.scale.setScalar(0); return }
        const s = u[i]
        if (s < 0.45) {
          o.position.set(x0, y0, z0).lerp(w.set(x0, 0, 0), s / 0.45)
        } else {
          // Staðbundinn rafstraumur leitar í átt að fyrsta Ranvier-hnútnum
          o.position.set(THREE.MathUtils.lerp(x0, 1.35, (s - 0.45) / 0.55), 0, 0)
        }
        o.scale.setScalar(s > 0.85 ? (1 - s) / 0.15 : 1.1)
      }}
    />
  )
}

export default function Pacini({ ramma }: { ramma: Rammi }) {
  const [hylki, setHylki] = useState<'a' | 'af'>('a')
  const [stutt, setStutt] = useState(false)
  const [gildi, setGildi] = useState(0)

  const a = hylki === 'a'
  const blad = (
    <>
      <h2>{a ? 'Hvernig þrýstingur verður að rafboði' : 'Hvað ef hylkið vantar?'}</h2>
      <Mal>
        {a
          ? <>Kornið nemur snögga snertingu og titring. Þegar þrýst er á Pacini-kornið aflögar krafturinn miðþráðinn. Jónagöng opnast, natríum (Na⁺) streymir inn og myndar viðtakaspennu. Fari hún yfir þröskuld kvikna boðspennur við fyrsta Ranvier-hnútinn inni í korninu. <H b="Gu 561, 572" /></>
          : <>Þá er enginn vökvi til að jafna út kyrran þrýsting. Neminn heldur áfram að senda boð þótt ekkert breytist, og viðtakaspennan helst mun lengur áður en natríumgöngin sjálf dofna smám saman. <H b="Gu 561, 562" /></>}
      </Mal>

      <div className="lifrarmaelar">
        <div>
          <span>Viðtakaspenna <b id="pac-mv">−70 mV</b></span>
          <i><em style={{ left: '25%', right: '72%' }} /><u id="pac-spenna" style={{ left: '0%', background: '#7fe0b0' }} /></i>
        </div>
        <div>
          <span>Boðtíðni eftir Aβ-síma</span>
          <i><u id="pac-bod" style={{ left: '0%', background: '#6c5a66' }} /></i>
        </div>
      </div>

      <div className="takkar">
        <button
          type="button"
          className="adal"
          onPointerDown={() => setStutt(true)}
          onPointerUp={() => setStutt(false)}
          onPointerLeave={() => setStutt(false)}
          onPointerCancel={() => setStutt(false)}
          onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); setStutt(true) } }}
          onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') setStutt(false) }}
        >
          {stutt ? 'Haldið niðri…' : 'Þrýsta og halda'}
        </button>
        <button type="button" onClick={() => setHylki(a ? 'af' : 'a')}>{a ? 'Hvað ef hylkið vantar?' : 'Setja hylkið aftur á'}</button>
      </div>
      <Sledi n="Þrýstingur" min={0} max={1} v={stutt ? 0.92 : gildi} set={(v) => { setStutt(false); setGildi(v) }} />

      <Mal className="smatt">
        {a
          ? <>Prófaðu að halda takkanum niðri: kornið skýtur við fyrstu snertingu, þagnar á örfáum hundraðshlutum úr sekúndu þegar vökvinn dreifir sér, og skýtur aftur þegar þú sleppir. <H b="Gu 562, 563" /></>
          : <>Þetta sýnir tvenns konar aðlögun: fyrst hraða vélræna jöfnun í hylkinu og síðan hægari rafaðlögun í sjálfum taugaendanum. <H b="Gu 562" /></>}
      </Mal>
    </>
  )

  return (
    <Leiksvid {...ramma} stadur="Frá þrýstingi í rafboð" lykill={`${hylki}${stutt}`} blad={blad}>
      <Strigi horn={HORN} hlidrun={0.12} min={4} max={24} ljomi={0.32} lysing="Sniðið Pacini-korn þar sem þrýstingur opnar natríumgöng og vekur boðspennur">
        <PaciniSena hylki={a} stutt={stutt} gildi={gildi} />
      </Strigi>
    </Leiksvid>
  )
}
