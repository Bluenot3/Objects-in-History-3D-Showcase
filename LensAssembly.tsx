'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

function LensComponent({ 
  geometryType, 
  geometryArgs, 
  position, 
  rotation, 
  scale, 
  name, 
  materialType = 'steel'
}: {
  geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'coneGeometry' | 'sphereGeometry'
  geometryArgs: number[]
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  name: string
  materialType?: 'steel' | 'glass' | 'aluminum' | 'brass' | 'plastic' | 'rubber' | 'silicon'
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
      case 'steel': return '#71797e'
      case 'glass': return '#e6f3ff'
      case 'aluminum': return '#c0c0c0'
      case 'brass': return '#b8860b'
      case 'plastic': return '#2f4f4f'
      case 'rubber': return '#1a1a1a'
      case 'silicon': return '#4169e1'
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

export function LensAssembly() {
  const components = useMemo(() => {
    const result: Array<{
      id: string
      geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'coneGeometry' | 'sphereGeometry'
      geometryArgs: number[]
      position: [number, number, number]
      rotation: [number, number, number]
      scale: [number, number, number]
      name: string
      materialType: 'steel' | 'glass' | 'aluminum' | 'brass' | 'plastic' | 'rubber' | 'silicon'
    }> = []
    
    // Front lens assembly (24 components)
    // Front protective glass
    result.push({
      id: 'front-protective-glass',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.3, 1.3, 0.08, 32],
      position: [0, 2.2, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Front Protective Glass',
      materialType: 'glass' as const
    })
    
    // Front housing ring
    result.push({
      id: 'front-housing-ring',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.35, 1.35, 0.12, 32],
      position: [0, 2.3, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Front Housing Ring',
      materialType: 'aluminum' as const
    })
    
    // Front lens group (8 elements)
    for (let i = 0; i < 8; i++) {
      const radius = 1.2 - i * 0.025
      const thickness = 0.15 - i * 0.01
      result.push({
        id: `front-lens-element-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [radius, radius, thickness, 32],
        position: [0, 2.0 - i * 0.18, 0],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Front Lens Element ${i + 1}`,
        materialType: 'glass' as const
      })
      
      // Lens spacer rings (7)
      if (i < 7) {
        result.push({
          id: `front-spacer-ring-${i}`,
          geometryType: 'cylinderGeometry' as const,
          geometryArgs: [radius - 0.05, radius - 0.05, 0.03, 32],
          position: [0, 1.91 - i * 0.18, 0],
          rotation: [0, 0, 0],
          scale: [1, 1, 1],
          name: `Front Spacer Ring ${i + 1}`,
          materialType: 'plastic' as const
        })
      }
    }
    
    // Front retaining ring
    result.push({
      id: 'front-retaining-ring',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.25, 1.25, 0.08, 32],
      position: [0, 0.66, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Front Retaining Ring',
      materialType: 'aluminum' as const
    })
    
    // Aperture assembly (18 components)
    // Aperture housing
    result.push({
      id: 'aperture-housing',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.0, 1.0, 0.2, 32],
      position: [0, 0.4, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Aperture Housing',
      materialType: 'steel' as const
    })
    
    // Aperture ring
    result.push({
      id: 'aperture-ring',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.9, 0.9, 0.12, 32],
      position: [0, 0.4, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Aperture Ring',
      materialType: 'steel' as const
    })
    
    // Iris blades (12)
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      result.push({
        id: `iris-blade-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.12, 0.015, 0.05],
        position: [Math.cos(angle) * 0.7, 0.4, Math.sin(angle) * 0.7],
        rotation: [0, 0, angle],
        scale: [1, 1, 1],
        name: `Iris Blade ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Iris pivot pins (12)
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      result.push({
        id: `iris-pivot-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.02, 0.02, 0.08, 8],
        position: [Math.cos(angle) * 0.7, 0.4, Math.sin(angle) * 0.7],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Iris Pivot Pin ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Aperture actuator
    result.push({
      id: 'aperture-actuator',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.15, 0.15, 0.1, 16],
      position: [0, 0.4, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Aperture Actuator',
      materialType: 'steel' as const
    })
    
    // Middle lens group (20 components)
    // Middle housing
    result.push({
      id: 'middle-housing',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.1, 1.1, 0.15, 32],
      position: [0, 0.1, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Middle Housing',
      materialType: 'aluminum' as const
    })
    
    // Middle lens elements (10)
    for (let i = 0; i < 10; i++) {
      const radius = 0.95 - i * 0.03
      const thickness = 0.14 - i * 0.008
      result.push({
        id: `middle-lens-element-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [radius, radius, thickness, 32],
        position: [0, 0.05 - i * 0.12, 0],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Middle Lens Element ${i + 1}`,
        materialType: 'glass' as const
      })
      
      // Middle spacer rings (9)
      if (i < 9) {
        result.push({
          id: `middle-spacer-ring-${i}`,
          geometryType: 'cylinderGeometry' as const,
          geometryArgs: [radius - 0.04, radius - 0.04, 0.025, 32],
          position: [0, -0.01 - i * 0.12, 0],
          rotation: [0, 0, 0],
          scale: [1, 1, 1],
          name: `Middle Spacer Ring ${i + 1}`,
          materialType: 'plastic' as const
        })
      }
    }
    
    // Focus mechanism (16 components)
    // Focus ring
    result.push({
      id: 'focus-ring',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.15, 1.15, 0.15, 32],
      position: [0, -1.3, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Focus Ring',
      materialType: 'plastic' as const
    })
    
    // Focus ring grip (12 segments)
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      result.push({
        id: `focus-grip-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.08, 0.12, 0.03],
        position: [Math.cos(angle) * 1.15, -1.3, Math.sin(angle) * 1.15],
        rotation: [0, 0, angle],
        scale: [1, 1, 1],
        name: `Focus Grip Segment ${i + 1}`,
        materialType: 'rubber' as const
      })
    }
    
    // Focus cam
    result.push({
      id: 'focus-cam',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.8, 0.8, 0.1, 32],
      position: [0, -1.4, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Focus Cam',
      materialType: 'steel' as const
    })
    
    // Focus follower
    result.push({
      id: 'focus-follower',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.2, 0.08, 0.2],
      position: [0, -1.4, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Focus Follower',
      materialType: 'steel' as const
    })
    
    // Zoom mechanism (12 components)
    // Zoom ring
    result.push({
      id: 'zoom-ring',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.2, 1.2, 0.2, 32],
      position: [0, -1.7, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Zoom Ring',
      materialType: 'plastic' as const
    })
    
    // Zoom ring grip (8 segments)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      result.push({
        id: `zoom-grip-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.1, 0.15, 0.04],
        position: [Math.cos(angle) * 1.2, -1.7, Math.sin(angle) * 1.2],
        rotation: [0, 0, angle],
        scale: [1, 1, 1],
        name: `Zoom Grip Segment ${i + 1}`,
        materialType: 'rubber' as const
      })
    }
    
    // Zoom helicoid
    result.push({
      id: 'zoom-helicoid',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.9, 0.9, 0.25, 32],
      position: [0, -1.8, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Zoom Helicoid',
      materialType: 'aluminum' as const
    })
    
    // Rear lens group (24 components)
    // Rear housing
    result.push({
      id: 'rear-housing',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.0, 1.0, 0.12, 32],
      position: [0, -2.2, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Rear Housing',
      materialType: 'aluminum' as const
    })
    
    // Rear lens elements (12)
    for (let i = 0; i < 12; i++) {
      const radius = 0.85 - i * 0.025
      const thickness = 0.12 - i * 0.006
      result.push({
        id: `rear-lens-element-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [radius, radius, thickness, 32],
        position: [0, -2.15 - i * 0.1, 0],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Rear Lens Element ${i + 1}`,
        materialType: 'glass' as const
      })
      
      // Rear spacer rings (11)
      if (i < 11) {
        result.push({
          id: `rear-spacer-ring-${i}`,
          geometryType: 'cylinderGeometry' as const,
          geometryArgs: [radius - 0.03, radius - 0.03, 0.02, 32],
          position: [0, -2.21 - i * 0.1, 0],
          rotation: [0, 0, 0],
          scale: [1, 1, 1],
          name: `Rear Spacer Ring ${i + 1}`,
          materialType: 'plastic' as const
        })
      }
    }
    
    // Image stabilization assembly (20 components)
    // IS housing
    result.push({
      id: 'is-housing',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.9, 0.35, 0.9],
      position: [0, -3.5, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Image Stabilization Housing',
      materialType: 'steel' as const
    })
    
    // IS floating element
    result.push({
      id: 'is-floating-element',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [0.4, 0.4, 0.08, 32],
      position: [0, -3.5, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'IS Floating Element',
      materialType: 'glass' as const
    })
    
    // IS actuators (4)
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      result.push({
        id: `is-actuator-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.08, 0.08, 0.15, 16],
        position: [Math.cos(angle) * 0.5, -3.5, Math.sin(angle) * 0.5],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `IS Actuator ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // IS position sensors (4)
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2 + Math.PI / 4
      result.push({
        id: `is-sensor-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.04, 0.04, 0.04],
        position: [Math.cos(angle) * 0.6, -3.5, Math.sin(angle) * 0.6],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `IS Position Sensor ${i + 1}`,
        materialType: 'plastic' as const
      })
    }
    
    // IS gyroscope
    result.push({
      id: 'is-gyroscope',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.12, 0.08, 0.12],
      position: [0, -3.3, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'IS Gyroscope',
      materialType: 'steel' as const
    })
    
    // IS acceleration sensor
    result.push({
      id: 'is-accelerometer',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.08, 0.06, 0.08],
      position: [0.2, -3.3, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'IS Accelerometer',
      materialType: 'plastic' as const
    })
    
    // Sensor and electronics assembly (24 components)
    // Sensor housing
    result.push({
      id: 'sensor-housing',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.8, 0.15, 0.8],
      position: [0, -4.0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Sensor Housing',
      materialType: 'steel' as const
    })
    
    // Image sensor
    result.push({
      id: 'image-sensor',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.7, 0.08, 0.7],
      position: [0, -4.0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Image Sensor',
      materialType: 'silicon' as const
    })
    
    // Sensor filter array
    result.push({
      id: 'sensor-filter-array',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.68, 0.02, 0.68],
      position: [0, -3.95, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Sensor Filter Array',
      materialType: 'glass' as const
    })
    
    // Sensor circuit board
    result.push({
      id: 'sensor-circuit-board',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.75, 0.04, 0.75],
      position: [0, -4.08, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Sensor Circuit Board',
      materialType: 'plastic' as const
    })
    
    // Image processor
    result.push({
      id: 'image-processor',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.3, 0.08, 0.3],
      position: [0, -4.15, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Image Processor',
      materialType: 'silicon' as const
    })
    
    // Memory chips (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 0.25
      const z = (Math.floor(i / 2) - 0.5) * 0.25
      result.push({
        id: `memory-chip-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.08, 0.04, 0.08],
        position: [x, -4.15, z],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Memory Chip ${i + 1}`,
        materialType: 'silicon' as const
      })
    }
    
    // Power regulation circuit
    result.push({
      id: 'power-regulation',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.4, 0.06, 0.4],
      position: [0.3, -4.15, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Power Regulation Circuit',
      materialType: 'plastic' as const
    })
    
    // Connector assembly (12 components)
    // Rear mount ring
    result.push({
      id: 'rear-mount-ring',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.0, 1.0, 0.25, 32],
      position: [0, -4.4, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Rear Mount Ring',
      materialType: 'steel' as const
    })
    
    // Electrical contacts (8)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      result.push({
        id: `electrical-contact-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.04, 0.04, 0.25, 8],
        position: [Math.cos(angle) * 0.85, -4.4, Math.sin(angle) * 0.85],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Electrical Contact ${i + 1}`,
        materialType: 'brass' as const
      })
    }
    
    // Sealing gasket
    result.push({
      id: 'sealing-gasket',
      geometryType: 'torusGeometry' as const,
      geometryArgs: [0.95, 0.05, 16, 32],
      position: [0, -4.4, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Sealing Gasket',
      materialType: 'rubber' as const
    })
    
    // Rear protective cap
    result.push({
      id: 'rear-protective-cap',
      geometryType: 'cylinderGeometry' as const,
      geometryArgs: [1.05, 1.05, 0.08, 32],
      position: [0, -4.6, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      name: 'Rear Protective Cap',
      materialType: 'plastic' as const
    })
    
    return result
  }, [])

  return (
    <group>
      {components.map((component) => (
        <LensComponent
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