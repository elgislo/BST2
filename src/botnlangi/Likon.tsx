import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { smellur } from '../lifur/efni'
import { Bitur } from '../magi/Likami'
import { useNet } from '../sjukdomar/Senur'
import { vefjaefni } from '../svid/vefur'
import { Garnir, Hlutinn } from '../tharmar/efni'
import { HLUTAR, Pipa, type Hluti } from '../tharmar/form'
import { FERLAR, HRINGIR, type Lega } from './form'

export const BEIN = { a: '#e8dcc4', b: '#b09a78', tid: 5, hryf: 0.01, gljai: 0.3 }, SLAG = { a: '#c8323c', b: '#7a1420', tid: 6, hryf: 0.006, gljai: 0.8 }, HENGI = { a: '#f0c070', b: '#c8803e', tid: 5, hryf: 0.02, tvihlida: true }
/** Botnlanginn sem sveigist á milli staða. Festingin við ristilinn hreyfist ekki. */
export function Totan({ lega, birta = 1, ljos = 0.05, bolga = 0, onVelja }: { lega: Lega; birta?: number; ljos?: number; bolga?: number; onVelja?: () => void }) {
  const p = useMemo(() => new Pipa(HRINGIR, 22), []), nu = useMemo(() => FERLAR[lega].map((v) => v.clone()), []), gerd = useRef({ hr: 1, b: -1 }), r = useRef<THREE.Mesh>(null)
  const m = useMemo(() => { const m = vefjaefni({ a: '#e8a860', b: '#b06c34', tid: 6, hryf: 0.006, gegn: 0.99, gljai: 0.8 }); m.opacity = 0; return m }, []), litir = useMemo(() => [new THREE.Color('#e8a860'), new THREE.Color('#d83c30')], [])
  useEffect(() => { gerd.current.hr = 1; return undefined }, [lega])
  useEffect(() => () => { p.geo.dispose(); m.dispose() }, [p, m])
  useFrame(({ clock }, dt) => {
    const k = Math.min(1, dt * 5), g = gerd.current, til = FERLAR[lega]
    m.opacity += (birta - m.opacity) * k; m.depthWrite = m.opacity > 0.5; m.color.copy(litir[0]).lerp(litir[1], bolga); m.emissive.copy(m.color); m.emissiveIntensity = ljos + 0.12 * bolga * (0.6 + 0.4 * Math.sin(clock.elapsedTime * 3)); if (r.current) r.current.visible = m.opacity > 0.015
    if (g.hr > 1e-4 || Math.abs(g.b - bolga) > 1e-3) { g.hr = 0; for (let i = 0; i <= HRINGIR; i++) { g.hr = Math.max(g.hr, nu[i].distanceToSquared(til[i])); nu[i].lerp(til[i], Math.min(1, dt * (5.2 - (2.6 * i) / HRINGIR))) } g.b += (bolga - g.b) * k; const R = 0.04 * (1 + 0.75 * Math.max(0, g.b)); p.uppfaera((i, ut) => { ut.copy(nu[i]) }, (i) => R * Math.sqrt(Math.max(0.001, 1 - (i / HRINGIR) ** 14)) * (1 + 0.25 * (1 - Math.min(1, i / 6)))) }
  })
  return <mesh key={onVelja ? 's' : 'o'} ref={r} geometry={p.geo} material={m} renderOrder={2} {...smellur({ onVelja })} />
}
export function Mjadmagrind({ birta = 0.3 }: { birta?: number }) { const g = useNet('stod-heim'); return <Bitur geo={g.mjadmagrind} gerd={BEIN} birta={birta} /> }
export function Hryggur({ birta = 0.4 }: { birta?: number }) { const g = useNet('stod-heim'); return <Bitur geo={g.hryggur} gerd={BEIN} birta={birta} /> }
/** Garnirnar með botnristil og risristil í einu lagi. Botnlanginn er teiknaður sér. */
const HAEGRI: Hluti = (() => { const a = HLUTAR.find((h) => h.id === 'botnristill')!, b = HLUTAR.find((h) => h.id === 'risristill')!; return { ...b, fra: a.fra, a: '#b5694a', b: '#7c3f2c' } })()
export function Kvidur({ birta = 0.07, dausgorn = birta, ristill = 0.75, onVelja }: { birta?: number; dausgorn?: number; ristill?: number; onVelja?: (id: string) => void }) {
  return <><Garnir onVelja={onVelja} birta={(id) => (id === 'botnlangi' || id === 'botnristill' || id === 'risristill' ? 0 : id === 'dausgorn' ? dausgorn : birta)} /><Hlutinn h={HAEGRI} rakt={() => 0} birta={ristill} valid={false} /></>
}
