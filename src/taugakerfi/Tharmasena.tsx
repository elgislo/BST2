import { Suspense, useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { HR } from '../svid/hradi'
import { mjuk } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useVef } from '../sjukdomar/Senur'
import { vefjaefni } from '../svid/vefur'
import { Renna } from '../tharmar/renna'
import { L, nidur, R0, samdrattur, skref, teygja, upp } from './tharma-likan'
import type { Heimur } from './tharma-heimur'
import { GULL, netefni, skrifaVirkni, TEAL, virkniTexti } from './tharma-net'
import { Taugarnar, type Taugaval } from './Tharmataugar'

const NK = 120, W = 0.1, ARC: [number, number] = [Math.PI * 0.42, Math.PI * 1.58]
const LITIR_BITA = (h: number) => (h < 0.8 ? '#e0ad62' : h < 1.1 ? '#c98a44' : '#a86432')
const INNI = 10, BID = 5, ROLEGT = matchMedia('(prefers-reduced-motion: reduce)').matches

/** Veggurinn með vöðvalögunum, taugaflækjunum tveimur og bitunum. Allt er teiknað eftir stöðunni í tharma-likan.ts. */
function Gardur({ G, lodrett }: { G: Heimur; lodrett: boolean }) {
  const rn = useMemo(() => [0, 1, 2].map(() => new Renna(NK, 34, ...ARC)), []), nr = useMemo(() => [new Renna(NK, 40, ...ARC), new Renna(NK, 40, ...ARC)], [])
  const tex = useMemo(virkniTexti, []), mA = useMemo(() => netefni(GULL, tex, false), [tex]), mM = useMemo(() => netefni(TEAL, tex, true), [tex])
  const m = [useVef({ a: '#b0605e', b: '#6e3236', tid: 3, hryf: 0.03, gljai: 0.9, tvihlida: true, gegn: 0.3 }), useVef({ a: '#8a3038', b: '#4e1620', tid: 5, hryf: 0.04, gljai: 0.4, tvihlida: true, gegn: 0.5 }), useVef({ a: '#a05a52', b: '#6a3038', tid: 1.4, hryf: 0.015, gljai: 0.8, tvihlida: true, gegn: 0.78 })]
  const bm = useMemo(() => { const x = vefjaefni({ a: '#ffffff', b: '#7a4a24', tid: 5, hryf: 0.03, gljai: 0.5 }); return x }, [])
  const B = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), [])
  const rr = useMemo(() => new Float32Array(NK + 1), []), lif = useRef(1), t = useRef(0)
  const leid = useRef<THREE.Group>(null), slys = useRef<THREE.Mesh>(null), lyk = useRef<THREE.Mesh>(null), bildur = useRef<THREE.Mesh>(null)
  const radius = (x: number) => { const k = Math.min(NK, Math.max(0, ((x + L / 2) / L) * NK)), i = Math.min(NK - 1, Math.floor(k)); return rr[i] + (rr[i + 1] - rr[i]) * (k - i) }
  useEffect(() => { m.forEach((x) => { x.depthWrite = false }); return () => { tex.dispose() } }, [tex]) // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), s = G.s; t.current += dt * (ROLEGT ? 0.15 : 1); lif.current += ((s.net > 0 ? 1 : 0.1) - lif.current) * Math.min(1, dt * 3)
    for (let k = 0; k <= NK; k++) { const x = -L / 2 + (L * k) / NK; rr[k] = R0 * (1 - 0.72 * samdrattur(s, x)) + teygja(s, x) }
    const set = (k: number, ut: THREE.Vector3) => { ut.set(-L / 2 + (L * k) / NK, 0, 0) }
    rn[0].uppfaera(set, (k) => rr[k], (k) => rr[k] + W); rn[1].uppfaera(set, (k) => rr[k] + W, (k) => rr[k] + W * 2.3); rn[2].uppfaera(set, (k) => rr[k] + W * 2.3, (k) => rr[k] + W * 2.7)
    nr[0].uppfaera(set, (k) => rr[k] + W * 1.7, (k) => rr[k] + W * 1.7); nr[1].uppfaera(set, (k) => rr[k] + W * 1.04, (k) => rr[k] + W * 1.04)
    skrifaVirkni(tex, s, lif.current); mA.uniforms.t.value = mM.uniforms.t.value = t.current; mA.uniforms.lif.value = mM.uniforms.lif.value = 0.35 + 0.65 * lif.current
    // Þensla litar vegginn rauðan.
    const T = s.thensla, bl = T > 0.6 ? 0.5 + 0.5 * Math.sin(t.current * 9) : 1
    for (const x of m) { x.emissive.set('#ff2a22'); x.emissiveIntensity = T * 0.55 * bl }
    // Bitarnir og þeir sem bíða við munninn.
    const M = B.current; if (!M) return
    const bit = (i: number, x: number, h: number, r: number, lit: string, k = 1) => { o.position.set(x, 0, 0); o.rotation.set(i, 0, 0); o.scale.set(h * 1.02 * k, r * k, r * k); o.updateMatrix(); M.setMatrixAt(i, o.matrix); c.set(lit); M.setColorAt(i, c) }
    for (let i = 0; i < INNI; i++) { const b = s.bitar[i]; if (b) bit(i, b.x, b.h, Math.min(1.5, radius(b.x) * 0.9), LITIR_BITA(b.h)); else bit(i, 0, 0, 0, '#000') }
    let bx = -L / 2 - 0.5
    for (let i = 0; i < BID; i++) { const h = s.bid[i]; if (h && i < 3 && s.leikur) { bx -= h; bit(INNI + i, bx, h, 0.95, s.lok === 'tapadi' && s.orsok === 'bid' ? '#ff6a58' : LITIR_BITA(h)); bx -= h + 0.35 } else bit(INNI + i, 0, 0, 0, '#000') }
    M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true
    // Hjálp á fyrsta bitanum: hringur og örvar sýna hvar á að kreista.
    const g = leid.current, b0 = s.bitar[0]
    if (g) { const sy = G.fasi === 'leikur' && s.hreyft < 1 && s.t > 0.4 && !!b0; g.visible = sy; if (sy) { g.position.x = Math.max(-L / 2 + 0.4, b0.x - b0.h - 1.3); const p = 0.5 + 0.5 * Math.sin(t.current * 5); (g.children[0] as THREE.Mesh).scale.setScalar(0.92 + 0.12 * p); g.children.slice(1).forEach((a, i) => { const u = (t.current * 0.9 + i / 3) % 1; a.position.x = -0.9 + u * 2.4; a.scale.setScalar(Math.sin(u * Math.PI)) }) } }
    const sl = slys.current; if (sl) { sl.visible = s.lok === 'tapadi'; sl.position.x = s.slys; sl.scale.setScalar(1 + 0.12 * Math.sin(t.current * 8)) }
    const k = lyk.current; if (k) { k.visible = G.lyk.virkt && G.fasi === 'leikur'; k.position.x = G.lyk.x; k.scale.setScalar(G.lyk.nidri ? 0.85 : 1) }
    const bd = bildur.current; if (bd) { bd.visible = G.fasi === 'leikur' && s.bid.length > 0 && !s.lok; (bd.material as THREE.MeshBasicMaterial).opacity = 0.25 + 0.2 * Math.sin(t.current * 7) }
  })
  const hring = (r: number, w: number) => <torusGeometry args={[r, w, 10, 48]} />
  return <group>
    <mesh geometry={rn[2].geo} material={m[2]} renderOrder={1} raycast={() => null} frustumCulled={false} />
    <mesh geometry={rn[1].geo} material={m[1]} renderOrder={2} raycast={() => null} frustumCulled={false} />
    <mesh geometry={nr[0].geo} material={mA} renderOrder={6} raycast={() => null} frustumCulled={false} />
    <mesh geometry={nr[1].geo} material={mM} renderOrder={7} raycast={() => null} frustumCulled={false} />
    <mesh geometry={rn[0].geo} material={m[0]} renderOrder={3} raycast={() => null} frustumCulled={false} />
    <instancedMesh ref={B} args={[undefined, bm, INNI + BID]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[1, 28, 18]} /></instancedMesh>
    <group ref={leid} visible={false} rotation={[0, 0, 0]}>
      <mesh rotation={[0, Math.PI / 2, 0]} raycast={() => null}>{hring(R0 + 0.55, 0.07)}<meshBasicMaterial color="#ffe27a" transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
      {[0, 1, 2].map((i) => <mesh key={i} position={[0, 0, R0 + 0.9]} rotation={[0, 0, -Math.PI / 2]} raycast={() => null}><coneGeometry args={[0.38, 0.7, 4]} /><meshBasicMaterial color="#ffe27a" transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}
    </group>
    <mesh ref={slys} visible={false} rotation={[0, Math.PI / 2, 0]} raycast={() => null}>{hring(R0 + 0.9, 0.12)}<meshBasicMaterial color="#ff4a3a" transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
    <mesh ref={lyk} visible={false} rotation={[0, Math.PI / 2, 0]} raycast={() => null}>{hring(R0 + 0.65, 0.07)}<meshBasicMaterial color="#ffffff" transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
    <mesh ref={bildur} visible={false} position={[-L / 2 - 0.2, 0, 0]} rotation={[0, Math.PI / 2, 0]} raycast={() => null}><circleGeometry args={[R0 + 1.2, 28]} /><meshBasicMaterial color="#ff4a3a" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
    <Merki position={[-L / 2 + 0.5, -R0 - (lodrett ? 0.9 : 1.1), 0]} texti="Frá maga" flokkur="daufur" />
    <Merki position={[L / 2 - 0.5, -R0 - (lodrett ? 0.9 : 1.1), 0]} texti="Til endaþarms" flokkur="daufur" />
  </group>
}

/** Fingur, mús og lyklaborð. Fingurinn er kreist á staðnum þar sem hann snertir þarminn. */
function Inntak({ G, grp, lodrett }: { G: Heimur; grp: RefObject<THREE.Group | null>; lodrett: boolean }) {
  const { gl, camera } = useThree(), stjorn = useThree((s) => s.controls) as { enabled: boolean } | null
  const v = useMemo(() => ({ ray: new THREE.Raycaster(), pl: new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), p: new THREE.Vector3(), inv: new THREE.Matrix4(), nd: new THREE.Vector2() }), [])
  const dir = useRef(0)
  useEffect(() => {
    const el = gl.domElement, ids = new Map<number, { t: number; x: number }>(), kv = (x: number) => Math.max(-L / 2, Math.min(L / 2, x))
    const hnit = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), g = grp.current; if (!g) return null
      v.nd.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); v.ray.setFromCamera(v.nd, camera)
      g.updateWorldMatrix(true, false); v.inv.copy(g.matrixWorld).invert(); const q = v.ray.ray.clone().applyMatrix4(v.inv)
      return q.intersectPlane(v.pl, v.p) ? v.p.clone() : null
    }
    const nidri = (e: PointerEvent) => { if (G.fasi !== 'leikur' || HR.stopp || G.s.lok) return; const p = hnit(e); if (!p || Math.abs(p.y) > (lodrett ? 3.6 : 3)) return; try { el.setPointerCapture(e.pointerId) } catch { /* gervismellur */ } ids.set(e.pointerId, { t: performance.now(), x: p.x }); nidur(G.s, e.pointerId, p.x) }
    const hreyfa = (e: PointerEvent) => { if (!ids.has(e.pointerId) || HR.stopp) return; const p = hnit(e); if (p) nidur(G.s, e.pointerId, p.x) }
    const upp_ = (e: PointerEvent) => { const i = ids.get(e.pointerId); if (!i) return; ids.delete(e.pointerId); const p = hnit(e), stutt = performance.now() - i.t < 330 && (!p || Math.abs(p.x - i.x) < 0.6); upp(G.s, e.pointerId, stutt) }
    el.addEventListener('pointerdown', nidri); el.addEventListener('pointermove', hreyfa); el.addEventListener('pointerup', upp_); el.addEventListener('pointercancel', upp_)
    const lyk = (e: KeyboardEvent, nid: boolean) => {
      if (e.ctrlKey || e.metaKey || e.altKey || G.fasi !== 'leikur') return
      const k = e.key
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') { dir.current = nid ? -1 : dir.current < 0 ? 0 : dir.current; G.lyk.virkt = true; e.preventDefault() }
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') { dir.current = nid ? 1 : dir.current > 0 ? 0 : dir.current; G.lyk.virkt = true; e.preventDefault() }
      else if (k === ' ' || k === 'Enter') {
        if (e.target instanceof HTMLElement && e.target.closest('button, a, input')) return
        e.preventDefault(); if (e.repeat) return; G.lyk.virkt = true
        if (nid && !HR.stopp) { G.lyk.nidri = true; nidur(G.s, 1000, G.lyk.x) } else if (!nid && G.lyk.nidri) { G.lyk.nidri = false; upp(G.s, 1000, true) }
      }
    }
    const kd = (e: KeyboardEvent) => lyk(e, true), ku = (e: KeyboardEvent) => lyk(e, false)
    addEventListener('keydown', kd); addEventListener('keyup', ku)
    return () => { el.removeEventListener('pointerdown', nidri); el.removeEventListener('pointermove', hreyfa); el.removeEventListener('pointerup', upp_); el.removeEventListener('pointercancel', upp_); removeEventListener('keydown', kd); removeEventListener('keyup', ku); if (stjorn) stjorn.enabled = true }
  }, [gl, camera, G, grp, lodrett, v, stjorn])
  useFrame((_, dt) => {
    if (stjorn) stjorn.enabled = G.fasi !== 'leikur'
    if (G.fasi !== 'leikur') { if (G.lyk.nidri) { G.lyk.nidri = false; upp(G.s, 1000, false) } return }
    if (dir.current) { G.lyk.x = Math.max(-L / 2, Math.min(L / 2, G.lyk.x + dir.current * 6.5 * Math.min(dt, 0.05))); if (G.lyk.nidri) nidur(G.s, 1000, G.lyk.x) }
  })
  return null
}

/** Stjórnar tímanum í hermuninni og tengir hana við senuna. */
function Klukka({ G, onLok }: { G: Heimur; onLok: () => void }) {
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05)
    if (G.fasi !== 'lok') skref(G.s, dt)
    if (G.s.lok && G.fasi === 'leikur') { G.fasi = 'lok'; onLok() }
    for (const t of [G.sef, G.drift]) { t.gap += (t.mark - t.gap) * Math.min(1, dt * (t.mark ? 9 : 3.5)); if (t.snip >= 0) { t.snip += dt; if (t.snip > 1.4) t.snip = -1 } }
    if (G.ha >= 0) G.ha += dt
  }, -1)
  return null
}

export function Tharmasena({ G, lodrett, leikur, fela, onLok, onKlippa }: { G: Heimur; lodrett: boolean; leikur: boolean; fela: boolean; onLok: () => void; onKlippa: (t: Taugaval) => void }) {
  const grp = useRef<THREE.Group>(null)
  return <group ref={grp} rotation={[0, 0, lodrett ? -Math.PI / 2 : 0]} position={lodrett ? [fela ? 0 : -3.2, 0, 0] : [0, -1.4, 0]}>
    <Klukka G={G} onLok={onLok} /><Inntak G={G} grp={grp} lodrett={lodrett} />
    <Gardur G={G} lodrett={lodrett} />
    {!fela && <Suspense fallback={null}><Taugarnar G={G} lodrett={lodrett} onKlippa={onKlippa} merki={!leikur} /></Suspense>}
  </group>
}
