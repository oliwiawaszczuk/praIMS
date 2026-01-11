'use client'

import { useEffect, useState } from "react"
import { mzPixel } from "@/src/utils/types"
import { fetchHeatmap } from "@/src/api/heatmap"
import TissueCanvas from "@/src/components/TissueCanvas"
import MzInput from "@/src/components/MzInput"

export default function Page() {
    const [heatmap, setHeatmap] = useState<mzPixel[]>([])
    const [minI, setMinI] = useState(0)
    const [maxI, setMaxI] = useState(1)

    const [mz, setMz] = useState<number>(674.5)
    const [mzRange, setMzRange] = useState<number>(0.3)
    const [loading, setLoading] = useState(false)

    const loadHeatmap = async (mzValue: number, range: number) => {
        setLoading(true)
        try {
            const data = await fetchHeatmap(mzValue, range)
            setHeatmap(data.pixels)
            setMinI(data.min)
            setMaxI(data.max)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadHeatmap(mz, mzRange)
    }, [])

    const handleMzChange = (value: number) => {
        setMz(value)
        loadHeatmap(value, mzRange)
    }

    const handleRangeChange = (value: number) => {
        setMzRange(value)
        loadHeatmap(mz, value)
    }

    return (
        <div className="flex min-h-screen justify-center bg-black gap-4 p-4">
            {heatmap.length > 0 && (
                <TissueCanvas pixels={heatmap} min={minI} max={maxI}/>
            )}

            <div className="flex flex-col gap-4">
                <MzInput mz={mz} onChange={handleMzChange} loading={loading}/>
                <MzInput mz={mzRange} onChange={handleRangeChange} loading={loading}/>
            </div>
        </div>
    )
}
