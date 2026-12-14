import { Component, type ReactNode } from 'react'
import { models, type Model } from '../../models'

export function ViewerFallback({ model, recovering = false }: { model: Model; recovering?: boolean }) {
  return <div className="loading fallback" role="status"><div><strong>{recovering ? '3D renderer interrupted' : '3D rendering unavailable'}</strong>{recovering && <p>Waiting for the graphics context to recover. Reload this page if the viewer stays interrupted.</p>}<p>{models[model].name} · {models[model].description}</p><p>The specifications and component descriptions are available alongside the viewer.</p></div></div>
}

export class ViewerBoundary extends Component<{ model: Model; children: ReactNode }, { failed: boolean; model: Model }> {
  state = { failed: false, model: this.props.model }
  static getDerivedStateFromProps({ model }: { model: Model }, state: { model: Model }) {
    return model !== state.model ? { model, failed: false } : null
  }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <ViewerFallback model={this.props.model}/> : this.props.children
  }
}
