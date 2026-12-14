import { OrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useEffect, useRef, type ComponentRef, type RefObject } from 'react'
import { Spherical, Vector3 } from 'three'
import type { CameraAction, Model } from '../../models'

const origin = new Vector3()
const offset = new Vector3()
const target = new Vector3()
const direction = new Vector3()
const spherical = new Spherical()

export function CameraController({ model, action, keyboardTarget }: { model: Model; action: CameraAction; keyboardTarget: RefObject<HTMLDivElement | null> }) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const { camera, get } = useThree()
  const robot = model === 'robot'
  const height = robot ? 2.26 : 0

  useEffect(() => {
    const orbit = controls.current
    if (!orbit) return
    if ('zoom' in action) {
      offset.copy(camera.position).sub(orbit.target)
      offset.setLength(Math.max(orbit.minDistance, Math.min(orbit.maxDistance, offset.length() * (action.zoom > 0 ? 0.83 : 1.2))))
      camera.position.copy(orbit.target).add(offset)
    } else {
      const { width, height: viewportHeight } = get().size
      const aspect = width / Math.max(viewportHeight, 1)
      const distance = robot ? 8.95 : Math.max(9.9, 10.5 / Math.max(aspect, .63))
      orbit.target.set(0, height, 0)
      switch (action.view) {
        case 'front': offset.set(0, 0.10, 1); break
        case 'side': offset.set(1, 0.14, 0); break
        case 'rear': offset.set(0, 0.10, -1); break
        default: offset.set(robot ? 0.57 : 0.12, robot ? 0.19 : 0.30, 1)
      }
      camera.position.copy(orbit.target).add(offset.setLength(distance))
    }
    orbit.update()
  }, [action, camera, get, height, robot])

  useEffect(() => {
    const node = keyboardTarget.current
    if (!node) return
    function keydown(event: globalThis.KeyboardEvent) {
      const orbit = controls.current
      if (!orbit || event.target !== node || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
      event.preventDefault()
      const x = Number(event.key === 'ArrowLeft') - Number(event.key === 'ArrowRight')
      const y = Number(event.key === 'ArrowUp') - Number(event.key === 'ArrowDown')
      if (event.shiftKey) {
        direction.set(-x * 0.16, y * 0.16, 0).applyQuaternion(camera.quaternion)
        orbit.target.add(direction)
        camera.position.add(direction)
      } else {
        spherical.setFromVector3(offset.copy(camera.position).sub(orbit.target))
        spherical.theta += x * 0.13
        spherical.phi += y * 0.12
        spherical.phi = Math.max(orbit.minPolarAngle, Math.min(orbit.maxPolarAngle, spherical.phi))
        camera.position.copy(orbit.target).add(offset.setFromSpherical(spherical))
      }
      orbit.update()
    }
    node.addEventListener('keydown', keydown)
    return () => node.removeEventListener('keydown', keydown)
  }, [camera, keyboardTarget])

  return <OrbitControls ref={controls} makeDefault target={[0, height, 0]} enableDamping dampingFactor={0.11}
    minDistance={robot ? 3.05 : 3.25} maxDistance={robot ? 13 : 17} minPolarAngle={0.25} maxPolarAngle={robot ? 1.65 : 2.75}
    onChange={() => {
      const orbit = controls.current
      if (!orbit) return
      origin.set(0, height, 0)
      target.copy(orbit.target).sub(origin)
      const limit = robot ? 1.8 : Math.min(1.8, camera.position.distanceTo(orbit.target) - 1.85)
      if (target.lengthSq() <= limit * limit) return
      target.setLength(limit).add(origin)
      camera.position.add(direction.copy(target).sub(orbit.target))
      orbit.target.copy(target)
    }}/>
}
