import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import type { Hlutur } from '../svid/Nafnaleikur'
import { litill, stokka, stutt } from './hjalp'
import type { Grunnur, Spjald, Syn } from './Kaflasimi'

/** Nafnaleikur á einu spjaldi. Annað hvert sinn er nafnið valið, hin skiptin er ýtt á hlutinn sjálfan. */
export interface Leikur { rod: string[]; i: number; svar: string; stig: number; kostir: string[] }
export interface Leiksyn { /** Hluturinn sem lýsist upp, tómt þegar á að finna hann. */ lyst: string; /** Hluturinn sem spurt er um. */ nu: string; svarad: boolean; velja: (id: string) => void }
type Mynd = Omit<Syn, 't' | 'x' | 'meira'>
export function nafnaspjald<S extends Grunnur>(o: { id: string; h: number; n: string; hlutir: Hlutur[]; fjoldi?: number; /** Alltaf spurt um nafnið, aldrei ýtt á líkanið. */ adeinsNafn?: boolean; syn: (l: Leiksyn) => Mynd }): Spjald<S> {
  const L = o.hlutir, NR = Math.min(o.fjoldi ?? 10, L.length), hl = (id: string) => L.find((x) => x.id === id)
  const kostir = (id: string) => stokka([id, ...stokka(L.filter((x) => x.id !== id && x.n !== hl(id)!.n)).slice(0, 3).map((x) => x.id)])
  const ny = (): Leikur => { const rod = stokka(L).slice(0, NR).map((x) => x.id); return { rod, i: 0, svar: '', stig: 0, kostir: kostir(rod[0]) } }
  return { id: o.id, h: o.h, n: o.n, fra: () => ({ nl: ny() }) as Partial<S>, f: (s, set) => {
    const l = s.nl ?? ny(), nu = l.rod[l.i], h = hl(nu)!, b = !!l.svar, finna = !o.adeinsNafn && l.i % 2 === 1, sidast = l.i === NR - 1
    const setja = (x: Partial<Leikur>) => set({ nl: { ...l, ...x } } as Partial<S>), svara = (id: string) => { if (!b) setja({ svar: id, stig: l.stig + (id === nu ? 1 : 0) }) }
    return {
      t: !b ? (finna ? `Ýttu á: ${h.n}` : 'Hvað heitir þetta?') : l.svar === nu ? `Rétt, ${litill(h.n)}` : finna && l.svar !== '-' ? `Þetta er ${litill(hl(l.svar)?.n ?? 'eitthvað annað')}` : `Rétt svar er ${litill(h.n)}`,
      x: b ? (sidast ? `Umferðinni er lokið, ${l.stig} af ${NR} rétt. Skýringin á síðasta hlutanum er í Meira.` : `${finna && l.svar !== nu ? 'Rétti staðurinn lýsist upp. ' : ''}${stutt(h.x, 130)}`) : `${l.i + 1} af ${NR}, ${l.stig} rétt. ${finna ? 'Finndu hlutinn í líkaninu og ýttu á hann.' : 'Hlutinn lýsist upp. Snúðu líkaninu ef þú sérð hann illa.'}`,
      ...o.syn({ lyst: b || !finna ? nu : '', nu, svarad: b, velja: (id) => { if (finna) svara(id) } }),
      ...(b ? { takki: [sidast ? 'Ný umferð' : 'Næsti hluti', () => set({ nl: sidast ? ny() : { ...l, i: l.i + 1, svar: '', kostir: kostir(l.rod[l.i + 1]) } } as Partial<S>)] as [string, () => void] } : finna ? { takki: ['Sýna svarið', () => svara('-')] as [string, () => void] } : { rofar: l.kostir.map((id): [string, boolean, () => void] => [hl(id)!.n, false, () => svara(id)]) }),
      meira: b ? <Mal><b>{h.n}.</b> {h.x} <H b={h.b} r={h.r} /></Mal> : <Mal>Hlutarnir koma einn af öðrum. Annað hvert sinn velur þú nafnið, hin skiptin ýtir þú á hlutinn sjálfan. Skýringin kemur þegar þú hefur svarað.</Mal>,
    }
  } }
}
