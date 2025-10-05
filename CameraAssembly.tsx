'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

// Vintage camera component with precise mechanical details
function CameraComponent({ 
  geometryType, 
  geometryArgs, 
  position, 
  rotation, 
  scale, 
  name, 
  materialType = 'brass',
  isMoving = false,
  movementType = 'none'
}: {
  geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'coneGeometry' | 'sphereGeometry'
  geometryArgs: number[]
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  name: string
  materialType?: 'brass' | 'steel' | 'glass' | 'leather' | 'aluminum' | 'copper' | 'chrome'
  isMoving?: boolean
  movementType?: 'none' | 'focus' | 'shutter' | 'aperture' | 'rangefinder'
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
    
    if (movementType === 'focus') {
      // Focus helicoid movement
      meshRef.current.position.x = Math.sin(time * 0.5) * 0.1
    } else if (movementType === 'shutter') {
      // Shutter blade movement
      meshRef.current.rotation.z = Math.sin(time * 2) * 0.3
    } else if (movementType === 'aperture') {
      // Aperture blade movement
      meshRef.current.rotation.z = Math.sin(time * 1.5) * 0.2
    } else if (movementType === 'rangefinder') {
      // Rangefinder prism movement
      meshRef.current.rotation.y = Math.sin(time * 0.8) * 0.1
    }
  })

  const getMaterialColor = (type: string) => {
    switch (type) {
      case 'brass': return '#b8860b'
      case 'steel': return '#71797e'
      case 'glass': return '#e6f3ff'
      case 'leather': return '#8b4513'
      case 'aluminum': return '#c0c0c0'
      case 'copper': return '#b87333'
      case 'chrome': return '#e8e8e8'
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
            metalness={materialType === 'glass' || materialType === 'leather' ? 0.1 : metallic}
            roughness={materialType === 'glass' ? 0.0 : materialType === 'leather' ? 0.8 : roughness}
            anisotropy={anisotropy}
            clearcoat={materialType === 'chrome' ? 1.0 : materialType === 'glass' ? 0.9 : 0.2}
            clearcoatRoughness={materialType === 'chrome' ? 0.0 : 0.1}
            ior={materialType === 'glass' ? 1.5 : 1.5}
            transmission={materialType === 'glass' ? 0.1 : 0.0}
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
          opacity={outlineThickness * 0.2}
        />
      </mesh>
    </group>
  )
}

export function CameraAssembly() {
  const groupRef = useRef<Group>(null)
  const { explodeProgress } = useAssemblyStore()

  // Generate complex vintage camera components
  const cameraComponents = useMemo(() => {
    const components = []
    const componentCount = 67
    
    for (let i = 0; i < componentCount; i++) {
      const normalizedIndex = i / componentCount
      const depth = (normalizedIndex - 0.5) * 4
      
      let geometryType: any = 'boxGeometry'
      let geometryArgs: number[] = [0.1, 0.1, 0.1]
      let position: [number, number, number] = [0, 0, depth]
      let rotation: [number, number, number] = [0, 0, 0]
      let scale: [number, number, number] = [1, 1, 1]
      let materialType = 'brass'
      let isMoving = false
      let movementType = 'none'
      
      // Camera body
      if (i === 0) {
        // Main body
        geometryType = 'boxGeometry'
        geometryArgs = [1.2, 0.8, 1.5]
        position = [0, 0, 0]
        materialType = 'steel'
      } else if (i === 1) {
        // Top cover
        geometryType = 'boxGeometry'
        geometryArgs = [1.2, 0.1, 1.5]
        position = [0, 0.45, 0]
        materialType = 'steel'
      } else if (i === 2) {
        // Bottom plate
        geometryType = 'boxGeometry'
        geometryArgs = [1.2, 0.05, 1.5]
        position = [0, -0.425, 0]
        materialType = 'steel'
      } else if (i === 3) {
        // Front plate
        geometryType = 'boxGeometry'
        geometryArgs = [1.2, 0.8, 0.1]
        position = [0, 0, 0.8]
        materialType = 'brass'
      } else if (i === 4) {
        // Rear door
        geometryType = 'boxGeometry'
        geometryArgs = [1.2, 0.8, 0.05]
        position = [0, 0, -0.775]
        materialType = 'steel'
      }
      
      // Rangefinder assembly
      else if (i === 5) {
        // Rangefinder housing
        geometryType = 'boxGeometry'
        geometryArgs = [0.4, 0.2, 0.6]
        position = [0.4, 0.35, 0.2]
        materialType = 'brass'
      } else if (i === 6) {
        // Rangefinder beam splitter
        geometryType = 'boxGeometry'
        geometryArgs = [0.15, 0.15, 0.02]
        position = [0.4, 0.35, 0.2]
        rotation = [Math.PI / 4, 0, 0]
        materialType = 'glass'
      } else if (i === 7) {
        // Rangefinder front window
        geometryType = 'boxGeometry'
        geometryArgs = [0.12, 0.12, 0.01]
        position = [0.4, 0.35, 0.5]
        materialType = 'glass'
      } else if (i === 8) {
        // Rangefinder eyepiece
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.08, 0.08, 0.15, 16]
        position = [0.4, 0.35, -0.1]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'brass'
      } else if (i === 9) {
        // Rangefinder prism
        geometryType = 'boxGeometry'
        geometryArgs = [0.08, 0.08, 0.08]
        position = [0.4, 0.35, 0.2]
        materialType = 'glass'
        isMoving = true
        movementType = 'rangefinder'
      }
      
      // Viewfinder
      else if (i === 10) {
        // Viewfinder housing
        geometryType = 'boxGeometry'
        geometryArgs = [0.3, 0.25, 0.4]
        position = [-0.4, 0.35, 0.1]
        materialType = 'brass'
      } else if (i === 11) {
        // Viewfinder front element
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.12, 0.12, 0.02, 16]
        position = [-0.4, 0.35, 0.3]
        materialType = 'glass'
      } else if (i === 12) {
        // Viewfinder rear element
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.1, 0.1, 0.02, 16]
        position = [-0.4, 0.35, -0.1]
        materialType = 'glass'
      }
      
      // Lens mount and helicoid
      else if (i === 13) {
        // Lens mount flange
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.5, 0.5, 0.05, 32]
        position = [0, 0, 0.85]
        materialType = 'brass'
      } else if (i === 14) {
        // Helicoid outer ring
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.48, 0.48, 0.3, 32]
        position = [0, 0, 1.0]
        materialType = 'brass'
        isMoving = true
        movementType = 'focus'
      } else if (i === 15) {
        // Helicoid inner ring
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.45, 0.45, 0.25, 32]
        position = [0, 0, 1.0]
        materialType = 'steel'
        isMoving = true
        movementType = 'focus'
      }
      
      // Lens elements
      else if (i === 16) {
        // Front element
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.4, 0.4, 0.08, 32]
        position = [0, 0, 1.3]
        materialType = 'glass'
      } else if (i === 17) {
        // Front retaining ring
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.42, 0.42, 0.03, 32]
        position = [0, 0, 1.35]
        materialType = 'brass'
      } else if (i === 18) {
        // Second element
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.38, 0.38, 0.06, 32]
        position = [0, 0, 1.45]
        materialType = 'glass'
      } else if (i === 19) {
        // Aperture assembly
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.35, 0.35, 0.08, 32]
        position = [0, 0, 1.55]
        materialType = 'steel'
      } else if (i >= 20 && i <= 25) {
        // Aperture blades
        const bladeIndex = i - 20
        geometryType = 'boxGeometry'
        geometryArgs = [0.15, 0.02, 0.06]
        const bladeAngle = bladeIndex * Math.PI / 3
        position = [Math.cos(bladeAngle) * 0.2, 0, 1.55]
        rotation = [0, 0, bladeAngle]
        materialType = 'steel'
        isMoving = true
        movementType = 'aperture'
      } else if (i === 26) {
        // Rear element group
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.32, 0.32, 0.1, 32]
        position = [0, 0, 1.65]
        materialType = 'glass'
      } else if (i === 27) {
        // Rear retaining ring
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.34, 0.34, 0.03, 32]
        position = [0, 0, 1.7]
        materialType = 'brass'
      }
      
      // Leaf shutter assembly
      else if (i === 28) {
        // Shutter housing
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.38, 0.38, 0.12, 32]
        position = [0, 0, 1.5]
        materialType = 'steel'
      } else if (i >= 29 && i <= 34) {
        // Shutter blades
        const shutterIndex = i - 29
        geometryType = 'boxGeometry'
        geometryArgs = [0.2, 0.01, 0.08]
        const shutterAngle = shutterIndex * Math.PI / 3
        position = [Math.cos(shutterAngle) * 0.25, 0, 1.5]
        rotation = [0, 0, shutterAngle]
        materialType = 'steel'
        isMoving = true
        movementType = 'shutter'
      } else if (i === 35) {
        // Shutter cocking lever
        geometryType = 'boxGeometry'
        geometryArgs = [0.05, 0.02, 0.15]
        position = [0.4, 0, 1.5]
        materialType = 'steel'
      }
      
      // Film transport
      else if (i === 36) {
        // Film chamber
        geometryType = 'boxGeometry'
        geometryArgs = [1.0, 0.6, 0.8]
        position = [0, 0, -0.2]
        materialType = 'steel'
      } else if (i === 37) {
        // Film pressure plate
        geometryType = 'boxGeometry'
        geometryArgs = [0.95, 0.55, 0.02]
        position = [0, 0, -0.2]
        materialType = 'steel'
      } else if (i === 38) {
        // Film guide rails
        geometryType = 'boxGeometry'
        geometryArgs = [0.02, 0.5, 0.7]
        position = [0.45, 0, -0.2]
        materialType = 'steel'
      } else if (i === 39) {
        // Film guide rails (other side)
        geometryType = 'boxGeometry'
        geometryArgs = [0.02, 0.5, 0.7]
        position = [-0.45, 0, -0.2]
        materialType = 'steel'
      }
      
      // Take-up spool
      else if (i === 40) {
        // Spool core
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.15, 0.15, 0.3, 16]
        position = [0.3, 0, -0.2]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'steel'
      } else if (i === 41) {
        // Spool flanges
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.2, 0.2, 0.02, 16]
        position = [0.3, 0.15, -0.2]
        materialType = 'steel'
      } else if (i === 42) {
        // Spool flanges (bottom)
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.2, 0.2, 0.02, 16]
        position = [0.3, -0.15, -0.2]
        materialType = 'steel'
      }
      
      // Supply spool
      else if (i === 43) {
        // Supply spool core
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.15, 0.15, 0.3, 16]
        position = [-0.3, 0, -0.2]
        rotation = [Math.PI / 2, 0, 0]
        materialType = 'steel'
      } else if (i === 44) {
        // Supply spool flanges
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.2, 0.2, 0.02, 16]
        position = [-0.3, 0.15, -0.2]
        materialType = 'steel'
      } else if (i === 45) {
        // Supply spool flanges (bottom)
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.2, 0.2, 0.02, 16]
        position = [-0.3, -0.15, -0.2]
        materialType = 'steel'
      }
      
      // Advance mechanism
      else if (i === 46) {
        // Advance knob
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.12, 0.12, 0.15, 16]
        position = [0.5, 0, 0.3]
        materialType = 'brass'
      } else if (i === 47) {
        // Advance shaft
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.03, 0.03, 0.4, 8]
        position = [0.5, 0, 0.1]
        materialType = 'steel'
      } else if (i === 48) {
        // Advance gear
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.08, 0.08, 0.04, 16]
        position = [0.5, 0, -0.1]
        materialType = 'steel'
      }
      
      // Shutter speed dial
      else if (i === 49) {
        // Speed dial base
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.15, 0.15, 0.02, 32]
        position = [-0.3, 0.45, 0.2]
        materialType = 'brass'
      } else if (i === 50) {
        // Speed dial
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.12, 0.12, 0.03, 32]
        position = [-0.3, 0.48, 0.2]
        materialType = 'brass'
      } else if (i >= 51 && i <= 58) {
        // Speed markings
        const markingIndex = i - 51
        geometryType = 'boxGeometry'
        geometryArgs = [0.02, 0.01, 0.02]
        const markingAngle = markingIndex * Math.PI / 4
        position = [-0.3 + Math.cos(markingAngle) * 0.1, 0.48, 0.2 + Math.sin(markingAngle) * 0.1]
        materialType = 'copper'
      }
      
      // Aperture ring
      else if (i === 59) {
        // Aperture ring base
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.45, 0.45, 0.02, 32]
        position = [0, 0, 1.4]
        materialType = 'brass'
      } else if (i === 60) {
        // Aperture ring
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.42, 0.42, 0.03, 32]
        position = [0, 0, 1.42]
        materialType = 'brass'
      } else if (i >= 61 && i <= 64) {
        // Aperture markings
        const markingIndex = i - 61
        geometryType = 'boxGeometry'
        geometryArgs = [0.015, 0.01, 0.015]
        const markingAngle = markingIndex * Math.PI / 2
        position = [Math.cos(markingAngle) * 0.38, 1.42, Math.sin(markingAngle) * 0.38]
        materialType = 'copper'
      }
      
      // Focus ring
      else if (i === 65) {
        // Focus ring
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.48, 0.48, 0.04, 32]
        position = [0, 0, 1.25]
        materialType = 'aluminum'
      } else if (i === 66) {
        // Focus markings
        geometryType = 'boxGeometry'
        geometryArgs = [0.3, 0.01, 0.02]
        position = [0, 1.25, 0]
        materialType = 'copper'
      }
      
      components.push({
        id: `camera-component-${i}`,
        geometryType,
        geometryArgs,
        position,
        rotation,
        scale,
        name: `Camera Component ${i + 1}`,
        materialType,
        isMoving,
        movementType
      })
    }
    
    return components
  }, [])

  return (
    <group ref={groupRef}>
      {cameraComponents.map((component) => (
        <CameraComponent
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
        />
      ))}
    </group>
  )
}