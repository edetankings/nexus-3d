import { useRef } from 'react'
import { Group } from 'three'
import { Ball, Bolt, Cable, Cylinder, Joint, Plate, Strut, makePlate } from './Geometry'
import { RobotHand } from './RobotHand'
import { carbon, ceramic, cyan, gold, gunmetal, silver, titanium } from './RobotMaterials'

const pauldron = makePlate([[-.17,.13],[-.03,.25],[.21,.23],[.36,.10],[.38,-.065],[.28,-.20],[.09,-.17],[-.12,-.08]], .36, .052)
const vambrace = makePlate([[-.20,.27],[-.075,.36],[.17,.30],[.22,.13],[.145,-.20],[.071,-.34],[-.115,-.31],[-.18,-.12]], .15, .047)

export function RobotArm({ side, bind }: { side: number; bind: (arm: Group | null, elbow: Group | null) => void }) {
  const pivot = useRef<Group>(null)
  return <group position={[side*.76,3.50,-.012]}>
    <group scale-x={side}>
      <group rotation-z={.19} ref={pivot}>
        <Ball size={[.265,.246,.25]} material={gunmetal}/>
        <Joint position={[.055,-.005,-.01]} radius={.229} rotation={[0,0,Math.PI/2]}/>
        <Plate geometry={pauldron} position={[.025,.005,.08]} material={ceramic}/>
        <Plate geometry={pauldron} position={[.065,-.092,.16]} size={[.76,.78,.43]} material={titanium}/>
        <Plate position={[.228,.026,.258]} size={[.205,.028,.04]} rotation-z={-.36} material={gold}/>
        <Bolt position={[.286,-.013,.264]} radius={.026} material={gunmetal}/>
        <Cylinder position={[0,-.309,0]} radius={.143} length={.46} profiled material={gunmetal}/>
        <Plate position={[.018,-.328,.107]} size={[.277,.345,.181]} material={titanium}/>
        <Plate position={[.097,-.295,.184]} size={[.071,.156,.024]} material={carbon}/>
        <Strut start={[-.115,-.23,-.091]} end={[-.144,-.61,-.072]} radius={.051} material={gold}/>
        <Cable points={[[.127,-.36,-.115],[.157,-.52,-.18],[.097,-.65,-.1]]}/>
        <group position={[0,-.62,0]} rotation-x={-.23} ref={elbow => bind(pivot.current, elbow)}>
          <Joint radius={.153} rotation={[0,0,Math.PI/2]}/>
          <Cylinder position={[0,-.301,0]} radius={.134} length={.515} profiled material={gunmetal}/>
          <Plate geometry={vambrace} position={[.014,-.304,.109]} size={[.88,.84,.97]} material={ceramic}/>
          <Plate position={[.144,-.261,.137]} size={[.083,.30,.128]} material={titanium} rotation-z={-.16}/>
          <Plate position={[.037,-.238,.223]} size={[.049,.175,.026]} material={carbon}/>
          <Plate position={[.037,-.232,.237]} size={[.016,.107,.014]} material={cyan}/>
          <Strut start={[-.135,-.10,-.087]} end={[-.099,-.51,-.064]} radius={.036} material={silver}/>
          <Cylinder position={[0,-.552,0]} radius={.113} length={.12} profiled material={carbon}/>
          <group position={[0,-.613,.005]} rotation-y={.13}><RobotHand side={1}/></group>
        </group>
      </group>
    </group>
  </group>
}
