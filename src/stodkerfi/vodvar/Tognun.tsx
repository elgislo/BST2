import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Slanga, mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { efni } from '../sameiginlegt/Eintok'
import type { P3 } from '../sameiginlegt/form'
import { HRADAR, stelling } from '../sinar/skref'
import { RIFA, RIFI } from './efni'
import { GOLF, LIDIR, NR, faera, lidfylki, stada, type Drog, type Vodvi } from './likan'
import { Likami, VO, Vodvamerki, deyfa, hreinsaVirkni, sya, virkja } from './Likami'

/** u: staða í hlaupaskrefinu, rif: hve mikið er rifið (0–1). ms: millisekúndur frá því fóturinn snertir, spennt: vöðvarnir voru tilbúnir. */
export const TO = { u: 0.5, gengur: true, rif: 0, ms: 0, spennt: false }
const AFTAN: Vodvi[] = ['tvihofdi_langi', 'halfsin', 'halfhimna'], DALKS: Vodvi[] = ['dalk_langi', 'dalk_stutti']
export const LENGST = 0.84, MSMAX = 160, SVAR = 60
/** Halli ökklans í gráðum eftir tíma. Óvænt fer hann í 48 gráður á 50 ms. */
export const halli = (ms: number, spennt: boolean) => (spennt ? 13 * mjuk(0, 38, ms) * (1 - 0.7 * mjuk(50, 130, ms)) : 48 * mjuk(0, 50, ms))
/** Fremsta bandið gefur sig á þessari millisekúndu. */
export const RIFNAR = 34

let ferill: [number, number][] | null = null
/** Lengd tvíhöfða læris yfir eitt skref í líkaninu, í hlutfalli við að standa kyrr. */
export function lengdarferill() {
  if (ferill) return ferill
  const F = [0, 1].map(() => Array.from({ length: LIDIR }, () => new THREE.Matrix4())) as [THREE.Matrix4[], THREE.Matrix4[]], s = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3()
  const l = (st: Float32Array) => { lidfylki(st, F, s); return faera(F, 0, 0, [0.56, -2.43, 0.41], a).distanceTo(faera(F, 0, 12, [1.15, -6.55, 0.6], b)) }
  const l0 = l(stada({ b: { hne: 0, mx: 0 } }))
  return (ferill = Array.from({ length: 73 }, (_, i) => [i / 72, (l(stelling('hlaup', i / 72)) / l0) * 100]))
}
export const lengdNu = () => { const f = lengdarferill(), x = TO.u * 72, i = Math.min(71, Math.floor(x)); return f[i][1] + (f[i + 1][1] - f[i][1]) * (x - i) }

function Golf() { const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#2b2036', transparent: true, opacity: 0.75, depthWrite: false }), []); return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GOLF - 0.03, 0]} material={m} raycast={() => null}><circleGeometry args={[6.4, 64]} /></mesh> }
function useSyna(L: Vodvi[]) { useEffect(() => { VO.valinn = -1; VO.fest = null; VO.anda = 0; sya((k) => (L.includes(k) ? 1 : 0)); deyfa(() => 0); return () => { hreinsaVirkni(); RIFI.value.set(-1, 0) } }, [L]) }

/** Hlaupari. Aftanlærisvöðvarnir hemla fótlegginn rétt áður en fóturinn lendir. */
export function Laeristognun() {
  useSyna(AFTAN)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), rifinn = TO.rif > 0.001
    if (rifinn) { let d = LENGST - TO.u; d -= Math.round(d); TO.u = (TO.u + d * (1 - Math.exp(-dt * 6)) + 1) % 1 } else if (TO.gengur) TO.u = (TO.u + (dt / HRADAR.hlaup.T) * 0.2) % 1
    VO.hradi = 26; VO.stada.set(stelling('hlaup', TO.u)); hreinsaVirkni()
    for (const s of [0, 1] as const) { const x = (TO.u + s * 0.5) % 1, hemla = mjuk(0.66, 0.78, x), spyrna = mjuk(0.42, 0.3, x); for (const k of AFTAN) { if (hemla > 0.02) virkja(k, s, 'l', hemla * (s ? 1 : 1 - 0.6 * TO.rif)); else if (spyrna > 0.02) virkja(k, s, 's', spyrna * 0.8) } }
    RIFI.value.x = NR.tvihofdi_langi; RIFA.value.set(0.93, -4.0, 0.36, 0.2 + 0.34 * TO.rif); RIFI.value.y += ((rifinn ? 0.35 + 0.65 * TO.rif : 0) - RIFI.value.y) * (1 - Math.exp(-dt * 9))
  })
  return <Likami><Golf /><Vodvamerki k="tvihofdi_langi" texti="Tvíhöfði læris" hl={90} /></Likami>
}

// Liðböndin utan á ökklanum: [liður, staður] hvorum megin.
const BOND: { p: [number, P3][]; r: number; fremst?: boolean }[] = [
  { fremst: true, r: 0.034, p: [[12, [1.0, -10.12, 0.71]], [12, [1.01, -10.14, 0.76]], [13, [0.93, -10.15, 0.93]], [13, [0.88, -10.15, 0.97]]] },
  { r: 0.03, p: [[12, [1.01, -10.22, 0.6]], [12, [1.03, -10.27, 0.57]], [13, [0.99, -10.4, 0.5]], [13, [0.94, -10.44, 0.47]]] },
  { r: 0.028, p: [[12, [0.97, -10.2, 0.52]], [12, [0.94, -10.21, 0.49]], [13, [0.86, -10.21, 0.5]], [13, [0.8, -10.2, 0.54]]] },
]
const HVITT = new THREE.Color('#d8cba8'), GULL = new THREE.Color('#ffb03a'), RAUTT = new THREE.Color('#ff3a24')
function Band({ b }: { b: (typeof BOND)[number] }) {
  const D = useMemo(() => ({ s: [new Slanga(26, 10), new Slanga(26, 10)], m: efni('#d8cba8', { emissiveIntensity: 0.1 }), pt: b.p.map(() => new THREE.Vector3()), c: new THREE.CatmullRomCurve3([], false, 'centripetal'), v: new THREE.Vector3(), a: 0 }), [b])
  useFrame((_, dt) => {
    const h = halli(TO.ms, TO.spennt), rif = b.fremst && !TO.spennt && TO.ms > RIFNAR; D.a += ((rif ? 1 : 0) - D.a) * (1 - Math.exp(-Math.min(dt, 0.05) * 14)); if (!rif && D.a < 0.02) D.a = 0
    b.p.forEach(([l, p], i) => faera(VO.F, 0, l, p, D.pt[i])); D.c.points = D.pt
    // Slitið band skiptist í tvo stubba sem dragast hvor að sínu beini.
    const T = mjuk(4, b.fremst ? 32 : 60, h) * (1 - D.a)
    D.s.forEach((s, e) => { for (let i = 0; i < 26; i++) { const w = i / 25, u = e ? 1 - w * (0.5 - 0.17 * D.a) : w * (0.5 - 0.17 * D.a); D.c.getPoint(u, D.v); D.v.y -= 0.05 * D.a * w * w; D.v.x += 0.05 * D.a * w * w; D.v.toArray(s.p, i * 3) } s.uppfaera((w) => b.r * (1 - 0.16 * T) * (1 + D.a * (0.5 * w - 0.9 * mjuk(0.86, 1, w)))) })
    D.m.color.copy(HVITT).lerp(GULL, T).lerp(RAUTT, D.a * 0.75); D.m.emissive.copy(D.m.color); D.m.emissiveIntensity = 0.08 + 0.55 * T * T + 0.25 * D.a
  })
  return <>{D.s.map((s, i) => <mesh key={i} geometry={s.geo} material={D.m} raycast={() => null} frustumCulled={false} />)}</>
}
function Bandmerki({ i, texti, hl }: { i: number; texti: string; hl: number }) {
  const r = useRef<THREE.Group>(null), a = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => { const [l, p] = BOND[i].p[1], [m, q] = BOND[i].p[2], g = r.current!; faera(VO.F, 0, l, p, g.position); g.position.lerp(faera(VO.F, 0, m, q, a), 0.5) })
  return <group ref={r}><Merki position={[0, 0, 0]} texti={texti} hlid={hl} flokkur="lina" /></group>
}
const stigid = (il: number, l: number): Drog => ({ rot: [2, 0, -l * 0.05], laust: 1, upp: l * 0.0085, v: { mx: -9, hne: 14, okkli: 3 - l * 0.22, il, mz: l * 0.06, ox: 14, oz: 12, olnb: 40, velta: 84 }, h: { mx: 4, hne: 62, okkli: 20, ox: -24, oz: 14, olnb: 48, velta: 84 } })
/** Fyrstu 160 millisekúndurnar eftir að fóturinn lendir á ójöfnu. */
export function Okklatognun() {
  useSyna(DALKS)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); if (TO.gengur) TO.ms = Math.min(MSMAX, TO.ms + dt * 34)
    const h = halli(TO.ms, TO.spennt); VO.hradi = 40; VO.stada.set(stada(stigid(h, h))); hreinsaVirkni()
    const v = TO.spennt ? 1 : mjuk(SVAR, SVAR + 12, TO.ms); if (v > 0.02) for (const k of DALKS) virkja(k, 0, 'k', v)
  })
  return <Likami><Golf />{BOND.map((b, i) => <Band key={i} b={b} />)}<Bandmerki i={0} texti="Fremsta bandið" hl={-90} /><Bandmerki i={1} texti="Hælbandið" hl={90} /></Likami>
}
