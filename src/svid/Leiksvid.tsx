import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import * as THREE from 'three'
import { Ljomi, SKERPA } from '../hjarta/Ljomi'
import { Blad, useFellt, useSimavidmot } from './Blad'
import { Kastljos } from './kastljos'
import { Hradastilling, HR, Klukkan, rauntimi } from './hradi'
import { autt, SimaBlad, Simastillingar, useNytt, useSnerting } from './Simi'
import { HULA, HULUR } from './agnastilling'
import { Hledsla } from './Hledsla'
import { Haus, Undirrod } from './Haus'
import { Radval } from './Radval'
import { useSprengja } from './agnastilling'
import { Agnahjupur, type Straumur } from './Agnahjupur'
import { NySkjar } from './NySkjar'
import { tilBaka } from './leid'
import { Kaflaforsida, useKaflaforsida } from './Kaflaforsida'

export type V3 = [number, number, number]
export interface Horn { fra: V3; a: V3 }

/** Þar sem þetta er sett bætir striginn sjálfur ögnum við líkanið. Ný bylgja fer yfir þær þegar lykill breytist og þær springa út þegar springa er satt. */
export const SjalfAgnir = createContext<{ lykill: string; springa?: boolean } | null>(null)
const ENGIR: Straumur[] = []
/** Rammi utan um kafla: titill og ☰ Efni efst, texti til vinstri og undirsíður neðst. Enginn skrunvegur. */
export function Leiksvid<T extends string>({ titill, heim, hamir, ham, onHam, blad, lykill, stillingar, nidri, simablad, stadur, samantekt, children }: {
  /** Heiti þess sem er skoðað núna. Það stendur á til-baka-takkanum þegar stokkið er héðan. */ stadur?: string; /** Lengri texti á forsíðu kaflans í tölvu. */ samantekt?: ReactNode
  /** Eigið spjald kaflans í síma, í stað línunnar sem má draga upp. */ simablad?: ReactNode
  titill: string; heim: () => void; hamir: [T, string][]; ham: T; onHam: (h: T) => void; blad: ReactNode; lykill: string; stillingar?: ReactNode; nidri?: ReactNode; children: ReactNode
}) {
  const [inn, setInn] = useState(false), [rod, setRod] = useState<HTMLElement | null>(null), rot = useRef<HTMLDivElement>(null)
  const ny = useNytt(), Spjald = ny ? SimaBlad : Blad, F = useKaflaforsida(hamir, ham, onHam, lykill), bak = tilBaka(heim, F.a ? undefined : F.yfirlit), upp = useRef(bak.fara)
  upp.current = bak.fara
  const [springa, sprengja] = useSprengja(), velja = (h: T, takki?: string) => (h === ham ? F.velja(h) : sprengja(() => F.velja(h), takki)())
  useSimavidmot(rot, `${ham} ${lykill} ${F.a}`)
  useSnerting(rot, ny)
  useEffect(() => {
    const id = setTimeout(() => setInn(true), 60)
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') upp.current() }
    addEventListener('keydown', f)
    return () => { clearTimeout(id); removeEventListener('keydown', f) }
  }, [])
  if (ny) return <NySkjar titill={titill} heim={heim} hamir={hamir} ham={ham} onHam={F.velja as (h: string) => void} blad={blad} lykill={`${ham} ${lykill}`} stillingar={stillingar} nidri={nidri} samantekt={samantekt}>{children}</NySkjar>
  return (
    <div className={`leiksvid ${ny ? 's-ny' : ''} ${F.a ? 'k-fram' : ''}`} ref={rot} data-stadur={F.a ? undefined : stadur} data-ham={F.a ? undefined : ham}>
      <div className={`svidsmynd ${inn ? 'inn' : ''}`}><SjalfAgnir value={{ lykill: `${ham} ${lykill}`, springa }}>{children}</SjalfAgnir></div>
      <Hledsla />{ny ? <Simastillingar /> : <Hradastilling />}
      <Haus titill={titill} bak={bak} hamir={hamir} ham={ham} onHam={velja} fram={F.a} yfirlit={F.yfirlit} />
      {F.a ? <Kaflaforsida hamir={hamir} velja={velja} ny={ny} samantekt={samantekt} /> : ny && simablad ? simablad : <Spjald lykill={lykill} prof={hamir.find(([h]) => h === ham)?.[1] === 'Prófa mig'}><Undirrod value={rod}>{blad}</Undirrod></Spjald>}
      <Kastljos lykill={`${ham} ${lykill}`} />
      {stillingar && !F.a && <aside className="stillingar">{stillingar}</aside>}
      <footer className="botn">{!F.a && nidri}<div className="undirrod" ref={setRod} />{ny && <Radval />}</footer>
    </div>
  )
}

const TAN = Math.tan((16 * Math.PI) / 180)
/** Hliðrun og stærð þess sem sést frá hverju sjónarhorni í síma. b er 0 ef líkanið fyllir skjáinn. */
const MAELT = new Map<string, { x: number; y: number; b: number; h: number; /** Fjöldi mælinga. */ n: number }>()
let blad2d: CanvasRenderingContext2D | null = null
/** Finnur hvar á striganum eitthvað er teiknað, sem hlutfall af breidd og hæð. Stakar agnir í jaðrinum eru ekki taldar með. */
function lesaStriga(c: HTMLCanvasElement, hlutfall: number) {
  const W = 96, H = Math.round(W * hlutfall)
  blad2d ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!blad2d) return null
  if (blad2d.canvas.width !== W || blad2d.canvas.height !== H) { blad2d.canvas.width = W; blad2d.canvas.height = H }
  blad2d.drawImage(c, 0, 0, W, H)
  return endamork(blad2d.getImageData(0, 0, W, H).data, W, H)
}
let maelimynd: THREE.WebGLRenderTarget | null = null
/** Sama mæling þegar agnir eru í rýminu. Senan er teiknuð smækkuð án þeirra, svo þær víkki ekki rammann. Svarið kemur þegar skjákortið er búið, svo síðan þarf ekki að bíða eftir því. */
async function lesaAnAgna(gl: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, hlutfall: number) {
  const W = 192, H = Math.round(W * hlutfall)
  if (maelimynd?.height !== H) { maelimynd?.dispose(); maelimynd = new THREE.WebGLRenderTarget(W, H) }
  const a = new Uint8Array(W * H * 4), b = new Uint8ClampedArray(W * H * 4), fyrra = gl.getRenderTarget()
  HULUR.forEach((o) => { o.visible = false }); gl.setRenderTarget(maelimynd); gl.clear(); gl.render(scene, camera); const svar = gl.readRenderTargetPixelsAsync(maelimynd, 0, 0, W, H, a); gl.setRenderTarget(fyrra); HULUR.forEach((o) => { o.visible = true })
  await svar
  // Myndin kemur á hvolfi og í línulegum litum.
  for (let y = 0; y < H; y++) for (let i = 0; i < W * 4; i++) b[y * W * 4 + i] = 255 * (a[(H - 1 - y) * W * 4 + i] / 255) ** (1 / 2.2)
  return endamork(b, W, H)
}
function endamork(p: Uint8ClampedArray, W: number, H: number) {
  const X = new Array<number>(W).fill(0), Y = new Array<number>(H).fill(0)
  let magn = 0
  // Á ljósum grunni, eins og á forsíðunni, er líkanið það sem víkur frá litnum í horninu.
  const ljost = Math.max(p[0], p[1], p[2]) > 120, er = (i: number) => (ljost ? Math.abs(p[i] - p[0]) + Math.abs(p[i + 1] - p[1]) + Math.abs(p[i + 2] - p[2]) > 36 : Math.max(p[i], p[i + 1], p[i + 2]) > 32)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (er(i)) { X[x]++; Y[y]++; magn++ } }
  if (magn < 40) return null
  const endar = (a: number[]) => { const m = magn * 0.004; let s = 0, u = 0, v = a.length - 1; while ((s += a[u]) < m) u++; s = 0; while ((s += a[v]) < m) v--; return [u / a.length, (v + 1) / a.length] }
  const [x0, x1] = endar(X), [y0, y1] = endar(Y)
  return { x0, x1, y0, y1, magn }
}
function Vel({ horn, hlidrun, min, max, simavidd, maela }: { maela: boolean; horn: Horn; hlidrun: number; min: number; max: number; simavidd: number }) {
  const cc = useRef<CameraControls>(null), fyrst = useRef(true)
  useEffect(() => rauntimi(cc.current), [])
  const { size, camera, gl, scene } = useThree()
  const mjo = size.width < 760, fellt = useFellt()
  const ny = useNytt(), plass = useRef(0), hlidrunY = useRef(0), kula = useMemo(() => new THREE.Spherical(), []), fyrriStada = useMemo(() => new THREE.Vector3(), [])
  // Í síma er fjarlægðin miðuð við auða hlutann af skjánum, svo líkanið minnki þegar spjaldið er dregið upp.
  const lykill = JSON.stringify([horn, size.width]), maeling = useRef({ lykill: '', t: 0, magn: -1, snert: false, bidur: false, svar: null as { r: ReturnType<typeof endamork>; lykill: string; stada: THREE.Vector3 } | null })
  const d0 = () => Math.hypot(horn.fra[0] - horn.a[0], horn.fra[1] - horn.a[1], horn.fra[2] - horn.a[2])
  // Fast sjónarhorn er stillt fyrir uppréttan síma. Þegar hann liggur er myndin jafn breið en helmingi lægri, svo farið er nær.
  const fjarlaegd = () => {
    const h = size.height, hF = autt(h).h, fast = !maela && size.width > 0.7 * h, sjalfgefin = d0() * 1.5 * Math.max(fast ? (0.5 * h) / size.width : simavidd, (0.5 * h) / hF), m = MAELT.get(lykill)
    if (!m?.b) return sjalfgefin
    return Math.max(d0() * 0.45, Math.min(sjalfgefin * 1.35, Math.max(m.b / (0.9 * size.width), m.h / (0.9 * hF)) * h / (2 * TAN)))
  }
  const stilla = (mjukt: boolean) => {
    const { fra, a } = horn, m = MAELT.get(lykill), d = fjarlaegd(), u = new THREE.Vector3(fra[0] - a[0], fra[1] - a[1], fra[2] - a[2]).normalize()
    const x = new THREE.Vector3(0, 1, 0).cross(u).normalize(), y = u.clone().cross(x), p = new THREE.Vector3(...a)
    if (m) p.addScaledVector(x, m.x).addScaledVector(y, m.y)
    plass.current = d
    void cc.current?.setFocalOffset(0, 0, 0, false)
    void cc.current?.setLookAt(p.x + u.x * d, p.y + u.y * d, p.z + u.z * d, p.x, p.y, p.z, mjukt)
  }
  useEffect(() => { if (ny) return () => (camera as THREE.PerspectiveCamera).clearViewOffset() }, [ny, camera])
  useEffect(() => {
    const c = cc.current
    if (!c || !ny) return
    const f = () => { maeling.current.snert = true }
    c.addEventListener('controlstart', f)
    return () => c.removeEventListener('controlstart', f)
  }, [ny])
  useFrame(() => {
    if (!ny) return
    const h = size.height, c = cc.current, d = fjarlaegd()
    if (c && plass.current && Math.abs(d / plass.current - 1) > 0.01) { void c.dollyTo(c.getSpherical(kula, true).radius * (d / plass.current), true); plass.current = d }
    const mark = h / 2 - autt(h).midja
    hlidrunY.current += (mark - hlidrunY.current) * (hlidrunY.current ? 1 - Math.exp(-HR.raun * 7) : 1)
    ;(camera as THREE.PerspectiveCamera).setViewOffset(size.width, h, 0, hlidrunY.current, size.width, h)
  })
  // Hvert sjónarhorn er mælt þegar myndin er komin og kyrr. Líkan sem kemst fyrir er sett í miðjuna og látið fylla auða svæðið.
  // Eftir það er fylgst með því hvort líkanið hreyfist út fyrir og ramminn þá víkkaður, þar til notandinn tekur sjálfur við.
  // Forgangur 2 er á eftir teikningunni, annars er striginn tómur þegar hann er lesinn.
  useFrame(() => {
    const M = maeling.current, c = cc.current, nu = performance.now()
    if (!ny || !c || !maela) return
    if (M.lykill !== lykill) Object.assign(M, { lykill, t: nu + (HULUR.size ? 250 : 650), magn: -1, snert: false, svar: null })
    const ferd = fyrriStada.distanceTo(camera.position) > 0.0006 * c.distance; fyrriStada.copy(camera.position)
    const g = MAELT.get(lykill)
    if (M.snert || (!M.svar && (M.bidur || nu < M.t)) || (g && (!g.b || g.n > 7))) return
    const hulid = HULUR.size > 0 && HULA.k > 0.5
    M.t = nu + (hulid ? 70 : g ? 700 : 250)
    const w = size.width, h = size.height
    // Eftir stökk án hreyfingar segist c.active stundum vera á ferð til frambúðar. Þar sem agnir eru er staðan borin saman í staðinn.
    if ((HULUR.size ? ferd : c.active) || Math.abs(hlidrunY.current - h / 2 + autt(h).midja) > 1) return
    if (HULUR.size && !M.svar) {
      const stada = camera.position.clone(); M.bidur = true
      lesaAnAgna(gl, scene, camera, h / w).then((r) => { M.bidur = false; M.svar = { r, lykill, stada } }, () => { M.bidur = false })
      return
    }
    const S = M.svar; M.svar = null
    // Svarið gildir aðeins ef sjónarhornið er enn það sama.
    if (S && (S.lykill !== lykill || S.stada.distanceTo(camera.position) > 0.002 * c.distance)) return
    const r = S ? S.r : lesaStriga(gl.domElement, h / w)
    if (!r || (!g && Math.abs(r.magn - M.magn) > 0.06 * r.magn)) { M.magn = r?.magn ?? -1; return }
    const px = (2 * TAN * c.distance) / h, au = autt(h), V = r.x0 < 0.012, H = r.x1 > 0.988, U = r.y0 < 0.008, N = r.y1 > 0.992
    const X = (f: number) => (g?.x ?? 0) + (f - 0.5) * w * px, Y = (f: number) => (g?.y ?? 0) - (f * h - au.midja) * px
    if (!g && (V || H || U || N)) {
      // Það sem nær út fyrir skjáinn er viljandi nærmynd eða heill líkami og heldur stærðinni. Laus endi er samt látinn nýta plássið.
      const efst = au.midja - au.h / 2 + 8, nedst = au.midja + au.h / 2 - 14, dy = U === N ? (U ? 0 : au.midja - ((r.y0 + r.y1) / 2) * h) : U ? Math.max(0, nedst - r.y1 * h) : efst - r.y0 * h
      MAELT.set(lykill, { x: V || H ? 0 : X((r.x0 + r.x1) / 2), y: Math.max(-0.2, Math.min(0.2, dy / h)) * h * px, b: 0, h: 0, n: 0 })
    } else {
      const b = (r.x1 - r.x0) * w * px, hh = (r.y1 - r.y0) * h * px
      const n = [X(r.x0) - (V ? 0.12 * b : 0), X(r.x1) + (H ? 0.12 * b : 0), Y(r.y1) - (N ? 0.12 * hh : 0), Y(r.y0) + (U ? 0.12 * hh : 0)]
      if (g) { const a = [g.x - g.b / 2, g.x + g.b / 2, g.y - g.h / 2, g.y + g.h / 2]; if (n[0] > a[0] - 0.03 * g.b && n[1] < a[1] + 0.03 * g.b && n[2] > a[2] - 0.03 * g.h && n[3] < a[3] + 0.03 * g.h) return; for (const k of [0, 2]) { n[k] = Math.min(n[k], a[k]); n[k + 1] = Math.max(n[k + 1], a[k + 1]) } }
      MAELT.set(lykill, { x: (n[0] + n[1]) / 2, y: (n[2] + n[3]) / 2, b: n[1] - n[0], h: n[3] - n[2], n: (g?.n ?? 0) + (hulid ? 0 : 1) })
    }
    stilla(!hulid)
  }, 2)
  useEffect(() => {
    if (ny) { stilla(!fyrst.current); fyrst.current = false; return }
    const { fra, a } = horn, k = mjo ? 1.5 : 1
    const d = Math.hypot(fra[0] - a[0], fra[1] - a[1], fra[2] - a[2]) * k
    void cc.current?.setFocalOffset(mjo ? 0 : -hlidrun * d, mjo ? 0.1 * d : 0, 0, !fyrst.current)
    void cc.current?.setLookAt(a[0] + (fra[0] - a[0]) * k, a[1] + (fra[1] - a[1]) * k, a[2] + (fra[2] - a[2]) * k, ...a, !fyrst.current)
    fyrst.current = false
  }, [horn, mjo, hlidrun, ny])
  // Þegar spjaldið er dregið niður á síma sest myndin á miðjan skjáinn.
  useEffect(() => { const c = cc.current; if (c && mjo && !ny) void c.setFocalOffset(0, (fellt ? 0.02 : 0.1) * c.distance, 0, true) }, [fellt, mjo, ny])
  return <CameraControls ref={cc} makeDefault minDistance={ny ? min * 0.6 : min} maxDistance={ny ? max * 1.4 : max} smoothTime={0.5} draggingSmoothTime={0.12} />
}

export function Strigi({ horn, bakgrunnur = '#100a18', ljomi = 0.35, hlidrun = 0.09, min = 2, max = 40, simavidd = 1, maela = true, lota, lysing, children }: { /** Striginn lifir þótt skipt sé um líkan. Þegar þetta breytist stekkur myndavélin á nýja staðinn. */ lota?: string; /** Ósatt þegar sjónarhornið er þegar reiknað í plássið og á ekki að mælast eftir myndinni. */ maela?: boolean; /** Breidd myndar í síma sem kemst ekki öll fyrir. Hærra tala sýnir meira. */ simavidd?: number; horn: Horn; bakgrunnur?: string; ljomi?: number; hlidrun?: number; min?: number; max?: number; lysing: string; children: ReactNode }) {
  const [upphaf] = useState(horn), sjalf = useContext(SjalfAgnir), likan = useRef<THREE.Group>(null)
  return (
    <Canvas dpr={SKERPA} camera={{ fov: 32, near: 0.05, far: 200, position: upphaf.fra }} gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }} scene={{ environmentIntensity: 0.55 }} role="img" aria-label={lysing}>
      <Klukkan />
      <color attach="background" args={[bakgrunnur]} />
      <directionalLight position={[4, 8, 9]} intensity={1.35} color="#fff1e6" />
      <directionalLight position={[-8, 2, -5]} intensity={1.1} color="#8fa6ff" />
      <directionalLight position={[4, -6, -3]} intensity={0.6} color="#ff6a8c" />
      {sjalf ? <><group ref={likan}>{children}</group><Agnahjupur rot={likan} sena={lota ?? lysing} lykill={`${lota ?? lysing}|${sjalf.lykill}`} springa={sjalf.springa ? 1 : 0} svif={0.8} stor={0} straumar={ENGIR} fjarlaegd={1.5 * Math.hypot(horn.fra[0] - horn.a[0], horn.fra[1] - horn.a[1], horn.fra[2] - horn.a[2])} /></> : children}
      <Vel key={lota} horn={horn} hlidrun={hlidrun} min={min} max={max} simavidd={simavidd} maela={maela} />
      <Ljomi styrkur={ljomi} throskuldur={1} />
    </Canvas>
  )
}

/** Gler sem lýsist á brúnum. */
export function glerefni(litur: string, styrkur = 1) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { c: { value: new THREE.Color(litur) }, s: { value: styrkur } },
    vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 c;uniform float s;varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(c,(.05+f*.7)*s);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  })
}

/** Slanga með breytilega miðlínu. Punktarnir eru uppfærðir í hverjum ramma. */
export class Slanga {
  geo = new THREE.BufferGeometry()
  p: Float32Array
  private stada: THREE.BufferAttribute; private vigur: THREE.BufferAttribute
  constructor(public n: number, public hr = 7) {
    this.p = new Float32Array(n * 3)
    this.stada = new THREE.BufferAttribute(new Float32Array((n + 2) * hr * 3), 3); this.vigur = new THREE.BufferAttribute(new Float32Array((n + 2) * hr * 3), 3)
    this.geo.setAttribute('position', this.stada); this.geo.setAttribute('normal', this.vigur)
    const i: number[] = []
    for (let a = 0; a < n + 1; a++) for (let b = 0; b < hr; b++) { const c = (b + 1) % hr; i.push(a * hr + b, a * hr + c, (a + 1) * hr + b, a * hr + c, (a + 1) * hr + c, (a + 1) * hr + b) }
    this.geo.setIndex(i)
  }
  uppfaera(r: number | ((u: number) => number)) {
    const { n, hr, p } = this, S = this.stada.array as Float32Array, V = this.vigur.array as Float32Array
    let nx = 0.31, ny = 0.92, nz = 0.24
    for (let a = 0; a < n + 2; a++) {
      const k = Math.min(n - 1, Math.max(0, a - 1)), k0 = Math.max(0, k - 1) * 3, k1 = Math.min(n - 1, k + 1) * 3
      let tx = p[k1] - p[k0], ty = p[k1 + 1] - p[k0 + 1], tz = p[k1 + 2] - p[k0 + 2]
      const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl
      const d = nx * tx + ny * ty + nz * tz; nx -= d * tx; ny -= d * ty; nz -= d * tz
      const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx
      const endi = a === 0 || a === n + 1, R = endi ? 0 : typeof r === 'number' ? r : r(k / (n - 1)), ut = endi ? (a === 0 ? -1 : 1) * (typeof r === 'number' ? r : r(k / (n - 1))) * 0.6 : 0
      for (let b = 0; b < hr; b++) {
        const w = (b / hr) * 6.28318, c = Math.cos(w), s = Math.sin(w), j = (a * hr + b) * 3
        const vx = nx * c + bx * s, vy = ny * c + by * s, vz = nz * c + bz * s
        S[j] = p[k * 3] + vx * R + tx * ut; S[j + 1] = p[k * 3 + 1] + vy * R + ty * ut; S[j + 2] = p[k * 3 + 2] + vz * R + tz * ut
        V[j] = endi ? Math.sign(ut) * tx : vx; V[j + 1] = endi ? Math.sign(ut) * ty : vy; V[j + 2] = endi ? Math.sign(ut) * tz : vz
      }
    }
    this.stada.needsUpdate = true; this.vigur.needsUpdate = true
  }
}
export const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
/** Endurtekjanleg slembitala. */
export const slembi = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
export const useVigra = () => useMemo(() => ({ o: new THREE.Object3D(), v: new THREE.Vector3(), w: new THREE.Vector3(), l: new THREE.Color() }), [])
