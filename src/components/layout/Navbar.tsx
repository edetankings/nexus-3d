import { Hexagon, Menu, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import type { Model } from '../../models'

export function Navbar({ model, choose, controls }: { model: Model; choose: (model: Model) => void; controls: () => void }) {
  const [open, setOpen] = useState(false)
  return <header className="topbar" id="top">
    <div className="shell nav-layout">
      <a className="brand" href="#top"><span className="brand-icon"><Hexagon size={27}/><i/></span>NEXUS<span>3D</span></a>
      <button className="icon-button mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18}/> : <Menu size={18}/>}</button>
      <nav aria-label="Main navigation" className={open ? 'nav-links open' : 'nav-links'}>
        <a className="current" href="#workspace" onClick={() => setOpen(false)}>Explore</a>
        <a href="#workspace" aria-current={model === 'robot' ? 'true' : undefined} onClick={() => { choose('robot'); setOpen(false) }}>Robot</a>
        <a href="#workspace" aria-current={model === 'planet' ? 'true' : undefined} onClick={() => { choose('planet'); setOpen(false) }}>Planet</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
      </nav>
      <button className="nav-controls" onClick={controls}><SlidersHorizontal size={15}/> Controls</button>
    </div>
  </header>
}
