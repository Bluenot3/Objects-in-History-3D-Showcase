'use client'

import { useState } from 'react'
import { useLensStore } from '@/stores/lensStore'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, Download, Camera, FileJson } from 'lucide-react'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const anime = require('animejs')

export function ControlPanel() {
  const {
    theme,
    explodeProgress,
    isRotating,
    isPlaying,
    outlineThickness,
    lineColor,
    wireframe,
    showFPS,
    setTheme,
    setExplodeProgress,
    setIsRotating,
    setIsPlaying,
    setOutlineThickness,
    setLineColor,
    setWireframe,
    setShowFPS,
    applyGraphitePreset,
    applyBonePreset,
    startAutoplay,
    stopAutoplay,
    resetTimeline,
  } = useLensStore()

  const [isAnimating, setIsAnimating] = useState(false)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && (file.name.endsWith('.glb') || file.name.endsWith('.gltf'))) {
      // Handle file upload
      const url = URL.createObjectURL(file)
      // This would be implemented with actual model loading
      console.log('Model uploaded:', file.name, url)
    }
  }

  const handleExportPNG = () => {
    // Export current frame as PNG
    const canvas = document.querySelector('canvas')
    if (canvas) {
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = 'zen-lens-exploded.png'
          a.click()
          URL.revokeObjectURL(url)
        }
      }, 'image/png', 1.0)
    }
  }

  const handleExportJSON = () => {
    // Export current pose as JSON
    const poseData = {
      timestamp: Date.now(),
      explodeProgress,
      isRotating,
      theme,
      outlineThickness,
      lineColor,
      wireframe,
    }
    
    const blob = new Blob([JSON.stringify(poseData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'zen-lens-pose.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleExplodeChange = (value: number[]) => {
    if (isPlaying) {
      stopAutoplay()
    }
    setExplodeProgress(value[0])
    
    // Add micro-animation to slider
    if (!isAnimating) {
      setIsAnimating(true)
      anime({
        targets: '.explode-slider',
        scale: [1, 1.02, 1],
        duration: 200,
        easing: 'spring(1, 80, 10, 0)',
        complete: () => setIsAnimating(false)
      })
    }
  }

  const handlePlayPause = () => {
    if (isPlaying) {
      stopAutoplay()
    } else {
      startAutoplay()
    }
  }

  return (
    <div className="w-80 h-full bg-black/10 backdrop-blur-sm border-r border-white/10 p-4 overflow-y-auto">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">ZEN Lens</h1>
          <p className="text-white/60 text-sm">Exploded View</p>
        </div>

        {/* Theme Presets */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm">Theme Presets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant={theme === 'graphite' ? 'default' : 'outline'}
              className="w-full justify-start"
              onClick={() => {
                applyGraphitePreset()
                anime({
                  targets: '.theme-button',
                  scale: [0.95, 1.05, 1],
                  duration: 300,
                  easing: 'spring(1, 80, 10, 0)'
                })
              }}
            >
              Graphite Toon
            </Button>
            <Button
              variant={theme === 'bone' ? 'default' : 'outline'}
              className="w-full justify-start"
              onClick={() => {
                applyBonePreset()
                anime({
                  targets: '.theme-button',
                  scale: [0.95, 1.05, 1],
                  duration: 300,
                  easing: 'spring(1, 80, 10, 0)'
                })
              }}
            >
              Bone Wire
            </Button>
          </CardContent>
        </Card>

        {/* Animation Controls */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm">Animation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/80 text-sm">Explode</Label>
              <Slider
                value={[explodeProgress]}
                onValueChange={handleExplodeChange}
                max={1}
                min={0}
                step={0.01}
                className="explode-slider"
              />
              <div className="text-white/60 text-xs text-right">
                {Math.round(explodeProgress * 100)}%
              </div>
            </div>

            <div className="flex items-center justify-between">
              <Label className="text-white/80 text-sm">Auto Rotate</Label>
              <Switch
                checked={isRotating}
                onCheckedChange={setIsRotating}
              />
            </div>

            <div className="flex gap-2">
              <Button
                variant={isPlaying ? 'destructive' : 'default'}
                className="flex-1"
                onClick={handlePlayPause}
              >
                {isPlaying ? 'Pause' : 'Play'}
              </Button>
              <Button
                variant="outline"
                onClick={resetTimeline}
              >
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Visual Settings */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm">Visual Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/80 text-sm">Outline Thickness</Label>
              <Slider
                value={[outlineThickness]}
                onValueChange={(value) => setOutlineThickness(value[0])}
                max={3}
                min={0.1}
                step={0.1}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/80 text-sm">Line Color</Label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={lineColor}
                  onChange={(e) => setLineColor(e.target.value)}
                  className="w-12 h-8 rounded border border-white/20 bg-transparent"
                />
                <input
                  type="text"
                  value={lineColor}
                  onChange={(e) => setLineColor(e.target.value)}
                  className="flex-1 px-2 py-1 text-sm bg-white/10 border border-white/20 rounded text-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <Label className="text-white/80 text-sm">Wireframe</Label>
              <Switch
                checked={wireframe}
                onCheckedChange={setWireframe}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label className="text-white/80 text-sm">FPS Meter</Label>
              <Switch
                checked={showFPS}
                onCheckedChange={setShowFPS}
              />
            </div>
          </CardContent>
        </Card>

        {/* File Operations */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm">File Operations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <input
                type="file"
                accept=".glb,.gltf"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Model
              </Button>
            </div>

            <Separator className="bg-white/10" />

            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportPNG}
                className="text-xs"
              >
                <Camera className="w-3 h-3 mr-1" />
                PNG
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportJSON}
                className="text-xs"
              >
                <FileJson className="w-3 h-3 mr-1" />
                JSON
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}