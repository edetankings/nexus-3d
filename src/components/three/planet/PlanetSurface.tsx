import { useMemo, useRef } from 'react'
import { AdditiveBlending, BackSide, Color, FrontSide, ShaderMaterial } from 'three'
import { useFrame } from '@react-three/fiber'
import vertexShader from '../../../shaders/planet.vert?raw'
import fragmentShader from '../../../shaders/planet.frag?raw'
import atmosphereShader from '../../../shaders/atmosphere.frag?raw'

export function PlanetSurface({ radius, detail, palette, cloudCover, craterDensity, playing = false }: {
  radius: number; detail: number; palette: readonly [string, string, string]; cloudCover: number; craterDensity: number; playing?: boolean
}) {
  const material = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(() => ({
    lowColor: { value: new Color(palette[0]) }, midColor: { value: new Color(palette[1]) }, highColor: { value: new Color(palette[2]) },
    cloudTime: { value: 0 }, cloudCover: { value: cloudCover }, craterDensity: { value: craterDensity },
  }), [palette, cloudCover, craterDensity])
  useFrame((_, delta) => {
    if (playing && material.current) material.current.uniforms.cloudTime.value += Math.min(delta,.07)*.09
  })
  return <mesh>
    <sphereGeometry args={[radius,detail,Math.round(detail*.67)]}/>
    <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader}/>
  </mesh>
}

export function PlanetAtmosphere({ radius, low }: { radius: number; low: boolean }) {
  const inner = useMemo(() => ({ strength: { value: .46 }, inner: { value: 1 } }), [])
  const outer = useMemo(() => ({ strength: { value: .87 }, inner: { value: 0 } }), [])
  const detail = low ? 40 : 72
  return <>
    <mesh renderOrder={4}><sphereGeometry args={[radius*1.012,detail,detail/2]}/>
      <shaderMaterial vertexShader={vertexShader} fragmentShader={atmosphereShader} uniforms={inner} side={FrontSide} transparent depthWrite={false} blending={AdditiveBlending}/>
    </mesh>
    <mesh renderOrder={3}><sphereGeometry args={[radius*1.052,detail,detail/2]}/>
      <shaderMaterial vertexShader={vertexShader} fragmentShader={atmosphereShader} uniforms={outer} side={BackSide} transparent depthWrite={false} blending={AdditiveBlending}/>
    </mesh>
  </>
}
