import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Group } from 'three'
import { PlanetMoon } from './PlanetMoon'
import { PlanetRings } from './PlanetRings'
import { PlanetAtmosphere, PlanetSurface } from './PlanetSurface'
import { StarField } from './StarField'

const palette = ['#152b4d','#526c89','#b1afb9'] as const

export default function Planet({ playing, low }: { playing: boolean; low: boolean }) {
  const spin = useRef<Group>(null)
  useFrame((_, delta) => {
    if (playing && spin.current) spin.current.rotation.y += Math.min(delta,.07)*.084
  })
  return <>
    <StarField playing={playing} low={low}/>
    <directionalLight position={[-5,4,6]} color="#d6e7ff" intensity={2.35}/>
    <ambientLight intensity={.35}/>
    <group rotation-z={-.19}>
      <group ref={spin} rotation-y={.7}><PlanetSurface radius={1.62} detail={low ? 50 : 92} palette={palette} cloudCover={.82} craterDensity={14} playing={playing}/></group>
      <PlanetAtmosphere radius={1.62} low={low}/>
    </group>
    <PlanetRings playing={playing} low={low}/>
    <PlanetMoon playing={playing} low={low}/>
    <PlanetMoon outer playing={playing} low={low}/>
  </>
}
