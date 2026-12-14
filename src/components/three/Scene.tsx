import { Canvas } from '@react-three/fiber'
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'
import { Suspense, lazy, useEffect, useState, type RefObject } from 'react'
import { Vector3 } from 'three'
import type { CameraAction, Model, Section } from '../../models'
import { ViewerFallback } from '../ui/ViewerBoundary'
import { CameraController } from './CameraController'
import { LabFloor, Lighting } from './Environment'
import { FirstFrames, useContextRecovery, useRenderScale } from './RendererLifecycle'

const Robot = lazy(() => import('./robot/Robot'))
const Planet = lazy(() => import('./planet/Planet'))

interface Props {
  model: Model
  playing: boolean
  low: boolean
  section: Section | null
  select: (section: Section | null) => void
  action: CameraAction
  keyboardTarget: RefObject<HTMLDivElement | null>
  onReady: (ready: boolean) => void
  onQualityChange: (low: boolean) => void
}

const canRender = () => 'WebGL2RenderingContext' in window
const camera = { position: new Vector3(3, 4, 8), fov: 36, near: 0.1, far: 100 }
const renderer = { antialias: true, alpha: false, powerPreference: 'default' } as const

export default function Scene({ model, playing, low, section, select, action, keyboardTarget, onReady, onQualityChange }: Props) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null)
  const [drawnModel, setDrawnModel] = useState<Model | null>(null)
  const [supported] = useState(canRender)
  const lost = useContextRecovery(canvas, onQualityChange)
  const scale = useRenderScale(keyboardTarget, low)
  const ready = drawnModel === model && !lost
  const robot = model === 'robot'

  useEffect(() => {
    if (lost) setDrawnModel(null)
    onReady(ready && supported)
  }, [ready, supported, lost, onReady])

  if (!supported) return <ViewerFallback model={model}/>
  return <>
    <Canvas className="canvas-host" ref={setCanvas} shadows={!low && robot} dpr={scale} camera={camera}
      gl={renderer} frameloop={lost ? 'never' : 'always'}
      onPointerMissed={(event) => { if (robot && event.type === 'click') select(null) }}>
      <color attach="background" args={[robot ? '#111c2e' : '#080d20']}/>
      {robot && <fog attach="fog" args={['#111c2e', 9, 23]}/>}
      <CameraController model={model} action={action} keyboardTarget={keyboardTarget}/>
      <Suspense fallback={null}>
        {robot ? <><Lighting low={low}/><LabFloor/><Robot playing={playing} section={section} select={select}/></> : <Planet playing={playing} low={low}/>}
        {!lost && <FirstFrames key={model} onReady={() => setDrawnModel(model)}/>}
      </Suspense>
      {!low && robot && !lost && <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={0.32} luminanceThreshold={1.22}/>
        <Vignette offset={0.22} darkness={0.67}/>
      </EffectComposer>}
    </Canvas>
    {lost ? <ViewerFallback model={model} recovering/> : !ready && <div className="loading" role="status">Generating {robot ? 'robot assemblies' : 'planetary surfaces'}…</div>}
  </>
}
