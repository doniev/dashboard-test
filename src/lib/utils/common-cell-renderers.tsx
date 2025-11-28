import NumberInput from "@/components/custom/number-input"
import Phone from "@/components/custom/phone"
import type { ColumnDef } from "@tanstack/react-table"
import type { JSX } from "react"
import { formatDateTime } from "./format-date"
import { formatNumber } from "./format-number"
import { getFlooredNumber } from "./get-floored-number"
import { cn } from "./shadcn"

export const textColumn = <T,>(
    accessorKey: keyof T,
    header: string,
    other?: Omit<ColumnDef<T>, "accessorKey" | "header">,
): ColumnDef<T> => ({
    ...other,
    accessorKey,
    header,
})

export const customColumn = <T,>(
    header: string,
    cell: (props: { row: { original: T } }) => JSX.Element,
): ColumnDef<T> => ({
    header,
    cell,
})

export const columnAction = <T,>(
    header: string,
    accessorKey: "action",
    cell: (props: { row: { original: T } }) => JSX.Element,
): ColumnDef<T> => ({
    header,
    accessorKey,
    cell,
})

type MoneyColumnProps = {
    header?: string
    className?: string
    isShowZero?: boolean
    disableFlooring?: boolean
}
export const moneyColumn = <T,>(
    accessorKey: keyof T,
    {
        header = "Balans",
        className,
        isShowZero,
        disableFlooring = false,
    }: MoneyColumnProps = {},
): ColumnDef<T> => ({
    accessorKey,
    header,
    cell: ({ row: { original } }) => {
        const balance = Number(original[accessorKey])
        // @ts-expect-error sdf
        const currency = original[currencyKey]

        if (!isShowZero && !balance) return null
        if (isShowZero && !balance) return "0"

        const defaultClassName = cn(
            balance > 0 && "text-green-500",
            balance < 0 && "text-red-500",
        )

        const formattedValue = formatNumber(
            currency ? balance
            : disableFlooring ? balance
            : getFlooredNumber(balance),
            { isShowZero },
        )

        return (
            <span className={cn(className ?? defaultClassName)}>
                {formattedValue}
            </span>
        )
    },
})

export const phoneColumn = <T,>(
    accessor: keyof T,
    options?: { header?: string; isLink: boolean },
): ColumnDef<T> => ({
    header: options?.header || "Telefon",
    cell: ({ row: { original } }) => {
        const phone = original[accessor] as string
        return <Phone value={phone} isLink={options?.isLink} />
    },
})

export const dateTimeColumn = <T,>(
    accessor: keyof T,
    header = "Sana",
): ColumnDef<T> => ({
    header,
    cell: ({ row }) => {
        const date = row.original[accessor] as string
        return formatDateTime(date)
    },
})

export const numberColumn = <T,>(
    accessorKey: keyof T,
    header = " ",
): ColumnDef<T> => ({
    accessorKey,
    header,
    cell: ({ row: { original } }) => {
        const num = Number(original[accessorKey])
        return <NumberInput displayType="text" value={num} />
    },
})
