import Pagination from "@mui/material/Pagination";
import NLink from "@/components/NLink"
import PaginationItem from "@mui/material/PaginationItem";

export default function ({ count, page, basePath }: {
    count: number,
    page: number,
    basePath: string
}) {
    return (
        <Pagination
            count={count}
            page={page}
            renderItem={(item) => (
                <NLink href={`${basePath}${item.page === 1 ? '' : `?page=${item.page}`}`}>
                    <PaginationItem {...item} />
                </NLink>
            )}
        />
    )
}