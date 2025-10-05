'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

// Advanced component with precise geometry
function WatchComponent({ 
  geometryType, 
  geometryArgs, 
  position, 
  rotation, 
  scale, 
  name, 
  materialType = 'steel',
  precision = 'ultra'
}: {
  geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'sphereGeometry' | 'coneGeometry'
  geometryArgs: number[]
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  name: string
  materialType?: 'steel' | 'brass' | 'ruby' | 'sapphire' | 'gold' | 'titanium' | 'carbon'
  precision?: 'high' | 'ultra'
}) {
  const meshRef = useRef<Mesh>(null)
  const { 
    materialQuality, 
    metallic, 
    roughness, 
    anisotropy,
    lineColor,
    outlineThickness,
    wireframe 
  } = useAssemblyStore()

  const getMaterialColor = (type: string) => {
    switch (type) {
      case 'steel': return '#c0c0c0'
      case 'brass': return '#b8860b'
      case 'ruby': return '#e0115f'
      case 'sapphire': return '#0f52ba'
      case 'gold': return '#ffd700'
      case 'titanium': return '#878681'
      case 'carbon': return '#36454f'
      default: return '#888888'
    }
  }

  const materialColor = getMaterialColor(materialType)

  return (
    <group position={position} rotation={rotation} scale={scale} name={name}>
      <mesh ref={meshRef} castShadow receiveShadow>
        {geometryType === 'cylinderGeometry' && <cylinderGeometry args={geometryArgs as any} />}
        {geometryType === 'boxGeometry' && <boxGeometry args={geometryArgs as any} />}
        {geometryType === 'torusGeometry' && <torusGeometry args={geometryArgs as any} />}
        {geometryType === 'sphereGeometry' && <sphereGeometry args={geometryArgs as any} />}
        {geometryType === 'coneGeometry' && <coneGeometry args={geometryArgs as any} />}
        
        {materialQuality === 'ultra' ? (
          <meshPhysicalMaterial
            color={materialColor}
            metalness={materialType === 'ruby' || materialType === 'sapphire' ? 0.1 : metallic}
            roughness={materialType === 'ruby' || materialType === 'sapphire' ? 0.0 : roughness}
            anisotropy={anisotropy}
            clearcoat={materialType === 'sapphire' ? 1.0 : 0.3}
            clearcoatRoughness={0.0}
            ior={materialType === 'sapphire' ? 1.77 : 1.5}
            transmission={materialType === 'sapphire' ? 0.1 : 0.0}
            wireframe={wireframe}
          />
        ) : (
          <meshStandardMaterial
            color={materialColor}
            metalness={metallic}
            roughness={roughness}
            wireframe={wireframe}
          />
        )}
      </mesh>
      
      {/* Precision outline */}
      <mesh>
        {geometryType === 'cylinderGeometry' && <cylinderGeometry args={geometryArgs as any} />}
        {geometryType === 'boxGeometry' && <boxGeometry args={geometryArgs as any} />}
        {geometryType === 'torusGeometry' && <torusGeometry args={geometryArgs as any} />}
        {geometryType === 'sphereGeometry' && <sphereGeometry args={geometryArgs as any} />}
        {geometryType === 'coneGeometry' && <coneGeometry args={geometryArgs as any} />}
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

export function WatchAssembly() {
  const groupRef = useRef<Group>(null)
  const { explodeProgress } = useAssemblyStore()

  // Generate ultra-complex watch components
  const watchComponents = useMemo(() => {
    const components = []
    const componentCount = 156
    
    for (let i = 0; i < componentCount; i++) {
      const normalizedIndex = i / componentCount
      const radius = 0.5 + normalizedIndex * 2.5
      const angle = normalizedIndex * Math.PI * 8
      const height = (i - componentCount / 2) * 0.02
      
      let geometryType: any = 'cylinderGeometry'
      let geometryArgs: number[] = [0.1, 0.1, 0.1, 32]
      let position: [number, number, number] = [0, height, 0]
      let rotation: [number, number, number] = [0, 0, 0]
      let scale: [number, number, number] = [1, 1, 1]
      let materialType = 'steel'
      
      // Case and crystal
      if (i === 0) {
        // Main case
        geometryType = 'cylinderGeometry'
        geometryArgs = [2.0, 2.0, 0.8, 64]
        position = [0, 0, 0]
        materialType = 'titanium'
      } else if (i === 1) {
        // Sapphire crystal
        geometryType = 'cylinderGeometry'
        geometryArgs = [1.9, 1.9, 0.15, 64]
        position = [0, 0.4, 0]
        materialType = 'sapphire'
      } else if (i === 2) {
        // Case back
        geometryType = 'cylinderGeometry'
        geometryArgs = [1.95, 1.95, 0.1, 64]
        position = [0, -0.4, 0]
        materialType = 'titanium'
      }
      
      // Movement plates and bridges
      else if (i >= 3 && i <= 8) {
        geometryType = 'cylinderGeometry'
        const plateRadius = 1.8 - (i - 3) * 0.15
        geometryArgs = [plateRadius, plateRadius, 0.05, 32]
        position = [0, -0.3 + (i - 3) * 0.1, 0]
        materialType = i === 3 ? 'brass' : 'steel'
      }
      
      // Tourbillon cage
      else if (i === 9) {
        geometryType = 'torusGeometry'
        geometryArgs = [0.8, 0.05, 16, 8]
        position = [0, 0, 0]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'titanium'
      } else if (i === 10) {
        // Tourbillon balance wheel
        geometryType = 'torusGeometry'
        geometryArgs = [0.6, 0.02, 32, 4]
        position = [0, 0, 0]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'gold'
      } else if (i === 11) {
        // Tourbillon hairspring
        geometryType = 'torusGeometry'
        geometryArgs = [0.4, 0.001, 64, 2]
        position = [0, 0, 0]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'steel'
      }
      
      // Balance wheel and escapement
      else if (i === 12) {
        geometryType = 'torusGeometry'
        geometryArgs = [0.7, 0.03, 48, 6]
        position = [1.2, 0, 0]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'gold'
      } else if (i === 13) {
        // Balance spring
        geometryType = 'torusGeometry'
        geometryArgs = [0.5, 0.001, 48, 2]
        position = [1.2, 0, 0]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'steel'
      } else if (i === 14) {
        // Lever fork
        geometryType = 'boxGeometry'
        geometryArgs = [0.15, 0.02, 0.05]
        position = [1.2, 0, 0.4]
        materialType = 'steel'
      } else if (i === 15) {
        // Escape wheel
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.2, 0.2, 0.08, 20]
        position = [1.2, 0, 0.6]
        materialType = 'steel'
      }
      
      // Gear train
      else if (i >= 16 && i <= 25) {
        const gearIndex = i - 16
        const gearRadius = 0.15 + gearIndex * 0.08
        geometryType = 'cylinderGeometry'
        geometryArgs = [gearRadius, gearRadius, 0.04, gearIndex % 2 === 0 ? 24 : 20]
        const gearAngle = gearIndex * Math.PI / 6
        position = [Math.cos(gearAngle) * 0.8, 0, Math.sin(gearAngle) * 0.8]
        materialType = gearIndex % 3 === 0 ? 'brass' : 'steel'
      }
      
      // Mainspring barrel
      else if (i === 26) {
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.4, 0.4, 0.2, 32]
        position = [-1.0, 0, 0]
        materialType = 'brass'
      } else if (i === 27) {
        // Mainspring
        geometryType = 'torusGeometry'
        geometryArgs = [0.35, 0.002, 48, 3]
        position = [-1.0, 0, 0]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'steel'
      }
      
      // Jewels and bearings
      else if (i >= 28 && i <= 45) {
        const jewelIndex = i - 28
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.03, 0.03, 0.01, 16]
        const jewelAngle = jewelIndex * Math.PI / 9
        const jewelRadius = 0.6 + (jewelIndex % 3) * 0.3
        position = [Math.cos(jewelAngle) * jewelRadius, 0, Math.sin(jewelAngle) * jewelRadius]
        materialType = 'ruby'
      }
      
      // Chronograph components
      else if (i >= 46 && i <= 60) {
        const chronoIndex = i - 46
        geometryType = 'cylinderGeometry'
        const chronoRadius = 0.1 + chronoIndex * 0.02
        geometryArgs = [chronoRadius, chronoRadius, 0.03, 16]
        position = [0.5, 0.2 + chronoIndex * 0.05, 0]
        materialType = chronoIndex % 2 === 0 ? 'steel' : 'brass'
      }
      
      // Perpetual calendar components
      else if (i >= 61 && i <= 80) {
        const calendarIndex = i - 61
        geometryType = 'boxGeometry'
        geometryArgs = [0.08, 0.02, 0.12]
        const calendarAngle = calendarIndex * Math.PI / 10
        position = [Math.cos(calendarAngle) * 0.4, -0.2, Math.sin(calendarAngle) * 0.4]
        materialType = 'steel'
      }
      
      // Minute repeater components
      else if (i >= 81 && i <= 100) {
        const repeaterIndex = i - 81
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.05, 0.05, 0.15, 12]
        const repeaterAngle = repeaterIndex * Math.PI / 10
        position = [Math.cos(repeaterAngle) * 1.2, -0.3, Math.sin(repeaterAngle) * 1.2]
        materialType = repeaterIndex % 3 === 0 ? 'steel' : 'brass'
      }
      
      // Hands and dial components
      else if (i === 101) {
        // Hour hand
        geometryType = 'boxGeometry'
        geometryArgs = [0.02, 0.005, 0.6]
        position = [0, 0.35, 0]
        materialType = 'gold'
      } else if (i === 102) {
        // Minute hand
        geometryType = 'boxGeometry'
        geometryArgs = [0.015, 0.005, 0.8]
        position = [0, 0.35, 0]
        materialType = 'gold'
      } else if (i === 103) {
        // Second hand
        geometryType = 'boxGeometry'
        geometryArgs = [0.01, 0.003, 0.9]
        position = [0, 0.35, 0]
        materialType = 'steel'
      } else if (i === 104) {
        // Chronograph hand
        geometryType = 'boxGeometry'
        geometryArgs = [0.012, 0.004, 0.7]
        position = [0, 0.35, 0]
        materialType = 'steel'
      }
      
      // Dial and markers
      else if (i === 105) {
        // Main dial
        geometryType = 'cylinderGeometry'
        geometryArgs = [1.7, 1.7, 0.02, 64]
        position = [0, 0.35, 0]
        materialType = 'gold'
      } else if (i >= 106 && i <= 131) {
        // Hour markers
        const markerIndex = i - 106
        geometryType = 'boxGeometry'
        geometryArgs = [0.02, 0.01, 0.08]
        const markerAngle = markerIndex * Math.PI / 6
        position = [Math.cos(markerAngle) * 1.5, 0.35, Math.sin(markerAngle) * 1.5]
        materialType = markerIndex % 6 === 0 ? 'gold' : 'steel'
      }
      
      // Crown and winding components
      else if (i === 132) {
        // Main crown
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.15, 0.15, 0.3, 16]
        position = [0, 0, 2.1]
        materialType = 'titanium'
      } else if (i === 133) {
        // Crown gears
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.12, 0.12, 0.08, 12]
        position = [0, 0, 1.9]
        materialType = 'steel'
      } else if (i === 134) {
        // Stem
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.03, 0.03, 0.8, 16]
        position = [0, 0, 1.5]
        materialType = 'steel'
      }
      
      // Pushers for chronograph
      else if (i === 135) {
        // Start/stop pusher
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.08, 0.08, 0.15, 16]
        position = [1.8, 0, 0]
        materialType = 'titanium'
      } else if (i === 136) {
        // Reset pusher
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.08, 0.08, 0.15, 16]
        position = [-1.8, 0, 0]
        materialType = 'titanium'
      }
      
      // Lugs and bracelet attachment
      else if (i >= 137 && i <= 140) {
        const lugIndex = i - 137
        geometryType = 'boxGeometry'
        geometryArgs = [0.3, 0.15, 0.1]
        const lugAngle = lugIndex * Math.PI / 2
        position = [Math.cos(lugAngle) * 2.1, 0, Math.sin(lugAngle) * 2.1]
        rotation = [0, lugAngle, 0]
        materialType = 'titanium'
      }
      
      // Additional precision components
      else {
        // Micro-screws and fittings
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.01, 0.01, 0.03, 8]
        const microAngle = (i - 141) * Math.PI / 15
        const microRadius = 0.3 + ((i - 141) % 5) * 0.2
        position = [Math.cos(microAngle) * microRadius, (i - 141) % 3 * 0.1 - 0.1, Math.sin(microAngle) * microRadius]
        materialType = 'steel'
      }
      
      components.push({
        id: `watch-component-${i}`,
        geometryType,
        geometryArgs,
        position,
        rotation,
        scale,
        name: `Watch Component ${i + 1}`,
        materialType
      })
    }
    
    return components
  }, [])

  return (
    <group ref={groupRef}>
      {watchComponents.map((component) => (
        <WatchComponent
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