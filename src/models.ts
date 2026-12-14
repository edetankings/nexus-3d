export type Model = 'robot' | 'planet'
export type Section = 'head' | 'chassis' | 'arms' | 'legs'
export type View = 'perspective' | 'front' | 'side' | 'rear'
export type CameraAction = { view: View; id: number } | { zoom: number; id: number }

export const models = {
  robot: {
    name: 'AEGIS-07', type: 'Autonomous research unit', index: '01',
    description: 'A precision-engineered humanoid built for exploration and operation in extreme environments.',
    facts: [['Architecture', 'Articulated humanoid'], ['Primary material', 'Titanium alloy'], ['Energy system', 'Cyan induction core'], ['Designation', 'NX-RBT-007']],
  },
  planet: {
    name: 'VESPER-IX', type: 'Ringed exoplanet', index: '02',
    description: 'A mineral-rich world wrapped in an electric-blue atmosphere and layered belts of orbital debris.',
    facts: [['Surface', 'Basalt basins · mineral ridges'], ['Atmosphere', 'Blue ion haze · cloud bands'], ['Orbital system', 'Inclined debris belts'], ['Satellites', 'Ione and Calyx']],
  },
}

export const sections: Record<Section, { name: string; description: string }> = {
  head: { name: 'Sensor array', description: 'Dual optical sensors sit behind a smoked faceplate on a gimballed neck assembly.' },
  chassis: { name: 'Chassis', description: 'Layered ceramic and titanium plates shield the cyan induction core and segmented abdomen.' },
  arms: { name: 'Manipulators', description: 'Hydraulic actuators drive articulated elbows, rotating wrists and five-digit grippers.' },
  legs: { name: 'Locomotion', description: 'Reinforced knee bearings transfer load into armored shins and segmented traction soles.' },
}
