import { CatmullRomCurve3, CylinderGeometry, ExtrudeGeometry, LatheGeometry, Material, Shape, SphereGeometry, Vector2, Vector3, type EulerTuple, type Vector3Tuple } from 'three'
import { useMemo, type ReactNode } from 'react'
import { carbon, cyan, gold, gunmetal, silver, titanium } from './RobotMaterials'

type ShapePoints = readonly (readonly [number, number])[]
export function makePlate(points: ShapePoints, depth: number, bevel: number) {
  const shape = new Shape()
  points.forEach(([x, y], index) => index ? shape.lineTo(x, y) : shape.moveTo(x, y))
  shape.closePath()
  return new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, steps: 1, curveSegments: 8 }).translate(0, 0, -depth / 2)
}

const armour = makePlate([[-.38,.5],[.31,.5],[.48,.29],[.42,-.33],[.22,-.5],[-.35,-.46],[-.5,-.26],[-.49,.26]], .74, .055)
const boltGeometry = new CylinderGeometry(1, 1, 0.55, 6).rotateX(Math.PI / 2)
const sphere = new SphereGeometry(1, 22, 14)
const bearing = new LatheGeometry([[0,-.5],[.77,-.5],[.89,-.44],[.94,-.34],[.94,-.18],[1,-.15],[1,.16],[.94,.19],[.94,.36],[.85,.46],[.74,.5],[0,.5]].map(([x,y]) => new Vector2(x,y)), 30)
const shaft = new CylinderGeometry(1, 1, 1, 22)

interface PieceProps { position?: Vector3Tuple; rotation?: EulerTuple; material?: Material }

export function Plate({ position, rotation, size, material = titanium, geometry = armour }: PieceProps & { size?: Vector3Tuple; geometry?: ExtrudeGeometry }) {
  return <mesh geometry={geometry} material={material} position={position} rotation={rotation} scale={size} castShadow receiveShadow/>
}

export function Ball({ position, rotation, size, material = gunmetal }: PieceProps & { size: Vector3Tuple }) {
  return <mesh geometry={sphere} material={material} position={position} rotation={rotation} scale={size} castShadow receiveShadow/>
}

export function Cylinder({ position, rotation, radius, length, profiled = false, material = silver }: PieceProps & { radius: number; length: number; profiled?: boolean }) {
  return <mesh geometry={profiled ? bearing : shaft} material={material} position={position} rotation={rotation} scale={[radius,length,radius]} castShadow receiveShadow/>
}

export function Bolt({ position, radius = .027, material = gold }: PieceProps & { radius?: number }) {
  return <mesh geometry={boltGeometry} material={material} position={position} scale={radius}/>
}

export function Joint({ position, radius, rotation, children }: PieceProps & { radius: number; children?: ReactNode }) {
  return <group position={position} rotation={rotation}>
    <Cylinder radius={radius} length={radius * 1.45} profiled material={gunmetal}/>
    {[-1,1].map(side => <group key={side} position-y={side * radius * .64}>
      <Cylinder radius={radius * .82} length={radius * .18} material={gold}/>
      <Cylinder position={[0,side * radius * .11,0]} radius={radius * .64} length={radius * .15} material={carbon}/>
      <Cylinder position={[0,side * radius * .19,0]} radius={radius * .38} length={radius * .09} material={silver}/>
      <Cylinder position={[0,side * radius * .25,0]} radius={radius * .13} length={radius * .045} material={cyan}/>
    </group>)}
    {children}
  </group>
}

export function Strut({ start, end, radius = .048, material = silver }: { start: Vector3Tuple; end: Vector3Tuple; radius?: number; material?: Material }) {
  const transform = useMemo(() => {
    const a = new Vector3(...start)
    const b = new Vector3(...end)
    const delta = b.clone().sub(a)
    const length = delta.length()
    return { center: a.lerp(b,.5), rotation: new Vector3(0,1,0), direction: delta.normalize(), length }
  }, [start, end])
  return <mesh geometry={shaft} material={material} position={transform.center} scale={[radius,transform.length,radius]}
    onUpdate={mesh => mesh.quaternion.setFromUnitVectors(transform.rotation, transform.direction)}/>
}

export function Cable({ points, radius = .022, material = carbon }: { points: Vector3Tuple[]; radius?: number; material?: Material }) {
  const curve = useMemo(() => new CatmullRomCurve3(points.map(point => new Vector3(...point))), [points])
  return <mesh material={material}><tubeGeometry args={[curve,16,radius,7,false]}/></mesh>
}

