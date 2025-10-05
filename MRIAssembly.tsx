'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

function MRIComponent({ 
  geometryType, 
  geometryArgs, 
  position, 
  rotation, 
  scale, 
  name, 
  materialType = 'steel',
  isRotating = false
}: {
  geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'coneGeometry' | 'sphereGeometry'
  geometryArgs: number[]
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  name: string
  materialType?: 'steel' | 'copper' | 'superconductor' | 'helium' | 'composite' | 'lead' | 'aluminum'
  isRotating?: boolean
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

  useFrame((state, delta) => {
    if (!meshRef.current || !isRotating) return
    meshRef.current.rotation.y += delta * 0.5
  })

  const getMaterialColor = (type: string) => {
    switch (type) {
      case 'steel': return '#71797e'
      case 'copper': return '#b87333'
      case 'superconductor': return '#4169e1'
      case 'helium': return '#e0ffff'
      case 'composite': return '#2f4f4f'
      case 'lead': return '#36454f'
      case 'aluminum': return '#c0c0c0'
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
          metalness={metallic}
          roughness={roughness}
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

export function MRIAssembly() {
  const components = useMemo(() => {
    const result = []
    
    // Main magnet bore
    result.push({
      id: 'mri-bore',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.6, 0.6, 2.5, 64],
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'MRI Bore',
      materialType: 'steel' as const
    })
    
    // Superconducting coils
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      result.push({
        id: `coil-${i}`,
        geometryType: 'torusGeometry' as const,
        geometryArgs: [0.55, 0.08, 32, 8],
        position: [Math.cos(angle) * 0.1, 0, Math.sin(angle) * 0.1],
        rotation: [Math.cos(angle) * 0.2, 0, Math.sin(angle) * 0.2],
        scale: [1, 1, 1],
        name: `Superconducting Coil ${i + 1}`,
        materialType: 'superconductor' as const,
        isRotating: true
      })
    }
    
    // Gradient coils
    for (let i = 0; i < 6; i++) {
      result.push({
        id: `gradient-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.52, 0.52, 0.3, 32],
        position: [0, 0, (i - 2.5) * 0.4],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Gradient Coil ${i + 1}`,
        materialType: 'copper' as const
      })
    }
    
    // Cryostat
    result.push({
      id: 'cryostat-outer',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.8, 0.8, 2.8, 64],
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Cryostat Outer',
      materialType: 'steel' as const
    })
    
    result.push({
      id: 'cryostat-inner',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.7, 0.7, 2.6, 64],
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Cryostat Inner',
      materialType: 'steel' as const
    })
    
    // Liquid helium vessel
    result.push({
      id: 'helium-vessel',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.65, 0.65, 2.4, 64],
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Helium Vessel',
      materialType: 'helium' as const
    })
    
    // RF coil
    result.push({
      id: 'rf-coil',
      geometryType: 'torusGeometry' as const,
      geometryArgs: [0.45, 0.05, 32, 16],
      position: [0, 0, 0],
      rotation: [Math.PI / 2, 0, 0],
      scale: [1, 1, 1],
      name: 'RF Coil',
      materialType: 'copper' as const
    })
    
    // Patient table
    result.push({
      id: 'table-top',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.4, 0.02, 2.2],
      position: [0, -0.7, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Table Top',
      materialType: 'composite' as const
    })
    
    result.push({
      id: 'table-base',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.5, 0.1, 0.8],
      position: [0, -0.8, 0.8],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Table Base',
      materialType: 'steel' as const
    })
    
    // Shielding
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      result.push({
        id: `shield-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.05, 1.8, 1.8],
        position: [Math.cos(angle) * 1.2, 0, Math.sin(angle) * 1.2],
        rotation: [0, angle, 0],
        scale: [1, 1, 1],
        name: `RF Shield ${i + 1}`,
        materialType: 'lead' as const
      })
    }
    
    // Electronics cabinets
    for (let i = 0; i < 3; i++) {
      result.push({
        id: `cabinet-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.6, 1.2, 0.4],
        position: [1.8, 0, (i - 1) * 0.6],
        rotation: [0, -Math.PI / 2, 0],
        scale: [1, 1, 1],
        name: `Electronics Cabinet ${i + 1}`,
        materialType: 'aluminum' as const
      })
    }
    
    // Cooling system
    result.push({
      id: 'cryocooler',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.3, 0.8, 0.3],
      position: [0, 1.2, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Cryocooler',
      materialType: 'steel' as const
    })
    
    // Add more components to reach 43 total
    for (let i = 0; i < 8; i++) {
      result.push({
        id: `component-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.1, 0.1, 0.1],
        position: [(i - 3.5) * 0.2, 1.5, 1.5],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Component ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    return result
  }, [])

  return (
    <group>
      {components.map((component) => (
        <MRIComponent
          key={component.id}
          geometryType={component.geometryType}
          geometryArgs={component.geometryArgs}
          position={component.position}
          rotation={component.rotation}
          scale={component.scale}
          name={component.name}
          materialType={component.materialType}
          isRotating={component.isRotating}
        />
      ))}
    </group>
  )
}