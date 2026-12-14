import { lazy, Suspense, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowDownRight, ArrowUpRight, Atom, Box, CircleDot, CodeXml, Crosshair, Hand, Layers3, Lightbulb, Maximize, Minimize, Mouse, Orbit, Pause, Play, Radar, ScanLine, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Navbar } from './components/layout/Navbar'
import { ControlPanel, ControlsDialog } from './components/ui/ControlPanel'
import { ModelInfo } from './components/ui/ModelInfo'
import { ViewerBoundary } from './components/ui/ViewerBoundary'
import { models, type CameraAction, type Model, type Section, type View } from './models'

const Scene = lazy(() => import('./components/three/Scene'))
const techniques = [
  [Box, 'Procedural modelling', 'The robot and planet are generated in code from reusable parts and mathematical surfaces.'],
  [Layers3, '3D geometry', 'Beveled extrusions form armor plates. Lathed profiles, tubes and cylinders define the mechanisms.'],
  [Atom, 'Materials', 'Physically based surfaces separate ceramic, titanium and glass. A procedural texture defines the planetary terrain.'],
  [Lightbulb, 'Lighting', 'Studio key, fill and rim lights reveal the robot’s contours. Directional light defines the planet’s terminator.'],
  [Sparkles, 'Animation', 'Joint motion, optical pulses, differential ring rotation and moon orbits advance with frame time.'],
  [CodeXml, 'Interactive rendering', 'Orbit controls, raycast selection, camera presets and a reduced-quality option support real-time inspection.'],
] as const

export default function App() {
  const reduceMotion = useReducedMotion()
  const [model, setModel] = useState<Model>('robot')
  const [section, select] = useState<Section | null>(null)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [low, setLow] = useState(() => matchMedia('(max-width: 700px), (pointer: coarse)').matches)
  const [view, setView] = useState<View>('perspective')
  const [camera, setCamera] = useState<CameraAction>({ view: 'perspective', id: 0 })
  const [help, setHelp] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [ready, setReady] = useState(false)
  const cameraId = useRef(0)
  const viewer = useRef<HTMLDivElement>(null)

  function angle(next: View) {
    setView(next)
    setCamera({ view: next, id: ++cameraId.current })
  }

  function zoom(value: number) {
    setCamera({ zoom: value, id: ++cameraId.current })
  }

  function choose(next: Model) {
    if (next === model) return
    setReady(false)
    setModel(next)
    select(null)
    angle('perspective')
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') setExpanded(false)
    if (event.target !== event.currentTarget) return
    if (event.key === '+' || event.key === '=') zoom(1)
    else if (event.key === '-') zoom(-1)
    else if (event.key.toLowerCase() === 'r') angle('perspective')
    else return
    event.preventDefault()
  }

  return <>
    <Navbar model={model} choose={choose} controls={() => setHelp(true)}/>
    <main className="shell">
      <motion.section className="hero" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <div>
          <div className="eyebrow"><span/> INTERACTIVE 3D LABORATORY</div>
          <h1>Engineering the<br className="headline-break"/> <em>next dimension.</em></h1>
        </div>
        <div className="hero-action">
          <p>Explore advanced mechanical design, procedural worlds, and real-time 3D engineering.</p>
          <a className="primary-button" href="#workspace">Enter 3D experience <ArrowDownRight size={17}/></a>
        </div>
      </motion.section>

      <section className="workspace" id="workspace" aria-label="3D laboratory">
        <div className="workspace-top">
          <div className="workspace-title"><Box size={18}/> <h2>3D Workspace</h2></div>
          <div className="model-picker" aria-label="Choose a model">
            <button aria-pressed={model === 'robot'} onClick={() => choose('robot')}><ScanLine size={15}/> Aegis-07 <span>ROBOT</span></button>
            <button aria-pressed={model === 'planet'} onClick={() => choose('planet')}><Orbit size={16}/> Vesper-IX <span>PLANET</span></button>
          </div>
          <span className="live"><i className={ready ? 'dot' : 'dot paused'}/>{ready ? 'LIVE RENDER' : 'VIEWER'}</span>
        </div>
        <div className="workspace-main">
          <div className="viewer-slot">
            <div className={expanded ? 'viewer expanded' : 'viewer'} ref={viewer} tabIndex={0} onKeyDown={handleKeys} aria-label="3D viewport. Use arrow keys to orbit, Shift with arrow keys to pan, and plus or minus to zoom.">
              <ViewerBoundary model={model}>
                <Suspense fallback={<div className="loading" role="status">Loading 3D renderer…</div>}>
                  <Scene model={model} playing={playing} low={low} section={section} select={select} action={camera} keyboardTarget={viewer} onReady={setReady} onQualityChange={setLow}/>
                </Suspense>
              </ViewerBoundary>
              <div className="viewport-label"><Crosshair size={15}/> {models[model].index} / {model === 'robot' ? 'ROBOTICS BAY' : 'ORBITAL SYSTEM'}</div>
              <div className="viewer-top-actions">
                <button className="icon-button" aria-label={playing ? 'Pause animation' : 'Resume animation'} title={playing ? 'Pause animation' : 'Resume animation'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>
                <button className="icon-button" aria-label={expanded ? 'Exit expanded viewer' : 'Expand viewer'} title={expanded ? 'Exit expanded viewer' : 'Expand viewer'} onClick={() => { setExpanded(!expanded); viewer.current?.focus({ preventScroll: true }) }}>{expanded ? <Minimize size={16}/> : <Maximize size={16}/>}</button>
              </div>
              <ControlPanel view={view} setView={angle} zoom={zoom} reset={() => angle('perspective')}/>
              <div className="viewport-axis" aria-hidden="true"><span>Y</span><i/><b/><strong>X</strong><em>Z</em></div>
            </div>
          </div>
          <ModelInfo model={model} section={section} select={select} playing={playing}/>
        </div>
        <div className="workspace-bottom">
          <div className="gestures"><span><Mouse size={14}/> Drag to rotate</span><span><Hand size={14}/> Right-drag to pan</span><span><Radar size={14}/> Scroll to zoom</span></div>
          <span className="touch-gestures">Drag to rotate · Two fingers to pan or pinch</span>
          <button className="quality-toggle" onClick={() => setLow(!low)} aria-label={low ? 'Switch to high quality' : 'Switch to reduced quality'}><i className={low ? 'dot paused' : 'dot'}/>{low ? 'REDUCED QUALITY' : 'HIGH QUALITY'}</button>
        </div>
      </section>

      <section className="about" id="about">
        <div className="eyebrow"><span/> ABOUT THE LAB</div>
        <h2>How it was built</h2>
        <div className="techniques">{techniques.map(([Icon, title, description]) => <article key={title}><Icon size={21}/><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
    </main>
    <footer className="shell footer"><span>NEXUS<span className="accent">3D</span> · Interactive Laboratory</span><a href="#top">Back to top <ArrowUpRight size={15}/></a></footer>
    {help && <ControlsDialog onClose={() => setHelp(false)} low={low} setLow={setLow}/>}
  </>
}
