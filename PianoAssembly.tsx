'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

// Piano action component with ultra-precise mechanical details
function PianoComponent({ 
  geometryType, 
  geometryArgs, 
  position, 
  rotation, 
  scale, 
  name, 
  materialType = 'maple',
  isMoving = false,
  movementType = 'none',
  keyIndex = 0
}: {
  geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'coneGeometry' | 'sphereGeometry'
  geometryArgs: number[]
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  name: string
  materialType?: 'maple' | 'ebony' | 'ivory' | 'steel' | 'felt' | 'brass' | 'rosewood' | 'spruce'
  isMoving?: boolean
  movementType?: 'none' | 'key' | 'hammer' | 'damper' | 'escapement' | 'repetition'
  keyIndex?: number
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

  // Animate moving components
  useFrame((state, delta) => {
    if (!meshRef.current || !isMoving) return
    
    const time = state.clock.getElapsedTime()
    const keyPhase = Math.sin(time * 2 + keyIndex * 0.1) * 0.5 + 0.5
    
    if (movementType === 'key') {
      // Key press movement
      meshRef.current.rotation.x = keyPhase * 0.05
      meshRef.current.position.y = -keyPhase * 0.02
    } else if (movementType === 'hammer') {
      // Hammer strike movement
      if (keyPhase > 0.8) {
        meshRef.current.rotation.z = (keyPhase - 0.8) * 0.3
      } else {
        meshRef.current.rotation.z = 0
      }
    } else if (movementType === 'damper') {
      // Damper lift movement
      meshRef.current.position.y = keyPhase * 0.05
    } else if (movementType === 'escapement') {
      // Escapement jack movement
      meshRef.current.rotation.x = keyPhase * 0.1
      meshRef.current.position.y = keyPhase * 0.01
    } else if (movementType === 'repetition') {
      // Repetition lever movement
      meshRef.current.rotation.z = keyPhase * 0.05
    }
  })

  const getMaterialColor = (type: string) => {
    switch (type) {
      case 'maple': return '#f5deb3'
      case 'ebony': return '#555555'
      case 'ivory': return '#fffff0'
      case 'steel': return '#71797e'
      case 'felt': return '#8b4513'
      case 'brass': return '#b8860b'
      case 'rosewood': return '#654321'
      case 'spruce': return '#e6d7b3'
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
        {geometryType === 'coneGeometry' && <coneGeometry args={geometryArgs as any} />}
        {geometryType === 'sphereGeometry' && <sphereGeometry args={geometryArgs as any} />}
        
        {materialQuality === 'ultra' ? (
          <meshPhysicalMaterial
            color={materialColor}
            metalness={materialType === 'steel' || materialType === 'brass' ? metallic : 0.1}
            roughness={materialType === 'steel' ? roughness : materialType === 'felt' ? 0.8 : 0.4}
            anisotropy={anisotropy}
            clearcoat={materialType === 'ivory' ? 0.3 : 0.1}
            clearcoatRoughness={0.2}
            ior={1.5}
            wireframe={wireframe}
          />
        ) : (
          <meshStandardMaterial
            color={materialColor}
            metalness={materialType === 'steel' || materialType === 'brass' ? metallic : 0.1}
            roughness={materialType === 'steel' ? roughness : 0.4}
            wireframe={wireframe}
          />
        )}
      </mesh>
      
      {/* Technical outline */}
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
          opacity={outlineThickness * 0.15}
        />
      </mesh>
    </group>
  )
}

export function PianoAssembly() {
  const groupRef = useRef<Group>(null)
  const { explodeProgress } = useAssemblyStore()

  // Generate ultra-complex piano action components
  const pianoComponents = useMemo(() => {
    const components = []
    const componentCount = 264
    
    for (let i = 0; i < componentCount; i++) {
      const normalizedIndex = i / componentCount
      const keyNumber = Math.floor(normalizedIndex * 88) // 88 keys
      const keyPosition = (keyNumber - 44) * 0.024 // Standard key spacing
      
      let geometryType: any = 'boxGeometry'
      let geometryArgs: number[] = [0.1, 0.1, 0.1]
      let position: [number, number, number] = [keyPosition, 0, 0]
      let rotation: [number, number, number] = [0, 0, 0]
      let scale: [number, number, number] = [1, 1, 1]
      let materialType = 'maple'
      let isMoving = false
      let movementType = 'none'
      
      // Keys (88 keys)
      if (i < 88) {
        const isBlackKey = [1, 3, 6, 8, 10].includes(keyNumber % 12) && keyNumber % 12 !== 0
        
        if (isBlackKey) {
          // Black key
          geometryType = 'boxGeometry'
          geometryArgs = [0.015, 0.01, 0.09]
          position = [keyPosition + 0.012, 0.01, 0]
          materialType = 'ebony'
        } else {
          // White key
          geometryType = 'boxGeometry'
          geometryArgs = [0.022, 0.015, 0.15]
          position = [keyPosition, 0, 0]
          materialType = 'ivory'
        }
        isMoving = true
        movementType = 'key'
      }
      
      // Key frame and balance rail
      else if (i === 88) {
        // Balance rail
        geometryType = 'boxGeometry'
        geometryArgs = [2.2, 0.02, 0.03]
        position = [0, -0.01, 0.08]
        materialType = 'maple'
      } else if (i === 89) {
        // Front rail
        geometryType = 'boxGeometry'
        geometryArgs = [2.2, 0.02, 0.03]
        position = [0, -0.01, -0.05]
        materialType = 'maple'
      } else if (i >= 90 && i <= 177) {
        // Key pins (88 pins)
        const pinIndex = i - 90
        const pinKeyNumber = pinIndex
        const pinPosition = (pinKeyNumber - 44) * 0.024
        
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.002, 0.002, 0.025, 8]
        position = [pinPosition, -0.015, 0.08]
        materialType = 'steel'
      }
      
      // Action components for each key (simplified representation)
      else if (i >= 178 && i <= 265) {
        const actionIndex = i - 178
        const actionKeyNumber = Math.floor(actionIndex / 1) // One action per key
        const actionPosition = (actionKeyNumber - 44) * 0.024
        const componentType = actionIndex % 3
        
        if (componentType === 0) {
          // Wippen
          geometryType = 'boxGeometry'
          geometryArgs = [0.015, 0.003, 0.08]
          position = [actionPosition, 0.03, 0.06]
          materialType = 'maple'
          isMoving = true
          movementType = 'key'
        } else if (componentType === 1) {
          // Jack
          geometryType = 'boxGeometry'
          geometryArgs = [0.003, 0.003, 0.04]
          position = [actionPosition, 0.05, 0.08]
          materialType = 'maple'
          isMoving = true
          movementType = 'escapement'
        } else if (componentType === 2) {
          // Repetition lever
          geometryType = 'boxGeometry'
          geometryArgs = [0.008, 0.002, 0.03]
          position = [actionPosition, 0.06, 0.09]
          materialType = 'maple'
          isMoving = true
          movementType = 'repetition'
        }
      }
      
      // Hammers (88 hammers)
      else if (i >= 266 && i <= 353) {
        const hammerIndex = i - 266
        const hammerKeyNumber = hammerIndex
        const hammerPosition = (hammerKeyNumber - 44) * 0.024
        
        geometryType = 'boxGeometry'
        geometryArgs = [0.008, 0.025, 0.015]
        position = [hammerPosition, 0.08, 0.15]
        rotation = [0, 0, -0.3]
        materialType = 'maple'
        isMoving = true
        movementType = 'hammer'
      }
      
      // Hammer shanks (88 shanks)
      else if (i >= 354 && i <= 441) {
        const shankIndex = i - 354
        const shankKeyNumber = shankIndex
        const shankPosition = (shankKeyNumber - 44) * 0.024
        
        geometryType = 'boxGeometry'
        geometryArgs = [0.003, 0.04, 0.006]
        position = [shankPosition, 0.06, 0.12]
        rotation = [0.2, 0, 0]
        materialType = 'maple'
        isMoving = true
        movementType = 'hammer'
      }
      
      // Hammer heads (88 heads)
      else if (i >= 442 && i <= 529) {
        const headIndex = i - 442
        const headKeyNumber = headIndex
        const headPosition = (headKeyNumber - 44) * 0.024
        
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.008, 0.008, 0.015, 16]
        position = [headPosition, 0.09, 0.18]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'felt'
        isMoving = true
        movementType = 'hammer'
      }
      
      // Dampers (88 dampers)
      else if (i >= 530 && i <= 617) {
        const damperIndex = i - 530
        const damperKeyNumber = damperIndex
        const damperPosition = (damperKeyNumber - 44) * 0.024
        
        geometryType = 'boxGeometry'
        geometryArgs = [0.01, 0.02, 0.005]
        position = [damperPosition, 0.12, 0.22]
        materialType = 'felt'
        isMoving = true
        movementType = 'damper'
      }
      
      // Damper wires (88 wires)
      else if (i >= 618 && i <= 705) {
        const wireIndex = i - 618
        const wireKeyNumber = wireIndex
        const wirePosition = (wireKeyNumber - 44) * 0.024
        
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.0005, 0.0005, 0.08, 6]
        position = [wirePosition, 0.08, 0.18]
        materialType = 'steel'
        isMoving = true
        movementType = 'damper'
      }
      
      // Damper lift rod
      else if (i === 706) {
        geometryType = 'boxGeometry'
        geometryArgs = [2.2, 0.01, 0.01]
        position = [0, 0.15, 0.2]
        materialType = 'steel'
      }
      
      // Strings (simplified representation - 88 strings)
      else if (i >= 707 && i <= 794) {
        const stringIndex = i - 707
        const stringKeyNumber = stringIndex
        const stringPosition = (stringKeyNumber - 44) * 0.024
        
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.001, 0.001, 1.5, 6]
        position = [stringPosition, 0.18, 0.5]
        rotation = [0, Math.PI / 2, 0]
        materialType = 'steel'
      }
      
      // Soundboard
      else if (i === 795) {
        geometryType = 'boxGeometry'
        geometryArgs = [2.5, 0.03, 1.8]
        position = [0, 0.25, 0.5]
        materialType = 'spruce'
      }
      
      // Bridge
      else if (i === 796) {
        geometryType = 'boxGeometry'
        geometryArgs = [2.2, 0.02, 0.05]
        position = [0, 0.27, 0.5]
        materialType = 'maple'
      }
      
      // Cast iron plate
      else if (i === 797) {
        geometryType = 'boxGeometry'
        geometryArgs = [2.3, 0.04, 1.6]
        position = [0, 0.22, 0.5]
        materialType = 'steel'
      }
      
      // Tuning pins (simplified - 88 pins)
      else if (i >= 798 && i <= 885) {
        const pinIndex = i - 798
        const pinKeyNumber = pinIndex
        const pinPosition = (pinKeyNumber - 44) * 0.024
        
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.003, 0.003, 0.02, 8]
        position = [pinPosition, 0.2, 0.3]
        materialType = 'steel'
      }
      
      // Agraffes and bridge pins (simplified)
      else if (i >= 886 && i <= 973) {
        const agraffeIndex = i - 886
        const agraffeKeyNumber = agraffeIndex
        const agraffePosition = (agraffeKeyNumber - 44) * 0.024
        
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.002, 0.002, 0.01, 6]
        position = [agraffePosition, 0.28, 0.5]
        materialType = 'brass'
      }
      
      // Pedal system
      else if (i === 974) {
        // Sustain pedal
        geometryType = 'boxGeometry'
        geometryArgs = [0.04, 0.01, 0.08]
        position = [0, -0.05, -0.3]
        materialType = 'brass'
      } else if (i === 975) {
        // Sostenuto pedal
        geometryType = 'boxGeometry'
        geometryArgs = [0.04, 0.01, 0.08]
        position = [-0.1, -0.05, -0.3]
        materialType = 'brass'
      } else if (i === 976) {
        // Una corda pedal
        geometryType = 'boxGeometry'
        geometryArgs = [0.04, 0.01, 0.08]
        position = [0.1, -0.05, -0.3]
        materialType = 'brass'
      }
      
      // Pedal rods
      else if (i >= 977 && i <= 979) {
        const rodIndex = i - 977
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.005, 0.005, 0.3, 8]
        position = [rodIndex * 0.1 - 0.1, 0.05, -0.25]
        materialType = 'steel'
      }
      
      // Lid and case components
      else if (i === 980) {
        // Lid
        geometryType = 'boxGeometry'
        geometryArgs = [2.8, 0.04, 2.0]
        position = [0, 0.5, 0.5]
        rotation = [0.3, 0, 0]
        materialType = 'rosewood'
      } else if (i === 981) {
        // Prop stick
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.01, 0.01, 0.8, 8]
        position = [1.2, 0.2, 0.3]
        rotation = [0.5, 0, 0]
        materialType = 'maple'
      } else if (i === 982) {
        // Music desk
        geometryType = 'boxGeometry'
        geometryArgs = [0.8, 0.01, 0.4]
        position = [0, 0.35, -0.1]
        rotation = [0.1, 0, 0]
        materialType = 'rosewood'
      }
      
      // Case sides
      else if (i === 983) {
        // Left side
        geometryType = 'boxGeometry'
        geometryArgs = [0.04, 0.6, 2.2]
        position = [-1.4, 0, 0.5]
        materialType = 'rosewood'
      } else if (i === 984) {
        // Right side
        geometryType = 'boxGeometry'
        geometryArgs = [0.04, 0.6, 2.2]
        position = [1.4, 0, 0.5]
        materialType = 'rosewood'
      } else if (i === 985) {
        // Back
        geometryType = 'boxGeometry'
        geometryArgs = [2.8, 0.6, 0.04]
        position = [0, 0, 1.5]
        materialType = 'rosewood'
      }
      
      // Legs and pedal box
      else if (i >= 986 && i <= 989) {
        const legIndex = i - 986
        const legX = legIndex % 2 === 0 ? -1.2 : 1.2
        const legZ = legIndex < 2 ? -0.8 : 1.2
        
        geometryType = 'boxGeometry'
        geometryArgs = [0.08, 0.6, 0.08]
        position = [legX, -0.4, legZ]
        materialType = 'rosewood'
      } else if (i === 990) {
        // Pedal box
        geometryType = 'boxGeometry'
        geometryArgs = [0.4, 0.08, 0.2]
        position = [0, -0.35, -0.3]
        materialType = 'rosewood'
      }
      
      // Additional decorative and structural components
      else {
        // Decorative moldings and details
        geometryType = 'boxGeometry'
        geometryArgs = [0.02, 0.02, 0.1]
        const detailAngle = (i - 991) * Math.PI / 20
        const detailRadius = 1.3
        position = [Math.cos(detailAngle) * detailRadius, 0.3, Math.sin(detailAngle) * detailRadius + 0.5]
        materialType = 'brass'
      }
      
      components.push({
        id: `piano-component-${i}`,
        geometryType,
        geometryArgs,
        position,
        rotation,
        scale,
        name: `Piano Component ${i + 1}`,
        materialType,
        isMoving,
        movementType,
        keyIndex: keyNumber
      })
    }
    
    return components
  }, [])

  return (
    <group ref={groupRef}>
      {pianoComponents.map((component) => (
        <PianoComponent
          key={component.id}
          geometryType={component.geometryType}
          geometryArgs={component.geometryArgs}
          position={component.position}
          rotation={component.rotation}
          scale={component.scale}
          name={component.name}
          materialType={component.materialType}
          isMoving={component.isMoving}
          movementType={component.movementType}
          keyIndex={component.keyIndex}
        />
      ))}
    </group>
  )
}