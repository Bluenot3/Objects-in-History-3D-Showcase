'use client'

import { useRef, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh, Object3D } from 'three'
import { useAssemblyStore } from '@/stores/assemblyStore'
import { LensAssembly } from './assemblies/LensAssembly'
import { WatchAssembly } from './assemblies/WatchAssembly'
import { JetEngineAssembly } from './assemblies/JetEngineAssembly'
import { CameraAssembly } from './assemblies/CameraAssembly'
import { PianoAssembly } from './assemblies/PianoAssembly'
import { MRIAssembly } from './assemblies/MRIAssembly'
import { TelescopeAssembly } from './assemblies/TelescopeAssembly'
import { SteamEngineAssembly } from './assemblies/SteamEngineAssembly'
import { ParticleAcceleratorAssembly } from './assemblies/ParticleAcceleratorAssembly'
import { RoboticArmAssembly } from './assemblies/RoboticArmAssembly'
import { DieselEngineAssembly } from './assemblies/DieselEngineAssembly'
import { WindTurbineAssembly } from './assemblies/WindTurbineAssembly'
import { ThreeDPrinterAssembly } from './assemblies/ThreeDPrinterAssembly'
import { CNCMachineAssembly } from './assemblies/CNCMachineAssembly'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const anime = require('animejs')

// Helper function to animate a mesh's transform with spring easing
export function animatePart(part: Object3D, to: {x?:number;y?:number;z?:number;rx?:number;ry?:number;rz?:number}, dur=1200){
  anime.remove([part.position, part.rotation])
  if (to.x!==undefined || to.y!==undefined || to.z!==undefined) {
    anime({ 
      targets: part.position, 
      x: to.x, 
      y: to.y, 
      z: to.z, 
      duration: dur, 
      easing: 'spring(1, 80, 10, 0)'
    })
  }
  if (to.rx!==undefined || to.ry!==undefined || to.rz!==undefined) {
    anime({ 
      targets: part.rotation, 
      x: to.rx, 
      y: to.ry, 
      z: to.rz, 
      duration: dur, 
      easing: 'spring(1, 80, 10, 0)'
    })
  }
}

export function MasterAssembly() {
  const groupRef = useRef<Group>(null)
  const { 
    currentAssembly,
    explodeProgress, 
    isRotating, 
    rotationSpeed,
    autoRotateSpeed,
    outlineThickness,
    lineColor,
    wireframe,
    showLabels,
    showAnnotations,
    materialQuality,
    metallic,
    roughness,
    anisotropy,
    springTension,
    springFriction
  } = useAssemblyStore()

  // Auto rotation
  useFrame((state, delta) => {
    if (!groupRef.current || !isRotating) return
    
    groupRef.current.rotation.y += autoRotateSpeed * delta
  })

  // Apply explode animation to all children
  useEffect(() => {
    if (!groupRef.current) return
    
    const parts = groupRef.current.children
    
    parts.forEach((part, i) => {
      const explodeOffset = i * 0.15
      const targetZ = explodeOffset * explodeProgress
      
      // Direct property assignment for instant updates
      part.position.x = (Math.random() - 0.5) * explodeProgress * 0.5
      part.position.y = (Math.random() - 0.5) * explodeProgress * 0.3
      part.position.z = targetZ
      
      // Add slight rotation on explode
      if (explodeProgress > 0) {
        part.rotation.x = (Math.random() - 0.5) * explodeProgress * 0.2
        part.rotation.y = (Math.random() - 0.5) * explodeProgress * 0.2
        part.rotation.z = (Math.random() - 0.5) * explodeProgress * 0.1
      } else {
        part.rotation.x = 0
        part.rotation.y = 0
        part.rotation.z = 0
      }
    })
  }, [explodeProgress])

  const renderAssembly = () => {
    switch (currentAssembly) {
      case 'lens':
        return <LensAssembly />
      case 'watch':
        return <WatchAssembly />
      case 'jetEngine':
        return <JetEngineAssembly />
      case 'camera':
        return <CameraAssembly />
      case 'piano':
        return <PianoAssembly />
      case 'mri':
        return <MRIAssembly />
      case 'telescope':
        return <TelescopeAssembly />
      case 'steamEngine':
        return <SteamEngineAssembly />
      case 'particleAccelerator':
        return <ParticleAcceleratorAssembly />
      case 'roboticArm':
        return <RoboticArmAssembly />
      case 'dieselEngine':
        return <DieselEngineAssembly />
      case 'windTurbine':
        return <WindTurbineAssembly />
      case '3dPrinter':
        return <ThreeDPrinterAssembly />
      case 'cncMachine':
        return <CNCMachineAssembly />
      default:
        return <LensAssembly />
    }
  }

  return (
    <group ref={groupRef} key={currentAssembly}>
      {renderAssembly()}
    </group>
  )
}