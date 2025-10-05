'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

function ParticleAcceleratorComponent({ 
  geometryType, 
  geometryArgs, 
  position, 
  rotation, 
  scale, 
  name, 
  materialType = 'steel',
  isGlowing = false
}: {
  geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'coneGeometry' | 'sphereGeometry'
  geometryArgs: number[]
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  name: string
  materialType?: 'steel' | 'copper' | 'superconductor' | 'vacuum' | 'ceramic' | 'lead' | 'concrete'
  isGlowing?: boolean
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
    if (!meshRef.current || !isGlowing) return
    
    const time = state.clock.getElapsedTime()
    const intensity = (Math.sin(time * 3) + 1) * 0.5
    
    if (meshRef.current.material && 'emissive' in meshRef.current.material) {
      ;(meshRef.current.material as any).emissiveIntensity = intensity * 0.5
    }
  })

  const getMaterialColor = (type: string) => {
    switch (type) {
      case 'steel': return '#71797e'
      case 'copper': return '#b87333'
      case 'superconductor': return '#4169e1'
      case 'vacuum': return '#1a1a1a'
      case 'ceramic': return '#f5f5dc'
      case 'lead': return '#36454f'
      case 'concrete': return '#808080'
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
          metalness={materialType === 'vacuum' ? 0.1 : metallic}
          roughness={materialType === 'vacuum' ? 0.1 : roughness}
          emissive={isGlowing ? '#00ffff' : '#000000'}
          emissiveIntensity={isGlowing ? 0.5 : 0}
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

export function ParticleAcceleratorAssembly() {
  const components = useMemo(() => {
    const result = []
    
    // Main ring (simplified as torus segments)
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      result.push({
        id: `ring-segment-${i}`,
        geometryType: 'torusGeometry' as const,
        geometryArgs: [2.0, 0.1, 16, 4],
        position: [Math.cos(angle) * 2.0, 0, Math.sin(angle) * 2.0],
        rotation: [0, angle, 0],
        scale: [1, 1, 1],
        name: `Ring Segment ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Bending magnets
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      result.push({
        id: `bending-magnet-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.3, 0.2, 0.15],
        position: [Math.cos(angle) * 2.15, 0, Math.sin(angle) * 2.15],
        rotation: [0, angle + Math.PI / 2, 0],
        scale: [1, 1, 1],
        name: `Bending Magnet ${i + 1}`,
        materialType: 'superconductor' as const,
        isGlowing: true
      })
    }
    
    // Quadrupole magnets
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      result.push({
        id: `quadrupole-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.2, 0.15, 0.15],
        position: [Math.cos(angle) * 2.0, 0, Math.sin(angle) * 2.0],
        rotation: [0, angle, 0],
        scale: [1, 1, 1],
        name: `Quadrupole Magnet ${i + 1}`,
        materialType: 'superconductor' as const,
        isGlowing: true
      })
    }
    
    // RF cavities
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      result.push({
        id: `rf-cavity-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.25, 0.25, 0.4, 16],
        position: [Math.cos(angle) * 2.0, 0, Math.sin(angle) * 2.0],
        rotation: [Math.PI / 2, 0, 0],
        scale: [1, 1, 1],
        name: `RF Cavity ${i + 1}`,
        materialType: 'copper' as const,
        isGlowing: true
      })
    }
    
    // Vacuum chamber
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2
      result.push({
        id: `vacuum-chamber-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.08, 0.08, 0.3, 16],
        position: [Math.cos(angle) * 2.0, 0, Math.sin(angle) * 2.0],
        rotation: [Math.PI / 2, 0, angle],
        scale: [1, 1, 1],
        name: `Vacuum Chamber ${i + 1}`,
        materialType: 'vacuum' as const
      })
    }
    
    // Beam pipe connections
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2
      const nextAngle = ((i + 1) / 20) * Math.PI * 2
      const midX = (Math.cos(angle) + Math.cos(nextAngle)) * 1.0
      const midZ = (Math.sin(angle) + Math.sin(nextAngle)) * 1.0
      
      result.push({
        id: `beam-pipe-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.06, 0.06, 0.3],
        position: [midX, 0, midZ],
        rotation: [0, Math.atan2(Math.sin(nextAngle) - Math.sin(angle), Math.cos(nextAngle) - Math.cos(angle)), 0],
        scale: [1, 1, 1],
        name: `Beam Pipe ${i + 1}`,
        materialType: 'vacuum' as const
      })
    }
    
    // Injection line
    result.push({
      id: 'injection-line',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.1, 0.1, 1.5],
      position: [2.5, 0, 0],
      rotation: [0, 0, Math.PI / 2],
      scale: [1, 1, 1],
      name: 'Injection Line',
      materialType: 'vacuum' as const
    })
    
    // Extraction line
    result.push({
      id: 'extraction-line',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.1, 0.1, 1.5],
      position: [-2.5, 0, 0],
      rotation: [0, 0, Math.PI / 2],
      scale: [1, 1, 1],
      name: 'Extraction Line',
      materialType: 'vacuum' as const
    })
    
    // Injection kicker
    result.push({
      id: 'injection-kicker',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.2, 0.15, 0.1],
      position: [2.3, 0, 0.3],
      rotation: [0, Math.PI / 4, 0],
      scale: [1, 1, 1],
      name: 'Injection Kicker',
      materialType: 'ceramic' as const,
      isGlowing: true
    })
    
    // Extraction kicker
    result.push({
      id: 'extraction-kicker',
      geometryType: 'boxGeometry' as const,
      geometryArgs: [0.2, 0.15, 0.1],
      position: [-2.3, 0, 0.3],
      rotation: [0, -Math.PI / 4, 0],
      scale: [1, 1, 1],
      name: 'Extraction Kicker',
      materialType: 'ceramic' as const,
      isGlowing: true
    })
    
    // Beam position monitors
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      result.push({
        id: `bpm-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.06, 0.06, 0.08, 16],
        position: [Math.cos(angle) * 2.0, 0, Math.sin(angle) * 2.0],
        rotation: [Math.PI / 2, 0, 0],
        scale: [1, 1, 1],
        name: `Beam Position Monitor ${i + 1}`,
        materialType: 'ceramic' as const
      })
    }
    
    // Cryogenic support
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      result.push({
        id: `cryo-support-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.05, 0.3, 0.05],
        position: [Math.cos(angle) * 2.3, -0.2, Math.sin(angle) * 2.3],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Cryogenic Support ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Cryogenic lines
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      result.push({
        id: `cryo-line-${i}`,
        geometryType: 'cylinderGeometry' as const,
        geometryArgs: [0.02, 0.02, 0.5, 8],
        position: [Math.cos(angle) * 2.3, -0.1, Math.sin(angle) * 2.3],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Cryogenic Line ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Shielding walls
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      result.push({
        id: `shielding-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.3, 1.5, 0.2],
        position: [Math.cos(angle) * 2.8, 0, Math.sin(angle) * 2.8],
        rotation: [0, angle, 0],
        scale: [1, 1, 1],
        name: `Shielding Wall ${i + 1}`,
        materialType: 'concrete' as const
      })
    }
    
    // Control electronics
    for (let i = 0; i < 6; i++) {
      result.push({
        id: `electronics-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.4, 0.3, 0.2],
        position: [(i - 2.5) * 0.5, 1.0, 3.5],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Electronics Cabinet ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Power supplies
    for (let i = 0; i < 4; i++) {
      result.push({
        id: `power-supply-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.5, 0.4, 0.3],
        position: [(i - 1.5) * 0.6, 1.0, -3.5],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        name: `Power Supply ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    // Diagnostic screens
    for (let i = 0; i < 3; i++) {
      result.push({
        id: `screen-${i}`,
        geometryType: 'boxGeometry' as const,
        geometryArgs: [0.6, 0.4, 0.02],
        position: [0, 1.5, (i - 1) * 0.8],
        rotation: [0.1, 0, 0],
        scale: [1, 1, 1],
        name: `Diagnostic Screen ${i + 1}`,
        materialType: 'steel' as const
      })
    }
    
    return result
  }, [])

  return (
    <group>
      {components.map((component) => (
        <ParticleAcceleratorComponent
          key={component.id}
          geometryType={component.geometryType}
          geometryArgs={component.geometryArgs}
          position={component.position}
          rotation={component.rotation}
          scale={component.scale}
          name={component.name}
          materialType={component.materialType}
          isGlowing={component.isGlowing}
        />
      ))}
    </group>
  )
}