import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { glerefni, mjuk, Slanga, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, saman, stong, V } from '../sameiginlegt/form'
import { rondefni } from '../sameiginlegt/rond'

export const NLIT = { ia: '#ffc45a', ii: '#8fd0ff', ib: '#7fe0b0', alfa: '#ff7a5a', gamma: '#d59bff' }
/** teyg: hve mikið togað er í vöðvann, alfa: samdráttur sem heilinn biður um. Allt annað er reiknað. */
export const SK = { mTeyg: 0, teyg: 0, mAlfa: 0, alfa: 0, gamma: true, L: 1, s: 0, ds: 0, kipp: 0, refl: 0, T: 0, hemja: 0, hz: [8, 6, 1], fasi: [0, 0.4, 0.8, 0, 0], pul: [[], [], [], [], [], []] as number[][], saga: [[], [], []] as number[][], ts: 0, bodad: [0, 0, 0] }
export const nullSK = () => { SK.mTeyg = 0; SK.mAlfa = 0; SK.kipp = 0; SK.refl = 0; SK.pul = [[], [], [], [], [], []]; SK.saga = [[], [], []] }
export const kippa = () => { SK.kipp = 1 }
const X0 = -4.9, LM = 7.2, XM = -1.6, YS = -1.35, LS = 5.2, FERD = 0.5
const SOMA = V(-1.75, 2.75, 0), GSOMA = V(-3.05, 2.6, -0.1), MILLI = V(1.15, 2.9, 0)

/** Staða í vöðvanum: vinstri endinn er fastur, hinn færist. */
const xa = (x: number) => X0 + (x - X0) * SK.L
const INTRA = Array.from({ length: 6 }, (_, i) => { const w = (i / 6) * 6.283 + 0.4; return { poki: i < 2, y: 0.17 * Math.sin(w), z: 0.17 * Math.cos(w), r: i < 2 ? 0.062 : 0.04 } })
export function Nemar() {
  const vodvi = useMemo(() => rondefni(0.12), []), gler = useMemo(() => glerefni('#bcd8ff', 0.75), []), gler2 = useMemo(() => glerefni('#a8ffd6', 0.7), []), gv = useRef<THREE.Group>(null), gs = useRef<THREE.Group>(null), gg = useRef<THREE.Group>(null)
  const F = useMemo(() => {
    const syl = (y: number, z: number, r: number) => { const g = new THREE.CylinderGeometry(r, r, LM, 30, 1); g.rotateZ(Math.PI / 2); g.translate(LM / 2, y, z); return g }
    const th = saman([syl(-0.62, -0.72, 0.42), syl(0.28, -0.98, 0.42), syl(1.1, -0.62, 0.42), syl(-1.32, -0.3, 0.42), syl(1.02, 0.28, 0.4), syl(-1.12, 0.52, 0.4)])
    const belg = new THREE.LatheGeometry(Array.from({ length: 41 }, (_, i) => { const k = i / 40; return new THREE.Vector2(0.03 + 0.5 * Math.pow(Math.sin(Math.PI * k), 1.7) + 0.1 * Math.sin(Math.PI * k), (k - 0.5) * LS) }), 48); belg.rotateZ(-Math.PI / 2)
    const gol = new THREE.LatheGeometry(Array.from({ length: 31 }, (_, i) => { const k = i / 30; return new THREE.Vector2(0.05 + 0.36 * Math.pow(Math.sin(Math.PI * k), 0.8), (k - 0.5) * 1.9) }), 40); gol.rotateZ(-Math.PI / 2)
    const fruma = (c: THREE.Vector3, r: number, f: number) => { const G: THREE.BufferGeometry[] = [kula([c.x, c.y, c.z], [r, r * 1.05, r], 26, 18)]; for (let k = 0; k < 8; k++) { const e = V(Math.cos(k * 0.8 + f), 0.35 + 0.7 * Math.sin(k * 1.9 + f), Math.sin(k * 1.3) * 0.7).normalize(), a = c.clone().addScaledVector(e, r * 0.8), b = c.clone().addScaledVector(e, r * 2.2).add(V(0, 0.05 * Math.sin(k), 0)); G.push(stong(a, b, r * 0.22, 8, r * 0.1), stong(b, b.clone().addScaledVector(e, r).add(V(0.08 * (k % 2 ? 1 : -1), 0.06, 0)), r * 0.1, 7, r * 0.03)) } return saman(G) }
    return { th, belg, gol, so: fruma(SOMA, 0.34, 0), gso: fruma(GSOMA, 0.19, 1), mi: fruma(MILLI, 0.2, 2), hn: new THREE.SphereGeometry(1, 14, 10) }
  }, [])
  const S = useMemo(() => ({ intra: INTRA.map(() => new Slanga(46, 10)), ia: INTRA.map(() => new Slanga(90, 6)), ii: INTRA.map(() => new Slanga(44, 6)), sin: Array.from({ length: 9 }, () => new Slanga(44, 8)), gol: Array.from({ length: 5 }, () => new Slanga(36, 6)), ax: Array.from({ length: 6 }, (_, i) => new Slanga(48, i === 4 ? 7 : 8)) }), [])
  const mI = useMemo(() => rondefni(0.09, '#a8434c', '#f0bdb0'), []), mS = useMemo(() => efni('#b9a582', { roughness: 0.55, emissiveIntensity: 0.02, envMapIntensity: 0.2, clearcoat: 0.25 }), []), mK = useMemo(() => efni('#5a3a9a', { emissiveIntensity: 0.2 }), [])
  const M = useMemo(() => ({ ia: efni(NLIT.ia), ii: efni(NLIT.ii), ib: efni(NLIT.ib), alfa: efni(NLIT.alfa), gamma: efni(NLIT.gamma), milli: efni('#7f9bff') }), [])
  const LEID = useMemo(() => Array.from({ length: 6 }, () => Array.from({ length: 5 }, () => V(0, 0, 0))), []), kurf = useMemo(() => LEID.map((p) => new THREE.CatmullRomCurve3(p)), [LEID]), tmp = useMemo(() => V(0, 0, 0), [])
  const kj = useMemo(() => Array.from({ length: 34 }, (_, i) => { const f = i < 20 ? i % 2 : 2 + ((i - 20) % 4); return { f, u: i < 20 ? (Math.floor(i / 2) - 4.5) * 0.045 + (slembi(i) - 0.5) * 0.03 : (Math.floor((i - 20) / 4) - 1.2) * 0.12, a: slembi(i, 4) * 6.28 } }), [])
  const slaki = useRef(0), mid = (u: number, i: number) => { const f = INTRA[i], w = slaki.current; return [XM + 0, YS + f.y + w * 0.14 * Math.sin(u * 21 + i) * Math.cos(u * 3), f.z + w * 0.1 * Math.cos(u * 17 + i * 2)] as const }
  const gildi = useRef<THREE.Group>(null)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * 9)
    SK.kipp = Math.max(0, SK.kipp - dt / 0.5); const kp = SK.kipp > 0 ? Math.sin(Math.PI * (1 - SK.kipp)) * 0.75 : 0
    SK.teyg += (SK.mTeyg + kp - SK.teyg) * (SK.kipp > 0 ? 1 - Math.exp(-dt * 22) : k); SK.alfa += (SK.mAlfa - SK.alfa) * k
    const a = Math.min(1, SK.alfa + SK.refl) * (1 - 0.35 * SK.hemja); SK.L = 1 + 0.17 * SK.teyg - 0.19 * a
    // Teygjan á miðju spólunnar: lengd vöðvans, og endarnir togast sundur þegar γ-taugarnar eru með.
    const s = (SK.L - 1) / 0.17 + (SK.gamma ? 1.25 * a : 0); SK.ds += ((s - SK.s) / Math.max(dt, 1e-3) - SK.ds) * (1 - Math.exp(-dt * 25)); SK.s = s
    SK.refl += (mjuk(2, 4.5, SK.ds) * 0.75 - SK.refl) * (1 - Math.exp(-dt * (SK.ds > 2 ? 9 : 3.4)))
    SK.T = Math.min(1.15, 0.22 * Math.max(0, SK.teyg) ** 1.5 + a); SK.hemja += (mjuk(0.72, 1, SK.T) - SK.hemja) * (1 - Math.exp(-dt * 3))
    SK.hz = [Math.max(0, 9 + 17 * s + 5.5 * Math.max(0, SK.ds)), Math.max(0, 7 + 11 * s), Math.max(0, 0.6 + 26 * SK.T)]
    const tid = [...SK.hz.map((h) => Math.min(38, h)), Math.min(30, a * 24), SK.gamma ? Math.min(20, a * 18) : 0], kv = [0, 0, 0]
    tid.forEach((h, i) => { SK.fasi[i] += dt * h; if (SK.fasi[i] >= 1) { SK.fasi[i] -= Math.floor(SK.fasi[i]); SK.pul[i].push(0); if (i < 3) kv[i] = 1; if (i === 2 && SK.hemja > 0.1) SK.pul[5].push(-0.3) } })
    SK.pul = SK.pul.map((L) => L.map((t) => t + dt / FERD).filter((t) => t < 1))
    SK.bodad = SK.bodad.map((b, i) => (kv[i] ? 1 : b * Math.exp(-dt / 0.012))); SK.ts += dt; if (SK.ts > 0.0125) { SK.ts = 0; SK.saga.forEach((L, i) => { L.push((2 - i) * 1.35 + SK.bodad[i]); if (L.length > 520) L.shift() }) }
    // Vöðvaþræðirnir og belgurinn
    gv.current!.scale.set(SK.L, 1 / Math.sqrt(SK.L), 1 / Math.sqrt(SK.L)); vodvi.userData.u.rV.value = a; mI.userData.u.rV.value = SK.gamma ? a : 0
    const xm = xa(XM), ls = LS * SK.L; gs.current!.position.set(xm, YS, 0); gs.current!.scale.set(SK.L, 1, 1)
    slaki.current += (Math.max(0, -SK.s) * 0.9 - slaki.current) * k; const tv = Math.max(-0.3, SK.s) * 0.22
    // Innanspóluþræðir. Miðjan teygist, endarnir draga sig saman þegar γ er virk.
    const midja = (u: number) => xm + (u + tv * 0.22 * Math.sin(u * 6.283) * 0.5) * ls * 0.94
    INTRA.forEach((f, i) => {
      const L = S.intra[i]; for (let j = 0; j < L.n; j++) { const u = j / (L.n - 1) - 0.5, m = mid(u, i), e = Math.min(1, (0.5 - Math.abs(u)) * 5); L.p.set([midja(u), YS + (m[1] - YS) * (0.35 + 0.65 * e), m[2] * (0.35 + 0.65 * e)], j * 3) } L.uppfaera((u) => f.r * (1 + (f.poki ? 1.1 : 0.25) * Math.exp(-(((u - 0.5) / 0.075) ** 2))) * (0.7 + 0.3 * Math.min(1, u * 8, (1 - u) * 8)))
      const vaf = (T: Slanga, u0: number, b: number, sn: number, r: number) => { const breidd = b * (1 + 1.5 * tv); for (let j = 0; j < T.n; j++) { const q = j / (T.n - 1) - 0.5, u = u0 + q * breidd, m = mid(u, i), w = q * sn * 6.283, R = f.r * (1 + (f.poki ? 1.1 : 0.25) * Math.exp(-((u / 0.075) ** 2))) + r; T.p.set([midja(u), m[1] + R * Math.sin(w), m[2] + R * Math.cos(w)], j * 3) } T.uppfaera(r) }
      vaf(S.ia[i], 0, 0.17, 6, 0.017); vaf(S.ii[i], i % 2 ? 0.155 : -0.155, 0.06, 3, 0.012)
    })
    // Sinin og Golgi-neminn. Kollagenið réttist þegar spennan vex.
    const xs = X0 + LM * SK.L, sl = 0.16 * (1 - 0.85 * Math.min(1, SK.T))
    S.sin.forEach((T, i) => { const w = i * 0.698, R = i ? 0.3 : 0; for (let j = 0; j < T.n; j++) { const q = j / (T.n - 1), v = mjuk(0, 0.25, q) * (1 - 0.35 * mjuk(0.5, 1, q)); T.p.set([xs - 0.35 + q * 3.1, YS + 0.05 + (R * (1 + 0.7 * (1 - mjuk(0, 0.3, q)))) * Math.sin(w) + sl * v * Math.sin(q * 30 + i * 2), R * Math.cos(w) + sl * v * Math.cos(q * 26 + i)], j * 3) } T.uppfaera(0.072) })
    gg.current!.position.set(xs + 1, YS + 0.05, 0)
    S.gol.forEach((T, i) => { for (let j = 0; j < T.n; j++) { const q = j / (T.n - 1), w = i * 1.257 + q * 5; T.p.set([xs + 0.35 + q * 1.3, YS + 0.05 + (0.2 + sl * 0.6) * Math.sin(w), (0.2 + sl * 0.6) * Math.cos(w)], j * 3) } T.uppfaera(0.02) })
    // Taugasímar: Ia, II, Ib, alfa, gamma og hemjandi millifruman
    const P = LEID, set = (i: number, ...q: [number, number, number][]) => q.forEach((v, j) => P[i][j].set(...v)), ym = YS + 0.25
    set(0, [xm, ym, 0.12], [xm + 0.35, 0.2, 0.55], [xm + 0.6, 1.3, 0.5], [-1.35, 2.1, 0.35], [SOMA.x + 0.22, SOMA.y - 0.18, 0.2])
    set(1, [xm + ls * 0.155, ym, 0.12], [xm + 1.15, 0.2, 0.5], [xm + 1, 1.35, 0.4], [-0.85, 2.3, 0.3], [SOMA.x + 0.34, SOMA.y + 0.02, 0.12])
    set(2, [xs + 1, YS + 0.35, 0.1], [xs + 0.85, 0.3, 0.45], [2.3, 1.6, 0.4], [1.75, 2.5, 0.2], [MILLI.x + 0.16, MILLI.y - 0.05, 0.1])
    set(3, [SOMA.x - 0.1, SOMA.y - 0.28, 0], [SOMA.x - 0.35, 1.6, 0.2], [xa(-3.5), 0.8, 0.4], [xa(-3.55), 0.15, 0.55], [xa(-3.35), YS + 1.42 / Math.sqrt(SK.L), 0.42])
    set(4, [GSOMA.x, GSOMA.y - 0.16, 0], [GSOMA.x - 0.75, 1.4, 0.3], [xa(-4.25), 0.3, 0.6], [xa(-4.1), -0.7, 0.4], [xa(-3.6), YS + 0.05, 0.12])
    set(5, [MILLI.x - 0.18, MILLI.y, 0], [0.7, 3.02, 0.05], [0, 3.1, 0.08], [-0.75, 3, 0.08], [SOMA.x + 0.36, SOMA.y + 0.1, 0.08])
    S.ax.forEach((T, i) => { for (let j = 0; j < T.n; j++) { kurf[i].getPoint(j / (T.n - 1), tmp); T.p.set([tmp.x, tmp.y, tmp.z], j * 3) } T.uppfaera([0.048, 0.03, 0.045, 0.044, 0.022, 0.028][i]) })
    M.ia.emissiveIntensity = 0.1 + SK.bodad[0] * 0.7; M.ii.emissiveIntensity = 0.1 + SK.bodad[1] * 0.7; M.ib.emissiveIntensity = 0.1 + SK.bodad[2] * 0.7; M.alfa.emissiveIntensity = 0.08 + a * 0.35; M.gamma.emissiveIntensity = SK.gamma ? 0.08 + a * 0.4 : 0; M.gamma.color.set(SK.gamma ? NLIT.gamma : '#4a4050'); M.milli.emissiveIntensity = 0.08 + SK.hemja * 0.8
    const g = gildi.current!; g.children[0].position.set(xm, YS + 0.62, 0); g.children[1].position.set(xs + 1.2, YS - 0.75, 0.1)
  })
  const mp = useMemo(() => new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false }), []), LP = [NLIT.ia, NLIT.ii, NLIT.ib, NLIT.alfa, NLIT.gamma, '#7f9bff']
  return (
    <group position={[0.1, -0.35, 0]}>
      <group position={[X0, YS, 0]}><group ref={gv}><mesh geometry={F.th} material={vodvi} raycast={() => null} /></group></group>
      {S.intra.map((T, i) => <mesh key={i} geometry={T.geo} material={mI} frustumCulled={false} raycast={() => null} />)}
      {S.ia.map((T, i) => <mesh key={i} geometry={T.geo} material={M.ia} frustumCulled={false} raycast={() => null} />)}
      {S.ii.map((T, i) => i > 1 && <mesh key={i} geometry={T.geo} material={M.ii} frustumCulled={false} raycast={() => null} />)}
      <Eintok n={34} geo={F.hn} efni={mK} f={(i, o) => { const q = kj[i], f = INTRA[q.f], m = mid(q.u, q.f); o.position.set(xa(XM) + q.u * LS * SK.L * 0.94, m[1] + (f.poki ? 0.045 * Math.sin(q.a) : 0), m[2] + (f.poki ? 0.09 : 0.03)); o.scale.setScalar(f.poki ? 0.042 : 0.034) }} />
      <group ref={gs}><mesh geometry={F.belg} material={gler} renderOrder={6} raycast={() => null} /></group>
      {S.sin.map((T, i) => <mesh key={i} geometry={T.geo} material={mS} frustumCulled={false} raycast={() => null} />)}
      {S.gol.map((T, i) => <mesh key={i} geometry={T.geo} material={M.ib} frustumCulled={false} raycast={() => null} />)}
      <group ref={gg}><mesh geometry={F.gol} material={gler2} renderOrder={6} raycast={() => null} /></group>
      {S.ax.map((T, i) => <mesh key={i} geometry={T.geo} material={[M.ia, M.ii, M.ib, M.alfa, M.gamma, M.milli][i]} frustumCulled={false} raycast={() => null} />)}
      <mesh geometry={F.so} material={M.alfa} /><mesh geometry={F.gso} material={M.gamma} /><mesh geometry={F.mi} material={M.milli} />
      <Eintok n={96} geo={F.hn} efni={mp} f={(i, o) => { const a = i % 6, t = SK.pul[a][Math.floor(i / 6)]; if (t === undefined || t < 0) return false; kurf[a].getPoint(t, o.position); o.scale.setScalar(a === 4 || a === 1 ? 0.065 : 0.085) }} lita={(i, c) => c.set(LP[i % 6]).multiplyScalar(1.9)} />
      <group ref={gildi}><group><Merki position={[0, 0, 0]} hlid={-40} flokkur="lina" texti="Vöðvaspóla" /></group><group><Merki position={[0, 0, 0]} texti="Golgi-sinanemi" /></group></group>
      <Merki position={[SOMA.x - 0.05, SOMA.y + 0.85, 0]} texti="Alfa-hreyfitaugafruma" /><Merki position={[GSOMA.x - 0.2, GSOMA.y + 0.1, 0]} hlid={-24} flokkur="lina" texti="Gamma" /><Merki position={[MILLI.x + 0.2, MILLI.y + 0.05, 0]} hlid={40} flokkur="lina" texti="Hemjandi millifruma" />
    </group>
  )
}
