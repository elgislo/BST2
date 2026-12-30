import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, MJO, ror, Sledi, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'

const HORN: Horn = {
  fra: MJO ? [1.2, 2.1, 13.8] : [2.4, 2.0, 10.6],
  a: MJO ? [0, -0.35, 0] : [0, -0.1, 0],
}

/** Skot-tíðni fjögurra hitanemahópa eftir húðhita (°C), byggt á mynd 48-10 í Guyton & Hall (bls. 592). */
function hitaSvor(c: number): [number, number, number, number] {
  // 0: kuldaverkur (< 10–15 °C, deyr út við frostmark), 1: kuldanemi (10–40 °C, toppur ~24 °C, og þversagnarkenndur kuldi > 45 °C)
  // 2: hitanemi (30–49 °C, toppur ~43 °C), 3: hitaverkur (> 45 °C)
  const kuldaverk = c < 15 ? Math.max(0, Math.min(1, (15 - c) / 9) * (c < 4 ? Math.max(0.15, c / 4) : 1)) : 0
  const kuldiNormal = c >= 10 && c <= 41 ? Math.exp(-Math.pow((c - 24) / 7.5, 2)) : 0
  const kuldiThvers = c > 45 ? Math.min(0.65, (c - 45) / 11) : 0
  const kuldi = Math.min(1, kuldiNormal + kuldiThvers)
  const hiti = c >= 30 && c <= 49 ? Math.exp(-Math.pow((c - 43) / 5.2, 2)) : 0
  const hitaverk = c > 44.5 ? Math.min(1, (c - 44.5) / 8.5) : 0
  return [kuldaverk, kuldi, hiti, hitaverk]
}

function skynjunTexti(c: number): { titill: string; lysing: string } {
  if (c < 13) return { titill: 'Ískalt og kuldaverkur', lysing: 'Við svo lágan hita skjóta kuldaverkjanemar en venjulegir kuldanemar þagna. Ef húðin nærri frýs þagna verkjanemarnir líka og svæðið dofnar.' }
  if (c < 29) return { titill: 'Kalt eða svalt', lysing: 'Kuldanemar ráða ferðinni og ná hámarki um 24 °C. Þeir senda hratt eftir Aδ-þráðum (um 20 m/s) og eru þrisvar til tífalt fleiri en hitanemar.' }
  if (c < 36) return { titill: 'Hlutlaust', lysing: 'Hér skara kulda- og hitanemar lítillega hvor annan og hvorugur er sterkur. Húðin skynjar hitastigið sem hlutlaust.' }
  if (c < 45) return { titill: 'Hlýtt og heitt', lysing: 'Hitanemar vakna yfir um 30 °C og ná hámarki kringum 43 °C. Þeir senda hægar eftir ómyeluðum C-þráðum (0,4 til 2 m/s).' }
  return { titill: 'Brennheitt (yfir 45 °C)', lysing: 'Yfir 45 °C byrja vefir að skemmast og hitaverkjanemar skjóta af krafti. Um leið vakna kuldanemar þversagnarkennt aftur, þess vegna getur brennheitt og ískalt líkst hvort öðru.' }
}

const THRAEDIR = [
  { id: 'kv', nafn: 'Kuldaverkur', litur: '#a6a8ff', dokk: '#424494', ljos: '#e0e2ff', x: -1.65 },
  { id: 'k', nafn: 'Kuldanemi (Aδ)', litur: '#5ad0ff', dokk: '#1f6488', ljos: '#ccf4ff', x: -0.55 },
  { id: 'h', nafn: 'Hitanemi (C)', litur: '#ffaa54', dokk: '#884e1c', ljos: '#ffe4c4', x: 0.55 },
  { id: 'hv', nafn: 'Hitaverkur', litur: '#ff5264', dokk: '#8c1e2a', ljos: '#ffc8ce', x: 1.65 },
]

function HitaSena({ hiti }: { hiti: number }) {
  const svor = useMemo(() => hitaSvor(hiti), [hiti])
  const efni = useMemo(() => ({
    yfir: vefjaefni({ a: '#d49a80', b: '#b47860', tid: 2.0, hryf: 0.012, gljai: 0.14 }),
    ledur: vefjaefni({ a: '#d89690', b: '#a86460', tid: 1.8, hryf: 0.012, gljai: 0.16, gegn: 0.72 }),
    plata: vefjaefni({ a: '#88c8ff', b: '#4080b8', tid: 1.5, hryf: 0.008, gljai: 0.55 }),
    n: THRAEDIR.map((t) => vefjaefni({ a: t.litur, b: t.dokk, tid: 2.5, hryf: 0.01, gljai: 0.45 })),
  }), [])

  useEffect(() => () => {
    efni.yfir.dispose(); efni.ledur.dispose(); efni.plata.dispose()
    efni.n.forEach((m) => m.dispose())
  }, [efni])

  const taugar = useMemo(() => THRAEDIR.map((t) => ror([[t.x, 1.02, 0.35], [t.x * 0.92, -0.35, 0.25], [t.x * 0.65, -2.25, 0]], 0.05, 36, 8)), [])
  const cKalt = useMemo(() => new THREE.Color('#3ca8ff'), [])
  const cHlut = useMemo(() => new THREE.Color('#c8c0b8'), [])
  const cHeitt = useMemo(() => new THREE.Color('#ff4232'), [])
  const lit = useMemo(() => new THREE.Color(), [])

  useFrame((_, dt) => {
    const k = Math.min(1, dt * 7)
    if (hiti < 33) lit.copy(cKalt).lerp(cHlut, Math.max(0, (hiti - 5) / 28))
    else lit.copy(cHlut).lerp(cHeitt, Math.min(1, (hiti - 33) / 22))
    efni.plata.color.lerp(lit, k)
    efni.plata.emissive.copy(efni.plata.color)
    efni.plata.emissiveIntensity = 0.15 + 0.55 * Math.abs((hiti - 33) / 25)
    for (let i = 0; i < 4; i++) {
      efni.n[i].emissive.set(THRAEDIR[i].litur)
      efni.n[i].emissiveIntensity += ((0.05 + svor[i] * 0.95) - efni.n[i].emissiveIntensity) * k
    }
  })

  return (
    <group position={[0, 0.2, 0]}>
      {/* Hitapúði ofan á húðinni */}
      <mesh position={[0, 1.68, 0.1]} material={efni.plata} raycast={() => null}>
        <boxGeometry args={[4.2, 0.42, 1.5]} />
      </mesh>
      <Merki position={[0, 2.02, 0.1]} hlid={60} texti={`${hiti} °C`} flokkur="lina fremst" />

      {/* Húðsneið */}
      <mesh position={[0, 1.12, 0]} material={efni.yfir} raycast={() => null}>
        <boxGeometry args={[4.8, 0.42, 2.0]} />
      </mesh>
      <mesh position={[0, -0.35, 0]} material={efni.ledur} renderOrder={4} raycast={() => null}>
        <boxGeometry args={[4.8, 2.55, 1.96]} />
      </mesh>

      {/* Fjórir hitanemar / verkjanemar */}
      {THRAEDIR.map((t, i) => (
        <group key={t.id}>
          <mesh position={[t.x, 1.02, 0.35]} material={efni.n[i]} raycast={() => null}>
            <sphereGeometry args={[0.16, 18, 14]} />
          </mesh>
          <Aed geo={taugar[i]} litur={t.litur} dokk={t.dokk} ljos={t.ljos} puls={svor[i] * 2.4} hradi={t.id === 'k' ? 2.1 : 1.05} />
          <Merki position={[t.x, -0.55 - (i % 2) * 0.55, 0.35]} hlid={t.x < 0 ? -55 : 55} texti={t.nafn} flokkur="lina" />
        </group>
      ))}
    </group>
  )
}

export default function Hiti({ ramma }: { ramma: Rammi }) {
  const [hiti, setHiti] = useState(24)
  const svor = useMemo(() => hitaSvor(hiti), [hiti])
  const sk = skynjunTexti(hiti)

  const blad = (
    <>
      <h2>{sk.titill}</h2>
      {hiti === 24 && <Mal className="smatt">Kuldanemar, hitanemar og verkjanemar skipta hitastiginu á milli sín. Dragðu hitann til og sjáðu hverjir svara. <H b="Gu 592" /></Mal>}
      <Mal>{sk.lysing} <H b="Gu 592" /></Mal>

      <Sledi n={`Húðhiti: ${hiti} °C`} min={5} max={55} step={1} v={hiti} set={setHiti} />
      <div className="takkar">
        {([[8, '8 °C'], [24, '24 °C'], [34, '34 °C'], [42, '42 °C'], [50, '50 °C']] as [number, string][]).map(([t, n]) => (
          <button key={t} type="button" aria-pressed={hiti === t} onClick={() => setHiti(t)}>{n}</button>
        ))}
      </div>

      <div className="lifrarmaelar">
        {THRAEDIR.map((t, i) => (
          <div key={t.id}>
            <span>{t.nafn}</span>
            <i><u style={{ left: `calc(${Math.min(94, svor[i] * 92)}% - 5px)`, background: t.litur }} /></i>
          </div>
        ))}
      </div>

      <Mal className="smatt">
        Hitanemar og kuldanemar bregðast sérstaklega sterkt við breytingu á hita en aðlagast mikið á fyrstu sekúndunum (þó aldrei alveg). Þess vegna virðist heitur pottur brennheitur fyrst en svo þægilegur. Á vörum eru 15 til 25 kuldapunktar á fersentimetra en undir 1 á bolnum. <H b="Gu 592, 593" />
      </Mal>
    </>
  )

  return (
    <Leiksvid {...ramma} stadur="Hiti og kuldi" lykill={`h${Math.floor(hiti / 10)}`} blad={blad}>
      <Strigi horn={HORN} hlidrun={0.12} min={4} max={24} ljomi={0.3} lysing="Hitanemar, kuldanemar og verkjanemar í húðsneið frá 5 til 55 gráðum">
        <HitaSena hiti={hiti} />
      </Strigi>
    </Leiksvid>
  )
}
