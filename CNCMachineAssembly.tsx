'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'
import { Component } from './Component'

export function CNCMachineAssembly() {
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

  // 5-Axis CNC Milling Machine components with extreme granularity
  const components = useMemo(() => {
    const comps = []
    
    // Machine Base Foundation (36 components)
    // Main base foundation
    comps.push({
      id: 'machine-base',
      position: [0, -3, 0],
      rotation: [0, 0, 0],
      scale: [5, 1, 4],
      color: '#2c3e50',
      name: 'Machine Base Foundation',
      type: 'structural'
    })
    
    // Base reinforcement ribs (12)
    for (let i = 0; i < 12; i++) {
      const x = (i % 3 - 1) * 1.5
      const z = (Math.floor(i / 3) - 1.5) * 1.2
      comps.push({
        id: `base-rib-${i}`,
        position: [x, -2.5, z],
        rotation: [0, 0, 0],
        scale: [1.8, 0.3, 0.2],
        color: '#34495e',
        name: `Base Reinforcement Rib ${i + 1}`,
        type: 'structural'
      })
    }
    
    // Leveling feet (6)
    for (let i = 0; i < 6; i++) {
      const x = (i % 3 - 1) * 2
      const z = (Math.floor(i / 3) - 0.5) * 3
      comps.push({
        id: `leveling-foot-${i}`,
        position: [x, -3.5, z],
        rotation: [0, 0, 0],
        scale: [0.3, 0.3, 0.3],
        color: '#7f8c8d',
        name: `Leveling Foot ${i + 1}`,
        type: 'adjustment'
      })
    }
    
    // Base anchor bolts (12)
    for (let i = 0; i < 12; i++) {
      const x = (i % 4 - 1.5) * 1.2
      const z = (Math.floor(i / 4) - 1) * 1.5
      comps.push({
        id: `anchor-bolt-${i}`,
        position: [x, -3.2, z],
        rotation: [0, 0, 0],
        scale: [0.08, 0.4, 0.08],
        color: '#34495e',
        name: `Anchor Bolt ${i + 1}`,
        type: 'fastener'
      })
    }
    
    // Column Assembly (48 components)
    // Main column
    comps.push({
      id: 'main-column',
      position: [0, 1, -2],
      rotation: [0, 0, 0],
      scale: [1.5, 6, 1.5],
      color: '#34495e',
      name: 'Main Column',
      type: 'structural'
    })
    
    // Column reinforcement (8)
    for (let i = 0; i < 8; i++) {
      const y = -2 + i * 0.75
      comps.push({
        id: `column-reinforcement-${i}`,
        position: [0, y, -2],
        rotation: [0, 0, 0],
        scale: [1.6, 0.15, 1.6],
        color: '#2c3e50',
        name: `Column Reinforcement ${i + 1}`,
        type: 'structural'
      })
    }
    
    // Column linear guides (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 0.8
      const z = -2 + (Math.floor(i / 2) - 0.5) * 0.8
      comps.push({
        id: `column-guide-${i}`,
        position: [x, 1, z],
        rotation: [0, 0, 0],
        scale: [0.1, 5, 0.1],
        color: '#bdc3c7',
        name: `Column Linear Guide ${i + 1}`,
        type: 'linear'
      })
    }
    
    // Column ball screw
    comps.push({
      id: 'column-ball-screw',
      position: [0, 1, -2],
      rotation: [0, 0, 0],
      scale: [0.12, 5, 0.12],
      color: '#7f8c8d',
      name: 'Column Ball Screw',
      type: 'drive'
    })
    
    // Column servo motor
    comps.push({
      id: 'column-servo',
      position: [0, 4, -2],
      rotation: [0, 0, 0],
      scale: [0.5, 0.6, 0.5],
      color: '#e74c3c',
      name: 'Column Servo Motor',
      type: 'electrical'
    })
    
    // Column coupler
    comps.push({
      id: 'column-coupler',
      position: [0, 3.5, -2],
      rotation: [0, 0, 0],
      scale: [0.2, 0.3, 0.2],
      color: '#34495e',
      name: 'Column Coupler',
      type: 'mechanical'
    })
    
    // Column bearings (8)
    for (let i = 0; i < 8; i++) {
      const y = -1.5 + i * 0.75
      comps.push({
        id: `column-bearing-${i}`,
        position: [0, y, -2],
        rotation: [0, 0, 0],
        scale: [0.25, 0.15, 0.25],
        color: '#95a5a6',
        name: `Column Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Column limit switches (4)
    for (let i = 0; i < 4; i++) {
      const y = (i - 1.5) * 2
      comps.push({
        id: `column-limit-${i}`,
        position: [1, y, -2],
        rotation: [0, 0, 0],
        scale: [0.1, 0.05, 0.15],
        color: '#27ae60',
        name: `Column Limit Switch ${i + 1}`,
        type: 'sensor'
      })
    }
    
    // Column way covers (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 0.8
      const z = -2 + (Math.floor(i / 2) - 0.5) * 0.8
      comps.push({
        id: `column-way-cover-${i}`,
        position: [x, 1, z],
        rotation: [0, 0, 0],
        scale: [0.15, 5, 0.15],
        color: '#2c3e50',
        name: `Column Way Cover ${i + 1}`,
        type: 'protection'
      })
    }
    
    // Ram Assembly (36 components)
    // Vertical ram
    comps.push({
      id: 'vertical-ram',
      position: [0, 1, -2],
      rotation: [0, 0, 0],
      scale: [1.2, 3, 1],
      color: '#34495e',
      name: 'Vertical Ram',
      type: 'structural'
    })
    
    // Ram saddle
    comps.push({
      id: 'ram-saddle',
      position: [0, 2.5, -2],
      rotation: [0, 0, 0],
      scale: [1.4, 0.8, 1.2],
      color: '#2c3e50',
      name: 'Ram Saddle',
      type: 'structural'
    })
    
    // Ram linear guides (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 0.6
      const z = -2 + (Math.floor(i / 2) - 0.5) * 0.6
      comps.push({
        id: `ram-guide-${i}`,
        position: [x, 2.5, z],
        rotation: [0, 0, 0],
        scale: [0.08, 2.5, 0.08],
        color: '#bdc3c7',
        name: `Ram Linear Guide ${i + 1}`,
        type: 'linear'
      })
    }
    
    // Ram ball screw
    comps.push({
      id: 'ram-ball-screw',
      position: [0, 1.5, -2],
      rotation: [0, 0, 0],
      scale: [0.1, 3, 0.1],
      color: '#7f8c8d',
      name: 'Ram Ball Screw',
      type: 'drive'
    })
    
    // Ram servo motor
    comps.push({
      id: 'ram-servo',
      position: [0, 3.5, -2],
      rotation: [0, 0, 0],
      scale: [0.4, 0.5, 0.4],
      color: '#e74c3c',
      name: 'Ram Servo Motor',
      type: 'electrical'
    })
    
    // Ram bearings (6)
    for (let i = 0; i < 6; i++) {
      const y = 0 + i * 0.5
      comps.push({
        id: `ram-bearing-${i}`,
        position: [0, y, -2],
        rotation: [0, 0, 0],
        scale: [0.2, 0.12, 0.2],
        color: '#95a5a6',
        name: `Ram Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Sp Head Assembly (48 components)
    // Spindle head
    comps.push({
      id: 'spindle-head',
      position: [0, 3.5, -2],
      rotation: [0, 0, 0],
      scale: [1.5, 1.2, 1.5],
      color: '#34495e',
      name: 'Spindle Head',
      type: 'structural'
    })
    
    // Spindle housing
    comps.push({
      id: 'spindle-housing',
      position: [0, 3.5, -2],
      rotation: [0, 0, 0],
      scale: [0.8, 2, 0.8],
      color: '#2c3e50',
      name: 'Spindle Housing',
      type: 'structural'
    })
    
    // Main spindle
    comps.push({
      id: 'main-spindle',
      position: [0, 3.5, -2],
      rotation: [0, 0, 0],
      scale: [0.3, 2.5, 0.3],
      color: '#7f8c8d',
      name: 'Main Spindle',
      type: 'mechanical'
    })
    
    // Spindle bearings (6)
    for (let i = 0; i < 6; i++) {
      const y = 2.5 + i * 0.3
      comps.push({
        id: `spindle-bearing-${i}`,
        position: [0, y, -2],
        rotation: [0, 0, 0],
        scale: [0.4, 0.15, 0.4],
        color: '#95a5a6',
        name: `Spindle Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Spindle motor
    comps.push({
      id: 'spindle-motor',
      position: [0, 5, -2],
      rotation: [0, 0, 0],
      scale: [0.6, 0.8, 0.6],
      color: '#e74c3c',
      name: 'Spindle Motor',
      type: 'electrical'
    })
    
    // Spindle pulleys (2)
    for (let i = 0; i < 2; i++) {
      const y = 4.5 + i * 0.3
      const size = 0.4 - i * 0.1
      comps.push({
        id: `spindle-pulley-${i}`,
        position: [0, y, -2],
        rotation: [0, 0, 0],
        scale: [size, 0.08, size],
        color: '#34495e',
        name: `Spindle Pulley ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Spindle belt
    comps.push({
      id: 'spindle-belt',
      position: [0, 4.8, -2],
      rotation: [0, 0, 0],
      scale: [0.05, 0.05, 0.5],
      color: '#2c3e50',
      name: 'Spindle Belt',
      type: 'drive'
    })
    
    // Tool holder
    comps.push({
      id: 'tool-holder',
      position: [0, 2, -2],
      rotation: [0, 0, 0],
      scale: [0.4, 0.6, 0.4],
      color: '#34495e',
      name: 'Tool Holder',
      type: 'tool'
    })
    
    // Drawbar
    comps.push({
      id: 'drawbar',
      position: [0, 2.3, -2],
      rotation: [0, 0, 0],
      scale: [0.1, 0.8, 0.1],
      color: '#7f8c8d',
      name: 'Drawbar',
      type: 'mechanical'
    })
    
    // Tool clamping mechanism (8)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      comps.push({
        id: `tool-clamp-${i}`,
        position: [Math.cos(angle) * 0.2, 2, -2 + Math.sin(angle) * 0.2],
        rotation: [0, 0, 0],
        scale: [0.08, 0.15, 0.08],
        color: '#e74c3c',
        name: `Tool Clamping Mechanism ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Coolant system (12)
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      comps.push({
        id: `coolant-nozzle-${i}`,
        position: [Math.cos(angle) * 0.5, 2.2, -2 + Math.sin(angle) * 0.5],
        rotation: [0, 0, angle],
        scale: [0.05, 0.1, 0.05],
        color: '#3498db',
        name: `Coolant Nozzle ${i + 1}`,
        type: 'cooling'
      })
    }
    
    // Table Assembly (60 components)
    // Base table
    comps.push({
      id: 'base-table',
      position: [0, -2, 1],
      rotation: [0, 0, 0],
      scale: [4, 0.5, 2.5],
      color: '#34495e',
      name: 'Base Table',
      type: 'structural'
    })
    
    // Table linear guides (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 3
      const z = 1 + (Math.floor(i / 2) - 0.5) * 1.8
      comps.push({
        id: `table-guide-${i}`,
        position: [x, -1.8, z],
        rotation: [0, 0, 0],
        scale: [0.1, 3.5, 0.1],
        color: '#bdc3c7',
        name: `Table Linear Guide ${i + 1}`,
        type: 'linear'
      })
    }
    
    // Table ball screws (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 2
      comps.push({
        id: `table-ball-screw-${i}`,
        position: [x, -1.8, 1],
        rotation: [0, 0, 0],
        scale: [0.12, 3.5, 0.12],
        color: '#7f8c8d',
        name: `Table Ball Screw ${i + 1}`,
        type: 'drive'
      })
    }
    
    // Table servo motors (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 2
      comps.push({
        id: `table-servo-${i}`,
        position: [x, 0, 1],
        rotation: [0, 0, 0],
        scale: [0.4, 0.5, 0.4],
        color: '#e74c3c',
        name: `Table Servo Motor ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Moving table
    comps.push({
      id: 'moving-table',
      position: [0, -1.5, 1],
      rotation: [0, 0, 0],
      scale: [3.5, 0.3, 2],
      color: '#2c3e50',
      name: 'Moving Table',
      type: 'structural'
    })
    
    // Table reinforcement (6)
    for (let i = 0; i < 6; i++) {
      const x = (i % 3 - 1) * 1
      const z = (Math.floor(i / 3) - 0.5) * 1.2
      comps.push({
        id: `table-reinforcement-${i}`,
        position: [x, -1.5, 1 + z],
        rotation: [0, 0, 0],
        scale: [0.8, 0.25, 0.1],
        color: '#34495e',
        name: `Table Reinforcement ${i + 1}`,
        type: 'structural'
      })
    }
    
    // Rotary table (A-axis)
    comps.push({
      id: 'rotary-table',
      position: [0, -1.2, 1],
      rotation: [0, 0, 0],
      scale: [2, 0.4, 1.5],
      color: '#34495e',
      name: 'Rotary Table (A-Axis)',
      type: 'rotary'
    })
    
    // Rotary table bearing
    comps.push({
      id: 'rotary-bearing',
      position: [0, -1.2, 1],
      rotation: [0, 0, 0],
      scale: [1.5, 0.2, 1],
      color: '#95a5a6',
      name: 'Rotary Table Bearing',
      type: 'bearing'
    })
    
    // Rotary drive
    comps.push({
      id: 'rotary-drive',
      position: [0, -0.8, 1],
      rotation: [0, 0, 0],
      scale: [0.5, 0.3, 0.5],
      color: '#e74c3c',
      name: 'Rotary Table Drive',
      type: 'electrical'
    })
    
    // Tilt table (B-axis)
    comps.push({
      id: 'tilt-table',
      position: [0, -0.8, 1],
      rotation: [0, 0, 0],
      scale: [1.8, 0.3, 1.2],
      color: '#34495e',
      name: 'Tilt Table (B-Axis)',
      type: 'rotary'
    })
    
    // Tilt bearings (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 1.2
      comps.push({
        id: `tilt-bearing-${i}`,
        position: [x, -0.8, 1],
        rotation: [0, 0, 0],
        scale: [0.2, 0.2, 0.2],
        color: '#95a5a6',
        name: `Tilt Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Tilt drive
    comps.push({
      id: 'tilt-drive',
      position: [0, -0.5, 1],
      rotation: [0, 0, 0],
      scale: [0.4, 0.3, 0.4],
      color: '#e74c3c',
      name: 'Tilt Table Drive',
      type: 'electrical'
    })
    
    // Workholding surface
    comps.push({
      id: 'workholding-surface',
      position: [0, -0.5, 1],
      rotation: [0, 0, 0],
      scale: [1.5, 0.1, 1],
      color: '#ecf0f1',
      name: 'Workholding Surface',
      type: 'surface'
    })
    
    // T-slots (6)
    for (let i = 0; i < 6; i++) {
      const x = (i % 3 - 1) * 0.4
      const z = (Math.floor(i / 3) - 0.5) * 0.6
      comps.push({
        id: `t-slot-${i}`,
        position: [x, -0.45, 1 + z],
        rotation: [0, 0, 0],
        scale: [0.05, 0.02, 0.8],
        color: '#2c3e50',
        name: `T-Slot ${i + 1}`,
        type: 'workholding'
      })
    }
    
    // Table limit switches (8)
    for (let i = 0; i < 8; i++) {
      const x = (i % 2 - 0.5) * 3.5
      const z = (Math.floor(i / 2) - 1.5) * 1.5
      comps.push({
        id: `table-limit-${i}`,
        position: [x, -1.2, 1 + z],
        rotation: [0, 0, 0],
        scale: [0.1, 0.05, 0.1],
        color: '#27ae60',
        name: `Table Limit Switch ${i + 1}`,
        type: 'sensor'
      })
    }
    
    // Automatic Tool Changer (48 components)
    // Tool carousel base
    comps.push({
      id: 'tool-carousel-base',
      position: [3, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 0.3, 1],
      color: '#34495e',
      name: 'Tool Carousel Base',
      type: 'structural'
    })
    
    // Tool carousel turntable
    comps.push({
      id: 'tool-carousel-turntable',
      position: [3, 0.2, 0],
      rotation: [0, 0, 0],
      scale: [0.9, 0.1, 0.9],
      color: '#2c3e50',
      name: 'Tool Carousel Turntable',
      type: 'mechanical'
    })
    
    // Tool pockets (24)
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2
      const radius = 0.6
      comps.push({
        id: `tool-pocket-${i}`,
        position: [3 + Math.cos(angle) * radius, 0.3, Math.sin(angle) * radius],
        rotation: [0, 0, 0],
        scale: [0.15, 0.2, 0.15],
        color: '#7f8c8d',
        name: `Tool Pocket ${i + 1}`,
        type: 'tool'
      })
    }
    
    // Tools in pockets (12)
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      const radius = 0.6
      comps.push({
        id: `tool-${i}`,
        position: [3 + Math.cos(angle) * radius, 0.5, Math.sin(angle) * radius],
        rotation: [0, 0, 0],
        scale: [0.08, 0.3, 0.08],
        color: '#e67e22',
        name: `Tool ${i + 1}`,
        type: 'tool'
      })
    }
    
    // Tool change arm
    comps.push({
      id: 'tool-change-arm',
      position: [2, 1, 0],
      rotation: [0, 0, 0],
      scale: [0.8, 0.15, 0.2],
      color: '#34495e',
      name: 'Tool Change Arm',
      type: 'mechanical'
    })
    
    // Tool change gripper (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 0.3
      const z = (Math.floor(i / 2) - 0.5) * 0.1
      comps.push({
        id: `tool-gripper-${i}`,
        position: [2 + x, 1, z],
        rotation: [0, 0, 0],
        scale: [0.08, 0.1, 0.08],
        color: '#e74c3c',
        name: `Tool Change Gripper ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Tool change arm servo
    comps.push({
      id: 'tool-change-servo',
      position: [2.5, 1, 0],
      rotation: [0, 0, 0],
      scale: [0.3, 0.3, 0.3],
      color: '#e74c3c',
      name: 'Tool Change Arm Servo',
      type: 'electrical'
    })
    
    // Tool carousel drive
    comps.push({
      id: 'carousel-drive',
      position: [3, -0.3, 0],
      rotation: [0, 0, 0],
      scale: [0.3, 0.2, 0.3],
      color: '#e74c3c',
      name: 'Tool Carousel Drive',
      type: 'electrical'
    })
    
    // Control System (32 components)
    // Control cabinet
    comps.push({
      id: 'control-cabinet',
      position: [-3, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 2, 0.8],
      color: '#34495e',
      name: 'Control Cabinet',
      type: 'electrical'
    })
    
    // CNC controller
    comps.push({
      id: 'cnc-controller',
      position: [-3.2, 0.5, 0],
      rotation: [0, 0, 0],
      scale: [0.6, 0.4, 0.2],
      color: '#27ae60',
      name: 'CNC Controller',
      type: 'electrical'
    })
    
    // Servo drives (8)
    for (let i = 0; i < 8; i++) {
      const x = -3.2 + (i % 2) * 0.3
      const y = -0.5 + Math.floor(i / 2) * 0.3
      comps.push({
        id: `servo-drive-${i}`,
        position: [x, y, 0],
        rotation: [0, 0, 0],
        scale: [0.2, 0.15, 0.15],
        color: '#e74c3c',
        name: `Servo Drive ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Power supplies (4)
    for (let i = 0; i < 4; i++) {
      const y = -0.5 + i * 0.3
      comps.push({
        id: `power-supply-${i}`,
        position: [-3.2, y, 0.3],
        rotation: [0, 0, 0],
        scale: [0.25, 0.2, 0.15],
        color: '#3498db',
        name: `Power Supply ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Control panel
    comps.push({
      id: 'control-panel',
      position: [-3, 1.5, 0],
      rotation: [0, 0, 0],
      scale: [0.8, 0.6, 0.1],
      color: '#2c3e50',
      name: 'Control Panel',
      type: 'control'
    })
    
    // Display screen
    comps.push({
      id: 'display-screen',
      position: [-3, 1.5, 0.05],
      rotation: [0, 0, 0],
      scale: [0.6, 0.4, 0.02],
      color: '#ecf0f1',
      name: 'Display Screen',
      type: 'display'
    })
    
    // Control buttons (16)
    for (let i = 0; i < 16; i++) {
      const x = -3.3 + (i % 4) * 0.15
      const y = 1.3 - Math.floor(i / 4) * 0.1
      comps.push({
        id: `control-button-${i}`,
        position: [x, y, 0.1],
        rotation: [0, 0, 0],
        scale: [0.04, 0.04, 0.02],
        color: '#95a5a6',
        name: `Control Button ${i + 1}`,
        type: 'control'
      })
    }
    
    // Emergency stop
    comps.push({
      id: 'emergency-stop',
      position: [-2.5, 1.5, 0.1],
      rotation: [0, 0, 0],
      scale: [0.08, 0.08, 0.04],
      color: '#e74c3c',
      name: 'Emergency Stop',
      type: 'safety'
    })
    
    // Handwheel
    comps.push({
      id: 'handwheel',
      position: [-2.5, 1.2, 0.1],
      rotation: [0, 0, 0],
      scale: [0.1, 0.1, 0.05],
      color: '#7f8c8d',
      name: 'Handwheel',
      type: 'control'
    })
    
    // Cooling system (12)
    for (let i = 0; i < 12; i++) {
      const x = -3.2 + (i % 3) * 0.2
      const y = -0.8 + Math.floor(i / 3) * 0.2
      comps.push({
        id: `cooling-fan-${i}`,
        position: [x, y, -0.5],
        rotation: [0, 0, 0],
        scale: [0.15, 0.15, 0.05],
        color: '#3498db',
        name: `Cooling Fan ${i + 1}`,
        type: 'cooling'
      })
    }
    
    // Wiring and sensors (16)
    for (let i = 0; i < 16; i++) {
      const x = (i % 4 - 1.5) * 0.5
      const y = -2 + Math.floor(i / 4) * 0.5
      const z = -2.5
      comps.push({
        id: `sensor-${i}`,
        position: [x, y, z],
        rotation: [0, 0, 0],
        scale: [0.05, 0.08, 0.05],
        color: '#f39c12',
        name: `Machine Sensor ${i + 1}`,
        type: 'sensor'
      })
    }
    
    return comps
  }, [])

  // Animate moving components
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    const time = state.clock.getElapsedTime()
    
    groupRef.current.traverse((child) => {
      if (child.userData.id) {
        // Rotate spindle
        if (child.userData.id.includes('main-spindle')) {
          child.rotation.y = time * 8
        }
        // Rotate tool carousel
        if (child.userData.id.includes('tool-carousel-turntable')) {
          child.rotation.y = time * 0.5
        }
        // Animate tool change arm
        if (child.userData.id.includes('tool-change-arm')) {
          child.rotation.z = Math.sin(time * 2) * 0.3
        }
        // Animate table movements
        if (child.userData.id.includes('moving-table')) {
          child.position.x = Math.sin(time * 0.8) * 0.5
        }
        // Animate rotary table
        if (child.userData.id.includes('rotary-table')) {
          child.rotation.y = time * 1
        }
        // Animate tilt table
        if (child.userData.id.includes('tilt-table')) {
          child.rotation.x = Math.sin(time * 1.5) * 0.2
        }
        // Animate ram movement
        if (child.userData.id.includes('vertical-ram')) {
          child.position.y = 1 + Math.sin(time * 0.6) * 0.3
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