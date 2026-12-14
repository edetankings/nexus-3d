import { useEffect, useMemo, useRef } from 'react'
import { BufferAttribute, BufferGeometry, Color, DoubleSide, Group, type EulerTuple } from 'three'
import { useFrame } from '@react-three/fiber'
import { rng } from './StarField'

interface Belt { inner: number; outer: number; tilt: EulerTuple; color: string; speed: number; opacity: number }

const belts: Belt[] = [
  { inner: 1.82, outer: 2.56, tilt: [.18,.21,-.14], color: '#a5a6c3', speed: .074, opacity: .66 },
  { inner: 2.58, outer: 2.79, tilt: [.29,.22,-.07], color: '#826d67', speed: -.042, opacity: .41 },
  { inner: 2.91, outer: 3.14, tilt: [.38,.20,-.12], color: '#6285aa', speed: .045, opacity: .39 },
]

function BandedGeometry({ belt, low }: { belt: Belt; low: boolean }) {
  const geometry = useMemo(() => {
    const random = rng(727)
    const positions: number[] = []
    const colors: number[] = []
    const radialSteps = low ? 21 : 42
    const angularSteps = low ? 64 : 128
    const base = new Color(belt.color)
    function vertex(radius: number, angle: number, strength: number, alpha: number) {
      positions.push(radius*Math.cos(angle), 0, radius*Math.sin(angle))
      const light = .74 + .26*Math.cos(angle+1.4)
      colors.push(base.r*strength*light, base.g*strength*light, base.b*strength*light, alpha)
    }
    for (let step=0;step<radialSteps;step++) {
      const t = step/radialSteps
      if ((t > .32 && t < .40) || (t > .78 && t < .83)) continue
      const start = belt.inner+(belt.outer-belt.inner)*t
      const end = start+(belt.outer-belt.inner)/radialSteps
      const intensity = .46+random()*.71
      const alpha = (.25+random()*.75)*belt.opacity
      for (let segment=0;segment<angularSteps;segment++) {
        const a = segment/angularSteps*Math.PI*2
        const b = (segment+1)/angularSteps*Math.PI*2
        vertex(start,a,intensity,alpha); vertex(start,b,intensity,alpha); vertex(end,a,intensity,alpha)
        vertex(end,a,intensity,alpha); vertex(start,b,intensity,alpha); vertex(end,b,intensity,alpha)
      }
    }
    const result = new BufferGeometry()
    result.setAttribute('position', new BufferAttribute(new Float32Array(positions),3))
    result.setAttribute('color', new BufferAttribute(new Float32Array(colors),4))
    return result
  }, [belt, low])
  useEffect(() => () => geometry.dispose(), [geometry])
  return <mesh geometry={geometry}><meshBasicMaterial vertexColors transparent side={DoubleSide} depthWrite={false} forceSinglePass/></mesh>
}

function OrbitParticles({ belt, low }: { belt: Belt; low: boolean }) {
  const points = useMemo(() => {
    const random = rng(4539)
    const data = new Float32Array((low ? 230 : 850)*3)
    for (let i=0;i<data.length;i+=3) {
      const angle = random()*Math.PI*2
      const radius = belt.inner+(belt.outer-belt.inner)*random()
      data[i] = radius*Math.cos(angle)
      data[i+1] = (random()-.5)*.042
      data[i+2] = radius*Math.sin(angle)
    }
    return data
  }, [belt, low])
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[points,3]}/></bufferGeometry>
    <pointsMaterial color={belt.color} size={.015} opacity={.78} transparent depthWrite={false}/>
  </points>
}

function BeltLayer({ belt, playing, low }: { belt: Belt; playing: boolean; low: boolean }) {
  const rotation = useRef<Group>(null)
  useFrame((_, delta) => {
    if (rotation.current && playing) rotation.current.rotation.y += Math.min(delta,.07)*belt.speed
  })
  return <group rotation={belt.tilt}><group ref={rotation}>
    <BandedGeometry belt={belt} low={low}/>
    <OrbitParticles belt={belt} low={low}/>
    <mesh rotation-x={Math.PI/2}><torusGeometry args={[belt.outer+.012,.004,4,low ? 100 : 180]}/>
      <meshBasicMaterial color="#5590b2" transparent opacity={.52}/>
    </mesh>
    {Array.from({ length: 7 }, (_, index) => <mesh key={index} rotation={[Math.PI/2,0,index*.897+.13]}>
      <torusGeometry args={[belt.outer-.038,.013,5,12,.15+(index%3)*.07]}/>
      <meshStandardMaterial color="#a4acb5" metalness={.75} roughness={.49} emissive="#35495e" emissiveIntensity={.22}/>
    </mesh>)}
  </group></group>
}

export function PlanetRings({ playing, low }: { playing: boolean; low: boolean }) {
  return <>{belts.map(belt => <BeltLayer key={belt.inner} belt={belt} playing={playing} low={low}/>)}</>
}
