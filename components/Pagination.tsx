"use client"
import Pagination, { PaginationProps } from "@mui/material/Pagination";
import NLink from "@/components/NLink"
import PaginationItem from "@mui/material/PaginationItem";

export default function ({ color, sx, count, page, basePath }: {
    color: PaginationProps["color"],
    sx?: object,
    count: number,
    page: number,
    basePath: string
}) {
    return (
        <Pagination
            count={count}
            page={page}
            color={color}
            sx={sx}
            renderItem={(item) => (
                <NLink href={`${basePath}${item.page === 1 ? '' : `?page=${item.page}`}`}>
                    <PaginationItem {...item} />
                </NLink>
            )}
        />
    )
}