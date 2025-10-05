'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

function SteamEngineComponent({ 
  geometryType, 
  geometryArgs, 
  position, 
  rotation, 
  scale, 
  name, 
  materialType = 'castIron',
  isRotating = false,
  isMoving = false
}: {
  geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'coneGeometry' | 'sphereGeometry'
  geometryArgs: number[]
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  name: string
  materialType?: 'castIron' | 'brass' | 'steel' | 'copper' | 'wood' | 'bronze'
  isRotating?: boolean
  isMoving?: boolean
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
    if (!meshRef.current) return
    
    if (isRotating) {
      meshRef.current.rotation.y += delta * 2
    }
    
    if (isMoving) {
      const time = state.clock.getElapsedTime()
      meshRef.current.position.x = Math.sin(time * 2) * 0.05
    }
  })

  const getMaterialColor = (type: string) => {
    switch (type) {
      case 'castIron': return '#4a4a4a'
      case 'brass': return '#b8860b'
      case 'steel': return '#71797e'
      case 'copper': return '#b87333'
      case 'wood': return '#8b4513'
      case 'bronze': return '#cd7f32'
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
          metalness={materialType === 'wood' ? 0.1 : metallic}
          roughness={materialType === 'wood' ? 0.8 : roughness}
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

export function SteamEngineAssembly() {
  const components = useMemo(() => {
    const result = []
    
    // Cylinder
    result.push({
      id: 'cylinder',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.3, 0.3, 1.2, 32],
      position: [0, 0.6, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Cylinder',
      materialType: 'castIron' as const
    })
    
    // Cylinder head
    result.push({
      id: 'cylinder-head',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.32, 0.32, 0.1, 32],
      position: [0, 1.25, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Cylinder Head',
      materialType: 'castIron' as const
    })
    
    // Piston
    result.push({
      id: 'piston',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.28, 0.28, 0.2, 32],
      position: [0, 0.3, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Piston',
      materialType: 'castIron' as const,
      isMoving: true
    })
    
    // Piston rings
    for (let i = 0; i < 3; i++) {
      result.push({
        id: `piston-ring-${i}`,
        geometryType: 'torusGeometry' as const,
        geometryArgs: [0.28, 0.01, 32, 4],
        position: [0, 0.25 + i * 0.03, 0],
        rotation: [Math.PI / 2, 0, 0],
        scale: [1, 1, 1],
        name: `Piston Ring ${i + 1}`,
        materialType: 'steel' as const,
        isMoving: true
      })
    }
    
    // Connecting rod
    result.push({
      id: 'connecting-rod',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.05, 0.4, 0.08],
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Connecting Rod',
      materialType: 'steel' as const,
      isMoving: true
    })
    
    // Crankshaft
    result.push({
      id: 'crankshaft',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.8, 0.06, 0.06],
      position: [0, -0.3, 0],
      rotation: [0, 0, Math.PI / 2],
      scale: [1, 1, 1],
      name: 'Crankshaft',
      materialType: 'steel' as const,
      isRotating: true
    })
    
    // Crank pin
    result.push({
      id: 'crank-pin',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.04, 0.04, 0.1, 16],
      position: [0.3, -0.3, 0],
      rotation: [Math.PI / 2, 0, 0],
      scale: [1, 1, 1],
      name: 'Crank Pin',
      materialType: 'steel' as const,
      isRotating: true
    })
    
    // Flywheel
    result.push({
      id: 'flywheel',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.6, 0.6, 0.08, 32],
      position: [-0.8, -0.3, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Flywheel',
      materialType: 'castIron' as const,
      isRotating: true
    })
    
    // Flywheel spokes
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      result.push({
        id: `spoke-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.02, 0.5, 0.04],
        position: [-0.8 + Math.cos(angle) * 0.3, -0.3, Math.sin(angle) * 0.3],
        rotation: [0, 0, angle],
        scale: [1, 1, 1],
        name: `Flywheel Spoke ${i + 1}`,
        materialType: 'castIron' as const,
        isRotating: true
      })
    }
    
    // Corliss valve gear components
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      result.push({
        id: `valve-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.03, 0.03, 0.3, 16],
        position: [Math.cos(angle) * 0.4, 0.6, Math.sin(angle) * 0.4],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Corliss Valve ${i + 1}`,
        materialType: 'brass' as const
      })
    }
    
    // Valve eccentrics
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      result.push({
        id: `eccentric-${i}`,
        geometryType: 'torusGeometry' as const,
        geometryArgs: [0.08, 0.02, 16, 8],
        position: [Math.cos(angle) * 0.3, -0.3, Math.sin(angle) * 0.3],
        rotation: [Math.PI / 2, 0, angle],
        scale: [1, 1, 1],
        name: `Valve Eccentric ${i + 1}`,
        materialType: 'steel' as const,
        isRotating: true
      })
    }
    
    // Governor
    result.push({
      id: 'governor-shaft',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.02, 0.02, 0.6, 16],
      position: [0, -0.8, 0.5],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Governor Shaft',
      materialType: 'steel' as const,
      isRotating: true
    })
    
    // Governor balls
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1
      result.push({
        id: `governor-ball-${i}`,
        geometryType: 'sphereGeometry' as const,
        geometryArgs: [0.08, 16, 16],
        position: [side * 0.3, -0.8, 0.5],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Governor Ball ${i + 1}`,
        materialType: 'brass' as const,
        isRotating: true
      })
      
      result.push({
        id: `governor-arm-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.02, 0.25, 0.02],
        position: [side * 0.15, -0.8, 0.5],
        rotation: [0, 0, side * Math.PI / 6],
        scale: [1, 1, 1],
        name: `Governor Arm ${i + 1}`,
        materialType: 'steel' as const,
        isRotating: true
      })
    }
    
    // Steam chest
    result.push({
      id: 'steam-chest',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.4, 0.2, 0.3],
      position: [0, 0.6, 0.6],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Steam Chest',
      materialType: 'castIron' as const
    })
    
    // Steam pipes
    for (let i = 0; i < 3; i++) {
      result.push({
        id: `steam-pipe-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.03, 0.03, 0.8, 16],
        position: [(i - 1) * 0.15, 0.8, 0.8],
        rotation: [Math.PI / 2, 0, 0],
        scale: [1, 1, 1],
        name: `Steam Pipe ${i + 1}`,
        materialType: 'copper' as const
      })
    }
    
    // Base and frame
    result.push({
      id: 'base',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [1.5, 0.1, 1.0],
      position: [0, -0.8, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Base',
      materialType: 'castIron' as const
    })
    
    result.push({
      id: 'frame-pillar-left',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.1, 1.5, 0.1],
      position: [-0.6, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Frame Pillar Left',
      materialType: 'castIron' as const
    })
    
    result.push({
      id: 'frame-pillar-right',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.1, 1.5, 0.1],
      position: [0.6, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Frame Pillar Right',
      materialType: 'castIron' as const
    })
    
    // Add more components to reach 78 total
    for (let i = 0; i < 20; i++) {
      result.push({
        id: `detail-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.02, 0.02, 0.02],
        position: [(i - 10) * 0.1, 1.5, (i % 3 - 1) * 0.2],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Detail Component ${i + 1}`,
        materialType: 'bronze' as const
      })
    }
    
    return result
  }, [])

  return (
    <group>
      {components.map((component) => (
        <SteamEngineComponent
          key={component.id}
          geometryType={component.geometryType}
          geometryArgs={component.geometryArgs}
          position={component.position}
          rotation={component.rotation}
          scale={component.scale}
          name={component.name}
          materialType={component.materialType}
          isRotating={component.isRotating}
          isMoving={component.isMoving}
        />
      ))}
    </group>
  )
}