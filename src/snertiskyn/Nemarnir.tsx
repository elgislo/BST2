import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, MJO, ror, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import { vefjaefni } from '../svid/vefur'
import { NEMAR, type NemiId } from './gogn'

export type HudGerd = 'harlaus' | 'haerd'

export const HORN: Horn = {
  fra: MJO ? [3.6, 2.2, 13.5] : [3.8, 2.0, 10.6],
  a: MJO ? [0, -0.5, 0] : [0, -0.1, 0],
}

/** Byggir þrívíddarlíkön af sex gerðum snertinema í húðsneið. */
export function HudSena({ hud, valid, onVelja, vagga = false }: {
  hud: HudGerd
  valid: string
  onVelja?: (id: NemiId) => void
  vagga?: boolean
}) {
  const g = useRef<THREE.Group>(null)
  const [yfir, setYfir] = useState<NemiId | null>(null)

  const efni = useMemo(() => ({
    yfirhud: vefjaefni({ a: '#d49a80', b: '#b87b60', tid: 2.2, hryf: 0.012, gljai: 0.14 }),
    ledur: vefjaefni({ a: '#e2a39a', b: '#be7670', tid: 1.8, hryf: 0.015, gljai: 0.14, gegn: 0.42 }),
    fita: vefjaefni({ a: '#ecc674', b: '#cfa24a', tid: 2.6, hryf: 0.02, gljai: 0.25 }),
    har: vefjaefni({ a: '#4c352a', b: '#2b1b14', tid: 3.5, hryf: 0.01, gljai: 0.35 }),
    sekkur: vefjaefni({ a: '#b6746e', b: '#8d504c', tid: 2.4, hryf: 0.015, gljai: 0.2 }),
    meissner: vefjaefni({ a: '#7cd4ff', b: '#3d9ad4', tid: 3.2, hryf: 0.015, gljai: 0.45 }),
    merkel: vefjaefni({ a: '#96f0b8', b: '#4eb87a', tid: 3.0, hryf: 0.012, gljai: 0.45 }),
    paciniYtri: vefjaefni({ a: '#ffd28a', b: '#d99848', tid: 2.0, hryf: 0.01, gljai: 0.65, gegn: 0.55 }),
    paciniInnri: vefjaefni({ a: '#fff0c4', b: '#e8b858', tid: 2.5, hryf: 0.01, gljai: 0.5 }),
    ruffini: vefjaefni({ a: '#d69aff', b: '#8e54c8', tid: 3.0, hryf: 0.015, gljai: 0.4 }),
    harsekkur: vefjaefni({ a: '#ffaa6a', b: '#d46e34', tid: 3.2, hryf: 0.012, gljai: 0.45 }),
    lausir: vefjaefni({ a: '#ff707a', b: '#c83a48', tid: 3.0, hryf: 0.01, gljai: 0.4 }),
  }), [])

  useEffect(() => () => {
    Object.values(efni).forEach((m) => m.dispose())
    document.body.style.cursor = ''
  }, [efni])

  // Bylgjótt yfirborð yfirhúðar (fingrafararönd / húðfellingar)
  const yfirhudGeo = useMemo(() => {
    const geo = new THREE.BoxGeometry(5.2, 0.55, 2.6, 44, 4, 16)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
      const wave = 0.07 * Math.sin(x * 3.8) + 0.025 * Math.cos(z * 2.5)
      pos.setY(i, y + wave)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  // Taugagreinar frá hverjum nema niður í húðbeð
  const taugar = useMemo(() => ({
    meissner: ror([[-1.45, 0.78, 0.92], [-1.35, -0.1, 0.85], [-0.9, -1.6, 0.55], [-0.4, -2.55, 0.2]], 0.052, 36, 8),
    merkel: ror([[0.25, 1.18, 0.96], [0.22, 0.35, 0.86], [0.05, -1.4, 0.52], [-0.25, -2.55, 0.2]], 0.052, 36, 8),
    pacini: ror([[1.55, -1.85, 0.96], [1.1, -2.28, 0.6], [0.1, -2.55, 0.2]], 0.058, 32, 8),
    ruffini: ror([[-1.35, -0.82, 0.96], [-1.0, -1.75, 0.6], [-0.35, -2.55, 0.2]], 0.052, 32, 8),
    harsekkur: ror([[-1.15, 0.15, 0.88], [-0.95, -0.95, 0.65], [-0.45, -2.55, 0.2]], 0.052, 34, 8),
    lausir1: ror([[1.55, 1.48, 0.88], [1.45, 0.85, 0.88], [1.1, -0.5, 0.65], [0.35, -2.55, 0.2]], 0.04, 36, 8),
    lausir2: ror([[1.85, 1.42, 0.76], [1.62, 0.9, 0.82], [1.45, 0.85, 0.88]], 0.032, 22, 7),
    lausir3: ror([[1.22, 1.44, 0.96], [1.38, 0.92, 0.92], [1.45, 0.85, 0.88]], 0.032, 22, 7),
    ruffiniGrein1: ror([[-1.72, -0.68, 0.98], [-1.35, -0.78, 0.96], [-0.95, -0.88, 0.94]], 0.038, 24, 8),
    ruffiniGrein2: ror([[-1.65, -0.92, 1.02], [-1.35, -0.78, 0.96], [-1.02, -0.66, 1.0]], 0.034, 24, 8),
    harVefur: ror(
      Array.from({ length: 28 }, (_, i) => {
        const a = (i / 27) * Math.PI * 5.5
        return [-1.15 + Math.cos(a) * 0.26, -0.15 + (i / 27) * 0.75, 0.88 + Math.sin(a) * 0.26] as [number, number, number]
      }),
      0.032,
      54,
      7,
    ),
    harStong: ror([[-1.15, -0.45, 0.88], [-1.12, 0.7, 0.88], [-0.95, 1.9, 0.88], [-0.7, 2.75, 0.9]], 0.068, 36, 10),
  }), [])

  // Fitufrumukúlur í húðbeðnum
  const fitukulur = useMemo(() => {
    const u: [number, number, number, number][] = []
    for (let ix = -2.25; ix <= 2.25; ix += 0.56) {
      for (let iz = -0.95; iz <= 0.95; iz += 0.62) {
        const j = Math.sin(ix * 7.1 + iz * 11.3) * 0.14
        u.push([ix + j, -2.18 + Math.cos(ix * 4.2 + iz * 5.7) * 0.12, iz + j * 0.6, 0.28 + 0.06 * Math.abs(Math.sin(ix * 3.1 + iz * 2.4))])
      }
    }
    return u
  }, [])

  const virkt = yfir ?? (valid as NemiId)

  useFrame(({ clock }, dt) => {
    if (g.current && vagga) g.current.rotation.y = 0.28 * Math.sin(clock.elapsedTime * 0.32)
    const k = 1 - Math.exp(-dt * 8)
    const pulse = 0.55 + 0.45 * Math.sin(clock.elapsedTime * 3.5)
    const set = (m: THREE.MeshPhysicalMaterial, on: boolean) => {
      m.emissive.copy(m.color)
      m.emissiveIntensity += ((on ? 0.35 + 0.2 * pulse : 0.04) - m.emissiveIntensity) * k
    }
    set(efni.meissner, virkt === 'meissner')
    set(efni.merkel, virkt === 'merkel')
    set(efni.paciniYtri, virkt === 'pacini')
    set(efni.paciniInnri, virkt === 'pacini')
    set(efni.ruffini, virkt === 'ruffini')
    set(efni.harsekkur, virkt === 'harsekkur')
    set(efni.lausir, virkt === 'lausir')
  })

  const smell = (id: NemiId) => onVelja ? {
    onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta > 6) return; e.stopPropagation(); onVelja(id) },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setYfir(id); document.body.style.cursor = 'pointer' },
    onPointerOut: () => { setYfir((x) => (x === id ? null : x)); document.body.style.cursor = '' },
  } : {}

  const hylki = (id: NemiId) => virkt === id ? 2.1 : 0.35

  return (
    <group ref={g} position={[0, 0.1, 0]}>
      {/* Yfirhúð */}
      <mesh geometry={yfirhudGeo} position={[0, 1.56, 0]} material={efni.yfirhud} raycast={() => null} />
      {/* Leðurhúð (hálfglær svo nemarnir sjáist skýrt inni í henni) */}
      <mesh position={[0, -0.18, -0.15]} material={efni.ledur} renderOrder={10} raycast={() => null}>
        <boxGeometry args={[5.2, 2.95, 2.2]} />
      </mesh>
      {/* Húðbeður (fitulag neðst) */}
      <mesh position={[0, -2.18, 0]} material={efni.fita} raycast={() => null}>
        <boxGeometry args={[5.2, 1.05, 2.55]} />
      </mesh>
      {fitukulur.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} material={efni.fita} raycast={() => null}>
          <sphereGeometry args={[r, 12, 10]} />
        </mesh>
      ))}

      {/* Meissner-korn (í hárlausri húð, í nabbalagi efst í leðurhúð) */}
      {hud === 'harlaus' && (
        <group {...smell('meissner')}>
          <mesh position={[-1.45, 1.04, 0.92]} scale={[0.76, 1.35, 0.76]} material={efni.meissner}>
            <sphereGeometry args={[0.29, 24, 18]} />
          </mesh>
          {/* Innri spíralbönd */}
          {[-0.14, 0, 0.14].map((dy) => (
            <mesh key={dy} position={[-1.45, 1.04 + dy, 0.92]} rotation={[Math.PI / 2, 0, 0]} material={efni.meissner}>
              <torusGeometry args={[0.18, 0.036, 10, 24]} />
            </mesh>
          ))}
          <Aed geo={taugar.meissner} litur="#7cd4ff" dokk="#2d6488" ljos="#ccf0ff" puls={hylki('meissner')} hradi={1.6} />
        </group>
      )}

      {/* Hár + Hársekkjanemi (í hærðri húð) */}
      {hud === 'haerd' && (
        <group>
          <mesh geometry={taugar.harStong} material={efni.har} raycast={() => null} />
          <mesh position={[-1.15, -0.35, 0.88]} scale={[1, 1.4, 1]} material={efni.sekkur} raycast={() => null}>
            <sphereGeometry args={[0.22, 20, 16]} />
          </mesh>
          <group {...smell('harsekkur')}>
            <mesh geometry={taugar.harVefur} material={efni.harsekkur} />
            <Aed geo={taugar.harsekkur} litur="#ffaa6a" dokk="#944a1c" ljos="#ffe0b4" puls={hylki('harsekkur')} hradi={1.6} />
          </group>
        </group>
      )}

      {/* Merkel-diskar (undir yfirhúðinni í Iggo-hvolfi) */}
      <group {...smell('merkel')}>
        {[[-0.22, 0.02, 0.04], [0, 0.08, 0], [0.22, 0.01, -0.05]].map(([dx, dy, dz], i) => (
          <mesh key={i} position={[0.25 + dx, 1.24 + dy, 0.96 + dz]} scale={[1.1, 0.48, 1.1]} material={efni.merkel}>
            <sphereGeometry args={[0.16, 18, 14]} />
          </mesh>
        ))}
        <Aed geo={taugar.merkel} litur="#96f0b8" dokk="#2c764e" ljos="#d8ffe6" puls={hylki('merkel')} hradi={1.3} />
      </group>

      {/* Pacini-korn (djúpt, lagskiptur laukur) */}
      <group {...smell('pacini')}>
        <group position={[1.55, -1.52, 0.96]} rotation={[0, 0, -0.32]}>
          <mesh scale={[1.38, 0.9, 0.9]} material={efni.paciniYtri} renderOrder={6}>
            <sphereGeometry args={[0.52, 28, 22]} />
          </mesh>
          <mesh scale={[1.02, 0.65, 0.65]} material={efni.paciniYtri} renderOrder={5}>
            <sphereGeometry args={[0.48, 24, 18]} />
          </mesh>
          <mesh scale={[0.66, 0.4, 0.4]} material={efni.paciniInnri} renderOrder={4}>
            <sphereGeometry args={[0.44, 20, 16]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={efni.paciniInnri}>
            <capsuleGeometry args={[0.075, 0.46, 8, 16]} />
          </mesh>
        </group>
        <Aed geo={taugar.pacini} litur="#ffd28a" dokk="#8c5c20" ljos="#fff4cc" puls={hylki('pacini')} hradi={2.0} />
      </group>

      {/* Ruffini-endar (marggreindur ílangur belgur djúpt í leðurhúð) */}
      <group {...smell('ruffini')}>
        <mesh position={[-1.35, -0.78, 0.96]} rotation={[0, 0, -0.18]} scale={[1.65, 0.64, 0.72]} material={efni.ruffini}>
          <sphereGeometry args={[0.3, 22, 16]} />
        </mesh>
        <mesh geometry={taugar.ruffiniGrein1} material={efni.ruffini} />
        <mesh geometry={taugar.ruffiniGrein2} material={efni.ruffini} />
        <Aed geo={taugar.ruffini} litur="#d69aff" dokk="#5d308a" ljos="#f0d8ff" puls={hylki('ruffini')} hradi={1.1} />
      </group>

      {/* Lausir taugaendar (greinast upp undir og inn í yfirhúð) */}
      <group {...smell('lausir')}>
        <Aed geo={taugar.lausir1} litur="#ff707a" dokk="#8a2430" ljos="#ffc4c8" puls={hylki('lausir')} hradi={0.95} />
        <mesh geometry={taugar.lausir2} material={efni.lausir} />
        <mesh geometry={taugar.lausir3} material={efni.lausir} />
        {([[1.55, 1.48, 0.88], [1.85, 1.42, 0.76], [1.22, 1.44, 0.96]] as [number, number, number][]).map((p, i) => (
          <mesh key={i} position={p} material={efni.lausir}>
            <sphereGeometry args={[0.085, 14, 12]} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export default function Nemarnir({ ramma }: { ramma: Rammi }) {
  const [hud, setHud] = useState<HudGerd>('harlaus')
  const [v0, setV] = useState<NemiId | 'allt'>('allt')

  const syna = useMemo(() => NEMAR.filter((n) => n.hud === 'baedi' || n.hud === hud), [hud])
  const h = syna.find((n) => n.id === v0), v = h ? h.id : 'allt'
  const nofn = syna.map((x) => ({ id: x.id, p: x.p, texti: x.n, hlid: x.hl, bent: x.id === v }))
  const smella = (id: NemiId) => setV(id === v ? 'allt' : id)

  const blad = (
    <>
      <Takkar merki="Húðgerð" kostir={[['harlaus', 'Hárlaus húð'], ['haerd', 'Hærð húð']]} gildi={hud} velja={setHud} />
      {h ? <>
        <h2>{h.n}</h2>
        {h.l && <p className="latina">{h.l}</p>}
        <Mal>{h.x} <H b={h.b} /></Mal>
        <div className="maelar">
          <div><span>Taugaþráður</span><b>{h.thradur}</b></div>
          <div><span>Aðlögun</span><b>{h.adlogun}</b></div>
        </div>
      </> : <>
        <h2>Nemar breyta snertingu í taugaboð</h2>
        <Mal>Hver gerð svarar sínu: ein léttri snertingu, önnur titringi og sú þriðja stöðugum þrýstingi. Þess vegna finnur þú muninn. Nemarnir vara líka við skaða. Þeir sem missa sársaukaskynið hreyfa sig ekki undan þrýstingi og fá sár. <H b="Gu 571, 572, 583" /></Mal>
        <Mal>Sumir eru rétt undir yfirhúðinni og aðrir djúpt í húðinni. Þéttastir eru þeir í fingurgómum og vörum, svo þar finnur þú best hvar snertingin er. <H b="Gu 571, 572" /></Mal>
      </>}
      {MJO && <Takkar merki="Hlutar" kostir={[['allt', 'Allir nemarnir'], ...syna.map((x) => [x.id, x.n] as [NemiId, string])]} gildi={v} velja={setV} />}
      {h && !MJO && <div className="takkar"><button type="button" onClick={() => setV('allt')}>Allir nemarnir</button></div>}
      <Mal className="smatt">
        {hud === 'harlaus'
          ? <>Fingurgómar og varir eru hárlaus húð með þéttu neti af Meissner-kornum og Merkel-diskum fyrir fína snertingu. <H b="Gu 571, 572" /></>
          : <>Í hærðri húð eru nánast engin Meissner-korn en hársekkjanemar taka við hlutverkinu að nema fyrstu snertingu og hreyfingu. <H b="Gu 572" /></>} <a href="#/hudin">Skoða lög húðarinnar</a>
      </Mal>
    </>
  )

  return (
    <Leiksvid
      {...ramma}
      stadur="Nemarnir í húðinni"
      lykill={`${hud}${v}`}
      samantekt={
        <Mal>
          Snerting, þrýstingur, titringur, hiti, kuldi, sársauki og staða liðanna berast öll um sérhæfða nema í húð, vöðvum og liðum. Hver tegund taugaþráða ber eina ákveðna tegund skyns alla leið í sinn stað í miðtaugakerfinu. <H b="Gu 559, 571" />
        </Mal>
      }
      blad={blad}
    >
      <Strigi horn={HORN} hlidrun={0.12} min={4} max={24} ljomi={0.28} lysing="Þrívíddarsneið af húð með sex tegundum snertinema">
        <HudSena hud={hud} valid={h ? v : ''} onVelja={smella} />
        <Nofn listi={MJO ? nofn.filter((x) => x.bent) : nofn} onSmell={(id) => smella(id as NemiId)} jadar={44} />
      </Strigi>
    </Leiksvid>
  )
}
