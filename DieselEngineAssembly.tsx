'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'
import { Component } from './Component'

export function DieselEngineAssembly() {
  const groupRef = useRef<Group>(null)
  const { 
    materialQuality, 
    metallic, 
    roughness, 
    anisotropy,
    wireframe,
    showLabels,
    showAnnotations,
    explodeProgress 
  } = useAssemblyStore()

  // V12 Marine Diesel Engine components with extreme granularity
  const components = useMemo(() => {
    const comps = []
    
    // Engine Block Structure (48 components)
    // Main engine block
    comps.push({
      id: 'engine-block-main',
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [4, 2, 3],
      color: '#2c3e50',
      name: 'Engine Block Main',
      type: 'structural'
    })
    
    // Cylinder banks (2 banks of 6 cylinders each)
    for (let bank = 0; bank < 2; bank++) {
      const bankOffset = bank === 0 ? -1.5 : 1.5
      
      // Cylinder sleeves (12 total)
      for (let cyl = 0; cyl < 6; cyl++) {
        const x = (cyl - 2.5) * 0.6
        
        comps.push({
          id: `cylinder-sleeve-bank${bank}-cyl${cyl}`,
          position: [x, 0.5, bankOffset],
          rotation: [0, 0, 0],
          scale: [0.25, 1.2, 0.25],
          color: '#7f8c8d',
          name: `Cylinder Sleeve Bank ${bank + 1} Cylinder ${cyl + 1}`,
          type: 'mechanical'
        })
        
        // Piston assemblies (12 total)
        comps.push({
          id: `piston-bank${bank}-cyl${cyl}`,
          position: [x, 0.8, bankOffset],
          rotation: [0, 0, 0],
          scale: [0.22, 0.8, 0.22],
          color: '#34495e',
          name: `Piston Bank ${bank + 1} Cylinder ${cyl + 1}`,
          type: 'mechanical'
        })
        
        // Piston rings (3 per piston, 36 total)
        for (let ring = 0; ring < 3; ring++) {
          comps.push({
            id: `piston-ring-bank${bank}-cyl${cyl}-ring${ring}`,
            position: [x, 0.6 + ring * 0.15, bankOffset],
            rotation: [0, 0, 0],
            scale: [0.23, 0.03, 0.23],
            color: '#95a5a6',
            name: `Piston Ring Bank ${bank + 1} Cylinder ${cyl + 1} Ring ${ring + 1}`,
            type: 'seal'
          })
        }
        
        // Connecting rods (12 total)
        comps.push({
          id: `connecting-rod-bank${bank}-cyl${cyl}`,
          position: [x, -0.2, bankOffset],
          rotation: [0, 0, 0],
          scale: [0.08, 1.5, 0.15],
          color: '#34495e',
          name: `Connecting Rod Bank ${bank + 1} Cylinder ${cyl + 1}`,
          type: 'mechanical'
        })
        
        // Rod bearings (2 per rod, 24 total)
        for (let bearing = 0; bearing < 2; bearing++) {
          const y = bearing === 0 ? 0.3 : -0.7
          comps.push({
            id: `rod-bearing-bank${bank}-cyl${cyl}-pos${bearing}`,
            position: [x, y, bankOffset],
            rotation: [0, 0, 0],
            scale: [0.1, 0.05, 0.1],
            color: '#bdc3c7',
            name: `Rod Bearing Bank ${bank + 1} Cylinder ${cyl + 1} Position ${bearing + 1}`,
            type: 'bearing'
          })
        }
      }
    }
    
    // Crankshaft Assembly (36 components)
    // Main crankshaft
    comps.push({
      id: 'crankshaft-main',
      position: [0, -1.5, 0],
      rotation: [0, 0, 0],
      scale: [4.5, 0.15, 0.15],
      color: '#34495e',
      name: 'Main Crankshaft',
      type: 'mechanical'
    })
    
    // Crankshaft journals (12)
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.75
      comps.push({
        id: `crank-journal-${i}`,
        position: [x, -1.5, 0],
        rotation: [0, 0, 0],
        scale: [0.2, 0.25, 0.2],
        color: '#7f8c8d',
        name: `Crankshaft Journal ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Crankshaft counterweights (12)
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.75
      const angle = (i % 2) * Math.PI
      comps.push({
        id: `counterweight-${i}`,
        position: [x + Math.cos(angle) * 0.3, -1.5, Math.sin(angle) * 0.3],
        rotation: [0, 0, 0],
        scale: [0.4, 0.1, 0.15],
        color: '#2c3e50',
        name: `Counterweight ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Crankshaft main bearings (8)
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 1.1
      comps.push({
        id: `main-bearing-${i}`,
        position: [x, -1.5, 0],
        rotation: [0, 0, 0],
        scale: [0.15, 0.3, 0.15],
        color: '#95a5a6',
        name: `Main Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Cylinder Head Assembly (48 components)
    for (let bank = 0; bank < 2; bank++) {
      const bankOffset = bank === 0 ? -1.5 : 1.5
      
      // Cylinder head
      comps.push({
        id: `cylinder-head-bank${bank}`,
        position: [0, 1.8, bankOffset],
        rotation: [0, 0, 0],
        scale: [4, 0.8, 0.8],
        color: '#34495e',
        name: `Cylinder Head Bank ${bank + 1}`,
        type: 'structural'
      })
      
      // Valve assemblies (4 valves per cylinder, 48 total)
      for (let cyl = 0; cyl < 6; cyl++) {
        const x = (cyl - 2.5) * 0.6
        
        for (let valve = 0; valve < 4; valve++) {
          const valveX = x + (valve % 2 - 0.5) * 0.15
          const valveZ = bankOffset + (valve < 2 ? -0.2 : 0.2)
          
          comps.push({
            id: `valve-bank${bank}-cyl${cyl}-valve${valve}`,
            position: [valveX, 2.2, valveZ],
            rotation: [0, 0, 0],
            scale: [0.04, 0.4, 0.04],
            color: '#e74c3c',
            name: `Valve Bank ${bank + 1} Cylinder ${cyl + 1} Valve ${valve + 1}`,
            type: 'mechanical'
          })
          
          // Valve springs (48 total)
          comps.push({
            id: `valve-spring-bank${bank}-cyl${cyl}-valve${valve}`,
            position: [valveX, 2.0, valveZ],
            rotation: [0, 0, 0],
            scale: [0.06, 0.2, 0.06],
            color: '#f39c12',
            name: `Valve Spring Bank ${bank + 1} Cylinder ${cyl + 1} Valve ${valve + 1}`,
            type: 'mechanical'
          })
          
          // Valve keepers (48 total)
          comps.push({
            id: `valve-keeper-bank${bank}-cyl${cyl}-valve${valve}`,
            position: [valveX, 2.4, valveZ],
            rotation: [0, 0, 0],
            scale: [0.03, 0.05, 0.03],
            color: '#95a5a6',
            name: `Valve Keeper Bank ${bank + 1} Cylinder ${cyl + 1} Valve ${valve + 1}`,
            type: 'fastener'
          })
        }
        
        // Fuel injectors (6 per bank, 12 total)
        comps.push({
          id: `fuel-injector-bank${bank}-cyl${cyl}`,
          position: [x, 2.6, bankOffset],
          rotation: [0, 0, 0],
          scale: [0.08, 0.3, 0.08],
          color: '#2c3e50',
          name: `Fuel Injector Bank ${bank + 1} Cylinder ${cyl + 1}`,
          type: 'fuel'
        })
        
        // Glow plugs (6 per bank, 12 total)
        comps.push({
          id: `glow-plug-bank${bank}-cyl${cyl}`,
          position: [x + 0.2, 2.6, bankOffset],
          rotation: [0, 0, 0],
          scale: [0.05, 0.2, 0.05],
          color: '#e67e22',
          name: `Glow Plug Bank ${bank + 1} Cylinder ${cyl + 1}`,
          type: 'electrical'
        })
      }
      
      // Camshaft (2 total)
      comps.push({
        id: `camshaft-bank${bank}`,
        position: [0, 2.0, bankOffset + 0.4],
        rotation: [0, 0, 0],
        scale: [4, 0.08, 0.08],
        color: '#34495e',
        name: `Camshaft Bank ${bank + 1}`,
        type: 'mechanical'
      })
      
      // Cam lobes (24 per camshaft, 48 total)
      for (let i = 0; i < 24; i++) {
        const x = (i - 11.5) * 0.33
        comps.push({
          id: `cam-lobe-bank${bank}-lobe${i}`,
          position: [x, 2.0, bankOffset + 0.4],
          rotation: [0, 0, (i % 4) * Math.PI / 2],
          scale: [0.15, 0.08, 0.2],
          color: '#7f8c8d',
          name: `Cam Lobe Bank ${bank + 1} Lobe ${i + 1}`,
          type: 'mechanical'
        })
      }
    }
    
    // Timing System (24 components)
    // Timing gears
    comps.push({
      id: 'timing-gear-crank',
      position: [-2.5, -1.5, -2],
      rotation: [0, 0, 0],
      scale: [0.5, 0.1, 0.5],
      color: '#34495e',
      name: 'Crankshaft Timing Gear',
      type: 'mechanical'
    })
    
    for (let bank = 0; bank < 2; bank++) {
      const bankOffset = bank === 0 ? -1.5 : 1.5
      comps.push({
        id: `timing-gear-cam-bank${bank}`,
        position: [-2.5, 2.0, bankOffset - 2],
        rotation: [0, 0, 0],
        scale: [0.25, 0.1, 0.25],
        color: '#7f8c8d',
        name: `Camshaft Timing Gear Bank ${bank + 1}`,
        type: 'mechanical'
      })
    }
    
    // Timing chain
    comps.push({
      id: 'timing-chain',
      position: [-2.5, 0.25, -2],
      rotation: [0, 0, 0],
      scale: [0.05, 3.5, 0.05],
      color: '#2c3e50',
      name: 'Timing Chain',
      type: 'mechanical'
    })
    
    // Chain tensioners (2)
    for (let i = 0; i < 2; i++) {
      comps.push({
        id: `chain-tensioner-${i}`,
        position: [-2.5, -0.5 + i * 1.5, -2.3],
        rotation: [0, 0, 0],
        scale: [0.12, 0.2, 0.12],
        color: '#95a5a6',
        name: `Chain Tensioner ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Lubrication System (36 components)
    // Oil pump
    comps.push({
      id: 'oil-pump',
      position: [2.5, -1.5, 0],
      rotation: [0, 0, 0],
      scale: [0.3, 0.4, 0.3],
      color: '#f39c12',
      name: 'Oil Pump',
      type: 'fluid'
    })
    
    // Oil passages (24)
    for (let i = 0; i < 24; i++) {
      const x = (i % 6 - 2.5) * 0.6
      const y = Math.floor(i / 6) * 0.8 - 0.8
      const z = (i % 3 - 1) * 1.5
      
      comps.push({
        id: `oil-passage-${i}`,
        position: [x, y, z],
        rotation: [0, 0, 0],
        scale: [0.02, 0.02, 0.8],
        color: '#2c3e50',
        name: `Oil Passage ${i + 1}`,
        type: 'fluid'
      })
    }
    
    // Oil cooler (8 components)
    for (let i = 0; i < 8; i++) {
      const x = (i % 4 - 1.5) * 0.3
      const y = Math.floor(i / 4) * 0.3 - 0.15
      comps.push({
        id: `oil-cooler-${i}`,
        position: [3.5, y, x],
        rotation: [0, 0, 0],
        scale: [0.25, 0.05, 0.25],
        color: '#3498db',
        name: `Oil Cooler Section ${i + 1}`,
        type: 'cooling'
      })
    }
    
    // Fuel System (48 components)
    // High-pressure fuel pump
    comps.push({
      id: 'fuel-pump-high-pressure',
      position: [0, -2.5, 2],
      rotation: [0, 0, 0],
      scale: [0.4, 0.5, 0.4],
      color: '#e74c3c',
      name: 'High Pressure Fuel Pump',
      type: 'fuel'
    })
    
    // Common rail
    comps.push({
      id: 'common-rail',
      position: [0, 1.5, 2.5],
      rotation: [0, 0, 0],
      scale: [4, 0.15, 0.15],
      color: '#c0392b',
      name: 'Common Rail',
      type: 'fuel'
    })
    
    // Fuel lines (24)
    for (let i = 0; i < 24; i++) {
      const x = (i % 12 - 5.5) * 0.33
      const y = i < 12 ? 1.5 : 2.2
      const z = i < 12 ? 2.5 : 2
      
      comps.push({
        id: `fuel-line-${i}`,
        position: [x, y, z],
        rotation: [0, 0, 0],
        scale: [0.015, 0.015, 0.5],
        color: '#2c3e50',
        name: `Fuel Line ${i + 1}`,
        type: 'fuel'
      })
    }
    
    // Fuel filter (6 components)
    for (let i = 0; i < 6; i++) {
      comps.push({
        id: `fuel-filter-${i}`,
        position: [-3.5, -1.5 + i * 0.2, 2],
        rotation: [0, 0, 0],
        scale: [0.2, 0.15, 0.2],
        color: '#95a5a6',
        name: `Fuel Filter Element ${i + 1}`,
        type: 'fuel'
      })
    }
    
    // Turbocharging System (36 components)
    // Turbocharger housing
    comps.push({
      id: 'turbo-housing',
      position: [-4, 0, 0],
      rotation: [0, 0, 0],
      scale: [0.8, 0.8, 1.2],
      color: '#e67e22',
      name: 'Turbocharger Housing',
      type: 'mechanical'
    })
    
    // Turbine wheel
    comps.push({
      id: 'turbine-wheel',
      position: [-4.3, 0, 0],
      rotation: [0, 0, 0],
      scale: [0.4, 0.4, 0.1],
      color: '#d35400',
      name: 'Turbine Wheel',
      type: 'mechanical'
    })
    
    // Compressor wheel
    comps.push({
      id: 'compressor-wheel',
      position: [-3.7, 0, 0],
      rotation: [0, 0, 0],
      scale: [0.35, 0.35, 0.08],
      color: '#3498db',
      name: 'Compressor Wheel',
      type: 'mechanical'
    })
    
    // Turbo bearings (4)
    for (let i = 0; i < 4; i++) {
      comps.push({
        id: `turbo-bearing-${i}`,
        position: [-4, -0.3 + i * 0.2, 0],
        rotation: [0, 0, 0],
        scale: [0.12, 0.08, 0.12],
        color: '#95a5a6',
        name: `Turbo Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Intercooler (24 components)
    for (let i = 0; i < 24; i++) {
      const x = (i % 6 - 2.5) * 0.3
      const y = Math.floor(i / 6) * 0.3 - 0.75
      comps.push({
        id: `intercooler-${i}`,
        position: [-4, y, x + 2],
        rotation: [0, 0, 0],
        scale: [0.25, 0.05, 0.25],
        color: '#3498db',
        name: `Intercooler Section ${i + 1}`,
        type: 'cooling'
      })
    }
    
    // Exhaust System (24 components)
    // Exhaust manifold
    comps.push({
      id: 'exhaust-manifold',
      position: [0, 1.5, -2.5],
      rotation: [0, 0, 0],
      scale: [3.5, 0.3, 0.5],
      color: '#7f8c8d',
      name: 'Exhaust Manifold',
      type: 'exhaust'
    })
    
    // Exhaust pipes (12)
    for (let i = 0; i < 12; i++) {
      const x = (i % 6 - 2.5) * 0.5
      const y = i < 6 ? 1.5 : 2.0
      comps.push({
        id: `exhaust-pipe-${i}`,
        position: [x, y, -2.8],
        rotation: [0, 0, 0],
        scale: [0.08, 0.08, 0.6],
        color: '#95a5a6',
        name: `Exhaust Pipe ${i + 1}`,
        type: 'exhaust'
      })
    }
    
    // Muffler (12 components)
    for (let i = 0; i < 12; i++) {
      const x = (i % 4 - 1.5) * 0.4
      const y = Math.floor(i / 4) * 0.4 - 0.4
      comps.push({
        id: `muffler-${i}`,
        position: [0, y, -4],
        rotation: [0, 0, 0],
        scale: [0.3, 0.3, 0.3],
        color: '#34495e',
        name: `Muffler Section ${i + 1}`,
        type: 'exhaust'
      })
    }
    
    // Cooling System (36 components)
    // Water pump
    comps.push({
      id: 'water-pump',
      position: [2.5, 0, -2],
      rotation: [0, 0, 0],
      scale: [0.35, 0.4, 0.35],
      color: '#3498db',
      name: 'Water Pump',
      type: 'cooling'
    })
    
    // Radiator (24 components)
    for (let i = 0; i < 24; i++) {
      const x = (i % 6 - 2.5) * 0.3
      const y = Math.floor(i / 6) * 0.3 - 0.75
      comps.push({
        id: `radiator-${i}`,
        position: [4.5, y, x],
        rotation: [0, 0, 0],
        scale: [0.25, 0.05, 0.25],
        color: '#3498db',
        name: `Radiator Section ${i + 1}`,
        type: 'cooling'
      })
    }
    
    // Thermostat (4 components)
    for (let i = 0; i < 4; i++) {
      comps.push({
        id: `thermostat-${i}`,
        position: [3.5, -0.5 + i * 0.2, -1.5],
        rotation: [0, 0, 0],
        scale: [0.15, 0.08, 0.15],
        color: '#e74c3c',
        name: `Thermostat Element ${i + 1}`,
        type: 'cooling'
      })
    }
    
    // Electrical System (24 components)
    // Alternator
    comps.push({
      id: 'alternator',
      position: [-2.5, -1, -2.5],
      rotation: [0, 0, 0],
      scale: [0.4, 0.5, 0.4],
      color: '#9b59b6',
      name: 'Alternator',
      type: 'electrical'
    })
    
    // Starter motor
    comps.push({
      id: 'starter-motor',
      position: [2.5, -1.5, -2.5],
      rotation: [0, 0, 0],
      scale: [0.35, 0.6, 0.35],
      color: '#e74c3c',
      name: 'Starter Motor',
      type: 'electrical'
    })
    
    // Sensors (12)
    for (let i = 0; i < 12; i++) {
      const x = (i % 4 - 1.5) * 0.8
      const y = Math.floor(i / 4) * 0.8 - 0.8
      const z = 2.5
      comps.push({
        id: `sensor-${i}`,
        position: [x, y, z],
        rotation: [0, 0, 0],
        scale: [0.05, 0.08, 0.05],
        color: '#f39c12',
        name: `Engine Sensor ${i + 1}`,
        type: 'sensor'
      })
    }
    
    // Wiring harness (8)
    for (let i = 0; i < 8; i++) {
      const x = (i % 2 - 0.5) * 2
      const y = (i % 4 - 1.5) * 0.5
      comps.push({
        id: `wiring-${i}`,
        position: [x, y, 2.8],
        rotation: [0, 0, 0],
        scale: [0.02, 0.02, 1.5],
        color: '#2c3e50',
        name: `Wiring Harness ${i + 1}`,
        type: 'electrical'
      })
    }
    
    return comps
  }, [])

  // Animate rotating components
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    const time = state.clock.getElapsedTime()
    
    groupRef.current.traverse((child) => {
      if (child.userData.id) {
        // Rotate crankshaft
        if (child.userData.id.includes('crankshaft-main')) {
          child.rotation.x = time * 2
        }
        // Rotate camshafts
        if (child.userData.id.includes('camshaft')) {
          child.rotation.x = time * 1
        }
        // Rotate turbo wheels
        if (child.userData.id.includes('turbine-wheel')) {
          child.rotation.z = time * 8
        }
        if (child.userData.id.includes('compressor-wheel')) {
          child.rotation.z = time * 10
        }
        // Animate pistons
        if (child.userData.id.includes('piston-')) {
          const cylinderNum = parseInt(child.userData.id.split('cyl')[1])
          child.position.y = 0.8 + Math.sin(time * 2 + cylinderNum * Math.PI / 3) * 0.3
        }
      }
    })
  })

  return (
    <group ref={groupRef}>
      {components.map((component, index) => (
        <Component
          key={component.id}
          {...component}
          index={index}
          totalComponents={components.length}
          explodeProgress={explodeProgress}
          materialQuality={materialQuality}
          metallic={metallic}
          roughness={roughness}
          anisotropy={anisotropy}
          wireframe={wireframe}
          showLabels={showLabels}
          showAnnotations={showAnnotations}
        />
      ))}
    </group>
  )
}