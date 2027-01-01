import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { smellur } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { BUKUR, HVILD, innan, innri, Kantur, pipa, Plata, Skel, TOPPUR, VEGGUR, type Skelval, type Stada } from './form'

export const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
export const LITIR = { hala: '#d98a7c', lang: '#c4504a', hring: '#a83440', ska: '#cf6a48', und: '#eec4ae', slim: '#e08a80', syra: '#e6ff4a', slimlag: '#a8e0e8', pepsin: '#b48cff', gastrin: '#ffb03a', hista: '#ff6fae', ach: '#6fc8ff', mauk: '#c99a4e' }
export const GERD: Record<'hala' | 'lang' | 'hring' | 'ska' | 'und' | 'slim' | 'skurdur', Vefjagerd> = {
  hala: { a: '#d98a7c', b: '#a84c48', tid: 1.4, hryf: 0.02, gljai: 0.8 },
  lang: { a: LITIR.lang, b: '#7c2028', tid: 2, hryf: 0.028, gljai: 0.45 }, hring: { a: LITIR.hring, b: '#64141f', tid: 2, hryf: 0.028, gljai: 0.45 }, ska: { a: LITIR.ska, b: '#8a3420', tid: 2, hryf: 0.028, gljai: 0.45 },
  und: { a: LITIR.und, b: '#c08a78', tid: 4, hryf: 0.05, gljai: 0.4 }, slim: { a: '#e58d80', b: '#a8424a', tid: 2.4, hryf: 0.035, blodrur: 0.12, btid: 9, gljai: 1 },
  skurdur: { a: '#d8786c', b: '#8e2c34', tid: 5, hryf: 0.03, gljai: 0.35 },
}
/** Vefur sem situr fastur á forminu þótt það hreyfist, með vöðvaþráðum ef vill: 1 langsum, 2 hringinn, 3 á ská. */
export function magaefni(gerd: Vefjagerd, thradur: 0 | 1 | 2 | 3 = 0) {
  const m = vefjaefni({ ...gerd, gegn: 0.99, tvihlida: true }), f = m.onBeforeCompile
  m.customProgramCacheKey = () => `magi${thradur}${(gerd.blodrur ?? 0) > 0}`
  m.onBeforeCompile = (s, r) => {
    f.call(m, s, r)
    s.vertexShader = s.vertexShader.replace('varying vec3 vO;', 'varying vec3 vO;varying vec2 vL;attribute vec3 hv;').replace('vO=position;', 'vO=hv;vL=uv;')
    const x = ['', 'vL.y*17.+vL.x*3.', 'vL.x*105.+sin(vL.y*2.)*.8', 'vL.x*62.+vL.y*9.'][thradur]
    s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', 'varying vec3 vO;varying vec2 vL;')
    if (thradur) s.fragmentShader = s.fragmentShader.replace('if(vSk>0.)', `{float q=(${x})+1.1*vf(vO*1.6);float w=abs(fract(q)-.5)*2.;float g=smoothstep(.62,1.,w);float p=.5+.5*sin(q*25.);diffuseColor.rgb=mix(diffuseColor.rgb*(1.02+.16*p),vB*.7,g*.75);vHaed+=(1.-w*w)*1.5+p*.05;}\nif(vSk>0.)`)
  }
  m.opacity = 0
  return m
}
type Efni = ReturnType<typeof magaefni>
/** Gegnsæi og ljómi elta markgildin. */
export function useElta(m: Efni, birta: number, valid = false, yfir = false) {
  useFrame((_, dt) => { const k = Math.min(1, dt * 6); m.opacity += (birta - m.opacity) * k; m.depthWrite = m.opacity > 0.5; m.emissive.copy(m.color); m.emissiveIntensity += ((valid ? 0.26 : yfir ? 0.15 : 0.015) - m.emissiveIntensity) * k })
}
const eins = (a: Stada, b: Stada) => a.fylling === b.fylling && a.bylgja === b.bylgja && a.fasi === b.fasi && a.port === b.port && a.spenna === b.spenna
/** Eitt lag magans. stada() er lesin í hverjum ramma. */
export function Lag({ val, gerd, thradur = 0, birta = 1, valid, stada, onVelja, rod }: { val: Skelval; gerd: Vefjagerd; thradur?: 0 | 1 | 2 | 3; birta?: number; valid?: boolean; stada?: () => Stada; onVelja?: (s: number, h: number) => void; rod?: number }) {
  const sk = useMemo(() => new Skel(val), []), m = useMemo(() => magaefni(gerd, thradur), []), [yfir, setYfir] = useState(false), r = useRef<THREE.Mesh>(null), sid = useRef<Stada>({ ...HVILD })
  useElta(m, birta, valid, yfir); useEffect(() => () => { sk.geo.dispose(); m.dispose() }, [sk, m])
  useFrame(() => { if (r.current) r.current.visible = m.opacity > 0.015; const q = stada?.(); if (!q || m.opacity < 0.015 || eins(q, sid.current)) return; Object.assign(sid.current, q); sk.uppfaera(q) })
  const s = onVelja ? smellur({ onVelja: () => {}, yfir: setYfir }) : smellur({})
  return <mesh ref={r} geometry={sk.geo} material={m} renderOrder={rod ?? (birta > 0.6 ? 1 : 3)} {...s} {...(onVelja ? { onClick: (e: { delta: number; stopPropagation: () => void; uv?: THREE.Vector2 }) => { if (e.delta < 6 && e.uv) { e.stopPropagation(); onVelja(e.uv.x, e.uv.y) } } } : {})} />
}
export function Sar({ h, ytri, inn, gerd = GERD.skurdur, birta = 1, stada }: { h: number; ytri: Skelval['geisli']; inn: Skelval['geisli']; gerd?: Vefjagerd; birta?: number; stada?: () => Stada }) {
  const k = useMemo(() => new Kantur(h, ytri, inn), []), m = useMemo(() => magaefni(gerd), []), sid = useRef<Stada>({ ...HVILD }), r = useRef<THREE.Mesh>(null)
  useElta(m, birta); useEffect(() => () => { k.geo.dispose(); m.dispose() }, [k, m])
  useFrame(() => { if (r.current) r.current.visible = m.opacity > 0.015; const q = stada?.(); if (!q || m.opacity < 0.015 || eins(q, sid.current)) return; Object.assign(sid.current, q); k.uppfaera(q) })
  return <mesh ref={r} geometry={k.geo} material={m} raycast={() => null} renderOrder={birta > 0.6 ? 1 : 3} />
}
export const GLUGGI = 1.12, UTAN = (_s: number, _h: number, R: number) => R, INNI: Skelval['geisli'] = (s, h, R, q) => innri(s, h, R, q)
/** Maginn opnaður að framan: ytra borð, slímhúð með fellingum og sárkantur. */
export function Opinn({ stada, birta = 1, ytra = 1, onVelja }: { stada?: () => Stada; birta?: number; ytra?: number; onVelja?: (s: number, h: number) => void }) {
  const h: [number, number] = [GLUGGI, Math.PI * 2 - GLUGGI]
  return <group>
    <Lag val={{ geisli: UTAN, h }} gerd={GERD.hala} birta={birta * ytra} stada={stada} onVelja={onVelja} />
    <Lag val={{ geisli: INNI, h, s: [TOPPUR, 0.954], nu: 150, nv: 150, snua: true }} gerd={GERD.slim} birta={birta} stada={stada} onVelja={onVelja} />
    {h.map((x) => <Sar key={x} h={x} ytri={UTAN} inn={INNI} stada={stada} birta={birta} />)}
  </group>
}
/** Vélinda og skeifugörn. opin sker framan af skeifugörninni. */
export function Nagrannar({ birta = 1, vel = true, skeif = true, opin = false }: { birta?: number; vel?: boolean; skeif?: boolean; opin?: boolean }) {
  const g = useNet('atlas'), m = useMemo(() => vefjaefni({ a: '#c97868', b: '#96483f', tid: 9, hryf: 0.014, gegn: 0.99 }), []), n = useMemo(() => vefjaefni({ a: '#dd8a62', b: '#a9543a', tid: 2.2, hryf: 0.02, gegn: 0.99 }), []), inn = useMemo(() => vefjaefni({ a: '#eab07c', b: '#b8683e', tid: 3, hryf: 0.05, blodrur: 0.5, btid: 13, gljai: 0.8, gegn: 0.99 }), []), sk = useMemo(() => vefjaefni({ a: '#d88a62', b: '#96482c', tid: 5, hryf: 0.03, gegn: 0.99, tvihlida: true }), [])
  const p = useMemo(() => (opin ? [pipa(1.05), pipa(1.05, 0.78, true), pipa(1.05, 0.78, false, true)] : [pipa()]), [opin])
  useEffect(() => () => p.forEach((x) => x.dispose()), [p])
  useFrame((_, dt) => { for (const x of [m, n, inn, sk]) { x.opacity += (birta - x.opacity) * Math.min(1, dt * 6); x.depthWrite = x.opacity > 0.5 } })
  return <>{vel && <group {...BUKUR}><mesh geometry={g.velinda} material={m} raycast={() => null} /></group>}{skeif && p.map((x, i) => <mesh key={`${opin}${i}`} geometry={x} material={[n, inn, sk][i]} raycast={() => null} />)}</>
}
/** Magaopið séð að innan: hringur af slímhúð utan um op vélindans. */
export function Magaop({ stada }: { stada?: () => Stada }) {
  const r = useRef<THREE.Group>(null), v = useMemo(() => [new THREE.Vector3(), new THREE.Vector3()], []), m = useMemo(() => vefjaefni({ a: '#d0705f', b: '#8e3434', tid: 5, hryf: 0.03, gljai: 0.9 }), [])
  useFrame(() => { if (!r.current) return; const q = stada?.() ?? HVILD; innan(0.18, 2.1, 0.97, q, v[0]); innan(0.18, 2.1, 0.2, q, v[1]); r.current.position.copy(v[0]); r.current.lookAt(v[1]) })
  return <group ref={r}><mesh material={m} raycast={() => null}><torusGeometry args={[0.24, 0.1, 18, 40]} /></mesh><mesh position={[0, 0, 0.015]} raycast={() => null}><circleGeometry args={[0.2, 32]} /><meshBasicMaterial color="#2a0a0e" /></mesh></group>
}
const FAEDA = ['#8f5f2e', '#c9a13e', '#b5503a', '#6f9a4a', '#dcb98a']
/** Maturinn í maganum. n skammtar liggja í lögum: sá elsti við vegginn og sá nýjasti næst magaopinu. n = 0 er einsleitt mauk. */
export function Matur({ stada, n = 0, yta, birta = 1, plata = true, litur = '#b98a48' }: { stada: () => Stada; n?: number; yta: () => number; birta?: number; plata?: boolean; litur?: string }) {
  const h: [number, number] = [GLUGGI - 0.04, Math.PI * 2 - GLUGGI + 0.04], sk = useMemo(() => new Skel({ geisli: (s, w, R, q) => innri(s, w, R, q) * 0.955, h, s: [TOPPUR, 0.9], nu: 130, nv: 90 }), []), pl = useMemo(() => new Plata(), []), u = useMemo(() => ({ mN: { value: 0 }, mF: { value: FAEDA.map((c) => new THREE.Color(c)) } }), [])
  const m = useMemo(() => {
    const m = vefjaefni({ a: litur, b: new THREE.Color(litur).multiplyScalar(0.6).getStyle(), tid: 3, hryf: 0.022, gljai: 0.7, gegn: 0.99, tvihlida: true }), f = m.onBeforeCompile; m.opacity = 0; m.customProgramCacheKey = () => 'magamatur'
    m.onBeforeCompile = (s, r) => { f.call(m, s, r); Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('varying vec3 vO;', 'varying vec3 vO;varying vec2 vL;attribute vec3 hv;').replace('vO=position;', 'vO=hv;vL=uv;'); s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', 'varying vec3 vO;varying vec2 vL;uniform float mN;uniform vec3 mF[5];').replace('diffuseColor.rgb=mix(diffuseColor.rgb,vB,', '{if(mN>.02){float v=abs(vL.y)<=1.001?vL.y:-1.;float d=length(vec2((vL.x-.2)/.66,(v-.45)/1.5))+.05*(vf(vO*2.6)-.5);float k=0.;for(int i=0;i<5;i++){float j=float(i);if(j<mN&&d<sqrt(clamp((mN-j)/mN,0.,1.))+(i==0?9.:0.))k=j;}for(int i=0;i<5;i++)if(abs(float(i)-k)<.5)diffuseColor.rgb=mF[i];}}diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.62,') }
    return m
  }, [])
  const r = useRef<THREE.Group>(null)
  useEffect(() => () => { sk.geo.dispose(); pl.geo.dispose(); m.dispose() }, [])
  useFrame((_, dt) => { const k = Math.min(1, dt * 5); m.opacity += (birta - m.opacity) * k; m.depthWrite = m.opacity > 0.5; u.mN.value += (n - u.mN.value) * k; if (r.current) r.current.visible = m.opacity > 0.02; if (m.opacity < 0.02) return; const q = stada(), y = yta(); sk.uppfaera(q, y); if (plata) pl.uppfaera(q, y) })
  return <group ref={r}><mesh geometry={sk.geo} material={m} raycast={() => null} />{plata && <mesh geometry={pl.geo} material={m} raycast={() => null} />}</group>
}
export { VEGGUR }
