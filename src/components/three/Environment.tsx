import { Environment, Lightformer } from '@react-three/drei'

export function Lighting({ low }: { low: boolean }) {
  return <>
    <ambientLight intensity={0.43}/>
    <hemisphereLight args={['#bbd8f7', '#42414c', 1.0]}/>
    <directionalLight position={[-4, 7, 5]} color="#deedff" intensity={1.85} castShadow={!low} shadow-mapSize={[1024, 1024]} shadow-normalBias={0.035}
      shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={5} shadow-camera-bottom={-4}/>
    <directionalLight position={[4, 4, -5]} color="#56baff" intensity={3.4}/>
    <pointLight position={[3, 3, 4]} color="#ffd9a5" intensity={18} distance={13}/>
    <Environment frames={1} resolution={low ? 64 : 128}>
      <Lightformer intensity={2.6} color="#e6f3ff" position={[-3, 4, 4]} rotation={[0, -0.4, 0]} scale={[4, 6, 1]}/>
      <Lightformer intensity={1.8} color="#80c9f5" position={[4, 4, -2]} rotation={[0, 2, 0]} scale={[3, 7, 1]}/>
      <Lightformer intensity={1.2} color="#f1d9aa" position={[3, 1, 3]} rotation={[0, 0.7, 0]} scale={[1.5, 6, 1]}/>
    </Environment>
  </>
}

export function LabFloor() {
  return <group>
    <mesh rotation-x={-Math.PI / 2} position-y={-0.17} receiveShadow>
      <planeGeometry args={[150, 150]}/><meshStandardMaterial color="#0b1420" roughness={0.93}/>
    </mesh>
    <gridHelper args={[44, 88, '#294455', '#233345']} position-y={-0.155}/>
    <mesh position-y={-0.083} receiveShadow>
      <cylinderGeometry args={[1.88, 2.02, 0.15, 96]}/><meshStandardMaterial color="#1c2b39" roughness={0.52} metalness={0.67}/>
    </mesh>
    <mesh position-y={-0.002} receiveShadow>
      <cylinderGeometry args={[1.67, 1.75, 0.026, 96]}/><meshStandardMaterial color="#202d3a" roughness={0.68} metalness={0.55}/>
    </mesh>
    {[1.71, 1.87, 2.17].map((radius, index) => <mesh key={radius} rotation-x={-Math.PI / 2} position-y={index === 2 ? -0.149 : 0}>
      <ringGeometry args={[radius, radius + (index === 1 ? 0.014 : 0.026), 112]}/>
      <meshBasicMaterial color={index === 1 ? '#65d6ef' : '#386481'}/>
    </mesh>)}
    {Array.from({ length: 12 }, (_, index) => <group key={index} rotation-y={index * Math.PI / 6}>
      <mesh position={[0, 0.008, 1.61]}><boxGeometry args={[0.022, 0.01, 0.15]}/><meshBasicMaterial color={index % 3 ? '#527083' : '#75e1f4'}/></mesh>
      <mesh position={[0, -0.147, 2.35]}><boxGeometry args={[0.025, 0.003, 0.22]}/><meshBasicMaterial color="#486880"/></mesh>
    </group>)}
  </group>
}
