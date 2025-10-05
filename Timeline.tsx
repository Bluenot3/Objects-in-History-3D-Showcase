'use client'

import { useRef, useEffect, useCallback, useState } from 'react'
import { useAssemblyStore } from '@/stores/assemblyStore'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Play, Pause, SkipBack } from 'lucide-react'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const anime = require('animejs')

export function Timeline() {
  const {
    explodeProgress,
    isPlaying,
    setExplodeProgress,
    startAutoplay,
    stopAutoplay,
    resetTimeline,
  } = useAssemblyStore()

  const timelineRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleTimelineClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current || isDragging) return
    
    const rect = timelineRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const progress = Math.max(0, Math.min(1, x / rect.width))
    
    if (isPlaying) {
      stopAutoplay()
    }
    
    setExplodeProgress(progress)
  }, [isPlaying, isDragging, setExplodeProgress, stopAutoplay])

  const handleSliderChange = useCallback((value: number[]) => {
    if (isPlaying) {
      stopAutoplay()
    }
    setExplodeProgress(value[0])
  }, [isPlaying, setExplodeProgress, stopAutoplay])

  const handlePlayPause = useCallback(() => {
    if (isPlaying) {
      stopAutoplay()
    } else {
      startAutoplay()
    }
  }, [isPlaying, startAutoplay, stopAutoplay])

  const handleReset = useCallback(() => {
    resetTimeline()
  }, [resetTimeline])

  // Generate timeline tick marks
  const ticks = Array.from({ length: 11 }, (_, i) => i / 10)

  return (
    <div className="absolute bottom-0 left-80 right-0 h-24 bg-black/20 backdrop-blur-sm border-t border-white/10">
      <div className="h-full flex flex-col justify-center px-6">
        {/* Timeline Track */}
        <div className="relative mb-4">
          <div
            ref={timelineRef}
            className="relative h-2 bg-white/10 rounded-full cursor-pointer overflow-hidden"
            onClick={handleTimelineClick}
          >
            {/* Progress Bar */}
            <div
              className="timeline-progress absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-100"
              style={{ width: `${explodeProgress * 100}%` }}
            />
            
            {/* Tick Marks */}
            {ticks.map((tick, index) => (
              <div
                key={index}
                className="absolute top-0 h-full w-px bg-white/20"
                style={{ left: `${tick * 100}%` }}
              >
                {index % 2 === 0 && (
                  <div className="absolute -top-4 -left-2 text-xs text-white/60">
                    {Math.round(tick * 100)}%
                  </div>
                )}
              </div>
            ))}
            
            {/* Playhead */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-blue-500 transition-all duration-100"
              style={{ left: `calc(${explodeProgress * 100}% - 8px)` }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="reset-button"
            >
              <SkipBack className="w-4 h-4" />
            </Button>
            <Button
              variant={isPlaying ? 'destructive' : 'default'}
              size="sm"
              onClick={handlePlayPause}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-white/60">
              Progress: {Math.round(explodeProgress * 100)}%
            </div>
            <div className="w-32">
              <Slider
                value={[explodeProgress]}
                onValueChange={handleSliderChange}
                max={1}
                min={0}
                step={0.01}
                className="timeline-slider"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}