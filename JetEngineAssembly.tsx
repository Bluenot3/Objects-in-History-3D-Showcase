'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'

// Aerospace component with high-precision geometry
function JetEngineComponent({ 
  geometryType, 
  geometryArgs, 
  position, 
  rotation, 
  scale, 
  name, 
  materialType = 'titanium',
  isRotating = false,
  rotationAxis = 'y',
  rotationSpeed = 1
}: {
  geometryType: 'cylinderGeometry' | 'boxGeometry' | 'torusGeometry' | 'coneGeometry' | 'sphereGeometry'
  geometryArgs: number[]
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  name: string
  materialType?: 'titanium' | 'inconel' | 'ceramic' | 'composite' | 'steel' | 'aluminum' | 'nickel'
  isRotating?: boolean
  rotationAxis?: 'x' | 'y' | 'z'
  rotationSpeed?: number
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

  // Animate rotating components
  useFrame((state, delta) => {
    if (!meshRef.current || !isRotating) return
    
    const speed = rotationSpeed * delta * 2
    if (rotationAxis === 'x') {
      meshRef.current.rotation.x += speed
    } else if (rotationAxis === 'y') {
      meshRef.current.rotation.y += speed
    } else if (rotationAxis === 'z') {
      meshRef.current.rotation.z += speed
    }
  })

  const getMaterialColor = (type: string) => {
    switch (type) {
      case 'titanium': return '#878681'
      case 'inconel': return '#4a4a4a'
      case 'ceramic': return '#f5f5dc'
      case 'composite': return '#2f4f4f'
      case 'steel': return '#71797e'
      case 'aluminum': return '#c0c0c0'
      case 'nickel': return '#e6e6fa'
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
            metalness={materialType === 'ceramic' ? 0.1 : metallic}
            roughness={materialType === 'ceramic' ? 0.8 : roughness}
            anisotropy={anisotropy}
            clearcoat={materialType === 'ceramic' ? 0.8 : 0.2}
            clearcoatRoughness={0.1}
            ior={materialType === 'ceramic' ? 2.2 : 1.5}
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
          opacity={outlineThickness * 0.15}
        />
      </mesh>
    </group>
  )
}

export function JetEngineAssembly() {
  const groupRef = useRef<Group>(null)
  const { explodeProgress } = useAssemblyStore()

  // Generate complex jet engine components
  const engineComponents = useMemo(() => {
    const components = []
    const componentCount = 89
    
    for (let i = 0; i < componentCount; i++) {
      const normalizedIndex = i / componentCount
      const axialPosition = (normalizedIndex - 0.5) * 8
      
      let geometryType: any = 'cylinderGeometry'
      let geometryArgs: number[] = [0.1, 0.1, 0.1, 32]
      let position: [number, number, number] = [axialPosition, 0, 0]
      let rotation: [number, number, number] = [0, 0, 0]
      let scale: [number, number, number] = [1, 1, 1]
      let materialType = 'titanium'
      let isRotating = false
      let rotationAxis = 'x'
      let rotationSpeed = 1
      
      // Fan and intake
      if (i === 0) {
        // Intake lip
        geometryType = 'torusGeometry'
        geometryArgs = [1.5, 0.1, 32, 8]
        position = [-3.8, 0, 0]
        rotation = [0, 0, Math.PI / 2]
        materialType = 'titanium'
      } else if (i === 1) {
        // Intake spinner
        geometryType = 'coneGeometry'
        geometryArgs = [0.3, 0.8, 16]
        position = [-3.5, 0, 0]
        rotation = [0, 0, Math.PI / 2]
        materialType = 'composite'
      } else if (i >= 2 && i <= 6) {
        // Fan blades
        const bladeIndex = i - 2
        geometryType = 'boxGeometry'
        geometryArgs = [0.02, 0.8, 0.15]
        const bladeAngle = bladeIndex * Math.PI * 2 / 5
        position = [-3.0, Math.cos(bladeAngle) * 0.6, Math.sin(bladeAngle) * 0.6]
        rotation = [bladeAngle, 0, 0]
        materialType = 'titanium'
        isRotating = true
        rotationAxis = 'x'
        rotationSpeed = 2
      } else if (i === 7) {
        // Fan hub
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.2, 0.2, 0.3, 16]
        position = [-3.0, 0, 0]
        rotation = [0, 0, Math.PI / 2]
        materialType = 'titanium'
        isRotating = true
        rotationAxis = 'x'
        rotationSpeed = 2
      }
      
      // Low pressure compressor
      else if (i >= 8 && i <= 20) {
        const lpcIndex = i - 8
        const stageIndex = Math.floor(lpcIndex / 3)
        const bladeType = lpcIndex % 3
        
        geometryType = 'boxGeometry'
        const radius = 0.7 - stageIndex * 0.05
        const bladeAngle = bladeType * Math.PI * 2 / 3
        
        if (bladeType === 0) {
          // Rotor blades
          geometryArgs = [0.015, radius * 1.8, 0.08]
          position = [-2.5 + stageIndex * 0.3, Math.cos(bladeAngle) * radius, Math.sin(bladeAngle) * radius]
          rotation = [bladeAngle, 0, 0]
          materialType = 'titanium'
          isRotating = true
          rotationAxis = 'x'
          rotationSpeed = 2.5 - stageIndex * 0.2
        } else {
          // Stator vanes
          geometryArgs = [0.012, radius * 1.6, 0.06]
          position = [-2.35 + stageIndex * 0.3, Math.cos(bladeAngle) * radius, Math.sin(bladeAngle) * radius]
          rotation = [bladeAngle + Math.PI / 6, 0, 0]
          materialType = 'steel'
        }
      }
      
      // High pressure compressor
      else if (i >= 21 && i <= 35) {
        const hpcIndex = i - 21
        const stageIndex = Math.floor(hpcIndex / 3)
        const bladeType = hpcIndex % 3
        
        geometryType = 'boxGeometry'
        const radius = 0.5 - stageIndex * 0.03
        const bladeAngle = bladeType * Math.PI * 2 / 3
        
        if (bladeType === 0) {
          // HPC rotor blades
          geometryArgs = [0.01, radius * 1.6, 0.05]
          position = [-0.5 + stageIndex * 0.2, Math.cos(bladeAngle) * radius, Math.sin(bladeAngle) * radius]
          rotation = [bladeAngle, 0, 0]
          materialType = 'inconel'
          isRotating = true
          rotationAxis = 'x'
          rotationSpeed = 4 - stageIndex * 0.3
        } else {
          // HPC stator vanes
          geometryArgs = [0.008, radius * 1.4, 0.04]
          position = [-0.4 + stageIndex * 0.2, Math.cos(bladeAngle) * radius, Math.sin(bladeAngle) * radius]
          rotation = [bladeAngle + Math.PI / 8, 0, 0]
          materialType = 'inconel'
        }
      }
      
      // Combustion chamber
      else if (i === 36) {
        // Combustor outer casing
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.4, 0.4, 1.2, 32]
        position = [0.8, 0, 0]
        rotation = [0, 0, Math.PI / 2]
        materialType = 'inconel'
      } else if (i >= 37 && i <= 44) {
        // Fuel injectors
        const injectorIndex = i - 37
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.02, 0.02, 0.15, 8]
        const injectorAngle = injectorIndex * Math.PI / 4
        position = [0.8, Math.cos(injectorAngle) * 0.35, Math.sin(injectorAngle) * 0.35]
        materialType = 'steel'
      } else if (i >= 45 && i <= 48) {
        // Flame holders
        const flameIndex = i - 45
        geometryType = 'torusGeometry'
        geometryArgs = [0.15, 0.02, 8, 4]
        position = [0.8, (flameIndex - 1.5) * 0.2, 0]
        rotation = [0, 0, Math.PI / 2]
        materialType = 'ceramic'
      }
      
      // High pressure turbine
      else if (i >= 49 && i <= 56) {
        const hptIndex = i - 49
        const bladeType = hptIndex % 2
        
        geometryType = 'boxGeometry'
        const radius = 0.35 - Math.floor(hptIndex / 2) * 0.03
        const bladeAngle = bladeType * Math.PI
        
        if (bladeType === 0) {
          // HPT rotor blades
          geometryArgs = [0.008, radius * 1.4, 0.04]
          position = [1.5 + Math.floor(hptIndex / 2) * 0.15, Math.cos(bladeAngle) * radius, Math.sin(bladeAngle) * radius]
          rotation = [bladeAngle, 0, 0]
          materialType = 'inconel'
          isRotating = true
          rotationAxis = 'x'
          rotationSpeed = 6
        } else {
          // HPT nozzle guide vanes
          geometryArgs = [0.006, radius * 1.2, 0.03]
          position = [1.42 + Math.floor(hptIndex / 2) * 0.15, Math.cos(bladeAngle) * radius, Math.sin(bladeAngle) * radius]
          rotation = [bladeAngle + Math.PI / 12, 0, 0]
          materialType = 'ceramic'
        }
      }
      
      // Low pressure turbine
      else if (i >= 57 && i <= 68) {
        const lptIndex = i - 57
        const stageIndex = Math.floor(lptIndex / 3)
        const bladeType = lptIndex % 3
        
        geometryType = 'boxGeometry'
        const radius = 0.45 - stageIndex * 0.04
        const bladeAngle = bladeType * Math.PI * 2 / 3
        
        if (bladeType === 0) {
          // LPT rotor blades
          geometryArgs = [0.01, radius * 1.5, 0.05]
          position = [2.2 + stageIndex * 0.2, Math.cos(bladeAngle) * radius, Math.sin(bladeAngle) * radius]
          rotation = [bladeAngle, 0, 0]
          materialType = 'inconel'
          isRotating = true
          rotationAxis = 'x'
          rotationSpeed = 3
        } else {
          // LPT stator vanes
          geometryArgs = [0.008, radius * 1.3, 0.04]
          position = [2.12 + stageIndex * 0.2, Math.cos(bladeAngle) * radius, Math.sin(bladeAngle) * radius]
          rotation = [bladeAngle + Math.PI / 10, 0, 0]
          materialType = 'steel'
        }
      }
      
      // Exhaust nozzle
      else if (i === 69) {
        // Convergent nozzle
        geometryType = 'coneGeometry'
        geometryArgs = [0.3, 0.5, 32]
        position = [3.5, 0, 0]
        rotation = [0, 0, Math.PI / 2]
        materialType = 'titanium'
      } else if (i === 70) {
        // Divergent nozzle (afterburner)
        geometryType = 'coneGeometry'
        geometryArgs = [0.5, 0.3, 32]
        position = [4.0, 0, 0]
        rotation = [0, 0, -Math.PI / 2]
        materialType = 'inconel'
      } else if (i === 71) {
        // Exhaust cone
        geometryType = 'coneGeometry'
        geometryArgs = [0.15, 0.8, 16]
        position = [3.2, 0, 0]
        rotation = [0, 0, Math.PI / 2]
        materialType = 'titanium'
      }
      
      // Bypass duct and fan frame
      else if (i === 72) {
        // Bypass duct outer wall
        geometryType = 'cylinderGeometry'
        geometryArgs = [1.2, 1.2, 6, 32]
        position = [0, 0, 0]
        rotation = [0, 0, Math.PI / 2]
        materialType = 'composite'
      } else if (i === 73) {
        // Bypass duct inner wall
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.8, 0.8, 6, 32]
        position = [0, 0, 0]
        rotation = [0, 0, Math.PI / 2]
        materialType = 'titanium'
      } else if (i >= 74 && i <= 78) {
        // Bypass struts
        const strutIndex = i - 74
        geometryType = 'boxGeometry'
        geometryArgs = [0.05, 0.8, 0.08]
        const strutAngle = strutIndex * Math.PI * 2 / 5
        position = [-1.5, Math.cos(strutAngle) * 1.0, Math.sin(strutAngle) * 1.0]
        rotation = [0, strutAngle, 0]
        materialType = 'titanium'
      }
      
      // Gearbox and accessories
      else if (i === 79) {
        // Accessory gearbox
        geometryType = 'boxGeometry'
        geometryArgs = [0.3, 0.4, 0.2]
        position = [0, -1.5, 0]
        materialType = 'aluminum'
      } else if (i >= 80 && i <= 83) {
        // Oil lines
        const oilIndex = i - 80
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.01, 0.01, 2, 8]
        position = [oilIndex * 0.5 - 1.5, -1.3, 0.2]
        materialType = 'steel'
      } else if (i >= 84 && i <= 86) {
        // Fuel lines
        const fuelIndex = i - 84
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.008, 0.008, 1.5, 8]
        position = [fuelIndex * 0.6 - 0.6, -1.3, -0.2]
        materialType = 'steel'
      }
      
      // Sensors and instrumentation
      else {
        // Temperature and pressure sensors
        geometryType = 'cylinderGeometry'
        geometryArgs = [0.005, 0.005, 0.02, 8]
        const sensorAngle = (i - 87) * Math.PI / 2
        const sensorRadius = 0.4 + (i - 87) * 0.1
        position = [sensorRadius, Math.cos(sensorAngle) * sensorRadius, Math.sin(sensorAngle) * sensorRadius]
        materialType = 'steel'
      }
      
      components.push({
        id: `jet-engine-component-${i}`,
        geometryType,
        geometryArgs,
        position,
        rotation,
        scale,
        name: `Jet Engine Component ${i + 1}`,
        materialType,
        isRotating,
        rotationAxis,
        rotationSpeed
      })
    }
    
    return components
  }, [])

  return (
    <group ref={groupRef}>
      {engineComponents.map((component) => (
        <JetEngineComponent
          key={component.id}
          geometryType={component.geometryType}
          geometryArgs={component.geometryArgs}
          position={component.position}
          rotation={component.rotation}
          scale={component.scale}
          name={component.name}
          materialType={component.materialType}
          isRotating={component.isRotating}
          rotationAxis={component.rotationAxis}
          rotationSpeed={component.rotationSpeed}
        />
      ))}
    </group>
  )
}