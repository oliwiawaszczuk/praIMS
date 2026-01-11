'use client'

import {useState} from "react"

type Props = {
    mz: number
    onChange: (value: number) => void
    loading?: boolean
}

export default function MzInput({mz, onChange, loading}: Props) {
    const [inputValue, setInputValue] = useState(mz.toFixed(2))

    const handleApply = () => {
        const v = parseFloat(inputValue)
        if (!isNaN(v)) onChange(v)
    }

    return (
        <div className="mt-4 flex flex-col gap-2 w-60">
            <label className="text-gray-700 dark:text-gray-200">m/z</label>
            <input
                type="number"
                step={0.1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") handleApply()
                }}
                className="p-2 border rounded bg-white dark:bg-gray-800 dark:text-white border-gray-400 dark:border-gray-600"
                disabled={loading}
            />
            <button
                onClick={handleApply}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded disabled:opacity-50"
            >
                {loading ? "Ładowanie..." : "Zastosuj"}
            </button>
        </div>
    )
}