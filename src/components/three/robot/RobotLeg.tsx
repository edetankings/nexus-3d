import { Ball, Bolt, Cable, Cylinder, Joint, Plate, Strut, makePlate } from './Geometry'
import { carbon, ceramic, cyan, gold, gunmetal, silver, titanium } from './RobotMaterials'

const thigh = makePlate([[-.22,.36],[-.06,.46],[.21,.33],[.26,.08],[.18,-.30],[.045,-.40],[-.15,-.30],[-.20,-.06]], .16, .045)
const shin = makePlate([[-.17,.38],[.09,.38],[.20,.20],[.17,-.24],[.11,-.43],[-.11,-.46],[-.22,-.12],[-.22,.18]], .16, .042)
const foot = makePlate([[-.19,-.10],[.19,-.10],[.22,.08],[.17,.28],[.088,.37],[-.13,.36],[-.22,.16]], .16, .036)

export function RobotLeg({ side }: { side: number }) {
  return <group position={[side*.33,0,0]} scale-x={side}>
    <Ball position={[0,2.33,0]} size={[.244,.245,.24]}/>
    <Joint position={[.06,2.26,0]} radius={.187} rotation={[0,0,Math.PI/2]}/>
    <Strut start={[.025,2.21,0]} end={[.075,1.37,-.047]} radius={.17} material={gunmetal}/>
    <Plate geometry={thigh} position={[.058,1.79,.116]} rotation-z={.039} material={titanium}/>
    <Plate geometry={thigh} position={[.092,1.84,.223]} size={[.65,.76,.30]} material={ceramic}/>
    <Plate position={[.13,1.90,.26]} size={[.153,.054,.024]} material={gold} rotation-z={-.19}/>
    <Plate position={[.132,1.77,.263]} size={[.094,.15,.027]} material={carbon} rotation-z={-.08}/>
    <Bolt position={[-.047,1.95,.234]} radius={.029}/>
    <Strut start={[-.138,2.08,-.05]} end={[-.101,1.38,-.09]} radius={.057} material={silver}/>
    <Cable points={[[.18,2.2,-.1],[.26,1.91,-.16],[.18,1.53,-.19],[.14,1.35,-.05]]}/>
    <group position={[.076,1.30,-.005]}>
      <Joint radius={.196} rotation={[0,0,Math.PI/2]}/>
      <Plate position={[0,.007,.163]} size={[.347,.31,.17]} material={ceramic}/>
      <Plate position={[0,.036,.241]} size={[.219,.046,.034]} material={gunmetal}/>
      <Plate position={[0,.038,.259]} size={[.129,.019,.017]} material={cyan}/>
    </group>
    <Strut start={[.076,1.15,0]} end={[.14,.27,-.026]} radius={.137} material={gunmetal}/>
    <Strut start={[-.062,1.12,-.12]} end={[-.01,.32,-.102]} radius={.048} material={silver}/>
    <Cylinder position={[.218,.728,-.102]} radius={.071} length={.54} profiled material={gold}/>
    <Plate geometry={shin} position={[.12,.733,.108]} rotation-z={.08} material={ceramic}/>
    <Plate geometry={shin} position={[.17,.70,.205]} size={[.42,.87,.32]} material={titanium} rotation-z={.11}/>
    <Plate position={[.12,.735,.248]} size={[.032,.34,.031]} material={carbon} rotation-z={.06}/>
    <Plate position={[.12,.789,.264]} size={[.012,.136,.02]} material={cyan} rotation-z={.06}/>
    {[0,1,2].map(index => <Plate key={index} position={[.175,.56-index*.055,.253]} size={[.08,.016,.022]} material={gunmetal}/>)}
    <Joint position={[.14,.258,-.012]} radius={.112} rotation={[0,0,Math.PI/2]}/>
    <group position={[.14,.12,.065]} rotation-y={.13}>
      <Plate geometry={foot} position-y={-.026} rotation-x={-Math.PI/2} size={[1,-1,1]} material={titanium}/>
      <Plate geometry={foot} position-y={-.079} rotation-x={-Math.PI/2} size={[1.025,-1.025,.29]} material={carbon}/>
      <Plate position={[0,.045,.10]} rotation-x={-.25} size={[.34,.133,.39]} material={ceramic}/>
      <Plate position={[0,.019,.295]} size={[.27,.057,.143]} material={gunmetal}/>
      {[-.092,0,.092].map(x => <Plate key={x} position={[x,.053,.296]} size={[.065,.035,.154]} material={silver}/>)}
      <Plate position={[0,.054,.225]} size={[.167,.027,.027]} material={gold}/>
    </group>
  </group>
}
