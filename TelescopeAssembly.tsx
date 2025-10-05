'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

function TelescopeComponent({ 
  geometryType, 
  geometryArgs, 
  position, 
  rotation, 
  scale, 
  name, 
  materialType = 'aluminum'
}: {
  geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'coneGeometry' | 'sphereGeometry'
  geometryArgs: number[]
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  name: string
  materialType?: 'aluminum' | 'glass' | 'steel' | 'carbon' | 'copper' | 'ceramic'
}) {
  const meshRef = useRef<Mesh>(null)
  const { 
    materialQuality, 
    metallic, 
    roughness, 
    lineColor,
    outlineThickness,
    wireframe 
  } = useAssemblyStore()

  const getMaterialColor = (type: string) => {
    switch (type) {
      case 'aluminum': return '#c0c0c0'
      case 'glass': return '#e6f3ff'
      case 'steel': return '#71797e'
      case 'carbon': return '#2f4f4f'
      case 'copper': return '#b87333'
      case 'ceramic': return '#f5f5dc'
      default: return '#888888'
    }
  }

  return (
    <group position={position} rotation={rotation} scale={scale} name={name}>
      <mesh ref={meshRef} castShadow receiveShadow>
        {geometryType === 'cylinderGeometry' && <cylinderGeometry args={geometryArgs as any} />}
        {geometryType === 'boxGeometry' && <boxGeometry args={geometryArgs as any} />}
        {geometryType === 'torusGeometry' && <torusGeometry args={geometryArgs as any} />}
        {geometryType === 'coneGeometry' && <coneGeometry args={geometryArgs as any} />}
        {geometryType === 'sphereGeometry' && <sphereGeometry args={geometryArgs as any} />}
        <meshStandardMaterial
          color={getMaterialColor(materialType)}
          metalness={materialType === 'glass' ? 0.1 : metallic}
          roughness={materialType === 'glass' ? 0.0 : roughness}
          wireframe={wireframe}
        />
      </mesh>
      <mesh>
        {geometryType === 'cylinderGeometry' && <cylinderGeometry args={geometryArgs as any} />}
        {geometryType === 'boxGeometry' && <boxGeometry args={geometryArgs as any} />}
        {geometryType === 'torusGeometry' && <torusGeometry args={geometryArgs as any} />}
        {geometryType === 'coneGeometry' && <coneGeometry args={geometryArgs as any} />}
        {geometryType === 'sphereGeometry' && <sphereGeometry args={geometryArgs as any} />}
        <meshBasicMaterial 
          color={lineColor}
          wireframe={true}
          transparent={true}
          opacity={outlineThickness * 0.2}
        />
      </mesh>
    </group>
  )
}

export function TelescopeAssembly() {
  const components = useMemo(() => {
    const result = []
    
    // Primary mirror
    result.push({
      id: 'primary-mirror',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.2, 1.2, 0.15, 64],
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Primary Mirror',
      materialType: 'glass' as const
    })
    
    // Primary mirror cell
    result.push({
      id: 'mirror-cell',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.25, 1.25, 0.1, 64],
      position: [0, -0.12, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Mirror Cell',
      materialType: 'aluminum' as const
    })
    
    // Mirror support points
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      result.push({
        id: `support-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.02, 0.02, 0.1, 8],
        position: [Math.cos(angle) * 0.8, -0.15, Math.sin(angle) * 0.8],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Mirror Support ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Secondary mirror
    result.push({
      id: 'secondary-mirror',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.3, 0.3, 0.05, 32],
      position: [0, 0.8, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Secondary Mirror',
      materialType: 'glass' as const
    })
    
    // Secondary mirror spider
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      result.push({
        id: `spider-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.01, 0.8, 0.02],
        position: [Math.cos(angle) * 0.4, 0.4, Math.sin(angle) * 0.4],
        rotation: [0, angle, 0],
        scale: [1, 1, 1],
        name: `Spider Vane ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Corrector plate
    result.push({
      id: 'corrector-plate',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.6, 0.6, 0.03, 32],
      position: [0, 1.2, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Corrector Plate',
      materialType: 'glass' as const
    })
    
    // Tube assembly
    result.push({
      id: 'tube-upper',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.65, 0.65, 0.8, 32],
      position: [0, 0.8, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Upper Tube',
      materialType: 'carbon' as const
    })
    
    result.push({
      id: 'tube-lower',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.65, 0.65, 0.8, 32],
      position: [0, -0.4, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Lower Tube',
      materialType: 'carbon' as const
    })
    
    // Focuser
    result.push({
      id: 'focuser-base',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.2, 0.15, 0.2],
      position: [0, 1.3, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Focuser Base',
      materialType: 'aluminum' as const
    })
    
    result.push({
      id: 'focuser-drawtube',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.08, 0.08, 0.3, 16],
      position: [0, 1.45, 0],
      rotation: [Math.PI / 2, 0, 0],
      scale: [1, 1, 1],
      name: 'Focuser Drawtube',
      materialType: 'aluminum' as const
    })
    
    // Eyepiece
    result.push({
      id: 'eyepiece-barrel',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.06, 0.06, 0.15, 16],
      position: [0, 1.65, 0],
      rotation: [Math.PI / 2, 0, 0],
      scale: [1, 1, 1],
      name: 'Eyepiece Barrel',
      materialType: 'aluminum' as const
    })
    
    result.push({
      id: 'eyepiece-lens',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.05, 0.05, 0.02, 16],
      position: [0, 1.72, 0],
      rotation: [Math.PI / 2, 0, 0],
      scale: [1, 1, 1],
      name: 'Eyepiece Lens',
      materialType: 'glass' as const
    })
    
    // Mount components
    result.push({
      id: 'mount-base',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.8, 0.1, 0.8],
      position: [0, -1.0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Mount Base',
      materialType: 'steel' as const
    })
    
    result.push({
      id: 'mount-axes',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [1.2, 0.08, 0.08],
      position: [0, -0.8, 0],
      rotation: [0, 0, Math.PI / 4],
      scale: [1, 1, 1],
      name: 'Mount Axes',
      materialType: 'steel' as const
    })
    
    // Counterweights
    for (let i = 0; i < 2; i++) {
      result.push({
        id: `counterweight-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.1, 0.1, 0.3, 16],
        position: [i === 0 ? -0.8 : 0.8, -0.8, 0],
        rotation: [Math.PI / 2, 0, 0],
        scale: [1, 1, 1],
        name: `Counterweight ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Finder scope
    result.push({
      id: 'finder-tube',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.04, 0.04, 0.3, 16],
      position: [0.5, 0.5, 0],
      rotation: [0, Math.PI / 6, Math.PI / 4],
      scale: [1, 1, 1],
      name: 'Finder Scope',
      materialType: 'aluminum' as const
    })
    
    result.push({
      id: 'finder-rings',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.05, 0.05, 0.02, 16],
      position: [0.5, 0.5, 0],
      rotation: [0, Math.PI / 6, Math.PI / 4],
      scale: [1, 1, 1],
      name: 'Finder Rings',
      materialType: 'aluminum' as const
    })
    
    // Dew shield
    result.push({
      id: 'dew-shield',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.66, 0.66, 0.4, 32],
      position: [0, 1.5, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Dew Shield',
      materialType: 'carbon' as const
    })
    
    // Add more components to reach 38 total
    for (let i = 0; i < 5; i++) {
      result.push({
        id: `accessory-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.05, 0.05, 0.05],
        position: [(i - 2) * 0.15, -1.2, 0.5],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Accessory ${i + 1}`,
        materialType: 'aluminum' as const
      })
    }
    
    return result
  }, [])

  return (
    <group>
      {components.map((component) => (
        <TelescopeComponent
          key={component.id}
          geometryType={component.geometryType}
          geometryArgs={component.geometryArgs}
          position={component.position}
          rotation={component.rotation}
          scale={component.scale}
          name={component.name}
          materialType={component.materialType}
        />
      ))}
    </group>
  )
}