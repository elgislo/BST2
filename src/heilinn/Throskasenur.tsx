/** Senurnar í flipanum Þroskinn: taugapípan og blöðrurnar, súla gegnum börkinn sem byggist
 * innan frá og út, og taugafruma þar sem taugamótin fjölga og grisjast.
 * Pípan er dregin sem prófíll eftir ferli, svo hún getur opnast og lokast. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet } from '../sjukdomar/Senur'
import { glerefni } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Agnir } from '../svid/Agnir'
import { MJO } from '../lifur/efni'
import { BLODRUR, BLODRUR5, lagdypt, LOG, PIPA, taugamot, type P3, type Stig, type Svaedi } from './throski'

const ferill = () => new THREE.CatmullRomCurve3(PIPA.map((p) => new THREE.Vector3(...p)), false, 'centripetal')

/** C-laga skel eftir ferli. Rammi er reiknaður með fast „upp“ svo opið snúi alltaf upp,
 * ólíkt Frenet-ramma sem snýst með beygjunni. Horn 2π gefur lokaða pípu. */
function skel(c: THREE.CatmullRomCurve3, horn: number, r: number, skref = 150, n = 36) {
  const p: number[] = [], nor: number[] = [], ix: number[] = []
  const upp = new THREE.Vector3(0, 1, 0), haegri = new THREE.Vector3(), nidur = new THREE.Vector3(), v = new THREE.Vector3()
  for (let i = 0; i <= skref; i++) {
    const u = i / skref, mid = c.getPointAt(u), t = c.getTangentAt(u)
    haegri.copy(t).cross(upp).normalize()
    nidur.copy(haegri).cross(t).normalize()
    for (let j = 0; j <= n; j++) {
      const a = -Math.PI / 2 - horn / 2 + (j / n) * horn
      v.copy(haegri).multiplyScalar(Math.cos(a) * r).addScaledVector(nidur, Math.sin(a) * r)
      p.push(mid.x + v.x, mid.y + v.y, mid.z + v.z)
      v.normalize(); nor.push(v.x, v.y, v.z)
    }
  }
  for (let i = 0; i < skref; i++) for (let j = 0; j < n; j++) {
    const a = i * (n + 1) + j
    ix.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
  g.setIndex(ix)
  return g
}

/** Ferill eftir annarri brún skelarinnar (hlid = -1 eða 1). Þar situr taugakamburinn. */
function brunferill(c: THREE.CatmullRomCurve3, horn: number, r: number, hlid: number, skref = 120) {
  const upp = new THREE.Vector3(0, 1, 0), haegri = new THREE.Vector3(), nidur = new THREE.Vector3()
  const p: THREE.Vector3[] = []
  const a = -Math.PI / 2 + (hlid * horn) / 2
  for (let i = 0; i <= skref; i++) {
    const u = i / skref, mid = c.getPointAt(u), t = c.getTangentAt(u)
    haegri.copy(t).cross(upp).normalize()
    nidur.copy(haegri).cross(t).normalize()
    p.push(new THREE.Vector3().copy(mid).addScaledVector(haegri, Math.cos(a) * r).addScaledVector(nidur, Math.sin(a) * r))
  }
  return new THREE.CatmullRomCurve3(p, false, 'centripetal')
}

export function Pipusena({ stig, lokast }: { stig: Stig; lokast: boolean }) {
  const c = useMemo(ferill, [])
  const opid = stig === 'renna' || !lokast
  const horn = opid ? 2.1 : Math.PI * 2, r = opid ? 0.5 : 0.16
  const g = useMemo(() => skel(c, horn, r), [c, horn, r])
  const brunir = useMemo(() => [-1, 1].map((h) => new THREE.TubeGeometry(brunferill(c, horn, r, h), 120, 0.055, 8)), [c, horn, r])
  const kambur = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c9a0ff', roughness: 0.4, clearcoat: 0.3 }), [])
  const kambstadur = useMemo(() => brunferill(c, horn, r, 1).getPointAt(0.42), [c, horn, r])
  // Tvö efni: ytra byrðið ljóst og innra byrðið dekkra, svo rásin sjáist sem dökk rauf.
  const efni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd9c8', roughness: 0.45, clearcoat: 0.35, side: THREE.FrontSide }), [])
  const innra = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b4705f', roughness: 0.7, side: THREE.BackSide }), [])
  const bl = stig === 'thrjar' ? BLODRUR : stig === 'fimm' ? BLODRUR5 : []
  const heili = useNet('heili')
  const gler = useMemo(() => glerefni('#ffb0a4', 0.12), [])
  // Opin renna snýr á ská að áhorfandanum svo rásin sjáist eftir endilöngu; lokuð pípa liggur þvert.
  return <group rotation={[0, opid ? 0.95 : 0, 0]}>
    {stig !== 'heili' && <>
      <mesh geometry={g} material={efni} raycast={() => null} />
      <mesh geometry={g} material={innra} raycast={() => null} />
      {brunir.map((b, i) => <mesh key={i} geometry={b} material={kambur} raycast={() => null} />)}
    </>}
    {bl.map((b, bi) => {
      const p = c.getPointAt(b.u)
      return <group key={b.id}>
        <mesh position={p} scale={[0.85, 1, 1.15]}><sphereGeometry args={[b.r, 26, 20]} />
          <meshPhysicalMaterial color={b.litur} roughness={0.4} clearcoat={0.4} transparent opacity={0.88} />
        </mesh>
        <Merki position={[p.x, p.y + b.r + 0.08 + (bi % 2) * 0.34, p.z]} texti={b.n} hlid={bi % 2 ? 46 : -46} flokkur="lina" />
      </group>
    })}
    {stig === 'heili' && <group position={[0, -8.42, 0.44]} scale={1.2}>
      {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'midheili', 'bru', 'maenukylfa'].map((n) => heili[n]
        && <mesh key={n} geometry={heili[n]} material={gler} raycast={() => null} />)}
    </group>}
    {!bl.length && stig !== 'heili' && <>
      <Merki position={[0, 0.16, 1.5]} texti="Höfuðendi" hlid={46} flokkur="daufur" />
      <Merki position={[-0.24, 0.16, -2]} texti="Halaendi" hlid={46} flokkur="daufur" />
      <Merki position={kambstadur} texti="Taugakambur" hlid={-46} flokkur="lina" />
    </>}
    {opid && stig !== 'renna' && <Merki position={[0.06, 0.3, 0.1]} texti="Pípan lokast ekki" hlid={46} flokkur="lina fremst" />}
  </group>
}

/* ---------- Börkurinn byggist innan frá og út ---------- */
const BREIDD = 2.6, HAED = 2.2, N_GLIA = 9

export function Barkarsena({ kynslod, ferd }: { kynslod: number; ferd: () => number }) {
  const efni = useMemo(() => ({
    glia: new THREE.MeshPhysicalMaterial({ color: '#8fd0e8', roughness: 0.4, transparent: true, opacity: 0.45, emissive: '#8fd0e8', emissiveIntensity: 0.15 }),
    veggur: new THREE.MeshPhysicalMaterial({ color: '#c9a0ff', roughness: 0.5, transparent: true, opacity: 0.8 }),
    yfir: new THREE.MeshPhysicalMaterial({ color: '#ffd9c8', roughness: 0.6, transparent: true, opacity: 0.35 }),
  }), [])
  const litir = useMemo(() => LOG.map((_, i) => new THREE.Color(`hsl(${20 + i * 34}, 80%, 62%)`)), [])
  const x = (i: number) => (i / (N_GLIA - 1) - 0.5) * BREIDD * 0.86
  return <group>
    {/* Hólfveggurinn neðst og yfirborðið efst */}
    <mesh position={[0, -0.12, 0]} material={efni.veggur} raycast={() => null}><boxGeometry args={[BREIDD, 0.2, 0.6]} /></mesh>
    <mesh position={[0, HAED + 0.08, 0]} material={efni.yfir} raycast={() => null}><boxGeometry args={[BREIDD, 0.1, 0.6]} /></mesh>
    {/* Geislaglían: langir þræðir frá veggnum upp að yfirborðinu */}
    {Array.from({ length: N_GLIA }, (_, i) => <mesh key={i} position={[x(i), HAED / 2, 0]} material={efni.glia} raycast={() => null}>
      <cylinderGeometry args={[0.018, 0.026, HAED, 7]} />
    </mesh>)}
    {/* Frumurnar: hver kynslóð stöðvast í sínu lagi, sú nýjasta fer lengst */}
    {LOG.map(([lag], k) => {
      const komin = k < kynslod, aleid = k === kynslod
      return <Agnir key={lag} n={N_GLIA} litur={`#${litir[k].getHexString()}`} r={0.07} ljos={0.5} f={(i, _t, o) => {
        if (!komin && !aleid) return false
        const y = 0.06 + lagdypt(lag) * HAED * (aleid ? ferd() : 1)
        o.position.set(x(i) + ((i * 37) % 7) * 0.012, y, ((i * 13) % 5) * 0.03 - 0.06)
        return true
      }} />
    })}
    {LOG.map(([lag, n], k) => k <= kynslod && <Merki key={n} position={[-BREIDD / 2 - 0.05, 0.06 + lagdypt(lag) * HAED, 0]} texti={n} hlid={-40} flokkur="daufur" />)}
    <Merki position={[BREIDD / 2 + 0.05, -0.12, 0]} texti="Hólfveggurinn" hlid={40} flokkur="lina" ord="Heilahólf" />
    {!MJO && <Merki position={[BREIDD / 2 + 0.05, HAED / 2, 0]} texti="Geislaglía" hlid={40} flokkur="lina" />}
    <Merki position={[BREIDD / 2 + 0.05, HAED + 0.08, 0]} texti="Yfirborðið" hlid={40} flokkur="daufur" />
  </group>
}

/* ---------- Taugamótin fjölga og grisjast ---------- */
const GREINAR: P3[][] = [
  [[0, 0, 0], [0.18, 0.5, 0.1], [0.3, 1.0, 0.0], [0.5, 1.45, 0.15]],
  [[0, 0, 0], [-0.2, 0.45, -0.1], [-0.36, 0.95, 0.05], [-0.6, 1.35, -0.1]],
  [[0, 0, 0], [0.02, 0.55, -0.2], [0.0, 1.1, -0.3], [0.1, 1.6, -0.25]],
  [[0, 0, 0], [-0.08, 0.4, 0.22], [-0.05, 0.9, 0.4], [-0.25, 1.3, 0.55]],
]
const N_GADDAR = 140

export function Gaddasena({ hlutfall, svaedi }: { hlutfall: () => number; svaedi: Svaedi }) {
  const ferlar = useMemo(() => GREINAR.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')), [])
  const g = useMemo(() => ferlar.map((c) => new THREE.TubeGeometry(c, 40, 0.035, 8)), [ferlar])
  const efni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd9c8', roughness: 0.45, clearcoat: 0.4 }), [])
  const stadir = useMemo(() => {
    const u: { p: THREE.Vector3; n: THREE.Vector3 }[] = []
    for (let i = 0; i < N_GADDAR; i++) {
      const c = ferlar[i % ferlar.length], t = 0.12 + ((i * 0.6180339887) % 1) * 0.86
      const p = c.getPointAt(t), tan = c.getTangentAt(t)
      const n = new THREE.Vector3(0, 1, 0).cross(tan).normalize().applyAxisAngle(tan, (i * 2.3999) % (Math.PI * 2))
      u.push({ p: p.clone().addScaledVector(n, 0.045), n })
    }
    return u
  }, [ferlar])
  const litur = svaedi === 'sjon' ? '#7fc4ff' : '#ff9a6b'
  const skali = useRef(new Float32Array(N_GADDAR))
  return <group position={[0, -0.6, 0]}>
    <mesh position={[0, -0.12, 0]} material={efni} raycast={() => null}><sphereGeometry args={[0.2, 20, 16]} /></mesh>
    {g.map((geo, i) => <mesh key={i} geometry={geo} material={efni} raycast={() => null} />)}
    <Agnir n={N_GADDAR} litur={litur} r={0.045} ljos={0.7} f={(i, _t, o, dt) => {
      const vil = (i / N_GADDAR) < hlutfall() ? 1 : 0
      const s = skali.current
      s[i] += (vil - s[i]) * Math.min(1, dt * 3)
      if (s[i] < 0.05) return false
      o.position.copy(stadir[i].p).addScaledVector(stadir[i].n, 0.02 * s[i])
      o.scale.setScalar(s[i])
      return true
    }} />
    <Merki position={[0, -0.12, 0]} texti="Taugafruma" hlid={-44} flokkur="daufur" />
    {!MJO && <Merki position={[stadir[3].p.x, stadir[3].p.y, stadir[3].p.z]} texti="Taugamót" hlid={44} flokkur="lina" />}
  </group>
}
