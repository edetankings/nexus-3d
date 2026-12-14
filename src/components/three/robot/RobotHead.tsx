import { Bolt, Cable, Cylinder, Joint, Plate, Strut, makePlate } from './Geometry'
import { carbon, ceramic, cyan, glass, gold, gunmetal, silver, titanium } from './RobotMaterials'

const helmet = makePlate([[-.24,.29],[.17,.30],[.30,.18],[.30,-.05],[.22,-.23],[.10,-.29],[-.15,-.27],[-.29,-.12],[-.31,.12]], .36, .068)
const face = makePlate([[-.27,.08],[-.18,.18],[.18,.18],[.27,.08],[.24,-.10],[.13,-.21],[-.13,-.21],[-.24,-.1]], .06, .025)
const brow = makePlate([[0,.03],[.17,.07],[.27,.045],[.24,0],[.09,-.01],[0,-.018]], .077, .012)
const cheek = makePlate([[.25,.012],[.29,-.065],[.21,-.235],[.11,-.263],[.05,-.22],[.15,-.173]], .10, .015)

export function RobotNeck() {
  return <group position={[0,3.86,0]}>
    <Cylinder radius={.19} length={.27} profiled material={gunmetal}/>
    {[-.08,0,.08].map(y => <Cylinder key={y} position={[0,y,0]} radius={.191} length={.026} material={y === 0 ? gold : silver}/>)}
    {[-1,1].map(side => <Strut key={side} start={[side*.28,-.145,.10]} end={[side*.17,.12,.13]} radius={.029}/>)}
    <Cable points={[[-.10,-.14,-.16],[-.16,0,-.22],[-.12,.14,-.10]]}/>
  </group>
}

export function RobotHead() {
  return <>
    <Plate geometry={helmet} material={ceramic}/>
    <Plate geometry={face} position={[0,-.018,.225]} material={glass}/>
    <Plate position={[0,-.239,.182]} size={[.21,.075,.12]} material={gunmetal}/>
    <Plate position={[0,.21,.24]} size={[.046,.035,.05]} material={cyan}/>
    {[-1,1].map(side => <group key={side} scale-x={side}>
      <Plate geometry={brow} position={[0,.092,.249]} material={titanium}/>
      <Plate geometry={cheek} position={[0,-.008,.208]} material={ceramic}/>
      <Plate position={[.131,.035,.266]} size={[.159,.045,.057]} material={carbon} rotation-z={.095}/>
      <Plate position={[.13,.038,.292]} size={[.129,.016,.023]} material={cyan} rotation-z={.095}/>
      <Joint position={[.305,-.008,-.016]} rotation={[0,0,-Math.PI/2]} radius={.123}/>
      <Plate position={[.261,.18,-.07]} size={[.081,.13,.26]} rotation-z={.28} material={silver}/>
      {[0,1,2].map(index => <Plate key={index} position={[.21-index*.018,-.118-index*.025,.273]} size={[.062,.01,.024]} material={gunmetal} rotation-z={.72}/>)}
    </group>)}
    <Bolt position={[0,-.184,.265]} radius={.025} material={silver}/>
  </>
}
