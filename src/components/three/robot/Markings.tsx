import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace, type EulerTuple, type Vector3Tuple } from 'three'

export function Marking({ position, rotation, stencil = 'serial' }: { position: Vector3Tuple; rotation?: EulerTuple; stencil?: 'serial' | 'hazard' }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 64
    const context = canvas.getContext('2d')!
    context.textBaseline = 'middle'
    if (stencil === 'serial') {
      context.fillStyle = '#152b3c'
      context.font = 'bold 44px monospace'
      context.fillText('AEGIS 07', 0, 33)
    } else {
      context.fillStyle = '#c79852'
      for (let x = 2; x < 234; x += 36) {
        context.beginPath()
        context.moveTo(x,56)
        context.lineTo(x+24,8)
        context.lineTo(x+40,8)
        context.lineTo(x+16,56)
        context.fill()
      }
    }
    const map = new CanvasTexture(canvas)
    map.colorSpace = SRGBColorSpace
    return map
  }, [stencil])
  useEffect(() => () => texture.dispose(), [texture])
  return <mesh position={position} rotation={rotation}>
    <planeGeometry args={stencil === 'serial' ? [.20,.05] : [.15,.0375]}/>
    <meshBasicMaterial map={texture} transparent depthWrite={false} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2}/>
  </mesh>
}
