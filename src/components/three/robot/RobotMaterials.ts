import { MeshPhysicalMaterial, MeshStandardMaterial } from 'three'

export const titanium = new MeshStandardMaterial({ color: '#adbccc', metalness: 0.71, roughness: 0.33 })
export const ceramic = new MeshPhysicalMaterial({ color: '#c2cbd2', metalness: 0.34, roughness: 0.43, clearcoat: 0.27 })
export const gunmetal = new MeshStandardMaterial({ color: '#273240', metalness: 0.68, roughness: 0.39 })
export const carbon = new MeshStandardMaterial({ color: '#10161d', metalness: 0.32, roughness: 0.68 })
export const silver = new MeshStandardMaterial({ color: '#748791', metalness: 0.88, roughness: 0.25 })
export const gold = new MeshStandardMaterial({ color: '#c59a52', metalness: 0.71, roughness: 0.34 })
export const glass = new MeshPhysicalMaterial({ color: '#071624', metalness: 0.48, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.1 })
export const cyan = new MeshStandardMaterial({ color: '#1daccd', emissive: '#23d6ff', emissiveIntensity: 2.5, roughness: 0.3 })
export const amber = new MeshStandardMaterial({ color: '#c98342', emissive: '#d7852f', emissiveIntensity: 0.36, roughness: 0.41 })
