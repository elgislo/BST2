import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, MJO, ror, Sledi, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokkva } from '../svid/leid'
import { vefjaefni } from '../svid/vefur'

const HORN: Horn = {
  fra: MJO ? [0.8, 1.4, 14.5] : [1.8, 1.3, 11.4],
  a: MJO ? [0, -0.35, 0] : [0.2, 0.1, 0],
}

function StoduskynSena({ horn, hreyfa, thungi }: { horn: number; hreyfa: boolean; thungi: boolean }) {
  const fram = useRef<THREE.Group>(null)
  const tvih = useRef<THREE.Mesh>(null)
  const spola = useRef<THREE.Group>(null)
  const gRef = useRef({ ang: horn, fyrri: horn, sp: 0.4, golgi: 0.2, lid: 0.2 })
  const [puls, setPuls] = useState([0.8, 0.4, 0.4])
  const pRef = useRef([0.8, 0.4, 0.4])

  const efni = useMemo(() => ({
    bein: vefjaefni({ a: '#e6dcc8', b: '#bfb29a', tid: 2.2, hryf: 0.015, gljai: 0.2 }),
    vodvi: vefjaefni({ a: '#c85058', b: '#882830', tid: 2.5, hryf: 0.018, gljai: 0.25, gegn: 0.58 }),
    sin: vefjaefni({ a: '#ebe4d6', b: '#c2b8a6', tid: 2.8, hryf: 0.01, gljai: 0.35 }),
    spola: vefjaefni({ a: '#6ee0ff', b: '#2a84b0', tid: 3.0, hryf: 0.012, gljai: 0.5 }),
    golgi: vefjaefni({ a: '#ffd268', b: '#9e6c1c', tid: 2.8, hryf: 0.012, gljai: 0.5 }),
    lid: vefjaefni({ a: '#d49aff', b: '#6e3aa0', tid: 2.6, hryf: 0.012, gljai: 0.45 }),
    lod: vefjaefni({ a: '#687484', b: '#3c4654', tid: 2.0, hryf: 0.01, gljai: 0.4 }),
  }), [])

  useEffect(() => () => { Object.values(efni).forEach((m) => m.dispose()) }, [efni])

  const taugar = useMemo(() => ({
    spola: ror([[0.45, 1.35, 0.15], [1.2, 2.0, 0.05], [2.4, 2.5, 0]], 0.05, 36, 8),
    golgi: ror([[0.42, 0.22, 0.15], [1.3, 0.9, 0.05], [2.4, 1.9, 0]], 0.05, 36, 8),
    lid: ror([[0.05, -0.55, 0.25], [1.25, 0.1, 0.1], [2.4, 1.3, 0]], 0.045, 36, 8),
  }), [])

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const S = gRef.current
    const mark = hreyfa ? 65 + 52 * Math.sin(clock.elapsedTime * 1.4) : horn
    S.ang += (mark - S.ang) * Math.min(1, dt * 10)
    const hradi = Math.abs(S.ang - S.fyrri) / Math.max(0.008, dt)
    S.fyrri = S.ang

    const rad = (S.ang * Math.PI) / 180
    if (fram.current) fram.current.rotation.z = rad

    // Þegar olnboginn réttist (lítið horn) teygist tvíhöfðinn -> vöðvaspólan skýtur meira! (Dynamic + static response, Gu 658)
    const lengd = 1 - S.ang / 135
    if (tvih.current) {
      const k = 0.8 + 0.32 * lengd
      tvih.current.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k))
    }
    if (spola.current) {
      spola.current.scale.set(1, 0.78 + 0.42 * lengd, 1)
    }

    const spVal = Math.min(1, 0.18 + lengd * 0.62 + Math.min(0.45, hradi * 0.006))
    // Golgi-nemi nemur spennu í sininni (eykst við þunga og samdrátt, Gu 661)
    const golgiVal = Math.min(1, (thungi ? 0.68 : 0.16) + (S.ang / 135) * (thungi ? 0.3 : 0.15))
    // Liðpokanemar skjóta sérstaklega við ystu stöður liðarins (0° eða >110°, Gu 580)
    const yst = Math.max(0, 1 - S.ang / 28, (S.ang - 105) / 30)
    const lidVal = Math.min(1, 0.18 + yst * 0.78 + Math.min(0.3, hradi * 0.004))

    S.sp += (spVal - S.sp) * Math.min(1, dt * 10)
    S.golgi += (golgiVal - S.golgi) * Math.min(1, dt * 10)
    S.lid += (lidVal - S.lid) * Math.min(1, dt * 10)

    efni.spola.emissive.set('#6ee0ff'); efni.spola.emissiveIntensity = 0.08 + S.sp * 0.9
    efni.golgi.emissive.set('#ffd268'); efni.golgi.emissiveIntensity = 0.08 + S.golgi * 0.9
    efni.lid.emissive.set('#d49aff'); efni.lid.emissiveIntensity = 0.08 + S.lid * 0.9

    const vals = [S.sp, S.golgi, S.lid]
    const ids = ['st-spola', 'st-golgi', 'st-lid']
    let breytt = false
    const ny = [...pRef.current]
    for (let i = 0; i < 3; i++) {
      const e = document.getElementById(ids[i])
      if (e) e.style.left = `calc(${Math.min(94, vals[i] * 92)}% - 5px)`
      const q = Math.round(vals[i] * 2.5 * 4) / 4
      if (q !== ny[i]) { ny[i] = q; breytt = true }
    }
    if (breytt) { pRef.current = ny; setPuls(ny) }
  })

  return (
    <group position={[-0.75, -0.5, 0]}>
      {/* Upphandleggsbein */}
      <mesh position={[0, 1.35, 0]} material={efni.bein} raycast={() => null}>
        <capsuleGeometry args={[0.24, 3.0, 10, 20]} />
      </mesh>
      {/* Olnbogaliður + liðpokanemar (Ruffini / Pacini) */}
      <mesh position={[0, -0.45, 0]} material={efni.lid} raycast={() => null}>
        <sphereGeometry args={[0.42, 24, 18]} />
      </mesh>

      {/* Tvíhöfði (hálfglær) + vöðvaspóla inni í honum */}
      <mesh ref={tvih} position={[0.42, 1.35, 0.12]} material={efni.vodvi} renderOrder={4} raycast={() => null}>
        <capsuleGeometry args={[0.42, 1.55, 12, 22]} />
      </mesh>
      <group ref={spola} position={[0.45, 1.35, 0.16]}>
        <mesh material={efni.spola} raycast={() => null}>
          <capsuleGeometry args={[0.1, 0.72, 8, 16]} />
        </mesh>
        {[-0.18, 0, 0.18].map((dy) => (
          <mesh key={dy} position={[0, dy, 0]} rotation={[Math.PI / 2, 0, 0]} material={efni.spola} raycast={() => null}>
            <torusGeometry args={[0.13, 0.025, 8, 18]} />
          </mesh>
        ))}
      </group>

      {/* Sin + Golgi-nemi */}
      <mesh position={[0.38, 0.18, 0.12]} material={efni.sin} raycast={() => null}>
        <capsuleGeometry args={[0.11, 0.55, 8, 16]} />
      </mesh>
      <mesh position={[0.42, 0.22, 0.15]} scale={[1, 1.45, 1]} material={efni.golgi} raycast={() => null}>
        <sphereGeometry args={[0.15, 18, 14]} />
      </mesh>

      {/* Framhandleggur sem beygist um olnbogann */}
      <group ref={fram} position={[0, -0.45, 0]}>
        <mesh position={[0, -1.45, 0]} material={efni.bein} raycast={() => null}>
          <capsuleGeometry args={[0.21, 2.5, 10, 20]} />
        </mesh>
        {thungi && (
          <mesh position={[0.12, -2.85, 0]} material={efni.lod} raycast={() => null}>
            <sphereGeometry args={[0.46, 20, 16]} />
          </mesh>
        )}
      </group>

      {/* Taugaboð til mænu og heila */}
      <Aed geo={taugar.spola} litur="#6ee0ff" dokk="#225878" ljos="#d4f6ff" puls={puls[0]} hradi={2.5} />
      <Aed geo={taugar.golgi} litur="#ffd268" dokk="#78541c" ljos="#fff4c4" puls={puls[1]} hradi={2.3} />
      <Aed geo={taugar.lid} litur="#d49aff" dokk="#562c80" ljos="#f2dcff" puls={puls[2]} hradi={1.9} />

      <Merki position={[0.48, 1.95, 0.18]} hlid={70} texti="Vöðvaspóla (Ia, 70–120 m/s)" flokkur="lina" />
      <Merki position={[0.48, 0.22, 0.18]} hlid={85} texti="Golgi-nemi (Ib, spenna)" flokkur="lina" />
      <Merki position={[0.05, -0.58, 0.3]} hlid={-85} texti="Liðpokanemar (Ruffini og Pacini)" flokkur="lina" />
    </group>
  )
}

export default function Stoduskyn({ ramma }: { ramma: Rammi }) {
  const [horn, setHorn] = useState(55)
  const [hreyfa, setHreyfa] = useState(true)
  const [thungi, setThungi] = useState(false)

  const blad = (
    <>
      <h2>Að vita hvar líkaminn er með lokuð augu</h2>
      <Mal>
        Stöðuskyn (proprioception) segir heilanum bæði hvernig liðirnir standa kyrrir og hve hratt þeir hreyfast. Á miðbili hreyfingar skipta vöðvaspólurnar mestu máli: þær mæla lengd vöðvans og lengdarbreytingu og senda boð á allt að 120 metrum á sekúndu. Í sininni mælir Golgi-nemi spennuna og í liðpokanum svara Ruffini-endar og Pacini-korn við ystu mörk liðarins. <H b="Gu 580, 657, 661" />
      </Mal>

      <div className="lifrarmaelar">
        <div>
          <span>Vöðvaspóla <b>lengd og hraði</b></span>
          <i><u id="st-spola" style={{ left: '40%', background: '#6ee0ff' }} /></i>
        </div>
        <div>
          <span>Golgi-nemi <b>spenna í sin</b></span>
          <i><u id="st-golgi" style={{ left: '20%', background: '#ffd268' }} /></i>
        </div>
        <div>
          <span>Liðpokanemar <b>ystu horn</b></span>
          <i><u id="st-lid" style={{ left: '20%', background: '#d49aff' }} /></i>
        </div>
      </div>

      <div className="takkar">
        <button type="button" aria-pressed={hreyfa} onClick={() => setHreyfa(!hreyfa)}>{hreyfa ? 'Stöðva hreyfingu' : 'Hreyfa sjálfkrafa'}</button>
        <button type="button" aria-pressed={thungi} onClick={() => setThungi(!thungi)}>{thungi ? 'Taka lóð af' : 'Hvað ef þú heldur á lóði?'}</button>
      </div>
      <Sledi n={`Olnbogahorn: ${Math.round(horn)}°`} min={0} max={135} step={1} v={horn} set={(v) => { setHreyfa(false); setHorn(v) }} />

      <div className="takkar">
        <button type="button" onClick={() => stokkva('/stod-kraftur')}>Meira um vöðvaspólur og Golgi</button>
      </div>

      {hreyfa ? <Mal className="smatt">Beygðu olnbogann og sjáðu hvaða nemi svarar.</Mal> : <Mal className="smatt">
        Í fingrunum, þar sem húðnemar eru mjög þéttir, kemur allt að helmingur stöðuskynsins frá húðnemunum sjálfum, en í stærri liðum ráða djúpir nemar mestu. <H b="Gu 580" />
      </Mal>}
    </>
  )

  return (
    <Leiksvid {...ramma} stadur="Stöðuskyn" lykill={`${hreyfa}${thungi}`} blad={blad}>
      <Strigi horn={HORN} hlidrun={0.12} min={4} max={24} ljomi={0.28} lysing="Handleggur sem beygist um olnboga með vöðvaspólu, Golgi-nema og liðpokanemum">
        <StoduskynSena horn={horn} hreyfa={hreyfa} thungi={thungi} />
      </Strigi>
    </Leiksvid>
  )
}
