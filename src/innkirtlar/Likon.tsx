import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Aed, Hluti, MJO, ror } from '../lifur/efni'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import type { Horn } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import type { Vefjagerd } from '../svid/vefur'
import { EFRI, HALS, HALSAED, HETTA, KVIDUR, LIT, NEDRI, NYRA, RADDTAUG, SKJALD } from './hlutar'

export { MJO }
export type Val = { valid?: string; onVelja?: (id: string) => void }
/** Líkönin eru í hnitum líkamans, þar sem 1 eining er um 10 cm. Hér eru þau stækkuð svo ljós og myndavél passi. */
export const K = 14
const badum = (l: P3[][], r: number, n = 50) => mergeGeometries(l.flatMap((p, i) => [1, -1].map((s) => ror(p.map(([x, y, z]) => [x * s, y, z]), i ? r * 0.72 : r, n, 12))))!
/** Sýnirnar þrjár. Notaðar í kynningunni og í nafnaleiknum. */
export type Syn = 'hals' | 'aftan' | 'kvidur'
export const HORN: Record<Syn, Horn> = {
  hals: { fra: MJO ? [-6, 3, 36] : [-10, 3, 35], a: [0, MJO ? -3 : -0.6, 1] },
  aftan: { fra: MJO ? [10, 2, -50] : [12, 2, -35], a: [0, MJO ? 1 : -0.6, 0] },
  kvidur: { fra: MJO ? [-3, 5, 60] : [-5, 5, 54], a: [0, MJO ? -4 : -1.5, 1] },
}
export const LISTAR = { hals: HALS, aftan: HALS, kvidur: KVIDUR }
/** Staðir nafnanna þegar horft er aftan frá. */
const AFTAN: Record<string, P3> = { skjaldkirtill: [-0.23, 5.3, 0.02], barki: [0.095, 4.78, 0.0], barkakyli: [0, 5.6, 0.06], efri: [-0.23, 5.79, 0.16], raddtaug: [-0.115, 5.05, -0.02], velinda: [-0.03, 4.85, -0.13] }
/** Sjást ekki framan frá. Í kynningunni fá þau þar bara nafn þegar þau eru valin og í nafnaleiknum snýst hálsinn svo þau sjáist. */
export const FALID = ['kalkkirtlar', 'velinda']
/** Nöfn á hlutunum. Með `spurt` sést aðeins hlutinn sem spurt er um, með spurningarmerki þar til búið er að svara.
 * `aftan` segir hvort horft er á bakhliðina. Í nafnaleiknum snýst líkanið og þá verður Nafnasyn að vera inni í hópnum sem snýst. */
export function Nafnasyn({ syn, valid, onSmell, spurt, aftan = syn === 'aftan' }: { syn: Syn; valid: string; onSmell?: (id: string) => void; spurt?: 'nafn' | 'svar'; aftan?: boolean }) {
  const ym = syn === 'kvidur' ? 2.05 : 5.25, f = aftan ? -1 : 1, adeins = MJO || !!spurt
  const listi = LISTAR[syn].filter((x) => x.id === valid || (!adeins && !(syn === 'hals' && FALID.includes(x.id)))).map((x) => {
    const q = (aftan && AFTAN[x.id]) || x.p
    return { id: x.id, p: [q[0] * K, (q[1] - ym) * K, q[2] * K] as P3, texti: spurt === 'nafn' ? '?' : x.n, hlid: aftan && (x.id === 'barki' || x.id === 'velinda') ? -x.hl * f : x.hl * f, bent: x.id === valid }
  })
  return <Nofn key={`${syn}${aftan}`} listi={listi} onSmell={onSmell ?? (() => {})} jadar={44} />
}
export const saekja = ({ valid, onVelja }: Val) => (id: string) => ({ valid: valid === id, onVelja: onVelja && (() => onVelja(id)) })
const BRJOSK: Vefjagerd = { a: LIT.brjosk, b: '#8a9aa8', tid: 12, hryf: 0.001, gljai: 0.5 }, VEL: Vefjagerd = { a: '#b86a5c', b: '#7c3a34', tid: 12, hryf: 0.002, gljai: 0.4 }
/** Hálsinn: skjaldkirtill, kalkkirtlar, barkakýli, barki, vélinda, slagæðar og taugarnar að raddböndunum. */
export function Hals({ valid, onVelja, staerd = 1, litur, taug = true, aedar = 1, umhverfi = 1, puls = 0.7 }: Val & { /** 1 er venjuleg stærð skjaldkirtils */ staerd?: number; litur?: string; taug?: boolean; aedar?: number; umhverfi?: number; puls?: number }) {
  const k = useNet('kirtlar'), a = useNet('atlas'), l = useNet('loft'), v = saekja({ valid, onVelja }), s = useMjukt(staerd, 1.4), g = useRef<THREE.Group>(null)
  const r = useMemo(() => ({ hals: badum(HALSAED, 0.042), efri: badum(EFRI.slice(0, 1), 0.013), nedri: badum(NEDRI.slice(0, 1), 0.015), efriG: badum(EFRI.slice(1), 0.0095), nedriG: badum(NEDRI.slice(1), 0.011), taug: mergeGeometries([ror(RADDTAUG(1), 0.0075, 60, 10), ror(RADDTAUG(-1), 0.0075, 60, 10)])! }), [])
  const teygja = useMemo(() => [r.efri, r.nedri].map((n) => ({ p: n.attributes.position as THREE.BufferAttribute, fyrst: (n.attributes.position.array as Float32Array).slice() })), [r]), sidast = useRef(1)
  // Slagæðarnar fylgja yfirborði kirtilsins þegar hann stækkar. Hver hringur er 13 hnútar og hvert rör 51 hringur.
  useFrame(() => {
    const x = s.current, k = [1 + (x - 1) * 0.8, 1 + (x - 1) * 0.6, x]; g.current?.scale.set(k[0], k[1], k[2])
    if (Math.abs(x - sidast.current) < 0.002) return; sidast.current = x
    for (const { p, fyrst } of teygja) { for (let i = 0; i < p.count; i++) { const w = THREE.MathUtils.smoothstep(Math.floor((i % 663) / 13) / 50, 0, 0.75), f = (j: number, m: number) => fyrst[i * 3 + j] + w * (fyrst[i * 3 + j] - m) * (k[j] - 1); p.setXYZ(i, f(0, 0), f(1, 5.28), f(2, 0.05)) } p.needsUpdate = true }
  })
  return <group scale={K} position={[0, -5.25 * K, 0]}>
    <Hluti geo={a.barkakyli} gerd={BRJOSK} birta={umhverfi} {...v('barkakyli')} /><Hluti geo={l.barki} gerd={BRJOSK} birta={umhverfi} {...v('barki')} /><Hluti geo={a.velinda} gerd={VEL} birta={umhverfi} {...v('velinda')} />
    <group position={[0, 5.28, 0.05]}><group ref={g}><group position={[0, -5.28, -0.05]}>
      <Hluti geo={k.skjaldkirtill} gerd={SKJALD} litur={litur} {...v('skjaldkirtill')} />
      <Hluti geo={k.skjaldaedar} gerd={{ a: '#d8403c', b: '#8a1c20', tid: 20, hryf: 0.0005 }} birta={aedar * 0.9} />
      {aedar > 0 && <><Aed geo={r.efriG} litur="#e8504a" dokk="#9a2424" ljos="#ffb0a0" puls={valid === 'efri' ? 1.6 : puls} hradi={1.2} birta={aedar} onVelja={onVelja && (() => onVelja('efri'))} /><Aed geo={r.nedriG} litur="#e8504a" dokk="#9a2424" ljos="#ffb0a0" puls={valid === 'nedri' ? 1.6 : puls} hradi={1.2} birta={aedar} onVelja={onVelja && (() => onVelja('nedri'))} /></>}
    </group></group></group>
    <Hluti geo={k.kalkkirtlar} birta={staerd > 1.2 ? 0 : 1} gerd={{ a: LIT.kalk, b: '#b07a22', tid: 24, hryf: 0.001, gljai: 0.6 }} {...v('kalkkirtlar')} />
    {aedar > 0 && <><Aed geo={r.hals} litur={LIT.slag} dokk="#8a1a20" ljos="#ff9a8a" puls={valid === 'halsaed' ? 1.4 : puls} hradi={1.2} birta={aedar} onVelja={onVelja && (() => onVelja('halsaed'))} />
      <Aed geo={r.efri} litur="#e8504a" dokk="#9a2424" ljos="#ffb0a0" puls={valid === 'efri' ? 1.6 : puls} hradi={1.2} birta={aedar} onVelja={onVelja && (() => onVelja('efri'))} />
      <Aed geo={r.nedri} litur="#e8504a" dokk="#9a2424" ljos="#ffb0a0" puls={valid === 'nedri' ? 1.6 : puls} hradi={1.2} birta={aedar} onVelja={onVelja && (() => onVelja('nedri'))} /></>}
    {taug && <Aed geo={r.taug} litur={LIT.taug} dokk="#c89a1a" puls={valid === 'raddtaug' ? 1.4 : 0.4} hradi={1.6} onVelja={onVelja && (() => onVelja('raddtaug'))} />}
  </group>
}
/** Skiptir neti í hægri og vinstri helming eftir x-hniti. */
function helmingar(g: THREE.BufferGeometry) {
  const p = g.attributes.position, i = g.index!, u: [number[], number[]] = [[], []]
  for (let a = 0; a < i.count; a += 3) u[p.getX(i.getX(a)) < 0 ? 0 : 1].push(i.getX(a), i.getX(a + 1), i.getX(a + 2))
  return u.map((x) => { const n = g.clone(); n.setIndex(x); return n })
}
/** Slagæðar: ofan frá, frá ósæð og neðan frá. */
const SLAG: P3[][] = [
  [[0.1, 2.62, 0.12], [0.24, 2.76, 0.06], [0.44, 2.86, -0.08], [0.7, 2.98, -0.2]], [[0.36, 2.82, -0.03], [0.44, 2.7, -0.12], [0.47, 2.56, -0.2]], [[0.52, 2.89, -0.12], [0.56, 2.72, -0.18], [0.55, 2.55, -0.22]], [[0.1, 2.36, 0.18], [0.24, 2.37, 0.1], [0.36, 2.34, 0], [0.42, 2.36, -0.08]], [[0.36, 1.96, 0.08], [0.38, 2.08, 0.06], [0.37, 2.2, 0]],
  [[0.06, 2.62, 0.12], [-0.14, 2.72, 0.02], [-0.4, 2.76, -0.06], [-0.7, 2.84, -0.14]], [[-0.24, 2.745, -0.02], [-0.34, 2.58, -0.04], [-0.38, 2.36, -0.04]], [[-0.4, 2.76, -0.06], [-0.46, 2.58, -0.08], [-0.45, 2.34, -0.06]], [[0.04, 2.3, 0.14], [-0.14, 2.3, 0.06], [-0.3, 2.26, 0.01], [-0.38, 2.22, 0]], [[-0.34, 1.9, 0.08], [-0.36, 1.98, 0.08], [-0.36, 2.08, 0.06]],
]
const NYRNA: P3[][] = [[[0.12, 2.02, 0.24], [0.24, 2.0, 0.14], [0.4, 1.94, 0.06], [0.54, 1.86, 0.02]], [[0.02, 1.98, 0.24], [-0.16, 1.96, 0.13], [-0.36, 1.88, 0.07], [-0.52, 1.8, 0.02]]]
const NYRNABL: P3[][] = [[[0.54, 1.8, 0.07], [0.38, 1.86, 0.16], [0.18, 1.9, 0.36], [0, 1.9, 0.38], [-0.1, 1.88, 0.3]], [[-0.52, 1.74, 0.07], [-0.36, 1.78, 0.16], [-0.18, 1.82, 0.26]]]
const BLAA: P3[][] = [[[0.38, 2.34, -0.03], [0.36, 2.2, 0.06], [0.34, 2.02, 0.14], [0.33, 1.88, 0.18]], [[-0.4, 2.24, 0.05], [-0.28, 2.24, 0.13], [-0.18, 2.22, 0.2]]]
const lagt = (l: P3[][], r: number) => mergeGeometries(l.map((p) => ror(p, r, 50, 12)))!
/** Nýrun með nýrnahettunum og stóru æðunum. */
export function Kvidur({ valid, onVelja, children }: Val & { children?: ReactNode }) {
  const b = useNet('likami'), a = useNet('atlas'), v = saekja({ valid, onVelja }), h = useMemo(() => helmingar(b.nyrnahettur), [b]), r = useMemo(() => ({ slag: lagt(SLAG, 0.011), nyrna: lagt(NYRNA, 0.026), nyrnabl: lagt(NYRNABL, 0.032), blaa: lagt(BLAA, 0.017) }), [])
  return <group scale={K} position={[0, -2.05 * K, 0]}>
    <Hluti geo={h[0]} gerd={HETTA} {...v('haegri')} /><Hluti geo={h[1]} gerd={HETTA} {...v('vinstri')} /><Hluti geo={b.nyru} gerd={NYRA} {...v('nyru')} />
    <Hluti geo={a.osaed} gerd={{ a: LIT.slag, b: '#8a1a20', tid: 8, hryf: 0.001 }} {...v('osaed')} /><Hluti geo={a.holaedar} gerd={{ a: LIT.blaaed, b: '#22408a', tid: 8, hryf: 0.001 }} {...v('holaed')} />
    <Aed geo={r.nyrna} litur={LIT.slag} dokk="#8a1a20" ljos="#ff9a8a" puls={0.6} hradi={1.2} /><Aed geo={r.nyrnabl} litur={LIT.blaaed} dokk="#22408a" ljos="#9ac0ff" puls={0.5} hradi={0.8} />
    <Aed geo={r.slag} litur="#f0564e" dokk="#a02828" ljos="#ffb8a8" puls={valid === 'slagaedar' ? 1.6 : 0.6} hradi={1.4} onVelja={onVelja && (() => onVelja('slagaedar'))} />
    <Aed geo={r.blaa} litur="#5a8ae0" dokk="#2c50a0" ljos="#b0d0ff" puls={valid === 'blaaedar' ? 1.6 : 0.6} hradi={0.9} onVelja={onVelja && (() => onVelja('blaaedar'))} />
    {children}
  </group>
}

export type Gerd = 'n' | 's' | 'm' | 'a'
export const LAG = ['hydi', 'hnod', 'band', 'net', 'mergur'] as const
export type Lag = (typeof LAG)[number]
const LAGGERD: Record<Lag, Vefjagerd> = {
  hydi: { a: '#e6d8c4', b: '#b09a80', tid: 3, hryf: 0.01, gljai: 0.4 }, hnod: { a: LIT.hnod, b: '#b8862a', tid: 3, hryf: 0.02, blodrur: 1, btid: 7, gljai: 0.5 },
  band: { a: LIT.band, b: '#b86a1e', tid: 2, hryf: 0.02, blodrur: 0.5, btid: 9, gljai: 0.55 }, net: { a: LIT.net, b: '#7a3220', tid: 5, hryf: 0.02, blodrur: 0.8, btid: 11, gljai: 0.5 }, mergur: { a: LIT.mergur, b: '#5c2448', tid: 3, hryf: 0.02, blodrur: 0.6, btid: 6, gljai: 0.6 },
}
/** Nýrnahettan skorin í sundur. gerd velur þykkt barkarins: n venjulegur, s þykknaður, m rýrnaður og a eyddur. */
export function Skorin({ gerd = 'n', valid, onVelja, dauft }: Val & { gerd?: Gerd; /** lög sem eru gerð dauf */ dauft?: (l: Lag) => boolean }) {
  const g = useNet('nyrnahetta'), v = saekja({ valid, onVelja })
  return <group>
    <Hluti geo={g.mergur} gerd={LAGGERD.mergur} birta={dauft?.('mergur') ? 0.25 : 1} {...v('mergur')} />
    {(['n', 's', 'm', 'a'] as const).map((k) => <group key={k}>{LAG.slice(0, 4).map((l) => <Hluti key={l} geo={g[`${l}_${k}`]} gerd={LAGGERD[l]} birta={k !== gerd ? 0 : dauft?.(l) ? 0.25 : 1} valid={valid === l} onVelja={k === gerd && onVelja ? () => onVelja(l) : undefined} />)}
      <Hluti geo={g[`bak_${k}`]} gerd={{ a: '#d8a04a', b: '#94601e', tid: 1.4, hryf: 0.04, gljai: 0.4 }} birta={k === gerd ? 1 : 0} /></group>)}
  </group>
}
