"use client"

import { Inbox } from "lucide-react"
import React from "react"
import ClientTranslate from "../client-translate"

interface NoDataProps {
    title?: string
    description?: string
}

const NoData: React.FC<NoDataProps> = ({
    title = "noData",
    description = "noAnythingAtMoment",
}) => {
    return (
        <div className="flex flex-col items-center justify-center p-6 rounded-xl border-dashed border-gray-300 text-center space-y-2">
            <Inbox className="h-12 w-12 text-gray-400" />
            <h3 className="text-gray-700 text-lg font-semibold">
                <ClientTranslate translationKey={title} />{" "}
            </h3>
            <p className="text-gray-500 text-sm">
                <ClientTranslate translationKey={description} />{" "}
            </p>
        </div>
    )
}

export default NoData
