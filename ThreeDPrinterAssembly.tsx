'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'
import { Component } from './Component'

export function ThreeDPrinterAssembly() {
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

  // Industrial FDM 3D Printer components with high granularity
  const components = useMemo(() => {
    const comps = []
    
    // Frame Structure (32 components)
    // Base frame
    comps.push({
      id: 'base-frame',
      position: [0, -2, 0],
      rotation: [0, 0, 0],
      scale: [3, 0.2, 2.5],
      color: '#2c3e50',
      name: 'Base Frame',
      type: 'structural'
    })
    
    // Vertical frame columns (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 2.8
      const z = (Math.floor(i / 2) - 0.5) * 2.3
      comps.push({
        id: `frame-column-${i}`,
        position: [x, 0, z],
        rotation: [0, 0, 0],
        scale: [0.15, 4, 0.15],
        color: '#34495e',
        name: `Frame Column ${i + 1}`,
        type: 'structural'
      })
    }
    
    // Top frame
    comps.push({
      id: 'top-frame',
      position: [0, 2, 0],
      rotation: [0, 0, 0],
      scale: [3, 0.2, 2.5],
      color: '#2c3e50',
      name: 'Top Frame',
      type: 'structural'
    })
    
    // Frame braces (8)
    for (let i = 0; i < 8; i++) {
      const x = (i % 2 - 0.5) * 2.8
      const y = (Math.floor(i / 2) - 1.5) * 1.3
      const z = (Math.floor(i / 4) - 0.5) * 2.3
      comps.push({
        id: `frame-brace-${i}`,
        position: [x, y, z],
        rotation: [0, 0, 0],
        scale: [0.1, 0.1, 2.3],
        color: '#34495e',
        name: `Frame Brace ${i + 1}`,
        type: 'structural'
      })
    }
    
    // Frame brackets (16)
    for (let i = 0; i < 16; i++) {
      const x = (i % 4 - 1.5) * 0.9
      const y = (Math.floor(i / 4) - 1.5) * 1.3
      const z = (Math.floor(i / 8) - 0.5) * 2.3
      comps.push({
        id: `frame-bracket-${i}`,
        position: [x, y, z],
        rotation: [0, 0, 0],
        scale: [0.2, 0.2, 0.2],
        color: '#7f8c8d',
        name: `Frame Bracket ${i + 1}`,
        type: 'fastener'
      })
    }
    
    // Print Bed Assembly (24 components)
    // Heated bed plate
    comps.push({
      id: 'heated-bed',
      position: [0, -1.5, 0],
      rotation: [0, 0, 0],
      scale: [2.5, 0.1, 2],
      color: '#e74c3c',
      name: 'Heated Bed Plate',
      type: 'thermal'
    })
    
    // Bed heating elements (12)
    for (let i = 0; i < 12; i++) {
      const x = (i % 4 - 1.5) * 0.6
      const z = (Math.floor(i / 4) - 0.5) * 0.5
      comps.push({
        id: `heating-element-${i}`,
        position: [x, -1.45, z],
        rotation: [0, 0, 0],
        scale: [0.5, 0.02, 0.4],
        color: '#f39c12',
        name: `Heating Element ${i + 1}`,
        type: 'thermal'
      })
    }
    
    // Bed surface
    comps.push({
      id: 'bed-surface',
      position: [0, -1.4, 0],
      rotation: [0, 0, 0],
      scale: [2.4, 0.05, 1.9],
      color: '#ecf0f1',
      name: 'Bed Surface',
      type: 'surface'
    })
    
    // Bed leveling springs (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 2
      const z = (Math.floor(i / 2) - 0.5) * 1.5
      comps.push({
        id: `bed-spring-${i}`,
        position: [x, -1.7, z],
        rotation: [0, 0, 0],
        scale: [0.15, 0.3, 0.15],
        color: '#95a5a6',
        name: `Bed Leveling Spring ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Bed adjustment knobs (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 2
      const z = (Math.floor(i / 2) - 0.5) * 1.5
      comps.push({
        id: `bed-knob-${i}`,
        position: [x, -1.9, z],
        rotation: [0, 0, 0],
        scale: [0.2, 0.1, 0.2],
        color: '#34495e',
        name: `Bed Adjustment Knob ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Y-Axis System (28 components)
    // Y-axis linear rods (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 1.8
      comps.push({
        id: `y-rod-${i}`,
        position: [x, -1.3, 0],
        rotation: [0, 0, 0],
        scale: [0.08, 0.08, 2.5],
        color: '#bdc3c7',
        name: `Y-Axis Linear Rod ${i + 1}`,
        type: 'linear'
      })
    }
    
    // Y-axis lead screw
    comps.push({
      id: 'y-lead-screw',
      position: [0, -1.3, 0],
      rotation: [0, 0, 0],
      scale: [0.1, 0.1, 2.5],
      color: '#7f8c8d',
      name: 'Y-Axis Lead Screw',
      type: 'drive'
    })
    
    // Y-axis motor
    comps.push({
      id: 'y-motor',
      position: [0, -1.3, -1.8],
      rotation: [0, 0, 0],
      scale: [0.4, 0.4, 0.4],
      color: '#e74c3c',
      name: 'Y-Axis Stepper Motor',
      type: 'electrical'
    })
    
    // Y-axis coupler
    comps.push({
      id: 'y-coupler',
      position: [0, -1.3, -1.5],
      rotation: [0, 0, 0],
      scale: [0.15, 0.15, 0.2],
      color: '#34495e',
      name: 'Y-Axis Coupler',
      type: 'mechanical'
    })
    
    // Y-axis bearings (8)
    for (let i = 0; i < 8; i++) {
      const x = (i % 2 - 0.5) * 1.8
      const z = (Math.floor(i / 2) - 1.5) * 0.8
      comps.push({
        id: `y-bearing-${i}`,
        position: [x, -1.3, z],
        rotation: [0, 0, 0],
        scale: [0.12, 0.12, 0.12],
        color: '#95a5a6',
        name: `Y-Axis Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Y-axis belt
    comps.push({
      id: 'y-belt',
      position: [0, -1.5, 0],
      rotation: [0, 0, 0],
      scale: [0.03, 0.03, 3],
      color: '#2c3e50',
      name: 'Y-Axis Timing Belt',
      type: 'drive'
    })
    
    // Y-axis pulleys (4)
    for (let i = 0; i < 4; i++) {
      const z = (i - 1.5) * 1.2
      comps.push({
        id: `y-pulley-${i}`,
        position: [0, -1.3, z],
        rotation: [0, 0, 0],
        scale: [0.2, 0.2, 0.08],
        color: '#34495e',
        name: `Y-Axis Pulley ${i + 1}`,
        type: 'drive'
      })
    }
    
    // Y-axis limit switches (2)
    for (let i = 0; i < 2; i++) {
      const z = (i - 0.5) * 2.2
      comps.push({
        id: `y-limit-${i}`,
        position: [1.5, -1.2, z],
        rotation: [0, 0, 0],
        scale: [0.1, 0.05, 0.15],
        color: '#27ae60',
        name: `Y-Axis Limit Switch ${i + 1}`,
        type: 'sensor'
      })
    }
    
    // X-Axis Gantry Assembly (36 components)
    // X-axis gantry beam
    comps.push({
      id: 'x-gantry-beam',
      position: [0, 0.5, 0],
      rotation: [0, 0, 0],
      scale: [3, 0.2, 0.3],
      color: '#34495e',
      name: 'X-Axis Gantry Beam',
      type: 'structural'
    })
    
    // X-axis linear rods (2)
    for (let i = 0; i < 2; i++) {
      const z = (i - 0.5) * 0.2
      comps.push({
        id: `x-rod-${i}`,
        position: [0, 0.6, z],
        rotation: [0, 0, 0],
        scale: [3, 0.08, 0.08],
        color: '#bdc3c7',
        name: `X-Axis Linear Rod ${i + 1}`,
        type: 'linear'
      })
    }
    
    // X-axis lead screw
    comps.push({
      id: 'x-lead-screw',
      position: [0, 0.5, 0],
      rotation: [0, 0, 0],
      scale: [3, 0.1, 0.1],
      color: '#7f8c8d',
      name: 'X-Axis Lead Screw',
      type: 'drive'
    })
    
    // X-axis motor
    comps.push({
      id: 'x-motor',
      position: [1.8, 0.5, 0],
      rotation: [0, 0, 0],
      scale: [0.4, 0.4, 0.4],
      color: '#e74c3c',
      name: 'X-Axis Stepper Motor',
      type: 'electrical'
    })
    
    // X-axis carriage
    comps.push({
      id: 'x-carriage',
      position: [0, 0.7, 0],
      rotation: [0, 0, 0],
      scale: [0.6, 0.3, 0.4],
      color: '#2c3e50',
      name: 'X-Axis Carriage',
      type: 'mechanical'
    })
    
    // X-axis bearings (8)
    for (let i = 0; i < 8; i++) {
      const x = (i % 2 - 0.5) * 0.4
      const z = (Math.floor(i / 2) - 0.5) * 0.2
      comps.push({
        id: `x-bearing-${i}`,
        position: [x, 0.7, z],
        rotation: [0, 0, 0],
        scale: [0.1, 0.1, 0.1],
        color: '#95a5a6',
        name: `X-Axis Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // X-axis belt
    comps.push({
      id: 'x-belt',
      position: [0, 0.8, 0],
      rotation: [0, 0, 0],
      scale: [3.5, 0.03, 0.03],
      color: '#2c3e50',
      name: 'X-Axis Timing Belt',
      type: 'drive'
    })
    
    // X-axis pulleys (4)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 1.2
      comps.push({
        id: `x-pulley-${i}`,
        position: [x, 0.5, 0],
        rotation: [0, 0, 0],
        scale: [0.08, 0.2, 0.2],
        color: '#34495e',
        name: `X-Axis Pulley ${i + 1}`,
        type: 'drive'
      })
    }
    
    // X-axis limit switches (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 2.8
      comps.push({
        id: `x-limit-${i}`,
        position: [x, 0.8, 0],
        rotation: [0, 0, 0],
        scale: [0.15, 0.05, 0.1],
        color: '#27ae60',
        name: `X-Axis Limit Switch ${i + 1}`,
        type: 'sensor'
      })
    }
    
    // Z-Axis System (24 components)
    // Z-axis lead screws (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 1.5
      comps.push({
        id: `z-lead-screw-${i}`,
        position: [x, 1.5, 0],
        rotation: [0, 0, 0],
        scale: [0.1, 2, 0.1],
        color: '#7f8c8d',
        name: `Z-Axis Lead Screw ${i + 1}`,
        type: 'drive'
      })
    }
    
    // Z-axis linear rods (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 1.5
      comps.push({
        id: `z-rod-${i}`,
        position: [x, 1.5, 0],
        rotation: [0, 0, 0],
        scale: [0.08, 2, 0.08],
        color: '#bdc3c7',
        name: `Z-Axis Linear Rod ${i + 1}`,
        type: 'linear'
      })
    }
    
    // Z-axis motors (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 1.5
      comps.push({
        id: `z-motor-${i}`,
        position: [x, 2.5, 0],
        rotation: [0, 0, 0],
        scale: [0.4, 0.4, 0.4],
        color: '#e74c3c',
        name: `Z-Axis Stepper Motor ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Z-axis couplers (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 1.5
      comps.push({
        id: `z-coupler-${i}`,
        position: [x, 2.2, 0],
        rotation: [0, 0, 0],
        scale: [0.15, 0.2, 0.15],
        color: '#34495e',
        name: `Z-Axis Coupler ${i + 1}`,
        type: 'mechanical'
      })
    }
    
    // Z-axis carriage
    comps.push({
      id: 'z-carriage',
      position: [0, 0.8, 0],
      rotation: [0, 0, 0],
      scale: [1.8, 0.2, 0.3],
      color: '#2c3e50',
      name: 'Z-Axis Carriage',
      type: 'mechanical'
    })
    
    // Z-axis bearings (8)
    for (let i = 0; i < 8; i++) {
      const x = (i % 2 - 0.5) * 1.5
      const y = 0.8
      comps.push({
        id: `z-bearing-${i}`,
        position: [x, y, 0],
        rotation: [0, 0, 0],
        scale: [0.12, 0.12, 0.12],
        color: '#95a5a6',
        name: `Z-Axis Bearing ${i + 1}`,
        type: 'bearing'
      })
    }
    
    // Z-axis limit switches (2)
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 1.5
      comps.push({
        id: `z-limit-${i}`,
        position: [x, 2.8, 0],
        rotation: [0, 0, 0],
        scale: [0.1, 0.05, 0.15],
        color: '#27ae60',
        name: `Z-Axis Limit Switch ${i + 1}`,
        type: 'sensor'
      })
    }
    
    // Extruder Assembly (32 components)
    // Extruder body
    comps.push({
      id: 'extruder-body',
      position: [0, 0.5, 0],
      rotation: [0, 0, 0],
      scale: [0.4, 0.6, 0.3],
      color: '#34495e',
      name: 'Extruder Body',
      type: 'mechanical'
    })
    
    // Extruder motor
    comps.push({
      id: 'extruder-motor',
      position: [0, 0.5, 0.4],
      rotation: [0, 0, 0],
      scale: [0.3, 0.3, 0.3],
      color: '#e74c3c',
      name: 'Extruder Stepper Motor',
      type: 'electrical'
    })
    
    // Drive gear
    comps.push({
      id: 'drive-gear',
      position: [0, 0.5, 0.15],
      rotation: [0, 0, 0],
      scale: [0.2, 0.2, 0.15],
      color: '#7f8c8d',
      name: 'Drive Gear',
      type: 'mechanical'
    })
    
    // Idler gear
    comps.push({
      id: 'idler-gear',
      position: [0.2, 0.5, 0.15],
      rotation: [0, 0, 0],
      scale: [0.15, 0.15, 0.1],
      color: '#95a5a6',
      name: 'Idler Gear',
      type: 'mechanical'
    })
    
    // Hot end assembly
    comps.push({
      id: 'hot-end',
      position: [0, 0.1, 0],
      rotation: [0, 0, 0],
      scale: [0.15, 0.4, 0.15],
      color: '#e74c3c',
      name: 'Hot End Assembly',
      type: 'thermal'
    })
    
    // Heater block
    comps.push({
      id: 'heater-block',
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [0.12, 0.15, 0.12],
      color: '#c0392b',
      name: 'Heater Block',
      type: 'thermal'
    })
    
    // Heater cartridge
    comps.push({
      id: 'heater-cartridge',
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [0.04, 0.12, 0.04],
      color: '#f39c12',
      name: 'Heater Cartridge',
      type: 'thermal'
    })
    
    // Thermistor
    comps.push({
      id: 'thermistor',
      position: [0.05, 0, 0],
      rotation: [0, 0, 0],
      scale: [0.02, 0.08, 0.02],
      color: '#27ae60',
      name: 'Thermistor',
      type: 'sensor'
    })
    
    // Heat break
    comps.push({
      id: 'heat-break',
      position: [0, 0.15, 0],
      rotation: [0, 0, 0],
      scale: [0.06, 0.1, 0.06],
      color: '#bdc3c7',
      name: 'Heat Break',
      type: 'thermal'
    })
    
    // Heat sink
    comps.push({
      id: 'heat-sink',
      position: [0, 0.25, 0],
      rotation: [0, 0, 0],
      scale: [0.2, 0.15, 0.2],
      color: '#3498db',
      name: 'Heat Sink',
      type: 'thermal'
    })
    
    // Heat sink fins (8)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      comps.push({
        id: `heat-sink-fin-${i}`,
        position: [Math.cos(angle) * 0.15, 0.25, Math.sin(angle) * 0.15],
        rotation: [0, 0, 0],
        scale: [0.02, 0.12, 0.02],
        color: '#2980b9',
        name: `Heat Sink Fin ${i + 1}`,
        type: 'thermal'
      })
    }
    
    // Nozzle
    comps.push({
      id: 'nozzle',
      position: [0, -0.15, 0],
      rotation: [0, 0, 0],
      scale: [0.08, 0.15, 0.08],
      color: '#e67e22',
      name: 'Nozzle',
      type: 'nozzle'
    })
    
    // Nozzle tip
    comps.push({
      id: 'nozzle-tip',
      position: [0, -0.25, 0],
      rotation: [0, 0, 0],
      scale: [0.04, 0.08, 0.04],
      color: '#d35400',
      name: 'Nozzle Tip',
      type: 'nozzle'
    })
    
    // Fan assembly
    comps.push({
      id: 'cooling-fan',
      position: [0, 0.3, 0.3],
      rotation: [0, 0, 0],
      scale: [0.3, 0.3, 0.1],
      color: '#3498db',
      name: 'Part Cooling Fan',
      type: 'cooling'
    })
    
    // Fan blades (4)
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2
      comps.push({
        id: `fan-blade-${i}`,
        position: [Math.cos(angle) * 0.2, 0.3, 0.3 + Math.sin(angle) * 0.2],
        rotation: [0, 0, angle],
        scale: [0.15, 0.02, 0.05],
        color: '#2980b9',
        name: `Fan Blade ${i + 1}`,
        type: 'cooling'
      })
    }
    
    // Filament guide
    comps.push({
      id: 'filament-guide',
      position: [0, 0.8, 0],
      rotation: [0, 0, 0],
      scale: [0.08, 0.15, 0.08],
      color: '#95a5a6',
      name: 'Filament Guide',
      type: 'guide'
    })
    
    // Filament path sensor
    comps.push({
      id: 'filament-sensor',
      position: [0, 0.9, 0],
      rotation: [0, 0, 0],
      scale: [0.06, 0.06, 0.06],
      color: '#f39c12',
      name: 'Filament Path Sensor',
      type: 'sensor'
    })
    
    // Control System (16 components)
    // Main controller board
    comps.push({
      id: 'main-controller',
      position: [0, 1.5, -1.5],
      rotation: [0, 0, 0],
      scale: [0.8, 0.1, 0.6],
      color: '#27ae60',
      name: 'Main Controller Board',
      type: 'electrical'
    })
    
    // Motor drivers (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 0.3
      const z = (Math.floor(i / 2) - 0.5) * 0.4
      comps.push({
        id: `motor-driver-${i}`,
        position: [x, 1.52, z - 1.5],
        rotation: [0, 0, 0],
        scale: [0.15, 0.05, 0.2],
        color: '#e74c3c',
        name: `Motor Driver ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // Power supply
    comps.push({
      id: 'power-supply',
      position: [-1.5, 0, -1],
      rotation: [0, 0, 0],
      scale: [0.6, 0.4, 0.3],
      color: '#34495e',
      name: 'Power Supply',
      type: 'electrical'
    })
    
    // Power supply capacitors (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 0.3
      const y = Math.floor(i / 2) * 0.2 - 0.1
      comps.push({
        id: `power-capacitor-${i}`,
        position: [x - 1.5, y, -1],
        rotation: [0, 0, 0],
        scale: [0.08, 0.15, 0.08],
        color: '#3498db',
        name: `Power Capacitor ${i + 1}`,
        type: 'electrical'
      })
    }
    
    // LCD display
    comps.push({
      id: 'lcd-display',
      position: [1.5, 1, -1.5],
      rotation: [0, 0, 0],
      scale: [0.4, 0.3, 0.05],
      color: '#2c3e50',
      name: 'LCD Display',
      type: 'display'
    })
    
    // Control buttons (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 0.15
      const y = 0.8 - Math.floor(i / 2) * 0.15
      comps.push({
        id: `control-button-${i}`,
        position: [1.5 + x, y, -1.4],
        rotation: [0, 0, 0],
        scale: [0.05, 0.05, 0.03],
        color: '#95a5a6',
        name: `Control Button ${i + 1}`,
        type: 'control'
      })
    }
    
    // SD card slot
    comps.push({
      id: 'sd-card-slot',
      position: [1.5, 1.3, -1.5],
      rotation: [0, 0, 0],
      scale: [0.15, 0.08, 0.05],
      color: '#2c3e50',
      name: 'SD Card Slot',
      type: 'storage'
    })
    
    // Wiring harness (4)
    for (let i = 0; i < 4; i++) {
      const x = (i % 2 - 0.5) * 2
      const y = Math.floor(i / 2) * 1 - 0.5
      comps.push({
        id: `wiring-harness-${i}`,
        position: [x, y, -1.8],
        rotation: [0, 0, 0],
        scale: [0.02, 0.02, 1],
        color: '#2c3e50',
        name: `Wiring Harness ${i + 1}`,
        type: 'electrical'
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
        // Rotate fan blades
        if (child.userData.id.includes('fan-blade')) {
          child.rotation.z = time * 10
        }
        // Rotate drive gear
        if (child.userData.id.includes('drive-gear')) {
          child.rotation.y = time * 2
        }
        // Animate print bed movement
        if (child.userData.id.includes('heated-bed') || 
            child.userData.id.includes('bed-surface')) {
          child.position.z = Math.sin(time * 0.5) * 0.5
        }
        // Animate X-axis movement
        if (child.userData.id.includes('x-carriage')) {
          child.position.x = Math.sin(time * 0.8) * 1
        }
        // Animate Z-axis movement
        if (child.userData.id.includes('z-carriage')) {
          child.position.y = 0.8 + Math.sin(time * 0.6) * 0.3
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