import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Group } from 'three'
import { PlanetSurface } from './PlanetSurface'

const ione = ['#253849','#7893a9','#bccbd0'] as const
const calyx = ['#442721','#98705e','#e1b18c'] as const

export function PlanetMoon({ outer = false, low, playing }: { outer?: boolean; low: boolean; playing: boolean }) {
  const pivot = useRef<Group>(null)
  const moon = useRef<Group>(null)
  useFrame((_, delta) => {
    if (!playing || !pivot.current || !moon.current) return
    const dt = Math.min(delta,.07)
    pivot.current.rotation.y += dt*(outer ? .089 : .139)
    moon.current.rotation.y -= dt*(outer ? .15 : .22)
  })
  return <group rotation={outer ? [.28,.13,.25] : [-.43,-.29,-.47]}>
    <group ref={pivot} rotation-y={outer ? 2.73 : -.63}>
      <group ref={moon} position={[outer ? 3.65 : 2.96,0,0]}>
        <PlanetSurface radius={outer ? .24 : .35} detail={low ? 30 : 46} palette={outer ? calyx : ione} cloudCover={0} craterDensity={outer ? 17 : 12}/>
      </group>
    </group>
  </group>
}
