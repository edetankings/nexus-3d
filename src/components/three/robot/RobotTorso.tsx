import { Marking } from './Markings'
import { Bolt, Cable, Cylinder, Plate, makePlate } from './Geometry'
import { amber, carbon, ceramic, cyan, glass, gold, gunmetal, silver, titanium } from './RobotMaterials'

const frame = makePlate([[-.68,.24],[-.54,.39],[.54,.39],[.68,.24],[.57,-.18],[.34,-.43],[-.34,-.43],[-.57,-.18]], .39, .095)
const breast = makePlate([[.02,.23],[.17,.37],[.45,.32],[.63,.17],[.56,-.10],[.37,-.24],[.18,-.16],[.19,.013],[.07,.14]], .13, .051)
const rib = makePlate([[.31,-.05],[.49,-.04],[.53,-.17],[.36,-.33],[.25,-.25]], .13, .028)
const pelvis = makePlate([[-.45,.17],[.45,.17],[.48,.04],[.30,-.18],[.13,-.23],[-.13,-.23],[-.30,-.18],[-.48,.04]], .43, .065)

export function RobotTorso() {
  return <group position-y={3.34}>
    <Plate geometry={frame} material={gunmetal}/>
    <Plate geometry={frame} position={[0,0,-.20]} size={[.85,.84,.58]} material={titanium}/>
    <Plate position={[0,.23,-.37]} size={[.37,.30,.14]} material={carbon}/>
    <Plate position={[0,.295,.17]} size={[.55,.12,.25]} material={ceramic}/>
    {[-1,1].map(side => <group key={side} scale-x={side}>
      <Plate geometry={breast} position={[0,0,.25]} material={ceramic} rotation-y={.12}/>
      <Plate geometry={rib} position={[0,-.075,.205]} material={titanium}/>
      <Plate position={[.375,.145,.34]} size={[.24,.028,.026]} material={gold} rotation-z={-.18}/>
      <Plate position={[.43,.08,.332]} size={[.17,.012,.023]} material={carbon} rotation-z={-.18}/>
      <Bolt position={[.52,.196,.30]}/>
      <Bolt position={[.43,-.19,.30]} material={silver}/>
      {[0,1,2].map(index => <Plate key={index} position={[.43-index*.041,-.135-index*.025,.304]} size={[.026,.087,.026]} material={carbon} rotation-z={-.73}/>)}
      <Cable points={[[.24,-.06,-.35],[.47,-.05,-.39],[.42,-.34,-.27],[.26,-.47,-.17]]} material={gold}/>
      <Plate position={[.36,.19,-.33]} size={[.20,.15,.09]} material={amber}/>
    </group>)}
    <Marking position={[.399,.197,.365]} rotation={[0,.12,-.16]}/>
    <Marking position={[-.395,.149,.372]} rotation={[0,-.12,.18]} stencil="hazard"/>
    <group position={[0,.018,.277]} rotation-x={Math.PI/2}>
      <Cylinder radius={.225} length={.115} profiled material={carbon}/>
      <Cylinder position={[0,.062,0]} radius={.183} length={.05} profiled material={silver}/>
      <Cylinder position={[0,.092,0]} radius={.15} length={.024} material={cyan}/>
      <Cylinder position={[0,.109,0]} radius={.115} length={.022} material={glass}/>
      <Cylinder position={[0,.124,0]} radius={.073} length={.014} material={cyan}/>
      <pointLight position={[0,.22,0]} color="#52dfff" intensity={.38} distance={.68}/>
    </group>
    {[-1,1].map(side => <Bolt key={side} position={[side*.20,.019,.348]} radius={.019}/>)}
  </group>
}

export function RobotWaist() {
  return <>
    <Cylinder position={[0,2.70,0]} radius={.245} length={.61} profiled material={gunmetal}/>
    {[0,1,2].map(index => <group key={index} position-y={2.84-index*.126}>
      <Plate position={[0,0,.133]} size={[.63-index*.055,.105,.34]} material={index === 1 ? titanium : gunmetal}/>
      <Plate position={[0,.023,.28-index*.012]} size={[.27-index*.04,.018,.025]} material={index === 1 ? gold : carbon}/>
    </group>)}
    {[-1,1].map(side => <Cable key={side} points={[[side*.37,3,.03],[side*.34,2.76,.08],[side*.24,2.56,.13]]} radius={.036}/>)}
    <Plate geometry={pelvis} position={[0,2.44,0]} material={gunmetal}/>
    <Plate geometry={pelvis} position={[0,2.44,.20]} size={[.82,.80,.38]} material={titanium}/>
    <Plate position={[0,2.39,.299]} size={[.24,.21,.065]} material={ceramic}/>
    <Plate position={[0,2.42,.334]} size={[.15,.026,.026]} material={gold}/>
  </>
}
