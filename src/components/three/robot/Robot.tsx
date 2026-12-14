import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import { Color, Group, Mesh, MeshStandardMaterial } from 'three'
import type { Section } from '../../../models'
import { RobotArm } from './RobotArm'
import { RobotHead, RobotNeck } from './RobotHead'
import { RobotLeg } from './RobotLeg'
import { cyan } from './RobotMaterials'
import { RobotTorso, RobotWaist } from './RobotTorso'

const highlight = new Color('#43d9f6')

function ComponentGroup({ active, onSelect, children }: { active: boolean; onSelect: () => void; children: ReactNode }) {
  const group = useRef<Group>(null)
  useLayoutEffect(() => {
    if (!active) return
    const materials = new Map<MeshStandardMaterial, MeshStandardMaterial>()
    const meshes: [Mesh, MeshStandardMaterial][] = []
    group.current?.traverse(object => {
      if (!(object instanceof Mesh) || !(object.material instanceof MeshStandardMaterial)) return
      const original = object.material
      let tinted = materials.get(original)
      if (!tinted) {
        tinted = original.clone()
        tinted.color.lerp(highlight, .30)
        if (original !== cyan) {
          tinted.emissive.copy(highlight)
          tinted.emissiveIntensity = .18
        }
        materials.set(original, tinted)
      }
      meshes.push([object, original])
      object.material = tinted
    })
    return () => {
      meshes.forEach(([mesh, original]) => { mesh.material = original })
      materials.forEach(material => material.dispose())
    }
  }, [active])

  function inspect(event: ThreeEvent<MouseEvent>) {
    if (event.delta > 5) return
    event.stopPropagation()
    onSelect()
  }
  return <group ref={group} onClick={inspect} onPointerOver={event => { event.stopPropagation(); (event.nativeEvent.target as HTMLElement).style.cursor = 'pointer' }}
    onPointerOut={event => { (event.nativeEvent.target as HTMLElement).style.cursor = '' }}>{children}</group>
}

export default function Robot({ playing, section, select }: { playing: boolean; section: Section | null; select: (section: Section | null) => void }) {
  const upper = useRef<Group>(null)
  const head = useRef<Group>(null)
  const time = useRef(0)
  const joints = useMemo(() => new Map<number, [Group | null, Group | null]>(), [])
  const bindLeft = useMemo(() => (arm: Group | null, elbow: Group | null) => joints.set(-1, [arm, elbow]), [joints])
  const bindRight = useMemo(() => (arm: Group | null, elbow: Group | null) => joints.set(1, [arm, elbow]), [joints])

  useEffect(() => () => { cyan.emissiveIntensity = 2.5 }, [])
  useFrame((_, delta) => {
    if (!playing) return
    time.current += Math.min(delta, .05)
    const t = time.current
    if (upper.current) {
      upper.current.position.y = Math.sin(t*1.34)*.022
      upper.current.rotation.y = Math.sin(t*.57)*.027
    }
    if (head.current) {
      head.current.rotation.y = Math.sin(t*.74)*.19
      head.current.rotation.x = Math.sin(t*.58)*.04
    }
    for (const [side, [arm, elbow]] of joints) {
      if (arm) {
        arm.rotation.x = Math.sin(t*.74+side)*.063
        arm.rotation.z = .19+Math.sin(t*1.05+side)*.025
      }
      if (elbow) elbow.rotation.x = -.23+Math.sin(t*.85+side)*.065
    }
    cyan.emissiveIntensity = 2.35+Math.sin(t*2.1)*.24
  })

  const toggle = (part: Section) => select(section === part ? null : part)
  return <group>
    <ComponentGroup active={section === 'legs'} onSelect={() => toggle('legs')}><RobotLeg side={-1}/><RobotLeg side={1}/></ComponentGroup>
    <ComponentGroup active={section === 'chassis'} onSelect={() => toggle('chassis')}><RobotWaist/></ComponentGroup>
    <group ref={upper}>
      <ComponentGroup active={section === 'chassis'} onSelect={() => toggle('chassis')}><RobotTorso/></ComponentGroup>
      <ComponentGroup active={section === 'head'} onSelect={() => toggle('head')}>
        <RobotNeck/><group ref={head} position={[0,4.19,.018]}><RobotHead/></group>
      </ComponentGroup>
      <ComponentGroup active={section === 'arms'} onSelect={() => toggle('arms')}>
        <RobotArm side={-1} bind={bindLeft}/><RobotArm side={1} bind={bindRight}/>
      </ComponentGroup>
    </group>
  </group>
}
