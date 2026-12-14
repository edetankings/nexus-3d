import { Ball, Cylinder, Plate } from './Geometry'
import { carbon, ceramic, gold, gunmetal, titanium } from './RobotMaterials'

function Finger({ x, length, angle = 0 }: { x: number; length: number; angle?: number }) {
  return <group position={[x,-.10,.012]} rotation={[.19,0,angle]}>
    {[0,1,2].map(index => {
      const y = -length * index / 3
      return <group key={index} position={[0,y,index*.011]} rotation-x={index*.14}>
        <Ball size={[.025,.022,.024]} material={gold}/>
        <Plate position={[0,-length/6,0]} size={[.051,length*.34,.061]} material={index === 0 ? titanium : gunmetal}/>
      </group>
    })}
  </group>
}

export function RobotHand({ side }: { side: number }) {
  return <group scale-x={side}>
    <Cylinder radius={.095} length={.11} profiled material={gold}/>
    <Plate position={[0,-.083,0]} size={[.239,.17,.168]} material={carbon}/>
    <Plate position={[0,-.087,.061]} size={[.211,.154,.091]} material={ceramic}/>
    <Plate position={[.005,-.089,.105]} size={[.12,.028,.021]} material={gunmetal}/>
    {[-.082,-.025,.033,.088].map((x,index) => <Finger key={x} x={x} length={[.112,.153,.143,.122][index]} angle={(index-1.5)*.065}/>)}
    <group position={[-.095,-.034,0]} rotation-z={-.65}><Finger x={0} length={.111}/></group>
  </group>
}
