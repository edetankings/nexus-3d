import { Box, ChevronDown, Minus, Plus, RotateCcw, X } from 'lucide-react'
import type { View } from '../../models'

export function ControlPanel({ view, setView, zoom, reset }: { view: View; setView: (view: View) => void; zoom: (value: number) => void; reset: () => void }) {
  return <div className="camera-tools" aria-label="Camera controls">
    <button className="icon-button" onClick={reset} aria-label="Reset camera" title="Reset camera"><RotateCcw size={16}/></button>
    <button className="icon-button" onClick={() => zoom(-1)} aria-label="Zoom out" title="Zoom out"><Minus size={16}/></button>
    <button className="icon-button" onClick={() => zoom(1)} aria-label="Zoom in" title="Zoom in"><Plus size={16}/></button>
    <label className="view-select"><Box size={15}/><select aria-label="Camera angle" value={view} onChange={(event) => setView(event.target.value as View)}>
      <option value="perspective">Perspective</option><option value="front">Front</option><option value="side">Side</option><option value="rear">Rear</option>
    </select><ChevronDown size={12}/></label>
  </div>
}

export function ControlsDialog({ onClose, low, setLow }: { onClose: () => void; low: boolean; setLow: (value: boolean) => void }) {
  return <dialog ref={(dialog) => { if (dialog && !dialog.open) dialog.showModal() }} onClose={onClose} aria-labelledby="controls-title">
    <button className="icon-button close-dialog" onClick={onClose} aria-label="Close controls"><X size={18}/></button>
    <h2 id="controls-title">Viewer controls</h2>
    <dl className="facts instructions">
      <div><dt>Rotate</dt><dd>Drag or use arrow keys</dd></div>
      <div><dt>Pan</dt><dd>Right-drag, two-finger drag or Shift + arrows</dd></div>
      <div><dt>Zoom</dt><dd>Scroll, pinch or press + / −</dd></div>
      <div><dt>Reset</dt><dd>Press R or use the reset button</dd></div>
    </dl>
    <label className="quality-option"><input type="checkbox" checked={low} onChange={(event) => setLow(event.target.checked)}/> Reduced visual quality</label>
  </dialog>
}
