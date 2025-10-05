'use client'

import { useState } from 'react'
import { useAssemblyStore, AssemblyType } from '@/stores/assemblyStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Camera, 
  Settings, 
  Piano, 
  Activity, 
  Telescope, 
  Zap, 
  Cpu, 
  Wind,
  Eye,
  Wrench,
  Bot,
  Fuel,
  TreePine,
  Printer,
  Drill
} from 'lucide-react'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const anime = require('animejs')

const assemblyIcons: Record<AssemblyType, any> = {
  lens: Camera,
  watch: Settings,
  jetEngine: Wind,
  camera: Eye,
  piano: Piano,
  mri: Activity,
  telescope: Telescope,
  steamEngine: Zap,
  particleAccelerator: Cpu,
  roboticArm: Bot,
  dieselEngine: Fuel,
  windTurbine: TreePine,
  '3dPrinter': Printer,
  cncMachine: Drill
}

const complexityColors = {
  basic: 'bg-green-500',
  intermediate: 'bg-blue-500',
  advanced: 'bg-purple-500',
  masterpiece: 'bg-red-500'
}

const categoryColors = {
  optics: 'bg-cyan-500',
  mechanical: 'bg-orange-500',
  aerospace: 'bg-indigo-500',
  medical: 'bg-pink-500',
  scientific: 'bg-emerald-500',
  musical: 'bg-violet-500'
}

export function AssemblySelector() {
  const { 
    currentAssembly, 
    assemblies, 
    setCurrentAssembly 
  } = useAssemblyStore()
  
  const [isAnimating, setIsAnimating] = useState(false)

  const handleAssemblyChange = (assembly: AssemblyType) => {
    if (assembly === currentAssembly || isAnimating) return
    
    // Simplified immediate switching for debugging
    setCurrentAssembly(assembly)
    
    // Optional: Add a simple animation later
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <div className="w-80 bg-black/10 backdrop-blur-sm border-r border-white/10 p-4 overflow-y-auto max-h-96">
      <div className="space-y-4">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-xl font-bold text-white mb-2">Master Assembly</h2>
          <p className="text-white/60 text-sm">Select Engineering Marvel</p>
        </div>

        {/* Assembly Grid */}
        <div className="grid grid-cols-1 gap-3">
          {Object.entries(assemblies).map(([key, assembly]) => {
            const Icon = assemblyIcons[key as AssemblyType] || Settings
            const isActive = currentAssembly === key
            
            return (
              <Card
                key={key}
                className={`assembly-card cursor-pointer transition-all duration-300 bg-white/5 border-white/10 hover:bg-white/10 ${
                  isActive ? 'active ring-2 ring-blue-500 bg-white/10' : ''
                }`}
                onClick={() => handleAssemblyChange(key as AssemblyType)}
              >
                <CardContent className="p-3">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${
                      isActive ? 'bg-blue-500/20' : 'bg-white/10'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        isActive ? 'text-blue-400' : 'text-white/60'
                      }`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium text-sm truncate">
                        {assembly.name}
                      </h3>
                      <p className="text-white/50 text-xs mt-1 line-clamp-2">
                        {assembly.description}
                      </p>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${complexityColors[assembly.complexity]} text-white`}
                        >
                          {assembly.complexity}
                        </Badge>
                        <Badge 
                          variant="outline" 
                          className={`text-xs border-${categoryColors[assembly.category].replace('bg-', '')} text-white/70`}
                        >
                          {assembly.category}
                        </Badge>
                      </div>
                      
                      <div className="text-white/40 text-xs mt-1">
                        {assembly.componentCount} components
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Stats */}
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                {assemblies[currentAssembly].componentCount}
              </div>
              <div className="text-white/60 text-sm">Components</div>
              <div className="flex justify-center gap-2 mt-2">
                <Badge variant="outline" className="text-xs">
                  {assemblies[currentAssembly].complexity}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {assemblies[currentAssembly].category}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}