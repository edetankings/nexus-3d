import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { AdditiveBlending, Group } from 'three'

export function rng(seed: number) {
  return () => {
    seed = (Math.imul(seed,1664525)+1013904223) | 0
    return (seed >>> 0)/4294967296
  }
}

const starVertex = `
attribute float size;
attribute float lightness;
varying float light;
void main() {
  light = lightness;
  vec4 point = modelViewMatrix * vec4(position,1.);
  gl_Position = projectionMatrix * point;
  gl_PointSize = size;
}`
const starFragment = `
varying float light;
void main() {
  float distanceFromCenter = length(gl_PointCoord-.5)*2.;
  float alpha = (1.-smoothstep(.12,1.,distanceFromCenter))*light;
  gl_FragColor = vec4(mix(vec3(.45,.63,1.),vec3(.86,.95,1.),light),alpha);
}`
const nebulaVertex = `
varying vec3 direction;
void main() {
  direction = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}`
const nebulaFragment = `
varying vec3 direction;
void main() {
  vec3 p = normalize(direction);
  float band = exp(-pow((p.y+p.x*.42-.11)*4.8,2.));
  float detail = .56 + .24*sin(18.*p.x+6.*sin(p.z*7.)) + .13*cos(39.*p.z+12.*p.y) + .07*sin(73.*p.y+44.*p.x);
  vec3 color = mix(vec3(.022,.035,.10),vec3(.064,.085,.19),smoothstep(-.1,.8,p.x));
  gl_FragColor = vec4(color * band * detail, .8);
}`

export function StarField({ playing, low }: { playing: boolean; low: boolean }) {
  const group = useRef<Group>(null)
  const stars = useMemo(() => {
    const random = rng(882)
    const count = low ? 760 : 1900
    const coordinates = new Float32Array(count*3)
    const sizes = new Float32Array(count)
    const brightness = new Float32Array(count)
    for (let i=0;i<count;i++) {
      const azimuth = random()*Math.PI*2
      const height = random()*2-1
      const radius = 36+random()*12
      const radial = Math.sqrt(1-height*height)
      coordinates[i*3] = radius*radial*Math.cos(azimuth)
      coordinates[i*3+1] = radius*height
      coordinates[i*3+2] = radius*radial*Math.sin(azimuth)
      sizes[i] = 1+Math.pow(random(),6)*3.8
      brightness[i] = .18+Math.pow(random(),2)*.81
    }
    return { coordinates, sizes, brightness }
  }, [low])
  useFrame((_, delta) => {
    if (playing && group.current) group.current.rotation.y += Math.min(delta,.07)*.0028
  })
  return <group ref={group}>
    <mesh scale={[-1,1,1]} renderOrder={-10}><sphereGeometry args={[51,32,20]}/>
      <shaderMaterial vertexShader={nebulaVertex} fragmentShader={nebulaFragment} transparent depthWrite={false} blending={AdditiveBlending}/>
    </mesh>
    <points renderOrder={-5}><bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[stars.coordinates,3]}/>
      <bufferAttribute attach="attributes-size" args={[stars.sizes,1]}/>
      <bufferAttribute attach="attributes-lightness" args={[stars.brightness,1]}/>
    </bufferGeometry><shaderMaterial vertexShader={starVertex} fragmentShader={starFragment} transparent depthWrite={false} blending={AdditiveBlending}/></points>
  </group>
}
