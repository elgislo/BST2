import { Component, useEffect, useState, type ReactNode } from 'react'
import { useProgress } from '@react-three/drei'

/** Sést aðeins ef líkönin eru lengi á leiðinni. */
export function Hledsla() {
  const { active } = useProgress(), [syna, setSyna] = useState(false)
  useEffect(() => { if (!active) { setSyna(false); return } const id = setTimeout(() => setSyna(true), 250); return () => clearTimeout(id) }, [active])
  return syna ? <p className="hledsla visir-hledslu" role="status"><span><i aria-hidden="true" />Sæki líkönin</span></p> : null
}
/** Grípur villur í kafla svo skjárinn verði aldrei svartur og þögull. */
export class Villuvorn extends Component<{ heim: () => void; children: ReactNode }, { villa: boolean }> {
  state = { villa: false }
  static getDerivedStateFromError() { return { villa: true } }
  render() {
    if (!this.state.villa) return this.props.children
    return <div className="leiksvid"><div className="hledsla"><div className="villa" role="alert"><h1>Kaflinn opnaðist ekki</h1><p>Líklega slitnaði tengingin á meðan hann var sóttur.</p><div className="takkar"><button type="button" className="adal" onClick={() => location.reload()}>Reyna aftur</button><button type="button" onClick={this.props.heim}>Til baka</button></div></div></div></div>
  }
}
