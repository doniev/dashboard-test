import data from "@/assets/data.json"
import Header from "@/components/header"
import ConversionChart from "./_components"

export default function Home() {
    const processedData = data.data.flatMap((entry) =>
        Object.keys(entry.visits).map((variationId) => {
            const visits =
                entry.visits[variationId as keyof typeof entry.visits] || 0
            const conversions =
                entry.conversions[
                    variationId as keyof typeof entry.conversions
                ] || 0
            const conversionRate = visits > 0 ? (conversions / visits) * 100 : 0

            const variationName =
                data.variations.find((v) => String(v.id ?? 0) === variationId)
                    ?.name ?? "Unknown"

            return {
                date: entry.date,
                variationId,
                variationName,
                visits,
                conversions,
                conversionRate,
            }
        }),
    )

    console.log(processedData)

    return (
        <>
            <Header />
            <div className="p-6">
                <h1 className="text-2xl font-semibold mb-4">
                    A/B Test Conversion Rate
                </h1>
                <ConversionChart data={processedData} />
            </div>
        </>
    )
}
