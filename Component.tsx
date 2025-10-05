'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

interface ComponentProps {
  id: string
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  color: string
  name: string
  type: string
  index: number
  totalComponents: number
  explodeProgress: number
  materialQuality: 'basic' | 'standard' | 'premium' | 'ultra'
  metallic: number
  roughness: number
  anisotropy: number
  wireframe: boolean
  showLabels: boolean
  showAnnotations: boolean
}

export function Component({
  id,
  position,
  rotation,
  scale,
  color,
  name,
  type,
  index,
  totalComponents,
  explodeProgress,
  materialQuality,
  metallic,
  roughness,
  anisotropy,
  wireframe,
  showLabels,
  showAnnotations
}: ComponentProps) {
  const meshRef = useRef<Mesh>(null)
  const { 
    lineColor,
    outlineThickness,
    selectedComponent,
    hoveredComponent,
    setSelectedComponent,
    setHoveredComponent,
    componentHighlightColor,
    displayMode,
    renderMode
  } = useAssemblyStore()

  // Calculate explode offset
  const explodeOffset = useMemo(() => {
    const baseOffset = index * 0.15
    const randomOffset = {
      x: (Math.random() - 0.5) * 0.5,
      y: (Math.random() - 0.5) * 0.3,
      z: baseOffset
    }
    
    return {
      x: randomOffset.x * explodeProgress,
      y: randomOffset.y * explodeProgress,
      z: randomOffset.z * explodeProgress
    }
  }, [index, explodeProgress])

  // Calculate explode rotation
  const explodeRotation = useMemo(() => {
    if (explodeProgress > 0) {
      return {
        x: (Math.random() - 0.5) * explodeProgress * 0.2,
        y: (Math.random() - 0.5) * explodeProgress * 0.2,
        z: (Math.random() - 0.5) * explodeProgress * 0.1
      }
    }
    return { x: 0, y: 0, z: 0 }
  }, [explodeProgress])

  // Get material properties based on render mode
  const getMaterialProperties = () => {
    const baseProps = {
      color: color,
      metalness: metallic,
      roughness: roughness,
      anisotropy: anisotropy,
      wireframe: wireframe
    }

    switch (renderMode) {
      case 'depth':
        return { ...baseProps, color: '#ffffff' }
      case 'normal':
        return { ...baseProps, color: '#ff6b6b' }
      case 'metalness':
        return { ...baseProps, color: metallic > 0.5 ? '#ffffff' : '#000000' }
      case 'physical':
        return { 
          ...baseProps, 
          clearcoat: materialQuality === 'ultra' ? 1 : 0.3,
          clearcoatRoughness: 0.1
        }
      default:
        return baseProps
    }
  }

  // Handle component interaction
  const handleClick = () => {
    setSelectedComponent(selectedComponent === id ? null : id)
  }

  const handlePointerOver = () => {
    setHoveredComponent(id)
  }

  const handlePointerOut = () => {
    setHoveredComponent(null)
  }

  // Check if component is selected or hovered
  const isSelected = selectedComponent === id
  const isHovered = hoveredComponent === id

  // Apply highlight if selected or hovered
  const finalColor = isSelected ? componentHighlightColor : 
                     isHovered ? '#ffffff' : color

  // Get geometry based on component type
  const getGeometry = () => {
    switch (type) {
      case 'bearing':
      case 'sensor':
      case 'electrical':
        return <sphereGeometry args={[1, 16, 16]} />
      case 'structural':
      case 'mechanical':
        return <boxGeometry args={[1, 1, 1]} />
      case 'linear':
      case 'drive':
      case 'fastener':
        return <cylinderGeometry args={[0.5, 0.5, 1, 16]} />
      case 'rotary':
        return <torusGeometry args={[0.7, 0.3, 8, 16]} />
      case 'nozzle':
        return <coneGeometry args={[0.5, 1, 8]} />
      default:
        return <boxGeometry args={[1, 1, 1]} />
    }
  }

  return (
    <group
      position={[
        position[0] + explodeOffset.x,
        position[1] + explodeOffset.y,
        position[2] + explodeOffset.z
      ]}
      rotation={[
        rotation[0] + explodeRotation.x,
        rotation[1] + explodeRotation.y,
        rotation[2] + explodeRotation.z
      ]}
      scale={scale}
      userData={{ id, name, type }}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <mesh 
        ref={meshRef}
        castShadow 
        receiveShadow
      >
        {getGeometry()}
        <meshStandardMaterial
          {...getMaterialProperties()}
          color={finalColor}
          transparent={displayMode === 'transparent'}
          opacity={displayMode === 'transparent' ? 0.7 : 1}
        />
      </mesh>
      
      {/* Wireframe overlay */}
      {!wireframe && outlineThickness > 0 && (
        <mesh>
          {getGeometry()}
          <meshBasicMaterial 
            color={lineColor}
            wireframe={true}
            transparent={true}
            opacity={outlineThickness * 0.2}
          />
        </mesh>
      )}
      
      {/* Component label */}
      {showLabels && (
        <sprite
          position={[0, scale[1] + 0.5, 0]}
          scale={[0.5, 0.25, 1]}
        >
          <spriteMaterial
            color={isSelected ? componentHighlightColor : '#ffffff'}
            transparent={true}
            opacity={0.8}
          />
        </sprite>
      )}
      
      {/* Component annotation */}
      {showAnnotations && (
        <line>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([0, 0, 0, 0, 1, 0])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.5} />
        </line>
      )}
    </group>
  )
}