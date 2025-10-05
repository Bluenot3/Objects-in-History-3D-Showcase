'use client'

import { useState } from 'react'
import { useAssemblyStore } from '@/stores/assemblyStore'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Download, 
  Camera, 
  FileJson, 
  Settings,
  Palette,
  Zap,
  Eye,
  Layers,
  Timer,
  Sun,
  Gauge,
  Box,
  Target,
  Grid3X3,
  Move3D,
  Thermometer,
  Cpu,
  Magnet,
  Activity
} from 'lucide-react'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const anime = require('animejs')

export function AdvancedControlPanel() {
  const {
    explodeProgress,
    isRotating,
    isPlaying,
    outlineThickness,
    lineColor,
    wireframe,
    showFPS,
    showLabels,
    showAnnotations,
    showGrid,
    showAxes,
    showMeasurements,
    showComponentInfo,
    showConnections,
    showFlowLines,
    materialQuality,
    metallic,
    roughness,
    anisotropy,
    clearcoat,
    clearcoatRoughness,
    sheen,
    sheenRoughness,
    iridescence,
    emissive,
    transmission,
    thickness,
    animationSpeed,
    springTension,
    springFriction,
    damping,
    mass,
    stiffness,
    ambientIntensity,
    directionalIntensity,
    directionalPosition,
    pointLightIntensity,
    pointLightPosition,
    spotLightIntensity,
    spotLightPosition,
    spotLightAngle,
    environmentIntensity,
    fov,
    near,
    far,
    focusDistance,
    aperture,
    enablePhysics,
    gravity,
    friction,
    restitution,
    selectedComponent,
    hoveredComponent,
    componentHighlightColor,
    selectionMode,
    displayMode,
    renderMode,
    setExplodeProgress,
    setIsRotating,
    setIsPlaying,
    setOutlineThickness,
    setLineColor,
    setWireframe,
    setShowFPS,
    setShowLabels,
    setShowAnnotations,
    setShowGrid,
    setShowAxes,
    setShowMeasurements,
    setShowComponentInfo,
    setShowConnections,
    setShowFlowLines,
    setMaterialQuality,
    setMetallic,
    setRoughness,
    setAnisotropy,
    setClearcoat,
    setClearcoatRoughness,
    setSheen,
    setSheenRoughness,
    setIridescence,
    setEmissive,
    setTransmission,
    setThickness,
    setAnimationSpeed,
    setSpringTension,
    setSpringFriction,
    setDamping,
    setMass,
    setStiffness,
    setAmbientIntensity,
    setDirectionalIntensity,
    setDirectionalPosition,
    setPointLightIntensity,
    setPointLightPosition,
    setSpotLightIntensity,
    setSpotLightPosition,
    setSpotLightAngle,
    setEnvironmentIntensity,
    setFov,
    setNear,
    setFar,
    setFocusDistance,
    setAperture,
    setEnablePhysics,
    setGravity,
    setFriction,
    setRestitution,
    setSelectedComponent,
    setHoveredComponent,
    setComponentHighlightColor,
    setSelectionMode,
    setDisplayMode,
    setRenderMode,
    applyTechnicalPreset,
    applyArtisticPreset,
    applyCADPreset,
    startAutoplay,
    stopAutoplay,
    resetTimeline,
  } = useAssemblyStore()

  const [isAnimating, setIsAnimating] = useState(false)

  const handleExplodeChange = (value: number[]) => {
    if (isPlaying) {
      stopAutoplay()
    }
    setExplodeProgress(value[0])
  }

  const handlePlayPause = () => {
    if (isPlaying) {
      stopAutoplay()
    } else {
      startAutoplay()
    }
  }

  const handleExportPNG = () => {
    const canvas = document.querySelector('canvas')
    if (canvas) {
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = 'zen-assembly-exploded.png'
          a.click()
          URL.revokeObjectURL(url)
        }
      }, 'image/png', 1.0)
    }
  }

  const handleExportJSON = () => {
    const poseData = {
      timestamp: Date.now(),
      currentAssembly: useAssemblyStore.getState().currentAssembly,
      explodeProgress,
      isRotating,
      materialQuality,
      outlineThickness,
      lineColor,
      wireframe,
      showLabels,
      showAnnotations,
      metallic,
      roughness,
      anisotropy,
      animationSpeed,
      springTension,
      springFriction,
    }
    
    const blob = new Blob([JSON.stringify(poseData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'zen-assembly-pose.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const applyPreset = (presetType: 'technical' | 'artistic' | 'cad') => {
    anime({
      targets: '.preset-button',
      scale: [0.95, 1.05, 1],
      duration: 300,
      easing: 'spring(1, 80, 10, 0)'
    })
    
    if (presetType === 'technical') {
      applyTechnicalPreset()
    } else if (presetType === 'artistic') {
      applyArtisticPreset()
    } else {
      applyCADPreset()
    }
  }

  return (
    <div className="w-80 bg-black/10 backdrop-blur-sm border-r border-white/10 p-4 overflow-y-auto flex-1">
      <div className="space-y-4">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-xl font-bold text-white mb-2">Advanced Controls</h2>
          <p className="text-white/60 text-sm">Master Assembly Settings</p>
        </div>

        <Tabs defaultValue="animation" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white/5 border-white/10">
            <TabsTrigger value="animation" className="text-xs">Animation</TabsTrigger>
            <TabsTrigger value="visual" className="text-xs">Visual</TabsTrigger>
            <TabsTrigger value="physics" className="text-xs">Physics</TabsTrigger>
            <TabsTrigger value="export" className="text-xs">Export</TabsTrigger>
          </TabsList>

          {/* Animation Tab */}
          <TabsContent value="animation" className="space-y-4 mt-4">
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Timer className="w-4 h-4" />
                  Animation Controls
                </CardTitle>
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
                  <Switch checked={isRotating} onCheckedChange={setIsRotating} />
                </div>

                <div className="flex gap-2">
                  <Button
                    variant={isPlaying ? 'destructive' : 'default'}
                    className="flex-1"
                    onClick={handlePlayPause}
                  >
                    {isPlaying ? 'Pause' : 'Play'}
                  </Button>
                  <Button variant="outline" onClick={resetTimeline}>
                    Reset
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Animation Speed</Label>
                  <Slider
                    value={[animationSpeed]}
                    onValueChange={(value) => setAnimationSpeed(value[0])}
                    max={3}
                    min={0.1}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Spring Tension</Label>
                  <Slider
                    value={[springTension]}
                    onValueChange={(value) => setSpringTension(value[0])}
                    max={200}
                    min={10}
                    step={10}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Spring Friction</Label>
                  <Slider
                    value={[springFriction]}
                    onValueChange={(value) => setSpringFriction(value[0])}
                    max={50}
                    min={1}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Damping</Label>
                  <Slider
                    value={[damping]}
                    onValueChange={(value) => setDamping(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Mass</Label>
                  <Slider
                    value={[mass]}
                    onValueChange={(value) => setMass(value[0])}
                    max={5}
                    min={0.1}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Stiffness</Label>
                  <Slider
                    value={[stiffness]}
                    onValueChange={(value) => setStiffness(value[0])}
                    max={500}
                    min={10}
                    step={10}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Visual Tab */}
          <TabsContent value="visual" className="space-y-4 mt-4">
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Display Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Display Mode</Label>
                  <Select value={displayMode} onValueChange={(value: any) => setDisplayMode(value)}>
                    <SelectTrigger className="bg-white/10 border-white/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="solid">Solid</SelectItem>
                      <SelectItem value="wireframe">Wireframe</SelectItem>
                      <SelectItem value="points">Points</SelectItem>
                      <SelectItem value="transparent">Transparent</SelectItem>
                      <SelectItem value="x-ray">X-Ray</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Render Mode</Label>
                  <Select value={renderMode} onValueChange={(value: any) => setRenderMode(value)}>
                    <SelectTrigger className="bg-white/10 border-white/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="physical">Physical</SelectItem>
                      <SelectItem value="depth">Depth</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="metalness">Metalness</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Material Quality</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['basic', 'standard', 'premium', 'ultra'] as const).map((quality) => (
                      <Button
                        key={quality}
                        variant={materialQuality === quality ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setMaterialQuality(quality)}
                        className="text-xs"
                      >
                        {quality}
                      </Button>
                    ))}
                  </div>
                </div>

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

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Component Highlight</Label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={componentHighlightColor}
                      onChange={(e) => setComponentHighlightColor(e.target.value)}
                      className="w-12 h-8 rounded border border-white/20 bg-transparent"
                    />
                    <Select value={selectionMode} onValueChange={(value: any) => setSelectionMode(value)}>
                      <SelectTrigger className="flex-1 bg-white/10 border-white/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single">Single</SelectItem>
                        <SelectItem value="multiple">Multiple</SelectItem>
                        <SelectItem value="group">Group</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Sun className="w-4 h-4" />
                  Material Properties
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Metallic</Label>
                  <Slider
                    value={[metallic]}
                    onValueChange={(value) => setMetallic(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Roughness</Label>
                  <Slider
                    value={[roughness]}
                    onValueChange={(value) => setRoughness(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Anisotropy</Label>
                  <Slider
                    value={[anisotropy]}
                    onValueChange={(value) => setAnisotropy(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Clearcoat</Label>
                  <Slider
                    value={[clearcoat]}
                    onValueChange={(value) => setClearcoat(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Clearcoat Roughness</Label>
                  <Slider
                    value={[clearcoatRoughness]}
                    onValueChange={(value) => setClearcoatRoughness(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Sheen</Label>
                  <Slider
                    value={[sheen]}
                    onValueChange={(value) => setSheen(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Iridescence</Label>
                  <Slider
                    value={[iridescence]}
                    onValueChange={(value) => setIridescence(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Emissive</Label>
                  <Slider
                    value={[emissive]}
                    onValueChange={(value) => setEmissive(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Transmission</Label>
                  <Slider
                    value={[transmission]}
                    onValueChange={(value) => setTransmission(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Thickness</Label>
                  <Slider
                    value={[thickness]}
                    onValueChange={(value) => setThickness(value[0])}
                    max={5}
                    min={0}
                    step={0.1}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Grid3X3 className="w-4 h-4" />
                  Visual Aids
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Wireframe</Label>
                  <Switch checked={wireframe} onCheckedChange={setWireframe} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Show Labels</Label>
                  <Switch checked={showLabels} onCheckedChange={setShowLabels} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Show Annotations</Label>
                  <Switch checked={showAnnotations} onCheckedChange={setShowAnnotations} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Show Grid</Label>
                  <Switch checked={showGrid} onCheckedChange={setShowGrid} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Show Axes</Label>
                  <Switch checked={showAxes} onCheckedChange={setShowAxes} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Show Measurements</Label>
                  <Switch checked={showMeasurements} onCheckedChange={setShowMeasurements} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Show Component Info</Label>
                  <Switch checked={showComponentInfo} onCheckedChange={setShowComponentInfo} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Show Connections</Label>
                  <Switch checked={showConnections} onCheckedChange={setShowConnections} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Show Flow Lines</Label>
                  <Switch checked={showFlowLines} onCheckedChange={setShowFlowLines} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">FPS Meter</Label>
                  <Switch checked={showFPS} onCheckedChange={setShowFPS} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Physics Tab */}
          <TabsContent value="physics" className="space-y-4 mt-4">
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Physics Simulation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-white/80 text-sm">Enable Physics</Label>
                  <Switch checked={enablePhysics} onCheckedChange={setEnablePhysics} />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Gravity</Label>
                  <Slider
                    value={[gravity]}
                    onValueChange={(value) => setGravity(value[0])}
                    max={20}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Friction</Label>
                  <Slider
                    value={[friction]}
                    onValueChange={(value) => setFriction(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Restitution</Label>
                  <Slider
                    value={[restitution]}
                    onValueChange={(value) => setRestitution(value[0])}
                    max={1}
                    min={0}
                    step={0.1}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Sun className="w-4 h-4" />
                  Lighting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Ambient Intensity</Label>
                  <Slider
                    value={[ambientIntensity]}
                    onValueChange={(value) => setAmbientIntensity(value[0])}
                    max={2}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Directional Intensity</Label>
                  <Slider
                    value={[directionalIntensity]}
                    onValueChange={(value) => setDirectionalIntensity(value[0])}
                    max={3}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Point Light Intensity</Label>
                  <Slider
                    value={[pointLightIntensity]}
                    onValueChange={(value) => setPointLightIntensity(value[0])}
                    max={2}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Spot Light Intensity</Label>
                  <Slider
                    value={[spotLightIntensity]}
                    onValueChange={(value) => setSpotLightIntensity(value[0])}
                    max={2}
                    min={0}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Spot Light Angle</Label>
                  <Slider
                    value={[spotLightAngle]}
                    onValueChange={(value) => setSpotLightAngle(value[0])}
                    max={1.5}
                    min={0.1}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Environment Intensity</Label>
                  <Slider
                    value={[environmentIntensity]}
                    onValueChange={(value) => setEnvironmentIntensity(value[0])}
                    max={2}
                    min={0}
                    step={0.1}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Camera
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Field of View</Label>
                  <Slider
                    value={[fov]}
                    onValueChange={(value) => setFov(value[0])}
                    max={120}
                    min={10}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Near Plane</Label>
                  <Slider
                    value={[near]}
                    onValueChange={(value) => setNear(value[0])}
                    max={1}
                    min={0.01}
                    step={0.01}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Far Plane</Label>
                  <Slider
                    value={[far]}
                    onValueChange={(value) => setFar(value[0])}
                    max={2000}
                    min={10}
                    step={10}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Focus Distance</Label>
                  <Slider
                    value={[focusDistance]}
                    onValueChange={(value) => setFocusDistance(value[0])}
                    max={50}
                    min={0.1}
                    step={0.1}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80 text-sm">Aperture</Label>
                  <Slider
                    value={[aperture]}
                    onValueChange={(value) => setAperture(value[0])}
                    max={32}
                    min={1}
                    step={0.1}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-4 mt-4">
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export Options
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" onClick={handleExportPNG} className="text-xs">
                    <Camera className="w-3 h-3 mr-1" />
                    PNG
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleExportJSON} className="text-xs">
                    <FileJson className="w-3 h-3 mr-1" />
                    JSON
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Quick Presets
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start preset-button"
                  onClick={() => applyPreset('technical')}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Technical
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start preset-button"
                  onClick={() => applyPreset('artistic')}
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Artistic
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start preset-button"
                  onClick={() => applyPreset('cad')}
                >
                  <Layers className="w-4 h-4 mr-2" />
                  CAD Style
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}