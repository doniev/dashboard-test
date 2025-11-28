"use client"

import { useMemo, useState } from "react"
import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts"

type DataPoint = {
    date: string
    variationId: string
    variationName: string
    conversionRate: number
}

interface ConversionChartProps {
    data: DataPoint[]
}

export default function ConversionChart({ data }: ConversionChartProps) {
    const variationNames = Array.from(new Set(data.map((d) => d.variationName)))

    const [selectedVariations, setSelectedVariations] =
        useState<string[]>(variationNames)
    const [viewMode, setViewMode] = useState<"day" | "week">("day")

    // Har bir variation uchun doimiy rang belgilash
    const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A020F0"]
    const variationColors = useMemo(() => {
        const colorMap: Record<string, string> = {}
        variationNames.forEach((name, index) => {
            colorMap[name] = colors[index % colors.length]
        })
        return colorMap
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [variationNames])

    const toggleVariation = (name: string) => {
        if (selectedVariations.includes(name)) {
            if (selectedVariations.length === 1) return
            setSelectedVariations(selectedVariations.filter((v) => v !== name))
        } else {
            setSelectedVariations([...selectedVariations, name])
        }
    }

    const groupByWeek = (data: DataPoint[]) => {
        const grouped: Record<
            string,
            Record<string, { sum: number; count: number }>
        > = {}

        data.forEach((item) => {
            if (!selectedVariations.includes(item.variationName)) return

            const date = new Date(item.date)
            const firstJan = new Date(date.getFullYear(), 0, 1)
            const weekNumber = Math.ceil(
                ((date.getTime() - firstJan.getTime()) / 86400000 +
                    firstJan.getDay() +
                    1) /
                    7,
            )
            const weekLabel = `Week ${weekNumber}`

            if (!grouped[weekLabel]) grouped[weekLabel] = {}
            if (!grouped[weekLabel][item.variationName])
                grouped[weekLabel][item.variationName] = { sum: 0, count: 0 }

            grouped[weekLabel][item.variationName].sum += item.conversionRate
            grouped[weekLabel][item.variationName].count += 1
        })

        return Object.entries(grouped).map(([week, variations]) => {
            const entry: Record<string, number | string> = { date: week }
            Object.entries(variations).forEach(([name, { sum, count }]) => {
                entry[name] = sum / count
            })
            return entry
        })
    }

    const chartData = useMemo(() => {
        if (viewMode === "week") {
            return groupByWeek(data)
        }

        const grouped = new Map<string, Record<string, number | string>>()
        data.forEach((item) => {
            if (!selectedVariations.includes(item.variationName)) return
            if (!grouped.has(item.date))
                grouped.set(item.date, { date: item.date })
            grouped.get(item.date)![item.variationName] = item.conversionRate
        })
        return Array.from(grouped.values())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, selectedVariations, viewMode])

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="radio"
                        checked={viewMode === "day"}
                        onChange={() => setViewMode("day")}
                    />
                    <span>Daily</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="radio"
                        checked={viewMode === "week"}
                        onChange={() => setViewMode("week")}
                    />
                    <span>Weekly</span>
                </label>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                {variationNames.map((name) => (
                    <label
                        key={name}
                        className="flex items-center gap-2 cursor-pointer"
                    >
                        <input
                            type="checkbox"
                            checked={selectedVariations.includes(name)}
                            onChange={() => toggleVariation(name)}
                        />
                        <span
                            style={{
                                color: variationColors[name],
                                fontWeight:
                                    selectedVariations.includes(name) ? 600 : (
                                        400
                                    ),
                            }}
                        >
                            {name}
                        </span>
                    </label>
                ))}
            </div>

            <div style={{ width: "100%", height: 400 }}>
                <ResponsiveContainer>
                    <LineChart
                        data={chartData}
                        margin={{ top: 20, right: 30, left: 10, bottom: 10 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
                        <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                        <YAxis
                            domain={["auto", "auto"]}
                            tickFormatter={(val) => `${val.toFixed(1)}%`}
                        />
                        <Tooltip
                            formatter={(value: number) =>
                                `${value.toFixed(2)}%`
                            }
                            labelFormatter={(label) => `Sana: ${label}`}
                        />
                        <Legend />
                        {selectedVariations.map((name) => (
                            <Line
                                key={name}
                                type="monotone"
                                dataKey={name}
                                stroke={variationColors[name]}
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 5 }}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
