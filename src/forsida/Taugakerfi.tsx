import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Heilinn, Taugalikami, type Taugahopur } from '../heili/Senur'
import { Merki } from '../svid/Merki'

export type Taugalag = 'heili' | 'taugar'
const NOFN: Record<string, string> = { ennisblad: 'Ennisblað', hreyfiborkur: 'Hreyfibörkur', skynborkur: 'Skynbörkur', hvirfilblad: 'Hvirfilblað', gagnaugablad: 'Gagnaugablað', hnakkablad: 'Hnakkablað', litliheili: 'Litli heili', midheili: 'Miðheili', bru: 'Brú', maenukylfa: 'Mænukylfa', undirstuka: 'Undirstúka', heiladingull: 'Heiladingull' }
const KAFLI: Record<string, string> = { heiladingull: 'kirtlar', undirstuka: 'kirtlar' }
/** Merkin á taugalíkamanum opna kaflana, því taugarnar eru of mjóar til að smella á í síma. */
const STADIR: { slod: string; n: string; p: [number, number, number]; h: number }[] = [
  { slod: 'heili', n: 'Heilinn', p: [0.3, 7.9, 0.3], h: 90 }, { slod: 'auga', n: 'Augað', p: [-0.31, 6.68, 0.85], h: -90 }, { slod: 'eyra', n: 'Eyrað', p: [0.72, 6.3, 0], h: 70 }, { slod: 'nef', n: 'Nefið', p: [0, 6.38, 1.14], h: 110 }, { slod: 'maena', n: 'Mænan', p: [0, 3.6, -0.4], h: 130 }, { slod: 'taugar', n: 'Taugafruman', p: [-2.2, 2.2, 0], h: -50 },
]
const LJOS: Record<string, Partial<Record<Taugahopur, number>>> = { heili: { heili: 1, maena: 0.25, maenut: 0.15 }, maena: { heili: 0.25, maena: 1, maenut: 0.9 }, taugar: { heili: 0.25, maena: 0.4, maenut: 1, heilat: 1 }, auga: { heili: 0.4, maena: 0.2, maenut: 0.12, heilat: 1 }, eyra: { heili: 0.4, maena: 0.2, maenut: 0.12, heilat: 1 }, nef: { heili: 0.4, maena: 0.2, maenut: 0.12, heilat: 1 } }
const OLL: Partial<Record<Taugahopur, number>> = { heili: 0.85, maena: 1, maenut: 0.85, heilat: 0.85 }

export default function Taugakerfi({ lag, bent, ljost, opna }: { ljost: boolean; lag: Taugalag; bent?: string; opna: (slod: string) => void }) {
  const g = useRef<THREE.Group>(null), [ro] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches), synd = useMemo(() => (bent && LJOS[bent]) || OLL, [bent])
  useFrame(({ clock }) => { if (g.current && !ro) g.current.rotation.y = (lag === 'heili' ? 0.4 : 0.3) * Math.sin(clock.elapsedTime * 0.28) })
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <group ref={g}>
      {lag === 'heili' ? <Heilinn syn="utan" valid={bent === 'maena' ? ['maenukylfa'] : []} nofn={NOFN} onVelja={(n) => opna(n === 'maenukylfa' ? 'maena' : KAFLI[n] ?? 'heili')} />
        : <><Taugalikami synd={synd} valid={null} stada={null} svar={false} hud={ljost ? 2 : 1} />{STADIR.map((s) => <Merki key={s.slod} position={s.p} hlid={s.h} texti={s.n} flokkur={bent === s.slod ? 'lina fremst' : 'lina'} onSmell={() => opna(s.slod)} />)}</>}
    </group>
  )
}
