import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Html, OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

export interface Still { litur: string; gegn?: number; synilegt?: boolean; ljomi?: boolean; merki?: string; smellt?: boolean; draugur?: boolean }
type Velja = (n: string) => void
type StillFn = (n: string) => Still

const draugaefni = (litur: string) =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { c: { value: new THREE.Color(litur) } },
    vertexShader: 'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 c;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(c,.05+f*.55);}',
  })

function Hlutur({ geo, nafn, still, onVelja }: { geo: THREE.BufferGeometry; nafn: string; still: Still; onVelja?: Velja }) {
  const [yfir, setYfir] = useState(false)
  const draugur = useMemo(() => (still.draugur ? draugaefni(still.litur) : null), [still.draugur, still.litur])
  const midja = useMemo(() => {
    geo.computeBoundingBox()
    return geo.boundingBox!.getCenter(new THREE.Vector3())
  }, [geo])
  if (still.synilegt === false) return null
  const virkt = !!still.smellt && !!onVelja
  const gegn = still.gegn ?? 1
  const atburdir = virkt
    ? {
        onClick: (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); if (e.delta < 6) onVelja!(nafn) },
        onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setYfir(true); document.body.style.cursor = 'pointer' },
        onPointerOut: () => { setYfir(false); document.body.style.cursor = '' },
      }
    : { raycast: () => null }
  return (
    <mesh key={virkt ? 'virkt' : 'ovirkt'} geometry={geo} {...atburdir}>
      {draugur ? (
        <primitive object={draugur} attach="material" />
      ) : (
        <meshStandardMaterial key={gegn < 1 ? 'g' : 'h'} color={still.litur} roughness={0.55} side={THREE.DoubleSide} transparent={gegn < 1} opacity={gegn} depthWrite={gegn > 0.5} emissive={still.litur} emissiveIntensity={still.ljomi ? 0.4 : yfir ? 0.25 : 0.04} />
      )}
      {still.merki && (
        <Html position={midja} center style={{ pointerEvents: 'none' }} zIndexRange={[5, 0]}>
          <span className="merki3d">{still.merki}</span>
        </Html>
      )}
    </mesh>
  )
}

function Likan({ url, still, onVelja }: { url: string; still: StillFn; onVelja?: Velja }) {
  const { scene } = useGLTF(url, false, false)
  const hlutar = useMemo(() => {
    const ut: [string, THREE.BufferGeometry][] = []
    scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) ut.push([o.name, (o as THREE.Mesh).geometry]) })
    return ut
  }, [scene])
  return <>{hlutar.map(([n, geo]) => <Hlutur key={n} nafn={n} geo={geo} still={still(n)} onVelja={onVelja} />)}</>
}

const kula = (x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
  const g = new THREE.SphereGeometry(1, 24, 18)
  g.scale(sx, sy, sz)
  g.translate(x, y, z)
  return g
}
function sameina(gs: THREE.BufferGeometry[]) {
  const p: number[] = [], n: number[] = [], i: number[] = []
  for (const g of gs) {
    const o = p.length / 3
    p.push(...g.attributes.position.array)
    n.push(...g.attributes.normal.array)
    i.push(...Array.from(g.index!.array, (v) => v + o))
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3))
  g.setIndex(i)
  return g
}

// Teiknuð form: skjaldkirtill og kalkkirtlar eru ekki í BodyParts3D.
function Teiknad({ still, onVelja }: { still: StillFn; onVelja?: Velja }) {
  const [skj, kalk] = useMemo(() => [
    sameina([kula(0.18, 5.26, 0.1, 0.1, 0.24, 0.11), kula(-0.18, 5.26, 0.1, 0.1, 0.24, 0.11), kula(0, 5.16, 0.23, 0.16, 0.07, 0.035)]),
    sameina([[0.17, 5.38], [-0.17, 5.38], [0.17, 5.13], [-0.17, 5.13]].map(([x, y]) => kula(x, y, 0, 0.035, 0.045, 0.03))),
  ], [])
  return (
    <>
      <Hlutur geo={skj} nafn="skjaldkirtill" still={still('skjaldkirtill')} onVelja={onVelja} />
      <Hlutur geo={kalk} nafn="kalkkirtlar" still={still('kalkkirtlar')} onVelja={onVelja} />
    </>
  )
}

interface Styring { target: THREE.Vector3; update: () => void }
function Myndavel({ mid, fjar }: { mid: [number, number, number]; fjar: number }) {
  const { camera, controls, invalidate } = useThree()
  const aFerd = useRef(false)
  const fyrst = useRef(true)
  const [x, y, z] = mid
  useEffect(() => {
    if (fyrst.current) { fyrst.current = false; return }
    aFerd.current = true
    invalidate()
  }, [x, y, z, fjar, invalidate])
  useFrame((_, dt) => {
    const c = controls as unknown as Styring | null
    if (!aFerd.current || !c) return
    const kyrrt = matchMedia('(prefers-reduced-motion: reduce)').matches
    const k = kyrrt ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 5)
    const stefna = camera.position.clone().sub(c.target).normalize()
    const nu = camera.position.distanceTo(c.target)
    const m = new THREE.Vector3(x, y, z)
    c.target.lerp(m, k)
    const ny = nu + (fjar - nu) * k
    camera.position.copy(c.target).addScaledVector(stefna, ny)
    c.update()
    if (c.target.distanceTo(m) < 0.01 && Math.abs(ny - fjar) < 0.02) aFerd.current = false
    else invalidate()
  })
  return null
}

function Tilbuid({ lata }: { lata: (v: boolean) => void }) {
  useEffect(() => lata(true), [lata])
  return null
}

interface Props { url: string; still: StillFn; onVelja?: Velja; mid: [number, number, number]; fjar: number; teiknad?: boolean; lysing: string; children?: ReactNode }
export default function Sena({ url, still, onVelja, mid, fjar, teiknad, lysing, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [nalaegt, setNalaegt] = useState(false)
  const [tilbuid, setTilbuid] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNalaegt(true); o.disconnect() } }, { rootMargin: '500px' })
    o.observe(ref.current!)
    return () => o.disconnect()
  }, [])
  const [upphaf] = useState(() => ({ mid, stada: [mid[0], mid[1], mid[2] + fjar] as [number, number, number] }))
  return (
    <div className="sena" ref={ref}>
      <div className="strigi" role="img" aria-label={lysing}>
        {nalaegt && (
          <Canvas frameloop="demand" dpr={[1, 2]} camera={{ position: upphaf.stada, fov: 38, near: 0.05, far: 100 }}>
            <ambientLight intensity={1.1} />
            <directionalLight position={[4, 8, 10]} intensity={2.1} />
            <directionalLight position={[-6, 2, -8]} intensity={1.1} color="#b9b0ff" />
            <Suspense fallback={null}>
              <Likan url={url} still={still} onVelja={onVelja} />
              {teiknad && <Teiknad still={still} onVelja={onVelja} />}
              <Tilbuid lata={setTilbuid} />
            </Suspense>
            <OrbitControls makeDefault target={upphaf.mid} enablePan={false} enableZoom={false} />
            <Myndavel mid={mid} fjar={fjar} />
          </Canvas>
        )}
      </div>
      {!tilbuid && <span className="merki3d stada">Sæki líkan…</span>}
      {children}
    </div>
  )
}
