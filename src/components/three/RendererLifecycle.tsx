import { useFrame } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'

function pixelRatio(width: number, height: number, low: boolean) {
  const maxPixels = low ? 900_000 : 1_800_000
  const ratio = Math.sqrt(maxPixels / Math.max(width * height, 1))
  return Math.max(.05, Math.floor(Math.min(low ? 1 : 1.5, window.devicePixelRatio || 1, ratio) * 20) / 20)
}

export function useRenderScale(viewer: RefObject<HTMLDivElement | null>, low: boolean) {
  // The renderer and postprocessing share this buffer size, including in the expanded viewport.
  const [scale, setScale] = useState(() => {
    const rect = viewer.current?.getBoundingClientRect()
    return pixelRatio(rect?.width ?? 1, rect?.height ?? 1, low)
  })

  useLayoutEffect(() => {
    const node = viewer.current
    if (!node) return
    const update = () => setScale(pixelRatio(node.clientWidth, node.clientHeight, low))
    const observer = new ResizeObserver(update)
    observer.observe(node)
    window.addEventListener('resize', update)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [viewer, low])
  return scale
}

export function useContextRecovery(element: HTMLCanvasElement | null, onQualityChange: (low: boolean) => void) {
  const [lostContext, setLostContext] = useState(false)
  useEffect(() => {
    if (!element) return
    const lost = (event: Event) => {
      event.preventDefault()
      setLostContext(true)
    }
    const restored = () => {
      onQualityChange(true)
      setLostContext(false)
    }
    element.addEventListener('webglcontextlost', lost)
    element.addEventListener('webglcontextrestored', restored)
    return () => {
      element.removeEventListener('webglcontextlost', lost)
      element.removeEventListener('webglcontextrestored', restored)
    }
  }, [element, onQualityChange])
  return lostContext
}

export function FirstFrames({ onReady }: { onReady: () => void }) {
  const frames = useRef(0)
  useFrame(() => {
    if (frames.current < 2 && ++frames.current === 2) onReady()
  })
  return null
}
