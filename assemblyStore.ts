import { create } from 'zustand'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const anime = require('animejs')

export type AssemblyType = 'lens' | 'watch' | 'jetEngine' | 'camera' | 'piano' | 'mri' | 'telescope' | 'steamEngine' | 'particleAccelerator' | 'roboticArm' | 'dieselEngine' | 'windTurbine' | '3dPrinter' | 'cncMachine'

interface AssemblyState {
  currentAssembly: AssemblyType
  assemblies: Record<AssemblyType, {
    name: string
    description: string
    componentCount: number
    complexity: 'basic' | 'intermediate' | 'advanced' | 'masterpiece'
    category: 'optics' | 'mechanical' | 'aerospace' | 'medical' | 'scientific' | 'musical'
  }>
  
  // Animation states
  explodeProgress: number
  isRotating: boolean
  isPlaying: boolean
  rotationSpeed: number
  autoRotateSpeed: number
  
  // Visual settings
  outlineThickness: number
  lineColor: string
  wireframe: boolean
  showFPS: boolean
  showLabels: boolean
  showAnnotations: boolean
  showGrid: boolean
  showAxes: boolean
  showMeasurements: boolean
  showComponentInfo: boolean
  showConnections: boolean
  showFlowLines: boolean
  
  // Material settings
  materialQuality: 'basic' | 'standard' | 'premium' | 'ultra'
  metallic: number
  roughness: number
  anisotropy: number
  clearcoat: number
  clearcoatRoughness: number
  sheen: number
  sheenRoughness: number
  iridescence: number
  emissive: number
  transmission: number
  thickness: number
  
  // Animation settings
  animationSpeed: number
  springTension: number
  springFriction: number
  damping: number
  mass: number
  stiffness: number
  
  // Lighting settings
  ambientIntensity: number
  directionalIntensity: number
  directionalPosition: [number, number, number]
  pointLightIntensity: number
  pointLightPosition: [number, number, number]
  spotLightIntensity: number
  spotLightPosition: [number, number, number]
  spotLightAngle: number
  environmentIntensity: number
  
  // Camera settings
  fov: number
  near: number
  far: number
  focusDistance: number
  aperture: number
  
  // Physics simulation
  enablePhysics: boolean
  gravity: number
  friction: number
  restitution: number
  
  // Component interaction
  selectedComponent: string | null
  hoveredComponent: string | null
  componentHighlightColor: string
  selectionMode: 'single' | 'multiple' | 'group'
  
  // Display modes
  displayMode: 'solid' | 'wireframe' | 'points' | 'transparent' | 'x-ray'
  renderMode: 'standard' | 'physical' | 'depth' | 'normal' | 'metalness'
  
  // Actions
  setCurrentAssembly: (assembly: AssemblyType) => void
  setExplodeProgress: (progress: number) => void
  setIsRotating: (rotating: boolean) => void
  setIsPlaying: (playing: boolean) => void
  setRotationSpeed: (speed: number) => void
  setAutoRotateSpeed: (speed: number) => void
  setOutlineThickness: (thickness: number) => void
  setLineColor: (color: string) => void
  setWireframe: (enabled: boolean) => void
  setShowFPS: (show: boolean) => void
  setShowLabels: (show: boolean) => void
  setShowAnnotations: (show: boolean) => void
  setMaterialQuality: (quality: 'basic' | 'standard' | 'premium' | 'ultra') => void
  setMetallic: (value: number) => void
  setRoughness: (value: number) => void
  setAnisotropy: (value: number) => void
  setClearcoat: (value: number) => void
  setClearcoatRoughness: (value: number) => void
  setSheen: (value: number) => void
  setSheenRoughness: (value: number) => void
  setIridescence: (value: number) => void
  setEmissive: (value: number) => void
  setTransmission: (value: number) => void
  setThickness: (value: number) => void
  setAnimationSpeed: (speed: number) => void
  setSpringTension: (tension: number) => void
  setSpringFriction: (friction: number) => void
  setDamping: (damping: number) => void
  setMass: (mass: number) => void
  setStiffness: (stiffness: number) => void
  setAmbientIntensity: (intensity: number) => void
  setDirectionalIntensity: (intensity: number) => void
  setDirectionalPosition: (position: [number, number, number]) => void
  setPointLightIntensity: (intensity: number) => void
  setPointLightPosition: (position: [number, number, number]) => void
  setSpotLightIntensity: (intensity: number) => void
  setSpotLightPosition: (position: [number, number, number]) => void
  setSpotLightAngle: (angle: number) => void
  setEnvironmentIntensity: (intensity: number) => void
  setFov: (fov: number) => void
  setNear: (near: number) => void
  setFar: (far: number) => void
  setFocusDistance: (distance: number) => void
  setAperture: (aperture: number) => void
  setEnablePhysics: (enabled: boolean) => void
  setGravity: (gravity: number) => void
  setFriction: (friction: number) => void
  setRestitution: (restitution: number) => void
  setSelectedComponent: (component: string | null) => void
  setHoveredComponent: (component: string | null) => void
  setComponentHighlightColor: (color: string) => void
  setSelectionMode: (mode: 'single' | 'multiple' | 'group') => void
  setDisplayMode: (mode: 'solid' | 'wireframe' | 'points' | 'transparent' | 'x-ray') => void
  setRenderMode: (mode: 'standard' | 'physical' | 'depth' | 'normal' | 'metalness') => void
  setShowGrid: (show: boolean) => void
  setShowAxes: (show: boolean) => void
  setShowMeasurements: (show: boolean) => void
  setShowComponentInfo: (show: boolean) => void
  setShowConnections: (show: boolean) => void
  setShowFlowLines: (show: boolean) => void
  
  // Animation control
  startAutoplay: () => void
  stopAutoplay: () => void
  resetTimeline: () => void
  
  // Presets
  applyTechnicalPreset: () => void
  applyArtisticPreset: () => void
  applyCADPreset: () => void
}

let autoplayInstance: NodeJS.Timeout | null = null

export const useAssemblyStore = create<AssemblyState>((set, get) => ({
  // Initial state
  currentAssembly: 'lens',
  assemblies: {
    lens: {
      name: 'Professional Camera Lens',
      description: 'Multi-element optical assembly with advanced coatings, image stabilization, and precision mechanics',
      componentCount: 156,
      complexity: 'masterpiece',
      category: 'optics'
    },
    watch: {
      name: 'Tourbillon Chronograph',
      description: 'Swiss mechanical watch with tourbillon, perpetual calendar, and minute repeater',
      componentCount: 156,
      complexity: 'masterpiece',
      category: 'mechanical'
    },
    jetEngine: {
      name: 'Turbofan Jet Engine',
      description: 'High-bypass turbofan with compressor, combustion chamber, and turbine stages',
      componentCount: 89,
      complexity: 'advanced',
      category: 'aerospace'
    },
    camera: {
      name: 'Vintage Range Finder Camera',
      description: 'Classic rangefinder camera with coupled rangefinder and leaf shutter system',
      componentCount: 67,
      complexity: 'advanced',
      category: 'optics'
    },
    piano: {
      name: 'Concert Grand Piano Action',
      description: '88-key piano action with repetition, escapement, and damper mechanisms',
      componentCount: 264,
      complexity: 'masterpiece',
      category: 'musical'
    },
    mri: {
      name: '3 Tesla MRI System',
      description: 'Medical imaging system with superconducting magnet and gradient coils',
      componentCount: 43,
      complexity: 'advanced',
      category: 'medical'
    },
    telescope: {
      name: 'Ritchey-Chrétien Telescope',
      description: 'Professional astronomical telescope with primary mirror and corrector plates',
      componentCount: 38,
      complexity: 'advanced',
      category: 'scientific'
    },
    steamEngine: {
      name: 'Corliss Steam Engine',
      description: 'Historical steam engine with Corliss valve gear and flywheel governor',
      componentCount: 78,
      complexity: 'advanced',
      category: 'mechanical'
    },
    particleAccelerator: {
      name: 'Compact Synchrotron',
      description: 'Particle accelerator with bending magnets, quadrupoles, and RF cavities',
      componentCount: 124,
      complexity: 'masterpiece',
      category: 'scientific'
    },
    roboticArm: {
      name: '6-DOF Industrial Robotic Arm',
      description: 'Six-axis articulated robot with precision servos and end effector',
      componentCount: 186,
      complexity: 'masterpiece',
      category: 'mechanical'
    },
    dieselEngine: {
      name: 'V12 Marine Diesel Engine',
      description: 'High-performance marine engine with turbocharging and common rail injection',
      componentCount: 312,
      complexity: 'masterpiece',
      category: 'mechanical'
    },
    windTurbine: {
      name: '3MW Wind Turbine',
      description: 'Utility-scale wind turbine with pitch control and gearbox system',
      componentCount: 428,
      complexity: 'masterpiece',
      category: 'aerospace'
    },
    '3dPrinter': {
      name: 'Industrial FDM 3D Printer',
      description: 'High-precision additive manufacturing system with heated chamber',
      componentCount: 167,
      complexity: 'advanced',
      category: 'mechanical'
    },
    cncMachine: {
      name: '5-Axis CNC Milling Machine',
      description: 'Precision computer numerical control machine with automatic tool changer',
      componentCount: 289,
      complexity: 'masterpiece',
      category: 'mechanical'
    }
  },
  
  explodeProgress: 0,
  isRotating: true,
  isPlaying: false,
  rotationSpeed: 0.05,
  autoRotateSpeed: 0.5,
  outlineThickness: 1.0,
  lineColor: '#f6caa2',
  wireframe: false,
  showFPS: false,
  showLabels: false,
  showAnnotations: false,
  showGrid: false,
  showAxes: false,
  showMeasurements: false,
  showComponentInfo: false,
  showConnections: false,
  showFlowLines: false,
  materialQuality: 'premium',
  metallic: 0.3,
  roughness: 0.4,
  anisotropy: 0.0,
  clearcoat: 0.0,
  clearcoatRoughness: 0.0,
  sheen: 0.0,
  sheenRoughness: 0.0,
  iridescence: 0.0,
  emissive: 0.0,
  transmission: 0.0,
  thickness: 0.0,
  animationSpeed: 1.0,
  springTension: 80,
  springFriction: 10,
  damping: 0.5,
  mass: 1.0,
  stiffness: 100,
  ambientIntensity: 0.4,
  directionalIntensity: 0.8,
  directionalPosition: [5, 5, 5],
  pointLightIntensity: 0.5,
  pointLightPosition: [-5, 5, -5],
  spotLightIntensity: 0.6,
  spotLightPosition: [0, 10, 0],
  spotLightAngle: 0.3,
  environmentIntensity: 1.0,
  fov: 50,
  near: 0.1,
  far: 1000,
  focusDistance: 10,
  aperture: 0.0,
  enablePhysics: false,
  gravity: 9.81,
  friction: 0.5,
  restitution: 0.3,
  selectedComponent: null,
  hoveredComponent: null,
  componentHighlightColor: '#ff6b6b',
  selectionMode: 'single',
  displayMode: 'solid',
  renderMode: 'standard',
  
  // Basic setters
  setCurrentAssembly: (assembly) => set({ currentAssembly: assembly }),
  setExplodeProgress: (progress) => set({ explodeProgress: progress }),
  setIsRotating: (rotating) => set({ isRotating: rotating }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setRotationSpeed: (speed) => set({ rotationSpeed: speed }),
  setAutoRotateSpeed: (speed) => set({ autoRotateSpeed: speed }),
  setOutlineThickness: (thickness) => set({ outlineThickness: thickness }),
  setLineColor: (color) => set({ lineColor: color }),
  setWireframe: (enabled) => set({ wireframe: enabled }),
  setShowFPS: (show) => set({ showFPS: show }),
  setShowLabels: (show) => set({ showLabels: show }),
  setShowAnnotations: (show) => set({ showAnnotations: show }),
  setMaterialQuality: (quality) => set({ materialQuality: quality }),
  setMetallic: (value) => set({ metallic: value }),
  setRoughness: (value) => set({ roughness: value }),
  setAnisotropy: (value) => set({ anisotropy: value }),
  setClearcoat: (value) => set({ clearcoat: value }),
  setClearcoatRoughness: (value) => set({ clearcoatRoughness: value }),
  setSheen: (value) => set({ sheen: value }),
  setSheenRoughness: (value) => set({ sheenRoughness: value }),
  setIridescence: (value) => set({ iridescence: value }),
  setEmissive: (value) => set({ emissive: value }),
  setTransmission: (value) => set({ transmission: value }),
  setThickness: (value) => set({ thickness: value }),
  setAnimationSpeed: (speed) => set({ animationSpeed: speed }),
  setSpringTension: (tension) => set({ springTension: tension }),
  setSpringFriction: (friction) => set({ springFriction: friction }),
  setDamping: (damping) => set({ damping: damping }),
  setMass: (mass) => set({ mass: mass }),
  setStiffness: (stiffness) => set({ stiffness: stiffness }),
  setAmbientIntensity: (intensity) => set({ ambientIntensity: intensity }),
  setDirectionalIntensity: (intensity) => set({ directionalIntensity: intensity }),
  setDirectionalPosition: (position) => set({ directionalPosition: position }),
  setPointLightIntensity: (intensity) => set({ pointLightIntensity: intensity }),
  setPointLightPosition: (position) => set({ pointLightPosition: position }),
  setSpotLightIntensity: (intensity) => set({ spotLightIntensity: intensity }),
  setSpotLightPosition: (position) => set({ spotLightPosition: position }),
  setSpotLightAngle: (angle) => set({ spotLightAngle: angle }),
  setEnvironmentIntensity: (intensity) => set({ environmentIntensity: intensity }),
  setFov: (fov) => set({ fov: fov }),
  setNear: (near) => set({ near: near }),
  setFar: (far) => set({ far: far }),
  setFocusDistance: (distance) => set({ focusDistance: distance }),
  setAperture: (aperture) => set({ aperture: aperture }),
  setEnablePhysics: (enabled) => set({ enablePhysics: enabled }),
  setGravity: (gravity) => set({ gravity: gravity }),
  setFriction: (friction) => set({ friction: friction }),
  setRestitution: (restitution) => set({ restitution: restitution }),
  setSelectedComponent: (component) => set({ selectedComponent: component }),
  setHoveredComponent: (component) => set({ hoveredComponent: component }),
  setComponentHighlightColor: (color) => set({ componentHighlightColor: color }),
  setSelectionMode: (mode) => set({ selectionMode: mode }),
  setDisplayMode: (mode) => set({ displayMode: mode }),
  setRenderMode: (mode) => set({ renderMode: mode }),
  setShowGrid: (show) => set({ showGrid: show }),
  setShowAxes: (show) => set({ showAxes: show }),
  setShowMeasurements: (show) => set({ showMeasurements: show }),
  setShowComponentInfo: (show) => set({ showComponentInfo: show }),
  setShowConnections: (show) => set({ showConnections: show }),
  setShowFlowLines: (show) => set({ showFlowLines: show }),
  
  // Presets
  applyTechnicalPreset: () => set({
    lineColor: '#00ff88',
    outlineThickness: 0.8,
    wireframe: false,
    materialQuality: 'ultra',
    metallic: 0.7,
    roughness: 0.2,
    anisotropy: 0.3,
    showLabels: true,
    showAnnotations: true
  }),
  
  applyArtisticPreset: () => set({
    lineColor: '#ff6b6b',
    outlineThickness: 1.2,
    wireframe: false,
    materialQuality: 'premium',
    metallic: 0.2,
    roughness: 0.6,
    anisotropy: 0.0,
    showLabels: false,
    showAnnotations: false
  }),
  
  applyCADPreset: () => set({
    lineColor: '#ffffff',
    outlineThickness: 0.5,
    wireframe: true,
    materialQuality: 'standard',
    metallic: 0.4,
    roughness: 0.8,
    anisotropy: 0.1,
    showLabels: true,
    showAnnotations: true
  }),
  
  // Animation control
  startAutoplay: () => {
    const { explodeProgress, animationSpeed } = get()
    
    // Stop existing animation
    if (autoplayInstance) {
      clearInterval(autoplayInstance)
    }
    
    let direction = explodeProgress < 0.5 ? 1 : -1
    let currentProgress = explodeProgress
    
    autoplayInstance = setInterval(() => {
      currentProgress += direction * 0.01 * animationSpeed
      
      if (currentProgress >= 1) {
        currentProgress = 1
        direction = -1
      } else if (currentProgress <= 0) {
        currentProgress = 0
        direction = 1
      }
      
      set({ explodeProgress: currentProgress })
    }, 16) // ~60fps
    
    set({ isPlaying: true })
  },
  
  stopAutoplay: () => {
    if (autoplayInstance) {
      clearInterval(autoplayInstance)
      autoplayInstance = null
    }
    set({ isPlaying: false })
  },
  
  resetTimeline: () => {
    if (autoplayInstance) {
      clearInterval(autoplayInstance)
      autoplayInstance = null
    }
    set({ 
      explodeProgress: 0, 
      isPlaying: false 
    })
  },
}))