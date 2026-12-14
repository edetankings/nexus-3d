import { Activity, Aperture, Box, ScanLine, Workflow } from 'lucide-react'
import { models, sections, type Model, type Section } from '../../models'

const icons = { head: ScanLine, chassis: Box, arms: Workflow, legs: Activity }

export function ModelInfo({ model, section, select, playing }: { model: Model; section: Section | null; select: (section: Section | null) => void; playing: boolean }) {
  const spec = models[model]
  return <aside className="model-info" aria-label="Model specifications">
    <div className="panel-label"><Aperture size={15}/> MODEL SPECIFICATIONS</div>
    <div className="model-intro">
      <span className="classification">{spec.type}</span>
      <h2>{spec.name}</h2>
      <p>{spec.description}</p>
    </div>
    <dl className="facts">{spec.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      <div><dt>Animation</dt><dd className="animation-state"><i className={playing ? 'dot' : 'dot paused'}/>{playing ? 'Running' : 'Paused'}</dd></div>
    </dl>
    {model === 'robot' ? <div className="inspection">
      <h3>INSPECT COMPONENTS</h3>
      <div className="parts">{(Object.keys(sections) as Section[]).map((key) => {
        const Icon = icons[key]
        return <button key={key} aria-pressed={section === key} onClick={() => select(section === key ? null : key)}><Icon size={14}/>{sections[key].name}</button>
      })}</div>
      <p className="section-copy" aria-live="polite">{section ? sections[section].description : 'Select a component to inspect its construction.'}</p>
    </div> : <div className="inspection"><h3>ORBITAL OBSERVATIONS</h3><p className="section-copy">Ione is a blue-grey rocky moon. The smaller, copper-toned Calyx follows a wider, tilted orbit. Both satellites and the planet are fictional.</p></div>}
  </aside>
}
