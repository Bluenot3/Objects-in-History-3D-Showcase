import { create } from 'zustand'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const anime = require('animejs')

interface LensState {
  // Theme
  theme: 'graphite' | 'bone'
  
  // Animation states
  explodeProgress: number
  isRotating: boolean
  isPlaying: boolean
  rotationSpeed: number
  
  // Visual settings
  outlineThickness: number
  lineColor: string
  wireframe: boolean
  showFPS: boolean
  
  // Model
  uploadedModel: File | null
  modelUrl: string | null
  
  // Actions
  setTheme: (theme: 'graphite' | 'bone') => void
  setExplodeProgress: (progress: number) => void
  setIsRotating: (rotating: boolean) => void
  setIsPlaying: (playing: boolean) => void
  setRotationSpeed: (speed: number) => void
  setOutlineThickness: (thickness: number) => void
  setLineColor: (color: string) => void
  setWireframe: (enabled: boolean) => void
  setShowFPS: (show: boolean) => void
  setUploadedModel: (file: File | null) => void
  setModelUrl: (url: string | null) => void
  
  // Presets
  applyGraphitePreset: () => void
  applyBonePreset: () => void
  
  // Animation control
  startAutoplay: () => void
  stopAutoplay: () => void
  resetTimeline: () => void
}

let autoplayInstance: any = null

export const useLensStore = create<LensState>((set, get) => ({
  // Initial state
  theme: 'graphite',
  explodeProgress: 0,
  isRotating: true,
  isPlaying: false,
  rotationSpeed: 0.05,
  outlineThickness: 1.0,
  lineColor: '#f6caa2',
  wireframe: false,
  showFPS: false,
  uploadedModel: null,
  modelUrl: null,
  
  // Basic setters
  setTheme: (theme) => set({ theme }),
  setExplodeProgress: (progress) => set({ explodeProgress: progress }),
  setIsRotating: (rotating) => set({ isRotating: rotating }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setRotationSpeed: (speed) => set({ rotationSpeed: speed }),
  setOutlineThickness: (thickness) => set({ outlineThickness: thickness }),
  setLineColor: (color) => set({ lineColor: color }),
  setWireframe: (enabled) => set({ wireframe: enabled }),
  setShowFPS: (show) => set({ showFPS: show }),
  setUploadedModel: (file) => set({ uploadedModel: file }),
  setModelUrl: (url) => set({ modelUrl: url }),
  
  // Presets
  applyGraphitePreset: () => set({
    theme: 'graphite',
    lineColor: '#f6caa2',
    outlineThickness: 1.0,
    wireframe: false,
  }),
  
  applyBonePreset: () => set({
    theme: 'bone',
    lineColor: '#666666',
    outlineThickness: 0.8,
    wireframe: true,
  }),
  
  // Animation control
  startAutoplay: () => {
    const { explodeProgress } = get()
    
    // Stop existing animation
    if (autoplayInstance) {
      autoplayInstance.pause()
    }
    
    // Create new animation
    autoplayInstance = anime({
      targets: { progress: explodeProgress },
      progress: explodeProgress < 0.5 ? 1 : 0,
      duration: 30000,
      easing: 'linear',
      direction: 'alternate',
      loop: true,
      update: function(anim) {
        set({ explodeProgress: anim.animations[0].currentValue })
      },
      complete: () => {
        set({ isPlaying: false })
      }
    })
    
    set({ isPlaying: true })
  },
  
  stopAutoplay: () => {
    if (autoplayInstance) {
      autoplayInstance.pause()
      autoplayInstance = null
    }
    set({ isPlaying: false })
  },
  
  resetTimeline: () => {
    if (autoplayInstance) {
      autoplayInstance.pause()
      autoplayInstance = null
    }
    set({ 
      explodeProgress: 0, 
      isPlaying: false 
    })
  },
}))