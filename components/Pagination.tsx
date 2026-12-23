"use client"
import MuiPagination, { PaginationProps } from "@mui/material/Pagination";
import NLink from "@/components/NLink"
import PaginationItem from "@mui/material/PaginationItem";

type SearchParams = Record<string, string | string[] | undefined>

export default function Pagination({ color, sx, count, page, basePath, query }: {
    color: PaginationProps["color"],
    sx?: object,
    count: number,
    page: number,
    basePath: string,
    query?: string | SearchParams
}) {
    const queryParams = typeof query === "string"
        ? new URLSearchParams(query)
        : new URLSearchParams()
    if (typeof query !== "string") {
        for (const [key, value] of Object.entries(query ?? {})) {
            if (Array.isArray(value)) {
                for (const item of value)
                    queryParams.append(key, item)
            } else if (value !== undefined) {
                queryParams.set(key, value)
            }
        }
    }
    return (
        <MuiPagination
            count={count}
            page={page}
            color={color}
            sx={sx}
            renderItem={(item) => {
                const paginationItem = <PaginationItem {...item} />
                if (item.disabled)
                    return paginationItem
                queryParams.set("page", String(item.page))
                if (item.page === 1)
                    queryParams.delete("page")
                const queryString = queryParams.toString()
                return (
                    <NLink href={`${basePath}${queryString ? `?${queryString}` : ""}`}>
                        {paginationItem}
                    </NLink>
                )
            }}
        />
    )
}
