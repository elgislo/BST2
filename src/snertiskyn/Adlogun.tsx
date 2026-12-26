import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, MJO, ror, Sledi, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'

type Hamur = 'thrystingur' | 'titringur'

const HORN: Horn = {
  fra: MJO ? [1.2, 2.2, 14.8] : [2.4, 2.0, 12.6],
  a: MJO ? [0, 0.1, 0] : [0, 0.22, 0],
}

const NEMAR_R: { id: string; nafn: string; litur: string; dokk: string; ljos: string; x: number; y: number }[] = [
  { id: 'meissner', nafn: 'Meissner', litur: '#7cd4ff', dokk: '#2a5f80', ljos: '#d4f2ff', x: -1.65, y: 0.55 },
  { id: 'merkel', nafn: 'Merkel', litur: '#96f0b8', dokk: '#2d744d', ljos: '#d8ffe8', x: -0.55, y: 0.78 },
  { id: 'pacini', nafn: 'Pacini', litur: '#ffd28a', dokk: '#85591c', ljos: '#fff4c8', x: 0.55, y: -0.95 },
  { id: 'ruffini', nafn: 'Ruffini', litur: '#d69aff', dokk: '#5a3088', ljos: '#f2daff', x: 1.65, y: -0.55 },
]

function AdlogunSena({ hamur, stutt, hz }: { hamur: Hamur; stutt: boolean; hz: number }) {
  const probe = useRef<THREE.Mesh>(null)
  const hud = useRef<THREE.Mesh>(null)
  const S = useRef({ d: 0, vMeis: 0, vPac: 0, r: [0, 0, 0, 0] })
  const [puls, setPuls] = useState([0, 0, 0, 0])
  const pRef = useRef([0, 0, 0, 0])

  const efni = useMemo(() => ({
    yfir: vefjaefni({ a: '#d49a80', b: '#b47860', tid: 2.0, hryf: 0.01, gljai: 0.14 }),
    ledur: vefjaefni({ a: '#d89690', b: '#a86460', tid: 1.8, hryf: 0.012, gljai: 0.16, gegn: 0.72 }),
    pinni: vefjaefni({ a: '#ff7060', b: '#c23a2c', tid: 2.0, hryf: 0.01, gljai: 0.45 }),
    n: NEMAR_R.map((x) => vefjaefni({ a: x.litur, b: x.dokk, tid: 2.5, hryf: 0.012, gljai: 0.45 })),
  }), [])

  useEffect(() => () => {
    efni.yfir.dispose(); efni.ledur.dispose(); efni.pinni.dispose()
    efni.n.forEach((m) => m.dispose())
  }, [efni])

  const taugar = useMemo(() => NEMAR_R.map((n) => ror([[n.x, n.y - 0.18, 0.3], [n.x * 0.9, -1.65, 0.15], [n.x * 0.55, -2.55, 0]], 0.055, 36, 8)), [])

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const st = S.current
    const t = clock.elapsedTime

    let mark = 0
    if (hamur === 'thrystingur') {
      mark = stutt ? 1 : 0
    } else {
      // Sýnileg sveifla á pinnanum (hægt á háum tíðnum svo augað sjái hreyfinguna)
      const visHz = Math.min(14, 1.8 + Math.log2(hz / 2 + 1) * 1.6)
      mark = 0.45 + 0.35 * Math.sin(t * visHz * Math.PI * 2)
    }

    st.d += (mark - st.d) * Math.min(1, dt * 18)

    if (probe.current) probe.current.position.y = 2.05 - st.d * 0.65
    if (hud.current) hud.current.scale.y = 1 - st.d * 0.14

    if (hamur === 'thrystingur') {
      // Hraðaðlagandi nemar: bregðast bara við breytingu (Meissner ~0.4 s, Pacini ~0.08 s)
      const dMeis = st.d - st.vMeis
      st.vMeis += dMeis * Math.min(1, dt * 2.4)
      const dPac = st.d - st.vPac
      st.vPac += dPac * Math.min(1, dt * 7.0)

      st.r[0] = Math.min(1, Math.abs(dMeis) * 1.9)
      st.r[1] = Math.min(1, st.d * 0.88 + Math.abs(dMeis) * 0.3) // Merkel: fyrst sterkt, svo stöðugt (Gu 572)
      st.r[2] = Math.min(1, Math.abs(dPac) * 2.5)
      st.r[3] = Math.min(1, st.d * 0.92) // Ruffini: mjög hæg aðlögun (Gu 572)
    } else {
      // Titringur: Meissner 2–80 Hz (toppur ~30 Hz), Pacini 30–800 Hz (toppur ~250 Hz), Gu 572, 579
      const l = Math.log10(hz)
      const meis = Math.exp(-Math.pow((l - Math.log10(28)) / 0.52, 2))
      const pac = hz < 15 ? 0.05 : Math.exp(-Math.pow((l - Math.log10(240)) / 0.58, 2))
      const merk = hz < 20 ? 0.45 * (1 - hz / 25) : 0.08
      const ruff = 0.12
      st.r[0] += (meis - st.r[0]) * Math.min(1, dt * 8)
      st.r[1] += (merk - st.r[1]) * Math.min(1, dt * 8)
      st.r[2] += (pac - st.r[2]) * Math.min(1, dt * 8)
      st.r[3] += (ruff - st.r[3]) * Math.min(1, dt * 8)
    }

    let breytt = false
    const ny = [...pRef.current]
    for (let i = 0; i < 4; i++) {
      const v = st.r[i]
      efni.n[i].emissive.set(NEMAR_R[i].litur)
      efni.n[i].emissiveIntensity = 0.05 + v * 0.9
      const e = document.getElementById(`adl-${NEMAR_R[i].id}`)
      if (e) e.style.left = `calc(${Math.min(95, v * 93)}% - 5px)`
      const q = Math.round(v * 2.6 * 4) / 4
      if (q !== ny[i]) { ny[i] = q; breytt = true }
    }
    if (breytt) { pRef.current = ny; setPuls(ny) }
  })

  return (
    <group position={[0, 0.25, 0]}>
      {/* Þrýstifingur / titrari */}
      <mesh ref={probe} position={[0, 2.05, 0.2]} material={efni.pinni} raycast={() => null}>
        <capsuleGeometry args={[0.38, 0.85, 10, 22]} />
      </mesh>

      {/* Húðlag */}
      <mesh ref={hud} position={[0, 1.15, 0]} material={efni.yfir} raycast={() => null}>
        <boxGeometry args={[4.8, 0.42, 2.0]} />
      </mesh>
      <mesh position={[0, -0.35, 0]} material={efni.ledur} renderOrder={4} raycast={() => null}>
        <boxGeometry args={[4.8, 2.6, 1.96]} />
      </mesh>

      {/* Fjórir nemar hlið við hlið */}
      {NEMAR_R.map((n, i) => (
        <group key={n.id}>
          <mesh
            position={[n.x, n.y, 0.3]}
            scale={n.id === 'pacini' ? [1.25, 0.88, 0.88] : n.id === 'ruffini' ? [1.35, 0.65, 0.7] : n.id === 'merkel' ? [1.1, 0.5, 1.1] : [0.75, 1.25, 0.75]}
            material={efni.n[i]}
            raycast={() => null}
          >
            <sphereGeometry args={[0.3, 22, 16]} />
          </mesh>
          <Aed geo={taugar[i]} litur={n.litur} dokk={n.dokk} ljos={n.ljos} puls={puls[i]} hradi={1.9} />
          <Merki position={[n.x, n.y + (n.y > 0 ? 0.45 : -0.45), 0.35]} hlid={n.x < 0 ? -55 : 55} texti={n.nafn} flokkur="lina" />
        </group>
      ))}
    </group>
  )
}

export default function Adlogun({ ramma }: { ramma: Rammi }) {
  const [hamur, setHamur] = useState<Hamur>('thrystingur')
  const [stutt, setStutt] = useState(false)
  const [hz, setHz] = useState(200)

  const blad = (
    <>
      <Takkar merki="Prófun" kostir={[['thrystingur', 'Stöðugur þrýstingur'], ['titringur', 'Titringur (Hz)']]} gildi={hamur} velja={setHamur} />
      <h2>{hamur === 'thrystingur' ? 'Hvers vegna hættir þú að finna fötin?' : 'Ólíkir nemar nema ólíka tíðni'}</h2>
      <Mal>
        {hamur === 'thrystingur'
          ? <>Allir skynnemar aðlagast að einhverju leyti en mishratt. Hraðaðlagandi nemar (Pacini og Meissner) svara aðeins breytingum og þagna ef þrýstingur helst óbreyttur. Hægaðlagandi nemar (Merkel og Ruffini) halda áfram að senda boð á meðan áreitið varir. <H b="Gu 562, 563, 572" /></>
          : <>Allir snertinemar taka þátt í að skynja titring en á ólíkum tíðnisviðum. Meissner-korn svara lágtíðnititringi frá 2 upp í 80 sveiflur á sekúndu. Pacini-korn svara hröðum titringi frá 30 allt að 800 sveiflum á sekúndu eftir hröðum Aβ-þráðum. <H b="Gu 572, 579" /></>}
      </Mal>

      <div className="lifrarmaelar">
        {NEMAR_R.map((n) => (
          <div key={n.id}>
            <span>{n.nafn} <b>{n.id === 'pacini' || n.id === 'meissner' ? 'hraður' : 'hægur'}</b></span>
            <i><u id={`adl-${n.id}`} style={{ left: '0%', background: n.litur }} /></i>
          </div>
        ))}
      </div>

      {hamur === 'thrystingur' ? (
        <div className="takkar">
          <button
            type="button"
            className="adal"
            aria-pressed={stutt}
            onClick={() => setStutt(!stutt)}
          >
            {stutt ? 'Sleppa þrýstingi' : 'Þrýsta og halda'}
          </button>
        </div>
      ) : (
        <Sledi n={`Tíðni: ${Math.round(hz)} Hz`} min={5} max={500} step={5} v={hz} set={setHz} />
      )}

      <Mal className="smatt">
        {hamur === 'thrystingur'
          ? <>Ýttu á „Þrýsta og halda“ og fylgstu með mælunum: Pacini og Meissner skjóta upp og falla svo niður á núll, en Merkel og Ruffini halda áfram. Slepptu og sjáðu hraðnemana vakna aftur. <H b="Gu 563" /></>
          : <>Læknar nota tónkvísl á húð og bein til að prófa titringsskyn. Þau boð berast eingöngu upp posterior column í mænunni. <H b="Gu 579" /></>}
      </Mal>
    </>
  )

  return (
    <Leiksvid {...ramma} stadur="Aðlögun og titringur" lykill={`${hamur}${stutt}`} blad={blad}>
      <Strigi horn={HORN} hlidrun={0.12} min={4} max={24} ljomi={0.28} lysing="Fjórir snertinemar hlið við hlið undir þrýstingi og titringi">
        <AdlogunSena hamur={hamur} stutt={stutt} hz={hz} />
      </Strigi>
    </Leiksvid>
  )
}
