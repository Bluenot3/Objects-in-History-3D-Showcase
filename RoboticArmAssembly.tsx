'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'
import { Component } from './Component'

export function RoboticArmAssembly() {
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

  // Robotic arm components with increased granularity
  const components = useMemo(() => {
    const comps = []
    
    // Base Structure (24 components)
    // Base plate
    comps.push({
      id: 'base-plate',
      position: [0, -2, 0],
      rotation: [0, 0, 0],
      scale: [1.5, 0.3, 1.5],
      color: '#2c3e50',
      name: 'Base Plate',
      type: 'structural'
    })
    
    // Base mounting bolts (6)
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      comps.push({
        id: `base-bolt-${i}`,
        position: [Math.cos(angle) * 1.2, -1.8, Math.sin(angle) * 1.2],
        rotation: [0, 0, 0],
        scale: [0.08, 0.15, 0.08],
        color: '#7f8c8d',
        name: `Mounting Bolt ${i + 1}`,
        type: 'fastener'
      })
    }
    
    // Base rotation bearing housing
    comps.push({
      id: 'bearing-housing',
      position: [0, -1.5, 0],
      rotation: [0, 0, 0],
      scale: [1.2, 0.8, 1.2],
      color: '#34495e',
      name: 'Bearing Housing',
      type: 'mechanical'
    })
    
    // Main bearing assembly (8 components)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      comps.push({
        id: `bearing-ball-${i}`,
        position: [Math.cos(angle) * 0.8, -1.5, Math.sin(angle) * 0.8],
        rotation: [0, 0, 0],
        scale: [0.1, 0.1, 0.1],
        color: '#95a5a6',
        name: `Bearing Ball ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Rotation motor assembly (12 components)
    comps.push({
      id: 'motor-stator',
      position: [0, -0.8, 0],
      rotation: [0, 0, 0],
      scale: [0.9, 0.6, 0.9],
      color: '#e74c3c',
      name: 'Motor Stator',
      type: 'electrical'
    })
    
    comps.push({
      id: 'motor-rotor',
      position: [0, -0.8, 0],
      rotation: [0, 0, 0],
      scale: [0.6, 0.6, 0.6],
      color: '#c0392b',
      name: 'Motor Rotor',
      type: 'electrical'
    })
    
    // Motor windings (6)
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      comps.push({
        id: `winding-${i}`,
        position: [Math.cos(angle) * 0.7, -0.8, Math.sin(angle) * 0.7],
        rotation: [0, 0, 0],
        scale: [0.05, 0.4, 0.05],
        color: '#f39c12',
        name: `Motor Winding ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Encoder assembly (5 components)
    comps.push({
      id: 'encoder-disk',
      position: [0, -0.3, 0],
      rotation: [0, 0, 0],
      scale: [0.4, 0.05, 0.4],
      color: '#2c3e50',
      name: 'Encoder Disk',
      type: 'sensor'
    })
    
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      comps.push({
        id: `encoder-sensor-${i}`,
        position: [Math.cos(angle) * 0.5, -0.3, Math.sin(angle) * 0.5],
        rotation: [0, 0, 0],
        scale: [0.08, 0.08, 0.08],
        color: '#8e44ad',
        name: `Encoder Sensor ${i + 1}`,
        type: 'sensor'
      })
    }
    
    // Lower Arm Assembly (48 components)
    comps.push({
      id: 'lower-arm-main',
      position: [0, 0.5, 0],
      rotation: [0, 0, 0],
      scale: [0.4, 2.5, 0.4],
      color: '#3498db',
      name: 'Lower Arm Main',
      type: 'structural'
    })
    
    // Arm reinforcement ribs (8)
    for (let i = 0; i < 8; i++) {
      comps.push({
        id: `arm-rib-${i}`,
        position: [0, -0.5 + i * 0.4, 0],
        rotation: [0, 0, 0],
        scale: [0.42, 0.05, 0.42],
        color: '#2980b9',
        name: `Reinforcement Rib ${i + 1}`,
        type: 'structural'
      })
    }
    
    // Internal cable routing (12)
    for (let i = 0; i < 12; i++) {
      comps.push({
        id: `cable-${i}`,
        position: [(i % 3 - 1) * 0.1, -0.5 + i * 0.25, 0],
        rotation: [0, 0, 0],
        scale: [0.02, 0.2, 0.02],
        color: '#2c3e50',
        name: `Internal Cable ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Joint 1 Assembly (24 components)
    comps.push({
      id: 'joint1-housing',
      position: [0, 1.8, 0],
      rotation: [0, 0, 0],
      scale: [0.6, 0.8, 0.6],
      color: '#34495e',
      name: 'Joint 1 Housing',
      type: 'mechanical'
    })
    
    // Joint bearings (8)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      comps.push({
        id: `joint1-bearing-${i}`,
        position: [Math.cos(angle) * 0.4, 1.8, Math.sin(angle) * 0.4],
        rotation: [0, 0, 0],
        scale: [0.08, 0.08, 0.08],
        color: '#95a5a6',
        name: `Joint 1 Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Joint motor (6 components)
    comps.push({
      id: 'joint1-motor',
      position: [0, 1.8, 0],
      rotation: [0, 0, 0],
      scale: [0.35, 0.5, 0.35],
      color: '#e74c3c',
      name: 'Joint 1 Motor',
      type: 'electrical'
    })
    
    // Joint gears (4)
    for (let i = 0; i < 4; i++) {
      comps.push({
        id: `joint1-gear-${i}`,
        position: [0, 1.8 + i * 0.1, 0],
        rotation: [0, 0, 0],
        scale: [0.3 - i * 0.05, 0.08, 0.3 - i * 0.05],
        color: '#7f8c8d',
        name: `Joint 1 Gear ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Joint brake (6 components)
    comps.push({
      id: 'joint1-brake',
      position: [0, 2.3, 0],
      rotation: [0, 0, 0],
      scale: [0.4, 0.15, 0.4],
      color: '#c0392b',
      name: 'Joint 1 Brake',
      type: 'mechanical'
    })
    
    // Upper Arm Assembly (36 components)
    comps.push({
      id: 'upper-arm-main',
      position: [0, 3.2, 0],
      rotation: [0, 0, 0],
      scale: [0.35, 2.0, 0.35],
      color: '#3498db',
      name: 'Upper Arm Main',
      type: 'structural'
    })
    
    // Upper arm reinforcements (6)
    for (let i = 0; i < 6; i++) {
      comps.push({
        id: `upper-arm-rib-${i}`,
        position: [0, 2.5 + i * 0.3, 0],
        rotation: [0, 0, 0],
        scale: [0.37, 0.04, 0.37],
        color: '#2980b9',
        name: `Upper Arm Rib ${i + 1}`,
        type: 'structural'
      })
    }
    
    // Internal wiring (8)
    for (let i = 0; i < 8; i++) {
      comps.push({
        id: `upper-wire-${i}`,
        position: [(i % 2 - 0.5) * 0.15, 2.5 + i * 0.2, 0],
        rotation: [0, 0, 0],
        scale: [0.015, 0.15, 0.015],
        color: '#2c3e50',
        name: `Upper Arm Wire ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Joint 2 Assembly (24 components)
    comps.push({
      id: 'joint2-housing',
      position: [0, 4.3, 0],
      rotation: [0, 0, 0],
      scale: [0.5, 0.7, 0.5],
      color: '#34495e',
      name: 'Joint 2 Housing',
      type: 'mechanical'
    })
    
    // Joint 2 bearings (6)
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      comps.push({
        id: `joint2-bearing-${i}`,
        position: [Math.cos(angle) * 0.35, 4.3, Math.sin(angle) * 0.35],
        rotation: [0, 0, 0],
        scale: [0.07, 0.07, 0.07],
        color: '#95a5a6',
        name: `Joint 2 Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Joint 2 motor and gears (8)
    for (let i = 0; i < 8; i++) {
      comps.push({
        id: `joint2-component-${i}`,
        position: [0, 4.3 + i * 0.08, 0],
        rotation: [0, 0, 0],
        scale: [0.3 - i * 0.03, 0.06, 0.3 - i * 0.03],
        color: i < 4 ? '#e74c3c' : '#7f8c8d',
        name: `Joint 2 Component ${i + 1}`,
        type: i < 4 ? 'electrical' : 'mechanical'
      })
    }
    
    // Forearm Assembly (30 components)
    comps.push({
      id: 'forearm-main',
      position: [0, 5.5, 0],
      rotation: [0, 0, 0],
      scale: [0.3, 1.8, 0.3],
      color: '#3498db',
      name: 'Forearm Main',
      type: 'structural'
    })
    
    // Forearm reinforcements (5)
    for (let i = 0; i < 5; i++) {
      comps.push({
        id: `forearm-rib-${i}`,
        position: [0, 4.8 + i * 0.3, 0],
        rotation: [0, 0, 0],
        scale: [0.32, 0.03, 0.32],
        color: '#2980b9',
        name: `Forearm Rib ${i + 1}`,
        type: 'structural'
      })
    }
    
    // Wrist Assembly (20 components)
    comps.push({
      id: 'wrist-housing',
      position: [0, 6.5, 0],
      rotation: [0, 0, 0],
      scale: [0.4, 0.5, 0.4],
      color: '#34495e',
      name: 'Wrist Housing',
      type: 'mechanical'
    })
    
    // Wrist joints (12)
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      comps.push({
        id: `wrist-joint-${i}`,
        position: [Math.cos(angle) * 0.25, 6.5, Math.sin(angle) * 0.25],
        rotation: [0, 0, 0],
        scale: [0.05, 0.05, 0.05],
        color: '#95a5a6',
        name: `Wrist Joint ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // End Effector Assembly (24 components)
    comps.push({
      id: 'gripper-base',
      position: [0, 7.0, 0],
      rotation: [0, 0, 0],
      scale: [0.3, 0.2, 0.3],
      color: '#34495e',
      name: 'Gripper Base',
      type: 'mechanical'
    })
    
    // Gripper fingers (6)
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? 1 : -1
      comps.push({
        id: `finger-${i}`,
        position: [side * 0.15, 7.3, 0],
        rotation: [0, 0, side * 0.1],
        scale: [0.08, 0.4, 0.15],
        color: '#e67e22',
        name: `Gripper Finger ${i + 1}`,
        type: 'mechanical'
      })
      
      // Finger segments (2 per finger)
      for (let j = 0; j < 2; j++) {
        comps.push({
          id: `finger-${i}-segment-${j}`,
          position: [side * 0.15, 7.5 + j * 0.15, 0],
          rotation: [0, 0, side * (0.1 + j * 0.05)],
          scale: [0.06, 0.12, 0.12],
          color: '#d35400',
          name: `Finger ${i + 1} Segment ${j + 1}`,
          type: 'mechanical'
        })
      }
    }
    
    // Gripper actuators (4)
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      comps.push({
        id: `gripper-actuator-${i}`,
        position: [Math.cos(angle) * 0.2, 7.0, Math.sin(angle) * 0.2],
        rotation: [0, 0, 0],
        scale: [0.04, 0.08, 0.04],
        color: '#e74c3c',
        name: `Gripper Actuator ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Sensor array (8)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      comps.push({
        id: `sensor-${i}`,
        position: [Math.cos(angle) * 0.25, 7.8, Math.sin(angle) * 0.25],
        rotation: [0, 0, 0],
        scale: [0.03, 0.03, 0.03],
        color: '#9b59b6',
        name: `End Effector Sensor ${i + 1}`,
        type: 'sensor'
      })
    }
    
    return comps
  }, [])

  // Animate rotation for motors
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    const time = state.clock.getElapsedTime()
    
    // Rotate motor components
    groupRef.current.traverse((child) => {
      if (child.userData.id && child.userData.id.includes('motor-rotor')) {
        child.rotation.y = time * 2
      }
      if (child.userData.id && child.userData.id.includes('encoder-disk')) {
        child.rotation.y = time * 4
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