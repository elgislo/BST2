import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Bodleid } from './sameiginlegt/bodleid'
import { Kurfa } from './sameiginlegt/kurfa'
import { Hnuaskref } from './sameiginlegt/lidur'

const LYF = '#ff9a5a'

export const Bodid = ({ lyf }: Senueigindi) => <Bodleid stopp={lyf} lyflitur={LYF}>
  <Merki position={[-0.1, 4.6, 0.8]} texti="Boðefnið IL-2" flokkur="lina daufur" hlid={-90} />
  <Merki position={[0, -2.75, 0.9]} texti={lyf ? 'Lyfið situr í JAK' : 'JAK kveikja hvor á öðrum'} flokkur="fremst" />
  <Merki position={[4.15, 1.3, 0.3]} texti={lyf ? 'Genin fá ekkert boð' : 'STAT sest á DNA'} flokkur="fremst" />
  <Merki position={[4.15, -3.85, 0.3]} texti="Kjarni" flokkur="daufur" />
</Bodleid>
export const Hnui = ({ lyf }: Senueigindi) => <Hnuaskref lyf={lyf} texti="Færri boð, minni bólga" bolga={0.36} />

/* Tvær töflur á dag: hámark eftir um klukkustund og helmingunartími 3,2 klst. */
const KE = Math.log(2) / 3.2, KA = 3.2, stakur = (h: number) => (h < 0 ? 0 : (Math.exp(-KE * h) - Math.exp(-KA * h)) * 1.18), MAGN = (h: number) => Math.min(1, stakur(h) + stakur(h + 12) + stakur(h - 12))
export const Blodmagn = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={15.5} linur={[{ f: MAGN, litur: LYF, nafn: 'Lyf í blóði' }]} lysing="Magnið nær hámarki innan klukkustundar og fellur svo um helming á rúmum þremur tímum. Önnur tafla er tekin klukkan 20" vinstri="8:00" haegri="23:30" mork={[[12, '20:00']]} />
