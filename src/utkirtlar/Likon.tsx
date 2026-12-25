import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Augu, Hofud } from '../eyra/Hofud'
import { Aed, Hluti, rennsliefni, ror, smellur } from '../lifur/efni'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { ANDLIT, BEIN, HUD, KIRTILL, KJALKAGANGUR, LIT, TONN, TUNGA, VANGAGANGUR, VODVI } from './hlutar'
import { BLEDLAR, GREINAR, LMAX } from './mjolkurtre'

export { MJO } from '../lifur/efni'
type Val = { valid?: string; onVelja?: (id: string) => void }
export const GERDIR = { vanga: KIRTILL(LIT.vanga, '#a8643c'), kjalka: KIRTILL(LIT.kjalka, '#96483c'), tungu: KIRTILL(LIT.tungu, '#8a5070'), tar: KIRTILL(LIT.tar, '#4a7a9c') }
const KYRR = new THREE.Vector3()
/** Andlitstaugin sem ein teikning. */
export const andlitstaug = () => mergeGeometries(ANDLIT.map((p, i) => ror(p, i ? 0.05 : 0.09, 60, 10)))!
/** Vangakirtillinn stækkar út frá miðju sinni. */
function Thrutinn({ k, children }: { k: number; children: ReactNode }) { const s = useMjukt(k, 1.2), g = useRef<THREE.Group>(null); useFrame(() => { g.current?.scale.set(1 + (s.current - 1) * 1.5, s.current, s.current) }); return <group position={VM}><group ref={g}><group position={VM.map((x) => -x) as P3}>{children}</group></group></group> }
const VM: P3 = [-4.9, -3.2, 1.8]
/** Höfuðið með útkirtlunum. Beinin eru hálfgegnsæ svo það sem er innan við kjálkann sjáist. */
export function Hofudid({ valid, onVelja, hud = 0.42, kjalki = 0.3, kupa = 1, auga = true, vodvi = 1, taug = 1, gangar = 0.5, bolga = 1 }: Val & { /** stærð vangakirtilsins, 1 er venjuleg */ bolga?: number; hud?: number; kjalki?: number; kupa?: number; auga?: boolean; vodvi?: number; taug?: number; gangar?: number }) {
  const g = useNet('utkirtlar'), v = (id: string) => ({ valid: valid === id, onVelja: onVelja && (() => onVelja(id)) }), an = useMemo(andlitstaug, []), vg = useMemo(() => ror(VANGAGANGUR, 0.14, 70, 14), []), kg = useMemo(() => ror(KJALKAGANGUR, 0.11, 60, 12), [])
  return <group>
    {hud > 0 && <Hofud gler styrkur={hud} />}{auga && <Augu f={() => KYRR} />}
    <Hluti geo={g.kupa} gerd={BEIN} birta={kupa} /><Hluti geo={g.tennurefri} gerd={TONN} birta={kupa} />
    <Hluti geo={g.kjalki} gerd={BEIN} birta={kjalki} rod={4} /><Hluti geo={g.tennurnedri} gerd={TONN} birta={Math.min(1, kjalki * 2)} />
    <Hluti geo={g.tunga} gerd={TUNGA} birta={0.9} />
    <Hluti geo={g.tyggjavodvi} gerd={VODVI} birta={vodvi} {...v('tyggjavodvi')} />
    <Thrutinn k={bolga}><Hluti geo={g.vangakirtill} gerd={GERDIR.vanga} litur={bolga > 1.1 ? '#e8705a' : undefined} {...v('vangakirtill')} /></Thrutinn><Hluti geo={g.kjalkakirtill} gerd={GERDIR.kjalka} {...v('kjalkakirtill')} /><Hluti geo={g.tungudalskirtill} gerd={GERDIR.tungu} {...v('tungudalskirtill')} />
    <Hluti geo={g.tarakirtill} gerd={GERDIR.tar} {...v('tarakirtill')} />
    {(['tarapiplur', 'tarapoki', 'taragangur'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#66b8e8', b: '#3a78a8', tid: 3, hryf: 0.004, gljai: 0.7 }} {...v(n)} />)}
    <Aed geo={vg} litur={LIT.gangur} dokk="#c8964a" ljos="#fff0b0" puls={valid === 'vangagangur' ? 1 : gangar} hradi={0.6} onVelja={onVelja && (() => onVelja('vangagangur'))} />
    <Aed geo={kg} litur={LIT.gangur} dokk="#c8964a" ljos="#fff0b0" puls={valid === 'kjalkagangur' ? 1 : gangar} hradi={0.6} onVelja={onVelja && (() => onVelja('kjalkagangur'))} />
    {taug > 0 && <Aed geo={an} litur={LIT.taug} dokk="#c89a1a" puls={valid === 'andlitstaug' ? 1 : 0.2} hradi={0.8} birta={taug} onVelja={onVelja && (() => onVelja('andlitstaug'))} />}
  </group>
}

/** Rör allra ganganna saman. u-hnitið er fjarlægð frá geirvörtunni svo hægt sé að láta þá vaxa. */
function gangageo() { return mergeGeometries(GREINAR.map((x) => { const g = ror(x.p, x.r, x.p.length * 4, 9), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) + x.L / 10); return g }))! }
const BL = 14
const KLASI = BLEDLAR.flatMap((b, i) => Array.from({ length: BL }, (_, k) => { const y = 1 - (2 * k + 1) / BL, r = Math.sqrt(1 - y * y), w = k * 2.4 + i; return { b, d: new THREE.Vector3(Math.cos(w) * r, y, Math.sin(w) * r).multiplyScalar(0.75 + 0.35 * slembi(i * BL + k)), s: 0.8 + 0.4 * slembi(i * BL + k, 2) } }))
export interface Brjoststig { /** 0 til 1: hve langt gangarnir ná */ gangar: number; /** 0 til 1: stærð bleðlanna */ bledlar: number; /** 0 til 1: mjólk í blöðrunum */ mjolk: number; /** rennsli að geirvörtu */ rennsli?: number }
/** Gangarnir og bleðlarnir. */
export function Mjolkurtre({ stig, valid, onVelja, lobus }: Val & { stig: Brjoststig; lobus?: number | null }) {
  const geo = useMemo(gangageo, []), L = useMjukt(stig.gangar, 1), S = useMjukt(stig.bledlar, 1), M = useMjukt(stig.mjolk, 1.2), R = useMjukt(stig.rennsli ?? 0, 2), lit = useMemo(() => ({ a: new THREE.Color('#d07a68'), b: new THREE.Color('#ffe2b0'), c: new THREE.Color('#ff5a4a') }), [])
  const m = useMemo(() => {
    const m = rennsliefni({ a: '#f0b8a0', b: '#c87a68', tid: 4, hryf: 0.006, gljai: 0.6 }, '#fff4d8'), f = m.onBeforeCompile, u = { rL: { value: 0 } }
    m.userData.l = u; m.customProgramCacheKey = () => 'mjolkurgangar'
    m.onBeforeCompile = (s, r) => { f.call(m, s, r); Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('uniform vec3 rC;', 'uniform vec3 rC;uniform float rL;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vU>rL)discard;') }
    return m
  }, [])
  useEffect(() => () => { m.dispose(); geo.dispose() }, [m, geo])
  useFrame((_, dt) => { const r = m.userData.r; m.userData.l.rL.value = L.current * (LMAX + 0.3); r.rT.value -= dt * 0.8; r.rM.value = R.current * 1.2; m.emissive.copy(m.color); m.emissiveIntensity = valid === 'gangar' ? 0.35 : 0.04 })
  return <group>
    <mesh geometry={geo} material={m} {...smellur({ onVelja: onVelja && (() => onVelja('gangar')) })} />
    <Agnir n={KLASI.length} litur="#fff" lita={(i, c) => { c.copy(lit.a).lerp(lit.b, M.current * (0.75 + 0.25 * slembi(i, 5))); if (valid === 'bledlar') c.multiplyScalar(1.35) }} f={(i, t, o) => { const { b, d, s } = KLASI[i], x = Math.max(0, Math.min(1, (L.current * (LMAX + 0.3) - b.L) * 2)); if (x < 0.02) return false; const k = (0.06 + 0.24 * S.current) * x; o.position.copy(b.p).addScaledVector(d, k); if (lobus != null && b.lobus !== lobus) o.scale.setScalar(0.001); else o.scale.setScalar((0.04 + 0.105 * S.current) * s * x * (1 + 0.05 * Math.sin(t * 1.6 + i))) }}><icosahedronGeometry args={[1, 2]} /></Agnir>
    {onVelja && BLEDLAR.filter((_, i) => i % 2 === 0).map((b, i) => <mesh key={i} position={b.p} visible={false} {...smellur({ onVelja: () => onVelja('bledlar') })}><sphereGeometry args={[0.32, 8, 6]} /></mesh>)}
  </group>
}
/** Bönd úr djúpfellunni út í húðina. */
const BOND: P3[][] = [[[-0.05, 5.6, 0.2], [-0.05, 5.2, 0.9], [-0.05, 5.2, 1.7]], [[-0.05, 4, 0.2], [-0.05, 4.1, 1.6], [-0.05, 4.4, 2.8]], [[-0.05, 2.2, 0.2], [-0.05, 2, 2], [-0.05, 2.4, 4.2]], [[-0.05, -3.4, 0.2], [-0.05, -3.6, 1.6], [-0.05, -4.2, 3.2]], [[-0.05, -5, 0.2], [-0.05, -5.1, 1], [-0.05, -5.3, 1.35]]]
export const FITA = { a: '#e6b458', b: '#b87c30', tid: 1.4, hryf: 0.03, blodrur: 0.8, btid: 3.2, gljai: 0.5 }
/** Brjóstið skorið í miðju. Hliðin að miðlínu líkamans er tekin burt. */
export function Brjostid({ stig, valid, onVelja, lobus, fita = 1, flatt = 0 }: Val & { stig: Brjoststig; lobus?: number | null; fita?: number; /** 0 er fullvaxið brjóst og 1 flatt eins og fyrir kynþroska */ flatt?: number }) {
  const F = useMjukt(1 - 0.68 * flatt, 1.6), gr = useRef<THREE.Group>(null); useFrame(() => gr.current?.scale.set(1, 1, F.current))
  const g = useNet('brjost'), v = (id: string) => ({ valid: valid === id, onVelja: onVelja && (() => onVelja(id)) }), bo = useMemo(() => mergeGeometries(BOND.map((p) => ror(p, 0.045, 30, 8)))!, [])
  return <group>
    <Hluti geo={g.brjostvodvi} gerd={VODVI} {...v('brjostvodvi')} /><Hluti geo={g.rif} gerd={BEIN} {...v('rif')} />
    <Hluti geo={g.millirif} gerd={{ ...VODVI, a: '#8c3832', b: '#5a201e' }} /><Hluti geo={g.brjosthimna} gerd={{ a: '#9cb4c8', b: '#6a8498' }} />
    <group ref={gr}><Hluti geo={g.hud} gerd={HUD} {...v('varta')} onVelja={undefined} /><Hluti geo={g.voertuvefur} gerd={{ a: '#a8604e', b: '#7c4036', tid: 2, hryf: 0.01 }} {...v('varta')} />
    <Hluti geo={g.fita} gerd={FITA} birta={fita} {...v('fita')} />
    <Hluti geo={bo} gerd={{ a: '#f2e6d8', b: '#c8b49c', tid: 6 }} {...v('bond')} />
    <Mjolkurtre stig={stig} valid={valid} onVelja={onVelja} lobus={lobus} /></group>
  </group>
}
