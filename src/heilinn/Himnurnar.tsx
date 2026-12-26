/** Himnurnar þrjár utan um heilann, í sneið gegnum höfuðkúpuvegginn.
 * Eigið hnitakerfi: bogarnir eru dregnir um miðju í (0, −4) og yfirborð kúpunnar er við y ≈ 3,6.
 * Sneiðin er skýringarmynd: þykkt laganna er ýkt svo þau sjáist. */
import { useMemo } from 'react'
import * as THREE from 'three'
import { MJO } from '../lifur/efni'
import { Merki } from '../svid/Merki'

export type Lag = 'bein' | 'utanbast' | 'hord' | 'skum' | 'bil' | 'reifar' | 'borkur' | 'stokkur' | 'korn'
export type Blaeding = 'engin' | 'utanbast' | 'undirhord' | 'undirskum'

const MY: [number, number] = [0, -4], H0 = Math.PI / 2 - 0.62, H1 = Math.PI / 2 + 0.62
const BYLGJA = { n: 7, d: 0.3 }, R_BORKUR = 6.26
const DYPT = 1.3

export const LOGIN: Record<Lag, { n: string; litur: string }> = {
  bein: { n: 'Höfuðkúpan', litur: '#e8dcc0' },
  utanbast: { n: 'Utanbastsbilið', litur: '#c9a98a' },
  hord: { n: 'Hörð heilahimna', litur: '#c9b48a' },
  skum: { n: 'Skúm', litur: '#8fd0e8' },
  bil: { n: 'Bilið undir skúminu', litur: '#5fc9e8' },
  reifar: { n: 'Reifar', litur: '#e88a8a' },
  borkur: { n: 'Heilabörkurinn', litur: '#d8a89c' },
  stokkur: { n: 'Bláæðastokkurinn', litur: '#3f4f8a' },
  korn: { n: 'Skúmkorn', litur: '#7fd8f0' },
}

/** Skel milli tveggja geisla, með valfrjálsri bylgju á ytri og innri brún. */
function skel(r1: number, r2: number, byl1 = 0, byl2 = 0) {
  const s = new THREE.Shape(), n = 140
  const r = (b: number, t: number, grunn: number) => grunn - (b ? b * 0.5 * (1 - Math.cos(BYLGJA.n * (t - H0) * 2)) : 0)
  for (let i = 0; i <= n; i++) { const t = H0 + (H1 - H0) * (i / n), q = r(byl1, t, r1); const p = [MY[0] + Math.cos(t) * q, MY[1] + Math.sin(t) * q] as const; i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]) }
  for (let i = n; i >= 0; i--) { const t = H0 + (H1 - H0) * (i / n), q = r(byl2, t, r2); s.lineTo(MY[0] + Math.cos(t) * q, MY[1] + Math.sin(t) * q) }
  s.closePath()
  return new THREE.ExtrudeGeometry(s, { depth: DYPT, bevelEnabled: false, curveSegments: 10 })
}

/** Geisli laganna, talið utan frá. */
const R = { ytra: 7.62, ytrabein: 7.3, diplo: 7.08, innrabein: 6.96, hord: 6.78, skum: 6.7, bil: R_BORKUR, reifar: R_BORKUR - 0.07 }

function Butur({ g, lag, valid, onVelja, gegn = 1 }: { g: THREE.BufferGeometry; lag: Lag; valid: Lag | null; onVelja: (l: Lag) => void; gegn?: number }) {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LOGIN[lag].litur, roughness: 0.5, clearcoat: 0.3, transparent: gegn < 1, opacity: gegn, side: THREE.DoubleSide }), [lag, gegn])
  m.emissive.set(LOGIN[lag].litur); m.emissiveIntensity = valid === lag ? 0.4 : 0.04
  return <mesh geometry={g} material={m} onClick={(e) => { e.stopPropagation(); onVelja(lag) }}
    onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} />
}

export function Himnusena({ valid, onVelja, blaeding }: { valid: Lag | null; onVelja: (l: Lag) => void; blaeding: Blaeding }) {
  const g = useMemo(() => ({
    bein: skel(R.ytra, R.ytrabein), diplo: skel(R.ytrabein, R.diplo), innra: skel(R.diplo, R.innrabein),
    hord: skel(R.innrabein, R.hord), skum: skel(R.hord, R.skum),
    bil: skel(R.skum, R.bil, 0, BYLGJA.d), reifar: skel(R.bil, R.reifar, BYLGJA.d, BYLGJA.d), borkur: skel(R.reifar, R.reifar - 0.9, BYLGJA.d, BYLGJA.d * 0.4),
  }), [])
  const blod = useMemo(() => {
    /** Blóð sem safnast milli laga: ytri brúnin fylgir boganum, sú innri bungar inn. kraftur < 1 gefur flatara, hálfmánalaga form. */
    const lens = (r1: number, r2: number, mid: number, breidd: number, kraftur: number) => {
      const s = new THREE.Shape(), n = 50
      for (let i = 0; i <= n; i++) { const t = mid - breidd / 2 + breidd * (i / n), p = [MY[0] + Math.cos(t) * r1, MY[1] + Math.sin(t) * r1] as const; i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]) }
      for (let i = n; i >= 0; i--) { const u = i / n, t = mid - breidd / 2 + breidd * u, q = r1 - (r1 - r2) * Math.sin(Math.PI * u) ** kraftur; s.lineTo(MY[0] + Math.cos(t) * q, MY[1] + Math.sin(t) * q) }
      s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: DYPT * 1.22, bevelEnabled: false, curveSegments: 8 })
    }
    return {
      utanbast: lens(R.innrabein, R.innrabein - 0.62, Math.PI / 2 - 0.3, 0.3, 1),
      undirhord: lens(R.hord, R.hord - 0.3, Math.PI / 2 - 0.3, 0.86, 0.45),
      undirskum: skel(R.skum, R.bil, 0, BYLGJA.d),
    }
  }, [])
  const vokvi = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LOGIN.bil.litur, roughness: 0.2, transparent: true, opacity: 0.4, side: THREE.DoubleSide }), [])
  const blodEfni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b02a26', roughness: 0.4, transparent: true, opacity: 0.92, side: THREE.DoubleSide }), [])
  const stokkEfni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LOGIN.stokkur.litur, roughness: 0.4, transparent: true, opacity: 0.8, side: THREE.DoubleSide }), [])
  const kornEfni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LOGIN.korn.litur, roughness: 0.25, emissive: LOGIN.korn.litur, emissiveIntensity: 0.25 }), [])
  // Stokkurinn er þríhyrningur inni í hörðu himnunni efst í miðlínunni, með korni sem stingst upp í hann.
  const stokkur = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-0.46, MY[1] + R.hord - 0.02); s.lineTo(0.46, MY[1] + R.hord - 0.02); s.lineTo(0, MY[1] + R.innrabein + 0.02); s.closePath()
    return new THREE.ExtrudeGeometry(s, { depth: DYPT, bevelEnabled: false })
  }, [])
  const thraedir = useMemo(() => {
    const u: THREE.BufferGeometry[] = []
    for (let i = 0; i < 9; i++) { const t = H0 + 0.08 + ((H1 - H0 - 0.16) * i) / 8, a = new THREE.Vector3(Math.cos(t) * R.skum, MY[1] + Math.sin(t) * R.skum, DYPT / 2), b = new THREE.Vector3(Math.cos(t) * (R.skum - 0.26), MY[1] + Math.sin(t) * (R.skum - 0.26), DYPT / 2); u.push(new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 1, 0.022, 6)) }
    return u
  }, [])
  const smella = (l: Lag) => (e: { stopPropagation: () => void }) => { e.stopPropagation(); onVelja(l) }
  const mp = (t: number, r: number): [number, number, number] => [Math.cos(t) * r, MY[1] + Math.sin(t) * r, DYPT / 2]
  return <group position={[0, -3.02, -DYPT / 2]}>
    <Butur g={g.bein} lag="bein" valid={valid} onVelja={onVelja} />
    <mesh geometry={g.diplo} onClick={smella('bein')} raycast={undefined}><meshPhysicalMaterial color="#d6c49e" roughness={0.8} side={THREE.DoubleSide} /></mesh>
    <Butur g={g.innra} lag="bein" valid={valid} onVelja={onVelja} />
    <Butur g={g.hord} lag="hord" valid={valid} onVelja={onVelja} />
    <Butur g={g.skum} lag="skum" valid={valid} onVelja={onVelja} />
    <mesh geometry={g.bil} material={vokvi} onClick={smella('bil')} />
    {thraedir.map((t, i) => <mesh key={i} geometry={t} raycast={() => null}><meshPhysicalMaterial color="#cfe8f0" roughness={0.5} /></mesh>)}
    <Butur g={g.reifar} lag="reifar" valid={valid} onVelja={onVelja} />
    <Butur g={g.borkur} lag="borkur" valid={valid} onVelja={onVelja} />
    <mesh geometry={stokkur} material={stokkEfni} onClick={smella('stokkur')} />
    <mesh position={[0, MY[1] + R.hord - 0.12, DYPT / 2]} material={kornEfni} onClick={smella('korn')}><sphereGeometry args={[0.17, 16, 12]} /></mesh>
    {blaeding !== 'engin' && <mesh geometry={blod[blaeding]} material={blodEfni} raycast={() => null} position={[0, 0, blaeding === 'undirskum' ? 0 : -DYPT * 0.11]} />}
    <Merki position={mp(H0 + 0.26, R.ytrabein)} texti={LOGIN.bein.n} hlid={44} flokkur="lina" onSmell={() => onVelja('bein')} />
    <Merki position={mp(H1 - 0.26, R.hord + 0.06)} texti={LOGIN.hord.n} hlid={-44} flokkur="lina" onSmell={() => onVelja('hord')} />
    {!MJO && <Merki position={mp(H0 + 0.44, R.skum + 0.02)} texti={LOGIN.skum.n} hlid={-44} flokkur="lina" onSmell={() => onVelja('skum')} />}
    <Merki position={mp(H0 + 0.5, R.skum - 0.22)} texti={LOGIN.bil.n} hlid={44} flokkur="lina" onSmell={() => onVelja('bil')} />
    {!MJO && <Merki position={mp(H0 + 0.5, R.bil - 0.12)} texti={LOGIN.reifar.n} hlid={-44} flokkur="lina" onSmell={() => onVelja('reifar')} />}
    {!MJO && <Merki position={[0, MY[1] + R.hord + 0.1, DYPT / 2]} texti={LOGIN.stokkur.n} hlid={0} flokkur="lina" onSmell={() => onVelja('stokkur')} />}
    <Merki position={mp(H1 - 0.5, R.reifar - 0.7)} texti={LOGIN.borkur.n} hlid={-44} flokkur="lina" onSmell={() => onVelja('borkur')} />
  </group>
}
