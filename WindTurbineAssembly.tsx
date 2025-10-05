'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'
import { Component } from './Component'

export function WindTurbineAssembly() {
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

  // 3MW Wind Turbine components with extreme granularity
  const components = useMemo(() => {
    const comps = []
    
    // Foundation System (24 components)
    // Main foundation base
    comps.push({
      id: 'foundation-base',
      position: [0, -8, 0],
      rotation: [0, 0, 0],
      scale: [6, 2, 6],
      color: '#7f8c8d',
      name: 'Foundation Base',
      type: 'structural'
    })
    
    // Foundation anchor bolts (16)
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      comps.push({
        id: `anchor-bolt-${i}`,
        position: [Math.cos(angle) * 4, -7, Math.sin(angle) * 4],
        rotation: [0, 0, 0],
        scale: [0.15, 2, 0.15],
        color: '#34495e',
        name: `Anchor Bolt ${i + 1}`,
        type: 'fastener'
      })
    }
    
    // Tower Section Assembly (120 components)
    // Tower sections (5 sections)
    for (let section = 0; section < 5; section++) {
      const y = -6 + section * 6
      const radius = 2.5 - section * 0.2
      
      // Main tower section
      comps.push({
        id: `tower-section-${section}`,
        position: [0, y, 0],
        rotation: [0, 0, 0],
        scale: [radius, 5, radius],
        color: '#ecf0f1',
        name: `Tower Section ${section + 1}`,
        type: 'structural'
      })
      
      // Tower flanges (2 per section, 10 total)
      for (let flange = 0; flange < 2; flange++) {
        const flangeY = y + (flange === 0 ? -2.4 : 2.4)
        comps.push({
          id: `tower-flange-section${section}-pos${flange}`,
          position: [0, flangeY, 0],
          rotation: [0, 0, 0],
          scale: [radius + 0.2, 0.2, radius + 0.2],
          color: '#95a5a6',
          name: `Tower Flange Section ${section + 1} Position ${flange + 1}`,
          type: 'structural'
        })
        
        // Flange bolts (8 per flange, 80 total)
        for (let bolt = 0; bolt < 8; bolt++) {
          const boltAngle = (bolt / 8) * Math.PI * 2
          comps.push({
            id: `flange-bolt-section${section}-pos${flange}-bolt${bolt}`,
            position: [Math.cos(boltAngle) * (radius + 0.15), flangeY, Math.sin(boltAngle) * (radius + 0.15)],
            rotation: [0, 0, 0],
            scale: [0.08, 0.3, 0.08],
            color: '#34495e',
            name: `Flange Bolt Section ${section + 1} Position ${flange + 1} Bolt ${bolt + 1}`,
            type: 'fastener'
          })
        }
      }
      
      // Ladder sections (5)
      const ladderY = y - 2
      for (let rung = 0; rung < 8; rung++) {
        comps.push({
          id: `ladder-rung-section${section}-rung${rung}`,
          position: [radius - 0.3, ladderY + rung * 0.6, 0],
          rotation: [0, 0, 0],
          scale: [0.05, 0.02, 0.6],
          color: '#34495e',
          name: `Ladder Rung Section ${section + 1} Rung ${rung + 1}`,
          type: 'accessory'
        })
      }
      
      // Platform sections (2 per section, 10 total)
      for (let platform = 0; platform < 2; platform++) {
        const platformY = y + (platform === 0 ? -1 : 1)
        comps.push({
          id: `platform-section${section}-pos${platform}`,
          position: [0, platformY, 0],
          rotation: [0, 0, 0],
          scale: [radius - 0.2, 0.05, radius - 0.2],
          color: '#7f8c8d',
          name: `Platform Section ${section + 1} Position ${platform + 1}`,
          type: 'accessory'
        })
      }
    }
    
    // Nacelle Assembly (168 components)
    // Main nacelle frame
    comps.push({
      id: 'nacelle-frame',
      position: [0, 24, 0],
      rotation: [0, 0, 0],
      scale: [4, 2, 6],
      color: '#ecf0f1',
      name: 'Nacelle Frame',
      type: 'structural'
    })
    
    // Nacelle cover
    comps.push({
      id: 'nacelle-cover',
      position: [0, 24.5, 0],
      rotation: [0, 0, 0],
      scale: [4.2, 1.8, 6.2],
      color: '#bdc3c7',
      name: 'Nacelle Cover',
      type: 'structural'
    })
    
    // Main bearing housing
    comps.push({
      id: 'main-bearing-housing',
      position: [0, 24, 2],
      rotation: [0, 0, 0],
      scale: [1.5, 1.5, 1.2],
      color: '#34495e',
      name: 'Main Bearing Housing',
      type: 'mechanical'
    })
    
    // Main bearing assembly (12 components)
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      comps.push({
        id: `main-bearing-${i}`,
        position: [Math.cos(angle) * 1.0, 24, 2 + Math.sin(angle) * 1.0],
        rotation: [0, 0, 0],
        scale: [0.15, 0.15, 0.15],
        color: '#95a5a6',
        name: `Main Bearing Element ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Rotor hub
    comps.push({
      id: 'rotor-hub',
      position: [0, 24, 3.5],
      rotation: [0, 0, 0],
      scale: [1.2, 1.2, 0.8],
      color: '#34495e',
      name: 'Rotor Hub',
      type: 'mechanical'
    })
    
    // Hub pitch bearings (3)
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2
      comps.push({
        id: `pitch-bearing-${i}`,
        position: [Math.cos(angle) * 0.8, 24, 3.5 + Math.sin(angle) * 0.8],
        rotation: [0, 0, 0],
        scale: [0.3, 0.3, 0.2],
        color: '#7f8c8d',
        name: `Pitch Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Pitch actuators (3)
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2
      comps.push({
        id: `pitch-actuator-${i}`,
        position: [Math.cos(angle) * 0.6, 23.5, 3.5 + Math.sin(angle) * 0.6],
        rotation: [0, 0, 0],
        scale: [0.15, 0.4, 0.15],
        color: '#e74c3c',
        name: `Pitch Actuator ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Gearbox assembly (48 components)
    // Gearbox housing
    comps.push({
      id: 'gearbox-housing',
      position: [0, 23, -1],
      rotation: [0, 0, 0],
      scale: [2, 1.5, 2.5],
      color: '#34495e',
      name: 'Gearbox Housing',
      type: 'mechanical'
    })
    
    // Gearbox gears (12)
    for (let i = 0; i < 12; i++) {
      const x = (i % 3 - 1) * 0.6
      const y = Math.floor(i / 3) * 0.4 - 0.4
      const size = 0.4 - i * 0.02
      comps.push({
        id: `gearbox-gear-${i}`,
        position: [x, 23 + y, -1],
        rotation: [0, 0, 0],
        scale: [size, 0.1, size],
        color: '#7f8c8d',
        name: `Gearbox Gear ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Gearbox bearings (8)
    for (let i = 0; i < 8; i++) {
      const x = (i % 2 - 0.5) * 1.2
      const y = Math.floor(i / 2) * 0.8 - 0.4
      comps.push({
        id: `gearbox-bearing-${i}`,
        position: [x, 23 + y, -1],
        rotation: [0, 0, 0],
        scale: [0.2, 0.2, 0.2],
        color: '#95a5a6',
        name: `Gearbox Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Gearbox shafts (4)
    for (let i = 0; i < 4; i++) {
      const y = i * 0.4 - 0.6
      comps.push({
        id: `gearbox-shaft-${i}`,
        position: [0, 23 + y, -1],
        rotation: [0, 0, 0],
        scale: [0.15, 0.15, 2],
        color: '#34495e',
        name: `Gearbox Shaft ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Generator assembly (36 components)
    // Generator stator
    comps.push({
      id: 'generator-stator',
      position: [0, 22, -3],
      rotation: [0, 0, 0],
      scale: [2.5, 2, 1.5],
      color: '#e74c3c',
      name: 'Generator Stator',
      type: 'electrical'
    })
    
    // Stator windings (24)
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2
      comps.push({
        id: `stator-winding-${i}`,
        position: [Math.cos(angle) * 2.0, 22, -3 + Math.sin(angle) * 2.0],
        rotation: [0, 0, 0],
        scale: [0.08, 1.8, 0.08],
        color: '#f39c12',
        name: `Stator Winding ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Generator rotor
    comps.push({
      id: 'generator-rotor',
      position: [0, 22, -3],
      rotation: [0, 0, 0],
      scale: [1.8, 1.8, 1.2],
      color: '#c0392b',
      name: 'Generator Rotor',
      type: 'electrical'
    })
    
    // Rotor magnets (12)
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      comps.push({
        id: `rotor-magnet-${i}`,
        position: [Math.cos(angle) * 1.5, 22, -3 + Math.sin(angle) * 1.5],
        rotation: [0, 0, 0],
        scale: [0.15, 1.6, 0.15],
        color: '#27ae60',
        name: `Rotor Magnet ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Yaw system (24 components)
    // Yaw bearing
    comps.push({
      id: 'yaw-bearing',
      position: [0, 23.5, 0],
      rotation: [0, 0, 0],
      scale: [3.5, 0.3, 3.5],
      color: '#7f8c8d',
      name: 'Yaw Bearing',
      type: 'bearing'
    })
    
    // Yaw bearing elements (16)
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      comps.push({
        id: `yaw-bearing-element-${i}`,
        position: [Math.cos(angle) * 3.0, 23.5, Math.sin(angle) * 3.0],
        rotation: [0, 0, 0],
        scale: [0.2, 0.2, 0.2],
        color: '#95a5a6',
        name: `Yaw Bearing Element ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Yaw drive
    comps.push({
      id: 'yaw-drive',
      position: [2.5, 23.5, 0],
      rotation: [0, 0, 0],
      scale: [0.4, 0.6, 0.4],
      color: '#e74c3c',
      name: 'Yaw Drive',
      type: 'electrical'
    })
    
    // Yaw pinions (4)
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      comps.push({
        id: `yaw-pinion-${i}`,
        position: [Math.cos(angle) * 3.2, 23.5, Math.sin(angle) * 3.2],
        rotation: [0, 0, 0],
        scale: [0.2, 0.2, 0.2],
        color: '#34495e',
        name: `Yaw Pinion ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Brake system (12 components)
    // Brake calipers (4)
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      comps.push({
        id: `brake-caliper-${i}`,
        position: [Math.cos(angle) * 1.8, 24, 2],
        rotation: [0, 0, 0],
        scale: [0.3, 0.2, 0.3],
        color: '#c0392b',
        name: `Brake Caliper ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Brake pads (8)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      comps.push({
        id: `brake-pad-${i}`,
        position: [Math.cos(angle) * 1.9, 24, 2 + Math.sin(angle) * 1.9],
        rotation: [0, 0, 0],
        scale: [0.1, 0.05, 0.1],
        color: '#2c3e50',
        name: `Brake Pad ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Control System (24 components)
    // Control cabinet
    comps.push({
      id: 'control-cabinet',
      position: [3, 24, 0],
      rotation: [0, 0, 0],
      scale: [1, 1.5, 0.8],
      color: '#34495e',
      name: 'Control Cabinet',
      type: 'electrical'
    })
    
    // Power converters (6)
    for (let i = 0; i < 6; i++) {
      const x = (i % 2 - 0.5) * 0.4
      const y = Math.floor(i / 2) * 0.4 - 0.4
      comps.push({
        id: `power-converter-${i}`,
        position: [3.2, 24 + y, x],
        rotation: [0, 0, 0],
        scale: [0.3, 0.3, 0.2],
        color: '#9b59b6',
        name: `Power Converter ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Control processors (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 0.4
      const y = Math.floor(i / 2) * 0.4 + 0.2
      comps.push({
        id: `control-processor-${i}`,
        position: [3.2, 24 + y, x],
        rotation: [0, 0, 0],
        scale: [0.2, 0.2, 0.15],
        color: '#3498db',
        name: `Control Processor ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Sensors (8)
    for (let i = 0; i < 8; i++) {
      const x = (i % 2 - 0.5) * 2
      const y = Math.floor(i / 2) * 0.5 - 0.25
      comps.push({
        id: `turbine-sensor-${i}`,
        position: [x, 25 + y, 0],
        rotation: [0, 0, 0],
        scale: [0.08, 0.12, 0.08],
        color: '#f39c12',
        name: `Turbine Sensor ${i + 1}`,
        type: 'sensor'
      })
    }
    
    // Transformer (6)
    for (let i = 0; i < 6; i++) {
      const x = (i % 2 - 0.5) * 0.5
      const y = Math.floor(i / 2) * 0.3 - 0.3
      comps.push({
        id: `transformer-${i}`,
        position: [3.5, 23 + y, x],
        rotation: [0, 0, 0],
        scale: [0.4, 0.25, 0.3],
        color: '#e67e22',
        name: `Transformer ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Rotor Blades Assembly (96 components)
    for (let blade = 0; blade < 3; blade++) {
      const angle = (blade / 3) * Math.PI * 2
      
      // Blade root
      comps.push({
        id: `blade-root-${blade}`,
        position: [Math.cos(angle) * 1.2, 24, 3.5 + Math.sin(angle) * 1.2],
        rotation: [0, 0, angle],
        scale: [0.4, 0.4, 0.3],
        color: '#34495e',
        name: `Blade ${blade + 1} Root`,
        type: 'structural'
      })
      
      // Main blade spar (8 sections per blade)
      for (let section = 0; section < 8; section++) {
        const distance = 0.5 + section * 2
        const width = 0.3 - section * 0.03
        const thickness = 0.15 - section * 0.015
        
        comps.push({
          id: `blade-spar-blade${blade}-section${section}`,
          position: [Math.cos(angle) * distance, 24, 3.5 + Math.sin(angle) * distance],
          rotation: [0, 0, angle],
          scale: [width, thickness, 2],
          color: '#ecf0f1',
          name: `Blade ${blade + 1} Spar Section ${section + 1}`,
          type: 'structural'
        })
        
        // Blade shear webs (2 per section)
        for (let web = 0; web < 2; web++) {
          const webOffset = web === 0 ? -0.1 : 0.1
          comps.push({
            id: `blade-web-blade${blade}-section${section}-web${web}`,
            position: [Math.cos(angle) * (distance + webOffset), 24, 3.5 + Math.sin(angle) * (distance + webOffset)],
            rotation: [0, 0, angle],
            scale: [0.02, thickness * 0.8, 1.8],
            color: '#bdc3c7',
            name: `Blade ${blade + 1} Shear Web Section ${section + 1} Web ${web + 1}`,
            type: 'structural'
          })
        }
        
        // Blade skin panels (4 per section)
        for (let panel = 0; panel < 4; panel++) {
          const panelAngle = (panel / 4) * Math.PI / 2
          const panelOffset = 0.2
          comps.push({
            id: `blade-skin-blade${blade}-section${section}-panel${panel}`,
            position: [
              Math.cos(angle) * distance + Math.cos(angle + panelAngle) * panelOffset,
              24,
              3.5 + Math.sin(angle) * distance + Math.sin(angle + panelAngle) * panelOffset
            ],
            rotation: [0, 0, angle + panelAngle],
            scale: [0.05, thickness * 0.9, 1.9],
            color: '#ecf0f1',
            name: `Blade ${blade + 1} Skin Section ${section + 1} Panel ${panel + 1}`,
            type: 'structural'
          })
        }
        
        // Lightning protection (1 per section)
        comps.push({
          id: `lightning-protection-blade${blade}-section${section}`,
          position: [Math.cos(angle) * distance, 24.1, 3.5 + Math.sin(angle) * distance],
          rotation: [0, 0, angle],
          scale: [0.02, 0.02, 2],
          color: '#f39c12',
          name: `Blade ${blade + 1} Lightning Protection Section ${section + 1}`,
          type: 'electrical'
        })
      }
      
      // Blade tip
      comps.push({
        id: `blade-tip-${blade}`,
        position: [Math.cos(angle) * 21, 24, 3.5 + Math.sin(angle) * 21],
        rotation: [0, 0, angle],
        scale: [0.15, 0.08, 1],
        color: '#34495e',
        name: `Blade ${blade + 1} Tip`,
        type: 'structural'
      })
      
      // Tip brake (3 components per blade)
      for (let i = 0; i < 3; i++) {
        const offsetAngle = (i / 3) * Math.PI / 3
        comps.push({
          id: `tip-brake-blade${blade}-segment${i}`,
          position: [
            Math.cos(angle) * 21 + Math.cos(angle + offsetAngle) * 0.2,
            24,
            3.5 + Math.sin(angle) * 21 + Math.sin(angle + offsetAngle) * 0.2
          ],
          rotation: [0, 0, angle + offsetAngle],
          scale: [0.1, 0.05, 0.3],
          color: '#e74c3c',
          name: `Blade ${blade + 1} Tip Brake Segment ${i + 1}`,
          type: 'mechanical'
        })
      }
    }
    
    return comps
  }, [])

  // Animate rotating components
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    const time = state.clock.getElapsedTime()
    
    groupRef.current.traverse((child) => {
      if (child.userData.id) {
        // Rotate rotor hub and blades
        if (child.userData.id.includes('rotor-hub') || 
            child.userData.id.includes('blade-') ||
            child.userData.id.includes('pitch-') ||
            child.userData.id.includes('generator-rotor') ||
            child.userData.id.includes('rotor-magnet')) {
          child.rotation.y = time * 0.5
        }
        // Rotate gearbox gears at different speeds
        if (child.userData.id.includes('gearbox-gear')) {
          const gearNum = parseInt(child.userData.id.split('-')[2])
          child.rotation.x = time * (2 - gearNum * 0.1)
        }
        // Rotate yaw drive slowly
        if (child.userData.id.includes('yaw-drive') || child.userData.id.includes('yaw-pinion')) {
          child.rotation.y = time * 0.1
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