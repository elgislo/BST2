/* Flipinn Inn: líkaminn með tánni við borðfót, boðin þrjú og heilinn. Senan les og skrifar G (inn-heimur.ts) í hverjum ramma. */
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Hluti } from '../lifur/efni'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { mjuk } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useNet } from '../sjukdomar/Senur'
import { beygja, Fotleggir, type Taugleid } from '../maena/Fotur'
import { Maena } from '../maena/Likon'
import { Linsa, type Linsusyn } from './Innlinsa'
import { BK, BORD, HEILI_GRP, SVEIFLA, TAA, endurstilla, ferill, heiliPos, legPunktar, maenuPunktar, type Inn, type P3 } from './inn-heimur'
import { GERDIR, THRAEDIR, VEG, hitta, skref, vegur, type Gerd, type Puls, type Stig } from './inn-likan'

/** Nuddhraðinn sem telst fullt nudd, í punktum á sekúndu. */
const NUDDHRADI = 230
const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)')

/* ---------- Borðfóturinn ---------- */
function Bordfotur({ G }: { G: Inn }) {
  const m = useRef<THREE.MeshPhysicalMaterial[]>([])
  useFrame((_, dt) => { const s = G.h.stig === 'bid' || G.h.stig === 'hlaup' ? 0.85 : 0.08; m.current.forEach((x) => { x.opacity += (s - x.opacity) * Math.min(1, (HR.stopp ? HR.raun : dt) * 4); x.depthWrite = x.opacity > 0.7 }) })
  return <group position={[BORD[0], BORD[1], BORD[2]]}>
    <mesh position={[0, 2.5, 0]} raycast={() => null}><boxGeometry args={[0.95, 5, 0.95]} /><meshPhysicalMaterial ref={(e) => { if (e) m.current[0] = e }} color="#322844" roughness={0.42} clearcoat={0.35} transparent /></mesh>
    <mesh position={[0, 5.12, 1.1]} raycast={() => null}><boxGeometry args={[1.5, 0.26, 3.6]} /><meshPhysicalMaterial ref={(e) => { if (e) m.current[1] = e }} color="#413458" roughness={0.38} clearcoat={0.4} transparent /></mesh>
  </group>
}

/* ---------- Heilinn ---------- */
export interface Komid { ab: boolean; ad: boolean; c: boolean }
function Heili({ komid }: { komid: Komid }) {
  const g = useNet('heili')
  const lit = (a: string) => ({ a, b: '#7a4a4a', tid: 5, hryf: 0.02 })
  const sky = komid.ad ? THRAEDIR.ad.litur : THRAEDIR.ab.litur, stuka = komid.c ? THRAEDIR.c.litur : THRAEDIR.ad.litur
  return <group scale={BK} position={HEILI_GRP}>
    {(['ennisblad', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'hreyfiborkur'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={lit('#d8a8a0')} birta={0.2} />)}
    <Hluti geo={g.skynborkur} gerd={lit('#8ac4ff')} birta={komid.ab ? 0.85 : 0.4} litur={komid.ab ? sky : undefined} valid={komid.ab} />
    <Hluti geo={g.stuka} gerd={lit('#f0c8a0')} birta={komid.ad || komid.c ? 0.9 : 0.45} litur={komid.ad || komid.c ? stuka : undefined} valid={komid.ad || komid.c} />
    {['midheili', 'bru', 'maenukylfa'].map((n) => <Hluti key={n} geo={g[n]} gerd={lit('#e6cdb0')} birta={komid.c ? 0.78 : 0.3} litur={komid.c ? THRAEDIR.c.litur : undefined} valid={komid.c} />)}
  </group>
}
/** Miðjur svæðanna í heimshnitum, svo boðin og blossarnir lendi á réttum stað. */
function useMidjur() {
  const g = useNet('heili')
  return useMemo(() => {
    const m = (n: string) => { const b = new THREE.Box3().setFromBufferAttribute(g[n].attributes.position as THREE.BufferAttribute); return heiliPos(b.getCenter(new THREE.Vector3())) }
    const skyn = m('skynborkur'), stuka = m('stuka'), stofn = ['midheili', 'bru'].map(m).reduce((a, b) => a.add(b), new THREE.Vector3()).multiplyScalar(0.5)
    return { skyn, stuka, stofn, topp: new THREE.Vector3(0, 8.9, 0) }
  }, [g])
}

/* ---------- Stjórnandinn ---------- */
interface Bidja { stig: (s: Stig) => void; komid: (k: Komid) => void; texti: (g: Gerd | null) => void }
function Stjori({ G, bidja, midjur }: { G: Inn; bidja: Bidja; midjur: ReturnType<typeof useMidjur> }) {
  const { camera, gl } = useThree()
  const taa = useRef<THREE.Group>(null), spurn = useRef<THREE.Mesh>(null), verk = useRef<THREE.Mesh>(null), nudd = useRef<THREE.Mesh>(null), bl = useRef<(THREE.Mesh | null)[]>([])
  const v = useMemo(() => new THREE.Vector3(), []), w = useMemo(() => new THREE.Vector3(), []), sidast = useRef<Stig>('bid'), kom = useRef<Komid>({ ab: false, ad: false, c: false })
  useEffect(() => { bidja.stig(G.h.stig) }, [bidja, G])
  const blossa = (p: THREE.Vector3, litur: string, st = 1) => { G.bl.push({ p: p.clone(), litur, sc0: G.sc, st }); if (G.bl.length > 8) G.bl.shift() }
  useFrame((_, dt) => {
    G.sc += dt
    const h = G.h
    // Sveiflan og höggið.
    if (G.sveifla !== null && G.hogg < 0) {
      const u = Math.min(1, (G.sc - G.sveifla) / SVEIFLA.lengd)
      G.bend.mjodm = SVEIFLA.mjodm * Math.pow(u, 1.6); G.bend.hne = 0.75 * Math.sin(Math.PI * Math.min(1, u * 1.05)) * (1 - u * 0.4)
      if (u >= 1) {
        G.hogg = G.sc; hitta(h); G.bend.hne = 0
        v.set(...TAA); beygja(v, G.bend.mjodm, 0); blossa(v, '#ff6a50', 0.8)
        if (!ROLEGT.matches) gl.domElement.closest('.svidsmynd')?.animate([{ translate: '0 0' }, { translate: '-9px 5px' }, { translate: '8px -6px' }, { translate: '-5px 4px' }, { translate: '3px -2px' }, { translate: '0 0' }], { duration: 340, easing: 'ease-out' })
      }
    } else if (G.hogg >= 0) {
      const r = Math.min(1, (G.sc - G.hogg) / 0.9), a = 1 - mjuk(0.04, 1, r)
      G.bend.mjodm = SVEIFLA.mjodm * a; G.bend.hne = 0.16 * Math.sin(Math.PI * Math.min(1, r * 1.3)) * a
    }
    // Nuddið kemur frá notandanum: punktar sem fingurinn fór á rammanum, eða bilstöngin.
    if (dt > 0) {
      // Jafnað yfir nokkra ramma svo nuddið detti ekki niður þegar fingurinn snýr við.
      const raun = Math.max(HR.raun, 1 / 240); G.nudd += (G.dist / raun - G.nudd) * Math.min(1, raun / 0.18)
      const hrada = G.tak ? 0.9 : Math.min(1, G.nudd / NUDDHRADI)
      G.dist = 0
      skref(h, dt, hrada)
    }
    for (const e of h.ev.splice(0)) {
      if (e.k === 'maena' && (h.stig !== 'hlaup' || e.leidtogi)) {
        G.lens[G.li++ % G.lens.length] = { g: e.g, fer: e.fer, col: false, sc0: G.sc }
        if (e.g === 'ab') G.lens[G.li++ % G.lens.length] = { g: e.g, fer: true, col: true, sc0: G.sc }
      }
      if (e.k === 'heili' && e.leidtogi) {
        G.heili[e.g] = true; kom.current = { ...G.heili }; bidja.komid(kom.current); bidja.texti(e.g)
        blossa(e.g === 'ab' ? midjur.skyn : e.g === 'ad' ? midjur.stuka : midjur.stofn, THRAEDIR[e.g].litur, e.g === 'c' ? 1.3 : 1)
      }
    }
    if (h.stig !== sidast.current) { sidast.current = h.stig; bidja.stig(h.stig) }
    if (h.stig === 'bid' && kom.current.ab) { kom.current = { ab: false, ad: false, c: false }; bidja.komid(kom.current); bidja.texti(null) }
    // Táin: staða í heimi og á skjánum.
    const t = taa.current
    if (t) {
      v.set(...TAA); beygja(v, G.bend.mjodm, G.bend.hne); t.position.copy(v)
      v.project(camera)
      const r = gl.domElement.getBoundingClientRect()
      w.setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(0.8).add(t.position).project(camera)
      const x = r.left + ((v.x + 1) / 2) * r.width, y = r.top + ((1 - v.y) / 2) * r.height, x2 = r.left + ((w.x + 1) / 2) * r.width
      G.skjar.x = x; G.skjar.y = y; G.skjar.r = Math.abs(x2 - x)
    }
    // Bendillinn, meiðslin og nuddið á tánni.
    const stig = h.stig, bid = stig === 'bid', n = THREE.MathUtils.clamp(h.verkur, 0, 1), p = Math.sin(G.sc * 4.2) * 0.5 + 0.5
    if (spurn.current) { const s = (stig === 'bid' || stig === 'nudda') && !G.tak && G.h.inn < 0.2 ? 1 : 0, m = spurn.current.material as THREE.MeshBasicMaterial; m.opacity += (s * (0.45 + 0.4 * p) - m.opacity) * Math.min(1, dt * 8); spurn.current.scale.setScalar(0.92 + 0.2 * p); spurn.current.quaternion.copy(camera.quaternion) }
    if (verk.current) { const m = verk.current.material as THREE.MeshBasicMaterial; m.opacity = bid ? 0 : 0.12 + 0.3 * n; verk.current.scale.setScalar(0.42 + 0.2 * n + 0.03 * p) }
    if (nudd.current) { const m = nudd.current.material as THREE.MeshBasicMaterial; m.opacity += ((h.inn > 0.15 ? 0.14 + 0.38 * h.g : 0) - m.opacity) * Math.min(1, dt * 10 + 0.02); nudd.current.scale.setScalar(0.7 + 0.25 * Math.sin(G.sc * 18) * h.inn + 0.3 * h.g) }
    // Blossar: stækka og dofna.
    bl.current.forEach((m, i) => {
      const b = G.bl[i]
      if (!m) return
      const u = b ? (G.sc - b.sc0) / 0.9 : 2
      m.visible = !!b && u >= 0 && u < 1
      if (m.visible && b) { m.position.copy(b.p); m.scale.setScalar((0.35 + 1.5 * u) * b.st); const q = m.material as THREE.MeshBasicMaterial; q.color.set(b.litur); q.opacity = 0.7 * (1 - u) * (1 - u) }
    })
  })
  return <>
    <group ref={taa}>
      <mesh ref={spurn} raycast={() => null} renderOrder={10}><torusGeometry args={[0.62, 0.05, 12, 48]} /><meshBasicMaterial color="#ffe2a8" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
      <mesh ref={verk} raycast={() => null} renderOrder={10}><sphereGeometry args={[1, 24, 18]} /><meshBasicMaterial color="#ff4a3a" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
      <mesh ref={nudd} raycast={() => null} renderOrder={11}><sphereGeometry args={[1, 24, 18]} /><meshBasicMaterial color="#6fb8ff" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
    </group>
    {Array.from({ length: 8 }, (_, i) => <mesh key={i} ref={(m) => { bl.current[i] = m }} visible={false} raycast={() => null} renderOrder={12}><sphereGeometry args={[1, 24, 18]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>)}
  </>
}

/* ---------- Boðin ---------- */
const FJOLDI = 18
/** Boðin á leiðinni, eitt Agnir fyrir hverja gerð. Fremstu fjórar kúlurnar eru leiðtoginn með slóða, hinar boðin sem fylgja. */
function Bod({ G, g, leg, maenu }: { G: Inn; g: Gerd; leg: THREE.CatmullRomCurve3; maenu: THREE.CatmullRomCurve3 }) {
  const lis = useRef<{ sc: number; a: Puls[]; l: Puls | null }>({ sc: -1, a: [], l: null })
  const stadsetja = (p: Puls, d: number, o: THREE.Object3D) => {
    if (d <= 0) return false
    const h = G.h
    if (d < VEG.fotur) { leg.getPointAt(d / VEG.fotur, o.position); beygja(o.position, G.bend.mjodm, G.bend.hne) }
    else { if (p.maenu && !p.fer) return false; if (p.heila) return false; maenu.getPointAt(Math.min(1, (d - VEG.fotur) / VEG.maena), o.position) }
    return true
  }
  return <Agnir n={FJOLDI} litur={THRAEDIR[g].litur} ljos={1.2} f={(i, _t, o) => {
    const L = lis.current
    if (L.sc !== G.sc) { L.sc = G.sc; L.a = []; L.l = null; for (const p of G.h.puls) if (p.g === g) { if (p.leidtogi) L.l = p; else if (G.h.stig !== 'hlaup') L.a.push(p) } }
    if (i < 4) { if (!L.l) return false; const d = vegur(G.h, L.l) - i * 0.045 * (g === 'ab' ? 1.6 : g === 'ad' ? 1.2 : 0.4); if (!stadsetja(L.l, d, o)) return false; o.scale.setScalar(1.35 - i * 0.28); return }
    const p = L.a[i - 4]
    if (!p) return false
    if (!stadsetja(p, vegur(G.h, p), o)) return false
    o.scale.setScalar(g === 'ab' ? 0.55 : 0.8)
  }}><sphereGeometry args={[0.13, 16, 12]} /></Agnir>
}

/* ---------- Líkaminn ---------- */
export function Innsena({ G, syn, bidja, merki, texti, stig, simi }: { G: Inn; syn: Linsusyn; bidja: Bidja; merki: boolean; texti: Gerd | null; stig: Stig; simi: boolean }) {
  const midjur = useMidjur(), [komid, setKomid] = useState<Komid>({ ab: false, ad: false, c: false })
  const B = useMemo<Bidja>(() => ({ ...bidja, komid: (k) => { setKomid(k); bidja.komid(k) } }), [bidja])
  const F = useMemo(() => {
    const t = midjur.stuka.toArray() as P3
    const lei = GERDIR.map((g) => ({ g, leg: legPunktar(g), mae: maenuPunktar(g, t) }))
    const tau: Taugleid[] = lei.map((x) => ({ litur: THRAEDIR[x.g].litur, r: 0.05, p: [...x.leg, ...x.mae.slice(1)] }))
    return { tau, kv: lei.map((x) => ({ g: x.g, leg: ferill(x.leg), mae: ferill(x.mae) })) }
  }, [midjur])
  const virk = (i: number) => { const h = G.h, g = GERDIR[i]; if (h.stig === 'bid') return 0; const f = h.puls.some((p) => p.leidtogi && p.g === g && !p.heila); return f ? 1 : g === 'ab' ? h.inn * 0.8 : g === 'ad' ? 0.35 : 0.55 + 0.3 * (1 - h.g) }
  return <>
    <Fotleggir f={() => G.bend} leidir={F.tau} taug={virk} hud={0.7} />
    <Maena litud={0.3} raetur={false} birta={0.7} />
    <Bordfotur G={G} />
    <Heili komid={komid} />
    <Stjori G={G} bidja={B} midjur={midjur} />
    {F.kv.map((x) => <Bod key={x.g} G={G} g={x.g} leg={x.leg} maenu={x.mae} />)}
    <Linsa G={G} syn={syn} merki={merki} simi={simi} />
    {texti && <Merki key={texti} position={[0, 7.7, 0.4]} hlid={-130} texti={THRAEDIR[texti].setning} flokkur={`lina fremst inn-hugs inn-t-${texti}`} />}
    {(stig === 'bid' || stig === 'nudda') && <Merki key={stig} position={[TAA[0] - 0.3, TAA[1] + 0.6, TAA[2]]} hlid={-70} texti={stig === 'bid' ? 'Smelltu á tána' : 'Nuddaðu hér'} flokkur="lina fremst" />}
    {merki && <>
      <Merki position={[-0.1, 3.3, -0.2]} hlid={-80} texti="Mæna" flokkur="lina" />
      <Merki position={[0, 7.4, 0.5]} hlid={80} texti="Heilinn" flokkur="lina" />
    </>}
  </>
}
export { endurstilla }
