'use client'

import {useEffect, useRef, useState} from "react"
import {mzPixel} from "@/src/utils/types"

function infernoColor(val: number, min: number, max: number): string {
    if (max <= min) return "rgb(255,255,255)"
    let t = (val - min) / (max - min)
    t = Math.max(0, Math.min(1, t))

    const r = Math.min(255, Math.floor(255 * 1.5 * t))
    const g = Math.min(255, Math.floor(255 * 1.5 * (t - 0.3)))
    const b = Math.min(255, Math.floor(255 * 1.5 * (t - 0.6)))

    return `rgb(${r},${g},${b})`
}

type Props = {
    pixels: mzPixel[]
    min: number
    max: number
}

export default function TissueCanvas({pixels, min, max}: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    const [cellSize, setCellSize] = useState(1)

    const maxX = Math.max(...pixels.map(p => p.x))
    const maxY = Math.max(...pixels.map(p => p.y))

    const gridWidth = maxX + 1
    const gridHeight = maxY + 1

    useEffect(() => {
        if (!containerRef.current) return

        const containerWidth = containerRef.current.clientWidth
        const newCellSize = Math.floor(containerWidth / gridWidth)

        setCellSize(Math.max(1, newCellSize))
    }, [pixels, gridWidth])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        ctx.fillStyle = "rgb(59,62,61)"
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        pixels.forEach(p => {
            ctx.fillStyle = infernoColor(p.intensity, min, max)
            ctx.fillRect(
                p.x * cellSize,
                (gridHeight + 4 - p.y) * cellSize,
                cellSize,
                cellSize
            )
        })
    }, [pixels, min, max, cellSize])

    return (
        <div ref={containerRef} className="w-full">
            <canvas
                ref={canvasRef}
                width={gridWidth * cellSize}
                height={gridHeight * cellSize}
                className="border border-zinc-400 bg-white"
            />
        </div>
    )
}
